import figures from '../figures/measure/11'
import type { Week } from '../types'

export default {
  figures,
  id: '11',
  title: 'Displacement, speed and acceleration',

  question:
    'An encoder shows steady shaft speed while a vibration record contains a strong line at three times the shaft frequency. Do displacement and acceleration support the same motion?',
  goals: [
    'Convert signed quadrature counts to angle, travel and average speed.',
    'Compare a fixed count gate with the timing of a fixed number of transitions.',
    'Reconcile harmonic motion measured by displacement and acceleration channels while accounting for mounting and bias.',
  ],
  needs: [
    'Differentiate a sinusoidal displacement twice and distinguish peak from RMS.',
    'Convert revolutions per minute to hertz and linear lead per turn to displacement.',
  ],
  onPaper: {
    after:"Choose how to estimate speed",
    title:"Can the counter tell which way the shaft turned?",
    ask:"A decoder gives 1000 counts per revolution. Its register wraps from 4095 to 0 in the positive direction and back in reverse. It reads 3900 then 135 across 50.0 ms. The magnitude of the true net count is at most 750 for this gate. Recover the mean signed rate in rpm. If the same readings span 300 ms with a 4500-count bound, what net changes are possible? Assume no missed edges.",
    steps:[
      {text:"Ordinary subtraction gives −3765. Every wrap changes the unwrapped answer by one full register length, so the readings identify a family of possible net changes.",
        math:"\\Delta c=135-3900+4096k,\\qquad k\\in\\mathbb Z"},
      {text:"Only k = 1 gives a count within the short-gate bound. The net change is +331 counts, which estimates a positive mean rate.",
        math:"\\bar n=\\frac{60(331)}{1000(0.0500)}=397.2\\ \\mathrm{rpm}"},
      {text:"The longer gate admits −3765, +331 and +4427 counts. Either net direction is possible, even though the register readings did not change."},
    ],
    verify:"A symmetric integer bound of 2047 counts or less guarantees at most one candidate for any pair of readings. At 2048 counts the two changes +2048 and −2048 end at the same register value. Even a unique net change cannot exclude a reversal within the gate.",
  },
  sections: [
    {
      title: 'Establish the mechanical meaning of one count',
      steps: [
        {
          text: 'An incremental encoder provides two repeating logic signals A and B separated by about a quarter-cycle. Specify which signal leads for positive motion. With a stated cycle count L per revolution on channel A, a decoder using all transitions of both channels gives C = 4L signed counts per revolution.',
        },
        {
          text: 'Check whether the data sheet already gives decoded counts. Multiplying an already decoded number by four introduces a factor-of-four scale error. For a directly coupled screw with lead h per revolution and no backlash or slip, a signed count change Δc gives angle and travel.',
          math: String.raw`\Delta\theta=\frac{2\pi\Delta c}{C},\qquad \Delta x=\frac{h\Delta c}{C}`,
        },
        {
          text: 'An incremental record needs a known origin for absolute position. A single index pulse can mark a reference within each turn. It cannot by itself distinguish all turns after a power interruption. Confirm the origin, counter width and handling of rollover before interpreting long travel.',
        },
        {
          text: 'A change in both A and B between consecutive observed states is ambiguous under ordinary quadrature decoding. Preserve the transition record or error flag. Missing a reversal can corrupt both cumulative travel and a speed estimate.',
        },
      ],
    },
    {
      title: 'Choose how to estimate speed',
      steps: [
        {
          text: 'Counting signed transitions during a fixed gate Δt gives the mean angular velocity. With no reversals its magnitude is the mean speed. With reversals, sum the unsigned count increments to estimate distance in turns before dividing by the gate duration. The change in reported speed corresponding to one count is 60/(CΔt) rpm. At low speed, few counts arrive per gate. A longer gate improves this increment while reducing temporal detail.',
          math: String.raw`n_{\rm rpm}=\frac{60\Delta c}{C\Delta t}`,
        },
        {
          text: 'For steady one-direction rotation another method times M count intervals. The magnitude is 60M/(CΔt) rpm. The interval starts and ends on transitions, so M intervals require M + 1 timestamps. A small timing error changes the magnitude in proportion to its fractional error in elapsed time.',
        },
        {
          text: 'At low speed the elapsed time per edge is long, which can make a fixed timer increment relatively small. Near standstill a new edge may never arrive. Define when an old speed estimate becomes stale. A zero net gate count could also conceal a reversal.',
        },
        {
          text: 'Predict the speed increment per count for three gate lengths with the same decoder. Results are in rpm.',
          program: {
            source: `counts = 1200
gates = [0.01, 0.05, 0.25]
print([round(60/(counts*t), 3) for t in gates])`,
            output: '[5.0, 1.0, 0.2]',
            explain:
              'Each fivefold increase in gate duration divides the speed increment by five, at the cost of averaging over a fivefold longer time. A brief speed change can be hard to see in the longest gate.',
          },
        },
      ],
    },
    {
      title: 'Compare motion at the same frequency and location',
      steps: [
        {
          text: 'For one harmonic displacement x(t) = Xcos(ωt + φ), velocity leads displacement by 90° and acceleration is opposite in phase. Use angular frequency in radians per second. Compare RMS with RMS or peak with peak.',
          math: String.raw`a(t)=-\omega^2x(t),\qquad X_{\rm pk}=\frac{\sqrt2\,a_{\rm rms}}{(2\pi f)^2}`,
        },
        {
          text: 'For an accelerometer with known response magnitude M at this frequency, divide the indicated amplitude by M first. Verify axis, mounting stiffness and sign. A displacement probe may measure relative motion to a moving reference, while the inertial acceleration includes reference motion.',
        },
        {
          text: 'An attached accelerometer adds mass. In a one-mode approximation with unchanged stiffness, a sensor mass mₛ at the coordinate defining modal mass m shifts the natural frequency by a factor √[m/(m + mₛ)]. A flexible mount can introduce another resonance.',
        },
        {
          text: 'Converting an entire acceleration record to displacement by integration needs initial conditions and a defined gravity correction. A constant acceleration error b alone creates a displacement error bt²/2 from zero initial error. A single harmonic comparison avoids claiming information about unknown position offsets.',
        },
      ],
    },
    {title:'What if the displacement probe’s reference moves?',steps:[
      {text:'A 40 Hz probe reports housing displacement relative to its bracket, 60 μm peak. The bracket itself moves 20 μm peak along the same axis and leads that reading by 90°. Assume synchronized sinusoidal records with flat calibrated responses. An inertial accelerometer is attached at the housing point.'},
      {text:'The probe reports housing minus bracket. Add bracket motion back using the measured phase. Take the probe reading as the real axis.',
        math:'X_{\\rm housing}=60+j20\\quad(\\mathrm{\\mu m}),\\qquad |X_{\\rm housing}|=\\sqrt{60^2+20^2}\\approx63.25\\ \\mathrm{\\mu m}'},
      {text:'Differentiate the absolute displacement twice and convert peak to RMS. The minus sign on the acceleration phasor matters for a phase comparison.',
        math:'A=-\\omega^2X_{\\rm housing},\\qquad a_{\\rm rms}=\\frac{[2\\pi(40)]^2|X_{\\rm housing}|}{\\sqrt2}\\approx2.825\\ \\mathrm{m/s^2}'},
      {text:'Using just the 60 μm relative signal gives 2.680 m/s². A difference of this size can arise solely from the reference motion, even when both instruments are accurate.'}
    ]},
  ],
  worked: [
    {
      title: 'Interpret a reversal on a screw',
      prompt:
        'An encoder has 500 cycles per revolution on channel A and uses four transitions per cycle. It drives a screw directly with lead 8 mm per revolution. Starting from zero, the record gains 750 counts then loses 250. Assume no lost motion. Find final position and total distance.',
      steps: [
        {
          text: 'There are 2000 counts per turn, or 0.004 mm per count. The forward motion covers 3 mm and the reverse motion covers 1 mm.',
        },
        { text: 'Final position is +2 mm. Total distance is 3 + 1 = 4 mm.' },
      ],
      check: 'The final count alone would preserve position but lose the distance spent on the reversal.',
    },
    {
      title: 'Time several edges at low speed',
      prompt:
        'A decoder yields 600 counts per revolution. At steady positive rotation, 11 consecutive edge timestamps span 0.2500 s. The elapsed-time error is bounded by 0.0001 s. Estimate rpm and its first-order timing error bound.',
      steps: [
        {
          text: 'There are ten intervals. In one quarter-second the shaft travels 10/600 of a turn. The average speed is 60·10/(600·0.25) = 4 rpm.',
        },
        {
          text: 'The fractional timing bound is 0.0001/0.25 = 0.0004. Multiplying by speed gives about 0.0016 rpm.',
        },
      ],
      check:
        'A fixed 0.25 s gate would give a 0.4 rpm step per count. This timing bound treats every count interval as an equal angle. Pitch variation changes that angle, and speed ripple can make a gate average unrepresentative of the instantaneous speed.',
    },
    {
      title: 'Check a transverse displacement channel',
      prompt:
        'A stationary reference probe measures 0.10 mm peak transverse motion at 25 Hz on a body. Find the peak acceleration at the same point along the same axis, assuming a single sinusoid.',
      steps: [
        {
          text: 'The displacement amplitude is 10⁻⁴ m and angular frequency is 50π rad/s. The peak acceleration is (50π)²·10⁻⁴ ≈ 2.467 m/s².',
        },
        {
          text: 'At maximum positive displacement the acceleration is negative with that magnitude. At the mean position the acceleration passes through zero.',
        },
      ],
      check: 'Doubling frequency with the same displacement would multiply acceleration by four.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed travel',
      unit: 'mm',
      value: -1.5,
      abs: 0.0005,
      slips: [
        {
          value: -6,
          feedback:
            'The given 400 is the number of cycles on one channel. The decoder uses four counts per cycle.',
        },
      ],
      prompt:
        'A screw with 6 mm lead carries an encoder giving 400 A-channel cycles per turn and four decoded counts per cycle. Positive counts mean positive travel. What travel corresponds to −400 counts, with no backlash?',
      hint: 'Determine the decoded count per complete revolution before finding the fraction of a turn.',
      solution: [{ text: 'A turn is 1600 counts. The change is −400/1600 = −0.25 turn, or −1.5 mm.' }],
      check: 'Four such moves would total one negative turn.',
    },
    {
      kind: 'choice',
      prompt:
        'A counter records a net change of zero over 100 ms. A mechanism can move in either direction. Which conclusion follows from that net count alone?',
      hint: 'Compare a stop with a forward move immediately followed by an equal reverse move.',
      options: [
        {
          text: 'The mechanism was stationary throughout.',
          feedback: 'Reversals can yield zero net change.',
        },
        {
          text: 'Its intermediate travel is unknown.',
          feedback: 'The gate endpoints alone cannot determine distance traveled.',
        },
        {
          text: 'The encoder necessarily missed pulses.',
          feedback: 'An accurate record can also have zero net count.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'A zero endpoint difference constrains signed travel at count resolution. It cannot rule out motion within a count or deeper excursions returning to the same count.',
        },
      ],
      check: 'Individual transition times and direction provide evidence about the hidden path.',
    },
    {
      kind: 'number',
      label: 'Gate speed',
      unit: 'rpm',
      value: 45,
      abs: 0.005,
      slips: [{ value: 0.75, feedback: 'That is the speed in turns per second. Multiply by 60 for rpm.' }],
      prompt:
        'During steady forward rotation a 0.20 s gate contains +90 signed counts from a decoder specified at 600 counts per revolution. Find average speed in rpm.',
      hint: 'The decoder rating already includes any edge multiplication.',
      solution: [
        {
          text: 'The gate covers 90/600 = 0.15 revolution in 0.20 s, or 0.75 revolution per second. This is 45 rpm.',
        },
      ],
      check: 'At that speed a one-second gate would contain 450 counts.',
    },
    {
      kind: 'choice',
      prompt:
        'Adding an accelerometer to a one-mode fixture increases the effective modal mass by 10% at the reference coordinate. Modal stiffness stays fixed. What is the ratio of loaded to original undamped natural frequency?',
      hint: 'Start with the square root of stiffness divided by mass.',
      options: [
        { text: '1.10', feedback: 'Increasing inertia at fixed stiffness lowers the mode frequency.' },
        { text: '1/1.10', feedback: 'The squared frequency follows the inverse mass ratio.' },
        { text: '1/√1.10', feedback: 'Taking the square root gives about 0.953.' },
      ],
      correct: 2,
      solution: [{ text: 'Divide √[k/(1.10m)] by √(k/m). The fixture frequency decreases by about 4.65%.' }],
      check: 'A negligible attached mass makes the ratio tend to one.',
    },
    {
      kind: 'number',
      label: 'Position error',
      unit: 'mm',
      value: 10,
      abs: 0.005,
      slips: [
        { value: 20, feedback: 'Integrating a constant acceleration twice introduces a factor of one half.' },
      ],
      prompt:
        'An acceleration record has constant bias +0.005 m/s². Initial position and velocity errors are zero. Find the signed position error after integrating for 2 s, in millimeters.',
      hint: 'Velocity error grows linearly from zero. Integrate the area under that line.',
      solution: [{ text: 'The displacement error is 0.5·0.005·2² = 0.010 m, or +10 mm.' }],
      check: 'The final velocity error is 0.010 m/s and its interval mean is 0.005 m/s.',
    },
  ],
  assignment: {
    title: 'Match a housing vibration to shaft rotation',
    brief:
      'A synthetic encoder has 600 cycles per turn and four counts per cycle. A 0.50 s gate contains 24000 positive counts at steady rotation. A stationary-reference probe measures 20.0 μm peak housing displacement at three cycles per shaft turn. On the same axis and point a simultaneous accelerometer reads 1.90 m/s² RMS for that line. Its indicated-to-true magnitude ratio is 0.950 there. Assume a sinusoid and negligible mass loading.',
    deliverables: [
      'Find shaft speed, vibration frequency and predicted true peak and RMS acceleration.',
      'Correct the acceleration reading and infer peak displacement. Apply a comparison screen of at most 2% absolute difference relative to the probe.',
      'Specify a phase comparison and one independent check required before assigning a mechanical cause to this line.',
    ],
    review: [
      {
        text: 'The gate contains ten turns in 0.50 s. Speed is 1200 rpm or 20 turns per second. The line is at 60 Hz. True acceleration is about 2.842 m/s² peak and 2.010 m/s² RMS.',
      },
      {
        text: 'Dividing 1.90 by 0.950 gives 2.00 m/s² RMS. Multiplying by √2 and dividing by (2π·60)² gives 19.901 μm peak. The difference is about −0.493% of the probe reading, passing the stated screen.',
      },
      {
        text: 'After accounting for reference motion, axis sign, timing and channel phase, expect acceleration opposite in phase to displacement. Compare synthetic records at another steady speed to see whether the line follows shaft order or stays at a fixed frequency. Agreement at one speed alone cannot identify its source.',
      },
    ],
  },
  readings: [
    {
      title: 'NI 6614 manual · Quadrature encoders',
      url: 'https://docs-be.ni.com/bundle/ni-6614-feature/raw/resource/enus/374038a.pdf#page=58',
      lookFor: 'Compare X1, X2 and X4 decoding and locate the index-channel convention.',
    },
    {
      title: 'NI · Measuring vibration with accelerometers',
      url: 'https://www.ni.com/en/shop/data-acquisition/sensor-fundamentals/measuring-vibration-with-accelerometers.html',
      lookFor:
        'Identify which mounting and sensor characteristics affect a vibration reading and its usable bandwidth.',
    },
    {
      title: 'Åström and Murray · Transfer Functions',
      url: 'https://fbswiki.org/wiki/index.php/Transfer_Functions',
      lookFor:
        'Use the sinusoidal response of a linear instrument to interpret magnitude and phase corrections.',
    },
  ],
} satisfies Week
