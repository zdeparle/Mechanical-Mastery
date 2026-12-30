import figures from '../figures/practice/13'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Professional judgment, conflicts and material omissions',

  question:
    'A draft report says every specimen passed. The log contains two early failures and two interrupted runs. How should the reviewer correct the claim and respond to a personal interest in the supplier?',
  goals: [
    'Distinguish a completed success, a failure and an incomplete observation under a written test plan.',
    'Quantify the strength of a zero-failure result under an explicit sampling model.',
    'Prepare a truthful correction, disclose a conflict and identify a competent independent review path.',
  ],
  needs: [
    'Use independent Bernoulli trial probabilities and a one-sided confidence statement.',
    'Track a revision, its evidence and the people responsible for a decision.',
  ],
  sections: [
    {
      title: 'Match the claim to the underlying record',
      steps: [
        {
          text: 'A technical conclusion needs a scope, an observation period and a decision rule. A test lasting one million cycles can support a statement about reaching that endpoint under the observed conditions. It cannot establish indefinite service life or performance under untested loads.',
        },
        {
          text: 'For a fixed cycle target, reaching the target without failure is a completed success. A confirmed earlier failure is an observed failure. A healthy specimen removed before the target has an unknown target outcome. Record the last verified exposure and the reason for interruption.',
        },
        {
          text: 'For lifetime analysis a surviving unit is right-censored at its last verified observation. Even a completed target success can have an unknown eventual failure time. An interruption related to observed damage can make censoring informative and require a different model.',
        },
        {
          text: 'Use a reconciliation of started runs, confirmed passes, confirmed failures and unresolved results. Report any exclusion and its rationale. Preserving the original evidence protects later reviewers from treating a summary denominator as the entire sample.',
          math: String.raw`N_{\rm started}=N_{\rm pass}+N_{\rm fail}+N_{\rm unresolved}`,
        },
      ],
    },
    {
      title: 'Limit what zero observed failures can show',
      steps: [
        {
          text: 'Consider a fixed sample of n independently selected comparable units. Each has common probability p of reaching a stated endpoint under the defined conditions. Observe every outcome completely. The probability that all pass is pⁿ.',
        },
        {
          text: 'When all n pass, invert the exact binomial test for a one-sided lower confidence bound. At confidence level 1 − α the endpoint solves the equation below for the lower value p_L.',
          math: String.raw`p_L^n=\alpha,\qquad p_L=\alpha^{1/n}`,
        },
        {
          text: 'This bound belongs to a repeated-sampling procedure. It does not assign a posterior probability to a particular unknown p. A selective subset of surviving units or a run stopped when a favorable count was reached does not meet the stated sampling plan.',
        },
        {
          text: 'Predict which of these complete, all-success samples first produces a 95% lower bound above 0.90. The calculation is conditional on the independent fixed-sample assumptions.',
          program: {
            source: `sizes = [10, 20, 30]
lower = [0.05**(1/n) for n in sizes]
print([round(p, 4) for p in lower])`,
            output: '[0.7411, 0.8609, 0.905]',
            explain:
              'All three observed proportions equal one. More independent complete trials provide a stronger lower bound under the same model.',
          },
        },
        {
          text: 'For a target bound 0 < p₀ < 1, require p₀ⁿ ≤ α. Take logs and divide by ln p₀, reversing the inequality because that logarithm is negative. Round up to ensure the lower bound is at least the target. This is a calculation for the specified zero-failure plan, not a universal qualification rule.',
          math: String.raw`n\ge\frac{\ln\alpha}{\ln p_0}`,
        },
      ],
    },
    {
      title: 'Make responsibility visible',
      steps: [
        {
          text: 'The ASME and NSPE codes emphasize public welfare, competence, accurate communication and conflicts of interest. Use the assigned code texts to analyze the fictional cases. A professional code, a project’s signoff procedure and applicable legal obligations have different scopes.',
        },
        {
          text: 'A reviewer with a financial or personal connection to a supplier should disclose it through the relevant process before participating in the affected judgment. In this course an independent reviewer takes over the disputed decision. A disclosure alone does not correct an inaccurate report.',
        },
        {
          text: 'Preserve the original and issue a linked correction that names the affected claim, evidence, uncertainty, scope and decision consequences. Identify who received the prior version and how the correction reaches them. Restrict sensitive material to the appropriate recipients.',
        },
        {
          text: 'A credible danger requires prompt attention through the applicable channels. NSPE Rule II.1.a addresses circumstances in which engineering judgment is overruled and life or property is endangered. Identify the responsible employer or client and any appropriate authority under the actual circumstances. Never infer blanket permission to publish confidential records.',
        },
      ],
    },
    {title:'How far can the missing reports move a conclusion?',steps:[
      {text:'A review registers 50 assemblies before testing. Forty-four records show that the target was met, two record a miss and four have unreadable logs. The review criterion is at least 90% success among these 50 assemblies. It makes no population claim.'},
      {text:'Bound the observed group by assigning the four unknown results first to misses and then to successes. These are limits on what the records could eventually show.',
        math:'\\frac{44}{50}\\le f\\le\\frac{48}{50}'},
      {text:'The range from 88% to 96% crosses the criterion. Retrieving one documented success would establish the required 45 successes. Four confirmed misses would put the group below the threshold. Dividing by 46 answers a different question about readable logs alone. Preserve the missing status until evidence resolves it.'}
    ]},
  ],
  worked: [
    {
      title: 'Rebuild the denominator',
      prompt:
        'A fixed-endpoint study started 25 units. Twenty reached the endpoint intact, three failed early and two were removed intact when their recorders stopped halfway. State what can be counted without an additional statistical model.',
      steps: [
        {
          text: 'There are 20 confirmed successes, 3 observed failures and 2 unresolved outcomes. Of 23 known outcomes, 20/23 ≈ 86.96% succeeded.',
        },
        {
          text: 'Across the 25 started units the fraction that actually met or would have met the endpoint could range from 20/25 = 80% to 22/25 = 88%, depending on the unresolved outcomes.',
        },
      ],
      check:
        'Those endpoints describe possible completions of this sample. They are not population confidence limits, and the known-outcome fraction may be biased.',
    },
    {
      title: 'Evaluate a fully observed zero-failure result',
      prompt:
        'Twelve independently sampled comparable specimens all meet a fixed endpoint. Under the common-probability model find the one-sided 95% exact lower bound on success probability.',
      steps: [
        { text: 'Set α = 0.05 and solve p_L¹² = 0.05. This gives 0.05 raised to 1/12, about 0.7791.' },
        {
          text: 'A defensible report states 12 of 12 reached the endpoint, with lower confidence bound about 77.91% for the specified test population and conditions.',
        },
      ],
      check:
        'Under a true success probability near 0.7791, twelve successes occur with probability about 0.05. Observing twelve successes alone falls short of establishing a 95% lower bound of 0.95.',
    },
    {
      title: 'Correct a material omission',
      prompt:
        'A supplier summary reports an average energy saving of 18% only among completed runs. Two failed runs are omitted. The author has a bonus linked to the supplier’s selection. What should an independent review record contain?',
      steps: [
        {
          text: 'Retain the 18% statistic with its exact denominator and conditions. Add the failure counts, causes known so far, missing energy outcomes and the consequence for any proposed all-run claim. Avoid inventing energy values for the failures.',
        },
        {
          text: 'Disclose the selection incentive, obtain an independent assessment and issue a revision linked to the prior version. Identify recipients whose decisions may have used the incomplete statement.',
        },
      ],
      check:
        'The numeric average could be arithmetically correct among completed runs while the unrestricted conclusion remains unsupported.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      label: 'Unresolved units',
      unit: '',
      value: 4,
      abs: 0.001,
      slips: [
        {
          value: 7,
          feedback:
            'The three confirmed failures have known outcomes. Only the remaining records are unresolved.',
        },
      ],
      prompt:
        'Forty distinct units began a fixed-endpoint test. Thirty-three passed and three failed before the endpoint. No other final outcomes are known. How many are unresolved?',
      hint: 'Account for every started unit exactly once.',
      solution: [
        { text: 'The record accounts for 33 + 3 = 36 final outcomes. The remaining 40 − 36 = 4 units have unresolved outcomes.' },
      ],
      check: 'The three groups sum to the original 40 units.',
    },{count:['unit','units','specimen','specimens']}),
    {
      kind: 'choice',
      prompt:
        'A specimen reaches 60000 cycles without failure before a logger fault ends observation. The target is 100000 cycles. Which statement preserves the evidence?',
      hint: 'Separate the final verified exposure from the unobserved target outcome.',
      options: [
        {
          text: 'It met the target with no recorded failure.',
          feedback: 'The remaining 40000 cycles were not observed.',
        },
        {
          text: 'It survived 60 000 cycles with the target open.',
          feedback: 'The statement records the evidence and the missing endpoint separately.',
        },
        {
          text: 'It failed mechanically at 60 000 cycles.',
          feedback: 'A logger fault does not establish a mechanical failure.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Record the last verified cycle and the reason for termination. Examine whether that reason could depend on the underlying condition before applying a censoring model.',
        },
      ],
      check: 'Reaching the full target intact would support a different endpoint classification.',
    },
    {
      kind: 'number',
      label: 'Lower confidence bound',
      unit: '%',
      value: 100 * 0.05 ** (1 / 24),
      abs: 0.005,
      slips: [
        {
          value: 100,
          feedback: 'The sample proportion is one. The lower confidence limit allows for finite sample size.',
        },
      ],
      prompt:
        'All 24 independent, comparable specimens in a fixed complete study reach the target. Under a common Bernoulli success probability, find the one-sided 95% exact lower confidence bound in percent to two decimals.',
      hint: 'Solve the all-success probability equation with α = 0.05.',
      solution: [{ text: 'Solve p²⁴ = 0.05. The lower endpoint is 0.05^(1/24) ≈ 0.882654, or 88.27% to two decimals.' }],
      check: 'Raising the unrounded fractional result to the 24th power gives 0.05.',
    },
    {
      kind: 'choice',
      prompt:
        'The assigned decision reviewer owns a financial interest in one bidder. An incorrect test summary also favors that bidder. Under the course’s independent-review rule, what response addresses both issues?',
      hint: 'A personal conflict and a material data error require separate corrective actions.',
      options: [
        {
          text: 'Disclose the interest but leave the summary unchanged.',
          feedback: 'The technical error continues to mislead recipients.',
        },
        {
          text: 'Correct the summary privately and keep the interest undisclosed.',
          feedback: 'The conflicted decision role remains unaddressed.',
        },
        {
          text: 'Disclose, reassign the review and document the correction.',
          feedback: 'The personnel issue and the evidence problem both receive explicit treatment.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Preserve the supporting material, explain the consequence of the error and notify affected decision makers through the proper channels. Document who assumes the independent review.',
        },
      ],
      check: 'Disclosure alone cannot repair a false technical claim.',
    },
    discrete({
      kind: 'number',
      label: 'Minimum fixed sample size',
      unit: '',
      value: 29,
      abs: 0.001,
      slips: [{ value: 28, feedback: 'Rounding down leaves a lower confidence bound just below 0.90.' }],
      prompt:
        'Under a fixed independent Bernoulli plan with complete outcomes, what is the smallest whole sample for which all successes give a one-sided 95% lower confidence bound at least 0.90?',
      hint: 'Solve 0.05 raised to 1/n at least 0.90, remembering that ln(0.90) is negative.',
      solution: [
        { text: 'Require n ≥ ln(0.05)/ln(0.90) ≈ 28.43. Plan 29 trials before starting.' },
      ],
      check: 'Twenty-eight successes give about 0.8985. Twenty-nine give about 0.9019.',
    },{count:['trial','trials','specimen','specimens']}),
  ],
  assignment: {
    title: 'Correct a fatigue summary before a procurement decision',
    brief:
      'A fictional review plan specifies 32 independent specimens under one defined loading history. The internal acceptance rule requires at least 30 known endpoint outcomes and zero observed failures. The log contains 28 specimens intact at the target, two confirmed earlier failures and two interrupted while still intact. The draft says “All tested specimens passed” and quotes a zero-failure bound using only 28 successes. A reviewer has a paid consulting relationship with the supplier. The course procedure requires independent review of any such conflict.',
    deliverables: [
      'Reconstruct all outcome groups, report the fraction among known outcomes and possible pass fractions among starts. Apply the written rule without substituting a new one.',
      'Explain the error in the draft bound and write a replacement statement for a purchasing audience. Separate confirmed observations from unresolved causes.',
      'Use the professional readings to outline conflict disclosure, correction distribution, record preservation, competent review and the response if credible danger is raised.',
    ],
    review: [
      {
        text: 'Thirty outcomes are known, including two failures. Among them 28/30 ≈ 93.33% passed. Possible completed-sample fractions range from 28/32 = 87.5% to 30/32 = 93.75%. The required outcome count is met and the zero-failure condition is violated.',
      },
      {
        text: 'The all-success bound cannot be applied after selecting only survivors. A purchasing summary could read “The trial started with 32 specimens. Twenty-eight reached the target intact, two failed early and two runs ended before their outcomes were known. The required 30 known outcomes are available, but two observed failures violate the acceptance rule. Hold this decision for independent review of the results and interruptions.” The record establishes neither a failure cause nor a fleet success probability. Even if both interrupted specimens later met the target, the two recorded failures would still violate the rule.',
      },
      {
        text: 'Preserve the original log and draft. Disclose the consulting relationship and assign a competent independent reviewer. Correct the claim for all affected recipients and record the decision hold. Escalate credible danger promptly under applicable procedures, including the NSPE provisions on overruled judgment where relevant. Protect confidential information throughout.',
      },
    ],
  },
  readings: [
    {
      title: 'NSPE · Code of Ethics for Engineers',
      url: 'https://www.nspe.org/sites/default/files/resources/pdfs/Ethics/CodeofEthics/NSPECodeofEthicsforEngineers.pdf',
      lookFor:
        'Read Rules II.1 through II.4 for public welfare, competent review, factual reporting and conflict disclosure.',
    },
    {
      title: 'ASME Policy 15.7 · Ethics',
      url: 'https://www.asme.org/getmedia/3e165b2b-f7e7-4106-a772-5f0586d2268e/p-15-7-ethics.pdf',
      lookFor:
        'Compare the engineering society’s canons on public welfare, competence, conflicts and proprietary information.',
    },
    {
      title: 'NIST · Censoring in reliability data',
      url: 'https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm',
      lookFor:
        'Identify the distinction between a recorded failure time and a specimen last observed intact.',
    },
    {
      title: 'NIST · Exact binomial confidence limits',
      url: 'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/exacbici.htm',
      lookFor:
        'Find how one-sided exact binomial limits differ from two-sided limits and connect the all-success case to the binomial tail.',
    },
  ],
} satisfies Week
