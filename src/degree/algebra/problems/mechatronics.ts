import type {Application} from '../check'

export default [
  {
    "course": "mechatronics",
    "week": "01",
    "title": "Certify travel using a calibration with uncertain endpoints",
    "prompt": "A linear encoder decreases as its tray moves right. During one positive calibration stroke the interpolated count falls by N and an independent gauge shows a positive displacement L. The gauge has an unknown fixed offset plus a separate bounded error at each endpoint. Each recorded encoder endpoint also has its own bounded interpolation error in count units. All endpoint errors may vary independently within closed bounds. Assume constant pitch and no backlash. What is the smallest possible rightward travel for a subsequent motion spanning exactly M true count intervals?",
    "variables": [
      {
        "name": "L",
        "unit": "m",
        "meaning": "Reported positive gauge displacement, greater than twice E"
      },
      {
        "name": "E",
        "unit": "m",
        "meaning": "Positive bound on each individual gauge error"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Recorded count decrease, greater than twice B"
      },
      {
        "name": "B",
        "unit": "1",
        "meaning": "Positive bound on each interpolated count error"
      },
      {
        "name": "M",
        "unit": "1",
        "meaning": "Positive true count span of the subsequent motion"
      }
    ],
    "quantity": "Guaranteed minimum travel",
    "unit": "m",
    "expected": "M*(L-2*E)/(N+2*B)",
    "derivation": [
      "Subtract the two gauge readings. Their common offset disappears. Opposite endpoint errors can still make the measured travel exceed the true travel by 2E.",
      "The positive count drop has its own two endpoint errors. To minimize pitch in meters per count, use the largest possible true count drop together with the smallest true travel.",
      "These extremes can occur together by independence of the bounds. Multiply the smallest pitch magnitude by M. The later span is exact, so it needs no second uncertainty allowance."
    ],
    "stepMath": [
      "L-2E\\le\\Delta x\\le L+2E",
      "N-2B\\le\\Delta c\\le N+2B,\\qquad p=\\frac{\\Delta x}{\\Delta c}",
      null
    ],
    "check": "Larger count uncertainty must lower the guarantee. With both bounds vanishing, the new travel is simply the measured stroke scaled by M/N.",
    "positive": "LENBM",
    "hint": "Use the magnitude of the count drop for rightward motion. Which combination of actual gauge travel and actual count span gives the smallest pitch?",
    "errors": [
      {
        "expression": "M*(L-2*E)/(N-2*B)",
        "why": "A smaller count drop over the same true distance means more travel per count. Use the opposite count extreme to establish a lower bound."
      },
      {
        "expression": "M*(L-E)/(N+B)",
        "why": "The shared offset cancels. Each of the two endpoints can also move independently in the direction that enlarges the displacement error."
      }
    ],
    "samples": [
      {
        "values": {
          "L": 0.04,
          "E": 0.000008,
          "N": 20000,
          "B": 0.3,
          "M": 5000
        },
        "result": 0.00999570012899613
      },
      {
        "values": {
          "L": 0.012,
          "E": 0.000015,
          "N": 2400,
          "B": 0.6,
          "M": 1050
        },
        "result": 0.005234257871064468
      }
    ],
    "edition": "d16bb458fe83"
  },
  {
    "course": "mechatronics",
    "week": "02",
    "title": "Will the pulse still be high when the report arrives?",
    "prompt": "A timer counts from zero through register value R inclusive, then triggers a hardware sample and restarts. A clean high pulse begins at a uniformly random phase relative to that timer. The input starts low. The first N consecutive high samples qualify the event, and the report follows a fixed time C after the qualifying sample. Find the probability the report is delivered before the falling edge. Assume exact timing with no missed samples or overlapping jobs.",
    "givenMath": [
      "T=\\frac{p(R+1)}{f},\\qquad 0<C<T,\\quad (N-1)T+C<D<NT+C"
    ],
    "variables": [
      {
        "name": "f",
        "unit": "Hz",
        "meaning": "Peripheral clock frequency, positive"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Positive integer prescaler divisor"
      },
      {
        "name": "R",
        "unit": "1",
        "meaning": "Nonnegative integer terminal count"
      },
      {
        "name": "N",
        "unit": "1",
        "meaning": "Required consecutive highs, an integer of at least two"
      },
      {
        "name": "D",
        "unit": "s",
        "meaning": "Positive high duration in the partial-detection range shown"
      },
      {
        "name": "C",
        "unit": "s",
        "meaning": "Positive reporting delay less than one sample interval"
      }
    ],
    "quantity": "Probability of timely delivery",
    "unit": "1",
    "expected": "f*(D-C)/(p*(R+1))-N+1",
    "derivation": [
      "The timer visits R + 1 counts. Write T for the interval. The first high reading waits a time W uniformly distributed over one such interval.",
      "Delivery precedes the falling edge exactly when the random wait plus the remaining sampling intervals and the report delay fits inside D.",
      "The given range places this cutoff strictly between zero and T. Divide the favorable length by T and substitute the timer parameters. Equality has zero probability under continuous random phase."
    ],
    "stepMath": [
      "T=\\frac{p(R+1)}{f},\\qquad 0\\le W<T",
      "W<D-C-(N-1)T",
      null
    ],
    "check": "At a high duration approaching (N − 1)T + C, the success probability tends to zero. Adding one full sample interval takes it to one. A pulse synchronized to the timer would need a different phase model.",
    "positive": "fpNDC",
    "hint": "Measure the random wait to the first high sample. Only the remaining N − 1 intervals and the report delay are fixed.",
    "errors": [
      {
        "expression": "f*(D-C)/(p*(R+1))-N",
        "why": "The first sample occurs at the end of the random wait. Counting another N complete intervals after it demands one extra high reading."
      },
      {
        "expression": "f*D/(p*(R+1))-N+1",
        "why": "This ignores the C seconds after qualification. For pulses lasting more than NT your expression can even exceed probability one."
      }
    ],
    "samples": [
      {
        "values": {
          "f": 16000000,
          "p": 8,
          "R": 99,
          "N": 4,
          "D": 0.000186,
          "C": 0.00001
        },
        "result": 0.52
      },
      {
        "values": {
          "f": 1000000,
          "p": 5,
          "R": 39,
          "N": 2,
          "D": 0.00032,
          "C": 0.00006
        },
        "result": 0.3
      }
    ],
    "edition": "2d22e6aab834"
  },
  {
    "course": "mechatronics",
    "week": "03",
    "title": "Velocity at the middle encoder edge",
    "prompt": "A calibrated encoder gives one positive edge per distance d. Three successive positive edges arrive at times −a, 0 and b. The carriage has constant acceleration and moves forward throughout the two intervals. Assume exact timing, uniform pitch and no missed edges. Find the instantaneous carriage velocity at the middle edge. The ratio a/b is between 0.75 and 1.25.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive displacement per edge"
      },
      {
        "name": "a",
        "unit": "s",
        "meaning": "Positive duration of the earlier interval"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Positive duration of the later interval"
      }
    ],
    "quantity": "Velocity at the middle edge",
    "unit": "m/s",
    "expected": "d*(a^2+b^2)/(a*b*(a+b))",
    "derivation": [
      "Velocity is linear in time, so each interval mean equals the velocity at that interval’s midpoint. The two known points are (−a/2, d/a) and (b/2, d/b).",
      "Interpolate this line at time zero. Weight the earlier velocity by b/(a + b) and the later one by a/(a + b).",
      "Combine the two weighted contributions. The larger weight belongs to the velocity measured closer in time to the middle edge."
    ],
    "check": "Equal durations give d/a. When the later interval is shorter, the estimate at zero lies closer to its higher measured speed.",
    "positive": "dab",
    "hint": "For constant acceleration, where in each time interval does the instantaneous speed equal the interval mean?",
    "errors": [
      {
        "expression": "2*d/(a+b)",
        "why": "This is the mean speed over both intervals. Its time is the midpoint between the first and last edges, which need not coincide with the middle edge."
      },
      {
        "expression": "(d/a+d/b)/2",
        "why": "Equal weights interpolate halfway between the two interval midpoints. Those times are generally unequal distances from zero."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.000005,
          "a": 0.00042,
          "b": 0.00036
        },
        "result": 0.012973137973137972
      },
      {
        "values": {
          "d": 0.000012,
          "a": 0.0031,
          "b": 0.0038
        },
        "result": 0.0035506016092123724
      }
    ],
    "edition": "fff591b7e174"
  },
  {
    "course": "mechatronics",
    "week": "04",
    "title": "Recover current from two channels that never fully settle",
    "prompt": "One converter alternates between an amplified shunt and its zero-current reference. Their true input voltages are U + GRI and U, with unknown common offset U and constant signed current I. At the end of each acquisition a known fraction of the previous capacitor voltage remains, with the rest contributed by the selected input. The two channels have different retention factors. In the repeating two-reading cycle, infer I from the recorded end voltages. Ignore quantization, leakage between acquisitions and clipping.",
    "variables": [
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Shunt resistance, positive"
      },
      {
        "name": "G",
        "unit": "1",
        "meaning": "Amplifier gain, positive"
      },
      {
        "name": "r",
        "unit": "1",
        "meaning": "Retained fraction on the shunt channel, strictly between zero and one"
      },
      {
        "name": "s",
        "unit": "1",
        "meaning": "Retained fraction on the reference channel, strictly between zero and one"
      },
      {
        "name": "A",
        "unit": "V",
        "meaning": "Shunt-channel reading in the settled cycle"
      },
      {
        "name": "B",
        "unit": "V",
        "meaning": "Reference-channel reading in the settled cycle"
      }
    ],
    "quantity": "Signed current through the shunt",
    "unit": "A",
    "expected": "(A-B)*(1-r*s)/(G*R*(1-r)*(1-s))",
    "derivation": [
      "The repeating sequence starts every shunt acquisition at B and every reference acquisition at A. Write the two capacitor updates.",
      "Isolate the true voltage targets separately. The retained fractions multiply the previous readings, even though those readings themselves contain settling errors.",
      "Subtract to eliminate U. Divide by the positive amplifier gain and resistance to obtain amperes. The correction preserves the sign of A − B."
    ],
    "stepMath": [
      "A=rB+(1-r)(U+GRI),\\qquad B=sA+(1-s)U",
      "U+GRI=\\frac{A-rB}{1-r},\\qquad U=\\frac{B-sA}{1-s}",
      null
    ],
    "check": "With full settling on both channels, the ordinary voltage difference divided by GR is recovered. If either retained fraction approaches one, a fixed voltage-reading error can produce a very large current error.",
    "positive": "RGrs",
    "hint": "Each acquisition begins from the other recorded end voltage. Recover each channel’s own target voltage before subtracting the unknown offset.",
    "errors": [
      {
        "expression": "(A-B)/(G*R*(1-r))",
        "why": "This corrects the shunt acquisition as though B were an exact reference. The reference channel also retains part of the previous reading."
      },
      {
        "expression": "(A-B)/(G*R*(1-r)*(1-s))",
        "why": "The voltage left by each channel affects the other in a repeating cycle. Subtracting the two recovered target voltages generates a numerator correction as well."
      }
    ],
    "samples": [
      {
        "values": {
          "R": 0.01,
          "G": 20,
          "r": 0.1,
          "s": 0.2,
          "A": 1.67,
          "B": 1.5
        },
        "result": 1.1569444444444432
      },
      {
        "values": {
          "R": 0.02,
          "G": 12,
          "r": 0.35,
          "s": 0.08,
          "A": 0.9,
          "B": 1.3
        },
        "result": -2.709030100334448
      }
    ],
    "edition": "579ad11cd897"
  },
  {
    "course": "mechatronics",
    "week": "05",
    "title": "Size a batched link for the age seen by a controller",
    "prompt": "A sensor acquires an absolute position every T seconds. Each frame carries n consecutive fresh samples and starts transmitting as soon as its last sample is taken. The receiver uses the newest sample in a frame only after the whole frame arrives, then holds it until the next arrival. There are no lost frames. The fixed propagation and processing delay d can overlap later transmissions. Find the smallest continuous line rate in bits per second meeting both a long-run time-average age limit A and a no-backlog requirement.",
    "givenMath": [
      "d+\\frac{nT}{2}<A<d+\\frac{3nT}{2}"
    ],
    "variables": [
      {
        "name": "T",
        "unit": "s",
        "meaning": "Time between captures, positive"
      },
      {
        "name": "n",
        "unit": "1",
        "meaning": "Positive integer samples per frame"
      },
      {
        "name": "H",
        "unit": "1",
        "meaning": "Positive number of overhead bits per frame including framing"
      },
      {
        "name": "p",
        "unit": "1",
        "meaning": "Positive transmitted bits per sample in addition to overhead"
      },
      {
        "name": "d",
        "unit": "s",
        "meaning": "Fixed delay after serialization, positive"
      },
      {
        "name": "A",
        "unit": "s",
        "meaning": "Inclusive mean-age limit in the stated range, positive"
      }
    ],
    "quantity": "Minimum line rate in bits per second",
    "unit": "1/s",
    "expected": "(H+n*p)/(A-d-n*T/2)",
    "derivation": [
      "With line rate R the newest sample has just been acquired at frame launch. At reception its age includes serialization and the fixed post-transmission delay.",
      "Arrivals are nT apart. Between them age grows with slope one, so the continuous time average exceeds its arrival value by half that interval.",
      "Set the mean equal to A and isolate R. The permitted serialization time is positive and shorter than nT by assumption, so this rate also prevents queue growth. A slower rate fails the age test."
    ],
    "stepMath": [
      "a_0=\\frac{H+np}{R}+d",
      "\\bar a=\\frac{1}{nT}\\int_0^{nT}(a_0+t)\\,dt=a_0+\\frac{nT}{2}",
      null
    ],
    "check": "As the allowed age approaches the fixed delay plus half a frame period from above, required line rate increases without bound. No faster serializer can eliminate the hold interval.",
    "positive": "TnHpdA",
    "hint": "Plot the age mentally from one arrival to the next. Which sample instant sets its initial value? How much does age increase during the hold?",
    "errors": [
      {
        "expression": "(H+n*p)/(n*T)",
        "why": "This rate transmits one frame just in time for the next launch. In the specified range that full interval of serialization already consumes too much of the age budget."
      },
      {
        "expression": "(H+n*p)/(A-d-(n-1)*T/2)",
        "why": "Half the first-to-last capture span describes an average over records inside a frame. The controller holds the newest value for another full frame period between arrivals."
      }
    ],
    "samples": [
      {
        "values": {
          "T": 0.001,
          "n": 5,
          "H": 32,
          "p": 16,
          "d": 0.0003,
          "A": 0.0045
        },
        "result": 65882.35294117648
      },
      {
        "values": {
          "T": 0.00025,
          "n": 8,
          "H": 96,
          "p": 24,
          "d": 0.00001,
          "A": 0.0016
        },
        "result": 488135.593220339
      }
    ],
    "edition": "540ab803dafb"
  },
  {
    "course": "mechatronics",
    "week": "06",
    "title": "Track terminal energy while braking current builds",
    "prompt": "A dynamometer holds a permanent-magnet DC motor at constant positive angular speed w while its controller ramps current from zero to −I in time T. Use the passive terminal convention, with positive current entering the positive voltage terminal. Back emf is Kw. Find the signed electrical energy exported through the motor terminals during the ramp, positive for delivery to the drive. Keep winding inductance and resistance. Assume the prescribed current is feasible and stop the accounting before the current decays.",
    "givenMath": [
      "i(t)=-It/T,\\qquad v=Ri+L\\dot i+Kw,\\qquad 0\\le t\\le T"
    ],
    "variables": [
      {
        "name": "w",
        "unit": "rad/s",
        "meaning": "Shaft angular speed, positive"
      },
      {
        "name": "K",
        "unit": "V*s/rad",
        "meaning": "Back-emf constant, positive"
      },
      {
        "name": "I",
        "unit": "A",
        "meaning": "Magnitude of final braking current, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Ramp duration, positive"
      },
      {
        "name": "R",
        "unit": "ohm",
        "meaning": "Winding resistance, positive"
      },
      {
        "name": "L",
        "unit": "H",
        "meaning": "Constant winding inductance, positive"
      }
    ],
    "quantity": "Net energy exported through the terminals",
    "unit": "J",
    "expected": "K*w*I*T/2-R*I^2*T/3-L*I^2/2",
    "derivation": [
      "Write the winding equation and multiply by current. With passive signs, terminal power is positive into the machine. Export is its negative integral.",
      "Integrate the signed current and its square separately. The mean square of a linear ramp from zero is one third of the squared endpoint.",
      "The field energy rises from zero to LI²/2. Deduct that increase and the copper loss from the mechanical conversion energy to get exported joules."
    ],
    "stepMath": [
      "vi=Ri^2+\\frac{d}{dt}\\left(\\frac{Li^2}{2}\\right)+Kw\\,i",
      "\\int_0^T i\\,dt=-\\frac{IT}2,\\qquad \\int_0^T i^2\\,dt=\\frac{I^2T}3",
      null
    ],
    "check": "For a sufficiently short ramp at fixed final current, the field energy dominates and the terminals can absorb energy even with braking torque. The required ramp voltage may then exceed a real drive’s capability.",
    "positive": "wKITRL",
    "hint": "The negative current gives negative electromagnetic power at positive speed. How much of the mechanical input is lost as heat or retained in the magnetic field by the end of the ramp?",
    "errors": [
      {
        "expression": "K*w*I*T/2-R*I^2*T/4-L*I^2/2",
        "why": "This squares the average current. Resistive heating accumulates from the instantaneous current squared and is larger during a ramp."
      },
      {
        "expression": "K*w*I*T/2-R*I^2*T/3+L*I^2/2",
        "why": "The current magnitude increases. Energy entering the magnetic field is still stored at the end of this window and cannot also be counted as exported."
      }
    ],
    "samples": [
      {
        "values": {
          "w": 100,
          "K": 0.1,
          "I": 3,
          "T": 0.02,
          "R": 1,
          "L": 0.005
        },
        "result": 0.21750000000000005
      },
      {
        "values": {
          "w": 50,
          "K": 0.05,
          "I": 4,
          "T": 0.01,
          "R": 1,
          "L": 0.005
        },
        "result": -0.04333333333333333
      }
    ],
    "edition": "400a22ffae9a"
  },
  {
    "course": "mechatronics",
    "week": "07",
    "title": "Peak DC-link energy during a decaying return",
    "prompt": "During a simulated braking pulse the motor drive returns electrical power P(1 − t/T) to a DC link from t = 0 to T. A separate load draws constant power B throughout, with 0 < B < P. There is no other power flow. Assume the link capacitor can supply the late deficit and the stated powers stay valid. What is the greatest increase in capacitor energy above its value at t = 0 during this pulse?",
    "variables": [
      {
        "name": "P",
        "unit": "W",
        "meaning": "Positive initial drive return power"
      },
      {
        "name": "B",
        "unit": "W",
        "meaning": "Constant load power strictly between zero and P"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive pulse duration"
      }
    ],
    "quantity": "Peak increase of stored energy",
    "unit": "J",
    "expected": "T*(P-B)^2/(2*P)",
    "derivation": [
      "The capacitor sees the net power P(1 − t/T) − B. It starts positive and ends negative.",
      "Its single zero at time T(1 − B/P) marks the peak of accumulated energy. The later portion of the pulse draws some energy back out.",
      "The positive part of the net-power plot is a triangle of height P − B. Multiply its base by its height and divide by two."
    ],
    "check": "When B exceeds P/2 the final stored energy is below its initial value, yet the capacitor still experiences an earlier positive peak.",
    "positive": "PBT",
    "hint": "The time of maximum stored energy can be inside the pulse. What must be true of the two powers at that instant?",
    "errors": [
      {
        "expression": "T*(P/2-B)",
        "why": "This integrates all the way to the end. The capacitor starts discharging as soon as the load overtakes the returned power."
      },
      {
        "expression": "P*T/2",
        "why": "This integrates the motor return alone. The concurrent load removes energy even during the rising portion of the capacitor record."
      }
    ],
    "samples": [
      {
        "values": {
          "P": 250,
          "B": 80,
          "T": 0.028
        },
        "result": 1.6184
      },
      {
        "values": {
          "P": 120,
          "B": 89,
          "T": 0.12
        },
        "result": 0.4805
      }
    ],
    "edition": "d3e7ce69b457"
  },
  {
    "course": "mechatronics",
    "week": "08",
    "title": "Where do two reductions tie on winding heating?",
    "prompt": "A continuous conveyor varies its speed periodically while always moving forward against a constant opposing force F. Compare two ideal transmissions with different travel per motor radian. Both use the same motor and track the same speed history with either torque sign available. No other losses or inertias enter the torque balance. Current is proportional to torque and winding resistance is constant. Find the squared force at which the two transmissions give equal mean copper loss over a full cycle.",
    "givenMath": [
      "0<r<s,\\qquad J>mrs"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Total translating mass, positive"
      },
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Motor rotor inertia, positive and above the stated threshold"
      },
      {
        "name": "r",
        "unit": "m/rad",
        "meaning": "Smaller travel per motor radian, positive"
      },
      {
        "name": "s",
        "unit": "m/rad",
        "meaning": "Larger travel per motor radian, greater than r"
      },
      {
        "name": "A",
        "unit": "m/s^2",
        "meaning": "RMS linear acceleration over a complete speed cycle, positive"
      }
    ],
    "quantity": "Squared resistance force at equal heating",
    "unit": "N^2",
    "expected": "A^2*(J^2/(r^2*s^2)-m^2)",
    "derivation": [
      "For either travel coefficient u, acceleration a requires load force ma and rotor angular acceleration a/u. Count the translating inertia once.",
      "Equal mean losses require equal mean square torques. The cross term with F averages to zero. Use the RMS acceleration for the remaining variable term.",
      "Subtract the two cases. The common 2mJ term cancels. Divide by the nonzero squared travel difference to isolate F². The given inertia inequality makes the result positive."
    ],
    "stepMath": [
      "\\tau_u=Fu+\\left(mu+\\frac{J}{u}\\right)a",
      "\\langle\\tau_u^2\\rangle=F^2u^2+A^2\\left(m^2u^2+2mJ+\\frac{J^2}{u^2}\\right)",
      "(F^2+A^2m^2)(s^2-r^2)=A^2J^2(1/r^2-1/s^2)"
    ],
    "check": "At very large resistance, the smaller travel per radian cuts steady torque. Below the tie, its extra rotor acceleration costs more. A separate speed and voltage check is still required.",
    "positive": "mJrsA",
    "hint": "Write motor torque as a steady resistance term plus a term proportional to acceleration. The mean acceleration over a cycle vanishes, even if the forward speed never reaches zero.",
    "errors": [
      {
        "expression": "A^2*J^2/(r*s)^2",
        "why": "This charges the motor for its own acceleration and for steady resistance, while omitting the translating inertia. Its torque changes with the selected ratio."
      },
      {
        "expression": "A^2*(J/(r*s)-m)^2",
        "why": "A constant resistance and a varying acceleration do not add as two simultaneous RMS demands. The acceleration has zero mean, which removes their cross term."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 3,
          "J": 0.00004,
          "r": 0.002,
          "s": 0.004,
          "A": 2.5
        },
        "result": 99.99999999999997
      },
      {
        "values": {
          "m": 12,
          "J": 0.00038,
          "r": 0.003,
          "s": 0.006,
          "A": 1.2
        },
        "result": 434.41777777777776
      }
    ],
    "edition": "220d492678a8"
  },
  {
    "course": "mechatronics",
    "week": "09",
    "title": "Infer resisting torque without a torque sensor",
    "prompt": "A rotor coasts down with no motor torque. At one chosen positive angular speed its deceleration magnitude is a. A second test adds a balanced coaxial disk of known inertia J and measures deceleration magnitude b at the same speed. The disk rotates rigidly with the rotor. Assume the total resisting torque is unchanged at that speed, including bearing losses. The original inertia is unknown. Find the resisting torque magnitude.",
    "variables": [
      {
        "name": "a",
        "unit": "1/s^2",
        "meaning": "Original positive deceleration magnitude in rad/s²"
      },
      {
        "name": "b",
        "unit": "1/s^2",
        "meaning": "Loaded deceleration magnitude with 0 < b < a"
      },
      {
        "name": "J",
        "unit": "kg*m^2",
        "meaning": "Positive added disk inertia"
      }
    ],
    "quantity": "Resisting torque magnitude",
    "unit": "N*m",
    "expected": "J*a*b/(a-b)",
    "derivation": [
      "Let I be the unknown original inertia. The two torque magnitudes at the selected speed are Ia and (I + J)b.",
      "Set the two values equal. The measured reduction in deceleration gives I(a − b) = Jb.",
      "Eliminate I by multiplying the recovered inertia by the original deceleration a. The torque direction is opposite the positive spin."
    ],
    "check": "As the two readings approach one another, uncertainty in their difference becomes important. The experiment needs a resolvable change of deceleration.",
    "positive": "abJ",
    "hint": "At the chosen speed, write one torque balance for each run. Which term has the same value in both balances?",
    "errors": [
      {
        "expression": "J*b/(a-b)",
        "why": "This is the inertia of the original rotor. A torque needs an additional factor of angular acceleration."
      },
      {
        "expression": "J*b",
        "why": "This accounts only for slowing the added disk. The original rotor slows at the same rate during the second test."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 26,
          "b": 14,
          "J": 0.0028
        },
        "result": 0.08493333333333335
      },
      {
        "values": {
          "a": 2.75,
          "b": 2.1,
          "J": 0.04
        },
        "result": 0.35538461538461547
      }
    ],
    "edition": "33fa129ec7e2"
  },
  {
    "course": "mechatronics",
    "week": "10",
    "title": "Read a tracking time constant from three current requests",
    "prompt": "A drive log contains three consecutive raw current requests A, B and C. Over the first two updates, the proportional and feedforward terms stay fixed, the ordinary integral increment J is constant but unknown, and tracking corrects the state using the applied current. The upper slew bound is active on both updates, so the applied current increases by Sh from the first to the second. No amplitude limit or rounding acts. Recover the positive tracking time constant T. The trace is exact and satisfies the stated nondegeneracy conditions.",
    "givenMath": [
      "q_{j+1}=q_j+J+\\frac hT(u_j-q_j),\\qquad q_0=A,\\quad q_1=B,\\quad q_2=C",
      "u_1-u_0=Sh,\\qquad Sh\\ne B-A,\\qquad C-2B+A\\ne0"
    ],
    "variables": [
      {
        "name": "h",
        "unit": "s",
        "meaning": "Fixed update duration, positive"
      },
      {
        "name": "S",
        "unit": "A/s",
        "meaning": "Positive upward current slew limit"
      },
      {
        "name": "A",
        "unit": "A",
        "meaning": "First raw request, positive"
      },
      {
        "name": "B",
        "unit": "A",
        "meaning": "Second raw request, positive"
      },
      {
        "name": "C",
        "unit": "A",
        "meaning": "Third raw request, positive"
      }
    ],
    "quantity": "Tracking time constant",
    "unit": "s",
    "expected": "h*(S*h-B+A)/(C-2*B+A)",
    "derivation": [
      "Let U be the first applied current. The constant terms in the requests imply that a request difference equals the change in integral state.",
      "Subtract the first increment from the second. The residual used for tracking changes by the change in applied current minus the change in requested current.",
      "Solve for T by dividing the change in tracking residual by the second request difference and multiplying by h. Both differences have units of amperes and the same sign in this trace."
    ],
    "stepMath": [
      "B-A=J+\\frac hT(U-A),\\qquad C-B=J+\\frac hT(U+Sh-B)",
      "C-2B+A=\\frac hT[Sh-(B-A)]",
      null
    ],
    "check": "If the raw request rises exactly as fast as the applied current, the correction stays constant and the second difference vanishes. Then these three requests cannot distinguish the tracking gain from the ordinary integral increment.",
    "positive": "hSABC",
    "hint": "Write the increment from each raw request to the next. Subtract those increments. The ordinary integral update and the absolute level of the applied current both disappear.",
    "errors": [
      {
        "expression": "h*(A-B)/(C-2*B+A)",
        "why": "This treats the first two applied values as equal. A slew-limited output is still changing, so its increment contributes to the change in tracking residual."
      },
      {
        "expression": "h*(S*h+B-A)/(C-2*B+A)",
        "why": "Tracking uses applied minus requested. The two increments enter with opposite signs. If both rise by the same amount, the residual must remain fixed."
      }
    ],
    "samples": [
      {
        "values": {
          "h": 0.01,
          "S": 20,
          "A": 3,
          "B": 2.5875,
          "C": 2.328125
        },
        "result": 0.039999999999999945
      },
      {
        "values": {
          "h": 0.025,
          "S": 6.4,
          "A": 1.8,
          "B": 2.05,
          "C": 2.255
        },
        "result": 0.05000000000000006
      }
    ],
    "edition": "a0ec9143f587"
  },
  {
    "course": "mechatronics",
    "week": "11",
    "title": "A current peak inside an acceleration ramp",
    "prompt": "A direct-drive inspection head starts this segment at positive speed v. Its commanded acceleration falls linearly from A to zero over time T. The head tracks perfectly against viscous resistance proportional to its instantaneous speed. Motor force is K times current, with no other loads. Find the maximum current required anywhere in this segment. The duration is long enough that the maximum occurs strictly inside it.",
    "givenMath": [
      "a(t)=A(1-t/T),\\qquad 0\\le t\\le T,\\qquad bT>m"
    ],
    "variables": [
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Moving mass, positive"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Viscous force coefficient, positive"
      },
      {
        "name": "K",
        "unit": "N/A",
        "meaning": "Motor force constant, positive"
      },
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Speed at the start of the segment, positive"
      },
      {
        "name": "A",
        "unit": "m/s^2",
        "meaning": "Acceleration at the start, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration, positive and greater than m/b"
      }
    ],
    "quantity": "Maximum feedforward current",
    "unit": "A",
    "expected": "(b*v+A*(b*T+m^2/(b*T))/2)/K",
    "derivation": [
      "Integrate the given acceleration to obtain the speed V at every point in the segment. Both contributions to the required thrust are positive.",
      "Current is a concave quadratic. Its slope vanishes where the decreasing inertial force and increasing drag have equal rate magnitudes.",
      "The assumed duration puts this point between zero and T. Substitute it into both force terms and divide the total newtons by K for amperes."
    ],
    "stepMath": [
      "V(t)=v+A\\left(t-\\frac{t^2}{2T}\\right),\\qquad Ki=mA(1-t/T)+bV(t)",
      "K\\dot i=-\\frac{mA}{T}+bA(1-t/T),\\qquad t_* = T-\\frac{m}{b}",
      null
    ],
    "check": "As bT approaches m from above, the peak moves to the start and the result approaches the current for initial acceleration plus initial drag. For larger bT, checking just the two endpoint currents understates the peak.",
    "positive": "mbKvAT",
    "hint": "As acceleration falls, the force needed for inertia drops while viscous drag continues to grow. Differentiate the sum with respect to time.",
    "errors": [
      {
        "expression": "(m*A+b*v)/K",
        "why": "This checks the start, where acceleration is largest. Under the given condition, drag rises faster than the initial fall in inertial force."
      },
      {
        "expression": "b*(v+A*T/2)/K",
        "why": "This checks the end, where speed is largest. Before that instant there is still positive inertial demand, and the drag has almost reached its final value."
      }
    ],
    "samples": [
      {
        "values": {
          "m": 5,
          "b": 35,
          "K": 20,
          "v": 0.3,
          "A": 2,
          "T": 0.25
        },
        "result": 1.105357142857143
      },
      {
        "values": {
          "m": 0.75,
          "b": 18,
          "K": 8,
          "v": 0.14,
          "A": 3,
          "T": 0.09
        },
        "result": 0.6838541666666668
      }
    ],
    "edition": "0b9b1ac37734"
  },
  {
    "course": "mechatronics",
    "week": "12",
    "title": "From an index latch to rest with a finite brake transition",
    "prompt": "An offline homing simulation latches a reference while a slide moves positively at speed v. A previous positive acceleration a persists for a delay h after that event. Acceleration then changes linearly from +a to −b over time T. It stays at −b until the first stop. Assume the slide is still moving positively at the end of the transition. Find the simulated stopping position measured from the physical latch point, regardless of which coordinate is assigned there.",
    "givenMath": [
      "v+ah+(a-b)T/2>0"
    ],
    "variables": [
      {
        "name": "v",
        "unit": "m/s",
        "meaning": "Positive speed at the latch instant"
      },
      {
        "name": "a",
        "unit": "m/s^2",
        "meaning": "Acceleration during the delay, positive"
      },
      {
        "name": "h",
        "unit": "s",
        "meaning": "Delay before acceleration starts to change, positive"
      },
      {
        "name": "b",
        "unit": "m/s^2",
        "meaning": "Final deceleration magnitude, positive"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Duration of the linear acceleration change, positive"
      }
    ],
    "quantity": "Travel after the latch",
    "unit": "m",
    "expected": "v*h+a*h^2/2+(v+a*h)*T+(2*a-b)*T^2/6+(v+a*h+(a-b)*T/2)^2/(2*b)",
    "derivation": [
      "The latch captures a reference while motion continues. At the end of the delay the speed is larger, and a finite distance has already been traveled.",
      "For local time t in the transition, acceleration is a − (a + b)t/T. Integrate for the end speed W and integrate the speed for the additional displacement.",
      "The speed is positive at both ends of the transition and is concave in between. The first stop therefore occurs in the final constant-deceleration segment. Add its distance to both earlier distances."
    ],
    "stepMath": [
      "V=v+ah,\\qquad d_1=vh+\\tfrac12 ah^2",
      "W=V+\\frac{(a-b)T}{2},\\qquad d_2=VT+\\frac{aT^2}{2}-\\frac{(a+b)T^2}{6}",
      "d_3=\\frac{W^2}{2b}"
    ],
    "check": "With a vanishing transition duration the model reduces to continued acceleration through the delay followed by immediate full braking. If the predicted W were negative, the first stop would occur inside the transition and a different calculation would be needed.",
    "positive": "vahbT",
    "hint": "Start a separate clock when acceleration begins to change. Integrate that linear acceleration twice. Its average is enough for the speed change but cannot locate the slide at the end of the transition.",
    "errors": [
      {
        "expression": "v*h+a*h^2/2+(v+a*h)*T+(a-b)*T^2/4+(v+a*h+(a-b)*T/2)^2/(2*b)",
        "why": "Using average acceleration throughout the transition preserves its end speed. It misses the extra distance accumulated because the larger acceleration comes first."
      },
      {
        "expression": "v*h+a*h^2/2+(v+a*h)^2/(2*b)",
        "why": "This treats the start of the transition as immediate full braking. The simulated acceleration actually spends part of that interval still positive."
      }
    ],
    "samples": [
      {
        "values": {
          "v": 0.1,
          "a": 1,
          "h": 0.005,
          "b": 3,
          "T": 0.04
        },
        "result": 0.005150000000000001
      },
      {
        "values": {
          "v": 0.045,
          "a": 2,
          "h": 0.003,
          "b": 1,
          "T": 0.04
        },
        "result": 0.0055045
      }
    ],
    "edition": "7a6e431e1a49"
  },
  {
    "course": "mechatronics",
    "week": "13",
    "title": "Separate transmission compliance from drifting sensor zero",
    "prompt": "During three settled holds, a monitor records the load-side position minus the motor estimate. An unknown offset between the channels drifts linearly in time. A positive resisting force moves the load behind the motor estimate by force times a constant compliance. Both channels are synchronized, and there is no other error. The first and third holds use the same force F. The middle hold uses H. Derive the compliance from these unevenly spaced readings.",
    "givenMath": [
      "H>F,\\qquad (a+b)S<bR+aT"
    ],
    "variables": [
      {
        "name": "a",
        "unit": "s",
        "meaning": "Elapsed time from first to second reading, positive"
      },
      {
        "name": "b",
        "unit": "s",
        "meaning": "Elapsed time from second to third reading, positive"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "First and last resisting force, positive"
      },
      {
        "name": "H",
        "unit": "N",
        "meaning": "Middle resisting force, greater than F"
      },
      {
        "name": "R",
        "unit": "m",
        "meaning": "Signed first residual"
      },
      {
        "name": "S",
        "unit": "m",
        "meaning": "Signed middle residual"
      },
      {
        "name": "T",
        "unit": "m",
        "meaning": "Signed last residual"
      }
    ],
    "quantity": "Transmission compliance",
    "unit": "m/N",
    "expected": "((b*R+a*T)/(a+b)-S)/(H-F)",
    "derivation": [
      "Set the first time to zero. With offset z, drift rate d and compliance C, the three residuals have a common linear drift and a load term of opposite sign.",
      "Interpolate the residual that would have been observed at time a if the force had remained F. Its drift contribution is identical to the one in S.",
      "The actual middle reading lies below that baseline. Divide the shortfall by the extra force H − F for compliance in meters per newton. The force sequence isolates the effect only under the stated drift model."
    ],
    "stepMath": [
      "R=z-CF,\\qquad S=z+da-CH,\\qquad T=z+d(a+b)-CF",
      "R_F(a)=R+\\frac{a}{a+b}(T-R)",
      null
    ],
    "check": "For equal time gaps the baseline becomes the mean of the outer readings. If H equals F there is no independent load change, and compliance cannot be separated from the unknown offset.",
    "positive": "abFH",
    "hint": "The two readings made under the same force determine a straight baseline. Interpolate that line at the time of the middle reading. What extra load explains the difference?",
    "errors": [
      {
        "expression": "((R+T)/2-S)/(H-F)",
        "why": "The unweighted mean belongs to the midpoint in time. For unequal gaps, use the actual elapsed fraction to predict the drifting baseline."
      },
      {
        "expression": "((b*R+a*T)/(a+b)-S)/H",
        "why": "The interpolated baseline already includes the deflection at F. The extra displacement comes from the change in force."
      }
    ],
    "samples": [
      {
        "values": {
          "a": 2,
          "b": 5,
          "F": 8,
          "H": 14,
          "R": 0.000028,
          "S": 0.000015,
          "T": 0.00005
        },
        "result": 0.000003214285714285714
      },
      {
        "values": {
          "a": 4,
          "b": 2,
          "F": 120,
          "H": 200,
          "R": -0.00002,
          "S": -0.000088,
          "T": -0.000056
        },
        "result": 5.499999999999999e-7
      }
    ],
    "edition": "98c8c7703277"
  },
  {
    "course": "mechatronics",
    "week": "14",
    "title": "A heating check for a qualification stroke",
    "prompt": "A direct-drive carriage follows x = d(10z³ − 15z⁴ + 6z⁵), with z = t/T from zero to one. Against positive travel a constant process resistance F and viscous force of magnitude b times speed act together. The only other horizontal force is the actuator thrust. Ignore losses beyond those specified and assume exact tracking. Current is proportional to signed thrust, with either sign available. A simulation compares winding heating with a reference trial holding thrust H for the same duration. With constant winding resistance and no idle time included, find the stroke’s copper loss energy divided by the reference loss energy.",
    "variables": [
      {
        "name": "d",
        "unit": "m",
        "meaning": "Positive stroke"
      },
      {
        "name": "T",
        "unit": "s",
        "meaning": "Positive duration"
      },
      {
        "name": "F",
        "unit": "N",
        "meaning": "Positive constant resisting force"
      },
      {
        "name": "b",
        "unit": "N*s/m",
        "meaning": "Positive viscous coefficient"
      },
      {
        "name": "m",
        "unit": "kg",
        "meaning": "Positive translating mass"
      },
      {
        "name": "H",
        "unit": "N",
        "meaning": "Positive reference thrust"
      }
    ],
    "quantity": "Stroke to reference copper loss ratio",
    "unit": "1",
    "expected": "(F^2+2*F*b*d/T+(10*(b*d/T)^2+120*(m*d/T^2)^2)/7)/H^2",
    "derivation": [
      "Write q for the polynomial in z. The signed thrust is F + (bd/T)q′ + (md/T²)q″. Loss power is proportional to thrust squared. Since dt = T dz, divide its mean over 0 ≤ z ≤ 1 by H² to get the energy ratio.",
      "Both ends are at rest. Integrating q″ gives zero, and integrating q′q″ gives the zero change in (q′)²/2. The term containing F times q′ remains because the integral of q′ is one.",
      "Use q′ = 30z²(1 − z)² and q″ = 60z(1 − z)(1 − 2z). Squaring and integrating the polynomials gives 10/7 and 120/7 respectively. Combine the surviving terms before dividing by H²."
    ],
    "check": "At very long stroke times the loss ratio approaches (F/H)². With pure inertia the mean square varies inversely with the fourth power of duration.",
    "positive": "dTFbmH",
    "hint": "Square the instantaneous force balance before averaging. Look for cross terms whose integrals depend only on endpoint velocities or displacement.",
    "errors": [
      {
        "expression": "(F+b*d/T)^2/H^2",
        "why": "This squares the average thrust. A zero mean acceleration can still produce substantial current of both signs and increase heating."
      },
      {
        "expression": "(F^2+(10*(b*d/T)^2+120*(m*d/T^2)^2)/7)/H^2",
        "why": "The constant resistance and viscous terms reinforce one another over a net forward displacement. Their cross term survives the integration."
      }
    ],
    "samples": [
      {
        "values": {
          "d": 0.24,
          "T": 0.72,
          "F": 7,
          "b": 8,
          "m": 2.5,
          "H": 14
        },
        "result": 0.6094719192791755
      },
      {
        "values": {
          "d": 0.055,
          "T": 0.18,
          "F": 2.8,
          "b": 14,
          "m": 0.7,
          "H": 6
        },
        "result": 2.281751765482904
      }
    ],
    "edition": "07631f8d7473"
  }
] satisfies Application[]
