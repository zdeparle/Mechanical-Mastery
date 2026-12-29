import type {Application} from '../check'

export default [
  {
    "course": "capstone1",
    "week": "01",
    "title": "How much clerk time can a faster pass actually release?",
    "prompt": "The archive currently handles N drawings per day. Every drawing occupies a clerk for s seconds while the scanner moves. A fraction f require one repeat pass that also takes s. A proposed device shortens every pass to t but adds an attended check of duration c to every drawing, once even if it is repeated. It repeats a fraction g of drawings once. Find the signed daily reduction in clerk time. Use expected counts. All other attended work is unchanged.",
    "variables": [
      {
        "name": "N",
        "unit": "1",
        "meaning": "Positive original drawings per day"
      },
      {
        "name": "s",
        "unit": "s",
        "meaning": "Positive old pass duration"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Positive shorter pass duration"
      },
      {
        "name": "c",
        "unit": "s",
        "meaning": "Positive check time per original drawing"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Old repeat fraction from zero through one"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "New repeat fraction from zero through one"
      }
    ],
    "quantity": "Daily clerk time released",
    "unit": "s",
    "expected": "N*((1+f)*s-(1+g)*t-c)",
    "derivation": [
      "Each original requires one base pass. Count the expected extra passes separately in the two workflows.",
      "Only the new device needs the attended check. Its multiplier is the original drawing count.",
      "Subtract the new commitment from the old. A negative result is additional clerk work even if individual passes run faster."
    ],
    "stepMath": [
      "n_{\\rm old}=N(1+f),\\quad n_{\\rm new}=N(1+g)",
      "T_{\\rm old}=N(1+f)s,\\quad T_{\\rm new}=N(1+g)t+Nc",
      "\\Delta T=N[(1+f)s-(1+g)t-c]"
    ],
    "check": "If pass durations and repeat fractions are unchanged, only the added check survives. The team would lose N times the check duration each day.",
    "positive": "Nstc",
    "hint": "Choose the original drawing as the unit of service. Which stages happen on a repeated pass, and which happen once per drawing?",
    "errors": [
      {
        "expression": "N*((1+f)*s-(1+g)*(t+c))",
        "why": "This repeats the attended check after each rescan. The check is per drawing, including those scanned twice."
      },
      {
        "expression": "N*(s-t-c)",
        "why": "The count of originals stays fixed, but the expected number of passes may change. Include the old and new repeat burdens."
      }
    ],
    "samples": [
      {
        "values": {
          "N": 120,
          "s": 16,
          "t": 11,
          "c": 2,
          "f": 0.1,
          "g": 0.05
        },
        "result": 486
      },
      {
        "values": {
          "N": 80,
          "s": 20,
          "t": 19,
          "c": 3,
          "f": 0.05,
          "g": 0.2
        },
        "result": -384
      }
    ],
    "edition": "c12cbfc6fd68"
  },
  {
    "course": "capstone1",
    "week": "02",
    "title": "How small must the reported scale error be?",
    "prompt": "A test coupon has reference length R. The scan reports length S. The true reference length lies within u of R and its true reproduced length within v of S. These absolute bounds may occur together. A requirement limits the true reproduced length from above to one plus fraction e times the true reference length. Find the largest acceptable signed reported excess S minus R that guarantees this one-sided requirement. Ignore lower limits for this test.",
    "variables": [
      {
        "name": "R",
        "unit": "m",
        "meaning": "Positive reference reading above u"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Positive absolute reference bound below R"
      },
      {
        "name": "v",
        "unit": "m",
        "meaning": "Positive absolute reproduction bound"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Positive allowable fractional increase"
      }
    ],
    "quantity": "Largest acceptable reported excess",
    "unit": "m",
    "expected": "e*R-(1+e)*u-v",
    "derivation": [
      "The worst comparison for an upper ratio limit uses the high reproduction and low reference. The reference stays positive, so multiplication preserves the inequality.",
      "Subtract the reproduction uncertainty to find the highest permissible indication. No probability model is involved.",
      "The team reports a difference from the indicated reference. Subtract R to put the criterion in that form."
    ],
    "stepMath": [
      "S+v\\le(1+e)(R-u)",
      "S_{\\max}=(1+e)(R-u)-v",
      "(S-R)_{\\max}=eR-(1+e)u-v"
    ],
    "check": "With exact reference and reproduction readings the permissible excess is e times R. A negative guarded limit can occur even for a positive nominal allowance.",
    "positive": "Ruve",
    "hint": "Pair the smallest allowed reference with the largest possible reproduction. Apply the fractional allowance to the physical reference in that pair.",
    "errors": [
      {
        "expression": "e*R-u-v",
        "why": "The fractional allowance also shrinks when the true reference is at its lower bound. Apply the multiplier before expanding."
      },
      {
        "expression": "e*R+(1+e)*u-v",
        "why": "A larger reference makes the comparison easier. The requirement has to hold for the smallest reference as well."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 0.4,
          "u": 0.00005,
          "v": 0.0001,
          "e": 0.001
        },
        "result": 0.00024995000000000003
      },
      {
        "values": {
          "R": 0.21,
          "u": 0.0001,
          "v": 0.0001,
          "e": 0.0005
        },
        "result": -0.00009505
      }
    ],
    "edition": "293c4e5d939f"
  },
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
    "week": "04",
    "title": "How much storage remains at the peak line count?",
    "prompt": "A scanner produces lines continuously at rate r. Its writer first pauses for time a, then resumes at rate w below r for a further duration b, then writes faster than r for the rest of the scan. Occupancy is initially n lines. Every line uses B bytes and a fixed H bytes of installed memory M are reserved for metadata. In a continuous flow approximation, find the smallest free memory margin during this sequence. Ignore whole-line rounding and any loss before the peak.",
    "variables": [
      {
        "name": "r",
        "unit": "1/s",
        "meaning": "Positive incoming lines per second"
      },
      {
        "name": "w",
        "unit": "1/s",
        "meaning": "Positive intermediate writer rate below r"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Positive pause duration"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Positive slow interval"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Initial number of queued lines, nonnegative"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Positive bytes per queued line"
      },
      {
        "name": "H",
        "unit": "1",
        "meaning": "Positive reserved byte count below M"
      },
      {
        "name": "M",
        "unit": "1",
        "meaning": "Positive total installed bytes"
      }
    ],
    "quantity": "Minimum spare byte count, signed",
    "unit": "1",
    "expected": "M-H-B*(n+r*a+(r-w)*b)",
    "derivation": [
      "While the writer is stopped all arrivals join the original queue. During the slow interval the writer clears only part of the incoming stream.",
      "The queue grows through both intervals and can only shrink or stay empty afterward. Its maximum occurs just as the fast write starts.",
      "Convert lines to bytes before subtracting storage commitments. A negative signed margin indicates how far the ideal queue exceeds capacity."
    ],
    "stepMath": [
      "n_a=n+ra,\\qquad n_{a+b}=n_a+(r-w)b",
      "n_{\\max}=n+ra+(r-w)b",
      "M_{\\rm free}=M-H-B[n+ra+(r-w)b]"
    ],
    "check": "If the intermediate rate rises to the input rate, the peak stops growing during that interval. The pause backlog still needs space.",
    "positive": "rwabBHM",
    "hint": "Identify when the sign of the net arrival rate changes. The queue present at the start also consumes part of the storage.",
    "errors": [
      {
        "expression": "M-H-B*(n+r*(a+b))",
        "why": "The writer resumes before the end of the slow interval. Credit the lines it removes during that time."
      },
      {
        "expression": "M-H-B*(r*a+(r-w)*b)",
        "why": "Space used by the initial queue remains committed. It cannot be treated as available when the pause begins."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 150,
          "w": 100,
          "a": 0.4,
          "b": 1,
          "n": 5,
          "B": 250,
          "H": 1200,
          "M": 50000
        },
        "result": 20050
      },
      {
        "values": {
          "r": 400,
          "w": 120,
          "a": 0.05,
          "b": 0.4,
          "n": 10,
          "B": 512,
          "H": 750,
          "M": 64000
        },
        "result": -9454
      }
    ],
    "edition": "ee68c7e809b7"
  },
  {
    "course": "capstone1",
    "week": "05",
    "title": "Is there room between the two magnification limits?",
    "prompt": "A fixed camera must see the full drawing width W despite a possible lateral shift of magnitude u in either direction. The sensor has usable width S and pixel pitch p. The largest permitted sampling pitch on the drawing is d. With ideal uniform magnification defined as image length divided by object length, derive the upper magnification bound minus the lower bound. Report a negative value if the two requirements conflict. Center the nominal image on the sensor.",
    "variables": [
      {
        "name": "W",
        "unit": "m",
        "meaning": "Positive drawing width"
      },
      {
        "name": "u",
        "unit": "m",
        "meaning": "Positive maximum lateral shift"
      },
      {
        "name": "S",
        "unit": "m",
        "meaning": "Positive usable sensor width"
      },
      {
        "name": "p",
        "unit": "m",
        "meaning": "Positive physical pixel pitch"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive object-space sample pitch limit"
      }
    ],
    "quantity": "Signed magnification interval width",
    "unit": "1",
    "expected": "S/(W+2*u)-p/d",
    "derivation": [
      "At maximum displacement the far edge is half the drawing width plus the full allowed shift from center. Its image has half the sensor width available.",
      "A sensor pixel corresponds to an object length p divided by magnification. The pitch requirement sets a lower bound.",
      "Subtract the two limiting magnifications in the requested order. The result describes geometric feasibility under this optical model."
    ],
    "stepMath": [
      "m(W/2+u)\\le S/2",
      "p/m\\le d,\\qquad m\\ge p/d",
      "\\Delta m=\\frac S{W+2u}-\\frac pd"
    ],
    "check": "A zero width would leave exactly one nominal magnification and no adjustment margin. Positive width alone says nothing about blur or optical contrast.",
    "positive": "WuSpd",
    "hint": "A larger image improves the sampling pitch but consumes more sensor width. Work from one edge of the centered drawing for the field limit.",
    "errors": [
      {
        "expression": "S/(W+u)-p/d",
        "why": "The drawing shifts only one way on a particular pass, but the fixed field has to accommodate either direction. Reserve clearance on both edges."
      },
      {
        "expression": "S/(W+2*u)-d/p",
        "why": "The lower bound comes from mapping a sensor pixel back to the drawing. Smaller sensor pixels should reduce that lower bound."
      }
    ],
    "samples": [
      {
        "values": {
          "W": 0.4,
          "u": 0.005,
          "S": 0.025,
          "p": 0.000004,
          "d": 0.00008
        },
        "result": 0.010975609756097572
      },
      {
        "values": {
          "W": 0.6,
          "u": 0.003,
          "S": 0.024,
          "p": 0.000006,
          "d": 0.0001
        },
        "result": -0.020396039603960386
      }
    ],
    "edition": "15b64518ac16"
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
    "week": "07",
    "title": "Which traverse speed leaves equal fractional headroom?",
    "prompt": "At preliminary review the team compares the allowable pass time T with the blur displacement limit B. Imaging a stroke L at constant speed v takes L divided by v. Exposure time t gives motion during one exposure of vt. A calibration constraint fixes t. The team wants the time and blur to consume the same fraction of their respective limits. Find the squared speed at that balance point, even if both limits would be exceeded. Ignore turnaround and readout.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive active stroke"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive available imaging time"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Positive allowable motion per exposure"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Positive exposure duration"
      }
    ],
    "quantity": "Squared balance speed",
    "unit": "m^2/s^2",
    "expected": "L*B/(T*t)",
    "derivation": [
      "Subtracting the same fraction from one preserves equality. Compare time used to time available, and exposure motion to the motion allowance.",
      "Both fractions refer to one positive speed. Cross multiplication produces a squared speed rather than a speed.",
      "The balancing speed is the geometric mean of the lower speed required by time and the upper speed allowed by blur. Those limits must still be checked for the correct order."
    ],
    "stepMath": [
      "\\frac{L}{vT}=\\frac{vt}{B}",
      "v^2=\\frac{LB}{Tt}",
      "v^2=(L/T)(B/t),\\qquad L/T\\le B/t\\ \\text{for feasibility}"
    ],
    "check": "If the minimum traverse speed already exceeds the maximum blur speed, equal fractions above one cannot rescue the concept. A design review should expose that conflict.",
    "positive": "LTBt",
    "hint": "Form two dimensionless fractions before comparing margins. One decreases with speed and the other increases.",
    "errors": [
      {
        "expression": "(L/T+B/t)^2/4",
        "why": "This chooses the arithmetic midpoint of the speed limits. Time varies inversely with speed, so equal speed gaps need not mean equal utilization."
      },
      {
        "expression": "(B/t)^2",
        "why": "This uses the full blur allowance. The time allowance need not be fully used at the same speed."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.3,
          "T": 10,
          "B": 0.00004,
          "t": 0.0008
        },
        "result": 0.0015
      },
      {
        "values": {
          "L": 0.5,
          "T": 5,
          "B": 0.00006,
          "t": 0.001
        },
        "result": 0.006
      }
    ],
    "edition": "1d4d486cdbfa"
  },
  {
    "course": "capstone1",
    "week": "08",
    "title": "How compliant may the camera foot be?",
    "prompt": "Under a static transverse force F the scanner bridge translates by F divided by stiffness k. The camera foot deflects an additional F divided by its own stiffness s. The reference scale follows a fraction r of the bridge translation but none of the foot motion. All displacements point the same way. The measured camera-to-scale separation may change by at most D. Derive the greatest permissible foot compliance, the reciprocal of s. Assume the bridge alone uses less than the allowance.",
    "variables": [
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive transverse load"
      },
      {
        "name": "k",
        "unit": "N/m",
        "meaning": "Positive bridge stiffness"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Scale tracking fraction from zero through one"
      },
      {
        "name": "D",
        "unit": "m",
        "meaning": "Positive separation limit above the untracked bridge motion"
      }
    ],
    "quantity": "Maximum foot compliance",
    "unit": "m/N",
    "expected": "D/F-(1-r)/k",
    "derivation": [
      "The foot sits on the moving bridge. Its displacement adds to that base translation. The scale picks up only the tracked part.",
      "Subtract the common motion. The remaining contributions have the same sign under the stated loading.",
      "Divide by the positive load and isolate the foot compliance. A smaller compliance reduces relative motion."
    ],
    "stepMath": [
      "x_{\\rm cam}=F/k+F/s,\\qquad x_{\\rm scale}=rF/k",
      "F[(1-r)/k+1/s]\\le D",
      "(1/s)_{\\max}=D/F-(1-r)/k"
    ],
    "check": "With a scale that follows the entire bridge motion, the bracket has the full relative allowance available. A fixed scale consumes part of it.",
    "positive": "FkD",
    "hint": "Write the absolute travel of the scale and of the camera separately. Their difference is the measurement error.",
    "errors": [
      {
        "expression": "D/F-1/k",
        "why": "This treats the reference as stationary. Remove the fraction of bridge travel shared with the scale."
      },
      {
        "expression": "D/F-r/k",
        "why": "The tracked fraction cancels from a separation reading. Only the untracked fraction consumes the allowance."
      }
    ],
    "samples": [
      {
        "values": {
          "F": 15,
          "k": 200000,
          "r": 0.8,
          "D": 0.00012
        },
        "result": 0.000007
      },
      {
        "values": {
          "F": 40,
          "k": 400000,
          "r": 0.25,
          "D": 0.00011
        },
        "result": 8.75e-7
      }
    ],
    "edition": "1bd246e0487a"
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
    "week": "10",
    "title": "How much longer can the light remain on?",
    "prompt": "A lumped thermal model represents only the scanner’s lamp mount. It begins T kelvin below its temperature limit and has heat capacity C. A pass takes time D. A constant background load P heats the mount throughout. The lamp draws electrical power W when lit, of which fraction f heats this mount. A measured heat removal rate R is taken constant for this short calculation, with R below P. Find the largest additional lit time beyond the planned t that fits the heat budget. Assume the thermal limit binds strictly between t and D.",
    "variables": [
      {
        "name": "T",
        "unit": "K",
        "meaning": "Positive initial temperature headroom"
      },
      {
        "name": "C",
        "unit": "J/K",
        "meaning": "Positive mount heat capacity"
      },
      {
        "name": "D",
        "unit": "s",
        "meaning": "Positive pass duration"
      },
      {
        "name": "P",
        "unit": "W",
        "meaning": "Positive background heating"
      },
      {
        "name": "W",
        "unit": "W",
        "meaning": "Positive lamp input power"
      },
      {
        "name": "f",
        "unit": "1",
        "meaning": "Fraction of lamp power entering the mount, above zero and below one"
      },
      {
        "name": "R",
        "unit": "W",
        "meaning": "Positive removal rate below the background heating"
      },
      {
        "name": "t",
        "unit": "s",
        "meaning": "Positive existing lit time below the thermal ceiling"
      }
    ],
    "quantity": "Additional permitted lit time in this model",
    "unit": "s",
    "expected": "(C*T-(P-R)*D)/(f*W)-t",
    "derivation": [
      "The mount can absorb CT joules before reaching its limit. The net background heating acts even when the lamp is off.",
      "Since net heating stays positive, the peak temperature occurs at the end. The lamp deposits fW joules per lit second in this mount.",
      "Remove the already scheduled exposure from the available total. Check separately that the lit time fits the pass and the optical exposure requirement."
    ],
    "stepMath": [
      "Q_{\\rm spare}=CT-(P-R)D",
      "fW(t+\\Delta t)\\le Q_{\\rm spare}",
      "\\Delta t_{\\max}=\\frac{CT-(P-R)D}{fW}-t"
    ],
    "check": "Increasing the planned lit time by one second removes exactly one second of thermal headroom. The result applies to this assumed thermal boundary only.",
    "positive": "TCDPWfRt",
    "hint": "Account for the base heating over the whole pass. Which part of the electric input actually crosses into the chosen body?",
    "errors": [
      {
        "expression": "(C*T-(P-R)*D)/(f*W)",
        "why": "This is the total lit time allowed by energy storage. The planned exposure already consumes part of it."
      },
      {
        "expression": "(C*T-P*D)/(f*W)-t",
        "why": "The stated model removes heat during the entire pass. Include that loss with its correct sign."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 2,
          "C": 55,
          "D": 10,
          "P": 6,
          "W": 30,
          "f": 0.5,
          "R": 2,
          "t": 1
        },
        "result": 3.6666666666666665
      },
      {
        "values": {
          "T": 3,
          "C": 40,
          "D": 8,
          "P": 8,
          "W": 50,
          "f": 0.6,
          "R": 3,
          "t": 2
        },
        "result": 0.6666666666666666
      }
    ],
    "edition": "0a06355e918f"
  },
  {
    "course": "capstone1",
    "week": "11",
    "title": "When does a shared cable defeat duplicate records?",
    "prompt": "A fictional data logger writes the same scan index by two paths. A common communication fault prevents both writes with probability q per scan. Conditional on no common fault, the two paths lose their records independently with probabilities a and b. An analyst proposes a model limit p on the probability that neither record survives. Find the largest q consistent with that model, assuming ab is below p and p is below one. Treat this as a calculation about data loss only.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "First conditional loss probability strictly between zero and one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Second conditional loss probability strictly between zero and one"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Target loss probability above ab and below one"
      }
    ],
    "quantity": "Largest modeled common fault probability",
    "unit": "1",
    "expected": "(p-a*b)/(1-a*b)",
    "derivation": [
      "Both records disappear on every common fault. The independent pair can lose both only on the complementary branch.",
      "Collect the coefficient of the common probability. It is positive because the two conditional losses are each below one.",
      "Divide by the positive coefficient. This bound depends on the conditional independence assumption and does not demonstrate that the real writes are independent."
    ],
    "stepMath": [
      "P_{\\rm lost}=q+(1-q)ab",
      "ab+q(1-ab)\\le p",
      "q_{\\max}=\\frac{p-ab}{1-ab}"
    ],
    "check": "As the allowed loss approaches the product of the conditional rates, no budget remains for common loss. Adding another copy on the same failed communication link cannot recover that scan.",
    "positive": "abp",
    "hint": "Split the probability tree at the common fault. Which path-specific losses have already been counted by that first branch?",
    "errors": [
      {
        "expression": "p-a*b",
        "why": "The independent pair is active only when the common fault is absent. Weight the conditional product by the probability of reaching that branch."
      },
      {
        "expression": "p/(a*b)",
        "why": "The common failure alone is sufficient to lose both records. The three faults need not all happen on the same scan."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.08,
          "b": 0.04,
          "p": 0.01
        },
        "result": 0.006821829855537721
      },
      {
        "values": {
          "a": 0.12,
          "b": 0.1,
          "p": 0.03
        },
        "result": 0.018218623481781375
      }
    ],
    "edition": "c16343642b57"
  },
  {
    "course": "capstone1",
    "week": "12",
    "title": "Can one gauge check two mounting gaps?",
    "prompt": "A common shim of actual thickness x raises the camera above the base. Before shimming, the lower gap is A and the upper gap B. Shimming increases the first and reduces the second by the same amount. The finished lower gap must be at least L and the upper at least U. The thickness gauge reports y with absolute error at most e. All other dimensions are exact. Find the signed width of the interval of y readings that guarantee both limits. Assume L exceeds A and B exceeds U.",
    "variables": [
      {
        "name": "A",
        "unit": "m",
        "meaning": "Positive initial lower gap"
      },
      {
        "name": "B",
        "unit": "m",
        "meaning": "Positive initial upper gap"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Required minimum lower gap above A"
      },
      {
        "name": "U",
        "unit": "m",
        "meaning": "Positive required upper clearance below B"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Positive thickness measurement error bound"
      }
    ],
    "quantity": "Upper reading limit minus lower reading limit",
    "unit": "m",
    "expected": "A+B-L-U-2*e",
    "derivation": [
      "The smallest true thickness gives the least lower clearance. The largest gives the least upper clearance.",
      "Isolate the gauge reading in each inequality. An indicated value is acceptable only if every possible associated thickness passes both checks.",
      "Subtract the lower reading limit from the upper. The two guards protect opposite ends of one interval. A negative width means there is no acceptable indication."
    ],
    "stepMath": [
      "A+y-e\\ge L,\\qquad B-y-e\\ge U",
      "L-A+e\\le y\\le B-U-e",
      "W=A+B-L-U-2e"
    ],
    "check": "Even though the total gap is unchanged by the shim, the gauge can exclude both edge settings. Improving the error limit by one micrometer widens the allowable reading interval by two.",
    "positive": "ABLUe",
    "hint": "Which requirement becomes harder with a thicker shim? Decide which end of the possible true thickness interval to use for each check.",
    "errors": [
      {
        "expression": "A+B-L-U",
        "why": "This is the width for known true thicknesses. A gauge reading can hide an excursion past either boundary."
      },
      {
        "expression": "A+B-L-U-e",
        "why": "Only one end has been guarded. Check the highest possible actual thickness at the upper reading limit as well."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.002,
          "B": 0.006,
          "L": 0.004,
          "U": 0.002,
          "e": 0.0001
        },
        "result": 0.0018
      },
      {
        "values": {
          "A": 0.001,
          "B": 0.004,
          "L": 0.003,
          "U": 0.002,
          "e": 0.0002
        },
        "result": -0.0004
      }
    ],
    "edition": "3db7b275877c"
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
  },
  {
    "course": "capstone1",
    "week": "14",
    "title": "How late can export start and still finish on time?",
    "prompt": "A scan generates a file over time T. The independently scheduled exporter starts only after a fraction f of that scan has elapsed and then needs E seconds. A final receipt check of duration c starts when both the scan and export are finished. The total time allowed is D. The scan plus check fits, and the export is long enough to restrict f to an interior value. For this scheduled model the exporter has access to all required data as they are produced. Find the largest allowable start fraction f.",
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive scan duration below D minus c"
      },
      {
        "name": "E",
        "unit": "s",
        "meaning": "Positive export duration between D minus c minus T and D minus c"
      },
      {
        "name": "c",
        "unit": "s",
        "meaning": "Positive receipt time"
      },
      {
        "name": "D",
        "unit": "s",
        "meaning": "Positive overall deadline"
      }
    ],
    "quantity": "Latest export start as a fraction of scan time",
    "unit": "1",
    "expected": "(D-c-E)/T",
    "derivation": [
      "Use the start of scanning as time zero. The export finishes fT plus E seconds later. The final check follows both completions.",
      "A maximum is below the deadline exactly when both arguments are. The first condition is already established. The second still restricts the start.",
      "Solve the remaining inequality. The stated conditions put the boundary strictly between zero and one."
    ],
    "stepMath": [
      "t_{\\rm receipt}=\\max(T,fT+E)+c",
      "T+c\\le D,\\qquad fT+E+c\\le D",
      "f_{\\max}=\\frac{D-c-E}{T}"
    ],
    "check": "At the latest admissible start, export and receipt use all the remaining time. An increase of one second in the check time moves that start one second earlier.",
    "positive": "TEcD",
    "hint": "Sketch two lanes with a shared finish gate. The check waits for the later of the completed scan and the completed export.",
    "errors": [
      {
        "expression": "(D-c-E-T)/T",
        "why": "This charges the entire scan before export even though the export may overlap the scan. Measure its start from time zero."
      },
      {
        "expression": "(D-E)/T",
        "why": "The receipt still has to complete after the slower lane finishes. Reserve its duration before placing the exporter."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 15,
          "E": 10,
          "c": 2,
          "D": 20
        },
        "result": 0.5333333333333333
      },
      {
        "values": {
          "T": 30,
          "E": 12,
          "c": 4,
          "D": 40
        },
        "result": 0.8
      }
    ],
    "edition": "6283cdb298f7"
  }
] satisfies Application[]
