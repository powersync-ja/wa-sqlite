import { TestContext } from "./TestContext.js";
import * as SQLite from '../src/sqlite-api.js';
import { MemoryVFS } from '../src/examples/MemoryVFS.js';

// Every build that statically links the PowerSync core extension. The
// dynamic-main builds are left out because they load PowerSync as a
// separate module at runtime.
const BUILDS = [
  'wa-sqlite',
  'wa-sqlite-async',
  'wa-sqlite-jspi',
  'mc-wa-sqlite',
  'mc-wa-sqlite-async',
  'mc-wa-sqlite-jspi',
];

// The PowerSync core version these builds should contain, e.g. "v0.5.5".
const POWERSYNC_VERSION = await fetch(new URL('../powersync-version', import.meta.url))
  .then(response => response.text())
  .then(text => text.trim().replace(/^v/, ''));

const supportsJSPI = await TestContext.supportsJSPI();

for (const build of BUILDS) {
  describe(`${build} build`, function() {
    if (build.endsWith('-jspi') && !supportsJSPI) {
      // The other tests skip JSPI builds when JSPI is not available. Fail
      // here instead, so a JSPI build can't go untested without anyone
      // noticing. The test runner config enables JSPI in Chrome.
      it('needs a browser with JSPI support', function() {
        fail('This browser does not support WebAssembly JSPI');
      });
      return;
    }

    let module;
    let sqlite3;
    beforeAll(async function() {
      const { default: moduleFactory } = await import(`../dist/${build}.mjs`);
      module = await moduleFactory();
      sqlite3 = SQLite.Factory(module);
    });

    it('includes the PowerSync core extension', async function() {
      // Without this export the extension is not in the WASM file at all.
      expect(typeof module._powersync_init_static).toEqual('function');

      // Registers the extension for every database opened after this.
      expect(module._powersync_init_static()).toEqual(SQLite.SQLITE_OK);

      const db = await sqlite3.open_v2(':memory:');
      try {
        let version;
        await sqlite3.exec(db, 'SELECT powersync_rs_version()', row => version = row[0]);
        // The version looks like "0.5.5/06ed37df".
        expect(version.split('/')[0]).toEqual(POWERSYNC_VERSION);

        // Run something that does real work in the extension, not just
        // report a version number. PowerSync only allows this inside a
        // transaction. exec() throws if it fails.
        await sqlite3.exec(db, `
          BEGIN;
          SELECT powersync_init();
          COMMIT;
        `);
      } finally {
        await sqlite3.close(db);
      }
    });

    if (build.startsWith('mc-')) {
      describe('encryption', function() {
        const VFS_NAME = 'encryption-test';
        const DB_NAME = 'encrypted.db';

        let vfs;
        beforeAll(async function() {
          // The same setup as demo/demo-worker.js: register a VFS, then let
          // SQLite3 Multiple Ciphers wrap it so that files get encrypted.
          vfs = await MemoryVFS.create(VFS_NAME, module);
          sqlite3.vfs_register(vfs, true);
          const rc = module.ccall(
            'sqlite3mc_vfs_create', 'int', ['string', 'int'], [VFS_NAME, 1]);
          expect(rc).toEqual(SQLite.SQLITE_OK);

          const db = await sqlite3.open_v2(DB_NAME);
          await sqlite3.exec(db, `
            PRAGMA key = 'right key';
            CREATE TABLE t (x TEXT);
            INSERT INTO t VALUES ('hello');
          `);
          await sqlite3.close(db);
        });

        it('does not store the file as plain SQLite', function() {
          // Every unencrypted SQLite file starts with this text.
          const file = vfs.mapNameToFile.get(`/${DB_NAME}`);
          const header = new TextDecoder().decode(new Uint8Array(file.data, 0, 15));
          expect(header).not.toEqual('SQLite format 3');
        });

        it('opens the file with the right key', async function() {
          const db = await sqlite3.open_v2(DB_NAME);
          try {
            await sqlite3.exec(db, `PRAGMA key = 'right key'`);
            let value;
            await sqlite3.exec(db, 'SELECT x FROM t', row => value = row[0]);
            expect(value).toEqual('hello');
          } finally {
            await sqlite3.close(db);
          }
        });

        it('does not open the file with the wrong key', async function() {
          const db = await sqlite3.open_v2(DB_NAME);
          try {
            await sqlite3.exec(db, `PRAGMA key = 'wrong key'`);

            // With the wrong key the file can't be decrypted, so SQLite
            // reports that it is not a database.
            let error = null;
            try {
              await sqlite3.exec(db, 'SELECT x FROM t');
            } catch (e) {
              error = e;
            }
            expect(error?.code).toEqual(SQLite.SQLITE_NOTADB);
          } finally {
            await sqlite3.close(db);
          }
        });
      });
    }
  });
}
