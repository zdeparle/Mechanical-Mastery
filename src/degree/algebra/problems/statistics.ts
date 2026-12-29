import type {Application} from '../check'

export default [
  {
    "course": "statistics",
    "week": "02",
    "title": "How a two-piece report changes the odds",
    "prompt": "A rack holds r revised and s standard seals. Two distinct seals are drawn uniformly without replacement. A scanner sends one message if either or both are revised and stays silent otherwise. Given a message, what is the probability that both seals are revised? Assume perfect detection and no further information.",
    "variables": [
      {
        "name": "r",
        "unit": "1",
        "meaning": "Integer number of revised seals, at least two"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Positive integer number of standard seals"
      }
    ],
    "quantity": "Conditional probability",
    "unit": "1",
    "expected": "(r-1)/((r-1)+2*s)",
    "derivation": [
      "Every unordered pair has equal probability. A message retains pairs with two revised seals and pairs with just one.",
      "There are r(r − 1)/2 pairs with two revised seals and rs mixed pairs. The scanner reports only once per pair, regardless of the number of revised pieces.",
      "Divide the first count by their sum. Cancel r/2, which is positive."
    ],
    "check": "With two seals of each type there is one revised pair and four mixed pairs. Only one of the five messages comes from two revised pieces.",
    "positive": "rs",
    "hint": "Use one count for each message. Does a pair containing two revised seals appear once or twice in the conditional sample space?",
    "errors": [
      {
        "expression": "(r-1)/((r-1)+s)",
        "why": "This conditions on a specified draw being revised. The scanner did not identify which draw triggered the message. Either ordering of a mixed pair is possible."
      },
      {
        "expression": "r/(r+2*s)",
        "why": "This uses a second draw from a replenished rack. A revised first draw removes one revised seal from the second draw’s possibilities."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 3,
          "s": 7
        },
        "result": 0.125
      },
      {
        "values": {
          "r": 8,
          "s": 4
        },
        "result": 0.4666666666666667
      }
    ],
    "edition": "c65af99cf020"
  },
  {
    "course": "statistics",
    "week": "05",
    "title": "A reference drift with unequal coupling",
    "prompt": "Two unbiased probes report the same length. Their signed errors are 2B + U and B + V. The zero-mean terms B, U and V are mutually independent with known variances. Combine the readings with weight x on the first and 1 − x on the second. Allow negative weights. Which x minimizes the error variance?",
    "variables": [
      {
        "name": "g",
        "unit": "m^2",
        "meaning": "Variance of the shared drift B, positive"
      },
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Variance of the first probe noise U, positive"
      },
      {
        "name": "b",
        "unit": "m^2",
        "meaning": "Variance of the second probe noise V, positive"
      }
    ],
    "quantity": "Weight on the first probe",
    "unit": "1",
    "expected": "(b-g)/(a+b+g)",
    "derivation": [
      "Combine the signed errors before taking variances. The coefficient of B is 2x + 1 − x = 1 + x.",
      "Independence gives g(1 + x)² + ax² + b(1 − x)². One half of its derivative is g(1 + x) + ax − b(1 − x).",
      "Set the derivative to zero. The quadratic coefficient a + b + g is positive, so the stationary weight is the unique minimum."
    ],
    "check": "With large shared drift the weight approaches −1. Then twice the second reading minus the first cancels the drift while retaining the length.",
    "positive": "gab",
    "hint": "Write one expression for the error of the combined estimate. Does the coefficient of the common drift still depend on the chosen weight?",
    "errors": [
      {
        "expression": "b/(a+b)",
        "why": "This would work if both probes saw the same drift with the same gain. Here the coefficient of that drift changes as you adjust the weight."
      },
      {
        "expression": "(b+g)/(a+b+5*g)",
        "why": "This treats the total probe errors as independent. Both include the same drift, so the weighted sum has a covariance term that affects its minimum."
      }
    ],
    "samples": [
      {
        "values": {
          "g": 1e-12,
          "a": 9e-12,
          "b": 4e-12
        },
        "result": 0.2142857142857143
      },
      {
        "values": {
          "g": 1.6e-11,
          "a": 5e-12,
          "b": 1e-12
        },
        "result": -0.6818181818181819
      }
    ],
    "edition": "79ad04552d94"
  },
  {
    "course": "statistics",
    "week": "09",
    "title": "Uncertainty from a paired pass record",
    "prompt": "Two inspections each score pass as 1 and fail as 0 on the same n parts. Parts are independent draws from one population. Exactly a parts pass only the new inspection, and b pass only the old one. Use the ordinary unbiased sample variance of within-part differences to estimate the variance of the mean difference, new minus old.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Integer number of paired parts, at least two"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Nonnegative integer count passing only the new inspection"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Nonnegative integer count passing only the old inspection, with a + b at most n"
      }
    ],
    "quantity": "Estimated variance of the mean difference",
    "unit": "1",
    "expected": "(a+b-(a-b)^2/n)/(n*(n-1))",
    "derivation": [
      "The paired differences are +1 on a parts, −1 on b parts and zero on the rest. Their sum is a − b and their sum of squares is a + b.",
      "Subtract the squared sum divided by n from the sum of squares to center the observations. Divide by n − 1 to estimate the variance of one difference.",
      "For the mean of n independent differences divide this variance by n once more. Both denominators are positive."
    ],
    "check": "If every part improves, all differences equal +1. The observed mean change is large but its estimated sampling variance from these identical differences is zero.",
    "positive": "n",
    "hint": "List the possible within-part changes and their frequencies. How many contribute to the sum of squares before centering?",
    "errors": [
      {
        "expression": "(a+b)/(n*(n-1))",
        "why": "This uses squared differences about zero. The observed mean need not be zero, so subtract the squared mean contribution before estimating the sample variance."
      },
      {
        "expression": "(a+b-(a-b)^2/n)/(n-1)",
        "why": "This estimates variation among individual paired differences. The question asks about the mean across independent parts, which varies less."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 23,
          "a": 6,
          "b": 2
        },
        "result": 0.014435470012029558
      },
      {
        "values": {
          "n": 70,
          "a": 4,
          "b": 12
        },
        "result": 0.0031233362910381545
      }
    ],
    "edition": "c99409a35c73"
  },
  {
    "course": "statistics",
    "week": "14",
    "title": "When production weights shift a factorial effect",
    "prompt": "A randomized trial estimates the mean cycle time at coded settings A and B, each −1 or +1. The fitted model has an intercept, both main effects and their interaction. Coefficients b and c multiply B and AB respectively. Production uses high B with fraction p at low A and q at high A. Assume the same four cell means. Find the production high-minus-low A contrast minus the contrast with B weighted equally at both A levels.",
    "variables": [
      {
        "name": "b",
        "unit": "s",
        "meaning": "Signed coefficient of B in the coded mean model"
      },
      {
        "name": "c",
        "unit": "s",
        "meaning": "Signed coefficient of AB in the coded mean model"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "High-B share at low A, strictly between zero and one"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "High-B share at high A, strictly between zero and one"
      }
    ],
    "quantity": "Shift in the time contrast",
    "unit": "s",
    "expected": "2*(b*(q-p)+c*(p+q-1))",
    "derivation": [
      "Within a fixed A level, the intercept and the A term do not depend on how B is weighted. The B-dependent part is (b + cA)B.",
      "The average coded B is zero with equal weighting. Production changes it to 2q − 1 at high A and 2p − 1 at low A.",
      "Subtract the low-A shift from the high-A shift. Expand (b + c)(2q − 1) − (b − c)(2p − 1)."
    ],
    "check": "If both production shares equal one half, no shift remains. Even equal shares away from one half can change the contrast when the interaction is present.",
    "positive": "pq",
    "hint": "Within each A group, replace the coded B level by its average under the production mix. Which terms disappear when you subtract equal weighting?",
    "errors": [
      {
        "expression": "2*b*(q-p)",
        "why": "This retains the change in B mix but ignores interaction. At high A a change in B adds a different time increment than at low A."
      },
      {
        "expression": "b*(q-p)+c*(p+q-1)",
        "why": "The factors are coded −1 and +1. Moving a fraction of runs from low B to high B changes their coded level by two units."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 1.2,
          "c": -0.4,
          "p": 0.3,
          "q": 0.8
        },
        "result": 1.1199999999999999
      },
      {
        "values": {
          "b": -0.7,
          "c": 0.5,
          "p": 0.65,
          "q": 0.85
        },
        "result": 0.22000000000000008
      }
    ],
    "edition": "9ce579e91c05"
  }
] satisfies Application[]
