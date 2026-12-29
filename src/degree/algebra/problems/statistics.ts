import type {Application} from '../check'

export default [
  {
    "course": "statistics",
    "week": "01",
    "title": "Recover the spread across two production shifts",
    "prompt": "A press records the signed error in peak force on each stroke. The morning file retains n observations summarized by mean A and sample standard deviation s. The evening file covers m other strokes with mean B and sample standard deviation t. Each sample variance used its shift mean and a divisor equal to that shift’s count minus one. In the combined log every observed stroke has equal weight. Find its ordinary sample variance about one overall mean.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Morning count, strictly positive integer of at least two"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Evening count, strictly positive integer of at least two"
      },
      {
        "name": "A",
        "unit": "N",
        "meaning": "Signed morning mean error"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Signed evening mean error"
      },
      {
        "name": "s",
        "unit": "N",
        "meaning": "Nonnegative morning sample standard deviation"
      },
      {
        "name": "t",
        "unit": "N",
        "meaning": "Nonnegative evening sample standard deviation"
      }
    ],
    "quantity": "Sample variance over the combined log",
    "unit": "N^2",
    "expected": "((n-1)*s^2+(m-1)*t^2+n*m*(A-B)^2/(n+m))/(n+m-1)",
    "derivation": [
      "Count each stroke once. The common center weights each shift mean by its observed count. Undo each shift’s sample divisor to get its sum of squared deviations.",
      "For each shift, split a deviation about u into a deviation about the shift mean and a shift of that mean. The cross terms sum to zero because the within-shift deviations sum to zero.",
      "Combine both shifts. Their two center corrections simplify to a weighted squared difference. One mean was fitted for the combined variance."
    ],
    "stepMath": [
      "u=\\frac{nA+mB}{n+m},\\qquad W=(n-1)s^2+(m-1)t^2",
      "\\sum_{\\rm morning}(x_i-u)^2=(n-1)s^2+n(A-u)^2",
      "n(A-u)^2+m(B-u)^2=\\frac{nm}{n+m}(A-B)^2,\\qquad s_{\\rm all}^2=\\frac{W+n(A-u)^2+m(B-u)^2}{n+m-1}"
    ],
    "check": "If each shift is internally constant but the shift means differ, the combined variance must still be positive. Equal shift means remove the center correction entirely.",
    "positive": "nm",
    "hint": "The two stored standard deviations measure scatter about different centers. How much squared deviation appears when those centers move to a single mean?",
    "errors": [
      {
        "expression": "((n-1)*s^2+(m-1)*t^2)/(n+m-1)",
        "why": "This keeps only the squared deviations around two separate means. The requested spread also contains the shift in the center of the force record."
      },
      {
        "expression": "((n-1)*s^2+(m-1)*t^2+n*m*(A-B)^2/(n+m))/(n+m)",
        "why": "The centered sum is for the right log. The ordinary sample variance uses one fewer degree of freedom than the number of strokes."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 15,
          "m": 30,
          "A": -8,
          "B": 12,
          "s": 6,
          "t": 5
        },
        "result": 118.84090909090905
      },
      {
        "values": {
          "n": 10,
          "m": 6,
          "A": 1.4,
          "B": 0.8,
          "s": 0.15,
          "t": 0.32
        },
        "result": 0.1376333333333333
      }
    ],
    "edition": "9635784bd245"
  },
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
    "week": "03",
    "title": "Time to two consecutive alignment passes",
    "prompt": "An indexing table finishes its automatic check only after two consecutive passes. Each independent attempt takes T seconds and passes with probability p, where 0 < p < 1. Every failure clears the current streak and adds a reset time H before another attempt. Start with no passes. With unlimited retries and no other delays, find the expected elapsed time until the check finishes.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration of every attempt, strictly positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Pass probability per independent attempt, strictly positive and below one"
      },
      {
        "name": "H",
        "unit": "s",
        "meaning": "Additional time after each failure, strictly positive"
      }
    ],
    "quantity": "Mean time to complete the two-pass check",
    "unit": "s",
    "expected": "(1+p)*(T+(1-p)*H)/p^2",
    "derivation": [
      "Let E be expected remaining time from a fresh start and F from one pass. From one pass the next success ends the check. A failure consumes the reset time and starts over.",
      "From a fresh start, one successful attempt leads to F. A failure again returns to E. In either case the attempt itself consumes T.",
      "Substitute F. Two successful attempts have probability p², which leaves p² as the coefficient of E after moving restart terms to the left."
    ],
    "stepMath": [
      "F=T+(1-p)(H+E)",
      "E=T+pF+(1-p)(H+E)",
      "E=(1+p)[T+(1-p)H]+(1-p^2)E"
    ],
    "check": "As p tends to one, only the two attempt times remain. With instant resets and p = 1/2 the mean is six attempts. Counting two successes without a streak would give only four.",
    "positive": "TpH",
    "hint": "Compare the time remaining with no pass in hand and with one pass already earned. Which state follows a failed second attempt?",
    "errors": [
      {
        "expression": "2*(T+(1-p)*H)/p",
        "why": "This waits for two passes anywhere in the record. A failure after one pass erases that progress."
      },
      {
        "expression": "(1+p)*(T+H)/p^2",
        "why": "This charges a reset after every attempt. Only failed attempts incur the additional delay."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 3,
          "p": 0.85,
          "H": 1.1
        },
        "result": 8.10415224913495
      },
      {
        "values": {
          "T": 0.4,
          "p": 0.55,
          "H": 0.15
        },
        "result": 2.395454545454543
      }
    ],
    "edition": "2f5230b0d588"
  },
  {
    "course": "statistics",
    "week": "04",
    "title": "Average energy in a stop with free travel",
    "prompt": "Across independent trials a slide reaches a random peak travel X between zero and L with the continuous density below. An initially relaxed linear spring of stiffness k engages only after the slide crosses a gap d, where 0 < d < L. Thereafter compression equals travel beyond the gap. Find the expected spring energy at peak travel over all trials, including those that never make contact.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Upper travel limit, strictly positive"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Spring stiffness, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Free travel before contact, strictly positive"
      }
    ],
    "quantity": "Mean peak spring energy",
    "unit": "J",
    "expected": "k*(L-d)^3*(3*L+d)/(12*L^2)",
    "givenMath": [
      "f_X(x)=2x/L^2\\quad(0\\le x\\le L),\\qquad f_X(x)=0\\quad\\text{elsewhere}"
    ],
    "derivation": [
      "Trials ending within the gap store zero energy. Their probability is the integral of the travel density up to d. This creates a point mass at zero stored energy.",
      "For trials beyond contact multiply the elastic energy at x by the original travel density. Keeping that density includes the chance of reaching the spring at all.",
      "Use compression z = x − d as the integration variable. The density still depends on total travel z + d. Evaluate the two powers at the maximum compression."
    ],
    "stepMath": [
      "P(U=0)=\\int_0^d\\frac{2x}{L^2}\\,dx=\\frac{d^2}{L^2}",
      "E[U]=\\int_d^L \\frac{k}{2}(x-d)^2\\,\\frac{2x}{L^2}\\,dx",
      "E[U]=\\frac{k}{L^2}\\left[\\frac{z^4}{4}+\\frac{dz^3}{3}\\right]_{0}^{L-d}"
    ],
    "check": "With no gap, the stated density gives mean squared travel L²/2 and mean energy kL²/4. As the gap approaches L, both the chance of contact and the attainable compression vanish.",
    "positive": "Lkd",
    "hint": "First sketch stored energy versus travel. Which interval contributes zero, and which probabilities belong to the nonzero interval?",
    "errors": [
      {
        "expression": "k*(L^2/4-2*L*d/3+d^2/2)",
        "why": "This squares a negative compression on trials that finish inside the gap. Until contact the relaxed spring stores zero energy."
      },
      {
        "expression": "k*(L-d)^3/(6*L)",
        "why": "This weights every travel equally. The supplied density assigns more probability per unit length to larger travels."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.035,
          "k": 8200,
          "d": 0.015
        },
        "result": 0.5355102040816327
      },
      {
        "values": {
          "L": 0.14,
          "k": 250,
          "d": 0.03
        },
        "result": 0.6366390306122468
      }
    ],
    "edition": "3325e7286209"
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
    "week": "06",
    "title": "Sampling a fixed lot with repeated readings",
    "prompt": "A lot contains N fixed plates. Its true thicknesses have standard deviation s computed with denominator N. Select n different plates by simple random sampling without replacement, with n at most N. Each selected plate receives r readings. Every reading has an independent, zero-mean additive error with standard deviation e, independent of the sample selection. Use the equally weighted mean of all nr readings to estimate this lot’s true mean. Find the variance of that estimator over both sampling and measurement.",
    "variables": [
      {
        "name": "N",
        "unit": "1",
        "meaning": "Lot size, strictly positive integer of at least two"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Number of distinct plates sampled, strictly positive integer"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Readings per selected plate, strictly positive integer"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Nonnegative lot standard deviation with denominator N"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Reading error standard deviation, strictly positive"
      }
    ],
    "quantity": "Variance of the observed lot-mean estimator",
    "unit": "m^2",
    "expected": "s^2*(N-n)/(n*(N-1))+e^2/(n*r)",
    "derivation": [
      "The r readings share the same true thickness on each plate. Equal replication leaves the average of n distinct true values plus the mean of all nr instrument errors.",
      "Only the true plate values are sampled from the finite list. With the stated denominator N the variance of that component carries the finite-population correction below.",
      "All nr reading errors are fresh. Their average is independent of the selected true values, so add its variance to the sampling component."
    ],
    "stepMath": [
      "\\bar Y=\\frac1n\\sum_{i=1}^n X_i+\\frac1{nr}\\sum_{i=1}^n\\sum_{j=1}^r E_{ij}",
      "\\operatorname{Var}(\\bar X)=\\frac{s^2}{n}\\frac{N-n}{N-1}",
      "\\operatorname{Var}(\\bar E)=\\frac{e^2}{nr},\\qquad \\operatorname{Var}(\\bar Y)=\\operatorname{Var}(\\bar X)+\\operatorname{Var}(\\bar E)"
    ],
    "check": "A census removes sampling variation but leaves e²/(Nr) from measurement. Repeating indefinitely removes that second term while retaining the cost of sampling only part of the lot.",
    "positive": "Nnre",
    "hint": "Separate the average of the selected true thicknesses from the average reading error. Which average would have no variance if the entire lot were selected?",
    "errors": [
      {
        "expression": "(s^2+e^2/r)*(N-n)/(n*(N-1))",
        "why": "This applies a finite-population correction to the reading errors too. Rechecking every plate still generates fresh instrument noise."
      },
      {
        "expression": "(s^2*(N-n)/(N-1)+e^2)/(n*r)",
        "why": "Repeated readings reduce the measurement term. They do not select more independent plate thicknesses."
      }
    ],
    "samples": [
      {
        "values": {
          "N": 120,
          "n": 36,
          "r": 4,
          "s": 0.00009,
          "e": 0.00002
        },
        "result": 1.6160130718954275e-10
      },
      {
        "values": {
          "N": 60,
          "n": 45,
          "r": 3,
          "s": 0.00004,
          "e": 0.00003
        },
        "result": 1.5706214689265576e-11
      }
    ],
    "edition": "dd39993fc279"
  },
  {
    "course": "statistics",
    "week": "07",
    "title": "Choose a blend of two biased position estimates",
    "prompt": "Two channels estimate the same fixed position x. Channel X has known mean error +b and standard deviation s. Channel Y has mean error −c and standard deviation t. Their random errors are independent. The recorder allows only a fixed blend wX + (1 − w)Y with 0 ≤ w ≤ 1 and no added correction. Find the weight on X that minimizes mean squared error about x.",
    "variables": [
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive bias of X, strictly positive"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Magnitude of the negative bias of Y, strictly positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Standard deviation of X, strictly positive"
      },
      {
        "name": "t",
        "unit": "m",
        "meaning": "Standard deviation of Y, strictly positive"
      }
    ],
    "quantity": "Weight on X for minimum mean squared error",
    "unit": "1",
    "expected": "(t^2+c*(b+c))/(s^2+t^2+(b+c)^2)",
    "derivation": [
      "The weights sum to one, so the common position cancels out of the estimation error. The two channel biases enter with opposite signs.",
      "Independent random contributions add in variance after weighting. The loss is their variance plus the squared bias of the blend.",
      "Set the derivative of the loss to zero. The quadratic coefficient is positive. The numerator of the resulting weight is positive and falls short of its denominator by s² + b(b + c), so no clipping is required."
    ],
    "stepMath": [
      "B(w)=wb-(1-w)c=w(b+c)-c",
      "M(w)=w^2s^2+(1-w)^2t^2+B(w)^2",
      "\\tfrac12 M'(w)=w[s^2+t^2+(b+c)^2]-t^2-c(b+c)"
    ],
    "check": "Equal noise and equal opposing bias magnitudes give equal weights. As both random errors vanish, the weight tends to c/(b + c), exactly canceling the bias.",
    "positive": "bcst",
    "hint": "Write the signed bias of the blend before squaring it. Which other term in mean squared error depends on both weights?",
    "errors": [
      {
        "expression": "t^2/(s^2+t^2)",
        "why": "This minimizes random variance alone. Under the recorder constraint the systematic errors remain, and their weighted sum contributes squared bias."
      },
      {
        "expression": "c/(b+c)",
        "why": "This forces zero bias. A small bias can be worth accepting if it brings the random variance down further."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 0.00012,
          "c": 0.00008,
          "s": 0.00005,
          "t": 0.00013
        },
        "result": 0.5538720538720538
      },
      {
        "values": {
          "b": 0.00003,
          "c": 0.00012,
          "s": 0.00015,
          "t": 0.00004
        },
        "result": 0.4206008583690988
      }
    ],
    "edition": "ad1eb725f900"
  },
  {
    "course": "statistics",
    "week": "08",
    "title": "A detection limit set by one shared calibration",
    "prompt": "A test flags an increase in mean thrust above a fixed baseline using the average of n readings from one session. Each session introduces a common zero-mean normal calibration error with known standard deviation b. Independent normal reading errors have known standard deviation s and are independent of the session error. For an upper-tail test, use z as the standard normal quantile for one minus the false-alarm probability and q as the quantile for the target power. Both probabilities refer to repeating whole sessions. At true increase D > b(z + q), derive the continuous lower bound on n before rounding.",
    "variables": [
      {
        "name": "b",
        "unit": "N",
        "meaning": "Session calibration standard deviation, strictly positive"
      },
      {
        "name": "s",
        "unit": "N",
        "meaning": "Independent reading standard deviation, strictly positive"
      },
      {
        "name": "z",
        "unit": "1",
        "meaning": "Critical standard normal quantile, strictly positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Target power quantile, strictly positive"
      },
      {
        "name": "D",
        "unit": "N",
        "meaning": "Increase in true thrust to detect, strictly positive"
      }
    ],
    "quantity": "Continuous sample count bound",
    "unit": "1",
    "expected": "s^2*(z+q)^2/(D^2-b^2*(z+q)^2)",
    "derivation": [
      "Write the standard deviation of the mean across sessions as u. The common zero error appears in every reading with the same value, so averaging retains its full variance.",
      "At the null boundary the threshold sits zu above baseline. For at least the target power it must be at least qu below the shifted mean. Both distributions have the same spread.",
      "The calibration term consumes part of the permissible variance. Subtract it before isolating n. The stated inequality on D keeps the remaining allowance positive."
    ],
    "stepMath": [
      "u^2=b^2+s^2/n",
      "D-zu\\ge qu\\quad\\Longrightarrow\\quad u\\le\\frac{D}{z+q}",
      "\\frac{s^2}{n}\\le\\left(\\frac{D}{z+q}\\right)^2-b^2"
    ],
    "check": "As b tends to zero this becomes the independent-reading bound. As D decreases toward b(z + q), the required count diverges. In a real count plan the continuous bound must be rounded up to a positive integer.",
    "positive": "bszqD",
    "hint": "The mean contains one shared calibration error. Draw the null and shifted mean distributions and mark the threshold that must sit between their two specified quantiles.",
    "errors": [
      {
        "expression": "(s^2+b^2)*(z+q)^2/D^2",
        "why": "This would apply if each reading used a fresh independent calibration. Here all readings in a session share the same zero error."
      },
      {
        "expression": "s^2*(z+q)^2/D^2",
        "why": "Conditioning on a perfectly known calibration gives this smaller count. The requested false-alarm rate and power average over new sessions."
      }
    ],
    "samples": [
      {
        "values": {
          "b": 0.25,
          "s": 2.1,
          "z": 1.645,
          "q": 1.282,
          "D": 1.4
        },
        "result": 26.522154171400103
      },
      {
        "values": {
          "b": 0.8,
          "s": 3.9,
          "z": 2.326,
          "q": 0.842,
          "D": 3.2
        },
        "result": 39.99431501116072
      }
    ],
    "edition": "34c79882eb03"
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
    "week": "10",
    "title": "What does merging two fault labels hide?",
    "prompt": "Each independent machine stop is assigned to exactly one cause category. A fixed multinomial model gives positive expected counts E and F for two mutually exclusive labels. The observed counts are A and B. A planned report also groups these labels together, leaving all other categories unchanged and fitting no parameters. Find the decrease in Pearson’s goodness-of-fit statistic, separate labels minus combined labels.",
    "variables": [
      {
        "name": "E",
        "unit": "1",
        "meaning": "Expected count for label one, strictly positive"
      },
      {
        "name": "F",
        "unit": "1",
        "meaning": "Expected count for label two, strictly positive"
      },
      {
        "name": "A",
        "unit": "1",
        "meaning": "Nonnegative integer observed count for label one"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Nonnegative integer observed count for label two"
      }
    ],
    "quantity": "Reduction in the Pearson statistic",
    "unit": "1",
    "expected": "(A*F-B*E)^2/(E*F*(E+F))",
    "derivation": [
      "For the separate labels, weight each squared count discrepancy by the reciprocal of its own expected count.",
      "The grouped category carries the total probability of the two labels. Its single count residual is the sum of the two signed residuals.",
      "Subtract the grouped term. The linear and constant terms cancel. Bringing the remainder to a common denominator exposes a nonnegative square."
    ],
    "stepMath": [
      "C_{\\rm sep}=\\frac{(A-E)^2}{E}+\\frac{(B-F)^2}{F}",
      "C_{\\rm grp}=\\frac{(A+B-E-F)^2}{E+F}",
      "C_{\\rm sep}-C_{\\rm grp}=\\frac{A^2}{E}+\\frac{B^2}{F}-\\frac{(A+B)^2}{E+F}=\\frac{(AF-BE)^2}{EF(E+F)}"
    ],
    "check": "The loss is zero when A/E and B/F agree. Opposing count errors can disappear entirely on grouping. The number of categories also changes, so a smaller statistic alone does not settle a significance comparison.",
    "positive": "EF",
    "hint": "Only two contributions change. Add the observed and expected counts separately before calculating the new contribution.",
    "errors": [
      {
        "expression": "(A-E)^2/E+(B-F)^2/F",
        "why": "The grouped label still has a contribution whenever its total observed and expected counts differ. Subtract that remaining contribution."
      },
      {
        "expression": "(A-E-B+F)^2/(E+F)",
        "why": "A difference in raw residuals ignores unequal expected counts. Equal proportional departures should give no reduction even when their raw sizes differ."
      }
    ],
    "samples": [
      {
        "values": {
          "E": 20,
          "F": 45,
          "A": 28,
          "B": 32
        },
        "result": 6.570940170940171
      },
      {
        "values": {
          "E": 10.5,
          "F": 25.5,
          "A": 5,
          "B": 39
        },
        "result": 8.250233426704016
      }
    ],
    "edition": "90eb06358219"
  },
  {
    "course": "statistics",
    "week": "11",
    "title": "Predict a change using one fitted line",
    "prompt": "An independent calibration fits force against travel by ordinary least squares with an intercept and slope. Let S be the centered sum of squares of the calibration travels and s the residual standard deviation. Two future groups have n readings at fixed travel x and k at fixed travel y, both travels measured relative to the calibration mean. The same fitted line predicts their mean force difference. Assume a correct linear model, exact travels and independent errors of common variance across all readings. Estimate the variance of the prediction error for that future difference.",
    "variables": [
      {
        "name": "S",
        "unit": "m^2",
        "meaning": "Sum of squared centered calibration travels, strictly positive"
      },
      {
        "name": "s",
        "unit": "N",
        "meaning": "Residual standard deviation, strictly positive"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Future count at x, strictly positive integer"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Future count at y, strictly positive integer"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Signed first travel relative to the calibration mean"
      },
      {
        "name": "y",
        "unit": "m",
        "meaning": "Signed second travel relative to the calibration mean"
      }
    ],
    "quantity": "Estimated variance of the prediction error",
    "unit": "N^2",
    "expected": "s^2*((x-y)^2/S+1/n+1/k)",
    "derivation": [
      "The same intercept and slope are used for both groups. Subtracting the predictions cancels the common intercept and leaves one estimated slope multiplying a known travel difference.",
      "The slope variance estimate is s²/S. Its contribution to uncertainty in the predicted change scales with the square of the travel separation.",
      "The future group means scatter independently around the true line and independently of the calibration. Add both of their variance estimates to the fitted change contribution."
    ],
    "stepMath": [
      "\\widehat{\\Delta}=(\\hat a+\\hat b x)-(\\hat a+\\hat b y)=\\hat b(x-y)",
      "\\widehat{\\operatorname{Var}}(\\widehat{\\Delta})=\\frac{s^2(x-y)^2}{S}",
      "\\widehat{\\operatorname{Var}}(\\bar e_x-\\bar e_y)=s^2/n+s^2/k"
    ],
    "check": "At the same travel the predicted change is exactly zero and all uncertainty comes from the future measurements. With many future readings at different travels, the fitted slope still limits the prediction.",
    "positive": "Ssnk",
    "hint": "Write the predicted difference before calculating any variances. Which fitted coefficients survive, and which future measurements remain random?",
    "errors": [
      {
        "expression": "s^2*(1/n+1/k)",
        "why": "This treats the fitted slope as exact. The finite calibration still contributes when the travels differ."
      },
      {
        "expression": "s^2*((x^2+y^2)/S+1/n+1/k)",
        "why": "The two predictions share one uncertain slope. Subtract its two contributions before squaring the coefficient of that slope."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 0.0024,
          "s": 3.2,
          "n": 4,
          "k": 5,
          "x": -0.015,
          "y": 0.025
        },
        "result": 11.434666666666672
      },
      {
        "values": {
          "S": 0.04,
          "s": 0.8,
          "n": 6,
          "k": 2,
          "x": 0.015,
          "y": 0.065
        },
        "result": 0.4666666666666668
      }
    ],
    "edition": "00ad742042f3"
  },
  {
    "course": "statistics",
    "week": "12",
    "title": "Can extra temperature tests sharpen the speed slope?",
    "prompt": "A power model fits an intercept and additive slopes for centered, dimensionless speed x and temperature z. Their sums of squares are A and B and their cross-product sum is C, with AB > C². Add two runs at x = 0 and z = +h and −h. Errors are independent with the same positive variance before and after. Using ordinary least squares with both predictors, find the ratio of the speed slope sampling variance after the extra runs to its variance before them.",
    "variables": [
      {
        "name": "A",
        "unit": "1",
        "meaning": "Original sum of squared speed codes, strictly positive"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Original sum of squared temperature codes, strictly positive"
      },
      {
        "name": "C",
        "unit": "1",
        "meaning": "Signed original cross-product sum"
      },
      {
        "name": "h",
        "unit": "1",
        "meaning": "Magnitude of added temperature codes, strictly positive"
      }
    ],
    "quantity": "New speed slope variance divided by original variance",
    "unit": "1",
    "expected": "(B+2*h^2)*(A*B-C^2)/(B*(A*(B+2*h^2)-C^2))",
    "derivation": [
      "Remove the best linear fit of speed code x to temperature code z. The residual column r is orthogonal to the intercept and temperature because both codes are centered and the fitted slope is C/B.",
      "Take the dot product of the fitted equation with r. The fitted residuals are orthogonal to x and z, hence to r. Only the speed term survives. Here y is the vector of recorded powers.",
      "The fitted speed slope weights each power by the matching entry of r divided by the sum of squared entries. With common error variance σ², add the variances of the weighted responses.",
      "Both columns stay centered. The added rows raise B by 2h² while A and C stay fixed. Replace B in the variance formula and divide by the original variance."
    ],
    "stepMath": [
      "r=x-\\frac CB z,\\qquad r^{\\mathsf T}r=A-C^2/B",
      "r^{\\mathsf T}y=\\hat b_x r^{\\mathsf T}x=\\hat b_x r^{\\mathsf T}r",
      "\\operatorname{Var}(\\hat b_x)=\\sum_i\\frac{r_i^2\\sigma^2}{(r^{\\mathsf T}r)^2}=\\frac{\\sigma^2}{A-C^2/B}",
      "A'=A,\\qquad B'=B+2h^2,\\qquad C'=C"
    ],
    "check": "With C = 0 the original speed and temperature columns are orthogonal and the extra runs give no gain in speed precision. Otherwise the ratio is less than one because those runs help separate the two effects.",
    "positive": "ABh",
    "hint": "Remove the component of speed that can be explained by temperature. How does adding two zero-speed-code runs affect the spread left for estimating the speed slope?",
    "errors": [
      {
        "expression": "1",
        "why": "The raw speed spread is unchanged. The spread after adjusting for temperature increases whenever the original columns have nonzero cross-product."
      },
      {
        "expression": "(A*B-C^2)/(A*(B+2*h^2)-C^2)",
        "why": "The determinant changes, but the speed slope variance also carries the temperature sum of squares in its numerator. Update both factors."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 24,
          "B": 15,
          "C": 12,
          "h": 2
        },
        "result": 0.8117647058823529
      },
      {
        "values": {
          "A": 8,
          "B": 12,
          "C": -8.4,
          "h": 1.5
        },
        "result": 0.5693359375000001
      }
    ],
    "edition": "c72f76f6a57e"
  },
  {
    "course": "statistics",
    "week": "13",
    "title": "A planned curvature check at uneven settings",
    "prompt": "A thermal study assigns n independent units to each of three fixed heater powers. The second setting is u above the first and the third is v above the second. The sample mean temperature rises in order are A, B and C. Let M be the positive pooled within-group mean square from the three separate means. Assume independent normal errors with equal variance. Derive the one-degree-of-freedom F statistic for the planned test that the middle population mean lies on the line joining the two outer means.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Observations per setting, strictly positive integer of at least two"
      },
      {
        "name": "u",
        "unit": "W",
        "meaning": "First power increment, strictly positive"
      },
      {
        "name": "v",
        "unit": "W",
        "meaning": "Second power increment, strictly positive"
      },
      {
        "name": "A",
        "unit": "K",
        "meaning": "First mean temperature rise"
      },
      {
        "name": "B",
        "unit": "K",
        "meaning": "Middle mean temperature rise"
      },
      {
        "name": "C",
        "unit": "K",
        "meaning": "Last mean temperature rise"
      },
      {
        "name": "M",
        "unit": "K^2",
        "meaning": "Pooled within-group mean square, strictly positive"
      }
    ],
    "quantity": "F statistic for departure from a straight line",
    "unit": "1",
    "expected": "n*((u+v)*B-v*A-u*C)^2/(M*((u+v)^2+v^2+u^2))",
    "derivation": [
      "Linear interpolation assigns weight v/(u + v) to A and u/(u + v) to C. Multiply the middle departure by the common spacing denominator. The resulting coefficients sum to zero.",
      "Each mean has estimated variance M/n. Weight these independent variances by the squared contrast coefficients. The arbitrary scale of the contrast will cancel.",
      "Square the studentized contrast to obtain the planned F statistic. Only one restriction is tested. Estimating three group means leaves 3(n − 1) residual degrees of freedom."
    ],
    "stepMath": [
      "L=(u+v)B-vA-uC",
      "\\widehat{\\operatorname{Var}}(L)=\\frac{M}{n}\\left[(u+v)^2+v^2+u^2\\right]",
      "F=\\frac{L^2}{\\widehat{\\operatorname{Var}}(L)}"
    ],
    "check": "An exactly linear sequence of means gives zero even for unequal spacings. If u and v coincide, the contrast reduces after scaling to twice the middle mean minus the two outer means.",
    "positive": "nuvM",
    "hint": "The middle power lies a fraction u/(u + v) along the span. Form its departure from the interpolated endpoint means before standardizing the contrast.",
    "errors": [
      {
        "expression": "n*(2*B-A-C)^2/(6*M)",
        "why": "Equal weights on the two endpoints assume equal power increments. Use the relative position of the middle setting along the full span."
      },
      {
        "expression": "n*((u+v)*B-u*A-v*C)^2/(M*((u+v)^2+v^2+u^2))",
        "why": "When u is small, the middle power lies close to the first setting. The first mean must then have the larger interpolation weight."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 5,
          "u": 20,
          "v": 60,
          "A": 4,
          "B": 11,
          "C": 19,
          "M": 2.4
        },
        "result": 13.541666666666675
      },
      {
        "values": {
          "n": 8,
          "u": 75,
          "v": 25,
          "A": 8.6,
          "B": 23.2,
          "C": 30.5,
          "M": 1.2
        },
        "result": 13.664102564102578
      }
    ],
    "edition": "4e05b694207d"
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
