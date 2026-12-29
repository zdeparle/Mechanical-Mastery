import {discrete} from '../discrete'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Compare capacity on a good-output basis',
    repair: {
      title: 'Carry the yield through to accepted parts',
      why: 'The production-flow balance in Manufacturing puts unlike processes on the same basis before an economic comparison.',
      url: '/courses/manufacture/13',
      steps: [
        text('One station starts 80 blanks per hour and accepts 90% of them on average. With scrap discarded, this gives 72 accepted parts per hour.'),
        text('A second station starts 75 per hour and accepts 98%, giving 73.5 good parts per hour in the long run.'),
        text('The lower starting rate can still support a higher shipment rate. A long-run average does not guarantee the count in one hour.')
      ]
    },
    checks: [
      decide('Line A starts 120 parts per hour with 80% yield. Line B starts 108 per hour with 90% yield. Assume steady long-run yields, no rework and ample supply. Which line has the higher expected good-output rate?',
        [['A by 12 parts per hour', 'That compares starts before rejected parts are removed.'],
         ['B by 1.2 parts per hour', 'The good-output rates are 96 and 97.2 parts per hour.'],
         ['The two lines tie.', 'The yield change is a ratio of 90 to 80. It more than offsets the reduction in starts.']],
        1, 'Find the expected accepted output for each line separately.',
        [text('Line A accepts 120 × 0.80 = 96 per hour. Line B accepts 108 × 0.90 = 97.2 per hour.'),
         text('The difference favors B by 1.2 parts per hour.')],
        'Over 10 h the expected outputs are 960 and 972 pieces.'),
      discrete(numerical('A first operation accepts 90% of starts. The next accepts 80% of the pieces it receives. Rejected pieces are discarded. How many starts give an expected 540 accepted finished pieces?',
        'Starts', 'count', 750, 0, 'The second yield applies only to pieces that reach it.',
        [text('The expected accepted fraction is 0.90 × 0.80 = 0.72.'),text('Divide 540 by 0.72 to get 750 starts.')],
        'On average 675 reach the second operation and 540 pass it. The realized count can differ.',
        [[600, '600 starts compensate for the first loss only.'], [675, '675 is the expected count entering the second operation.']]),{count:['start','starts','part','parts']})
    ]
  },
  {
    skill: 'Separate setup cost from cost per unit',
    repair: {
      title: 'Write a total cost for each process route',
      why: 'The route comparison in Manufacturing separates a one-time setup charge from cost that grows with quantity. Combining them on the same production basis avoids counting setup repeatedly.',
      url: '/courses/manufacture/01',
      steps: [
        text('Two classroom routes have total costs 200 + 4n and 480 + 2n in the same cost units for n accepted pieces.'),
        text('The second setup costs 280 more and saves 2 per piece. The totals coincide at n = 140.'),
        text('Checking n = 100 gives 600 versus 680. At n = 200 the totals are 1000 versus 880, so the order reverses.')
      ]
    },
    checks: [
      discrete(numerical('One batch can use a setup costing 240 cost units plus 9 per piece, or a setup costing 840 plus 5 per piece. Each setup occurs once and all pieces pass. At what quantity are the two total costs equal?',
        'Batch quantity', 'count', 150, 0, 'Set the two total cost lines equal. The setup difference must be recovered through the per-piece saving.',
        [text('The larger setup costs 840 − 240 = 600 more.'),text('The saving is 9 − 5 = 4 per piece, so equality occurs at 600/4 = 150 pieces.')],
        'Both routes cost 1590 units at equality. One additional piece would favor the larger setup.',
        [[210, '840/4 charges the full second setup against a zero first setup.'], [60, '240/4 uses the smaller setup alone instead of the difference in setups.']]),{count:['part','parts','piece','pieces','unit','units']}),
      decide('The same 360-unit setup cost is incurred once for either batch size. Direct cost is 6 units per accepted part. What happens to average cost per part as the batch grows from 60 to 120 accepted parts?',
        [['It falls from 12 to 6.', 'The setup still contributes a positive amount per part at 120 pieces.'],
         ['It stays at 12.', 'The per-part setup allocation falls as quantity rises.'],
         ['It falls from 12 to 9.', 'Doubling output halves the setup allocation from 6 to 3 per piece.']],
        2, 'Divide each total batch cost by the number of accepted parts.',
        [text('For 60 parts, 360/60 + 6 = 12 units per part.'),text('For 120 parts, 360/120 + 6 = 9 units per part.')],
        'The direct cost remains 6 per part. Only the allocation of the fixed setup changes.')
    ]
  },
  {
    skill: 'Interpret evidence about a mean',
    repair: {
      title: 'Keep the population mean distinct from individual results',
      why: 'The interval estimates from Statistics support claims about average process performance. A limit on every delivered piece needs different evidence.',
      url: '/courses/statistics/07',
      steps: [
        text('A study reports a 95% confidence interval of 4.8 to 5.2 min for mean assembly time. The interval describes uncertainty about the mean under the study assumptions.'),
        text('Its midpoint is 5.0 min and its half-width is 0.2 min. A single job lasting 6 min can occur even if the population mean is 5.0 min.'),
        text('To predict an individual duration, include job-to-job variation as well as uncertainty about the mean.')
      ]
    },
    checks: [
      decide('A team reports a 95% frequentist confidence interval for mean scrap mass per shift. Under the stated sampling model, which interpretation is justified?',
        [['Across repeated samples, about 95% of intervals made this way cover the true mean.', 'Coverage describes the interval procedure under repeated sampling.'],
         ['About 95% of shifts have scrap mass inside this interval.', 'Individual shifts vary around a mean. Their spread needs a different interval.'],
         ['A second sample mean has a 95% chance of falling in this interval.', 'A second sample mean has its own sampling variability. Predicting a new estimate requires a different construction.']],
        0, 'Identify what is fixed and what would change if the study were repeated.',
        [text('In the specified model the population mean is fixed. Sampling new shifts changes the interval endpoints.'),
         text('The 95% statement describes how frequently the resulting intervals contain the fixed mean.')],
        'A larger sample can narrow a mean interval while the variation of individual shifts stays unchanged.'),
      numerical('Independent cycle times have population standard deviation 18 s. For a random sample of 36 cycles, what is the standard deviation of the sample mean?',
        'Standard error', 's', 3, 0.001, 'Independent variances add. Scaling a sum divides its variance by the square of the divisor.',
        [text('The variance of the mean is 36 × 18² / 36² = 9 s².'),text('Taking the square root gives a standard error of 3 s.')],
        'With four times as many independent cycles the standard error would halve to 1.5 s.',
        [[0.5, 'Dividing the standard deviation by 36 misses the square-root dependence.'], [18, '18 s is the spread of individual cycles.']])
    ]
  }
] satisfies Entry[]
