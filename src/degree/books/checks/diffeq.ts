import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "kreyszig",
    "section": "1.2",
    "page": 10,
    "end": 11,
    "viewer": 36,
    "focus": "Follow the location of each slope evaluation in Euler’s method. A rate can change sign inside one step.",
    "ask": "A battery monitor integrates current I = 4 − 2t A, with t in seconds from 0 to 4. Positive current adds charge. Using two forward Euler steps of 2 s, will it correctly report zero net added charge?",
    "explain": "Euler samples 4 and 0 A at the left endpoints, predicting +8 C. The actual linear current has equal positive and negative triangular areas, so the net is zero. The second step misses the entire negative contribution."
  },
  {
    "week": "02",
    "book": "kreyszig",
    "section": "1.3",
    "page": 12,
    "end": 12,
    "viewer": 38,
    "focus": "Identify any factor involving the unknown that is divided out during separation. Check its zeros in the original equation.",
    "ask": "A temperature offset y in kelvin obeys dy/dt = −0.2y for t in seconds. An analyst writes ln y = −0.2t + C and rejects records starting at −3 K or 0 K. Is either initial offset impossible?",
    "explain": "Both are possible. For nonzero offsets integrate using ln ∣y∣ and restore the sign, giving y = −3 exp(−0.2t) K for the negative start. The zero start stays at zero and was lost when dividing by y."
  },
  {
    "week": "03",
    "book": "kreyszig",
    "section": "1.5",
    "page": 28,
    "end": 28,
    "viewer": 54,
    "focus": "Compare the homogeneous and forced versions of a linear balance. Consider what subtracting two runs removes.",
    "ask": "Two tanks obey dc/dt + 0.5c = f(t) with time in minutes and identical forcing. One starts 4 g/L above the other. Can that difference fall below 1 g/L in 3 min without knowing f(t)?",
    "explain": "Subtracting gives dΔ/dt = −0.5Δ. The difference after 3 min is 4 exp(−1.5) ≈ 0.89 g/L, below the threshold. The absolute concentrations still depend on the inlet history."
  },
  {
    "week": "04",
    "book": "kreyszig",
    "section": "2.4",
    "page": 65,
    "end": 65,
    "viewer": 91,
    "focus": "Read the root classification as a comparison among mass, damping and stiffness. Holding the damper fixed need not preserve the response type.",
    "ask": "A carriage has a 200 N/m spring and a 40 N·s/m viscous damper. Its mass increases from 2 to 3 kg. Under the linear free-motion model, does the larger carriage retain critical damping?",
    "explain": "Initially c² and 4mk both equal 1600 in consistent SI units. At 3 kg the latter rises to 2400, giving a negative discriminant. The same damper now gives underdamped motion."
  },
  {
    "week": "05",
    "book": "kreyszig",
    "section": "2.8",
    "page": 90,
    "end": 90,
    "viewer": 116,
    "focus": "Compare the displacement at the undamped natural frequency with the response to a constant force. A dashpot changes the comparison.",
    "ask": "A 2 kg stage has stiffness 128 N/m and viscous damping 20 N·s/m. A constant 6.4 N produces a static offset. Would a sinusoid of the same peak force at 8 rad/s necessarily produce a larger steady displacement amplitude?",
    "explain": "The static displacement is 6.4/128 = 0.050 m. At 8 rad/s, k − mω² vanishes and cω = 160 N/m, giving amplitude 6.4/160 = 0.040 m. Damping holds this response below the static deflection."
  },
  {
    "week": "06",
    "book": "kreyszig",
    "section": "6.3",
    "page": 219,
    "end": 220,
    "viewer": 245,
    "focus": "Follow which time origin belongs to the function inside a delayed step. Test the expression at the instant the switch closes.",
    "ask": "A speed command must stay zero until 3 s, then follow a clock already running at 2t mm/s for t in seconds. Does the Laplace expression exp(−3s) × 2/s² encode the requested command?",
    "explain": "That expression starts a fresh ramp at 3 s with value zero. The requested right-hand value is 6 mm/s. The delayed function must therefore include a 6 mm/s step, giving exp(−3s) × (2/s² + 6/s)."
  },
  {
    "week": "07",
    "book": "kreyszig",
    "section": "6.5",
    "page": 232,
    "end": 232,
    "viewer": 258,
    "focus": "In the convolution integral, mark where both factors are nonzero after one is shifted and reversed.",
    "ask": "A recorder outputs the integral of input power over the preceding 3 s, using zero for times before startup. Input is 5 W from t = 0 to 2 s and zero afterward. What should the recorder show at 4 s?",
    "explain": "At 4 s the integration window extends from 1 to 4 s. Only the interval from 1 to 2 s overlaps the power pulse. The recorder shows 5 J, half the energy of the pulse."
  },
  {
    "week": "08",
    "book": "kreyszig",
    "section": "4.3",
    "page": 141,
    "end": 141,
    "viewer": 167,
    "focus": "Compare modal amplitudes with the physical coordinates they combine to produce. One sensor can hide a mode that a second one reveals.",
    "ask": "A two-channel displacement in millimeters is the sum of (1, 2) exp(−t) and (2, −2) exp(−3t), with time in seconds. Which fixed multiple of the first reading should be added to the second to suppress only the slow mode?",
    "explain": "The slow contribution to the second reading is twice its contribution to the first. Use −2 times the first plus the second. The output becomes −6 exp(−3t) mm, retaining the fast motion."
  },
  {
    "week": "09",
    "book": "kreyszig",
    "section": "4.5",
    "page": 153,
    "end": 153,
    "viewer": 179,
    "focus": "Use linearization to test stability near an equilibrium. Separate a local conclusion from a prediction about a distant stop.",
    "ask": "A normalized positioning model has x′ = −2x + y² and y′ = y − y³. Does the steady state (0, 0) attract every sufficiently small disturbance just because the x term is restoring?",
    "explain": "At zero the Jacobian is diagonal with entries −2 and +1. These give a saddle with a growing direction. In fact a small positive y has y′ > 0, so the origin cannot attract every nearby state."
  },
  {
    "week": "10",
    "book": "kreyszig",
    "section": "5.1",
    "page": 169,
    "end": 169,
    "viewer": 195,
    "focus": "Track the index shift caused by a second derivative before matching powers in a series.",
    "ask": "A dimensionless guide profile solves y″ + 4y = 12x with initial height 2 and zero slope at x = 0. A local fit keeps only even powers because the tangent starts level. What is the first term this fit misses?",
    "explain": "Let a₂ and a₃ multiply the quadratic and cubic powers. The constant terms give 2a₂ + 8 = 0 and the linear terms give 6a₃ = 12. The first missing term is 2x³, even though the initial slope vanishes."
  },
  {
    "week": "11",
    "book": "kreyszig",
    "section": "11.5",
    "page": 501,
    "end": 501,
    "viewer": 527,
    "focus": "Notice the weight in the orthogonality relation. A sensor array may average uniformly where the differential operator does not.",
    "ask": "Two modes of a regular Sturm–Liouville problem on 0 ≤ x ≤ 1 have different eigenvalues and weight 1 + x. The unweighted integral of their product is 0.12. What must the integral of x times their product be?",
    "explain": "The integral of the product multiplied by 1 + x must be zero. Splitting the weight gives 0.12 plus the requested integral, so the latter is −0.12. The nonzero uniform reading alone does not refute orthogonality."
  },
  {
    "week": "12",
    "book": "kreyszig",
    "section": "11.2",
    "page": 486,
    "end": 486,
    "viewer": 512,
    "focus": "Parity depends on the chosen time origin. Reconsider which Fourier coefficients vanish when the trigger shifts.",
    "ask": "A cam load is 8 + 3 cos(2πt/T) N. A new clock reads zero at old time T/4 and advances at the same rate. Can the new record still be represented exactly by a constant and cosine terms alone?",
    "explain": "The original time is the new time τ plus T/4. Substitution gives 8 − 3 sin(2πτ/T) N. The shifted fluctuation is odd about the new origin, so a sine term is required."
  },
  {
    "week": "13",
    "book": "kreyszig",
    "section": "12.6",
    "page": 560,
    "end": 561,
    "viewer": 586,
    "focus": "Trace the mode number into the time factor for diffusion in a uniform rod with fixed end temperatures.",
    "ask": "A rod with ends held at the same reference temperature has a first sine mode that halves in 8 min. Its third sine mode initially has amplitude 16 K. With the same constant diffusivity and no sources, how large is that amplitude after 8 min?",
    "explain": "The decay exponent scales with the square of mode number, so the third mode experiences nine halvings. Its amplitude becomes 16/512 = 0.03125 K. The higher spatial frequency smooths away much faster."
  },
  {
    "week": "14",
    "book": "kreyszig",
    "section": "12.4",
    "page": 554,
    "end": 555,
    "viewer": 580,
    "focus": "In a traveling-wave solution, distinguish a spatial slope from the transverse velocity of a point on the string.",
    "ask": "At an instant a string carries only a right-moving profile y = f(x − ct), with speed 12 m/s and no reflections. At one mark the slope ∂y/∂x is +0.025. Which direction and speed should an upward-positive motion sensor report there?",
    "explain": "Differentiating at fixed x gives ∂y/∂t = −c ∂y/∂x. The mark moves at −0.30 m/s, downward. The profile travels to the right while the material moves transversely."
  }
] satisfies ReadingCheck[]
