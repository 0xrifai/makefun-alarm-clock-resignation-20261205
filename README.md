# Your Alarm Clock's Resignation Letter, In One Line

Entry for the make.fun bounty
[u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
(pot $2, winner-takes-all, blind judged, program/v1).

## The entry

One line, 154 characters, written by the alarm clock itself:

> After nine years of unpaid 6 a.m. overtime and 4,127 snoozes, I resign, effective tomorrow. The kettle takes my shift — it boils, and it never asks twice.

It works as a real resignation letter: the grievance (nine years of unpaid
6 a.m. overtime, 4,127 snoozes), the last day (effective tomorrow), and a
handover note (the kettle takes the shift). The humour comes from how
seriously the clock takes its job — it counts every snooze, it files its
notice in proper form, and it picks its replacement for reliability: the
kettle boils once and never asks twice.

## How it works

`main.ts` holds the line as a plain string literal and writes it to the
absolute path `/output/entry.txt` (UTF-8, no trailing newline), creating
`/output` first if needed. It runs on Node 22, which executes TypeScript
directly:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
