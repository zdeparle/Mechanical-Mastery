import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "nise",
    "section": "1.5",
    "page": 14,
    "end": 15,
    "viewer": 34,
    "focus": "Mark the physical location of each signal in the block diagram. An error budget must reach the feature named in the requirement.",
    "ask": "A label press must place a mark within ±45 μm. At rest the motor encoder implies a position error bounded by ±18 μm at the roller, and compliance adds up to ±21 μm between roller and web. The registration mark can lie ±8 μm from the web datum. Can the press guarantee placement without a web sensor if all extremes can coincide?",
    "explain": "All three errors could act in the same direction, giving 18 + 21 + 8 = 47 μm. The guarantee falls short by 2 μm. The actuator record alone covers only the first term."
  },
  {
    "week": "02",
    "book": "nise",
    "section": "13.2",
    "page": 712,
    "end": 712,
    "viewer": 732,
    "focus": "Put the sampler’s switching instants on the same time axis as a digital pulse. Count the samples a filter can actually use.",
    "ask": "An input is sampled instantly every 0.8 ms. A filter accepts three consecutive high samples. A pulse is high from its leading edge up to but excluding its falling edge, and can start at any phase. What minimum pulse width guarantees acceptance?",
    "explain": "In a pulse lasting 2.4 ms there are exactly three sampling instants at any phase under this edge convention. A shorter pulse beginning just after a sample can end before the third observation. The 1.6 ms span between three observed highs omits the initial wait."
  },
  {
    "week": "03",
    "book": "nise",
    "section": "13.1",
    "page": 710,
    "end": 710,
    "viewer": 730,
    "focus": "Carry a single reading’s rounding error through a position difference. The two endpoints need separate error bounds.",
    "ask": "A linear encoder rounds to the nearest 4 μm. Between two readings exactly 5 ms apart its signed count increases by two, with no wrap or missed edges. If rounding is the only error, what conservative interval contains the average velocity?",
    "explain": "Each endpoint can differ from the indicated position by up to 2 μm. An indicated 8 μm change allows a true change bounded by 4 and 12 μm. Dividing by 5 ms gives 0.8 to 2.4 mm/s."
  },
  {
    "week": "04",
    "book": "giancoli",
    "section": "19–6",
    "page": 540,
    "end": 541,
    "viewer": 561,
    "focus": "Follow the residual voltage on a capacitor after a switch changes state. The preceding channel supplies the initial condition for a multiplexed reading.",
    "ask": "Two identical trials switch a sample capacitor onto the same steady 1.0 V channel for exactly three RC time constants. It starts at 0 V in one trial and 3 V in the other. With ideal switches and no other errors, what spread in the two readings comes from channel history alone?",
    "explain": "The common 1.0 V target cancels when the two exponential responses are subtracted. Their original 3 V difference shrinks to 3e⁻³ V, about 149 mV. Waiting the same time on both trials does not equalize their starting states."
  },
  {
    "week": "05",
    "book": "nise",
    "section": "10.12",
    "page": 586,
    "end": 587,
    "viewer": 606,
    "focus": "Distinguish a common data delay from an offset between acquisition times. Pairing signals by packet arrival can create a false mechanical lag.",
    "ask": "Torque and speed vary as 50 Hz sinusoids with zero true phase difference. Two synchronized channels resolve both waveforms accurately. A display aligns packets by arrival and shows speed 27° behind torque. The only timing error is a fixed difference in transport delay of less than 5 ms. How much later do the speed data arrive?",
    "explain": "Each cycle lasts 20 ms. A lag of 27/360 of a cycle means 1.5 ms of additional delay. The bound rules out other delays separated by a whole cycle."
  },
  {
    "week": "06",
    "book": "nise",
    "section": "2.8",
    "page": 79,
    "end": 79,
    "viewer": 99,
    "focus": "Use all terms of the armature voltage balance. A current sample tells you the torque at that instant, even while the current is changing.",
    "ask": "A motor draws +3 A with 2 Ω resistance and 4 mH inductance. Its positive back emf is 9 V and the drive applies +13 V in the same reference direction. Is the instantaneous positive torque increasing or decreasing if the torque constant is positive and fixed?",
    "explain": "The resistive drop and back emf total 15 V, leaving −2 V across the inductance. The current slope is −2/0.004 = −500 A/s. Torque is still positive but decreasing."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "17–9",
    "page": 486,
    "end": 486,
    "viewer": 507,
    "focus": "Track changes in capacitor energy across a sequence of braking and motoring events. A voltage limit leaves a different energy allowance at each starting voltage.",
    "ask": "An ideal 2 mF drive capacitor begins at 30 V. Two braking pulses return 0.22 J each, and a motor draws 0.10 J between them. No other path exchanges energy. Is a 35 V ceiling respected throughout if each event transfers energy in only one direction?",
    "explain": "The initial energy is 0.900 J and the ceiling permits 1.225 J. After the first pulse, the draw and the second pulse, the successive energies are 1.120, 1.020 and 1.240 J. The last pulse exceeds the allowance by 0.015 J."
  },
  {
    "week": "08",
    "book": "nise",
    "section": "2.7",
    "page": 74,
    "end": 75,
    "viewer": 94,
    "focus": "Reflect inertia to the motor and then update the acceleration at that same shaft. A reduction changes both factors in the torque demand.",
    "ask": "An ideal massless reduction spins a motor r times as fast as a table. Motor and table inertias are 0.020 and 0.180 kg·m². The table must accelerate at 5 rad/s² without resisting torque. Which of r = 2 and r = 4 needs less motor torque?",
    "explain": "The motor must accelerate its rotor at 5r and supply the table torque through the reduction. Its demand is 0.020 × 5r + 0.180 × 5/r in N·m. At r = 2 the two terms give 0.200 + 0.450 = 0.650 N·m. At r = 4 the rotor costs an extra 0.200 N·m, but the table saves 0.225 N·m, leaving 0.625 N·m."
  },
  {
    "week": "09",
    "book": "nise",
    "section": "2.10",
    "page": 87,
    "end": 87,
    "viewer": 107,
    "focus": "Distinguish the interval of lost motion on reversal from deformation under load. Compare observations at different forces referred to the same coordinate.",
    "ask": "A screw drive unloads from +F to −F on reversal. Lost travel at the carriage is modeled as a fixed clearance plus twice the elastic deflection F/k. Tests give lost travels of 32 μm at 50 N and 56 μm at 150 N. How much should be attributed to clearance?",
    "explain": "The change in lost travel is 24 μm over 100 N, giving a slope of 0.24 μm/N. At 50 N the elastic part therefore contributes 12 μm. Extrapolating to zero load leaves 20 μm of clearance."
  },
  {
    "week": "10",
    "book": "nise",
    "section": "13.11",
    "page": 746,
    "end": 747,
    "viewer": 766,
    "focus": "Separate samples already in memory from values a software controller must predict. That distinction affects when a computed command can be applied.",
    "ask": "A servo estimates velocity at tick k by subtracting position at k − 1 from position at k + 1 and dividing by twice the sample period. Measurements arrive exactly every 2 ms. With no predictor and negligible arithmetic time, what minimum delay relative to tick k must the tracking budget include?",
    "explain": "The centered estimate at k requires the next position, so it first exists 2 ms later. An implementation using only the current sample and the previous two can compute the centered estimate for k − 1. Assigning it the current timestamp would hide one tick of delay."
  },
  {
    "week": "11",
    "book": "nise",
    "section": "13.2",
    "page": 714,
    "end": 714,
    "viewer": 734,
    "focus": "Locate the continuous command between two steps of a held reference. A moving target may gain ground even if every sampled value is reproduced exactly.",
    "ask": "A reference starts from rest at t = 0 with constant acceleration 4 m/s². Beginning at t = 0 a controller samples the exact position every 10 ms and holds each value until the next sample. Just before the update at 50 ms, how far behind the continuous reference is the held position?",
    "explain": "The held value still belongs to 40 ms. The position gain over that interval approaches 2(0.05² − 0.04²) m = 1.8 mm. Using the final speed for the whole interval would give 2.0 mm."
  },
  {
    "week": "12",
    "book": "giancoli",
    "section": "2–5",
    "page": 28,
    "end": 29,
    "viewer": 49,
    "focus": "Use constant-acceleration motion to compare the stop position with the coordinate captured at a reference edge. A stopping offset can depend on search speed.",
    "ask": "A simulated stage assigns zero at rest after braking immediately from the same reference edge each run. It approaches in the positive direction at either 40 or 60 mm/s and decelerates uniformly at 500 mm/s². How far apart are the two physical positions it calls zero?",
    "explain": "Stopping distance is speed squared divided by twice the deceleration magnitude. The stops are 1.6 and 3.6 mm past the edge, shifting the origin by 2.0 mm. Saving the edge coordinate separately would preserve the same datum."
  },
  {
    "week": "13",
    "book": "nise",
    "section": "12.6",
    "page": 675,
    "end": 675,
    "viewer": 695,
    "focus": "Treat two unknown calibration errors as constant states. Decide whether another sample adds an independent equation or repeats the same information.",
    "ask": "An unloaded slide is stationary. Two position sensors have unknown constant biases a and b in micrometers. Only their difference a − b = 14 μm is recorded, identically on 200 samples. Can these records identify a unique correction for the first sensor?",
    "explain": "Every row of the measurement system is (1, −1), so its rank remains one. Biases (14, 0) and (0, −14) μm both fit the full record. A separate reference measurement could distinguish them."
  },
  {
    "week": "14",
    "book": "nise",
    "section": "1.5",
    "page": 18,
    "end": 18,
    "viewer": 38,
    "focus": "Look for changes in component values that can move a subsystem outside its tested operating range. Verify the required motion at the specified operating condition.",
    "ask": "A stage needs a steady 4 A at a speed giving 12 V back emf. The drive can supply up to 19 V and 5 A. The winding resistance rises from 1.5 Ω to 1.9 Ω during a long run. With no other voltage drops, can the warm stage sustain the same demand?",
    "explain": "The cold motor needs 12 + 4 × 1.5 = 18 V. Hot, it needs 19.6 V and the drive can sustain only (19 − 12)/1.9 ≈ 3.68 A at this speed. The current rating alone would miss the voltage shortfall."
  }
] satisfies ReadingCheck[]
