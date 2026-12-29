import type {Application} from '../check'

export default [
  {
    "course": "capstone1",
    "week": "03",
    "title": "Paired timing trials that share a setup",
    "prompt": "A teaching bench measures bending of reusable strips. To estimate time saved by a new loading sequence, run n independent bench setups and r matched old-versus-new jobs per setup. Each recorded saving equals the same population mean plus a random setup effect common to that setup and a separate job error. Setup effects have standard deviation u. Job errors have standard deviation v. Both have zero mean, the two sources are independent and the job errors are mutually independent. Find the variance of the grand mean saving over all jobs.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive integer number of independent setups"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive integer number of pairs per setup"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Positive setup standard deviation in the paired saving"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Positive within-setup job standard deviation"
      }
    ],
    "quantity": "Variance of mean time saving",
    "unit": "s^2",
    "expected": "(r*u^2+v^2)/(n*r)",
    "derivation": [
      "Within one setup the r paired savings share one setup effect. Averaging leaves that effect unchanged and reduces the independent job variance to v²/r.",
      "The variance of one setup mean is u² + v²/r. Equal job counts make the grand mean the simple average of the setup means.",
      "Independence between setups divides that variance by n. The unit is seconds squared because the requested quantity is a variance."
    ],
    "check": "Adding jobs within existing setups leaves a variance floor u²/n. Reducing that part requires more independent setups.",
    "positive": "nruv",
    "hint": "Average within one setup before averaging across setups. Which random contribution survives the first averaging step unchanged?",
    "errors": [
      {
        "expression": "(u^2+v^2)/(n*r)",
        "why": "This counts the setup effect as a new independent draw for every pair. A shared alignment or mounting change persists within its setup."
      },
      {
        "expression": "(u^2+v^2)/n",
        "why": "This treats every job error within a setup as perfectly shared. Only the setup term has that dependence."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 5,
          "r": 4,
          "u": 1.2,
          "v": 2.8
        },
        "result": 0.6799999999999999
      },
      {
        "values": {
          "n": 8,
          "r": 7,
          "u": 3.1,
          "v": 1.3
        },
        "result": 1.2314285714285715
      }
    ],
    "edition": "b517de145148"
  },
  {
    "course": "capstone1",
    "week": "06",
    "title": "A shared calibration bias in a concept ranking",
    "prompt": "Two feasible probe mounts for a bending demonstration are scored on measurement quality with weight w and serviceability with weight 1 − w. Higher scores are better. At zero bias, mount A leads by a points on quality, while B leads by b points on serviceability. One signed reference offset δ adds (k + h)δ quality points to A and kδ to B. Service scores stay fixed. Assume linear scores without clipping and wa > (1 − w)b. How large can a symmetric bound on |δ| be if A must at least tie B for every admissible offset?",
    "variables": [
      {
        "name": "w",
        "unit": "1",
        "meaning": "Quality weight strictly between zero and one"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive initial quality lead of A in points"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive service lead of B with wa > (1 − w)b"
      },
      {
        "name": "k",
        "unit": "1/m",
        "meaning": "Positive common score sensitivity to reference offset"
      },
      {
        "name": "h",
        "unit": "1/m",
        "meaning": "Positive additional sensitivity of A"
      }
    ],
    "quantity": "Largest symmetric reference-offset allowance",
    "unit": "m",
    "expected": "(w*a-(1-w)*b)/(w*h)",
    "derivation": [
      "The same δ enters both concepts. Their quality difference, A minus B, is a + hδ. The shared sensitivity k cancels from this comparison.",
      "The weighted lead of A is w(a + hδ) − (1 − w)b. Since wh is positive, its smallest value is at the negative end of the offset interval.",
      "Set that smallest lead equal to zero and solve for the positive magnitude of the endpoint. Larger bounds include an offset that reverses the ranking."
    ],
    "check": "If h becomes very small the comparison becomes insensitive to the reference over a much wider offset range. The stipulated linear scoring range still matters.",
    "positive": "wabkh",
    "hint": "Subtract the two quality scores at the same offset before searching for the worst weighted lead.",
    "errors": [
      {
        "expression": "(w*a-(1-w)*b)/(w*(2*k+h))",
        "why": "This assigns opposite reference errors to A and B. One physical reference adds the same signed offset to both tests."
      },
      {
        "expression": "(w*a-(1-w)*b)/h",
        "why": "The offset changes a quality score before weighting. The sensitivity of the aggregate difference therefore contains the quality weight."
      }
    ],
    "samples": [
      {
        "values": {
          "w": 0.65,
          "a": 11,
          "b": 8,
          "k": 120000,
          "h": 40000
        },
        "result": 0.00016730769230769232
      },
      {
        "values": {
          "w": 0.4,
          "a": 30,
          "b": 16,
          "k": 20000,
          "h": 90000
        },
        "result": 0.00006666666666666667
      }
    ],
    "edition": "b2a6e3cbcd0c"
  },
  {
    "course": "capstone1",
    "week": "09",
    "title": "Where the probe actually averages a reading",
    "prompt": "A moving optical probe on a bending bench reports the uniformly time-weighted mean position of one exposure. Its trigger occurs at coordinate zero with speed v in the positive direction. Constant signed acceleration a continues throughout the trigger delay d and the exposure of duration T. Assume v + a(d + T) > 0. Firmware subtracts the position shift predicted by a constant-speed model using trigger speed v and the actual exposure midpoint time. What signed registration residual remains, measured mean position minus the shift subtracted?",
    "variables": [
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive speed at trigger"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Signed acceleration with v + a(d + T) > 0"
      },
      {
        "name": "d",
        "unit": "s",
        "meaning": "Positive trigger-to-opening delay"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive exposure duration"
      }
    ],
    "quantity": "Signed coordinate residual",
    "unit": "m",
    "expected": "a*(3*d^2+3*d*T+T^2)/6",
    "derivation": [
      "In trigger time the position is vt + at²/2. Average over the interval from d to d + T, with weight 1/T.",
      "The linear term averages to v(d + T/2). Firmware removes exactly this part, even when the speed changes during the exposure.",
      "The remaining contribution is a[(d + T)³ − d³]/(6T). Expanding the difference gives a residual whose sign follows the acceleration."
    ],
    "check": "Even at zero trigger delay, the acceleration term contributes aT²/6. A time average of a curved trajectory differs from its value at the midpoint.",
    "positive": "vdT",
    "hint": "Integrate position over the actual open interval. Which part of its average does the firmware already remove?",
    "errors": [
      {
        "expression": "a*(d+T/2)^2/2",
        "why": "This samples one position at the midpoint. A uniformly weighted average of the quadratic position includes the spread of sample times about that midpoint."
      },
      {
        "expression": "a*T^2/6",
        "why": "This resets speed at the instant the sensor opens. The same acceleration has already changed both position and velocity during the trigger delay."
      }
    ],
    "samples": [
      {
        "values": {
          "v": 0.23,
          "a": 0.8,
          "d": 0.003,
          "T": 0.007
        },
        "result": 0.000018533333333333338
      },
      {
        "values": {
          "v": 0.11,
          "a": -2.2,
          "d": 0.006,
          "T": 0.012
        },
        "result": -0.00017160000000000002
      }
    ],
    "edition": "eb6fa0180db7"
  },
  {
    "course": "capstone1",
    "week": "13",
    "title": "Two reseatings with duplicate checks",
    "prompt": "A verification plan for a simulated strip-bending bench freezes calibration before testing. Each independent reseating has probability p of introducing a registration defect. A defect, if present, persists for that seating. Each of two check marks detects it with probability s, independently conditional on the seating state. A correctly seated strip never raises an alarm. Two independent reseatings each receive both checks. Under this stated defect model, what is the probability that the entire campaign records no alarms?",
    "variables": [
      {
        "name": "p",
        "unit": "1",
        "meaning": "Defect probability per independent seating with 0 < p < 1"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Detection probability per check on a defective seating with 0 < s < 1"
      }
    ],
    "quantity": "Probability of a clean campaign record",
    "unit": "1",
    "expected": "(1-p+p*(1-s)^2)^2",
    "derivation": [
      "Condition first on the seating. A sound seating always gives two clean readings. A defective seating escapes both checks with probability (1 − s)².",
      "Weight those two cases by their respective seating probabilities 1 − p and p. This gives the unconditional probability of no alarm for one complete seating.",
      "The second seating uses a fresh independent state and fresh detection trials. Multiply the two complete-seating probabilities."
    ],
    "check": "With perfect detection only two good seatings can give a clean record. The limiting probability is (1 − p)², even though four marks were checked.",
    "positive": "ps",
    "hint": "Build the probability of a clean record for one complete mounting under each possible seating state.",
    "errors": [
      {
        "expression": "(1-p*s)^4",
        "why": "This draws a new seating condition for each mark. Two marks on the same mounting share the same latent defect."
      },
      {
        "expression": "p^2*(1-s)^4",
        "why": "This counts only campaigns in which both seatings were defective and every check missed. A sound seating also contributes no alarms."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.08,
          "s": 0.85
        },
        "result": 0.8497152400000001
      },
      {
        "values": {
          "p": 0.19,
          "s": 0.45
        },
        "result": 0.7525128756250001
      }
    ],
    "edition": "229717225797"
  }
] satisfies Application[]
