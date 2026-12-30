import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "kreyszig",
    "section": "2.4",
    "page": 63,
    "end": 63,
    "viewer": 89,
    "focus": "Watch how static extension disappears from the linear equation of motion. Check what happens if a spring can pull but cannot push.",
    "ask": "A 2 kg fixture hangs from a tension-only spring of stiffness 4000 N/m. With g = 9.8 m/s² and negligible damping it is released from rest 6 mm below static equilibrium. Can the linear sinusoid describe a complete cycle?",
    "explain": "The equilibrium stretch is 19.6/4000 = 4.9 mm. A full sinusoid would put the fixture 6 mm above equilibrium at the top, requiring 1.1 mm of spring compression. The spring goes slack first, and gravity alone then governs motion until it takes up tension."
  },
  {
    "week": "02",
    "book": "kreyszig",
    "section": "2.4",
    "page": 67,
    "end": 67,
    "viewer": 93,
    "focus": "Follow both displacement and velocity through one damped period. Relate the repeating phase to energy stored in the spring and mass.",
    "ask": "In free motion of a linear underdamped mass and spring, two successive positive peaks measured from equilibrium are 10 and 8 mm. An energy log claims the same 20% reduction over this cycle. What fraction of the energy at the first peak has actually been dissipated?",
    "explain": "The velocity vanishes at both peaks. Spring energy scales with displacement squared, so 0.8² = 0.64 remains. The dissipated fraction is 36%, even though the amplitude fell by only 20%."
  },
  {
    "week": "03",
    "book": "nise",
    "section": "4.6",
    "page": 175,
    "end": 176,
    "viewer": 195,
    "focus": "Relate the first overshoot of a step response to the time between successive extrema. Test whether two measurements could arise from the same damping.",
    "ask": "A mass on a linear spring with viscous damping starts at rest in equilibrium. A force step produces 10% overshoot at the first peak, 0.25 s after the step. In a free test of the same system, consecutive positive peaks above equilibrium are 0.50 s apart, the second 10% of the first. Can both exact records be right?",
    "explain": "The first step peak is half a damped period after the step, so the timing agrees. Over that half-period the distance from the new equilibrium falls to 0.10 of its initial magnitude. A full period should leave 0.10² = 0.01 of the free peak, one tenth of the reported fraction."
  },
  {
    "week": "04",
    "book": "kreyszig",
    "section": "2.8",
    "page": 90,
    "end": 90,
    "viewer": 116,
    "focus": "Read the squared denominator of steady displacement as a function of squared forcing frequency. Look for symmetry on the correct axis.",
    "ask": "A mass on a linear spring with positive viscous damping has equal steady displacement amplitudes at 12 and 16 rad/s under sinusoidal forcing of the same nonzero amplitude. Where between those speeds should its displacement peak occur?",
    "explain": "For mass m, stiffness k and damping c, the squared denominator is (k − mu)² + c²u with u = ω². This upward-opening parabola takes equal values at u = 144 and 256, putting the minimum at u = 200. Displacement peaks at √200 ≈ 14.14 rad/s, a little above the arithmetic midpoint."
  },
  {
    "week": "05",
    "book": "nise",
    "section": "2.5",
    "page": 65,
    "end": 66,
    "viewer": 85,
    "focus": "Notice how an element between two moving points enters both equations. For a viscous mount, identify the speed that produces heat.",
    "ask": "A 200 N·s/m damper joins a table to its base. Their steady sinusoidal velocities have peak amplitudes 0.030 and 0.020 m/s at the same frequency, a quarter cycle apart. What average power must the damper dissipate?",
    "explain": "The relative velocity has squared peak 0.030² + 0.020² because the two signals are in quadrature. Its mean square is half that value, giving 200 × 0.0013/2 = 0.13 W. Subtracting peak magnitudes would describe in-phase motion."
  },
  {
    "week": "06",
    "book": "shigley",
    "section": "7–6",
    "page": 395,
    "end": 395,
    "viewer": 416,
    "focus": "Trace the path from eccentric mass to shaft deflection. Separate the rotating force from the response of the flexible support.",
    "ask": "A single unbalance U in kg·m supplies a rotating force of magnitude Uω² at angular speed ω in rad/s. A probe measures synchronous peak displacement of 12 µm at 100 rad/s and 24 µm at 200 rad/s. With fixed U, a linear support and no other excitation, how has the displacement amplitude per newton changed between steady runs?",
    "explain": "The rotating force is mass times eccentricity times speed squared, so its amplitude quadruples. The displacement only doubles. The magnitude of the displacement per newton is therefore half its former value, even as visible motion grows."
  },
  {
    "week": "07",
    "book": "kreyszig",
    "section": "6.4",
    "page": 225,
    "end": 226,
    "viewer": 251,
    "focus": "Look for the quantity kept finite as a pulse shrinks in duration. Ask what it takes for a brief opposing impulse to remove energy.",
    "ask": "A 2 kg oscillator passes through equilibrium at +0.30 m/s. An ideal instantaneous impulse of −1.50 N·s is applied there. Does this impulse reduce the energy of the motion?",
    "explain": "The velocity changes sign because the momentum goes from +0.60 to −0.90 kg·m/s. Kinetic energy rises from 0.090 to 0.2025 J, with no displacement change during the impulse. An opposing impulse larger than twice the initial momentum magnitude increases energy."
  },
  {
    "week": "08",
    "book": "kreyszig",
    "section": "11.3",
    "page": 492,
    "end": 492,
    "viewer": 518,
    "focus": "Follow each harmonic separately through a linear oscillator. Before ranking spectral peaks, identify which motion variable the probe measures.",
    "ask": "A steady periodic displacement contains a 10 Hz component of 1.0 mm peak and a 70 Hz component of 0.040 mm peak. A calibrated accelerometer shows the taller line at 70 Hz. Is that ordering consistent with the displacement record?",
    "explain": "Each time derivative multiplies the amplitude by angular frequency. For acceleration the high-to-low ratio is 0.040 × 7² = 1.96. The higher harmonic nearly doubles the acceleration amplitude despite its much smaller displacement."
  },
  {
    "week": "09",
    "book": "kreyszig",
    "section": "8.2",
    "page": 332,
    "end": 333,
    "viewer": 358,
    "focus": "Inspect how an assumed common oscillation reduces the two mass balances to an eigenvector condition. Pay attention to what stretches the coupling spring.",
    "ask": "Two slides of masses 2 and 3 kg have grounding springs of 288 and 432 N/m respectively. An ideal massless lever makes a third spring extend by x₁ − 2x₂ for signed slide motions x₁ and x₂ from equilibrium. With no damping, which motion keeps its natural frequency for every positive coupling stiffness, x₁ = x₂ or x₁ = 2x₂?",
    "explain": "Both grounding springs give stiffness divided by mass of 144 s⁻². If the first slide moves twice as far in phase, the third spring never stretches. Both slides therefore satisfy their own balances at 12 rad/s for any coupling stiffness. Equal travel stretches the extra spring, so it cannot preserve that free motion."
  },
  {
    "week": "10",
    "book": "nise",
    "section": "4.8",
    "page": 190,
    "end": 190,
    "viewer": 210,
    "focus": "Look at the canceled factor in a transfer function. Separate the motions of the structure from what a particular input and output can reveal.",
    "ask": "A linear structure has distinct undamped modes at 3 and 5 rad/s. For the same force input and zero initial motion, the displacement transfer to probe X has numerator s² + 9 and denominator (s² + 9)(s² + 25) in consistent units. A second probe Y retains the 3 rad/s pole. Can moving only the force input reveal that pole at X if the structure and ideal probes stay unchanged?",
    "explain": "At X the common factor cancels. Each simple mode contributes through the product of how strongly the force excites it and how strongly the probe senses it. Probe Y confirms that this force excites the 3 rad/s mode, so X has zero sensitivity to that mode. Moving the force cannot fix that blind spot."
  },
  {
    "week": "11",
    "book": "giancoli",
    "section": "11–3",
    "page": 298,
    "end": 298,
    "viewer": 319,
    "focus": "Read how spring stiffness and mass enter the period of an oscillator. Consider what its own balance requires when its support has zero harmonic displacement.",
    "ask": "A vertical auxiliary mass hangs from a spring attached to a harmonically driven machine. For ideal undamped cancellation at 40 rad/s the spring is tuned to that mass. Use g = 9.8 m/s². If the mass doubles and the spring is retuned, will gravity use more of the available static travel from the spring’s unstretched length?",
    "explain": "With the machine still in the harmonic response, spring stiffness must equal mass times 40². The static extension is therefore mg/k = 9.8/1600 m, 6.125 mm in either case. Added mass raises the static force but leaves the tuned extension unchanged."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "12.3",
    "page": 547,
    "end": 547,
    "viewer": 573,
    "focus": "Locate the nodes of a fixed-end string in a single mode. Test whether a point mass at such a node must add inertia to that motion.",
    "ask": "A uniform taut string of length L has both ends fixed. A small point mass is attached at L/3 without changing tension or geometry. For small transverse vibrations, neglect gravity, bending and damping. Can the original third mode still oscillate with its original shape and frequency?",
    "explain": "The mode is proportional to sin(3πx/L), zero at L/3. The added mass has no transverse acceleration, so it demands no jump in transverse force and the original smooth shape still works. Modes that move the attachment need a new calculation."
  },
  {
    "week": "13",
    "book": "kreyszig",
    "section": "21.7",
    "page": 942,
    "end": 943,
    "viewer": 968,
    "focus": "Read the centered time difference in the wave calculation. Apply the same three-time-level construction to one undamped mode at the stability boundary.",
    "ask": "At the limiting step of a centered oscillator calculation, each new displacement equals minus twice the current value minus the preceding value. A tiny startup error gives the first two samples as 0 and 1 µm instead of both zero. Does that error stay bounded?",
    "explain": "The next values are −2, +3 and −4 µm. Alternating the sign of every other sample turns the recurrence into a constant first difference, so the magnitude grows linearly. A repeated root of −1 leaves no margin for this startup error."
  },
  {
    "week": "14",
    "book": "shigley",
    "section": "7–6",
    "page": 397,
    "end": 398,
    "viewer": 418,
    "focus": "Follow the reciprocal-square sum used to estimate the first critical speed. Pay attention to which side of the actual speed that estimate lies on.",
    "ask": "In a linear model of a massless shaft carrying two disks, the first critical speeds with disk A alone and disk B alone are 3000 and 4000 rpm respectively. The drive sweeps up to 2500 rpm. Does the Dunkerley estimate alone prove that a synchronous crossing occurs?",
    "explain": "The reciprocal squares sum to 1/2400² when speeds are in rpm. The resulting 2400 rpm is a lower estimate for the combined first critical speed. The actual first critical speed could still lie above 2500 rpm, so the crossing needs a coupled calculation or other evidence."
  }
] satisfies ReadingCheck[]
