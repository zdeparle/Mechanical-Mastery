import {cross} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/07'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[cross],
  id: '07',
  title: 'Magnetic force, torque and Hall sensing',

  question:
    'A current-carrying plate produces a small transverse voltage between two probes. Which sign indicates negative mobile carriers, and how can a constant meter offset be separated from the field signal?',
  goals: [
    'Determine the magnitude and direction of magnetic force using a signed charge or a conventional current.',
    'Predict force and torque on an actuator loop and distinguish mechanical work from magnetic deflection of a free particle.',
    'Derive the single-carrier Hall voltage under an explicit lead convention and separate an additive offset.',
  ],
  needs: [
    'Calculate a right-handed vector cross product.',
    'Relate force and curvature for circular motion.',
    'Translate between carrier drift, current and potential differences.',
  ],
  onPaper: {
    after:"Forces on conductors and moments on coils",
    title:"Can a closed winding pull a carriage?",
    ask:"A thin 25-turn rectangular winding lies in the xy plane. Its two sides parallel to y are 45.0 mm long. Current of 0.600 A goes along +y on the left and −y on the right. The imposed field at the winding points along +z and depends only on x, rising from 0.080 T at the left to 0.180 T at the right. Derive the net force. Would adding a uniform +0.050 T along z increase the pull?",
    steps:[
      {text:"The two sides parallel to x traverse the same field values in opposite directions. Their forces cancel strip by strip even if the field between the ends varies nonlinearly."},
      {text:"For the left side, +y crossed with +z points toward +x. On the right the force points toward −x. Sum all turns with length ℓ in meters.",
        math:"F_x=NI\\ell(B_L-B_R)=25(0.600)(0.0450)(0.080-0.180)\\ \\mathrm N"},
      {text:"The result is −67.5 mN, toward the weaker field. A common increase adds equal and opposite forces, leaving the same pull. The individual side loads do increase."},
    ],
    verify:"Before the increase, the left side contributes +54.0 mN and the right side −121.5 mN. Setting both fields equal recovers the zero resultant of a closed loop in a uniform field.",
  },
  sections: [
    {
      title: 'A force perpendicular to motion',
      steps: [
        {
          text: 'The force on a point charge q moving with velocity v in prescribed electromagnetic fields is the Lorentz force. Compute the cross product first and then apply the signed charge.',
          math: String.raw`\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)`,
        },
        {
          text: 'Magnetic flux density B is measured in teslas, equivalent to N/(A·m). A magnetic field alone contributes zero instantaneous power to a free charge because v dotted with v × B vanishes.',
        },
        {
          text: 'In a uniform magnetic field with no other force, the velocity component parallel to B stays constant. For v⊥ > 0 the projection of the path onto a plane perpendicular to B is circular. In that plane |q|v⊥B = mv⊥²/r, and dividing the transverse speed by the radius gives the angular rate.',
          math: String.raw`r=\frac{m v_\perp}{|q|B},\qquad \omega_c=\frac{|q|B}{m}`,
        },
        {
          text: 'These formulas assume nonrelativistic motion and nonzero field and charge. With both components nonzero the orbit is helical. For motion exactly along the field axis, the magnetic force vanishes and the path stays straight. Opposite charge signs reverse the sense of rotation while preserving the radius at equal mass and perpendicular speed. Divide 2π radians by the angular rate to find the time for one turn. Multiply by the signed velocity along the field to find the axial advance. Adding a velocity parallel to B also leaves the magnetic term unchanged in crossed fields. Zero net force there can constrain a transverse velocity without fixing the total speed.',
        },
      ],
    },
    {
      title: 'Forces on conductors and moments on coils',
      steps: [
        {
          text: 'Sum the magnetic force on mobile carriers in a current element. Momentum transfer to the material permits a force on the conductor. The direction of the line element follows conventional current.',
          math: String.raw`d\mathbf F=I\,d\boldsymbol\ell\times\mathbf B`,
        },
        {
          text: 'For a straight segment in uniform B, integrate to Iℓ × B. A closed loop in the same uniform field has zero net force because its directed length elements sum to zero. Opposing forces on separated sides can still form a couple.',
        },
        {
          text: 'The magnetic dipole moment of a flat N-turn loop is NIA times the unit normal set by curling the right-hand fingers with the current. The torque depends on the angle between this normal and B.',
          math: String.raw`\boldsymbol\mu=NIA\mathbf n,\qquad \boldsymbol\tau=\boldsymbol\mu\times\mathbf B,\qquad U=-\boldsymbol\mu\cdot\mathbf B`,
        },
        {
          text: 'An energized moving coil can deliver mechanical power. The electrical source or another energy store supplies it. A changing flux produces an opposing emf, a link between electrical input and mechanical work developed later.',
        },
      ],
    },
    {
      title: 'Fix the Hall probe polarity before substituting numbers',
      steps: [
        {
          text: 'Use right-handed axes. Let current I flow along +x through a uniform plate of width w along y and thickness t along z. Apply B along +z. Define the reported Hall voltage as potential at +y minus potential at −y.',
        },
        {
          text: 'Under a single-carrier model the signed drift component is vₓ = I/(nqwt). A transverse field builds until the carrier’s transverse force vanishes. Since x crossed with z gives −y, the balance is Eᵧ = vₓB.',
        },
        {
          text: 'Voltage decreases along the electric field. With the stated probe order, the sign is fixed by integrating through the width.',
          math: String.raw`V_H=V(+y)-V(-y)=-E_yw=-\frac{IB}{nqt}`,
        },
        {
          text: 'The width cancels at fixed current. Reversing either the current or the field reverses this ideal term. Real Hall instruments can also contain electronic offsets, gain factors, nonlinearities and several carrier species. State the model before inferring material properties. In a reversal test, label every contribution by what happens when you reverse just one input. A voltage dropped along a resistive lead changes sign with current just as the Hall term does. To separate the two, ask which term should change sign when the magnetic field alone reverses.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A charged tracer turns',
      prompt:
        'A nonrelativistic positive tracer of mass 4 × 10⁻⁸ kg and charge 2 × 10⁻⁶ C moves at 3 m/s along +x in a 0.5 T field along +z. Ignore other forces. Find the initial force and path radius.',
      steps: [
        { text: 'The magnetic force points along −y. Its magnitude is 2 × 10⁻⁶·3·0.5 = 3 μN.' },
        {
          text: 'The speed is wholly perpendicular to B. The radius is (4 × 10⁻⁸·3)/(2 × 10⁻⁶·0.5) = 0.12 m.',
        },
      ],
      check: 'The acceleration 3 μN divided by 4 × 10⁻⁸ kg is 75 m/s², matching 3²/0.12.',
    },
    {
      title: 'A rotary actuator at an angle',
      prompt:
        'A flat 40-turn coil has area 6 cm² per turn and carries 0.5 A. Its current-defined normal forms 30° with a uniform 0.20 T field. Compute the initial torque magnitude and resultant force.',
      steps: [
        { text: 'Each turn has area 6 × 10⁻⁴ m². The moment magnitude is 40·0.5·6 × 10⁻⁴ = 0.012 A·m².' },
        {
          text: 'Torque magnitude is 0.012·0.20·sin(30°) = 0.0012 N·m. The resultant is zero because the same magnetic field acts around every closed turn.',
        },
      ],
      check:
        'With the normal parallel to B, the torque vanishes. With the normal perpendicular to B, it reaches 0.0024 N·m.',
    },
    {
      title: 'A force-free carrier drift',
      prompt:
        'A uniform field B = +0.4 T along z surrounds a plate whose mobile electrons drift at −0.020 m/s along x. The plate is 5 mm wide along y. Find Eᵧ and V(+y) − V(−y) in steady transverse balance.',
      steps: [
        {
          text: 'Balancing the transverse force gives Eᵧ = vₓB = −0.008 V/m. The electric field points toward negative y.',
        },
        { text: 'The voltage difference in the specified order is −Eᵧw = +0.000040 V, or +40 μV.' },
      ],
      check:
        'For electron drift toward −x, the vector v × B points toward +y. The electric field cancels it before either term is multiplied by the carrier charge.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A negative charge travels north along +y through a magnetic field along +z. With no electric field, which way is the initial force?',
      hint: 'Compute y crossed with z for a positive charge, then apply the actual sign.',
      options: [
        { text: 'Along +x.', feedback: 'This is v × B. A negative charge reverses the force.' },
        {
          text: 'Along −x.',
          feedback: 'The cross product points toward +x, which is reversed by the negative charge.',
        },
        {
          text: 'Along −y.',
          feedback: 'A magnetic force on a point charge is perpendicular to its velocity.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The cyclic right-handed ordering gives y × z = x. Multiplication by the negative charge produces the −x force.',
        },
      ],
      check: 'The force has zero dot product with the velocity.',
    },
    {
      kind: 'number',
      label: 'Force magnitude',
      unit: 'mN',
      value: 12,
      abs: 0.005,
      slips: [
        {
          value: 24,
          feedback: 'Only the length component perpendicular to the field contributes. Include sin 30°.',
        },
      ],
      prompt:
        'A straight 80 mm conductor segment carries 1.5 A at an angle of 30° to a uniform 0.20 T field. Find the force magnitude in mN on this segment only.',
      hint: 'Use the directed current length, then take the cross-product magnitude.',
      solution: [{ text: 'The magnitude is 1.5·0.080·0.20·0.5 = 0.012 N = 12 mN.' }],
      check: 'A perpendicular segment of the same length would experience 24 mN.',
    },
    {
      kind: 'number',
      label: 'Orbit radius',
      unit: 'mm',
      value: 25,
      abs: 0.005,
      slips: [
        {
          value: 50,
          feedback:
            'Use the perpendicular speed in the curvature formula. The parallel speed advances the helix.',
        },
      ],
      prompt:
        'A nonrelativistic laboratory test particle has charge-to-mass magnitude 400 C/kg. Its total speed is 10 m/s, of which 5 m/s is perpendicular to a uniform 0.50 T field. Other forces vanish. Find its helix radius in mm.',
      hint: 'First compute the angular rate |q|B/m.',
      solution: [{ text: 'The rate is 400·0.50 = 200 rad/s. The radius is 5/200 m = 25 mm.' }],
      check: 'A circle of radius 0.025 m at 200 rad/s gives the specified perpendicular speed of 5 m/s.',
    },
    {
      kind: 'choice',
      prompt:
        'A flat current loop in a uniform field has zero torque even though its current and the magnetic field are both nonzero. Which orientation is possible?',
      hint: 'Use the angle between the loop normal and the magnetic field.',
      options: [
        {
          text: 'The loop normal lies along the field axis.',
          feedback: 'The sine of either alignment angle vanishes.',
        },
        {
          text: 'The field lies in the loop plane.',
          feedback: 'That makes the field perpendicular to the normal and maximizes the torque magnitude.',
        },
        {
          text: 'The normal is 45° from the field.',
          feedback: 'The cross product then has nonzero magnitude.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'For a nonzero loop moment, its cross product with B vanishes at alignment or anti-alignment. These orientations differ in energy and stability.',
        },
      ],
      check: 'The aligned orientation minimizes −μ·B. The antiparallel orientation maximizes it.',
    },
    {
      kind: 'number',
      label: 'Hall voltage',
      unit: 'μV',
      value: -60,
      abs: 0.005,
      slips: [
        {
          value: 60,
          feedback:
            'The meter reports V(+y) − V(−y). A positive Eᵧ lowers the potential as y increases, so check the order of subtraction.',
        },
      ],
      prompt:
        'In right-handed axes a single carrier type drifts at +0.05 m/s along x with B = +0.30 T along z. Width is 4 mm along y. Under steady Hall balance, compute V(+y) − V(−y) in μV.',
      hint: 'First determine Eᵧ from the cancellation of E and v × B in the transverse direction.',
      solution: [{ text: 'Eᵧ = 0.05·0.30 = 0.015 V/m. The voltage difference is −0.015·0.004 V = −60 μV.' }],
      check: 'Reversing the field alone reverses the ideal Hall voltage.',
    },
  ],
  assignment: {
    title: 'Separate an offset from a Hall reading',
    brief:
      'A single-carrier plate has electron density 1.25 × 10²¹ m⁻³ and thickness 0.10 mm along z. Use electron charge −1.60 × 10⁻¹⁹ C. A field points along the signed z axis. The voltmeter reports V(+y) − V(−y) plus a constant unknown offset. At +2 mA along x the meter reads +4.6 mV. At −2 mA it reads −3.4 mV. Assume current reversal leaves the field unchanged.',
    deliverables: [
      'Extract the odd-in-current signal and constant offset from the pair.',
      'Find the signed magnetic flux density using the stated orientation. Check the predicted two readings.',
      'Explain whether the same pair can distinguish a spurious voltage proportional to current from the Hall term. Propose one additional reversal.',
    ],
    review: [
      {
        text: 'The half-difference is [4.6 − (−3.4)]/2 = 4.0 mV. The half-sum is 0.6 mV. These are the odd part at positive current and the constant offset.',
      },
      {
        text: 'For the specified probe order V_H = −IB/(nqt). At positive current the coefficient is +0.10 V/T. The field is therefore +0.040 T. Adding 0.6 mV to ±4.0 mV reproduces both readings.',
      },
      {
        text: 'A parasitic term proportional to current is also odd under current reversal. Reverse the field at the same positive current and equal field magnitude. Half the difference [V(I, B) − V(I, −B)]/2 cancels both the fixed offset and a parasitic voltage independent of field. Another signal odd in the field would survive, so this pair still depends on the model.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 11.3 Motion of a Charged Particle in a Magnetic Field',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/motion-of-a-charged-particle-in-a-magnetic-field/',
      lookFor: 'Decompose particle motion into curvature transverse to B and uniform travel along it.',
    },
    {
      title: 'OpenStax University Physics 2 · 11.5 Force and Torque on a Current Loop',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/force-and-torque-on-a-current-loop/',
      lookFor: 'Follow the individual forces on a rectangular current loop and reconstruct the torque.',
    },
    {
      title: 'OpenStax University Physics 2 · 11.6 The Hall Effect',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/the-hall-effect/',
      lookFor:
        'Translate the Hall polarity to the stated lead orientation before using the magnitude formula.',
    },
    {
      title: 'Texas Instruments · Understanding and applying Hall effect sensor data sheets',
      url: 'https://www.ti.com/lit/an/slia086a/slia086a.pdf#page=2',
      lookFor:
        'Compare the ideal material model with offset and sensitivity specifications of a packaged sensor.',
    },
  ],
} satisfies Week
