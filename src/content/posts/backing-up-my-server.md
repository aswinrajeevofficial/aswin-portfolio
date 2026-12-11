---
title: 'Backing up my server'
description: 'See how I configure backup jobs for my server.'
pubDate: '2026-12-08'
category: 'Tech'
heroImage: '../../assets/backing-up-my-server.jpg'
homeOrder: 1
---

Backups are one of the most undervalued parts of homelabbing. It's easy to build an impressive setup and put off deciding what happens when something breaks. I put it off for a long time.

I recently picked up an enterprise SSD rated for 2 million hours MTBF and 1,366 TBW. Those figures are useful specs, but they don't mean the drive is guaranteed to last a certain number of years. MTBF is a population-level reliability estimate, not a countdown for an individual drive; TBW is a rated write-endurance figure, not a precise failure point. At 1,366 TB over five years, the simple average is about 749 GB per day, and actual endurance depends on the drive and workload.

In my case, the SSD will hold weekly backups of my main server drive. It's installed in my direct-attached storage (DAS) alongside my other drives.

![A close-up of an SSD showing its memory chips and controller.](../../assets/backing-up-my-server.jpg)

## What I wanted from a backup

I wanted to back up my Docker Compose files and the volumes my services use, since that's what I need to rebuild them. The backups should run weekly, be incremental, and keep only the three most recent snapshots to limit storage use.

The Compose files alone aren't enough to rebuild the host. Make sure the `.env` files, reverse-proxy configuration, and any systemd units or cron jobs that start the stack are in the backup set too.

Copying a live database volume can capture a half-written transaction. Restic will report a successful backup, but the restore may contain a corrupt database. Since I'm the only user, I stop all my containers for the backup window on Sunday around midnight, run the job, and bring everything back up. Nobody else is using the services, so the downtime is acceptable. The result is a consistent copy of the volumes without database dumps or per-service hooks.

That trade-off won't work for a busy multi-user server. If you can't stop the stack, take native database dumps (`pg_dump`, `mysqldump`, or `sqlite3 .backup`) before the job runs and include those dumps in the backup set. If you run Restic directly, `--stdin` is another option. If files change while they're being copied, the restore may not be usable.

There are plenty of self-hosted options, including [Backrest](https://github.com/garethgeorge/backrest), [Kopia](https://github.com/kopia/kopia), and [Duplicati](https://github.com/duplicati/duplicati). Backrest is another web interface for Restic; Kopia and Duplicati are separate backup engines. I chose a newer option: [Zerobyte](https://github.com/nicotsx/zerobyte).

## Using Zerobyte

Zerobyte is an open-source, self-hosted backup automation tool built on [Restic](https://github.com/restic/restic). Rather than wiring together commands and scheduled scripts yourself, you manage volumes, repositories, backup jobs, snapshots, and restores from a web interface. It's still in the 0.x series, so I keep an eye on releases, but the Restic repository format means the backups aren't tied to Zerobyte itself.

The setup follows a simple flow: add the directory or volume you want to back up, create a repository on the destination storage, then set a schedule and retention policy. For my setup, I select the directories containing my Compose files and service data, point the repository at the SSD in my DAS, schedule the job weekly, and keep the three newest snapshots. Zerobyte supports local storage, NFS, SMB, WebDAV, SFTP, S3, and 40+ other providers through [rclone](https://zerobyte.app/docs/guides/rclone), so the same workflow can use a different repository location.

After the first backup, Restic stores data incrementally and deduplicates repeated content. Each snapshot is a point-in-time view, while unchanged data is reused instead of copied in full again. This keeps regular backups efficient, though the space used still depends on how much data changes and on retention. Zerobyte also provides backup status and snapshot history, making it easier to notice a failed run and see what is available to restore.

### Retention and pruning

Retention determines how far back you can recover. Zerobyte applies the retention policy with `restic forget --prune`: `forget` removes the snapshots that fall outside the policy, and `prune` reclaims the data that is no longer referenced. The separate **Run doctor** action checks and repairs repository metadata; it does not prune old data. See [repository maintenance](https://zerobyte.app/docs/guides/repository-maintenance) for what each action does.

I keep the three most recent weekly snapshots. That gives me three weeks of history and a worst case of seven days of lost changes. It fits my storage, but I wouldn't recommend copying it without checking your own needs. Zerobyte's default policy is 7 daily, 4 weekly, 6 monthly, and 1 yearly, which assumes a daily backup job. Since mine runs weekly, a longer weekly and monthly window, such as 12 and 12, would give me more restore points if the 1 TB plan has room. Longer retention costs storage and makes prune runs take longer. Start from the default and adjust based on how much your data changes and how far back you need to go.

Restic handles encryption. It encrypts repository data with AES-256 in counter mode and authenticates it with Poly1305-AES. Restic uses the repository password to derive the encryption keys; the password is not itself the encryption key. Zerobyte's onboarding generates a recovery key file that contains the Restic password, so download it and store it somewhere outside the server, such as a password manager. If you lose both server access and that file, you will not be able to restore the backup. See [recovery keys and repository passwords](https://zerobyte.app/docs/guides/recovery-key-and-repository-passwords) for the full model.

## Adding an offsite copy

The SSD in the DAS is convenient, but it shares the server's room and power, so fire, theft, or a bad command can take out both copies. The offsite copy is the third one. In my case, the primary is the server drive, the DAS SSD is the local backup, and [Koofr](https://koofr.eu) holds the offsite copy on a 1 TB plan.

Zerobyte can use any rclone remote as a repository, and [rclone](https://github.com/rclone/rclone) has a [Koofr backend](https://rclone.org/koofr/). I configure the remote on the host, mount the config into Zerobyte, and create a second repository on Koofr. A second backup job writes to it. Restic encrypts the repository before it leaves the server, so Koofr only stores ciphertext.

Consumer cloud providers have rate limits and are not designed for heavy I/O. For a personal backup that runs once a week, Koofr's 1 TB plan is fine. If I outgrew it or needed stronger guarantees, I would move the offsite repository to S3-compatible object storage such as Backblaze B2, Cloudflare R2, or Wasabi. Zerobyte's [3-2-1 guide](https://zerobyte.app/docs/guides/3-2-1-backup-strategy) is a good checklist.

## Testing a backup

A successful backup job doesn't prove the data is usable. I sometimes restore the data and, where possible, start the services from it before I need to. That doesn't require deleting a working stack because I can restore to a separate location and check that the files and services work. To check on a failed run without relying on the UI, I use Zerobyte's [notifications and webhooks](https://zerobyte.app/docs/guides/notifications), so a failed job can land in the same alerting I use for everything else.

## Conclusion

That sums up my backup topic. This setup gives me a regular, incremental backup of the files and volumes I need to rebuild my services, with a retention window that fits my storage. The setup only works if the services are stopped or quiesced for the copy, the repository password and recovery key are stored somewhere safe, and there is an offsite copy. These are compromises that are fine by me. Do you have a backup strategy that you use?
