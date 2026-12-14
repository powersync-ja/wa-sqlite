---
"@journeyapps/wa-sqlite": patch
---

Fix `IDBBatchAtomicVFS` leaving the database locked when IndexedDB fails in `jLock` or `jUnlock`. Both now return an I/O error and release the lock instead of rejecting.
