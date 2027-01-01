import {flux} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/09'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[flux],
  id: '09',
  title: 'Flux change, moving coils and back emf',

  question:
    'A moving-coil pickup generates a voltage proportional to velocity. What changes when you connect a lower-resistance recorder, and where does the electrical energy come from?',
  goals: [
    'Choose an oriented magnetic flux and predict signed emf from a changing field or geometry.',
    'Relate magnetic force on a moving conductor to motional emf and mechanical power.',
    'Predict electrical loading, damping and the difference between open-circuit emf and measured voltage.',
  ],
  needs: [
    'Integrate the normal component of a field over a surface.',
    'Apply a right-hand rule to current, force and loop normals.',
    'Use a resistive voltage divider and an energy balance.',
  ],
  sections: [
    {
      title: 'Choose the positive loop before differentiating',
      steps: [
        {
          text: 'Trace a positive direction around the loop. Curl the right-hand fingers along it. The thumb now gives the positive surface normal. Magnetic flux is the integral of the signed normal component of B over the spanning surface.',
        },
        {
          text: 'For N turns with identical flux Φ per turn, flux linkage is NΦ. Faraday’s law gives the emf counted along the chosen direction. One weber per second is one volt.',
          math: String.raw`\Phi=\int_S\mathbf B\cdot\mathbf n\,dA,\qquad \mathcal E=-\frac{d(N\Phi)}{dt}`,
        },
        {
          text: 'For a uniform field and a flat area Φ = BA cos θ with θ measured from the normal. A change in B, overlap area or orientation can change flux. A stationary loop with a large constant flux can have zero emf.',
        },
        {
          text: 'When two quantities change, keep both instantaneous rates. For one flat turn in a uniform field, increasing loop area and a weakening field can partly or exactly cancel. Take the angle rate in radians per second.',
          math: String.raw`\frac{d\Phi}{dt}=(A\dot B+B\dot A)\cos\theta-BA\dot\theta\sin\theta`,
        },
        {
          text: 'In a static nonuniform field, suppose the coil translates along x without turning. Its flux can be tabulated against position. The slope in webers per meter times the signed velocity in meters per second gives the rate in webers per second. Apply the winding count and the induction sign afterward.',
        },
        {
          text: 'The sign expresses Lenz’s law. In a closed passive resistive circuit the induced current produces a field opposing the change in linked flux. A decreasing positive flux induces a current tending to sustain it. An open circuit can still show a voltage with negligible current.',
        },
      ],
    },
    {
      title: 'Distinguish a moving loop from a changing field',
      steps: [
        {
          text: 'A time-dependent field can produce a circulating electric field around a stationary loop. In a conductor moving with local velocity u through a static magnetic field, the magnetic term u × B also acts on mobile charge.',
        },
        {
          text: 'For a moving conducting loop the force per unit charge around the circuit contains both effects. For smooth motion and well-defined fields, its integral equals minus the time derivative of flux through the moving loop.',
          math: String.raw`\mathcal E=\oint_{C(t)}(\mathbf E+\mathbf u\times\mathbf B)\cdot d\boldsymbol\ell`,
        },
        {
          text: 'For a straight bar with directed length vector ℓ moving uniformly through constant B, the motional emf from one end to the other is (u × B) · ℓ. Its magnitude is Bℓv when the velocity, field and bar are mutually perpendicular. If the bar lies along B, the emf is zero even when its velocity is perpendicular to both. A rigid closed loop translating entirely inside a uniform static B with constant orientation has canceling contributions around the loop.',
        },
        {
          text: 'In a rotary generator, a rotating normal changes the flux even if area and field stay fixed. For θ = Ωt and a consistent winding, the emf is NBAΩ sin(Ωt). Its magnitude is greatest when the flux passes through zero.',
        },
      ],
    },
    {
      title: 'Use the same coupling in each energy direction',
      steps: [
        {
          text: 'An ideal moving coil has a geometry-dependent coefficient K. With a consistent terminal polarity, the generated emf is Kv. In actuator operation define positive current i as entering the positive terminal. It gives force Ki. Equality of the numerical coefficients in SI follows by balancing mechanical and converted electrical power.',
        },
        {
          text: 'For an ideal generator driving a resistance R through winding resistance r, define positive load current as leaving the positive output terminal. Assume constant K and negligible coil inductance at the operating frequency.',
          math: String.raw`I=\frac{Kv}{R+r},\qquad V_R=IR,\qquad F_{\rm reaction}=-KI`,
        },
        {
          text: 'The generator current leaves the positive terminal, so i = −I in the actuator convention. Substitution gives F = −K²v/(R + r). Its sign reverses with velocity and its power is always nonpositive. Mechanical input power KIv is the sum I²R + I²r. A voltage measurement can therefore perturb the motion under study.',
        },
        {
          text: 'The coefficient K includes how the wire lies in the magnetic field. Using the entire length of a closed coil in a spatially uniform field would ignore the canceling segments. For example, two parallel active legs moving through opposite fields can contribute emfs of the same sign around a loop. Sum the signed contributions from the actual field regions.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A diminishing field',
      prompt:
        'A 120-turn coil has area 3 cm² per turn. A spatially uniform field along its chosen positive normal falls from 0.60 to 0.20 T in 0.040 s at a constant rate. Find the signed emf.',
      steps: [
        {
          text: 'Flux change per turn is 3 × 10⁻⁴(0.20 − 0.60) = −1.2 × 10⁻⁴ Wb. Multiply by 120 and divide by 0.040 s to obtain −0.36 Wb/s.',
        },
        {
          text: 'Faraday’s minus sign gives +0.36 V. The resulting current in a passive resistor would follow the positive loop direction.',
        },
      ],
      check: 'The induced field would point along the positive normal to oppose loss of positive flux.',
    },
    {
      title: 'A bar driven along conducting rails',
      prompt:
        'An ideal bar of length 0.20 m along y moves at +3 m/s along x through B = +0.50 T along z. Rails and a 2 Ω return resistor close the circuit. Ignore all other resistance and inductance. Find the bar’s polarity, the current magnitude and required mechanical input power.',
      steps: [
        {
          text: 'The vector u × B points along −y. Positive charge is driven toward the negative-y end. The motional emf is 0.50·0.20·3 = 0.30 V.',
        },
        {
          text: 'Current magnitude is 0.15 A, flowing along −y inside the bar. Its magnetic force points toward −x with magnitude 0.15·0.20·0.50 = 0.015 N.',
        },
        { text: 'An external drive holding the speed supplies 0.015·3 = 0.045 W.' },
      ],
      check: 'Resistive heating is 0.15²·2 = 0.045 W, matching mechanical power.',
    },
    {
      title: 'Read speed from a rotating coil',
      prompt:
        'A ten-turn coil of area 0.004 m² per turn rotates uniformly in a 0.25 T field. Its normal sweeps through positive and negative field alignment once per revolution. Open-circuit voltage amplitude is 1.5 V. Find the angular speed.',
      steps: [
        { text: 'The amplitude is NBAΩ, with NBA = 10·0.25·0.004 = 0.010 Wb of peak flux linkage.' },
        {
          text: 'Angular speed is 1.5/0.010 = 150 rad/s. One electrical cycle per turn gives a frequency of about 23.87 Hz.',
        },
      ],
      check: 'At a field-aligned orientation the voltage vanishes even though flux magnitude is maximal.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed emf',
      unit: 'mV',
      value: -50,
      abs: 0.005,
      slips: [
        {
          value: 50,
          feedback: 'The specified positive flux is growing, so emf around the positive loop is negative.',
        },
        { value: -1, feedback: 'Include all 50 turns in the flux linkage.' },
      ],
      prompt:
        'In a 50-turn coil the flux through each turn rises uniformly from 4 to 10 μWb over 6 ms, measured with the positive normal. Find signed emf along the positive winding direction.',
      hint: 'Compute the derivative of flux linkage in Wb/s.',
      solution: [
        {
          text: 'The change per turn is 6 μWb over 6 ms, or 0.001 Wb/s. Multiplying by −50 gives −0.050 V = −50 mV.',
        },
      ],
      check: 'The time integral of the emf is −300 μWb, the negative of the total linkage change.',
    },
    {
      kind: 'choice',
      prompt:
        'A rigid rectangular loop of one turn slides right at speed v. Its vertical sides have height h. A sharp vertical boundary separates static fields of magnitude B, out of the page on the left and into it on the right. Half the loop area lies on each side. What emf does this field induce, counting counterclockwise as positive?',
      hint:
        'During a short move, which signed flux is lost and which is gained? Treat both strips of swept area separately.',
      options: [
        {
          text: 'Zero because the signed flux cancels.',
          feedback:
            'The two fluxes cancel at one instant. Their sum keeps changing as the loop crosses the boundary.',
        },
        {
          text: '−2Bhv because inward flux grows.',
          feedback:
            'Counterclockwise makes outward flux positive. Its signed rate is negative, so Faraday’s minus sign gives positive emf.',
        },
        {
          text: '+2Bhv because both edges contribute.',
          feedback:
            'The loop loses positive flux and gains negative flux. Both changes drive a counterclockwise emf.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The positive normal points out of the page. In a short time Δt an area hv Δt leaves the outward field and an equal area enters the inward field.',
          math: String.raw`\Delta\Phi=-Bhv\,\Delta t-Bhv\,\Delta t`,
        },
        {
          text: 'The signed flux slopes downward even at the instant it crosses zero. The induced emf stays positive and constant while the two vertical sides occupy opposite fields.',
          math: String.raw`\mathcal E=-\frac{\Delta\Phi}{\Delta t}=+2Bhv`,
        },
      ],
      check:
        'The magnetic force per unit positive charge points up the right edge and down the left edge. Both directions follow the positive circuit.',
    },
    {
      kind: 'number',
      label: 'Peak emf',
      unit: 'V',
      value: 6,
      abs: 0.0005,
      slips: [
        { value: 0.06, feedback: 'The peak flux linkage still needs a multiplication by angular speed.' },
      ],
      prompt:
        'A coil with 100 turns and 20 cm² area per turn rotates at 100 rad/s so its normal angle to a 0.30 T field is θ = 100t. Find peak open-circuit emf.',
      hint: 'Differentiate NBA cos(Ωt) and retain the peak magnitude.',
      solution: [{ text: 'Area is 0.002 m². The product NBAΩ equals 100·0.30·0.002·100 = 6 V.' }],
      check: 'The 0.060 Wb peak linkage changes with an angular factor of 100 per second.',
    },
    {
      kind: 'number',
      label: 'Electrical damping',
      unit: 'N·s/m',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: 0.25,
          feedback: 'The coupling acts once in generating voltage and again in creating force.',
        },
      ],
      prompt:
        'An ideal velocity pickup has K = 8 V/(m/s) = 8 N/A. Its winding resistance is 12 Ω and load resistance 20 Ω. Neglect inductance. Find the positive equivalent damping coefficient.',
      hint: 'Relate speed to current through total series resistance, then current to opposing force.',
      solution: [{ text: 'Current per speed is 8/32. Multiplying by K again gives b = 64/32 = 2 N·s/m.' }],
      check: 'At 1 m/s the current is 0.25 A, reaction magnitude 2 N and electrical dissipation 2 W.',
    },
    {
      kind: 'choice',
      prompt:
        'A moving-coil generator at fixed speed has a constant positive open-circuit voltage and positive winding resistance. Connect a finite positive load resistance without changing the speed. What changes in steady operation?',
      hint: 'Distinguish internally generated emf from the terminal reading.',
      options: [
        {
          text: 'Terminal voltage falls and a resisting force appears.',
          feedback: 'Current produces a winding drop and a reaction opposing motion.',
        },
        {
          text: 'Current flows and the induced voltage rises.',
          feedback: 'In this model Kv is fixed by the imposed speed.',
        },
        {
          text: 'Power is delivered and the drive needs no work.',
          feedback: 'Sustained dissipation in the resistor requires a mechanical power source.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The ideal open circuit carries zero current. A finite resistor permits current, so some generated voltage appears across the winding. Converted mechanical power supplies both resistive losses.',
        },
      ],
      check:
        'With a very large load resistance the current and reaction approach zero and the terminal voltage approaches Kv.',
    },
  ],
  assignment: {
    title: 'Choose a recorder for a moving-coil pickup',
    brief:
      'A velocity pickup has K = 5 N/A = 5 V/(m/s) and winding resistance 25 Ω. The imposed speed is 0.40 m/s. Compare recorders with purely resistive input 75 Ω and 975 Ω. Ignore inductance, friction and other losses. Require an indicated voltage at least 95% of open circuit and electromagnetic drag no greater than 0.020 N.',
    deliverables: [
      'Find the open-circuit emf and each loaded terminal voltage.',
      'Compute reaction magnitude for both cases and apply the two criteria.',
      'Check power conversion for the acceptable recorder. Derive the smallest input resistance satisfying both limits at the stated speed.',
    ],
    review: [
      {
        text: 'The source emf is 2 V. With 75 Ω the total resistance is 100 Ω, current 20 mA and reading 1.50 V. With 975 Ω the total is 1000 Ω, current 2 mA and reading 1.95 V.',
      },
      { text: 'Drag magnitudes are 0.10 and 0.010 N. Only the 975 Ω recorder meets both requirements.' },
      {
        text: 'For that recorder, input mechanical power is 0.010·0.40 = 4 mW. The load receives 3.9 mW and the winding dissipates 0.1 mW.',
      },
      {
        text: 'The voltage condition gives R/(R + 25) ≥ 0.95, hence R ≥ 475 Ω. The drag condition is 10/(R + 25) ≤ 0.020, also requiring R ≥ 475 Ω. Both reach equality together.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 13.1 Faraday’s Law',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/faradays-law/',
      lookFor: 'Relate flux per turn to the measured emf and confirm the sign convention.',
    },
    {
      title: 'OpenStax University Physics 2 · 13.3 Motional Emf',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/motional-emf/',
      lookFor: 'Compare the changing-area argument with the magnetic force on charge in a moving bar.',
    },
    {
      title: 'UC Berkeley · Voice-coil force and back emf',
      url: 'https://bcci.me.berkeley.edu/downloads/papers/pack_11.pdf#page=25',
      lookFor:
        'Identify where the same velocity and force coefficient appears in the electrical and mechanical equations.',
    },
  ],
} satisfies Week
