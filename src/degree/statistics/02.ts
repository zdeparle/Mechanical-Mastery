import figures from '../figures/statistics/02'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '02',
  title: 'Events, counting and conditional probability',

  question:
    'A parts depot screens every incoming unit. A flagged part could be faulty or could be one of many good parts that trigger a false alarm. Which fraction should determine the workload at the inspection bench?',
  goals: [
    'Use sample spaces, complements and inclusion–exclusion to combine physical events.',
    'Count ordered and unordered selections with and without replacement.',
    'Apply total probability and Bayes’ rule while distinguishing conditional from marginal independence.',
  ],
  needs: [
    'Use fractions, factorials and basic set operations.',
    'Identify the unit selected and the population it came from.',
  ],
  sections: [
    {
      title: 'Specify the experiment and its events',
      steps: [
        {
          text: 'The sample space contains possible outcomes for one defined experiment. An event is a set of those outcomes. For one unit, let A mean a dimensional flag and B a surface flag. Their intersection contains units with both flags. Their union includes either flag or both.',
        },
        {
          text: 'Assign nonnegative probabilities with total one. For disjoint events the probability of their union is the sum. With overlap, subtract the double-counted probability. A complement often makes an “at least one” calculation easier.',
          math: String.raw`P(A\cup B)=P(A)+P(B)-P(A\cap B),\qquad P(A^c)=1-P(A)`,
        },
        {
          text: 'Conditioning restricts the reference set. For P(B) positive, divide the probability of both events by the probability of B. Rearranging gives the multiplication rule for a sequence of events.',
          math: String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)},\quad P(A\cap B)=P(A\mid B)P(B)`,
        },
        {
          text: 'Independence means P(A ∩ B) = P(A)P(B). Two disjoint events with positive probability cannot be independent. Observing one rules the other out. Shared material lots or environments can also make otherwise separate failures dependent.',
        },
      ],
    },
    {
      title: 'Count equally likely outcomes carefully',
      steps: [
        {
          text: 'If k successive positions each have n possible labels with unrestricted repetition, there are nᵏ ordered sequences. Without replacement the choices shrink one at a time. If order is ignored, each subset has k! possible arrangements.',
          math: String.raw`P_{n,k}=\frac{n!}{(n-k)!},\qquad \binom nk=\frac{P_{n,k}}{k!}`,
        },
        {
          text: 'For a uniform sample of k items from N distinct items, D of which are marked, count samples with exactly j marks by choosing separately from the marked and unmarked groups. Both j and k − j must fit their respective groups. Since 0 ≤ j ≤ D and 0 ≤ k − j ≤ N − D, the range is max(0, k − N + D) ≤ j ≤ min(k, D).',
          math: String.raw`P(J=j)=\frac{\binom Dj\binom{N-D}{k-j}}{\binom Nk}`,
        },
        {
          text: 'Predict the number of unordered two-item samples containing at least one of the two marked items. The inner loop only visits later indices, so each pair appears once.',
          program: {
            source: `items = [1, 1, 0, 0, 0]
hits = total = 0
for i in range(len(items)):
    for j in range(i+1, len(items)):
        total += 1
        hits += int(items[i] + items[j] > 0)
print(hits, total)`,
            output: '7 10',
            explain:
              'Only three pairs consist entirely of unmarked items. Dividing seven by ten is justified when all ten distinct pairs are equally likely.',
          },
        },
        {
          text: 'Sampling with replacement from a well-mixed lot preserves the same probabilities on each independent draw. Without replacement, a first marked item changes the remaining fraction. A simple ratio of counts requires equally likely elementary outcomes.',
        },
      ],
    },
    {
      title: 'Update after a test result',
      steps: [
        {
          text: 'Partition the population into disjoint, exhaustive causes C₁ through Cₘ of positive probability. For an observed event E, each cause contributes its prior share times the conditional chance of the observation. Summing the contributions gives the overall observation probability.',
          math: String.raw`P(E)=\sum_j P(E\mid C_j)P(C_j)`,
        },
        {
          text: 'For a possible observation E, normalize one contribution by that total to get the probability of the cause given the observation. The test sensitivity P(flag | fault) and the fraction faulty among flags P(fault | flag) condition on different groups.',
          math: String.raw`P(C_i\mid E)=\frac{P(E\mid C_i)P(C_i)}{\sum_jP(E\mid C_j)P(C_j)}`,
        },
        {
          text: 'Suppose two requests A and B occur independently within each of two service groups. Let w be the first group’s share and aᵢ, bᵢ the two request probabilities within group i. The joint rate is a weighted average of the within-group products. Compare it with multiplying the two separately averaged rates.',
          math: String.raw`P(A\cap B)-P(A)P(B)=w(1-w)(a_1-a_2)(b_1-b_2)`,
        },
        {
          text: 'For two equally common groups take (a₁, b₁) = (0.10, 0.80) and (a₂, b₂) = (0.50, 0.20). The pooled joint probability is 0.09. The pooled rates 0.30 and 0.50 would give 0.15 under independence. A record of A changes the likely group, which changes the chance of B.',
        },
        {
          text: 'A second screen may share a failure mechanism with the first. For two flags, the multiplication rule within the faulty group gives P(first | fault)P(second | first, fault). The second factor equals the ordinary sensitivity of the second test only if knowing the first outcome does not change the chance of a second flag within that group. Multiplying false-positive probabilities requires a separate independence assumption among good parts.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Count units needing review once',
      prompt:
        'In one production stream 8% of units have a size flag, 5% have a surface flag and 2% have both. A unit needs one review if either flag occurs. What share needs review? Among size flags, what share also has a surface flag?',
      steps: [
        { text: 'The union has probability 0.08 + 0.05 − 0.02 = 0.11. Eleven percent need review.' },
        {
          text: 'Among size flags the reference set is 8% of units. The fraction with both flags is 0.02/0.08 = 0.25.',
        },
      ],
      check: 'Independence would predict overlap 0.08·0.05 = 0.004. The stated overlap is larger.',
    },
    {
      title: 'Check a small lot without replacement',
      prompt:
        'Eight distinct fittings include two with a burr. Choose three uniformly without replacement. Find the probability of detecting at least one burr under perfect inspection.',
      steps: [
        {
          text: 'There are 56 distinct unordered samples and 20 samples chosen entirely from the six good parts.',
        },
        {
          text: 'The chance of missing both burrs is 20/56. The detection probability is 36/56 = 9/14 ≈ 0.6429.',
        },
      ],
      check: 'Drawing good fittings sequentially gives (6/8)(5/7)(4/6) = 20/56 for the miss probability.',
    },
    {
      title: 'Interpret a rare alarm',
      prompt:
        'A thermal anomaly occurs on 0.5% of cycles. A monitor flags 98% of affected cycles and 2% of unaffected cycles. What fraction of flagged cycles are affected under this model?',
      steps: [
        {
          text: 'For 10000 cycles the expected count affected is 50. The expected true flags are 0.98·50 = 49. The expected false flags are 0.02·9950 = 199.',
        },
        {
          text: 'Normalize by the total flag probability. The conditional probability is 49/(49 + 199) ≈ 0.1976.',
        },
      ],
      check: 'The unaffected group is much larger. Even a low false-positive rate can supply most flags.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Probability of either flag',
      unit: '',
      value: 0.29,
      abs: 0.0005,
      slips: [
        { value: 0.34, feedback: 'The shared 5% was counted once in each marginal. Subtract it once.' },
      ],
      prompt:
        'The probability of flag A is 0.20, flag B is 0.14 and both is 0.05. Find the probability of at least one flag.',
      hint: 'Break the union into A only, B only and both.',
      solution: [
        {
          text: 'Add the two marginal probabilities and subtract the overlap. The result is 0.20 + 0.14 − 0.05 = 0.29.',
        },
      ],
      check: 'The union must be at least 0.20 and no larger than 0.34.',
    },
    {
      kind: 'choice',
      prompt:
        'Each item is assigned exactly one of two grades. Both grades have positive probability. Are the events “grade A” and “grade B” independent for a single item?',
      hint: 'Compare the probability of both with the product of their probabilities.',
      options: [
        {
          text: 'No. Their joint probability is below the product.',
          feedback: 'Mutually exclusive positive-probability events are dependent.',
        },
        {
          text: 'Yes. Different grade names imply unrelated outcomes.',
          feedback: 'Assigning grade A excludes grade B on the same item.',
        },
        {
          text: 'Only if both probabilities equal one half.',
          feedback: 'The product would then be one quarter, while the joint probability would still be zero.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'A single item cannot be assigned both grades. Once its grade is known, the other event has conditional probability zero.',
        },
      ],
      check: 'Grades on two independently drawn items form a different experiment.',
    },
    discrete({
      kind: 'number',
      label: 'Distinct samples',
      unit: '',
      value: 20,
      abs: 0.01,
      slips: [
        { value: 120, feedback: 'That counts ordered triples. Each unordered set appears in six orders.' },
      ],
      prompt:
        'Choose three distinct motor housings from six for inspection. Every housing is individually labeled and test order is irrelevant. How many different samples are possible?',
      hint: 'Count ordered selections first, then remove the number of orderings within each set.',
      solution: [{ text: 'There are 6·5·4 = 120 ordered triples. Divide by 3! = 6 to obtain 20 samples.' }],
      check: 'Choosing the complementary three housings gives the same count.',
    },{count:['sample','samples','combination','combinations']}),
    {
      kind: 'choice',
      prompt:
        'Two identical optical tests examine the same part under unchanged lighting. What evidence would justify squaring the single-test false-positive probability to predict two false positives?',
      hint: 'Restrict attention to genuinely good parts.',
      options: [
        {
          text: 'Equal sensitivity on known defective parts.',
          feedback: 'Sensitivity describes faulty parts and does not characterize dependence on good ones.',
        },
        {
          text: 'Independent flags at equal rates on good parts.',
          feedback: 'The conditional multiplication rule then yields the square of the common rate.',
        },
        {
          text: 'A shared light source for both inspections.',
          feedback: 'Shared lighting can create correlated false alarms.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Evaluate P(second flag | first flag, good). It must equal the common P(flag | good) for this product under the stated model.',
        },
      ],
      check:
        'Perfectly repeated errors give the single-test rate for two flags, much larger than its square for a rate between zero and one.',
    },
    {
      kind: 'number',
      label: 'Conditional fault probability',
      unit: '',
      value: 1 / 3,
      abs: 0.00055,
      slips: [
        {
          value: 0.8,
          feedback: 'That is the sensitivity. Divide true-flag probability by all-flag probability.',
        },
      ],
      prompt:
        'A batch has 2% faults. A test flags 80% of faulty parts. The total probability of a flag is 4.8%. Find the probability of a fault given a flag to three decimal places.',
      hint: 'First find the probability of both a fault and a flag.',
      solution: [
        { text: 'The true-flag probability is 0.02·0.80 = 0.016. Dividing by 0.048 gives 1/3 ≈ 0.333.' },
      ],
      check: 'In 3000 items the model expects 48 true flags among 144 flags.',
    },
  ],
  assignment: {
    title: 'Route flagged shipments to an inspection bench',
    brief:
      'Depot A supplies 70% of incoming units and depot B supplies the rest. Fault rates are 1% from A and 6% from B. In each depot the screen flags 92% of faulty units and 2% of good units. Use the model to forecast a 10000-unit intake.',
    deliverables: [
      'Construct a depot-by-fault table of expected counts and the expected flags in each cell.',
      'Estimate the expected bench workload, the fault probability among flags and the probability a flag came from B.',
      'An engineer claims most flagged units came from B simply because most faults came from B. Assess the reasoning and the result separately.',
    ],
    review: [
      {
        text: 'A contributes expected counts of 70 faulty and 6930 good. B contributes 180 faulty and 2820 good. Expected flags are 64.4 and 138.6 from A, then 165.6 and 56.4 from B. Fractional expected counts are permissible.',
      },
      {
        text: 'The expected workload is 425 flags. Of the flag probability, 230/425 ≈ 54.12% is associated with true faults. The share originating at B is 222/425 ≈ 52.24%.',
      },
      {
        text: 'B supplies 180/250 = 72% of actual faults under this model. False positives shift the composition of the bench population. The claim about the majority is correct for these rates, but requires the flag calculation. For example, raise only the false-positive rate to 3% in both depots. Expected flags from A become 64.4 + 207.9 = 272.3, while B contributes 165.6 + 84.6 = 250.2. A now supplies most flags even though B still supplies most faults.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State STAT 414 · Counting Techniques',
      url: 'https://online.stat.psu.edu/stat414/Lesson03',
      lookFor: 'Distinguish permutations from combinations by asking whether the final order matters.',
    },
    {
      title: 'Penn State STAT 414 · Bayes’ Theorem',
      url: 'https://online.stat.psu.edu/stat414/Lesson06',
      lookFor:
        'Compare the prior route proportions with the route proportions after observing a test result.',
    },
    {
      title: 'MIT 18.05 · Probability readings',
      url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf',
      lookFor:
        'Use the sections on conditional probability and independence to write the multiplication rule in both orders.',
    },
  ],
} satisfies Week
