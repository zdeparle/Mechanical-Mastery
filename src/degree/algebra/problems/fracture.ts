import type {Application} from '../check'

export default [
  {
    "course": "fracture",
    "week": "01",
    "title": "Could the shutdown have preceded the pulse?",
    "prompt": "A recorder has an affine clock with unknown offset and rate. Two sync pulses at local times 0 and L have reference-clock labels a and b. Their true reference times are a ± u and b ± v. A load pulse appears at local time x with no sensor delay. A shutdown indicator is stamped c on the same reference clock, from zero to h seconds after the actual shutdown. All error extremes can coincide. What is the smallest possible signed time from the load pulse to shutdown?",
    "givenMath": [
      "a+u<b-v"
    ],
    "variables": [
      {
        "name": "L",
        "unit": "s",
        "meaning": "Local time between sync pulses, positive"
      },
      {
        "name": "x",
        "unit": "s",
        "meaning": "Local time of the load pulse, strictly between zero and L"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "First reference label, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Second reference label, positive"
      },
      {
        "name": "c",
        "unit": "s",
        "meaning": "Shutdown indicator time on the reference clock, positive"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "First sync timing error bound, positive"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Second sync timing error bound, positive"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Upper bound on indicator delay, positive"
      }
    ],
    "quantity": "Minimum signed interval from load pulse to shutdown",
    "unit": "s",
    "expected": "c-h-a-u-(b+v-a-u)*x/L",
    "derivation": [
      "The recorder’s clock rate need not match the reference. The pulse lies fraction x/L of the way between the two true sync times.",
      "Both weights are positive, so the latest possible pulse uses both upper timing limits. The earliest shutdown precedes its indicator by the full allowed delay.",
      "Take the smallest difference using this compatible pair of times."
    ],
    "stepMath": [
      "t_p=(1-x/L)t_1+(x/L)t_2",
      "t_{p,\\max}=(1-x/L)(a+u)+(x/L)(b+v),\\qquad t_{s,\\min}=c-h",
      "\\Delta t_{\\min}=c-h-a-u-\\frac{x}{L}(b+v-a-u)"
    ],
    "check": "A positive lower bound rules out shutdown before the pulse. A negative lower bound allows that order but need not establish it. Adding a common offset to all reference labels leaves the result unchanged.",
    "positive": "Lxabcuvh",
    "hint": "Interpolate between the sync limits using the local fraction of the interval. Which extremes bring the shutdown as early as possible relative to the pulse?",
    "errors": [
      {
        "expression": "c-h-a-u-x",
        "why": "This assumes a second on the recorder always spans one second on the reference clock. The second sync marker is needed to constrain the rate."
      },
      {
        "expression": "c+h-a-u-(b+v-a-u)*x/L",
        "why": "A delayed indicator follows the shutdown. The largest delay puts the physical event earlier than its recorded time."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 32,
          "x": 12,
          "a": 80.006,
          "b": 112.014,
          "c": 92.027,
          "u": 0.003,
          "v": 0.006,
          "h": 0.009
        },
        "result": 0.0048750000000037
      },
      {
        "values": {
          "L": 50,
          "x": 28,
          "a": 220,
          "b": 269.96,
          "c": 247.992,
          "u": 0.012,
          "v": 0.014,
          "h": 0.019
        },
        "result": -0.017719999999995
      }
    ],
    "edition": "50c36e027bc9"
  },
  {
    "course": "fracture",
    "week": "02",
    "title": "Reconstruct load-bearing area from a force drop",
    "prompt": "Two equilibrium records bracket a loss of load-bearing area in an ideal tensile coupon. The imposed total opening across coupon and frame is the same in both. The frame compliance stays fixed. Model each coupon state as a uniform elastic strip over the same gauge length with unchanged modulus and no permanent extension. Assuming no other compliance change, what fraction of the original effective area disappeared?",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Original load-bearing area, positive"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Active gauge length, positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Axial modulus, positive"
      },
      {
        "name": "C",
        "unit": "m/N",
        "meaning": "Compliance of the frame in series, positive"
      },
      {
        "name": "q",
        "unit": "1",
        "meaning": "Final equilibrium force divided by initial force, strictly between zero and one"
      }
    ],
    "quantity": "Lost fraction of original effective area",
    "unit": "1",
    "expected": "1-q*L/(L+C*E*A*(1-q))",
    "derivation": [
      "Let B be the remaining effective area and F the original force. The same total opening is shared differently after the loss.",
      "Divide by F. As the frame unloads it recovers travel, increasing the share of the opening taken up by the coupon.",
      "Subtract the surviving fraction from one. This reconstructs an effective area under the specified load-path model."
    ],
    "stepMath": [
      "F\\left(C+\\frac{L}{EA}\\right)=qF\\left(C+\\frac{L}{EB}\\right)",
      "\\frac BA=\\frac{qL}{L+CEA(1-q)}",
      "f_{\\rm loss}=1-\\frac{qL}{L+CEA(1-q)}"
    ],
    "check": "As the frame becomes rigid, the lost fraction approaches 1 − q. With finite frame compliance a larger area loss is needed for the same force drop. A localized crack would require its own compliance calibration.",
    "positive": "ALECq",
    "hint": "Write total opening once for each force. Does equal total opening imply equal coupon extension when the frame can unload?",
    "errors": [
      {
        "expression": "1-q",
        "why": "This holds coupon extension fixed. At lower force a compliant frame takes less of the imposed opening."
      },
      {
        "expression": "q*L/(L+C*E*A*(1-q))",
        "why": "This gives the area still carrying load as a fraction of the original. The question asks how much disappeared."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.00008,
          "L": 0.12,
          "E": 70000000000,
          "C": 1.1e-8,
          "q": 0.68
        },
        "result": 0.41594136509391
      },
      {
        "values": {
          "A": 0.00013,
          "L": 0.2,
          "E": 150000000000,
          "C": 4e-9,
          "q": 0.86
        },
        "result": 0.18452493836526
      }
    ],
    "edition": "161696852846"
  },
  {
    "course": "fracture",
    "week": "03",
    "title": "Match an edge depth to a full central crack length",
    "prompt": "A central through-crack of total length L in a model sheet sees remote tension S. A second sheet has an edge crack and the same remote tension, plus a calibrated signed opening-stress contribution r. Treat r as equivalent to uniform remote stress for this crack. The cracks stay open and the stated geometry factors are constant over the relevant size range. What edge depth gives the same mode I intensity as the central crack?",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Full tip-to-tip length of the central crack, positive"
      },
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Applied remote tensile stress, positive"
      },
      {
        "name": "r",
        "unit": "Pa",
        "meaning": "Additional opening stress on the edge-cracked sheet, signed with S + r positive"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Geometry factor for the central crack using half-length, positive"
      },
      {
        "name": "e",
        "unit": "1",
        "meaning": "Geometry factor for the edge crack using full depth, positive"
      }
    ],
    "quantity": "Matching edge depth",
    "unit": "m",
    "expected": "L*(c*S)^2/(2*e^2*(S+r)^2)",
    "derivation": [
      "Use the half-length for the central crack. The edge calibration uses the whole depth a and the additional stress acts only there.",
      "Both intensities are positive. Equating their squares removes the common factor of π without introducing a sign choice.",
      "Isolate the edge dimension. The ratio of the stress-weighted geometry factors enters twice."
    ],
    "stepMath": [
      "K_{\\rm center}=cS\\sqrt{\\pi L/2},\\qquad K_e=e(S+r)\\sqrt{\\pi a}",
      "c^2S^2\\frac L2=e^2(S+r)^2a",
      "a=\\frac L2\\left[\\frac{cS}{e(S+r)}\\right]^2"
    ],
    "check": "Equal factors with no additional stress give an edge depth of L/2. A positive additional opening stress lowers the depth required for equal intensity. A different crack closure state would require another model.",
    "positive": "LSce",
    "hint": "Match each factor to its own length convention. Which stress acts only on the edge-cracked sheet?",
    "errors": [
      {
        "expression": "L*(c*S)^2/(e^2*(S+r)^2)",
        "why": "This assigns the full central length to a formula calibrated on half-length. The edge depth is then twice the matching value."
      },
      {
        "expression": "L*c*S/(2*e*(S+r))",
        "why": "Intensity scales with the square root of crack size. A ratio of intensity coefficients must be squared when solving for length."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.006,
          "S": 120000000,
          "r": 25000000,
          "c": 1.01,
          "e": 1.14
        },
        "result": 0.0016128010118544
      },
      {
        "values": {
          "L": 0.012,
          "S": 95000000,
          "r": -18000000,
          "c": 1.08,
          "e": 1.22
        },
        "result": 0.0071572281312018
      }
    ],
    "edition": "8e07dd1e1ade"
  },
  {
    "course": "fracture",
    "week": "04",
    "title": "A compliance curve with a flexible test frame",
    "prompt": "For a virtual linear-elastic coupon with one advancing crack front, specimen compliance at crack coordinate a is c[1 + (a/L)²] over 0 ≤ a ≤ L. A test frame in series adds constant compliance d. Hold the positive total opening x of specimen plus frame fixed. A crack advance da adds projected area b da. Ignore all dissipation. At which value of a² is the modeled energy release rate largest on the stated interval?",
    "variables": [
      {
        "name": "c",
        "unit": "m/N",
        "meaning": "Positive specimen compliance at zero advance"
      },
      {
        "name": "d",
        "unit": "m/N",
        "meaning": "Frame compliance with 0 < d < c"
      },
      {
        "name": "L",
        "unit": "m",
        "meaning": "Positive scale and upper coordinate of the fitted range"
      },
      {
        "name": "x",
        "unit": "m",
        "meaning": "Positive total held opening"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Positive crack-front width"
      }
    ],
    "quantity": "Squared crack coordinate at maximum release rate",
    "unit": "m^2",
    "expected": "L^2*(c+d)/(3*c)",
    "derivation": [
      "The total compliance is C = c + d + ca²/L². At constant opening the stored elastic energy of both parts is x²/(2C). No external work is added as a changes.",
      "Differentiate this energy with a minus sign and divide by b. The release rate is x²ca/(bL²C²). The positive prefactor leaves a/C² to maximize.",
      "The derivative has the sign of c + d − 3ca²/L². It changes from positive to negative inside the fitted interval because d < c. Solve for the square of the maximizing coordinate."
    ],
    "check": "As the frame compliance approaches zero, the maximum moves to a² = L²/3. The opening changes the height of the curve but leaves the maximizing coordinate fixed.",
    "positive": "cdLxb",
    "hint": "Write the total stored energy of the series combination at fixed opening. Which derivative converts its change into energy released per new projected area?",
    "errors": [
      {
        "expression": "L^2/3",
        "why": "This holds the specimen opening fixed by itself. A compliant frame shares the prescribed opening, so changing specimen compliance also redistributes displacement."
      },
      {
        "expression": "L^2*(c+d)/c",
        "why": "This misses the derivative of the squared compliance in the denominator. It would place the maximum outside the supplied calibration interval."
      }
    ],
    "samples": [
      {
        "values": {
          "c": 3.4e-7,
          "d": 1.1e-7,
          "L": 0.014,
          "x": 0.0005,
          "b": 0.012
        },
        "result": 0.00008647058823529412
      },
      {
        "values": {
          "c": 7.9e-8,
          "d": 6.8e-8,
          "L": 0.025,
          "x": 0.00013,
          "b": 0.01
        },
        "result": 0.0003876582278481013
      }
    ],
    "edition": "826544334ea7"
  },
  {
    "course": "fracture",
    "week": "05",
    "title": "Infer notch sensitivity from matched initiation lives",
    "prompt": "A smooth coupon and a notched coupon reach the same initiation endpoint at the same life under matched conditions. Treat equal life as equal corrected amplitude on one monotonic reference curve. Use the stated linear mean-stress rule. Use the smooth coupon’s nominal values directly. For the notched coupon multiply amplitude by the fatigue factor and mean stress by the theoretical elastic factor. Assume tensile means, elastic response and a fitted sensitivity strictly between zero and one. What sensitivity is implied?",
    "givenMath": [
      "S_{\\rm eq}=\\frac{K_f\\sigma_a}{1-\\sigma_{m,\\rm eff}/S},\\qquad K_f=1+q(k-1)"
    ],
    "variables": [
      {
        "name": "A",
        "unit": "Pa",
        "meaning": "Stress amplitude of the smooth coupon, positive"
      },
      {
        "name": "m",
        "unit": "Pa",
        "meaning": "Mean stress of the smooth coupon, positive"
      },
      {
        "name": "a",
        "unit": "Pa",
        "meaning": "Nominal amplitude of the notched coupon, positive"
      },
      {
        "name": "n",
        "unit": "Pa",
        "meaning": "Nominal mean of the notched coupon, positive"
      },
      {
        "name": "k",
        "unit": "1",
        "meaning": "Theoretical elastic concentration factor, greater than one"
      },
      {
        "name": "S",
        "unit": "Pa",
        "meaning": "Ultimate tensile strength, greater than m and kn"
      }
    ],
    "quantity": "Fitted fatigue notch sensitivity",
    "unit": "1",
    "expected": "(A*(S-k*n)-a*(S-m))/(a*(k-1)*(S-m))",
    "derivation": [
      "Apply the mean correction to each record using its own mean. The unknown fatigue factor multiplies only the notched nominal amplitude.",
      "Solve for the factor required to map both records to one corrected point. The tensile mean at the notch consumes part of the available amplitude.",
      "Locate the fitted factor between one and the full elastic concentration. That fractional position is the sensitivity."
    ],
    "stepMath": [
      "\\frac{A}{1-m/S}=\\frac{K_f a}{1-kn/S}",
      "K_f=\\frac{A(S-kn)}{a(S-m)}",
      "q=\\frac{K_f-1}{k-1}=\\frac{A(S-kn)-a(S-m)}{a(k-1)(S-m)}"
    ],
    "check": "If the effective means coincide, only the amplitude ratio is needed to infer the fatigue factor. A result outside the assumed interval calls the matching conditions or correction rule into question.",
    "positive": "AmankS",
    "hint": "Correct both means before comparing amplitudes. How far does the inferred fatigue factor sit between one and the elastic concentration?",
    "errors": [
      {
        "expression": "(A/a-1)/(k-1)",
        "why": "This compares the amplitudes without accounting for the different effective means. It would apply if those effective means matched."
      },
      {
        "expression": "(A*(S-n)-a*(S-m))/(a*(k-1)*(S-m))",
        "why": "The stated convention applies the theoretical concentration factor to the nominal mean of the notched coupon. Its effective mean is kn."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 180000000,
          "m": 55000000,
          "a": 112000000,
          "n": 65000000,
          "k": 1.9,
          "S": 720000000
        },
        "result": 0.4906611767514
      },
      {
        "values": {
          "A": 205000000,
          "m": 110000000,
          "a": 162000000,
          "n": 32000000,
          "k": 1.6,
          "S": 640000000
        },
        "result": 0.67637238916065
      }
    ],
    "edition": "a0269934d370"
  },
  {
    "course": "fracture",
    "week": "06",
    "title": "Separate plastic strain at an intermediate life",
    "prompt": "A stabilized strain–life fit for one coupon condition has positive elastic and plastic terms. As life increases, those terms scale with reversals to powers −1/4 and −1/2 respectively. The total strain amplitudes are u at N cycles and v at 256N cycles. The fit holds across this interval for the same endpoint. At 16N cycles, what fraction of the total strain amplitude comes from the plastic term?",
    "variables": [
      {
        "name": "u",
        "unit": "1",
        "meaning": "Total strain amplitude at the shorter life, positive"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Total strain amplitude at the longer life, greater than u/16 and below u/4"
      }
    ],
    "quantity": "Plastic share of strain amplitude at the intermediate life",
    "unit": "1",
    "expected": "2*(u-4*v)/(u+8*v)",
    "derivation": [
      "Call the original elastic and plastic amplitudes A and B. The ratio of reversal counts equals the ratio of cycle counts, so no absolute cycle count is needed.",
      "Solve for the two contributions, then scale each to the intermediate life. The plastic term decreases more rapidly.",
      "Divide the intermediate plastic term by the intermediate total. A fraction based on the original total would refer to a different cycle count."
    ],
    "stepMath": [
      "u=A+B,\\qquad v=\\frac A4+\\frac B{16}",
      "A=\\frac{16v-u}{3},\\quad B=\\frac{4(u-4v)}3,\\quad \\varepsilon_a(16N)=\\frac A2+\\frac B4",
      "f_p=\\frac{B/4}{A/2+B/4}=\\frac{2(u-4v)}{u+8v}"
    ],
    "check": "As v approaches u/4 the fitted response becomes purely elastic. As v approaches u/16 it becomes purely plastic. Values outside this interval cannot describe two positive terms with the supplied exponents.",
    "positive": "uv",
    "hint": "Use amplitudes at N as the unknowns. When life is multiplied by 16, which contribution halves and which falls to one quarter?",
    "errors": [
      {
        "expression": "4*(u-4*v)/(3*u)",
        "why": "This is the plastic share at the shorter life. The two contributions change at different rates before the intermediate point."
      },
      {
        "expression": "(16*v-u)/(u+8*v)",
        "why": "This selects the elastic numerator at the intermediate life. Its share grows as the longer-life measurement approaches u/4."
      }
    ],
    "samples": [
      {
        "values": {
          "u": 0.013,
          "v": 0.0019
        },
        "result": 0.38297872340426
      },
      {
        "values": {
          "u": 0.0072,
          "v": 0.0014
        },
        "result": 0.17391304347826
      }
    ],
    "edition": "672f168c9469"
  },
  {
    "course": "fracture",
    "week": "07",
    "title": "A change of range partway through a growth record",
    "prompt": "A synthetic coupon fit gives crack growth per cycle proportional to the fourth power of the opening intensity range. For this exercise that range is proportional to applied stress range times the square root of crack depth, with fixed geometry factor. The initial growth rate at depth a is v. Keep the original stress range until depth b, then multiply the range by r until depth c. Treat cycles as continuous. Assume the fit covers both intervals, with an open crack and no load-history effects. Find the modeled cycle count from a to c.",
    "variables": [
      {
        "name": "a",
        "unit": "m",
        "meaning": "Positive initial depth"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Switch depth strictly greater than a"
      },
      {
        "name": "c",
        "unit": "m",
        "meaning": "Final reporting depth strictly greater than b"
      },
      {
        "name": "v",
        "unit": "m",
        "meaning": "Positive growth per cycle at depth a, with cycles counted as dimensionless"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Positive stress-range multiplier"
      }
    ],
    "quantity": "Modeled propagation cycles",
    "unit": "1",
    "expected": "a^2*((1/a-1/b)+(1/b-1/c)/r^4)/v",
    "derivation": [
      "At a current depth z in the first interval the growth rate is v(z/a)². The square root in the intensity range is raised to the fourth power.",
      "After the switch multiply that rate by r⁴. To count cycles integrate the reciprocal growth rate over each depth interval.",
      "The primitive of z⁻² is −1/z. The first interval contributes a²(1/a − 1/b)/v. Divide the analogous second contribution by r⁴ before adding."
    ],
    "check": "When r equals one the switch depth disappears from the total. These cycles describe the stated growth model between reporting depths, with no initiation period.",
    "positive": "abcvr",
    "hint": "Normalize the growth law to the one measured rate. For each interval, what quantity must you integrate with respect to depth to obtain cycles?",
    "errors": [
      {
        "expression": "a^2*((1/a-1/b)+(1/b-1/c)/r^2)/v",
        "why": "Depth and stress range enter the intensity differently. The stress range enters linearly, so it keeps the full fourth power in the growth law."
      },
      {
        "expression": "a^2*((1/a-1/b)+r^4*(1/b-1/c))/v",
        "why": "The growth rate is multiplied by r⁴. The required number of cycles for a fixed depth interval changes inversely with that rate."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.0005,
          "b": 0.001,
          "c": 0.0018,
          "v": 2.8e-9,
          "r": 1.14
        },
        "result": 112780.96338770595
      },
      {
        "values": {
          "a": 0.0012,
          "b": 0.0015,
          "c": 0.0026,
          "v": 1.9e-8,
          "r": 0.82
        },
        "result": 59912.02441547304
      }
    ],
    "edition": "a9550974c33b"
  },
  {
    "course": "fracture",
    "week": "08",
    "title": "Two negative reports from one viewing geometry",
    "prompt": "In a synthetic inspection population some flawed coupons have a geometry that always hides the flaw from both methods. On the other flawed coupons the two calls are conditionally independent. The calls are also independent among sound coupons. Each method reports either positive or negative, and every coupon receives both tests. Given two negative calls on a random coupon, what is the probability it has a flaw?",
    "variables": [
      {
        "name": "p",
        "unit": "1",
        "meaning": "Fraction of coupons with the defined flaw, strictly between zero and one"
      },
      {
        "name": "z",
        "unit": "1",
        "meaning": "Hidden fraction among flawed coupons, strictly between zero and one"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Detection probability of the first method among exposed flaws, strictly between zero and one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Detection probability of the second method among exposed flaws, strictly between zero and one"
      },
      {
        "name": "u",
        "unit": "1",
        "meaning": "First false-call probability among sound coupons, strictly between zero and one"
      },
      {
        "name": "v",
        "unit": "1",
        "meaning": "Second false-call probability among sound coupons, strictly between zero and one"
      }
    ],
    "quantity": "Flaw probability conditional on two negatives",
    "unit": "1",
    "expected": "p*(z+(1-z)*(1-a)*(1-b))/(p*(z+(1-z)*(1-a)*(1-b))+(1-p)*(1-u)*(1-v))",
    "derivation": [
      "Let N₁ and N₂ denote negative calls. Both tests miss every hidden flaw. Among flawed coupons, only in the exposed group may the two conditional miss probabilities be multiplied.",
      "A sound coupon contributes to the negative group only when neither method makes a false call.",
      "Among all double negatives, count the flawed coupons from both geometry classes."
    ],
    "stepMath": [
      "M=P(N_1,N_2\\mid\\mathrm{flaw})=z+(1-z)(1-a)(1-b)",
      "P(N_1,N_2)=pM+(1-p)(1-u)(1-v)",
      "P(\\mathrm{flaw}\\mid N_1,N_2)=\\frac{pM}{pM+(1-p)(1-u)(1-v)}"
    ],
    "check": "Even with perfect detection of exposed flaws the hidden group still contributes pz to the double-negative population. Repeating a shared blind spot cannot remove that term.",
    "positive": "pzabuv",
    "hint": "Split flawed coupons into two geometry groups before multiplying probabilities. Which sound coupons also enter the denominator?",
    "errors": [
      {
        "expression": "z+(1-z)*(1-a)*(1-b)",
        "why": "This is the chance of two negatives given a flaw. The question conditions in the opposite direction and needs the prevalence and the sound group."
      },
      {
        "expression": "p*z/(p*(z+(1-z)*(1-a)*(1-b))+(1-p)*(1-u)*(1-v))",
        "why": "This counts only hidden flaws in the numerator. Both methods can also miss the same exposed flaw."
      }
    ],
    "samples": [
      {
        "values": {
          "p": 0.08,
          "z": 0.12,
          "a": 0.78,
          "b": 0.84,
          "u": 0.03,
          "v": 0.07
        },
        "result": 0.014344341340902
      },
      {
        "values": {
          "p": 0.17,
          "z": 0.055,
          "a": 0.9,
          "b": 0.72,
          "u": 0.02,
          "v": 0.014
        },
        "result": 0.016973733012723
      }
    ],
    "edition": "13c028b00c5d"
  },
  {
    "course": "fracture",
    "week": "09",
    "title": "Accumulate creep as the section thins",
    "prompt": "A synthetic tensile record has constant force and temperature. The effective cross-sectional area decreases uniformly at a constant rate through a modeled surface loss. Over this interval the calibrated steady creep rate follows instantaneous nominal stress squared. Assume no other damage, no primary or tertiary stage and negligible feedback of the small creep strain on area. What additional creep strain accumulates over duration T?",
    "variables": [
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Initial load-bearing area, positive"
      },
      {
        "name": "b",
        "unit": "m^2/s",
        "meaning": "Area lost per second, positive"
      },
      {
        "name": "r",
        "unit": "1/s",
        "meaning": "Initial steady creep strain rate, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration within the fitted regime, positive with bT below A"
      }
    ],
    "quantity": "Accumulated additional creep strain",
    "unit": "1",
    "expected": "r*T*A/(A-b*T)",
    "derivation": [
      "The same force crosses a progressively smaller area. Divide the current nominal stress by its initial value to eliminate that force.",
      "Apply the squared stress ratio to the initial rate and integrate over the entire changing section history.",
      "Simplify the difference of reciprocals. The mean rate exceeds the starting rate but stays below the final rate."
    ],
    "stepMath": [
      "\\frac{\\sigma(t)}{\\sigma(0)}=\\frac{A}{A-bt}",
      "\\Delta\\varepsilon=rA^2\\int_0^T\\frac{dt}{(A-bt)^2}=\\frac{rA^2}{b}\\left(\\frac1{A-bT}-\\frac1A\\right)",
      "\\Delta\\varepsilon=rT\\frac{A}{A-bT}"
    ],
    "check": "When area loss vanishes the result approaches rT. The mathematical pole at complete section loss lies beyond a credible small-strain steady-rate fit.",
    "positive": "AbrT",
    "hint": "Normalize the stress to its value at the initial area. Is the final rate representative of every moment in the record?",
    "errors": [
      {
        "expression": "r*T*(A/(A-b*T))^2",
        "why": "This applies the final rate for the full duration. Earlier in the record the section carried a lower nominal stress."
      },
      {
        "expression": "r*T*(A-b*T)/A",
        "why": "This predicts less creep as the area shrinks. With fixed force, loss of section raises the stress and the fitted creep rate."
      }
    ],
    "samples": [
      {
        "values": {
          "A": 0.00018,
          "b": 2.5e-10,
          "r": 1.1e-9,
          "T": 54000
        },
        "result": 0.000064216216216216
      },
      {
        "values": {
          "A": 0.00012,
          "b": 3e-11,
          "r": 7e-10,
          "T": 350000
        },
        "result": 0.00026849315068493
      }
    ],
    "edition": "608c375b33dc"
  },
  {
    "course": "fracture",
    "week": "10",
    "title": "Expected service accumulated up to the test horizon",
    "prompt": "All specimens enter a synthetic study at time zero. At time u exactly a specimens fail. At time v exactly b others are independently right censored. At time w exactly c more fail. The remaining d are observed without failure through time H, with 0 < u < v < w < H. There are no other events. The restricted mean service time is the integral of the estimated survival probability from zero through H. Using the Kaplan–Meier curve, find that restricted mean.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Positive integer number failing at u"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive integer number censored at v"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Positive integer number failing at w"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Positive integer number observed through H"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Positive first failure time"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Censoring time strictly between u and w"
      },
      {
        "name": "w",
        "unit": "s",
        "meaning": "Second failure time with v < w < H"
      },
      {
        "name": "H",
        "unit": "s",
        "meaning": "Positive study horizon after w"
      }
    ],
    "quantity": "Restricted mean service time",
    "unit": "s",
    "expected": "u+(b+c+d)*(w-u)/(a+b+c+d)+(b+c+d)*d*(H-w)/((a+b+c+d)*(c+d))",
    "derivation": [
      "Survival is one up to u. At u it falls to (b + c + d)/(a + b + c + d). Censoring at v removes those records from the next risk set without creating a survival step.",
      "Immediately before w the risk set is c + d. The second failure group multiplies the existing survival estimate by d/(c + d).",
      "Add the areas of the three rectangles with widths u, w − u and H − w. The precise time v cancels as long as its ordering is unchanged."
    ],
    "check": "The result lies between u and H. Moving censoring from before the second failure group to after it changes the risk set and requires a new calculation.",
    "positive": "abcduvwH",
    "hint": "Draw the survival steps and label the risk set immediately before each failure. At which event does the risk set change without a vertical step?",
    "errors": [
      {
        "expression": "(a*u+b*v+c*w+d*H)/(a+b+c+d)",
        "why": "This treats each censoring time as though it were a failure time. Censoring ends observation without recording a failure."
      },
      {
        "expression": "(a*u+c*w+d*H)/(a+c+d)",
        "why": "This deletes censored specimens from the initial cohort. They were present and at risk at the first failure time."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3,
          "b": 2,
          "c": 4,
          "d": 6,
          "u": 3600,
          "v": 6000,
          "w": 10800,
          "H": 16200
        },
        "result": 11952
      },
      {
        "values": {
          "a": 1,
          "b": 5,
          "c": 2,
          "d": 4,
          "u": 520,
          "v": 1800,
          "w": 3200,
          "H": 5200
        },
        "result": 4198.888888888889
      }
    ],
    "edition": "ffe3e8bba3bd"
  },
  {
    "course": "fracture",
    "week": "11",
    "title": "Compare mission survival after different starting ages",
    "prompt": "Two populations of seals each follow a two-parameter Weibull model with shape two and their own known scales. A surviving seal from B enters a mission of duration v at age y. At what starting age must a surviving seal from A enter a mission of duration u to have the same conditional survival probability? Assume no repair, identical duty within each population and valid fits across both intervals.",
    "givenMath": [
      "a^2v(2y+v)\\ge b^2u^2"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Weibull scale of population A, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Weibull scale of population B, positive"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Additional duration for A, positive"
      },
      {
        "name": "v",
        "unit": "s",
        "meaning": "Additional duration for B, positive"
      },
      {
        "name": "y",
        "unit": "s",
        "meaning": "Age of the B survivor at mission start, nonnegative"
      }
    ],
    "quantity": "Required starting age of the A survivor",
    "unit": "s",
    "expected": "(a^2*v*(2*y+v)/(b^2*u)-u)/2",
    "derivation": [
      "With shape two, survival from new has negative log equal to squared normalized age. Condition on reaching the starting age by subtracting that initial value.",
      "Equal conditional survival requires equal increments of cumulative hazard. The two starting-age squares cancel.",
      "Solve for x. The given inequality ensures a nonnegative starting age, including a new seal at equality."
    ],
    "stepMath": [
      "-\\ln P(T_A>x+u\\mid T_A>x)=\\frac{(x+u)^2-x^2}{a^2}",
      "\\frac{2xu+u^2}{a^2}=\\frac{2yv+v^2}{b^2}",
      "x=\\frac12\\left(\\frac{a^2v(2y+v)}{b^2u}-u\\right)"
    ],
    "check": "With equal scales and equal mission durations the starting ages must match. Equal survival from new to each mission end would answer a different question about the initial populations.",
    "positive": "abuv",
    "hint": "Compare survival ratios within each population. What happens to the starting-age term when the ratio is written in terms of cumulative hazard?",
    "errors": [
      {
        "expression": "a*(y+v)/b-u",
        "why": "This equates survival from new at the two end ages. Each seal has already survived a different amount of exposure at the start."
      },
      {
        "expression": "a^2*v*(2*y+v)/(2*b^2*u)",
        "why": "This loses the contribution that a fresh A seal accumulates over u seconds. The increment includes the square of that duration."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 3600000,
          "b": 4200000,
          "u": 360000,
          "v": 450000,
          "y": 1600000
        },
        "result": 1496020.4081633
      },
      {
        "values": {
          "a": 5400000,
          "b": 4800000,
          "u": 600000,
          "v": 380000,
          "y": 2500000
        },
        "result": 1856203.125
      }
    ],
    "edition": "d201860c5a82"
  },
  {
    "course": "fracture",
    "week": "12",
    "title": "The reliability gained by a cross-connection",
    "prompt": "A classroom data recorder has two parallel routes. Route one requires input A followed by output C. Route two requires input B followed by output D. A proposed cross-connection between the two intermediate nodes, when available, permits either working input to reach either working output. If the connection fails, both original routes remain unaffected. One complete route suffices. Treat the four units and the new connection as mutually independent over one mission, with no repair. Find the increase in mission success probability contributed by the connection.",
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Success probability of input A with 0 < a < 1"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Success probability of input B with 0 < b < 1"
      },
      {
        "name": "c",
        "unit": "1",
        "meaning": "Success probability of output C with 0 < c < 1"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Success probability of output D with 0 < d < 1"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Success probability of the cross-connection with 0 < r < 1"
      }
    ],
    "quantity": "Increase in mission success probability",
    "unit": "1",
    "expected": "r*(a*d*(1-b)*(1-c)+b*c*(1-a)*(1-d))",
    "derivation": [
      "Count only states in which neither original route works but a working input and a working output are on opposite sides.",
      "One such state has A and D working while B and C fail. The other has B and C working while A and D fail. These two cases are disjoint.",
      "Multiply probabilities within each case by independence, add the two cases and multiply by the probability that the connection works."
    ],
    "check": "The connection adds nothing when r tends to zero. If both inputs always work, every working output already has a path and the gain also vanishes.",
    "positive": "abcdr",
    "hint": "List exactly the component states in which the added connection changes the mission outcome.",
    "errors": [
      {
        "expression": "r*(a*d+b*c)",
        "why": "This counts possible cross-paths even when a direct path already succeeds. It also counts an all-working state twice."
      },
      {
        "expression": "r*(1-a*c)*(1-b*d)",
        "why": "This assumes every pair of direct-route failures can be rescued. For instance, no connection helps when both inputs have failed."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.94,
          "b": 0.83,
          "c": 0.91,
          "d": 0.86,
          "r": 0.97
        },
        "result": 0.018151648800000003
      },
      {
        "values": {
          "a": 0.72,
          "b": 0.89,
          "c": 0.81,
          "d": 0.97,
          "r": 0.93
        },
        "result": 0.0192064716
      }
    ],
    "edition": "cdd1c72d3278"
  },
  {
    "course": "fracture",
    "week": "13",
    "title": "Budget a shared outage in a redundant monitor",
    "prompt": "A model monitor loses a mission if neither channel delivers its record. A common outage disables both channels at once. Only on that branch, detection and successful recovery can save the mission. When the common outage is absent, the channels fail independently with equal conditional probability b and either surviving channel suffices. No other events affect the record. What is the largest common-outage probability compatible with a specified mission-loss limit?",
    "givenMath": [
      "b^2<a<1-dp"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "1",
        "meaning": "Mission-loss limit, strictly between zero and one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Failure probability of one channel given no common outage, strictly between zero and one"
      },
      {
        "name": "d",
        "unit": "1",
        "meaning": "Detection probability given a common outage, strictly between zero and one"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Recovery probability given a detected common outage, strictly between zero and one"
      }
    ],
    "quantity": "Maximum common-outage probability per mission",
    "unit": "1",
    "expected": "(a-b^2)/(1-d*p-b^2)",
    "derivation": [
      "On a common outage, detection must be followed by recovery. Without that outage both individual failures are needed for mission loss.",
      "If c is the common-outage probability, the two mutually exclusive branches have weights c and 1 − c.",
      "By assumption the outage branch has greater loss probability. Set the total at its limit and solve for c."
    ],
    "stepMath": [
      "P(\\mathrm{loss}\\mid C)=1-dp,\\qquad P(\\mathrm{loss}\\mid C^c)=b^2",
      "P(\\mathrm{loss})=c(1-dp)+(1-c)b^2",
      "c_{\\max}=\\frac{a-b^2}{1-dp-b^2}"
    ],
    "check": "As the permitted loss falls to the independent double-failure probability, the entire shared-outage allowance disappears. Improving detection helps only if recovery can also succeed.",
    "positive": "abdp",
    "hint": "Split the record by the single shared event first. Which failures need to coincide on the branch without that event?",
    "errors": [
      {
        "expression": "a/(1-d*p-b^2)",
        "why": "This spends the whole mission-loss budget on the increase caused by the common outage. Some loss already occurs through independent failures."
      },
      {
        "expression": "(1-d*p-a)/(1-d*p-b^2)",
        "why": "This is the minimum fraction of missions without a common outage at the limiting mix. The question asks for its complement."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 0.02,
          "b": 0.08,
          "d": 0.72,
          "p": 0.86
        },
        "result": 0.036324786324786
      },
      {
        "values": {
          "a": 0.006,
          "b": 0.03,
          "d": 0.92,
          "p": 0.89
        },
        "result": 0.02828618968386
      }
    ],
    "edition": "73f731fe73fb"
  },
  {
    "course": "fracture",
    "week": "14",
    "title": "Which reconstructed threshold is more sensitive to the crack map?",
    "prompt": "An ideal link has width W, constant thickness and one through-thickness edge crack of depth a. Compare the force reaching a fixed opening-intensity criterion with the force reaching a fixed average stress on the remaining ligament. The opening factor uses gross stress and increases linearly with relative depth as shown. Within that calibration, what is the first-order fractional change in the opening-force threshold divided by the ligament-force threshold when the reported depth changes by d?",
    "givenMath": [
      "Y(a)=Y_0(1+ba/W),\\qquad Y_0>0",
      "K=Y(a)\\frac{F}{Wt}\\sqrt{\\pi a},\\qquad \\sigma_{\\rm lig}=\\frac{F}{(W-a)t}"
    ],
    "variables": [
      {
        "name": "W",
        "unit": "m",
        "meaning": "Original link width, positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Mapped edge depth, strictly between zero and W"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Positive dimensionless slope coefficient in the opening factor"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Signed adjustment to depth, small relative to both a and W − a"
      }
    ],
    "quantity": "First-order change in the threshold ratio divided by its original value",
    "unit": "1",
    "expected": "d*(1/(W-a)-1/(2*a)-b/(W+b*a))",
    "derivation": [
      "The gross area in the intensity relation stays fixed. The remaining ligament shrinks. Collect all depth-independent factors into a positive constant C.",
      "Differentiate the product through its fractional rate of change. A shrinking ligament raises the ratio. Greater crack depth and a rising geometry factor lower it.",
      "Multiply by the signed depth correction and retain only the linear term. This compares two reconstructions of the same section."
    ],
    "stepMath": [
      "R(a)=\\frac{F_K}{F_{\\rm lig}}=\\frac{C}{(1+ba/W)\\sqrt a\\,(W-a)}",
      "\\frac{R'(a)}{R(a)}=\\frac1{W-a}-\\frac1{2a}-\\frac{b}{W+ba}",
      "\\frac{\\Delta R}{R}\\simeq d\\left(\\frac1{W-a}-\\frac1{2a}-\\frac b{W+ba}\\right)"
    ],
    "check": "For a constant opening factor the first-order effect vanishes at a = W/3 even though both force thresholds are changing. Agreement at a single depth cannot identify the actual failure history.",
    "positive": "Wab",
    "hint": "Keep the original width in the stress used for intensity. Which of the two force thresholds contains the remaining ligament width?",
    "errors": [
      {
        "expression": "d*(1/(W-a)-1/(2*a))",
        "why": "A constant geometry factor would remove one contribution. The stated calibration changes with the corrected crack depth."
      },
      {
        "expression": "-d*(1/(2*a)+b/(W+b*a))",
        "why": "This tracks only the opening-force threshold. The force required to reach the fixed ligament stress also falls with crack depth."
      }
    ],
    "samples": [
      {
        "values": {
          "W": 0.032,
          "a": 0.0045,
          "b": 0.7,
          "d": 0.00002
        },
        "result": -0.0018932425248215
      },
      {
        "values": {
          "W": 0.024,
          "a": 0.013,
          "b": 0.5,
          "d": -0.000036
        },
        "result": -0.0012979479536857
      }
    ],
    "edition": "2348e5af7e05"
  }
] satisfies Application[]
