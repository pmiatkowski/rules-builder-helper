# Backup and Disaster Recovery

## Backup Strategies
- **Rule** — Implement base backups as snapshots of database at specific points in time
- **Rule** — Use Write-Ahead Logging (WAL) to capture all database changes for continuous protection
- **Rule** — Perform full backups regularly; combine with WAL archiving for Point-in-Time Recovery
- **Rule** — Use `pg_basebackup` command to create consistent full backups without stopping database
- **Rule** — Store backups in secure, separate location from production database
- **Rule** — Automate backups using tools like pgBackRest or Barman

## Point-in-Time Recovery (PITR)
- **Rule** — Enable PITR by archiving WAL files: `archive_mode = on` in `postgresql.conf`
- **Rule** — Set `archive_command` to copy WAL files to archive location
- **Rule** — Configure `restore_command` to retrieve WAL files during recovery
- **Rule** — Test recovery procedures regularly to ensure backup integrity and readiness
- **Rule** — Document recovery procedures and maintain runbooks for disaster scenarios

## Backup Validation
- **Rule** — Validate backup integrity using `pg_verifybackup` after each backup
- **Rule** — Test restore procedures in staging environment before using in production recovery
- **Rule** — Verify backup checksums and file completeness
- **Rule** — Monitor backup duration and storage usage to ensure backups complete successfully

## Recovery Procedures
- **Rule** — Document step-by-step recovery procedures for various failure scenarios
- **Rule** — Include recovery target time, recovery target LSN, or recovery target name in documentation
- **Rule** — Test recovery procedures at regular intervals (monthly recommended)
- **Rule** — Maintain separate storage for recovery scripts and documentation
- **Rule** — Include recovery time objective (RTO) and recovery point objective (RPO) in SLAs

## WAL Archiving
- **Rule** — Archive WAL files continuously: `wal_level = replica` minimum (or `logical` for logical replication)
- **Rule** — Monitor WAL archiving: `SELECT * FROM pg_stat_archiver;`
- **Rule** — Use redundant storage for WAL archives (multiple copies, different locations)
- **Rule** — Compress WAL files to reduce storage: use `archive_command = 'gzip < %p > /archive/%f.gz'`
- **Rule** — Clean up old WAL files appropriately; balance retention against storage cost

## Replication
- **Rule** — Use streaming replication for high availability and disaster recovery
- **Rule** — Configure standby server to apply WAL changes from primary in real-time
- **Rule** — Implement automatic failover using tools like pg_auto_failover or Patroni
- **Rule** — Monitor replication lag: `SELECT * FROM pg_stat_replication;`
- **Rule** — Use synchronous replication for critical systems requiring zero data loss