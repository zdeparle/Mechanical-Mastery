import figures from '../figures/statistics/03'
import type { Week } from '../types'

export default {
  figures,
  id: '03',
  title: 'Discrete counts, waiting and reliability',

  question:
    'A service kit contains one replacement module. Does an average of fewer than one failure per visit make the kit adequate, or does the decision depend on a tail probability?',
  goals: [
    'Define the support, mass function and moments of a discrete random variable.',
    'Choose among binomial, geometric, hypergeometric and Poisson models using the sampling mechanism.',
    'Evaluate a reliability or spare-parts decision under independent events and a shared disruption.',
  ],
  needs: [
    'Count samples using combinations and calculate complements.',
    'Sum a geometric series and distinguish conditional from unconditional probabilities.',
  ],
  onPaper: {
    after:"Model events over a specified exposure",
    title:"Was the busy part of the shift chosen in advance?",
    ask:"A feeder logs five interruptions over six hours. Four occur in the first of three fixed two-hour blocks. Under a homogeneous Poisson process of positive rate, condition on the five interruptions. Derive the chance of at least four in block one. How does it change if the engineer inspected all three blocks and reported the busiest?",
    steps:[
      {text:"Write m for the expected count in two hours and K for the first count. Independent counts in the first block and the remaining four hours have means m and 2m. Divide their joint probability by the probability of five overall.",
        math:"P(K=k\\mid N=5)=\\frac{e^{-3m}m^k(2m)^{5-k}}{k!(5-k)!}\\frac{5!}{e^{-3m}(3m)^5}"},
      {text:"The unknown rate cancels. This leaves a binomial count with five trials and probability 1/3. For one preselected block, include both four and five.",
        math:"P(K\\ge4\\mid N=5)=5(1/3)^4(2/3)+(1/3)^5=11/243"},
      {text:"Two blocks cannot each contain four of the five interruptions. Add the three disjoint probabilities. The chance rises from about 4.53% for one named block to 13.58% for the busiest."},
    ],
    verify:"The conditional mean is 5/3 interruptions per block. Summing over three blocks recovers the known total. Sliding a two-hour window continuously would create a different search with overlapping candidates.",
  },
  sections: [
    {
      title: 'Translate outcomes into a count',
      steps: [
        {
          text: 'A random variable maps outcomes of an experiment to numbers. For a discrete variable X, its support lists possible values and the mass p(x) gives P(X = x). All masses are nonnegative and sum to one. The distribution function F(t) adds masses at values no larger than t.',
        },
        {
          text: 'The expectation is a probability-weighted mean. It can lie between possible counts. When inventory cost is nonlinear, average the cost for each count. Substituting the mean count into the cost formula can give a different result.',
          math: String.raw`E[g(X)]=\sum_x g(x)p(x),\qquad \operatorname{Var}(X)=E[X^2]-E[X]^2`,
        },
        {
          text: 'An indicator equals one if an event occurs and zero otherwise. Its expectation is the event probability. Expectations add even for dependent indicators. For independent indicators their variances also add. If two indicators describe the same failure, their sum is twice one indicator and its variance is four times the single variance. Adding the two variances would then understate the spread.',
        },
        {
          text: 'For independent Bernoulli trials, a failure indicator with probability p has variance p(1 − p). A fixed count of n such trials gives the binomial moments below.',
          math: String.raw`E[X]=np,\qquad \operatorname{Var}(X)=np(1-p)`,
        },
      ],
    },
    {
      title: 'Fix the trial count or wait for an event',
      steps: [
        {
          text: 'If the number of trials n is fixed, the trials are independent and each has the same probability p of the counted event, every arrangement with k events has the same probability. Count those arrangements with a binomial coefficient.',
          math: String.raw`P(X=k)=\binom nk p^k(1-p)^{n-k},\quad k=0,\ldots,n`,
        },
        {
          text: 'Without replacement from a finite lot with a known count of marked items, the trial outcomes are dependent. Use a hypergeometric model for a uniform sample. A small sampling fraction can make the binomial a useful approximation, but the possible counts must still be checked.',
        },
        {
          text: 'If the trial number T of the first event is of interest, assume independent trials with constant event probability p greater than zero. A run of k − 1 misses followed by a hit has the geometric probability below. Here the successful trial is included.',
          math: String.raw`P(T=k)=(1-p)^{k-1}p,\quad P(T>k)=(1-p)^k,\quad E[T]=1/p`,
        },
        {
          text: 'For each possible waiting time T, exactly T terms of the sequence 1{T > k}, k = 0, 1, … equal one. Their expected sum is therefore E[T] = 1 + (1 − p) + (1 − p)² + … = 1/p. A geometric waiting time is memoryless. Even after many misses, the conditional chance of a hit on the next trial is still p. Wear or changing operators can invalidate this assumption.',
        },
      ],
    },
    {
      title: 'Model events over a specified exposure',
      steps: [
        {
          text: 'A homogeneous Poisson process has independent counts on disjoint intervals, constant rate λ per exposure unit and negligible chance of multiple events within a sufficiently short interval relative to its length. Over exposure t the count has mean and variance m = λt.',
          math: String.raw`P(N=k)=e^{-m}\frac{m^k}{k!},\qquad k=0,1,\ldots`,
        },
        {
          text: 'Suppose a van carries two units and the visit requires one, three or five units with probabilities 0.6, 0.3 and 0.1. The visit runs short with probability 0.4. Write the number unfilled as the positive part of demand minus stock.',
          math: String.raw`E[\max(X-2,0)]=0(0.6)+1(0.3)+3(0.1)=0.6`,
        },
        {
          text: 'That average counts unfilled units per visit. The chance of any shortage counts visits. A cost per unit and a fixed charge per interrupted visit therefore multiply different quantities.',
        },
        {
          text: 'A Poisson count has no finite upper bound. This can approximate many independent rare-event trials with m = np. It is a poor description if a hard limit on the count matters or events arrive in clusters.',
        },
        {
          text: 'Predict how the available coverage changes when the stock increases by one. Compute each mass from its predecessor instead of recalculating factorials.',
          program: {
            source: `from math import exp
m = 1.5
mass = exp(-m)
covered = mass
for k in range(1, 3):
    mass *= m/k
    covered += mass
print(round(covered, 6), round(1-covered, 6))`,
            output: '0.808847 0.191153',
            explain:
              'The loop includes counts 0, 1 and 2. With two spares and one spare used per event, the uncovered probability is the upper tail beginning at three.',
          },
        },
        {
          text: 'For independent components in series, mission success requires all components to survive. Multiply survival probabilities. For independent parallel components where any one surviving suffices, multiply failure probabilities first and take the complement. A common supply can invalidate both independence arguments. For example, suppose a common operating state is mild on 80% of runs and harsh otherwise. Each of two channels fails with probability 0.05 in mild conditions and 0.25 in harsh conditions, independently within each state. The chance both fail is 0.8 × 0.05² + 0.2 × 0.25² = 0.0145. Squaring the pooled rate 0.09 gives only 0.0081.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Budget the cost of a shortage',
      prompt:
        'A visit needs X replacement belts with probabilities 0.6, 0.3 and 0.1 for X = 0, 1 and 2. Carrying one belt costs 4 units for the visit. Each unmet request costs 50 units. Compare carrying zero or one.',
      steps: [
        {
          text: 'With no belt, expected unmet requests equal E[X] = 0.3 + 2·0.1 = 0.5. Expected cost is 25 units.',
        },
        {
          text: 'With one belt, only X = 2 produces a shortage. Its probability is 0.1 and the shortage is one. Expected cost is 4 + 50·0.1 = 9 units.',
        },
      ],
      check:
        'Evaluating the shortage at the mean demand of 0.5 would incorrectly predict zero unmet requests with one belt.',
    },
    {
      title: 'Plan a search for a rare defect',
      prompt:
        'Each independent production unit has a 0.03 defect probability. With perfect inspection, how many consecutive units must be checked to have at least a 95% chance of seeing one or more defects?',
      steps: [
        {
          text: 'The probability of seeing none in n units is 0.97ⁿ. Require 0.97ⁿ ≤ 0.05. The logarithm of 0.97 is negative, reversing the inequality after division.',
        },
        { text: 'The minimum is the ceiling of log(0.05)/log(0.97) ≈ 98.35, hence 99 units.' },
      ],
      check:
        'The expected wait 1/0.03 ≈ 33.3 units is much shorter. An expected wait and a 95% coverage requirement are different quantities.',
    },
    {
      title: 'Count disturbances over a shorter shift',
      prompt:
        'Disturbances follow a homogeneous Poisson process at 0.25 per hour. Find the probability of at least two in a six-hour run.',
      steps: [
        {
          text: 'The exposure mean is m = 0.25·6 = 1.5. The probabilities of zero and one are exp(−1.5) and 1.5exp(−1.5).',
        },
        { text: 'Subtract their sum from one to obtain 1 − 2.5exp(−1.5) ≈ 0.4422.' },
      ],
      check: 'Using 0.25 as the mean would correspond to only one hour of exposure.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Probability of exactly one leak',
      unit: '',
      value: 0.354294,
      abs: 0.00055,
      slips: [
        {
          value: 0.059049,
          feedback:
            'That is one particular position of the leaking joint. There are six disjoint ways to place it.',
        },
      ],
      prompt:
        'Six independent joints each leak with probability 0.1 during a specified test. Find the probability exactly one leaks to three decimal places.',
      hint: 'Count the possible locations of the leaking joint.',
      solution: [
        {
          text: 'The probability for one specified leak and five nonleaks is 0.1·0.9⁵. Multiplying by six gives 0.354294, about 0.354.',
        },
      ],
      check: 'Exactly one leak is less likely than at least one, whose probability is 1 − 0.9⁶.',
    },
    {
      kind: 'choice',
      prompt:
        'A uniform sample of 15 parts is drawn without replacement from 20 containing exactly two marked parts. Which model is exact for the number of marked parts in the sample?',
      hint: 'Is the hit probability unchanged after removing a marked item?',
      options: [
        {
          text: 'Poisson with mean 1.5.',
          feedback: 'That distribution permits more than two marked items, which is impossible.',
        },
        {
          text: 'Binomial with n = 15 and p = 0.1.',
          feedback: 'The large sample without replacement makes the outcomes strongly dependent.',
        },
        {
          text: 'Hypergeometric with two marked parts.',
          feedback: 'Sampling uniformly without replacement with fixed composition gives this distribution.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Count samples with j marked items as combinations of j from two and 15 − j from the other eighteen. Divide by the total number of fifteen-item samples.',
        },
      ],
      check: 'The support contains only zero, one and two.',
    },
    {
      kind: 'number',
      label: 'Mean number of trials',
      unit: 'attempts',
      value: 8,
      abs: 0.005,
      slips: [
        {
          value: 7,
          feedback: 'That is the mean number of misses before the first hit. Include the successful trial.',
        },
      ],
      prompt:
        'Each independent alignment attempt succeeds with probability 0.125. Find the expected number of attempts up to and including the first success.',
      hint: 'Use the geometric waiting convention starting at one.',
      solution: [{ text: 'The mean is 1/0.125 = 8 attempts, including the successful one.' }],
      check: 'The mean need not be a promised completion count. Longer waits remain possible.',
    },
    {
      kind: 'choice',
      prompt:
        'Two redundant sensors both need one shared power converter. A converter outage disables both. What is wrong with multiplying their unconditional failure probabilities to predict joint failure?',
      hint: 'Consider the state of one sensor when the converter is known to have failed.',
      options: [
        {
          text: 'Shared outages can make their failures dependent.',
          feedback: 'Condition on converter status and model sensor-specific failures within each state.',
        },
        {
          text: 'Parallel failure requires adding the two probabilities.',
          feedback: 'A union formula would address at least one failure, a different event.',
        },
        {
          text: 'Equal marginal probabilities imply independence.',
          feedback: 'Identical marginal rates do not describe joint behavior.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The common converter adds a joint-failure path. Its probability must enter as a shared event. On the remaining path use a product only if sensor failures are conditionally independent.',
        },
      ],
      check: 'If converter outages were the only cause, both events would be identical.',
    },
    {
      kind: 'number',
      label: 'Probability of no interruptions',
      unit: '',
      value: Math.exp(-0.6),
      abs: 0.00055,
      slips: [
        {
          value: 1 - Math.exp(-0.6),
          feedback: 'That is the complement, the chance of at least one interruption.',
        },
      ],
      prompt:
        'A homogeneous Poisson model has rate 0.2 interruptions per hour. Find the probability of zero interruptions over three hours to three decimal places.',
      hint: 'Convert the rate to the exposure mean, then evaluate the zero-count mass.',
      solution: [{ text: 'The mean is 0.2·3 = 0.6. The zero probability is exp(−0.6) ≈ 0.549.' }],
      check: 'The zero probabilities of three independent one-hour intervals multiply to the same answer.',
    },
  ],
  assignment: {
    title: 'Decide whether one spare covers the visit',
    brief:
      'Twelve modules are checked per visit. Under the baseline model each independently needs replacement with probability 0.05. One spare is carried and covers exactly one replacement. An uncovered visit means at least one request cannot be met. The planning limit is 12% of visits.',
    deliverables: [
      'Compute mean demand and exact uncovered probability. Compare the result with the planning limit.',
      'Estimate the same risk with a Poisson approximation and assess whether it changes the decision.',
      'Add a 1% chance of a common event requiring all twelve replacements. Conditional on no common event use the original model. Recompute the uncovered probability and recommend an action.',
    ],
    review: [
      {
        text: 'Mean demand is 12·0.05 = 0.6 modules. Exact risk is 1 − 0.95¹² − 12·0.05·0.95¹¹ ≈ 0.11836. It lies just below 12% under the baseline assumptions.',
      },
      {
        text: 'The Poisson estimate with mean 0.6 is 1 − 1.6exp(−0.6) ≈ 0.12190. This approximation crosses the decision threshold. Use the exact finite-trial model when its assumptions hold.',
      },
      {
        text: 'The revised probability is 0.01 + 0.99·0.11836 ≈ 0.12718. One spare misses the target under this scenario. With two spares the no-event tail starts at three. Subtract the additional mass 66·0.05²·0.95¹⁰ from 0.11836 before weighting by 0.99 and adding the unchanged 0.01. The revised risk is about 2.94%, below the target. Compare the cost of that extra spare with a separate common-event response and check the assumed event rate.',
      },
    ],
  },
  readings: [
    {
      title: 'NIST · Binomial distribution',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm',
      lookFor:
        'Connect the trial count and event probability with the moments and support of the binomial count.',
    },
    {
      title: 'Penn State STAT 414 · Geometric and Negative Binomial Distributions',
      url: 'https://online.stat.psu.edu/stat414/Lesson11',
      lookFor: 'Check whether the trial containing the first event is included in a geometric waiting time.',
    },
    {
      title: 'NIST · Poisson distribution',
      url: 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm',
      lookFor: 'Identify the exposure mean and the upper tail of a Poisson count.',
    },
  ],
} satisfies Week
