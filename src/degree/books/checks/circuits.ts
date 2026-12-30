import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "giancoli",
    "section": "18–5",
    "page": 511,
    "end": 511,
    "viewer": 532,
    "focus": "Trace the energy transferred per coulomb at each port of a converter. Compare the conservation law for energy with charge continuity in each loop.",
    "ask": "An isolated, lossless DC converter in steady operation draws 30 mA at 12 V. Its output holds 3 V. A reviewer insists that the load can draw only 30 mA because charge is conserved. What current is consistent with the model?",
    "explain": "The input supplies 0.36 W, so the output must deliver 0.36/3 = 0.12 A. Each loop has its own equal outgoing and returning currents. A coulomb at the output transfers only a quarter as much energy as one at the input."
  },
  {
    "week": "02",
    "book": "giancoli",
    "section": "19–2",
    "page": 528,
    "end": 529,
    "viewer": 549,
    "focus": "Use the end nodes to decide how branches share voltage. Look for a connection that carries no current even though its resistance is finite.",
    "ask": "An ideal 6 V supply feeds two parallel dividers. From positive to return their resistor pairs are 1 and 2 kΩ, and 3 and 6 kΩ. A 5 kΩ resistor is then connected between the midpoints. Does supply current rise?",
    "explain": "Both midpoints already sit at 4 V above return. The added resistor carries zero current, so the old voltages still satisfy every node balance. The supply continues to deliver 2 mA + 2/3 mA, even though the new path is available."
  },
  {
    "week": "03",
    "book": "giancoli",
    "section": "19–3",
    "page": 533,
    "end": 533,
    "viewer": 554,
    "focus": "Write a loop equation as well as a junction equation. Count how many independent conditions the two together impose.",
    "ask": "Two ideal 5 V sources with identical polarity are connected in parallel across a 1 kΩ load in a circuit model. An analyst assigns 2.5 mA to each source. Do the circuit laws force this division?",
    "explain": "The load draws 5 mA, which fixes the sum of the source currents. Traversing the source-only loop gives 5 − 5 = 0 V regardless of the split. Equal sharing is possible, but individual currents require more information such as branch resistances."
  },
  {
    "week": "04",
    "book": "giancoli",
    "section": "19–1",
    "page": 527,
    "end": 527,
    "viewer": 548,
    "focus": "Read the internal resistance model with a signed current arrow. Watch what becomes of the voltage drop when energy flows into the source.",
    "ask": "A DC port is modeled as a fixed 2.8 V ideal source in series with 12 Ω. At one instant 25 mA enters its positive terminal. A data check rejects terminal voltages above 2.8 V. Should this sample be rejected on that basis?",
    "explain": "Current flowing inward needs a terminal voltage 0.025 × 12 = 0.30 V above the source voltage. The expected reading is 3.10 V. The port absorbs 77.5 mW, of which 7.5 mW heats the resistor and 70 mW reaches the ideal source."
  },
  {
    "week": "05",
    "book": "giancoli",
    "section": "21–11",
    "page": 610,
    "end": 610,
    "viewer": 631,
    "focus": "Identify the state variable in the magnetic energy expression. Consider what a lossless exchange between two stores requires.",
    "ask": "A 40 mH coil reaches 0.50 A before a lossless transfer sends all its field energy into an initially empty capacitor. With the same capacitor, a second trial starts at 1.00 A. Does the peak capacitor voltage double or quadruple?",
    "explain": "Magnetic energy rises from 5 to 20 mJ. At transfer completion that equals half the capacitance times voltage squared. Four times the energy gives twice the voltage, so the peak doubles."
  },
  {
    "week": "06",
    "book": "giancoli",
    "section": "19–6",
    "page": 540,
    "end": 540,
    "viewer": 561,
    "focus": "Compare equal time intervals on a charging curve. Compare the voltage increment with the gap to the final value.",
    "ask": "An initially empty capacitor charges through one fixed resistor from an ideal 8 V step. Its voltage is 6 V at 12 ms and reportedly 7 V at 24 ms. Can a single constant RC time explain both exact readings?",
    "explain": "The gap to 8 V shrinks from 8 to 2 V in the first interval. It must shrink by the same factor of four in the second, leaving 0.5 V and predicting 7.5 V. Changing only the time constant cannot preserve the first point while fitting the second."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "21–15",
    "page": 616,
    "end": 616,
    "viewer": 637,
    "focus": "At series resonance, identify the quantity that reaches a minimum. Then examine each component voltage separately.",
    "ask": "A sinusoidal 2 V RMS source drives an ideal series RLC circuit at resonance. Total resistance is 4 Ω and the magnitude of each reactance is 20 Ω. A probe reads 10 V RMS across the capacitor. Is that compatible with the source?",
    "explain": "The net reactance vanishes, giving 0.50 A RMS. Each reactive element therefore has a 10 V RMS drop, but those two phasors oppose each other. The resistor alone accounts for the 2 V source phasor."
  },
  {
    "week": "08",
    "book": "giancoli",
    "section": "21–14",
    "page": 615,
    "end": 615,
    "viewer": 636,
    "focus": "Follow the phase factor in the average power of a series circuit. Consider how changing the resistance affects both that factor and the current.",
    "ask": "A fixed 24 V RMS sinusoidal supply drives a resistor in series with a lossless reactance of +12 Ω. Resistance rises from 6 to 12 Ω at unchanged frequency and reactance. Comparing steady states, a technician expects less heating because RMS current falls. Is that conclusion justified?",
    "explain": "The squared RMS current is 24²/(R² + 12²), so it falls from 3.2 to 2.0 A². Multiplying by the resistance gives 19.2 W initially and 24 W finally. The higher power factor more than offsets the decrease in current."
  },
  {
    "week": "09",
    "book": "nise",
    "section": "10.2",
    "page": 535,
    "end": 536,
    "viewer": 555,
    "focus": "Compare the straight-line magnitude approximation with the actual curve near the break frequency. Look for the effect of the constant term in the pole denominator.",
    "ask": "A single-pole low-pass filter has unity DC gain and corner frequency 50 Hz. Two steady sinusoidal tests use the same input amplitude. At 1000 Hz the output amplitude is 11.2% of its value at 100 Hz, to the nearest 0.1 percentage point. Does this contradict the single-pole model?",
    "explain": "A straight line falling 20 dB per decade predicts 10% between those frequencies. The exact amplitude at frequency f in hertz is proportional to 1/√(1 + (f/50)²). The measured ratio should therefore be √(5/401), about 11.2%. The lower test is close enough to the corner for the approximation to matter."
  },
  {
    "week": "10",
    "book": "giancoli",
    "section": "29–9",
    "page": 846,
    "end": 846,
    "viewer": 867,
    "focus": "Follow the conducting and blocking portions of a diode waveform. Pay attention to the interval over which a mean is taken.",
    "ask": "A repeating triangular source rises linearly from 0 to 2 V then falls linearly to 0 with no dwell. It drives a series diode and 1 kΩ resistor in the forward direction. With a constant 0.5 V drop when conducting and zero current otherwise, what is the full-cycle mean current?",
    "explain": "Current flows over three quarters of each ramp, reaching 1.5 mA at the peak. Its triangle has half the area of a rectangular pulse of that width and height. The full-cycle mean is 0.75 × 1.5/2 = 0.5625 mA."
  },
  {
    "week": "11",
    "book": "nise",
    "section": "2.4",
    "page": 57,
    "end": 58,
    "viewer": 77,
    "focus": "Follow the current balance at an ideal inverting input. Extend the calculation by giving the summing junction a second input path.",
    "ask": "An ideal op amp in linear operation has its noninverting input grounded. Its inverting input connects to +0.20 V through 10 kΩ, to an adjustable reference through 40 kΩ and to the output through 20 kΩ. Which reference voltage would null the output?",
    "explain": "At zero output both ends of the feedback resistor sit at ground potential. The +0.20 V path supplies 20 µA to the junction, so the reference path must remove 20 µA. It needs −0.80 V, with sign opposite the signal."
  },
  {
    "week": "12",
    "book": "giancoli",
    "section": "19–2",
    "page": 530,
    "end": 531,
    "viewer": 551,
    "focus": "Follow the current through series resistors to find the voltage at their junction. A bridge compares two such junctions against a common return.",
    "ask": "Two gauges on opposite faces of a bending strip form the upper and lower arms of a divider. Their initially equal resistances change by +0.2% and −0.2% respectively. The top rail is at +4 V and the bottom at zero. With no meter loading, what is the signed voltage of this midpoint minus that of an unchanged equal divider?",
    "explain": "The arm sum stays at twice the original resistance. The lower arm sets the fraction 0.998/2, giving 1.996 V against the reference midpoint of 2 V. The change is −4 mV, and reversing the bend reverses this sign."
  },
  {
    "week": "13",
    "book": "nise",
    "section": "13.2",
    "page": 712,
    "end": 713,
    "viewer": 732,
    "focus": "Separate the values captured by an ideal sampler from the continuous curve between them. Track the time origin of the sampling clock.",
    "ask": "An ideal input is high from the start of each 10 ms cycle until 1 ms into that cycle, then low. A synchronized sampler reads every 2 ms, beginning 1.5 ms after the first cycle starts. Will a longer record ever reveal a high, and what could you change while keeping the same rate?",
    "explain": "Within each cycle the samples fall at 1.5, 3.5, 5.5, 7.5 and 9.5 ms. The same five phases repeat forever and all miss the high interval. Starting instead at 0.5 ms captures one high per cycle with no increase in sample rate."
  },
  {
    "week": "14",
    "book": "giancoli",
    "section": "19–8",
    "page": 547,
    "end": 548,
    "viewer": 568,
    "focus": "Look for the input resistance of a measuring instrument in the circuit it measures. Decide whether an external calibration follows the same electrical path as the sensor.",
    "ask": "A load channel is calibrated by an ideal voltage source at the amplifier input. A linear cell then supplies 8 mV open circuit at 400 N through 1 kΩ output resistance. The amplifier input is 19 kΩ, with zero offset and no other errors. How would the ideal-source calibration report this load if scaled to the open-circuit sensitivity?",
    "explain": "The cell drives a divider, sending 8 × 19/20 = 7.6 mV to the amplifier. At 400 N per 8 mV the indication is 380 N. A calibration through the cell or a source with matching output resistance would expose the missing 20 N."
  }
] satisfies ReadingCheck[]
