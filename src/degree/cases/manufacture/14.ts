import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  title: 'Can two cavities share a process setting?',
  weeks: ['08', '12', '13', '14'],
  setup: 'A molding tool produces two cable organizers at once. A pooled chart looks broad, but each individual cavity looks consistent. What would you want to know before adjusting the tool?',
  main: {
    brief: 'Two mold cavities each have a 60.700 mm flow-direction span and produce one organizer per cycle. The released part span must lie between 59.880 and 60.100 mm. For this synthetic study take the stable conditioned means and within-cavity standard deviations in mm as known. Cavity A has mean 59.947 and standard deviation 0.012. Cavity B has mean 60.029 and standard deviation 0.016. Both distributions are normal when considered separately. Ignore measurement error. The process screen requires Cpk at least 1.33 in each identifiable cavity. For a separate audit of pooled data assume equal counts and use the supplied population variance identity. Shrinkage is measured relative to the cavity dimension.',
    math: String.raw`\sigma_{\rm pool}^2=\tfrac12(\sigma_A^2+\sigma_B^2)+\tfrac14(\mu_A-\mu_B)^2`,
    tasks: [
      num('What is the mean flow-direction shrinkage for cavity A, expressed as a percentage?',
        'Mean shrinkage', '%', 100*(60.700-59.947)/60.700, 0.0006,
        'Compare the mean conditioned span with the cavity that produced it.', [
          t('Find the linear contraction along the measured direction.', String.raw`\Delta L_A=60.700-59.947=0.753\ \mathrm{mm}`),
          t('Normalize by the pre-shrinkage dimension.', String.raw`s_A=\frac{0.753}{60.700}\approx1.24053\%`),
        ], 'Cavity B has a larger finished part dimension and therefore a smaller shrinkage in this direction.', [
          [100*.753/59.947, 'The reference span is the mold dimension. Dividing by the finished dimension defines a different percentage.'],
          [100*(60.7-59.988)/60.7, 'Pooling both cavities hides their different shrinkage behavior.'],
        ]),
      num('Find the smaller of the two individual Cpk values.',
        'Limiting Cpk', '', 1.479166666666667, 0.001,
        'For each cavity use its nearer specification boundary and its own standard deviation.', [
          t('A lies closer to the lower limit. B lies closer to the upper limit.', String.raw`C_{pk,A}=\frac{59.947-59.880}{3(0.012)}=1.8611`),
          t('Although B has slightly more distance to its nearest boundary, its spread is larger.', String.raw`C_{pk,B}=\frac{60.100-60.029}{3(0.016)}=1.4792`),
        ], 'The smaller dimensional margin need not imply the smaller normalized margin.', [
          [1.86111, 'This checks the cavity with the smaller dimensional margin but omits the effect of B’s larger variation.'],
          [.220/(6*.016), 'Potential capability uses the entire specification width. Include the off-center mean in the required index.'],
        ]),
      num('If someone applies the same Cpk formula to the pooled mean and standard deviation, what numerical index results?',
        'Pooled index', '', 0.8300573566392664, 0.001,
        'The pooled variance includes variation among cavity means as well as variation within each cavity.', [
          t('For equal counts the mean is 59.988 mm. The variance contributions are 0.000200 and 0.001681 mm².', String.raw`\sigma_{\rm pool}=\sqrt{0.001881}=0.0433705\ \mathrm{mm}`),
          t('The lower limit is closer to the combined mean.', String.raw`C_{\rm pool}=0.108/[3(0.0433705)]=0.8301`),
        ], 'Between-cavity separation accounts for most of the pooled variance.', [
          [.108/(3*Math.sqrt(.0002)), 'The variance of the separate means contributes even when both cavities are stable.'],
        ]),
      decide('How should this process review interpret the two analyses?',
        [
          ['Hold both cavities because a pooled normal population misses the requirement.', 'The pooled population is a mixture. The specification explicitly names each identified cavity.'],
          ['Ignore cavity identity in future because both individual means lie within the limits.', 'Means alone do not bound variation. Removing identity would make the required separate comparison impossible.'],
          ['Retain separate monitoring because each cavity passes on its own.', 'Each identified stream meets the stated index. The pooled spread includes their systematic separation.'],
        ], 2,
        'Read the population named by the acceptance rule. Then check whether a mixture has the assumed distribution.', [
          t('Both individual indices exceed 1.33. A mixture of two separated normal populations need not follow a single normal distribution.'),
          t('Keep the pooled statistic as a diagnostic of separation. Review centering opportunities separately from the individual compliance decision.'),
        ], 'A capability study summarizes a stable process. It cannot certify every individual part.'),
    ],
    defend: 'A proposal would rework both cavity inserts immediately based on the pooled index. Give a quantitative argument for or against that action and identify one cause of the observed difference worth investigating first.',
    review: [
      t('With equal cavity dimensions, the conditioned parts differ by 0.082 mm on average. Changing the inserts is only one possible intervention. Local cooling or packing could also produce differential shrinkage.'),
      t('A and B have separate Cpk values of 1.86 and 1.48. Both meet the stated screen. The pooled result of 0.83 is largely driven by the difference between their means.'),
      t('Preserve cavity labels. Compare local temperatures or packing histories and repeat conditioned measurements before committing to a geometry change.'),
    ],
  },
  transfer: {
    brief: 'A new resin changes both means. An idealized pilot model gives μA = 59.904 + 0.008t and μB = 60.010 + 0.006t in mm, where t is extra hold time in seconds from 0 through 6. Use the original standard deviations and per-cavity Cpk rule. Each cycle now takes 30 + t seconds, including handling. Require gross production of at least 213 pieces per hour. Ignore stops and count both pieces before rejection. The controller accepts whole seconds.',
    tasks: [
      {...num('Before applying the whole-second setting, what exact minimum extra hold time does cavity A require?',
        'Minimum extra hold', 's', 2.985, 0,
        'Turn the Cpk requirement into an allowed interval for each mean. Identify the active side for A.', [
          t('A’s lower mean boundary sits 3 × 1.33 standard deviations above the lower specification.', String.raw`\mu_A\ge59.880+3(1.33)(0.012)=59.92788\ \mathrm{mm}`),
          t('Solve for the first time A reaches that value.', String.raw`t_{\min}=(59.92788-59.904)/0.008=2.985\ \mathrm s`),
        ], 'A’s upper capability boundary is not reached anywhere in the pilot interval.', [
          [1.5, 'Three standard deviations correspond to Cpk = 1.00. The required index is larger.'],
        ]),context:'specified limit',limitFeedback:{
          below:'A shorter hold leaves the mean too close to the lower span limit. Compare the available margin with three standard deviations times the required index.',
          above:'A longer time cannot be the first crossing of the lower capability boundary. Solve that equality before checking the whole-second controller and throughput.',
        }},
      decide('Which controller setting satisfies both cavity checks and gross production?',
        [
          ['Four extra seconds', 'Both cavity indices pass at four seconds but the gross production rate falls below 213 pieces per hour.'],
          ['Three extra seconds', 'At three seconds A reaches Cpk ≈ 1.333, B reaches 1.500 and gross output is about 218 pieces per hour.'],
          ['Two extra seconds', 'This setting meets production but leaves the A mean too close to its lower limit.'],
        ], 1,
        'Restrict the setting by B’s upper capability boundary and by the allowed cycle length.', [
          t('B needs a mean no larger than 60.03616 mm. The rate constraint is tighter.', String.raw`t\le4.36,\qquad t\le7200/213-30=3.8028\ \mathrm s`),
          t('Only the 3 s setting lies between the combined bounds.'),
        ], 'Gross output is a rate of parts before disposition. Final yield would be needed to predict accepted output.'),
    ],
    defend: 'Explain why the selected setting is sensitive to a small shift in one cavity. Specify a pilot observation that would matter before production release.',
    review: [
      t('The integer setting must lie between 2.985 and 3.8028 s. At three seconds the A mean clears its lower capability boundary by only 0.00012 mm.'),
      t('Check that A remains centered and stable across representative resin lots. The pilot treats the mean and spread as known. Finite production evidence may leave this small margin unresolved.'),
    ],
  },
  rubric: [
    'Did I keep the shrinkage denominator and the two individual standard deviations explicit?',
    'Did I identify the between-cavity contribution before interpreting the pooled figure?',
    'Did I intersect the two capability windows with gross output and controller resolution?',
  ],
} satisfies StudyCase
