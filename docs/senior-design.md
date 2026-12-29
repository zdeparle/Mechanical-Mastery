# An archive scanner in two terms

A clerk indexes the drawing. A technician reads it. A custodian has to account for the sheet. To any one of them, a perfectly sharp image under the wrong number is a failed job.

Begin with [the project charter](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/01) or [the second-term build record](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/01). These are project courses within a self-study sequence. The people, specifications and measurements are fictional. Work with the supplied facsimile scenarios and simulated records. The exercises require no purchases, powered tests, access to an archive or personal information.

## Keep the design record

For each weekly assignment, record the revision you reviewed, your decision, its assumptions and the evidence that could change it. Use **Your work** for that week's answer. Keep a dated decision log alongside the assignments. Give every rejected idea or failed trial a reference that can survive a change of design. Keep your own design separate from the reference machine if you carry both.

| Review | What to bring | What the reviewer can challenge |
| --- | --- | --- |
| [Need and requirements](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/02) | A station timeline, the seven acceptance rows, their owners and observable outcomes | Can a fast acquisition still leave a slow station? |
| [Concept selection](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/06) | Feasibility screens and a sensitivity check on the preference ranking | What would bring the second option back into contention? |
| [Preliminary review](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/07) | The functional interfaces and a common set of operating conditions | Are the exposure, trigger and time budgets compatible? |
| [Design review](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/14) | Controlled definition D1, error budget, faults and independent test plan | Which change would invalidate a prior result? |
| [Test readiness](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/07) | As-run configuration, instrument checks and a rehearsal with a known failure | Would the procedure detect the defect it is meant to find? |
| [Change review](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/11) | B2 discrepancy record, competing hypotheses and predicted B3 response | Does the new evidence support the proposed cause or only the correction? |
| [Final defense](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/14) | An evidence matrix, service record, decision, dissent and retest plan | Which statement would you refuse to sign, and why? |

## Read the reference drawing

The field is 600 mm in X and 400 mm in Y. The sheet stays still. A bridge carries a line sensor along X. One sample represents each cell center. At a pitch of 0.100 mm, 6,000 rows cover X and 4,000 samples cover Y. The first X center is 0.050 mm from the near edge. The last is 0.050 mm inside the far edge.

For the nominal move, each 0.25 m/s² ramp reaches or leaves 50 mm/s in 0.20 s over 5 mm. The two ramps sit outside the 600 mm image field. A 610 mm commanded move therefore takes 12.4 s. A serial 4 s file check would bring that estimate to 16.4 s. These choices are design predictions. They leave open the actual timing, available stroke at other speeds and the response to faults.

| Row | Condition | Evidence needed |
| --- | --- | --- |
| R1 | Cover the field at a nominal pitch no larger than 0.100 mm along either axis. | Log expected locations, exposures, stored rows and the field convention. |
| R2 | Keep the magnitude of registered X error within 80 µm at every prescribed mark. | Freeze calibration before using an independent chart. Preserve signed residuals. |
| R3 | Limit travel during each exposure to 25 µm. | Align exposure gates and position history. Bound between-sample motion. |
| R4 | Allow at most 18 s from a valid start at rest to both parking and successful file verification. | Record the later completion event. Return belongs to R7. |
| R5 | Limit peak local rise on the sheet to 2 K above its initial temperature. | Account for hot spots, lag and repeated exposures. |
| R6 | Identify twelve designated marks unaided under the agreed viewing procedure. | Save the first response independently of any recovery. |
| R7 | Accept 36 correctly linked sheets in a designated 54 minute block. | Account for loading, review, returns, retries and abandoned work. |

Apply the reference conditions of 20–24 °C ambient and flat disposable facsimiles. Alternate builds and laboratory cases state their own inputs. A local change to a classroom case never rewrites the reference specification.

## Eight data investigations

Before opening a review, record a prediction and one observation that would make you reconsider. Save the observation table, calculations and report with the article identifier. Use the indicated comparison or reserved rows to try to disprove your model.

- Trace [queue overflow](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-04) and ask what the average data rate hides.
- Challenge a [concept ranking](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-06) when a third operating condition appears.
- Estimate [heat accumulation on a repeat scan](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-10).
- Find a [delayed exposure](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone1/lab-13) without fitting away the delay.
- Test whether a [matched set of components](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-02) still permits free interchange.
- Check the [motion of a vibrating head](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-05) between sampled points.
- Separate [repeatability from registration error](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-08).
- Compare [two workflows](https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app/courses/capstone2/lab-12) without hiding a difficult batch in the average.

## Make a defensible decision

For each upper limit, compare the full supported interval with the limit. If its upper endpoint meets the limit, this observation supports a pass. If its lower endpoint exceeds the limit, this observation establishes a failure. If the interval crosses the limit, keep the comparison open. Missing, inapplicable and unresolved evidence need different follow-up. Never add margins in different units.

Check that the selected article satisfies each claim in the same configuration. Explain how one adverse observation changes the recommendation. Distinguish an acceptable simulated case from any claim about real equipment, real users, conservation, or physical safety. A responsible decision to withhold release is a valid project result.
