import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "nise",
    "section": "1.3",
    "page": 8,
    "end": 8,
    "viewer": 28,
    "focus": "Locate the pair of signals that the controller subtracts. Their agreement carries information about physical position only through calibration.",
    "ask": "A pen servo compares a 2.40 V reference with a position sensor reading 0.20 V per millimeter plus a fixed 0.06 V bias. The loop settles with zero voltage difference. Does the pen meet a 12.00 ± 0.20 mm position requirement?",
    "explain": "The reading equals 2.40 V, so the physical position is (2.40 − 0.06)/0.20 = 11.70 mm. The pen is 0.10 mm below the permitted interval. A calibrated position check would reveal the error even with a perfect electrical balance."
  },
  {
    "week": "02",
    "book": "nise",
    "section": "2.11",
    "page": 88,
    "end": 89,
    "viewer": 108,
    "focus": "A linearization predicts increments about one operating point. Check its error on the side of the point where the machine will run.",
    "ask": "A stirring paddle moving forward at v m/s encounters drag of 3v² N. A controller linearized at 2 m/s predicts the drag increase when speed rises to 2.5 m/s. How much extra force will the actual law require beyond that prediction?",
    "explain": "The local slope is 6v = 12 N per m/s. Linearization predicts a 6 N increase, while the given law gives 3(2.5² − 2²) = 6.75 N. The missing 0.75 N is the quadratic term in the speed change."
  },
  {
    "week": "03",
    "book": "nise",
    "section": "5.2",
    "page": 237,
    "end": 238,
    "viewer": 257,
    "focus": "A cascade diagram assumes the transfer of each upstream block remains valid after connection. Look for an interface that draws power from the preceding stage.",
    "ask": "A position pickup gives 3.0 V open circuit and has 2 kΩ of series resistance. A display amplifier has a 6 kΩ input to ground and delivers twice the actual voltage at its input, without clipping. What output should replace a prediction of 6.0 V?",
    "explain": "The connected pickup delivers 3.0 × 6/(2 + 6) = 2.25 V at the amplifier. Its gain then produces 4.50 V. An ideal buffer between stages would remove this particular loading error."
  },
  {
    "week": "04",
    "book": "nise",
    "section": "7.2",
    "page": 340,
    "end": 340,
    "viewer": 360,
    "focus": "Before using a final value, inspect the modes that survive in the error. A finite limit of an algebraic expression can mask a persistent motion.",
    "ask": "A proposed positioning model gives the Laplace transform of a position error as E(s) = 2/s + 3/(s² + 9), with position in millimeters and time in seconds. A designer quotes a settled error of 2 mm. Does that value describe a limit?",
    "explain": "The poles at ±3j remain in sE(s). Inverting the transform gives e(t) = 2 + sin(3t) mm, which visits 1 and 3 mm repeatedly. The reported value is the center of the oscillation."
  },
  {
    "week": "05",
    "book": "nise",
    "section": "6.2",
    "page": 304,
    "end": 305,
    "viewer": 324,
    "focus": "Read the first column of the stability table as a condition on every permitted setting. An extreme setting deserves its own root check.",
    "ask": "The characteristic polynomial of a normalized drive model is s³ + 4s² + 5s + k. Adjustment permits every k from 16 through 20 inclusive. Is asymptotic stability guaranteed for every setting?",
    "explain": "For k below 20 the first column is 1, 4, (20 − k)/4, k, all positive on the specified lower interval. At k = 20 the polynomial factors as (s + 4)(s² + 5). The undamped pair rules out the guarantee at the upper endpoint."
  },
  {
    "week": "06",
    "book": "nise",
    "section": "8.3",
    "page": 388,
    "end": 389,
    "viewer": 408,
    "focus": "A candidate point on a root locus must satisfy a complex equation with a real adjustable gain. Ask which part of the equation the gain can change.",
    "ask": "A focus drive has unity negative feedback with open-loop transfer K/[(s + 1)(s + 3)], where K is real and positive. A designer obtains K = √5 by matching magnitudes at s = −1 + j. Can that pole be placed there?",
    "explain": "Substitution gives (s + 1)(s + 3) = −1 + 2j. The characteristic equation requires K = 1 − 2j, which has the proposed magnitude but the wrong phase. No permitted gain places that pole."
  },
  {
    "week": "07",
    "book": "nise",
    "section": "10.12",
    "page": 587,
    "end": 587,
    "viewer": 607,
    "focus": "Follow a pure transport delay through the size and phase of the loop response. Keep the crossover frequency in radians per second.",
    "ask": "A conveyor loop has one gain crossover at 12 rad/s and a phase margin of 41°. A longer camera pipeline adds 18 ms of pure delay. Does the revised loop retain at least 30° at that crossover?",
    "explain": "The delay leaves the gain crossover unchanged. Its phase cost is 12 × 0.018 = 0.216 rad, about 12.38°. The new margin is about 28.62°, below the stated threshold."
  },
  {
    "week": "08",
    "book": "nise",
    "section": "11.4",
    "page": 624,
    "end": 625,
    "viewer": 644,
    "focus": "A lead network changes the magnitude at the frequency of strongest phase advance. Retuning the gain there also changes the low-frequency loop.",
    "ask": "An uncompensated loop has magnitude 0.25 at 6 rad/s. Insert C(s) = K(1 + s/2)/(1 + s/18) with positive K. What DC multiplier gives unity magnitude at 6 rad/s?",
    "explain": "The break frequencies straddle 6 rad/s geometrically. The lead shape there has magnitude √10/√(1 + 1/9) = 3. Unity requires 0.25 × 3K = 1, so the DC multiplier is 4/3."
  },
  {
    "week": "09",
    "book": "nise",
    "section": "4.9",
    "page": 192,
    "end": 192,
    "viewer": 212,
    "focus": "Compare the output of a limited amplifier with the signal driving it. The difference matters when the command includes a stored integral term.",
    "ask": "A test drive computes current as a proportional term plus an integral state, then clips it to ±4 A. The state starts at 1 A and gains 0.8 A after each of five intervals during which the proportional term is 5 A. The error then vanishes. What current appears on the next interval if integration continued while clipped?",
    "explain": "The integral term alone reaches 1 + 5 × 0.8 = 5 A. With the proportional term now zero, the actuator still delivers 4 A. Zero error stops further accumulation but leaves the stored command in place."
  },
  {
    "week": "10",
    "book": "nise",
    "section": "12.2",
    "page": 652,
    "end": 652,
    "viewer": 672,
    "focus": "Write the feedback contribution in the physical acceleration equation before reading off the poles. A mass change also changes the gain from force to acceleration.",
    "ask": "A 3 kg carriage obeys 3x″ + 6x′ = u in SI units, with force feedback u = −kx − cv where v = x′. A position gain of 24 N/m is fixed. Can a nonnegative velocity gain place the poles at −2 and −4 per second?",
    "explain": "The desired polynomial is s² + 6s + 8. After dividing by mass, the actual constant is 24/3 = 8 and the linear coefficient is (6 + c)/3. Setting c = 12 N·s/m gives both poles."
  },
  {
    "week": "11",
    "book": "nise",
    "section": "12.6",
    "page": 675,
    "end": 675,
    "viewer": 695,
    "focus": "One sensor can expose two states if they leave distinct signatures over time. Look at the independence of the measurement and its first derivative.",
    "ask": "Two unloaded spring–dashpot pairs relax according to x₁′ = −2x₁ and x₂′ = −5x₂, with time in seconds. A sensor measures y = x₁ + x₂. If y starts at 7 mm and y′ at −26 mm/s, what is the initial second displacement?",
    "explain": "The derivative gives −2x₁ − 5x₂ = −26. Adding twice the position equation leaves −3x₂ = −12, so x₂ = 4 mm. Equal decay rates would make the two equations dependent and remove this separation."
  },
  {
    "week": "12",
    "book": "nise",
    "section": "13.6",
    "page": 726,
    "end": 727,
    "viewer": 746,
    "focus": "Compare a sampled error’s sign pattern with its envelope. Stability depends on distance from the origin in the discrete pole plane.",
    "ask": "A scalar sampled alignment error has one real mode, no forcing and no noise. At t = 0, 20 and 40 ms the readings are +4.00, −3.60 and +3.24 mm. What is the first sample time at which the magnitude falls below 2 mm?",
    "explain": "The repeated ratio is −0.9, inside the unit circle. At six intervals the magnitude is 4(0.9)⁶ ≈ 2.126 mm and at seven it is about 1.913 mm. Taking the first reading at time zero, the first qualifying sample is at 140 ms."
  },
  {
    "week": "13",
    "book": "nise",
    "section": "7.7",
    "page": 357,
    "end": 357,
    "viewer": 377,
    "focus": "Parameter sensitivity is local. Compare a differential prediction with the exact effect of a finite change in actuator gain.",
    "ask": "An ideal negative feedback stage has static transmission T = L/(1 + L). Wear reduces the positive loop gain L from 9 to 6. Does a linear sensitivity estimate at L = 9 overstate or understate the fractional drop in T?",
    "explain": "The local fractional sensitivity is 1/(1 + L) = 0.10, predicting a 3.33% drop for the one-third loss of gain. Exact transmission falls from 0.90 to 6/7, a 4.76% drop relative to 0.90. The local estimate understates the loss."
  },
  {
    "week": "14",
    "book": "nise",
    "section": "10.13",
    "page": 591,
    "end": 591,
    "viewer": 611,
    "focus": "A measured frequency response can test a locked servo model. Compare repeated runs at the same frequency before extending a linear prediction to larger commands.",
    "ask": "In a steady sinusoidal test at 4 Hz, command amplitudes of 1 and 3 mm give measured fundamental response amplitudes of 0.90 and 2.34 mm. Command amplitudes are exact and each output has a hard ±0.03 mm error bound. Can a single linear gain explain both?",
    "explain": "The first test admits gains from 0.87 to 0.93. Dividing the second output bounds by 3 gives 0.77 to 0.79. The disjoint intervals rule out a common gain at this frequency but cannot identify whether the drive or measurement chain caused the discrepancy."
  }
] satisfies ReadingCheck[]
