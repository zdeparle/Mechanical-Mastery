import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "giancoli",
    "section": "2–8",
    "page": 39,
    "end": 39,
    "viewer": 60,
    "focus": "Compare the slope joining two recorded positions with the tangent at the end of that interval.",
    "ask": "A pick head starts from rest and travels 9 mm in 30 ms under constant acceleration. Its controller displays 0.30 m/s for that interval. Is the end speed below a 0.45 m/s limit?",
    "explain": "The display reports the secant slope, 0.009/0.030 = 0.30 m/s. With constant acceleration the mean is halfway between the initial and final speeds. The head finishes at 0.60 m/s and exceeds the limit."
  },
  {
    "week": "02",
    "book": "giancoli",
    "section": "3–8",
    "page": 65,
    "end": 65,
    "viewer": 86,
    "focus": "Attach a reference body to each velocity before combining measurements. A detector fixed to one moving body measures relative motion.",
    "ask": "A rail cart moves east at 1.6 m/s over the floor. A sensor bolted to it sees a marker on a parallel belt 0.90 m ahead, drifting west at 0.60 m/s relative to the cart. Both speeds stay constant. How far does the marker travel over the floor before the cart draws level?",
    "explain": "The marker travels east at 1.6 − 0.60 = 1.0 m/s over the floor. Closing the gap takes 0.90/0.60 = 1.5 s. The marker advances 1.5 m while the cart advances 2.4 m."
  },
  {
    "week": "03",
    "book": "giancoli",
    "section": "4–5",
    "page": 81,
    "end": 81,
    "viewer": 102,
    "focus": "Draw one force diagram for each side of a coupling. Locate the other member of each interaction pair on the body that feels it.",
    "ask": "Two carts on a level track are coupled by a taut inextensible link of negligible mass. A motor pulls the front 3 kg cart forward with 20 N. The rear cart has mass 2 kg. No other external horizontal force acts on the pair. Should a load cell in the link read 20 N as well?",
    "explain": "Both carts accelerate at 20/5 = 4 m/s². The link supplies the rear cart’s entire horizontal force of 2 × 4 = 8 N. The rear cart pulls back with that same 8 N, leaving 12 N net on the front cart."
  },
  {
    "week": "04",
    "book": "giancoli",
    "section": "5–3",
    "page": 115,
    "end": 116,
    "viewer": 136,
    "focus": "Locate the source of inward force on a level curve. Compare the friction required with the maximum available before assuming slip.",
    "ask": "A small sample sits on a level carousel. Static friction, with coefficient 0.35, supplies the only horizontal force. Compare separate trials at radii 0.18 m and 0.24 m, each at a steady 4 rad/s. With g = 9.8 m/s², can the sample stay fixed relative to the carousel in both trials?",
    "explain": "The friction budget allows an inward acceleration of 0.35 × 9.8 = 3.43 m/s². The requirement ω²r rises from 2.88 to 3.84 m/s². The first location holds but the proposed one exceeds the limit."
  },
  {
    "week": "05",
    "book": "giancoli",
    "section": "6–2",
    "page": 142,
    "end": 142,
    "viewer": 163,
    "focus": "Follow the direction of travel when converting a force trace to work. The return stroke may follow a different curve.",
    "ask": "An actuator compresses a pad by 10 mm with force rising linearly from zero to 60 N. On the return, the compressive force drops linearly from 60 to 0 N over the first 6 mm, then stays zero. How much work does the actuator deliver to the pad over the cycle?",
    "explain": "The forward triangle contributes 60(0.010)/2 = 0.30 J. On return the force still points inward while motion is outward, contributing −60(0.006)/2 = −0.18 J. The actuator supplies 0.12 J net even though displacement returns to zero."
  },
  {
    "week": "06",
    "book": "giancoli",
    "section": "6–4",
    "page": 148,
    "end": 148,
    "viewer": 169,
    "focus": "Identify the reference length used to define spring energy. A preload can move the beginning of a stroke away from that reference.",
    "ask": "A linear latch spring of stiffness 800 N/m already sits 15 mm short of its free length. A cam must compress it 10 mm more, slowly and without loss. Is 0.10 J available from the cam enough?",
    "explain": "The required rise in stored energy is 400(0.025² − 0.015²) = 0.16 J, above budget. The spring force averages 16 N over the added 10 mm. Counting just the new stroke from zero compression would give only 0.04 J."
  },
  {
    "week": "07",
    "book": "giancoli",
    "section": "7–3",
    "page": 176,
    "end": 177,
    "viewer": 197,
    "focus": "A rebound reverses one velocity in the momentum balance. Decide whose momentum is changing before assigning an impulse sign.",
    "ask": "A 0.20 kg shuttle moving right at 3 m/s hits a fixed stop and leaves moving left at 1 m/s. The stop supplies the only horizontal force. Could its force magnitude stay below 70 N throughout the 10 ms impact?",
    "explain": "Taking right as positive, the shuttle receives 0.20(−1 − 3) = −0.80 N·s. The force averages −80 N over the contact. Its peak magnitude must reach at least 80 N, already beyond the proposed limit."
  },
  {
    "week": "08",
    "book": "giancoli",
    "section": "8–5",
    "page": 208,
    "end": 208,
    "viewer": 229,
    "focus": "For a small mass on a rotor, distinguish how radius enters its torque from how radius enters its rotational inertia.",
    "ask": "A balancing fixture carries two equal 0.10 kg point masses opposite each other at radius 50 mm. A redesign puts them at 75 mm. At unchanged angular acceleration of 40 rad/s², how much extra drive torque is due to the masses alone?",
    "explain": "Their combined inertia increases by 2(0.10)(0.075² − 0.050²) = 0.000625 kg·m². Multiplying by 40 rad/s² gives 0.025 N·m extra. Opposite positions cancel the mass imbalance while both contributions to inertia add."
  },
  {
    "week": "09",
    "book": "giancoli",
    "section": "8–8",
    "page": 215,
    "end": 216,
    "viewer": 236,
    "focus": "Before applying angular momentum conservation, decide whether the motor torque is internal to the chosen system.",
    "ask": "An untethered instrument starts at rest. Its case and coaxial reaction wheel have inertias 0.12 and 0.03 kg·m² about their common axis. External torque is negligible. A motor spins the wheel at +50 rad/s relative to the case. What signed angular velocity does the case have in the original inertial frame?",
    "explain": "If the case turns at ω, the wheel turns at ω + 50 in the stationary frame. Zero total angular momentum requires 0.12ω + 0.03(ω + 50) = 0. The case turns at −10 rad/s, leaving the wheel at +40 rad/s."
  },
  {
    "week": "10",
    "book": "giancoli",
    "section": "9–5",
    "page": 241,
    "end": 241,
    "viewer": 262,
    "focus": "Read the elongation law in reverse to infer force from a common extension. State what in the fixture enforces that extension.",
    "ask": "Two straight rods of the same linear elastic material join rigid plates. Ideal guides prevent tilt but carry no axial force. Both rods start unstressed on stepped seats. Rod A has twice the area and three times the free length of B. How do they divide a 500 N axial pull?",
    "explain": "Both rods stretch by the same amount, so their forces scale as area divided by length. A carries two thirds as much as B. Their sum is 500 N, giving 200 N in A and 300 N in B."
  },
  {
    "week": "11",
    "book": "giancoli",
    "section": "5–7",
    "page": 123,
    "end": 123,
    "viewer": 144,
    "focus": "In the circular orbit balance, identify the combination of measured speed and orbital radius that belongs to the planet alone.",
    "ask": "Two small probes travel in circular orbits about one spherical planet under gravity alone. Their reported radii from its center are 12,000 km and 27,000 km. A log gives orbital speeds of 6.00 and 4.50 km/s respectively in the planet’s inertial frame. Can both records be exact?",
    "explain": "Balancing v²/r against GM/r² gives v²r = GM for each probe. The two records imply 432,000 and 546,750 km³/s² for the same planet, so they disagree. If the first record is right, the second speed at the stated radius should be 4.00 km/s."
  },
  {
    "week": "12",
    "book": "giancoli",
    "section": "11–2",
    "page": 296,
    "end": 296,
    "viewer": 317,
    "focus": "Follow the exchange between the spring and the moving mass in one lossless oscillation. Compare energy fractions with displacement fractions.",
    "ask": "A horizontal spring stage has amplitude 12 mm and maximum speed 0.50 m/s in ideal simple harmonic motion. At 7.2 mm from equilibrium, will a sensor that requires speed strictly below 0.40 m/s enable?",
    "explain": "The spring holds (7.2/12)² = 0.36 of the total energy. The remaining 0.64 is kinetic, so speed is √0.64 times its maximum, exactly 0.40 m/s. The strict threshold keeps the sensor off."
  },
  {
    "week": "13",
    "book": "giancoli",
    "section": "11–9",
    "page": 310,
    "end": 310,
    "viewer": 331,
    "focus": "Separate the intensity intercepted by a small detector from the total power crossing a sphere. The collecting area matters.",
    "ask": "A far-field acoustic monitor faces an isotropic point source of constant power in a lossless medium. It moves from 3 m to 9 m away. Its small collecting face stays normal to the arriving wave and doubles in area. What fraction of the former incident power reaches the face?",
    "explain": "The radius triples, so the same emitted power spreads over nine times the area. The doubled face intercepts 2/9 of its former power. This comparison assumes the face remains perpendicular to the wave direction."
  },
  {
    "week": "14",
    "book": "giancoli",
    "section": "12–6",
    "page": 341,
    "end": 342,
    "viewer": 362,
    "focus": "Identify which phase difference comes from travel and which comes from the source. Compare path differences in wavelengths at the frequency of interest.",
    "ask": "Two coherent 340 Hz sources emit in opposite phase. Their direct waves arrive at a microphone with equal pressure amplitudes along paths differing by 0.50 m. Ignore reflections. With sound speed 340 m/s, do the arrivals cancel or reinforce?",
    "explain": "The wavelength is 1.0 m, so the longer path adds a half-cycle delay. Together with the half-cycle source offset that leaves the arrivals in phase. Their pressure amplitudes add, giving reinforcement."
  }
] satisfies ReadingCheck[]
