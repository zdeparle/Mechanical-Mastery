# Delivery, performance and capacity

## Phone lab · 29 December 2026

Run `npm run build` followed by `npm run profile:mobile`. The command starts a local preview, makes three cold Chromium visits per page and writes a local report in `.cache/mobile-lab.json`. Adjust `MM_SAMPLES` from 1 to 10 for repeated measurements. The simulated phone has a 390 × 844 CSS pixel viewport, 2× pixel ratio, touch input, 4× CPU slowdown, 150 ms latency, 1.6 Mb/s down and 750 kb/s up. Cache and service workers are disabled. The results below are medians from one local run.

| Entry | Initial LCP | First control visible | Layout shift | First tap latency | Bytes transferred |
| --- | ---: | ---: | ---: | ---: | ---: |
| Public home | 440 ms | 1,786 ms | 0.052 | 48 ms | 462,583 |
| Night shoot | 584 ms | 2,371 ms | 0.009 | 72 ms | 497,195 |
| Motion lesson | 612 ms | 2,533 ms | 0.006 | 32 ms | 390,476 |

The initial largest paint is text. The control timing includes loading the interactive question. The tap sample is the longest recorded interaction during a single scripted tap. These are laboratory observations. There is no field 75th percentile, population INP or physical handset measurement. Local preview compression and real network routing can differ. A mutation observer records the first frame with a laid-out control. The report also includes the later time at which the automation observed the control and a list of public resources. The original locator-only timing included polling delay.

The table was measured on the calculator and design-review candidate. Against the preceding build, the time to a visible control increased by 70 ms on the homepage, 54 ms on the camera and 162 ms on the motion lesson. The motion lesson is the next page to profile.

In an earlier comparison using the same first-frame method, moving the entry script and base stylesheet ahead of chapter preloads and raising script fetch priority changed the camera median from 2,550 to 2,317 ms and the motion median from 2,878 to 2,371 ms. The home median was effectively unchanged. One of the three pre-change motion runs had an 8.96 s main-thread stall. It is retained in the three-run sample. Short local tests cannot establish typical field behavior.

## Monthly scenarios

Assume each learner makes ten cold page visits at the largest observed transfer above. This gives 4.85 MB per learner before later interactions and caching. The 130 s local film proof weighs 11,816,587 bytes including audio, or 727 kb/s. Ten minutes of future playback at that rate would add 54.54 MB per learner. No published film bytes are transferred by the current preview. A hypothetical library of 48 such 130 s renditions would need 567 MB before alternate qualities, captions, posters, source files or version history.

| Monthly learners | Ten cold page visits each | Ten minutes of future video each | Combined estimate |
| ---: | ---: | ---: | ---: |
| 100 | 0.49 GB | 5.45 GB | 5.94 GB |
| 1,000 | 4.85 GB | 54.54 GB | 59.39 GB |

Use decimal GB. Repeat viewing, seeking, retries, deeper lesson interactions and deployment traffic can increase these totals. An entire course viewing at the proof size would consume about 567 GB for 1,000 people. [Film notes](films.md) give the measured input. There is no authorized public media store in this estimate.

## Private sync budget

For a separate sizing exercise, suppose every learner uses an account, averages one 100 kB compressed document, makes 20 uncached reads and commits 10 writes a month, including sign-ins. Assume one simple operation per read and one advanced operation per upload. The actual count depends on sessions, retries, contention and edit frequency. A weak HTTP validator can add one metadata read per attempted change. If all ten uploads need that check, the simple-operation totals below rise to 3,000 and 30,000 respectively. Each committed change rewrites the account document. Account traffic through the function and other platform resources also have limits.

| Monthly accounts | Stored | Blob downloads | Simple operations | Advanced operations |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 10 MB | 0.20 GB | 2,000 | 1,000 |
| 1,000 | 100 MB | 2.00 GB | 20,000 | 10,000 |

[Vercel Blob’s Hobby allowance](https://vercel.com/docs/vercel-blob/usage-and-pricing) includes 1 GB of monthly storage, 10 GB of transfers, 10,000 simple and 2,000 advanced operations. The 1,000-account scenario exceeds both operation allowances. Even 100 accounts can reach the write allowance at 20 uploads each, before other usage. Track the team’s actual totals. Browser saves work without a cloud write. The workshop batches pending edits and leaves unsent changes local if the service becomes unavailable.

The current plan is [Hobby](https://vercel.com/docs/plans/hobby) for personal noncommercial use. Budgeted incremental spend is $0. Free usage is finite and service may pause at a limit. The public repository’s [standard GitHub Actions runners](https://docs.github.com/en/billing/concepts/product-billing/github-actions) run checks on changes. No paid compute, plan upgrade, paid database, narration or media delivery is assumed. Obtain approval before enabling additional metered services or spending money.
