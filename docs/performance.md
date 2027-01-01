# Delivery, performance and capacity

## Syncing a course record

A synthetic full-course profile included 25,210 records from 34 subjects, the workshop and 224 additional mixed practice sets. Its export was 19,196,451 bytes. The following timings use desktop engines at 320 × 680 on the same Mac, with local SQLite and the production offline worker. Each cell gives one observation before and one after grouping browser writes and enabling the complete-account comparison. Both versions already use larger read pages. These are local measurements under load.

| Engine | First sync with installation, ms | Reopen unchanged, ms | Reconnect after editing one assignment, ms |
| --- | ---: | ---: | ---: |
| Chromium | 5,848 → 3,842 | 2,816 → 1,303 | 2,797 → 795 |
| WebKit | 7,945 → 4,399 | 2,426 → 878 | 2,839 → 789 |
| Firefox | 9,051 → 5,021 | 3,033 → 1,019 | 3,312 → 1,298 |

A new device still downloads the work. In a separate in-memory store test, the [larger read pages](../tests/account/read-ahead.test.ts) reduced the request count for a first sync from 91 to 13. The server read 47,123,024 compressed bytes internally, down from 329,861,168 bytes. The resulting JSON was about 19.2 MB either way.

On an unchanged reload, the sync responses totaled 105 bytes instead of 19,197,713. In a separate check the learner opened the last week of Senior Design II online, disconnected, edited the assignment and reloaded it offline. On reconnect each browser sent one changed record and received 189 bytes in one response. All 25,209 other records matched. Before that change the same operation used 14 responses totaling 19,197,967 bytes. These figures exclude a separate identity check, HTTP headers and transport compression.

The browser still validates the full local profile. Offline opening, export and incremental sync showed no consistent speedup. The provider can still read a full private document even when the reply is short. These timings cannot predict its latency, usage charges or a physical phone’s speed. See [the sync contract](continuity.md#sync-contract) and [recovery tests](../tests/browser/refresh.spec.ts).

## Phone lab · 31 December 2026 · paired roadster plates

Run `npm run build` followed by `npm run profile:mobile`. The command starts a local preview, makes three cold Chromium visits per page and writes a local report in `.cache/mobile-lab.json`. Adjust `MM_SAMPLES` from 1 to 10 for repeated measurements. The simulated phone has a 390 × 844 CSS pixel viewport, 2× pixel ratio, touch input, 4× CPU slowdown, 150 ms latency, 1.6 Mb/s down and 750 kb/s up. Cache and service workers are disabled. The results below are medians from three cold starts on the paired-cover version before the smaller images and font subsets.

| Entry | Initial LCP | First control visible | Layout shift | First tap latency | Bytes transferred |
| --- | ---: | ---: | ---: | ---: | ---: |
| Public home | 3,232 ms | 1,313 ms | 0.001 | 40 ms | 838,710 |
| Night shoot | 644 ms | 1,814 ms | 0.001 | 72 ms | 534,320 |
| Motion lesson | 608 ms | 2,046 ms | 0.001 | 32 ms | 443,251 |

The largest paint on the homepage is the motorcycle. It missed the 2.5 s target in all three samples. Both lesson pages painted text first. The control timing includes loading the interactive question. The tap sample is the longest recorded interaction during a single scripted tap. These local observations cannot establish a population percentile, field INP or performance on physical handsets. Network routing and compression can differ. A mutation observer records the first frame with a laid-out control. The report also includes the time at which the automation found it and a list of public resources.

### Opening the paired cover on a phone

A follow-up run on the same profile used a 784-pixel-wide pair, 288-pixel lower illustrations and subsets of the cover typefaces. The first control was visible at 1,323 ms, the main paint was at 2,216 ms, and layout shift was 0.004. The first tap took 40 ms. Transfer including the three smaller illustrations was 443,907 bytes. Both halves of the comparison were decoded and presented together at 2,587, 2,504 and 2,496 ms. The first complete illustration can fill the width before the second arrives. The paired time and the largest paint measure different events.

These measurements came before the planner was split from the entry code. One earlier motion-lesson trial reported a 6,263 ms task between the control appearing and the test browser observing it. Nine immediate follow-up trials with animation-frame attribution found no task of that duration. The control appeared between 2,039 and 2,065 ms in those nine. Its cause remains undetermined.

### Earlier measurements · 29 December 2026

Direct links to lessons and reading views now request the corresponding chapter of worked comparisons with the rest of that lesson. The dedicated rail opening, scene reader, math review and general tools skip that request. Compared with the preceding build the motion lesson reached its first control 81 ms earlier, while home and the camera took 26 and 61 ms longer. The transfer increased by roughly 4 kB on each page. These three-sample medians can vary with the host. A visible control is measured at layout, which can precede the paint by a frame.

The initial HTML uses local system faces until the interactive document replaces it. On an earlier calculator build this left the connection available for course code and reduced the time to a visible control. A narrower fallback headline kept the large type from wrapping onto another line. Measured layout shift on that homepage dropped from 0.052 to 0.001. The largest paint moved from an early heading to a paragraph on the interactive page.

In an earlier comparison using the same first-frame method, moving the entry script and base stylesheet ahead of chapter preloads and raising script fetch priority changed the camera median from 2,550 to 2,317 ms and the motion median from 2,878 to 2,371 ms. The home median was effectively unchanged. One of the three pre-change motion runs had an 8.96 s main-thread stall. It is retained in the three-run sample. Short local tests cannot establish typical field behavior.

## Opening a problem in WebKit · 31 December 2026

A direct link opens a specific exercise inside a long reading. WebKit was measuring the width of each equation repeatedly as it fitted the inner steps to the outer page. Each step already has a single column of known width. Screen layout now [contains that measurement](../src/degree/course.css) at the step. Its height can still grow, and a long equation keeps its own horizontal scroll control.

Each cell below reports the median of three local 320 × 740 WebKit visits, two with the offline worker enabled and one without. The first interval runs from navigation through filling the requested field. For senior design it includes opening the timetable and selecting the first problem. The second measures the longest interval between successive animation frames while opening the problem. It includes scheduling and rendering delays.

| Question | Earlier time to entry | Revised time to entry | Earlier frame gap | Revised frame gap |
| --- | ---: | ---: | ---: | ---: |
| Controls, week 3, problem 3 | 4,459 ms | 1,035 ms | 3,058 ms | 200 ms |
| Physics I, week 8, problem 2 | 4,017 ms | 938 ms | 2,899 ms | 222 ms |
| Senior design II, week 14, problem 1 | 4,871 ms | 1,683 ms | 2,758 ms | 120 ms |

The field timing includes browser automation overhead. None of these readings measures field INP. For the repeatable workflow, run `npm run e2e -- tests/browser/reporting.spec.ts tests/browser/timetable.spec.ts --project=webkit --workers=2 --repeat-each=5`. All 30 trials passed before and after the change with the original deadlines. The complete sets took 2.7 minutes and 54.2 seconds, respectively. The two affected journeys fell from 12.4 to 2.3 seconds and from 8.9 to 2.8 seconds at the median.

For layout comparisons, one reading per subject opened the examples and waited for guided questions and fonts. The 34 Chromium readings were measured at widths of 320, 768 and 1,440 CSS pixels, including enlarged reading text at 768. Five WebKit readings were measured at 320 and 1,280. Across 7,734 Chromium and 890 WebKit comparisons the step, equation and problem boxes matched within a quarter pixel. The check included internal scroll widths, keyboard order and a separate print-media check that containment is off.

## Monthly scenarios

Assume ten cold visits per learner at the largest measured transfer of 838,710 bytes. This gives 8.39 MB per learner before later interactions. A learner who also watches ten minutes at the measured library rate of 493.12 kb/s consumes 36.98 MB of video. The web player requests films on demand. The [release files](https://github.com/zdeparle/Mechanical-Mastery/releases/tag/workshop-v2) travel from GitHub separately from the application and private accounts.

| Monthly learners | Ten cold page visits each | Ten minutes of video each | Combined estimate |
| ---: | ---: | ---: | ---: |
| 100 | 0.84 GB | 3.70 GB | 4.54 GB |
| 1,000 | 8.39 GB | 36.98 GB | 45.37 GB |

Totals use unrounded values and decimal GB. Replaying, seeking, retries, interactions and downloads can increase these totals. A single complete run through the library would use 40.12 GB for 100 learners and 401.20 GB for 1,000 before overhead. The [film inventory](../public/films/manifest.json) gives each measured size and duration. [GitHub’s release policy](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases#storage-and-bandwidth-quotas) sets a per-file limit of 2 GiB. Each of these video files is well below it.

## Private sync budget

For a separate sizing exercise, suppose every learner uses an account, averages one 100 kB compressed document, makes 20 uncached reads and commits 10 writes a month, including sign-ins. Assume one simple operation per read and one advanced operation per upload. The actual count depends on sessions, retries, contention and edit frequency. A weak HTTP validator can add one metadata read per attempted change. If all ten uploads need that check, the simple-operation totals below rise to 3,000 and 30,000 respectively. Each committed change rewrites the account document. Account traffic through the function and other platform resources also have limits.

| Monthly accounts | Stored | Blob downloads | Simple operations | Advanced operations |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 10 MB | 0.20 GB | 2,000 | 1,000 |
| 1,000 | 100 MB | 2.00 GB | 20,000 | 10,000 |

[Vercel Blob’s Hobby allowance](https://vercel.com/docs/vercel-blob/usage-and-pricing) includes 1 GB of monthly storage, 10 GB of transfers, 10,000 simple and 2,000 advanced operations. The 1,000-account scenario exceeds both operation allowances. Even 100 accounts can reach the write allowance at 20 uploads each, before other usage. Track the team’s actual totals. Browser saves work without a cloud write. The workshop batches pending edits and leaves unsent changes local if the service becomes unavailable. If the allowance runs out, Vercel pauses access to Blob for 30 days. The public films and the local guest notebook remain separate from account storage.

The current plan is [Hobby](https://vercel.com/docs/plans/hobby) for personal noncommercial use. Budgeted incremental spend is $0. Free usage is finite and service may pause at a limit. The public repository’s [standard GitHub Actions runners](https://docs.github.com/en/billing/concepts/product-billing/github-actions) run checks on changes. No paid compute, plan upgrade, paid database, narration or media delivery is assumed. Obtain approval before enabling additional metered services or spending money.
