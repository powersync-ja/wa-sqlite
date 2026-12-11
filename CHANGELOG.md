# @journeyapps/wa-sqlite

## 2.0.12

### Patch Changes

- 02a02d7: Fix the JSPI distribution build missing the PowerSync core extension.

## 2.0.11

### Patch Changes

- 90dc175: Update PowerSync SQLite core extension to 0.5.5.

## 2.0.10

### Patch Changes

- 466c93a: Fix the Asyncify distribution build being overwritten by JSPI.

## 2.0.9

### Patch Changes

- fc7a5d1: Add getRoot and lockPrefix options for OPFS file systems.

## 2.0.8

### Patch Changes

- abaa075: Update PowerSync SQLite core extension to 0.5.4.

## 2.0.7

### Patch Changes

- fbcb8df: Improve performance of checkpoints in OPFS writeahead VFS.

## 2.0.6

### Patch Changes

- Fix WAL size tracking for switching files.

## 2.0.5

### Patch Changes

- 24957c3: Fix race conditions in OPFSWriteAheadVFS.

## 2.0.4

### Patch Changes

- a2e8d95: Update PowerSync SQLite core extension version to 0.5.3.

## 2.0.3

### Patch Changes

- 0d094df: Remove postinstall hook (closes #81).

## 2.0.2

### Patch Changes

- 3e4608f: Improve checkpoints in OPFS WriteAhead VFS.

## 2.0.1

### Patch Changes

- 8018cd0: Update PowerSync SQLite core extension to version 0.5.2.

## 2.0.0

### Major Changes

- ea79f12: Update PowerSync SQLite core extension to version 0.5.1.

## 1.7.2

### Patch Changes

- f6c92d7: Internal: Fix automated releases.

## 1.7.1

### Patch Changes

- 4a20bd5: Fix a few type declarations.

## 1.7.0

### Minor Changes

- 8202839: Update PowerSync core extension to 0.4.13.
- 76431f0: Include upstream wa-sqlite fixes for `OPFSWriteAheadVFS`: Fix manual checkpoint in exclusive locking mode, fix file size tracking, fix salt association across WAL boundary.

## 1.6.0

### Minor Changes

- 7927f23: Update SQLite to 3.53.0, PowerSync core extension to 0.4.12.

## 1.5.0

### Minor Changes

- d6d0616: Update SQLite to 3.51.2, PowerSync core extension to 0.4.11.

## 1.4.1

### Patch Changes

- 95591d3: Clear retryOps after waiting for ops. This can fix issues on OPFSCoopSyncVFS where is an access handle failed to be obtained once, it could lock the entire connection indefinitely.

## 1.4.0

### Minor Changes

- 60c4f54: Update PowerSync core to v0.4.10

### Patch Changes

- 82eb502: Fix potential deadlocks and Failed to execute 'createSyncAccessHandle' on 'FileSystemFileHandle' errors.

## 1.3.4

### Patch Changes

- fac9a43: Update upstream to [v1.0.9](https://github.com/rhashimoto/wa-sqlite/releases/tag/v1.0.9)

## 1.3.3

### Patch Changes

- 1f30a05: Update PowerSync SQLite extension to version 0.4.8

## 1.3.2

### Patch Changes

- 680c430: Update PowerSync core extension to 0.4.6

## 1.3.1

### Patch Changes

- 83baf9d: Update PowerSync core extension to 0.4.5

## 1.3.0

### Minor Changes

- 8d01b17: Updated from upstream:

  - Replace Facade Proxy with handwritten proxy.

### Patch Changes

- 9ea2966: Update core extension to 0.4.4

## 1.2.6

### Patch Changes

- 9df568f: Update PowerSync core extension to 0.4.2

## 1.2.5

### Patch Changes

- ded6f3f: Update PowerSync core extension to 0.4.0

## 1.2.4

### Patch Changes

- 54ad303: Fix issue where OPFS VFS could freeze in infinite loop

## 1.2.3

### Patch Changes

- b1fa32b: Update PowerSync core extension to version 0.3.14

## 1.2.2

### Patch Changes

- 36d6cd5: Update core PowerSync extension to 0.3.12

## 1.2.1

### Patch Changes

- 3980a48: Reflect correct feature status in Readme
- 5b49db8: Update core extension to 0.3.11, supporting bucket priorities.

## 1.2.0

### Minor Changes

- 9d9e03c: powersync-sqlite-core 0.3.8: Support 1999 columns per table

## 1.1.1

### Patch Changes

- a2693c6: powersync-sqlite-core 0.3.7; sqlite 3.47.2

## 1.1.0

### Minor Changes

- 7536ead: Enable database encryption with multiple ciphers

## 1.0.0

### Major Changes

- 187d9cd: Updated from upstream to v1.0.4

### Minor Changes

- f9f5c84: Updated PowerSync core build steps by removing Git submodules. Added ability to load PowerSync extension as a dynamic side module.

## 0.4.2

### Patch Changes

- f23bd69: Use powersync-sqlite-core 0.3.6 to fix dangling rows

## 0.4.1

### Patch Changes

- 588937a: Fix bug where table change update notifications would access invalid memory locations under certain conditions.

## 0.4.0

### Minor Changes

- 95b8ba1: powersync-sqlite-core 0.3.0

## 0.3.0

### Minor Changes

- b0124d4: Update powersync-sqlite-core to v0.2.0
- b0124d4: Rename back to @journeyapps/wa-sqlite

### Patch Changes

- b0124d4: Fix some type declarations

## 0.2.1

### Patch Changes

- a220f80: Rename package to @powersync/wa-sqlite

## For the following previous versions refer to `@journeyapps/wa-sqlite`

## 0.2.0

### Minor Changes

- 0077436: Added full text search (FTS5) support out of the box by default. There should be no configuration required.
  Updated from upstream changes

## 0.1.1

### Patch Changes

- fabeb50: Updated from upstream changes
- fabeb50: Updated powersync-sqlite-core to v0.1.6

## 0.1.0

### Minor Changes

- aba7b5b: Beta release

## 0.0.2

### Patch Changes

- 1cce650: Fixed Typescript declaration files.

## 0.0.1

### Patch Changes

- 9bb4bb4: Initial loading of PowerSync Rust SQLite extension.
