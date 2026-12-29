import type {Application} from '../check'

export default [
  {
    "course": "measure",
    "week": "01",
    "title": "Report thickness at a specified contact force",
    "prompt": "A comparator indicates pad thickness minus reference thickness plus a signed zero error e. Unloaded, the reference has thickness L. Under force P its thickness is L − cP. Both pieces see the same force at each comparison. The pad also compresses linearly, with unknown compliance. At forces F and G the indications are a and b. Report the pad thickness at force H with F < H < G. Use one marked contact location at constant temperature, with no creep or hysteresis.",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Unloaded reference thickness, strictly positive"
      },
      {
        "name": "c",
        "unit": "m/N",
        "meaning": "Reference compliance, strictly positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Signed indication error at equal loaded thicknesses"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Lower test force, strictly positive"
      },
      {
        "name": "G",
        "unit": "N",
        "meaning": "Higher test force, strictly positive"
      },
      {
        "name": "H",
        "unit": "N",
        "meaning": "Reporting force, strictly positive"
      },
      {
        "name": "a",
        "unit": "m",
        "meaning": "Signed indication under F"
      },
      {
        "name": "b",
        "unit": "m",
        "meaning": "Signed indication under G"
      }
    ],
    "quantity": "Loaded pad thickness at H",
    "unit": "m",
    "expected": "L-c*H-e+a+(H-F)*(b-a)/(G-F)",
    "derivation": [
      "Write the indication at an arbitrary force P in terms of the loaded pad thickness t. Because both thicknesses are linear in force, the indication is also linear.",
      "Locate H in the test interval. The same fraction of the change in indication takes the reading from a to the one expected at H.",
      "Remove the signed indication error and add the loaded reference thickness. This reports a thickness for the specified contact condition, even though neither pad compliance nor unloaded pad thickness was supplied."
    ],
    "stepMath": [
      "I(P)=t(P)-(L-cP)+e",
      "I(H)=a+\\frac{H-F}{G-F}(b-a)",
      "t(H)=I(H)-e+L-cH"
    ],
    "check": "As H approaches F, the result must approach L − cF + a − e. Even with a constant indication at both forces, the pad can be compressing just as fast as the reference.",
    "positive": "LcFGH",
    "hint": "Interpolate the quantity the instrument actually displays. What thickness does the reference have at the reporting force?",
    "errors": [
      {
        "expression": "L-e+a+(H-F)*(b-a)/(G-F)",
        "why": "This adds the unloaded reference thickness. The comparator saw the reference under the same contact force as the pad."
      },
      {
        "expression": "L-c*H+e+a+(H-F)*(b-a)/(G-F)",
        "why": "A positive indication error makes the pad appear thicker. Subtract that signed error when recovering the actual difference."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.01,
          "c": 1.5e-7,
          "e": 0.000002,
          "F": 2,
          "G": 10,
          "H": 5,
          "a": 0.000028,
          "b": 0.000004
        },
        "result": 0.010016249999999999
      },
      {
        "values": {
          "L": 0.006,
          "c": 4e-7,
          "e": -0.000005,
          "F": 1,
          "G": 6,
          "H": 4,
          "a": -0.000012,
          "b": -0.00003
        },
        "result": 0.0059806
      }
    ],
    "edition": "138357be5f87"
  },
  {
    "course": "measure",
    "week": "02",
    "title": "How much drift survives a reversed sequence?",
    "prompt": "A linear force sensor has sensitivity S. Record its voltage under a constant test force at times −a and +a, and under zero force at −b and +b on the same clock. Subtract the mean zero reading from the mean test reading and divide by S. Additive voltage drift is quadratic in time with coefficient c on time squared. What signed force bias remains, estimate minus truth? Ignore noise and hysteresis.",
    "variables": [
      {
        "name": "S",
        "unit": "V/N",
        "meaning": "Calibration sensitivity, positive"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Outer reading time from the midpoint, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Inner reading time, positive and less than a"
      },
      {
        "name": "c",
        "unit": "V/s^2",
        "meaning": "Signed quadratic coefficient of the drift"
      }
    ],
    "quantity": "Residual force bias",
    "unit": "N",
    "expected": "c*(a^2-b^2)/S",
    "derivation": [
      "The two members of each pair have opposite times. Averaging each pair removes any linear drift term.",
      "A common constant offset cancels between pair means. Their quadratic contributions remain ca² and cb² because squaring preserves each time magnitude.",
      "Subtract the inner contribution from the outer and divide the remaining voltage by the positive sensitivity."
    ],
    "check": "Pure linear drift leaves no bias. If all time offsets are halved, the bias from the quadratic term falls to one quarter.",
    "positive": "Sab",
    "hint": "Apply the drift law to each signed time before averaging. Which powers of time survive inside a symmetric pair?",
    "errors": [
      {
        "expression": "c*(a-b)^2/S",
        "why": "The drift law acts on the original reading times. Subtract the two squared offsets after applying the law to each pair."
      },
      {
        "expression": "c*(a^2+b^2)/S",
        "why": "Both pairs contain quadratic drift of the same sign. The zero-pair mean is subtracted from the test-pair mean."
      }
    ],
    "samples": [
      {
        "values": {
          "S": 0.02,
          "a": 6,
          "b": 2,
          "c": 0.00004
        },
        "result": 0.064
      },
      {
        "values": {
          "S": 0.008,
          "a": 5,
          "b": 1.5,
          "c": -0.00003
        },
        "result": -0.0853125
      }
    ],
    "edition": "7b96a4ada8fe"
  },
  {
    "course": "measure",
    "week": "03",
    "title": "Locate the load when two channels share a zero",
    "prompt": "Two vertical reaction cells a known distance D apart support a rigid tray of negligible weight and one downward point load. Their corrected left and right readings are A and B. Each retains a small independent additive error, with standard uncertainties a and b respectively. A third independent error adds the same signed shift to both readings and has standard uncertainty c. Ignore all other effects. Find the first-order variance of the inferred load position measured from the left cell.",
    "variables": [
      {
        "name": "D",
        "unit": "m",
        "meaning": "Support spacing, strictly positive"
      },
      {
        "name": "A",
        "unit": "N",
        "meaning": "Left reaction, strictly positive"
      },
      {
        "name": "B",
        "unit": "N",
        "meaning": "Right reaction, strictly positive"
      },
      {
        "name": "a",
        "unit": "N",
        "meaning": "Standard uncertainty unique to the left cell, strictly positive"
      },
      {
        "name": "b",
        "unit": "N",
        "meaning": "Standard uncertainty unique to the right cell, strictly positive"
      },
      {
        "name": "c",
        "unit": "N",
        "meaning": "Standard uncertainty of the common shift, strictly positive"
      }
    ],
    "quantity": "Variance of the position estimate",
    "unit": "m^2",
    "expected": "D^2*(B^2*a^2+A^2*b^2+(A-B)^2*c^2)/(A+B)^4",
    "derivation": [
      "Force balance makes A + B the inferred load. The right reaction alone provides the balancing moment about the left cell.",
      "Differentiate the ratio. A change in one reading alters the inferred total load even when the other reading stays fixed.",
      "Let u and v represent the two channel-specific errors and z the shared one. Substitute dA = u + z and dB = v + z. Square each independent source coefficient once and weight it by its variance."
    ],
    "stepMath": [
      "x=\\frac{DB}{A+B}",
      "dx=\\frac{D}{(A+B)^2}(-B\\,dA+A\\,dB)",
      "dx=\\frac{D}{(A+B)^2}[-Bu+Av+(A-B)z]"
    ],
    "check": "At equal reactions a common zero shift leaves the inferred position exactly at midspan. Away from midspan it changes the ratio, even though the difference of the two readings stays fixed.",
    "positive": "DABabc",
    "hint": "Write the position as a ratio using moments about the left cell. Apply a common zero shift to both the numerator and the denominator before propagating uncertainty.",
    "errors": [
      {
        "expression": "D^2*(B^2*(a^2+c^2)+A^2*(b^2+c^2))/(A+B)^4",
        "why": "This treats one common zero error as two independent errors. Combine its signed effects on the two readings before squaring."
      },
      {
        "expression": "D^2*(B^2*a^2+A^2*b^2)/(A+B)^4",
        "why": "The common shift cancels in a difference. The position uses a ratio, and the total inferred load changes by twice the shift."
      }
    ],
    "samples": [
      {
        "values": {
          "D": 0.72,
          "A": 150,
          "B": 50,
          "a": 0.4,
          "b": 0.3,
          "c": 0.6
        },
        "result": 0.000001952099999999943
      },
      {
        "values": {
          "D": 1.2,
          "A": 85,
          "B": 240,
          "a": 0.15,
          "b": 0.35,
          "c": 0.2
        },
        "result": 4.0554949756544055e-7
      }
    ],
    "edition": "2f2c51293d69"
  },
  {
    "course": "measure",
    "week": "04",
    "title": "Bias in a pressure average after a ramp",
    "prompt": "A pressure input rises linearly from zero to P over T seconds and then stays at P for H seconds. A unity-gain first-order channel starts at equilibrium and has time constant u. It has no delay or offset. The logger averages its indication continuously over the entire hold, excluding the ramp. Find the signed error of that average relative to P, using the decay factors a and b defined below.",
    "variables": [
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Final gauge pressure, strictly positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Ramp duration, strictly positive"
      },
      {
        "name": "H",
        "unit": "s",
        "meaning": "Hold duration, strictly positive"
      },
      {
        "name": "u",
        "unit": "s",
        "meaning": "Channel time constant, strictly positive"
      },
      {
        "name": "a",
        "unit": "1",
        "meaning": "Ramp decay factor, strictly positive and below one"
      },
      {
        "name": "b",
        "unit": "1",
        "meaning": "Hold decay factor, strictly positive and below one"
      }
    ],
    "quantity": "Mean indicated pressure during the hold minus P",
    "unit": "Pa",
    "expected": "-P*u^2*(1-a)*(1-b)/(T*H)",
    "givenMath": [
      "a=e^{-T/u},\\qquad b=e^{-H/u}"
    ],
    "derivation": [
      "Let x be true pressure and y the indication. During the ramp the error e = y − x sees a constant forcing because the true pressure has constant slope.",
      "Solve the forced first-order equation up to T. The error is continuous at the change of slope. It then decays freely as a function of time s into the hold.",
      "The logger reports a time average, so integrate over the whole hold and divide by its duration. Early samples retain more of the lag than later ones."
    ],
    "stepMath": [
      "u\\dot y+y=x,\\qquad u\\dot e+e=-uP/T,\\qquad e(0)=0",
      "e(T)=-\\frac{uP}{T}(1-a),\\qquad e(T+s)=e(T)e^{-s/u}",
      "\\bar y-P=\\frac{e(T)}H\\int_0^H e^{-s/u}\\,ds=e(T)\\frac{u}{H}(1-b)"
    ],
    "check": "For a very short hold, u(1 − b)/H approaches one and the mean error tends to the error at ramp end. A very long hold drives the mean error toward zero from below.",
    "positive": "PTHuab",
    "hint": "Track the pressure error through the ramp. During the hold this inherited error decays. Which area does the logger include?",
    "errors": [
      {
        "expression": "-P*u*(1-a)*b/T",
        "why": "This gives the final sample error. The average also includes the larger pressure deficits earlier in the hold."
      },
      {
        "expression": "-P*u*(1-b)/H",
        "why": "This assumes a sudden step at the start of the hold. Some of the pressure rise has already reached the indication during the ramp."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 80000,
          "T": 0.15,
          "H": 0.3,
          "u": 0.1,
          "a": 0.22313016014842982,
          "b": 0.049787068367863944
        },
        "result": -13123.409209278965
      },
      {
        "values": {
          "P": 220000,
          "T": 0.8,
          "H": 0.1,
          "u": 0.2,
          "a": 0.01831563888873418,
          "b": 0.6065306597126334
        },
        "result": -42488.89677305598
      }
    ],
    "edition": "207d9fef3e7b"
  },
  {
    "course": "measure",
    "week": "05",
    "title": "Recover a sensor’s source resistance",
    "prompt": "Model a steady sensor as an ideal DC source in series with a resistance. Both the source voltage and resistance are positive and unknown. Two meters are used one at a time. The meter of input resistance a reads u. The meter of larger input resistance b reads v. Assume no instrument errors or change in the sensor. Find the source resistance without measuring its open-circuit voltage.",
    "variables": [
      {
        "name": "a",
        "unit": "ohm",
        "meaning": "First meter resistance, positive"
      },
      {
        "name": "b",
        "unit": "ohm",
        "meaning": "Second meter resistance, greater than a"
      },
      {
        "name": "u",
        "unit": "V",
        "meaning": "First positive voltage reading"
      },
      {
        "name": "v",
        "unit": "V",
        "meaning": "Second reading, greater than u with v/b less than u/a"
      }
    ],
    "quantity": "Sensor source resistance",
    "unit": "ohm",
    "expected": "a*b*(v-u)/(b*u-a*v)",
    "derivation": [
      "Let R be the source resistance. Currents in the two tests are u/a and v/b. Reconstruct the same open-circuit voltage as u + Ru/a and as v + Rv/b.",
      "Subtract the lower reading from the higher. Its increase equals R times the decrease in current.",
      "Divide v − u by u/a − v/b and clear the meter resistances. The stated current ordering makes the denominator strictly positive."
    ],
    "check": "When the two readings approach each other at distinct, fixed resistances and a common positive voltage, the inferred source resistance approaches zero.",
    "positive": "abuv",
    "hint": "Each meter gives both a terminal voltage and the current leaving the source. What voltage would the same source have at zero current?",
    "errors": [
      {
        "expression": "a*(v-u)/u",
        "why": "This assumes that the second meter reads the open-circuit voltage. Its finite input also draws current, so v still falls below that voltage."
      },
      {
        "expression": "a*b*(v-u)/(b*u+a*v)",
        "why": "The drop across the source resistance decreases when the second meter replaces the first. Use the difference of the test currents to explain the change in terminal voltage."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 1000,
          "b": 4000,
          "u": 1,
          "v": 2
        },
        "result": 2000
      },
      {
        "values": {
          "a": 20000,
          "b": 80000,
          "u": 2.8,
          "v": 3.5
        },
        "result": 7272.727272727274
      }
    ],
    "edition": "f352a776c473"
  },
  {
    "course": "measure",
    "week": "06",
    "title": "Separate a folded tone by shifting its phase",
    "prompt": "A bench recorder samples at rate fₛ with a fixed time origin. A wanted real tone at f, with 0 < f < fₛ/2, is mixed with a clock-locked interferer at fₛ − f. The first record fits X cos θ + Y sin θ. In the second, advance only the interferer by a quarter cycle. The fit becomes U cos θ + V sin θ. Both fits are exact and unique. With the analog interferer defined below, recover its original signed sine coefficient d.",
    "variables": [
      {
        "name": "X",
        "unit": "V",
        "meaning": "First fitted cosine coefficient"
      },
      {
        "name": "Y",
        "unit": "V",
        "meaning": "First fitted sine coefficient"
      },
      {
        "name": "U",
        "unit": "V",
        "meaning": "Second fitted cosine coefficient"
      },
      {
        "name": "V",
        "unit": "V",
        "meaning": "Second fitted sine coefficient"
      }
    ],
    "quantity": "Original analog interference sine coefficient",
    "unit": "V",
    "expected": "(U-X+V-Y)/2",
    "givenMath": [
      "\\theta=2\\pi fn/f_s,\\qquad t=n/f_s,\\qquad \\phi=2\\pi(f_s-f)t",
      "v_1=c\\cos\\phi+d\\sin\\phi,\\qquad v_2=c\\cos(\\phi+\\pi/2)+d\\sin(\\phi+\\pi/2)"
    ],
    "derivation": [
      "Write the wanted sample as a cos θ + b sin θ. At sampling instants the high-frequency cosine repeats the low cosine and the high-frequency sine reverses sign.",
      "Advancing the interference phase adds π/2 before sampling. Its new cosine samples equal sin θ and its new sine samples equal cos θ.",
      "Subtract the first pair of fitted coefficients from the second. Adding those differences cancels the remaining interferer cosine term as well as the unchanged wanted tone."
    ],
    "stepMath": [
      "\\phi=2\\pi n-\\theta,\\qquad X=a+c,\\qquad Y=b-d",
      "U=a+d,\\qquad V=b+c",
      "U-X=d-c,\\qquad V-Y=c+d"
    ],
    "check": "A pure high-frequency sine of coefficient d contributes −d to the first sine fit and +d to the second cosine fit. Both differences then equal d, and their average returns its original sign.",
    "positive": "",
    "hint": "At the sample times the interference phase is an integer turn count minus θ. Which of its sine and cosine terms changes sign? Then apply the quarter-cycle advance.",
    "errors": [
      {
        "expression": "(V-Y-U+X)/2",
        "why": "This isolates the original cosine coefficient c. Trace the two contributions of d after the high-frequency sine folds."
      },
      {
        "expression": "U-X+V-Y",
        "why": "Both differences contain the same d. Adding them removes c and doubles the requested coefficient."
      }
    ],
    "samples": [
      {
        "values": {
          "X": 0.52,
          "Y": -0.17,
          "U": 0.38,
          "V": 0.13
        },
        "result": 0.0799999999999993
      },
      {
        "values": {
          "X": -0.2,
          "Y": 0.51,
          "U": 0.08,
          "V": 0.31
        },
        "result": 0.04000000000000102
      }
    ],
    "edition": "c45c6c0a17fd"
  },
  {
    "course": "measure",
    "week": "07",
    "title": "Two adjacent lines under a periodic Hann window",
    "prompt": "An even record of N voltage samples, N at least 12, contains only the two cosine terms below. The coefficients A and B are signed. Multiply by the periodic Hann window and take an unscaled forward DFT. Its real entries in bins 3 and 4 are X and Y. Recover the original signed coefficient A, allowing for the neighboring line in each windowed bin.",
    "variables": [
      {
        "name": "N",
        "unit": "1",
        "meaning": "Even sample count, strictly positive and at least twelve"
      },
      {
        "name": "X",
        "unit": "V",
        "meaning": "Signed real DFT entry at bin three"
      },
      {
        "name": "Y",
        "unit": "V",
        "meaning": "Signed real DFT entry at bin four"
      }
    ],
    "quantity": "Signed coefficient of the three-cycle cosine",
    "unit": "V",
    "expected": "8*(2*X+Y)/(3*N)",
    "givenMath": [
      "\\theta=2\\pi n/N,\\quad x_n=A\\cos(3\\theta)+B\\cos(4\\theta),\\quad n=0,\\ldots,N-1",
      "w_n=\\tfrac12-\\tfrac12\\cos\\theta"
    ],
    "derivation": [
      "The constant half of the window keeps half of each cosine. The other term sends one negative quarter of its coefficient to each neighboring frequency.",
      "A unit cosine in these interior bins contributes N/2 to its positive-frequency DFT entry. The record length keeps opposite images separate. Combine the two contributions in each bin.",
      "Twice the first entry plus the second removes the neighboring coefficient. Apply the remaining scale to recover A with its sign."
    ],
    "stepMath": [
      "w_n\\cos(j\\theta)=\\tfrac12\\cos(j\\theta)-\\tfrac14\\cos((j-1)\\theta)-\\tfrac14\\cos((j+1)\\theta)",
      "X=\\frac{N}{8}(2A-B),\\qquad Y=\\frac{N}{8}(2B-A)",
      "2X+Y=\\frac{3N}{8}A"
    ],
    "check": "If A vanishes, the remaining line still gives X = −NB/8. Combining that value with Y = NB/4 must return zero. A single-bin amplitude correction would invent a line at bin three.",
    "positive": "N",
    "hint": "Expand each tone times the window with the product-to-sum identity. Which part of the four-cycle tone lands in bin three?",
    "errors": [
      {
        "expression": "4*X/N",
        "why": "This is the coherent-gain correction for an isolated line. The adjacent cosine also contributes a signed term to X."
      },
      {
        "expression": "(4*X+2*Y)/N",
        "why": "Using the isolated-line estimate of B to correct X overlooks the contribution of A to Y. Solve the two bin equations together."
      }
    ],
    "samples": [
      {
        "values": {
          "N": 128,
          "X": 36,
          "Y": 12
        },
        "result": 1.75
      },
      {
        "values": {
          "N": 96,
          "X": -12,
          "Y": 30
        },
        "result": 0.16666666666666652
      }
    ],
    "edition": "45e20895ed06"
  },
  {
    "course": "measure",
    "week": "08",
    "title": "Bending moment from two loaded bridge arms",
    "prompt": "Two matched longitudinal gauges occupy opposite beam faces at distance c from the neutral axis. Both see uniform axial strain z plus opposite elastic bending strains. Positive moment gives a tensile bending contribution on the face wired as the upper left bridge arm. The other gauge is the lower left arm. Each follows R(1 + gε) at total strain ε. Both right arms are fixed at R. With excitation V from top rail to ground and unloaded readout y equal to right midpoint minus left, find the signed moment. Assume linear flexure, positive arm resistances and no temperature effects.",
    "variables": [
      {
        "name": "c",
        "unit": "m",
        "meaning": "Distance from the neutral axis to each gauge, strictly positive"
      },
      {
        "name": "E",
        "unit": "Pa",
        "meaning": "Elastic modulus, strictly positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Gauge factor, strictly positive"
      },
      {
        "name": "I",
        "unit": "m^4",
        "meaning": "Second moment of area about the bending axis, strictly positive"
      },
      {
        "name": "V",
        "unit": "V",
        "meaning": "Excitation voltage, strictly positive"
      },
      {
        "name": "z",
        "unit": "1",
        "meaning": "Known signed uniform axial strain"
      },
      {
        "name": "y",
        "unit": "V",
        "meaning": "Signed right-minus-left reading"
      }
    ],
    "quantity": "Signed moment from the two active gauges",
    "unit": "N*m",
    "expected": "2*E*I*(1+g*z)*y/(g*V*c)",
    "derivation": [
      "Call the upper face bending strain e. Its contribution reverses across the neutral axis, while the uniform strain enters both gauges with the same sign.",
      "The left midpoint uses the lower gauge in the divider numerator. The bending changes in the two arms cancel in the denominator.",
      "Take the specified right-minus-left difference. The common strain produces no output by itself, yet it still changes the sensitivity to moment. Solve for e and then M."
    ],
    "stepMath": [
      "e=\\frac{Mc}{EI},\\qquad \\epsilon_u=z+e,\\qquad \\epsilon_l=z-e",
      "v_l=V\\frac{1+g(z-e)}{2(1+gz)},\\qquad v_r=V/2",
      "y=\\frac{Vge}{2(1+gz)},\\qquad M=\\frac{EI}{c}e"
    ],
    "check": "At zero bending the two dividers balance for any admissible axial strain. Positive moment raises the upper resistance and lowers the left midpoint, which makes the measured difference positive.",
    "positive": "cEgIV",
    "hint": "Write the two gauge resistances before taking the midpoint ratio. Which strain cancels from their sum, and which one remains in the denominator?",
    "errors": [
      {
        "expression": "2*E*I*y/(g*V*c)",
        "why": "This uses the sensitivity at zero uniform strain. The loaded gauges change the total resistance of the left divider even when their midpoint still balances."
      },
      {
        "expression": "-2*E*I*(1+g*z)*y/(g*V*c)",
        "why": "Check the specified subtraction. Upper-arm tension lowers the left midpoint, so positive moment produces a positive right-minus-left output."
      }
    ],
    "samples": [
      {
        "values": {
          "c": 0.01,
          "E": 70000000000,
          "g": 2.04,
          "I": 1.2e-7,
          "V": 5,
          "z": 0.0006,
          "y": 0.00135
        },
        "result": 222.62510117658138
      },
      {
        "values": {
          "c": 0.016,
          "E": 205000000000,
          "g": 2.09,
          "I": 3.8e-7,
          "V": 3.3,
          "z": -0.0004,
          "y": -0.00092
        },
        "result": -1297.8121928373548
      }
    ],
    "edition": "cdd61cc9148a"
  },
  {
    "course": "measure",
    "week": "09",
    "title": "Separate airflow error from a surface change",
    "prompt": "A passive temperature probe is coupled to a fixed warm surface by conductance G and to cooler air by conductance H. Only the air-side conductance changes when a fan starts. The probe’s steady temperature above the same air temperature falls from u to v. Assume just these two linear paths and no internal heating. By how much did air-side conductance increase?",
    "variables": [
      {
        "name": "G",
        "unit": "W/K",
        "meaning": "Surface contact conductance, positive"
      },
      {
        "name": "H",
        "unit": "W/K",
        "meaning": "Initial air conductance, positive"
      },
      {
        "name": "u",
        "unit": "K",
        "meaning": "Initial excess above air, positive"
      },
      {
        "name": "v",
        "unit": "K",
        "meaning": "Final excess above air, strictly between zero and u"
      }
    ],
    "quantity": "Increase in air conductance",
    "unit": "W/K",
    "expected": "(G+H)*(u-v)/v",
    "derivation": [
      "Call the fixed surface temperature above air D. Initially heat balance gives G(D − u) = Hu, so GD = (G + H)u.",
      "At the new equilibrium with conductance increase x, the same GD equals (G + H + x)v.",
      "Subtract (G + H)v from the first expression and divide by the positive final excess v. No absolute surface temperature is needed."
    ],
    "check": "If airflow leaves the reading unchanged, the inferred increase vanishes. Halving the excess requires doubling the total conductance away from the sensing element.",
    "positive": "GHuv",
    "hint": "Keep the surface temperature as one unknown common to both steady balances. Can the two equations remove it?",
    "errors": [
      {
        "expression": "H*(u-v)/v",
        "why": "This would fit a fixed heat input to the probe. A colder probe receives more heat through the same surface contact, so that path also enters the balance."
      },
      {
        "expression": "(G+H)*(u-v)/u",
        "why": "The added path carries heat at the new probe-to-air difference. Dividing by the original, larger excess understates the required increase."
      }
    ],
    "samples": [
      {
        "values": {
          "G": 0.12,
          "H": 0.03,
          "u": 32,
          "v": 20
        },
        "result": 0.09
      },
      {
        "values": {
          "G": 0.27,
          "H": 0.04,
          "u": 17,
          "v": 13
        },
        "result": 0.09538461538461539
      }
    ],
    "edition": "61fab206a1c6"
  },
  {
    "course": "measure",
    "week": "10",
    "title": "Separate irreversible loss from elevation and acceleration",
    "prompt": "A liquid of density r flows steadily upward through a contraction from area A to smaller area B. The downstream static tap lies h above the upstream tap. Ideal diaphragms transmit the tap pressures to stationary fill liquid of density f in both lines, which end at equal-elevation sensor ports. The indicated difference P is upstream port minus downstream port. Collection gives volume rate Q. With unit kinetic energy coefficients, no leakage and no shaft work, find the rate of irreversible mechanical energy loss between taps. Assume the data describe forward passive flow.",
    "variables": [
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Density of the flowing liquid, strictly positive"
      },
      {
        "name": "f",
        "unit": "kg/m^3",
        "meaning": "Density in both tap lines, strictly positive"
      },
      {
        "name": "A",
        "unit": "m^2",
        "meaning": "Upstream area, strictly positive"
      },
      {
        "name": "B",
        "unit": "m^2",
        "meaning": "Downstream area, strictly positive"
      },
      {
        "name": "h",
        "unit": "m",
        "meaning": "Rise between taps, strictly positive"
      },
      {
        "name": "g",
        "unit": "m/s^2",
        "meaning": "Gravitational acceleration magnitude, strictly positive"
      },
      {
        "name": "P",
        "unit": "Pa",
        "meaning": "Signed difference measured at the sensor ports"
      },
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "Steady volume flow rate, strictly positive"
      }
    ],
    "quantity": "Mechanical power dissipated between the taps",
    "unit": "W",
    "expected": "Q*(P+(f-r)*g*h-r*Q^2*(1/B^2-1/A^2)/2)",
    "derivation": [
      "The higher tap has the larger downward fill head to a common sensor level. Its port pressure therefore includes an extra fgh relative to the other port. Restore that difference to recover the tap drop.",
      "Of this tap drop, the flowing liquid uses rgh to climb and a further amount to accelerate. Both contributions are mechanical energy per unit volume.",
      "Only the remaining pressure equivalent represents irreversible loss. Multiply by the volume passing per second to get power."
    ],
    "stepMath": [
      "P=p_1-p_2-fgh",
      "v_1=Q/A,\\qquad v_2=Q/B,\\qquad \\Delta e_v=rgh+\\tfrac12 r(v_2^2-v_1^2)",
      "\\dot E_{\\rm loss}=Q(p_1-p_2-\\Delta e_v)"
    ],
    "check": "If both liquids have the same density, the elevation terms cancel at equal sensor-port heights. Even then, a lossless contraction gives a positive port difference because the downstream speed is higher.",
    "positive": "rfABhgQ",
    "hint": "Reconstruct the two static tap pressures before writing the energy balance. Which density belongs to each elevation correction?",
    "errors": [
      {
        "expression": "Q*(P-r*Q^2*(1/B^2-1/A^2)/2)",
        "why": "This assumes that the fill-column correction exactly cancels the rise in the flowing liquid. That requires equal densities."
      },
      {
        "expression": "Q*(P+(f-r)*g*h)",
        "why": "Some of the corrected pressure drop becomes kinetic energy. Use both areas to separate that reversible increase from dissipation."
      }
    ],
    "samples": [
      {
        "values": {
          "r": 1000,
          "f": 900,
          "A": 0.004,
          "B": 0.002,
          "h": 0.5,
          "g": 9.81,
          "P": 3000,
          "Q": 0.004
        },
        "result": 4.0379999999999825
      },
      {
        "values": {
          "r": 840,
          "f": 1000,
          "A": 0.003,
          "B": 0.0015,
          "h": 1.5,
          "g": 9.807,
          "P": -300,
          "Q": 0.0024
        },
        "result": 2.993471999999997
      }
    ],
    "edition": "66968b3ec346"
  },
  {
    "course": "measure",
    "week": "11",
    "title": "Speed at an encoder edge between unequal gates",
    "prompt": "A carriage moves forward with constant acceleration across two successive time gates. Each gate starts and ends exactly at a recorded encoder edge. The first spans M complete count intervals in T seconds and the next spans N in H seconds. Each interval corresponds to travel d. Assume consistent data, exact edge times, no missed counts and no slip. Find the instantaneous speed at the shared edge.",
    "variables": [
      {
        "name": "M",
        "unit": "1",
        "meaning": "Integer count intervals in the first gate, strictly positive"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Integer count intervals in the second gate, strictly positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "First gate duration, strictly positive"
      },
      {
        "name": "H",
        "unit": "s",
        "meaning": "Second gate duration, strictly positive"
      },
      {
        "name": "d",
        "unit": "m",
        "meaning": "Travel per decoded count interval, strictly positive"
      }
    ],
    "quantity": "Speed at the gate boundary",
    "unit": "m/s",
    "expected": "d*(H*M/T+T*N/H)/(T+H)",
    "derivation": [
      "The counts give travel exactly because both endpoints are edges. Divide by the duration of the corresponding gate to get each mean speed.",
      "Constant acceleration makes each mean the instantaneous speed at the gate midpoint. With the shared edge at time zero, the midpoints are at −T/2 and H/2.",
      "Multiply the earlier equation by H and the later one by T. Adding eliminates acceleration and gives the speed at the common edge."
    ],
    "stepMath": [
      "v_1=\\frac{Md}{T},\\qquad v_2=\\frac{Nd}{H}",
      "v_1=v_0-aT/2,\\qquad v_2=v_0+aH/2",
      "(T+H)v_0=Hv_1+Tv_2"
    ],
    "check": "Equal gate durations give the arithmetic mean of the two speeds. As one gate shrinks compared with the other, its midpoint approaches the shared edge and its speed estimate gets more weight.",
    "positive": "MNTHd",
    "hint": "For a linear speed trace, when does its average over each gate occur? Place both averages on a time axis centered at the shared edge.",
    "errors": [
      {
        "expression": "d*(M+N)/(T+H)",
        "why": "This is the average over the full record. Its midpoint shifts away from the common edge when the durations differ."
      },
      {
        "expression": "d*(M/T+N/H)/2",
        "why": "An equal average puts the answer midway between the gate midpoints. The desired edge generally lies closer to one of them."
      }
    ],
    "samples": [
      {
        "values": {
          "M": 80,
          "N": 165,
          "T": 0.04,
          "H": 0.06,
          "d": 0.00001
        },
        "result": 0.023000000000000003
      },
      {
        "values": {
          "M": 275,
          "N": 120,
          "T": 0.11,
          "H": 0.06,
          "d": 0.000003
        },
        "result": 0.006529411764705884
      }
    ],
    "edition": "accf41b788ad"
  },
  {
    "course": "measure",
    "week": "12",
    "title": "How much does a shared inspection team cancel?",
    "prompt": "Two fixed parts are compared by subtracting their mean measured lengths. Each part is measured by n distinct operators, with m operators common to both teams. Each operator makes r independent setups on each assigned part. An additive random operator offset persists across all that person’s readings. A separate random offset persists for each operator–part combination. A fresh error occurs at each setup. All distinct effects are independent and centered. Find the measurement variance of the difference between the two part means.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Integer operators per team, strictly positive"
      },
      {
        "name": "m",
        "unit": "1",
        "meaning": "Integer number shared by the teams, from zero through n"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Integer setups per operator and part, strictly positive"
      },
      {
        "name": "s",
        "unit": "m",
        "meaning": "Operator standard deviation, strictly positive"
      },
      {
        "name": "o",
        "unit": "m",
        "meaning": "Operator–part interaction standard deviation, strictly positive"
      },
      {
        "name": "e",
        "unit": "m",
        "meaning": "Within-cell setup standard deviation, strictly positive"
      }
    ],
    "quantity": "Variance of the measured length difference",
    "unit": "m^2",
    "expected": "2*((n-m)*s^2/n^2+o^2/n+e^2/(n*r))",
    "derivation": [
      "Each team mean weights each operator by 1/n. The m shared operator offsets cancel exactly. The other 2(n − m) offsets enter once each with weight of magnitude 1/n.",
      "An operator can interact differently with the two parts. All 2n operator–part offsets are therefore distinct, each with weight of magnitude 1/n, however many readings are repeated.",
      "Each fresh setup error has weight of magnitude 1/(nr). Add the three variance contributions because their underlying effects are independent."
    ],
    "stepMath": [
      "V_{\\rm op}=2(n-m)s^2/n^2",
      "V_{\\rm int}=2n(o/n)^2",
      "V_{\\rm rep}=2nr\\left(\\frac{e}{nr}\\right)^2,\\qquad V=V_{\\rm op}+V_{\\rm int}+V_{\\rm rep}"
    ],
    "check": "With identical teams the operator component vanishes. Even unlimited repeats would leave 2o²/n from the interactions. Assigning more operators and repeating one operator’s setup address different effects.",
    "positive": "nrsoe",
    "hint": "Think of one operator who appears on both parts. Which offset enters the two means with the same value? Count the independent contributions that survive subtraction.",
    "errors": [
      {
        "expression": "2*(s^2+o^2+e^2/r)/n",
        "why": "This treats the team means as independent. The common operators contribute the same offsets to both means and those terms cancel in the difference."
      },
      {
        "expression": "2*((n-m)*(s^2+o^2)/n^2+e^2/(n*r))",
        "why": "An operator shared by both teams still has two distinct part interactions. Only the persistent operator offset cancels."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 5,
          "m": 2,
          "r": 3,
          "s": 0.000007,
          "o": 0.000005,
          "e": 0.000004
        },
        "result": 2.389333333333333e-11
      },
      {
        "values": {
          "n": 4,
          "m": 4,
          "r": 2,
          "s": 0.000009,
          "o": 0.000003,
          "e": 0.000008
        },
        "result": 2.05e-11
      }
    ],
    "edition": "4b8847b36a39"
  },
  {
    "course": "measure",
    "week": "13",
    "title": "Remove a duplicate without losing the paired variance",
    "prompt": "A paired press study produced n independent blocks, each with one peak force difference A minus B. An export repeated one entire difference d exactly once under the same block ID. Over all n + 1 rows, the reported mean was m and the sample variance v used denominator n. These unrounded summaries are consistent with the duplicate. After retaining one copy of that block, find the usual estimated variance of the equally weighted mean of the n independent differences. Assume the genuine differences have common mean and variance.",
    "variables": [
      {
        "name": "n",
        "unit": "1",
        "meaning": "Integer number of genuine blocks, strictly positive and at least three"
      },
      {
        "name": "m",
        "unit": "N",
        "meaning": "Signed mean before removal"
      },
      {
        "name": "v",
        "unit": "N^2",
        "meaning": "Sample variance before removal, strictly positive"
      },
      {
        "name": "d",
        "unit": "N",
        "meaning": "Signed difference in the duplicated row"
      }
    ],
    "quantity": "Estimated variance of the restored mean difference",
    "unit": "N^2",
    "expected": "(n*v-(n+1)*(d-m)^2/n)/(n*(n-1))",
    "derivation": [
      "The original export has n + 1 observations. Convert its mean and sample variance to a total sum and a raw sum of squares.",
      "Remove exactly one copy of d. Recenter the remaining squares about the restored mean by subtracting n times the square of that mean.",
      "The restored sample variance uses n − 1 degrees of freedom. Divide once more by n for the variance estimate of the block mean."
    ],
    "stepMath": [
      "S=(n+1)m,\\qquad Q=nv+(n+1)m^2",
      "\\bar d_*=(S-d)/n,\\qquad SS_*=Q-d^2-n\\bar d_*^2",
      "\\widehat{\\operatorname{Var}}(\\bar d_*)=\\frac{SS_*}{n(n-1)}"
    ],
    "check": "If d equals the exported mean, removing its duplicate changes no centered sum of squares. The degrees of freedom still drop from n to n − 1. Deleting both copies would discard a genuine experimental unit.",
    "positive": "nv",
    "hint": "First recover the sum and the sum of squares over the genuine blocks. The mean changes when a duplicate is deleted, so the remaining deviations must also be recentered.",
    "errors": [
      {
        "expression": "(n*v-(d-m)^2)/(n*(n-1))",
        "why": "Removing one squared deviation leaves the remaining terms centered on the old mean. The restored mean shifts when d and m differ."
      },
      {
        "expression": "(n*v-(n+1)*(d-m)^2/n)/(n-1)",
        "why": "This is the restored variance of individual block differences. The question asks for the variance estimate of their independent mean."
      }
    ],
    "samples": [
      {
        "values": {
          "n": 6,
          "m": 1.2,
          "v": 0.6,
          "d": 1.8
        },
        "result": 0.106
      },
      {
        "values": {
          "n": 12,
          "m": -0.8,
          "v": 0.14,
          "d": -1.5
        },
        "result": 0.008705808080808087
      }
    ],
    "edition": "38be3d815570"
  },
  {
    "course": "measure",
    "week": "14",
    "title": "One flow bias in two parts of a pump calculation",
    "prompt": "A steady pump test uses equal-elevation taps, uniform inlet and outlet velocity profiles and a positive static pressure rise p. True volume flow is Q. The analyst mistakenly uses gQ for throughput and to infer the two section speeds. Density r and shaft power W are correct. Find the signed bias in hydraulic efficiency, reported minus true. Express efficiency as a ratio.",
    "variables": [
      {
        "name": "Q",
        "unit": "m^3/s",
        "meaning": "True volume flow, positive"
      },
      {
        "name": "g",
        "unit": "1",
        "meaning": "Flow scale multiplier, positive"
      },
      {
        "name": "a",
        "unit": "m^2",
        "meaning": "Inlet area, positive"
      },
      {
        "name": "b",
        "unit": "m^2",
        "meaning": "Outlet area, positive and less than a"
      },
      {
        "name": "r",
        "unit": "kg/m^3",
        "meaning": "Fluid density, positive"
      },
      {
        "name": "p",
        "unit": "Pa",
        "meaning": "Static outlet pressure minus inlet pressure, positive"
      },
      {
        "name": "W",
        "unit": "W",
        "meaning": "Shaft power entering the pump, positive"
      }
    ],
    "quantity": "Signed efficiency bias",
    "unit": "1",
    "expected": "Q*((g-1)*p+r*Q^2*(g^3-1)*(1/b^2-1/a^2)/2)/W",
    "derivation": [
      "At volume rate x the inlet and outlet speeds are x/a and x/b. Hydraulic power is x times the static rise plus the change in kinetic energy flow.",
      "The static contribution is px. The kinetic contribution is rx³(1/b² − 1/a²)/2 because the inferred speeds are squared before multiplying by throughput.",
      "Evaluate at gQ and at Q. Subtract the true power from the reported one and divide by the same positive shaft power."
    ],
    "check": "Equal section areas eliminate the kinetic contribution to the bias. With a smaller outlet, an overread inflates both contributions and the kinetic part grows cubically.",
    "positive": "QgabrpW",
    "hint": "Separate hydraulic power into pressure work and transported kinetic energy. How many times does the indicated flow appear in each part?",
    "errors": [
      {
        "expression": "(g-1)*Q*(p+r*Q^2*(1/b^2-1/a^2)/2)/W",
        "why": "This changes only throughput while keeping both section speeds exact. The same erroneous rate was also used to compute the velocities."
      },
      {
        "expression": "Q*((g-1)*p+r*Q^2*(g^2-1)*(1/b^2-1/a^2)/2)/W",
        "why": "The velocity correction scales as flow squared in a pressure balance. To convert that pressure into power the reduction also multiplies it by the reported flow."
      }
    ],
    "samples": [
      {
        "values": {
          "Q": 0.003,
          "g": 1.04,
          "a": 0.002,
          "b": 0.0009,
          "r": 998,
          "p": 165000,
          "W": 900
        },
        "result": 0.023840368183703723
      },
      {
        "values": {
          "Q": 0.005,
          "g": 0.97,
          "a": 0.0015,
          "b": 0.00075,
          "r": 950,
          "p": 121000,
          "W": 1000
        },
        "result": -0.02506338750000002
      }
    ],
    "edition": "8459809027f3"
  }
] satisfies Application[]
