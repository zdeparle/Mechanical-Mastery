import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "kreyszig",
    "section": "1.2",
    "page": 10,
    "end": 11,
    "viewer": 36,
    "focus": "Follow the time of each slope evaluation in Euler’s method. Check what a zero sample can tell you about the rest of the step.",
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
    "ask": "A temperature offset y obeys dy/dt = −0.2y with time in seconds. Writing Y for its numerical value in kelvin, an analyst integrates to ln Y = −0.2t + C and rejects offsets starting at −3 K or 0 K. Is either initial offset impossible?",
    "explain": "Both are possible. For a nonzero start, integrate using ln ∣Y∣ and restore the sign. The negative start gives y = −3 exp(−0.2t) K. The zero start stays at zero and was lost when dividing by the unknown."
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
    "focus": "Compare the phases of force, velocity and displacement in a steady harmonic response. Separate terms in phase with velocity from those a quarter-cycle away.",
    "ask": "A 2 kg stage on a linear spring and viscous damper has steady velocity 0.32 cos(8t) m/s under the sole drive 6.4 cos(8t) N, with t in seconds. Could the spring stiffness be 100 N/m, and what damping coefficient is consistent with the record?",
    "explain": "The oscillatory displacement is 0.040 sin(8t) m and acceleration is −2.56 sin(8t) m/s². No sine term appears in the force, so stiffness must be 2(8²) = 128 N/m. The stated spring fails that check. The cosine terms give c = 6.4/0.32 = 20 N·s/m."
  },
  {
    "week": "06",
    "book": "kreyszig",
    "section": "6.3",
    "page": 219,
    "end": 220,
    "viewer": 245,
    "focus": "Read the time origin of each delayed term. Look at the whole command after the second switch, when both terms are active.",
    "ask": "A dimensionless drive command must rise as t from 0 to 2, then drop to zero and stay there. A controller uses the transform (1 − exp(−2s))/s². In normalized time, what persistent command error does that leave, and which term removes it?",
    "explain": "The inverse is t until the second ramp begins at 2. After that it equals t − (t − 2) = 2, a constant excess. Subtract a delayed step of height 2, equivalent to subtracting 2 exp(−2s)/s from the transform."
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
    "focus": "In a weighted projection, track both the numerator and the squared length of the mode. A change in normalization can look like a change in amplitude.",
    "ask": "In a weighted modal fit, a displacement record f has weighted inner product 12 mm with dimensionless shape X. The weighted squared norm of X is 3. A report doubles X at every point, keeping the same data and weight. How should the fitted coefficient and reconstructed displacement change?",
    "explain": "The original coefficient is 12/3 = 4 mm. Doubling X doubles the numerator to 24 mm and quadruples the denominator to 12. The coefficient falls to 2 mm, but the reconstructed contribution remains (2 mm)(2X) = (4 mm)X everywhere."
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
    "focus": "Separate the spatial and temporal predictions of one heat mode. Test each against the records at equal time intervals.",
    "ask": "A uniform rod has insulated sides, fixed equal end temperatures, constant diffusivity and no sources. A model predicts only the first sine mode above the end temperature. At 0, 1 and 2 min the midpoint excesses are 12, 9 and 6 K. At 1 min the excess one sixth of the way along the rod is 4.5 K. Can all four readings be exact?",
    "explain": "The spatial ratio works. At one sixth of the length the shape is sin(π/6) = 1/2 of its midpoint value, giving 4.5 K at 1 min. But a single mode decays by the same factor each minute. The first factor 9/12 predicts 6.75 K at 2 min, contradicting 6 K."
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
