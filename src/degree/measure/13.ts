import figures from '../figures/measure/13'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Experimental design and reproducible reduction',

  question:
    'A new seal appears to lower friction power. The log has thousands of samples but only a few independent comparisons. Which observations can support a decision?',
  goals: [
    'Define experimental units, blocking, treatment order and a target contrast before examining outcomes.',
    'Reduce a synthetic record with explicit checks for units, duplicate identifiers and incomplete pairs.',
    'Use a paired interval and a disclosed sensitivity analysis to evaluate an engineering threshold.',
  ],
  needs: [
    'Compute a sample standard deviation and use a supplied Student t multiplier.',
    'Distinguish a calibrated reading, a time average and variation across independent units.',
  ],
  sections: [
    {
      title: 'Decide what receives the treatment',
      steps: [
        {
          text: 'An experimental unit is the smallest unit assigned a treatment independently under the design. If an entire coating batch receives one recipe, a thousand readings on parts from that batch do not give a thousand independently treated batches.',
        },
        {
          text: 'In a matched comparison, form blocks from similar units before treatment. Assign A and B at random to the two units within each block. If one unit can receive both treatments, randomize order and justify recovery between them. Carryover or irreversible changes can invalidate a crossover.',
        },
        {
          text: 'Select a response, sign and decision criterion before looking at the treatment results. Compare friction power under the same delivered load, speed and duty. Let the response be the loss under A minus the loss under B, in watts. A positive difference favors B. State whether the required improvement concerns the mean, typical unit or worst case.',
        },
        {
          text: 'A paired design uses the independence of different blocks. If the same material lot or fixture day links several blocks, account for that grouping. Deliberate blocking can remove a shared source of variability without treating it as extra replication.',
        },
      ],
    },
    {
      title: 'Make the reduction reproducible',
      steps: [
        {
          text: 'Preserve the unmodified record. Keep block ID, unit ID, treatment code, time, channel, raw reading, unit, quality flag and calibration revision together. Document the analysis version and a separate table of accepted, excluded and unresolved records with reasons.',
        },
        {
          text: 'Check unique identifiers and expected row counts before joining records. An exact duplicate transmission can be marked and counted once if its identity is verified. Two different values with the same identifier require reconciliation. A missing treatment response is not a measured zero.',
        },
        {
          text: 'Use one prespecified reduction per unit. For uniformly sampled channels over the same steady interval a sample mean can suffice. Irregular samples may require a time-weighted integral. If power is the response, align and multiply instantaneous torque and speed before averaging.',
        },
        {
          text: 'Predict how many complete blocks survive a missing record and what signed differences the code returns. The keys are sorted to preserve the analysis order.',
          program: {
            source: `a = {1: 18, 2: 23, 3: 19, 4: 22}
b = {1: 15, 3: 16, 4: 18}
keys = sorted(a.keys() & b.keys())
d = [a[k]-b[k] for k in keys]
print(keys, d, sorted(a.keys() ^ b.keys()))`,
            output: '[1, 3, 4] [3, 3, 4] [2]',
            explain:
              'Matching by ID avoids shifting rows after the missing value. Real imports should check duplicate keys before constructing a dictionary, since assigning a repeated key can overwrite a record.',
          },
        },
      ],
    },
    {
      title: 'Evaluate the block differences',
      steps: [
        {
          text: 'For n complete independent pairs let dᵢ = Aᵢ − Bᵢ. Calculate the mean and sample standard deviation across these n differences. Their standard error is s_d/√n. Under independent identically distributed normal differences the two-sided 95% interval for the mean uses n − 1 degrees of freedom.',
          math: String.raw`\bar d=\frac1n\sum_i d_i,\qquad s_d^2=\frac{\sum_i(d_i-\bar d)^2}{n-1}`,
        },
        {
          text: 'A rule requiring the lower endpoint to exceed a stated margin tests a stronger claim than a positive sample mean. Use the chosen interval consistently. The two-sided lower endpoint differs from a one-sided 95% bound.',
          math: String.raw`[L,U]=\bar d\ \pm\ t_{0.975,n-1}\frac{s_d}{\sqrt n}`,
        },
        {
          text: 'A common additive offset shared exactly within each pair cancels. A treatment-specific bias or a common uncertain scale can remain. The sampling interval by itself does not include all metrological uncertainty.',
        },
        {
          text: 'Report deviations from the planned protocol. Recompute the result under plausible alternative reductions and compare with the prespecified result. A decision that changes when one block is omitted deserves scrutiny. Sensitivity alone is insufficient reason to delete that block.',
        },
      ],
    },
    {title:'Why might dropping a favorable result raise the lower endpoint?',steps:[
      {text:'Five independently randomized matched comparisons yield loss reductions of 2, 3, 3, 4 and 8 W. Assume independent normal differences. Require the lower endpoint of a two-sided 95% interval for mean reduction to exceed 1.50 W. The analysis plan also checks sensitivity to excluding the final block.'},
      {text:'Use the supplied multipliers 2.776 for five pairs and 3.182 for four. With all pairs the mean is 4 W and the squared deviations sum to 22 W².',
        math:'L_5=4-2.776\\sqrt{\\frac{22}{4(5)}}\\approx1.089\\ \\mathrm W'},
      {text:'Without the final pair the mean falls to 3 W and the multiplier rises. The scatter falls enough to dominate both changes.',
        math:'L_4=3-3.182\\sqrt{\\frac{2}{3(4)}}\\approx1.701\\ \\mathrm W'},
      {text:'Only the sensitivity calculation clears the margin. Keep the full-data decision. Investigate what made the final block different and plan an independent repeat before making a stronger claim.'}
    ]},
  ],
  worked: [
    {
      title: 'Count independent comparisons',
      prompt:
        'Five independent stock bars each supply two neighboring coupons. Within each bar one coupon is randomly assigned finish A and the other B. A sensor collects 400 steady samples on each coupon. How many observations enter a paired analysis of mean loss?',
      steps: [
        {
          text: 'There are ten separately treated coupons in five matched blocks. The 400 samples on each coupon support estimation of that coupon’s response.',
        },
        {
          text: 'Each bar contributes one A-minus-B difference. Five independent differences give four degrees of freedom for the sample variance across blocks.',
        },
      ],
      check:
        'The raw file contains 4000 readings. Treating them as independent treatment comparisons would erase the bar and coupon structure.',
    },
    {
      title: 'Reduce an uneven record',
      prompt:
        'A calibrated power trace has values 10, 14 and 14 W at times 0, 1 and 5 s. Assume linear interpolation. Find the time average and compare with the arithmetic sample mean.',
      steps: [
        {
          text: 'From 0 to 1 s the trapezoidal energy is 12 J. From 1 to 5 s power stays at 14 W for 56 J. Total energy is 68 J.',
        },
        { text: 'Divide by 5 s to obtain 13.6 W. The unweighted mean is 38/3 ≈ 12.667 W.' },
      ],
      check: 'The time average lies closer to 14 W because that level occupies most of the interval.',
    },
    {
      title: 'Distinguish evidence of improvement from evidence of enough improvement',
      prompt:
        'Four independent paired differences are 1, 2, 2 and 3 W. Assume normally distributed differences and use a two-sided 95% multiplier of 3.182. Does the interval establish a mean improvement greater than 1 W under a lower-endpoint rule?',
      steps: [
        {
          text: 'The mean is 2 W. The sum of squared deviations is 2 W², giving sample standard deviation √(2/3) W. Standard error is √(2/3)/2 ≈ 0.4082 W.',
        },
        {
          text: 'The interval is approximately 2 ± 1.299 W, or 0.701 to 3.299 W. It lies above zero but includes the 1 W margin.',
        },
      ],
      check:
        'The rule for exceeding 1 W is unmet. A larger or more precise comparison could narrow the interval.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      label: 'Independent paired contrasts',
      unit: '',
      value: 7,
      abs: 0.001,
      slips: [{ value: 14, feedback: 'Each complete matched pair contributes a single A-minus-B contrast.' }],
      prompt:
        'Eight independent blocks each have one A and one B unit. One B record is unusable. Under a prespecified complete-pair analysis, how many contrasts remain?',
      hint: 'A valid contrast needs both members of the same block.',
      solution: [
        {
          text: 'Each intact block supplies one A-minus-B difference. Losing one B record leaves 8 − 1 = 7 contrasts. Document the unmatched A separately.',
        },
      ],
      check:
        'A missingness mechanism related to the treatment outcome could bias an otherwise correct count.',
    },{count:['contrast','contrasts','pair','pairs','paired contrast','paired contrasts','independent paired contrasts','complete pair','complete pairs']}),
    {
      kind: 'choice',
      prompt:
        'Every A unit is tested before lunch and every B unit afterward. Ambient temperature also changes at lunch. Which change most directly protects a follow-up comparison from this time confounding?',
      hint: 'Arrange treatment and time so that a treatment effect can be distinguished from a period effect.',
      options: [
        {
          text: 'Raise the sampling rate for both sets of runs.',
          feedback: 'More data at the same treatment times retain the confounding.',
        },
        {
          text: 'Randomize A versus B order within pairs in each period.',
          feedback: 'Both treatments are then represented under each period’s conditions.',
        },
        {
          text: 'Center both sets of runs on a common grand mean.',
          feedback: 'A common subtraction preserves the original treatment difference.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Cross treatment with period and control local differences by pairing. Preserve times and ambient conditions so remaining drift can be checked.',
        },
      ],
      check: 'A treatment-by-period interaction would require replication in both periods to characterize.',
    },
    {
      kind: 'number',
      label: 'Mean improvement',
      unit: 'W',
      value: 2.5,
      abs: 0.0005,
      slips: [
        { value: -2.5, feedback: 'The declared improvement is A minus B. Check which term is subtracted.' },
      ],
      prompt:
        'Four paired A readings are 42, 39, 44 and 45 W. Their B readings in matching order are 39, 41, 40 and 40 W. Find mean improvement defined as A minus B.',
      hint: 'Keep the negative difference in the pair where B draws more power.',
      solution: [{ text: 'The differences are 3, −2, 4 and 5 W. Their sum is 10 W, giving a 2.5 W mean.' }],
      check: 'The same mean follows from subtracting the complete-pair treatment means.',
    },
    {
      kind: 'choice',
      prompt:
        'Two rows carry the same block, sample and channel identifiers but different sensor values. The reduction protocol requires unique rows. What should the analyst do first?',
      hint: 'An identifier collision gives no evidence for choosing either value.',
      options: [
        {
          text: 'Average both readings as independent repeats.',
          feedback: 'The collision gives no evidence that two observations were actually taken.',
        },
        {
          text: 'Retain the larger value to protect against underestimation.',
          feedback: 'Selecting by response can introduce a systematic bias.',
        },
        {
          text: 'Trace both readings back to the acquisition log.',
          feedback:
            'A traceable correction must establish whether a revision, corruption or identifier error occurred.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Stop automatic use of the conflicting key. Apply a documented resolution rule or report an unresolved record and its effect on the analysis.',
        },
      ],
      check: 'An exact repeated transmission with a confirmed common origin would be handled differently.',
    },
    {
      kind: 'number',
      label: 'Lower endpoint',
      unit: 'W',
      value: 3.6744,
      abs: 0.00055,
      slips: [
        {
          value: 0.372,
          feedback:
            'The interval uses the standard error of the mean. Divide the sample standard deviation by √25.',
        },
      ],
      prompt:
        'For 25 independent normal paired differences the mean is 4.5 W and the sample standard deviation is 2 W. Use the specified two-sided multiplier 2.064. Find the lower endpoint in watts to three decimals.',
      hint: 'The margin is the multiplier times the standard error.',
      solution: [
        {
          text: 'The standard error is 2/5 = 0.4 W. Subtract 2.064·0.4 = 0.8256 W from 4.5 W, giving 3.6744 W, or 3.674 W.',
        },
      ],
      check: 'The upper endpoint is 5.3256 W, symmetric about the mean.',
    },
  ],
  assignment: {
    title: 'Decide whether a seal saves enough power',
    brief:
      'Independent matched seal pairs were tested under the same load, speed and time schedule, with randomized assignment within each pair. Calibrated steady losses in W for pairs 1–7 are A (82, 75, 90, 85, 80, 77, 79) and B (78, 70, 87, 79, 78, 73, missing). The B record for pair 3 was also transmitted twice with a verified identical record ID and value. Use complete pairs, A minus B and a two-sided 95% paired interval. Assume normal independent differences and missingness unrelated to the outcome. Require the lower endpoint to exceed 2.50 W. Use t = 2.571 for six pairs and 2.776 for five.',
    deliverables: [
      'Specify the independent unit, preserve an exclusion table and outline a repeatable reduction from raw power records.',
      'Compute the primary interval and apply the stated margin. Recompute without pair 4 as a sensitivity analysis, preserving the original result.',
      'Write a concise decision memo covering calibration bias, possible missingness and a plan for independent confirmation.',
    ],
    review: [
      {
        text: 'The treatment unit is a seal and each matched pair supplies one difference. Count the duplicate once and log pair 7 as incomplete. Use the fixed steady window, channel alignment and calibration revision for each unit before matching by ID.',
      },
      {
        text: 'The six differences are 4, 5, 3, 6, 2 and 4 W. Their mean is 4 W and sample variance 2 W². The primary interval is approximately 2.516 to 5.484 W. Its lower endpoint narrowly exceeds 2.50 W.',
      },
      {
        text: 'Without pair 4 the mean is 3.6 W and sample variance 1.3 W². The interval becomes about 2.185 to 5.015 W. The primary lower endpoint clears 2.50 W by just 0.016 W, while omitting pair 4 puts it about 0.315 W below the margin. Keep the original decision and report that sensitivity. Check differential calibration and the missing record, then confirm with new independent pairs under the same criterion.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Randomized block designs',
      url: 'https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm',
      lookFor: 'Identify the within-block comparisons and the nuisance variation that blocking can remove.',
    },
    {
      title: 'NIST · Analysis of paired observations',
      url: 'https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm',
      lookFor:
        'Compare the sample size and standard deviation used in the paired interval with those for independent samples.',
    },
    {
      title: 'NIST · Data collection for process control',
      url: 'https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc222.htm',
      lookFor:
        'Relate the timing and structure of a measurement record to the conditions represented in the resulting analysis.',
    },
  ],
} satisfies Week
