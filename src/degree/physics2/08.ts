import {circuit} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/08'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[circuit],
  id: '08',
  title: 'Magnetic fields from currents',

  question:
    'A calibration coil produces exactly the requested field at its center. How far can a probe move before field nonuniformity matters, and why can two coils improve the answer?',
  goals: [
    'Use the Biot–Savart law to integrate a magnetic field and determine its direction.',
    'Choose an Amperian path justified by the current geometry and distinguish field circulation from flux.',
    'Superpose circular coil fields and test an axial uniformity claim away from the center.',
  ],
  needs: [
    'Use a right-hand rule and a vector cross product.',
    'Integrate a tangential field around a closed contour.',
    'Relate symmetry and derivatives to a local extremum.',
  ],
  sections: [
    {
      title: 'Add the field of each steady current element',
      steps: [
        {
          text: 'For steady currents in vacuum, the Biot–Savart law sums contributions from directed current elements. Let R point from the element to the field point and let R̂ be its unit vector. Use μ₀ ≈ 4π × 10⁻⁷ T·m/A for these calculations.',
          math: String.raw`d\mathbf B=\frac{\mu_0 I}{4\pi}\frac{d\boldsymbol\ell\times\widehat{\mathbf R}}{R^2}`,
        },
        {
          text: 'The cross product determines the direction. For a straight wire on the z axis carrying current toward +z, consider a point on the positive x axis. Every element has a positive x separation from wire to point, so dℓ × R points along +y. Reversing current reverses the entire field.',
        },
        {
          text: 'At the center of a circular arc of radius a in the xy plane in vacuum, each element contributes along the same normal. A small change dφ in angle corresponds to arc length a|dφ|. Count angles in radians, positive counterclockwise as seen from +z. Use positive I along the current and give the swept angle α its sign.',
          math: String.raw`B_z(0)=\frac{\mu_0 I}{4\pi a}\int_0^\alpha d\phi=\frac{\mu_0 I\alpha}{4\pi a}`,
        },
        {
          text: 'A radial segment that stops short of the center contributes zero there because its tangent and the vector to the center are collinear. Other return paths can contribute. For one complete counterclockwise circle, α = 2π recovers μ₀I/(2a).',
        },
        {
          text: 'For a thin circular loop of radius a, collect the field on its axis at distance z from the center. All elements are equally far away. The tangent current element is perpendicular to R, so the cross-product magnitude with R̂ is dℓ. Transverse contributions cancel in pairs. The surviving axial projection contributes a factor a/√(a² + z²).',
        },
        {
          text: 'Integrate around the circumference and multiply by N for closely packed identical turns. Choose +z along the loop’s current-defined normal.',
          math: String.raw`B_z(z)=\frac{\mu_0 NIa^2}{2(a^2+z^2)^{3/2}}`,
        },
      ],
    },
    {
      title: 'Use circulation only when symmetry helps',
      steps: [
        {
          text: 'For steady currents in vacuum, Ampère’s law relates circulation around a closed path to the signed current crossing a spanning surface. Curl the fingers of the right hand along the path. The thumb defines positive crossing direction.',
          math: String.raw`\oint\mathbf B\cdot d\boldsymbol\ell=\mu_0 I_{\rm enc}`,
        },
        {
          text: 'Around a very long straight wire, a concentric circle is tangent to B at constant field magnitude. The integral is 2πrB. Outside an ideal thin wire the field magnitude is μ₀|I|/(2πr).',
        },
        {
          text: 'For an ideal long, tightly wound air-core solenoid the interior field is nearly axial and uniform far from its ends. Take a rectangular contour of axial length ℓ with one long side inside and one outside. Neglect the exterior field. The two short sides are perpendicular to B. With n turns per unit length, nℓ turns pierce the contour, so Bℓ ≈ μ₀nℓI and B ≈ μ₀nI.',
        },
        {
          text: 'Zero current through a loop gives zero circulation under these assumptions. A nonzero local field can still be present. For time-dependent electric flux, a displacement-current term completes the law.',
        },
      ],
    },
    {
      title: 'Check which material and length scale the model represents',
      steps: [
        {
          text: 'An ideal toroidal winding confines an azimuthal field within the core region. In an air core the integration path of radius r links all N turns there, giving B = μ₀NI/(2πr). Its magnitude depends on the chosen radius.',
        },
        {
          text: 'In a simple homogeneous linear magnetic material, B = μH can be a useful approximation. A high-permeability core with air gaps, saturation or hysteresis needs more information. Substituting one large constant multiplier into a free-space expression can badly mispredict the actual field.',
        },
        {
          text: 'A probe samples a finite region. Use the field variation over its intended position range. The first derivative vanishes at a symmetry center even when the second derivative is large. A single central reading cannot establish uniformity.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Inside and outside a current-carrying cylinder',
      prompt:
        'A long solid wire of radius a carries total current I uniformly across its circular cross section in +z. Find B inside and outside, taking the conductor as nonmagnetic.',
      steps: [
        {
          text: 'For r ≤ a a disk of radius r encloses current I r²/a². The field is azimuthal. Substitution into the circulation law gives',
          math: String.raw`B_\phi(r)=\frac{\mu_0 I r}{2\pi a^2}\ (r\le a),\qquad B_\phi(r)=\frac{\mu_0 I}{2\pi r}\ (r\ge a)`,
        },
        {
          text: 'The field grows linearly from zero to the surface, then decays inversely with distance. With this assumed uniform volume current there is no extra current sheet at the surface.',
        },
      ],
      check:
        'Both expressions yield μ₀I/(2πa) at r = a. Extending the exterior expression to the center would create an artificial singularity.',
    },
    {
      title: 'A finite loop away from its center',
      prompt:
        'A thin circular coil has 50 turns, radius 40 mm and steady current 0.20 A. Treat it as an air-core loop. Find the axial field at the center and one radius away using μ₀ ≈ 4π × 10⁻⁷ T·m/A.',
      steps: [
        {
          text: 'At the center B₀ = μ₀NI/(2a) ≈ 157.08 μT. The field points along the current-defined normal.',
        },
        { text: 'At z = a the ratio B/B₀ is 1/(2√2) ≈ 0.3536. The field falls to about 55.54 μT.' },
      ],
      check:
        'At very large positive z the formula decays as 1/z³. A loop differs from an infinitely long straight wire.',
    },
    {
      title: 'A nearby return conductor',
      prompt:
        'Two long parallel leads run along the z direction, separated by 20 mm. They carry +2 A and −2 A along z respectively. Find the field magnitude at the midpoint. Use μ₀ ≈ 4π × 10⁻⁷ T·m/A.',
      steps: [
        {
          text: 'Each lead is 10 mm away and contributes 4 × 10⁻⁵ T. Between oppositely directed currents the two field directions agree by the right-hand rule.',
        },
        {
          text: 'The combined midpoint field is 80 μT. If currents were in the same direction the equal midpoint contributions would instead cancel.',
        },
      ],
      check:
        'Far from the entire pair, the leading contributions of opposite currents nearly cancel. A midpoint conclusion need not extend to the distant field.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Field magnitude',
      unit: 'μT',
      value: 30,
      abs: 0.005,
      slips: [
        {
          value: 15,
          feedback:
            'The straight-wire expression contains 2πr in the denominator, obtained from the circumference of the path.',
        },
      ],
      prompt:
        'A long straight wire in air carries 3 A. Find the field magnitude 20 mm from its axis, outside the wire. Use μ₀ = 4π × 10⁻⁷ T·m/A.',
      hint: 'Choose a circular path at the observation radius.',
      solution: [{ text: 'The field is μ₀I/(2πr) = 2 × 10⁻⁷·3/0.020 T = 30 μT.' }],
      check: 'At 40 mm the field falls to 15 μT under the same long-wire model.',
    },
    {
      kind: 'choice',
      prompt:
        'A long straight wire lies on the z axis and carries steady current along +z. At a point on the negative x axis, which way does the wire’s magnetic field point?',
      hint: 'Use z crossed with the direction from the wire toward the point.',
      options: [
        {
          text: 'Along +x.',
          feedback: 'The field circles the wire and is perpendicular to the radial direction.',
        },
        { text: 'Along +y.', feedback: 'That is the field direction on the positive x axis.' },
        { text: 'Along −y.', feedback: 'The right-handed cross product z × (−x) gives −y.' },
      ],
      correct: 2,
      solution: [
        {
          text: 'Curl the fingers of the right hand around a thumb pointing along +z. At negative x the tangent follows −y.',
        },
      ],
      check: 'Moving to the diametrically opposite point reverses the tangent.',
    },
    {
      kind: 'number',
      label: 'Interior field',
      unit: 'mT',
      value: 0.4 * Math.PI,
      abs: 0.00055,
      slips: [
        {
          value: 0.2 * Math.PI,
          feedback:
            'Use turns per unit length. A half-meter winding with 500 turns has 1000 turns per meter.',
        },
      ],
      prompt:
        'An ideal long air-core solenoid has 500 turns over a length of 0.50 m and carries 1 A. Estimate its interior field far from the ends in mT to three decimals. Use μ₀ = 4π × 10⁻⁷ T·m/A.',
      hint: 'Compute the turn density n before applying μ₀nI.',
      solution: [{ text: 'There are 1000 turns per meter. The field is 4π × 10⁻⁴ T ≈ 1.257 mT.' }],
      check: 'The expression is dimensionally T·m/A times turns per meter times amperes, yielding teslas.',
    },
    {
      kind: 'choice',
      prompt:
        'A long round wire in air carries steady current uniformly along +z. A uniform external field also points along +z. Two circles outside the wire have radii r and 3r, centers on its axis and normal +z. Assume nonmagnetic materials. How do magnetic circulation and disk flux change from small to large?',
      hint:
        'Separate the field tangent to each circle from the field normal to its disk. Which part does each integral sample?',
      options: [
        {
          text: 'Circulation stays fixed and flux increases ninefold.',
          feedback:
            'Both paths enclose the same current. The uniform axial field crosses nine times the area.',
        },
        {
          text: 'Circulation triples and flux increases ninefold.',
          feedback:
            'The circumference triples, but the wire’s tangential field drops to one third at the larger radius.',
        },
        {
          text: 'Circulation stays fixed and flux increases threefold.',
          feedback:
            'Flux uses the disk area. Tripling the radius triples two dimensions of that area.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The positive path runs counterclockwise as seen from +z. The wire’s field circles the axis. Each path links the same current I.',
          math: String.raw`\oint\mathbf B\cdot d\boldsymbol\ell=\mu_0 I`,
        },
        {
          text: 'Only the external field of magnitude B₀ crosses the disks. Its direction is perpendicular to both circular paths.',
          math: String.raw`\Phi(r)=B_0\pi r^2,\qquad \Phi(3r)=9\Phi(r)`,
        },
      ],
      check:
        'Reverse only the current. The circulation changes sign on both paths while the positive flux through each disk stays fixed.',
    },
    {
      kind: 'number',
      label: 'Axial field fraction',
      unit: '',
      value: (2 / 5) ** 1.5,
      abs: 0.00055,
      slips: [
        {
          value: 0.4,
          feedback: 'An inverse-square factor accounts for distance alone. Each field contribution also tilts farther from the axis as the probe moves out.',
        },
      ],
      prompt:
        'A thin circular coil of radius a carries a steady nonzero current in air. A probe on its axis moves from z = a to z = 2a, with z measured from the center. What fraction of the first field magnitude remains? Ignore other fields and round to three decimals.',
      hint: 'Write the axial field at each probe location before canceling the common coil factors.',
      solution: [
        {
          text: 'Every part of the loop lies at the same distance r from the probe. The inverse-square contribution and its axial projection a/r give a net factor proportional to 1/r³.',
          math: String.raw`r_1=\sqrt{a^2+a^2}=\sqrt{2}\,a,\qquad r_2=\sqrt{a^2+4a^2}=\sqrt{5}\,a`,
        },
        {
          text: 'The coil and current stay fixed. Divide the second field magnitude by the first.',
          math: String.raw`\frac{B(2a)}{B(a)}=\left(\frac{r_1}{r_2}\right)^3=\left(\frac25\right)^{3/2}\approx 0.253`,
        },
      ],
      check: 'The field weakens. Using only the squared distances would predict a fraction of 0.4, an overestimate because the axial projection also falls.',
    },
  ],
  assignment: {
    title: 'Compare a single coil with a spaced pair',
    brief:
      'Two identical thin circular air-core coils each have radius 50 mm, 100 turns and current 0.50 A. They share one axis and the same current-defined normal. Their centers lie at z = ±25 mm. Compare the pair with one identical coil centered at zero. A calibration check requires the field at z = +5 mm to differ from the center value by at most 0.1% for the chosen configuration. Use μ₀ = 4π × 10⁻⁷ T·m/A.',
    deliverables: [
      'Write the two-coil field as a shifted sum of individual fields. Evaluate it at zero and 5 mm.',
      'Find the fractional variation for the pair and the single coil separately. Apply the two-point criterion.',
      'Use symmetry and differentiation to explain why this spacing helps. State what has yet to be checked for a finite probe volume.',
    ],
    review: [
      {
        text: 'Use the single-coil expression at axial offsets z − 0.025 and z + 0.025 m. The total is about 0.899176 mT at zero and 0.899074 mT at +5 mm.',
      },
      {
        text: 'The pair changes by about −0.0114%, satisfying the test. For the single coil, the normalized axial distance z/a = 0.1 gives a field ratio about 0.98519, a change of about −1.481%, outside the tolerance.',
      },
      {
        text: 'Symmetry makes the pair’s first derivative vanish at zero. Let r = √(a² + z²). Then dr/dz = z/r and the single-coil field is C/r³ for constant C. The first derivative is −3Cz/r⁵. The second is −3C/r⁵ + 15Cz²/r⁷ = 3C(4z² − a²)/r⁷. Both shifted contributions therefore have zero second derivative at the midpoint when their centers are at ±a/2. Odd powers vanish by symmetry, so the first variation near the center is of fourth order in axial offset.',
      },
      {
        text: 'The two checks are on the axis. Finite winding dimensions, current mismatch, transverse offsets and probe size can alter the field experienced by a real sensor.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 12.1 The Biot-Savart Law',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/the-biot-savart-law/',
      lookFor:
        'Relate the sign of a current element and the direction toward the observation point to its field contribution.',
    },
    {
      title: 'OpenStax University Physics 2 · 12.5 Ampère’s Law',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/amperes-law/',
      lookFor: 'Identify the symmetry conditions needed to solve for B using circulation.',
    },
    {
      title: 'OpenStax University Physics 2 · 12.6 Solenoids and Toroids',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/solenoids-and-toroids/',
      lookFor: 'Compare the ideal long winding with the radius-dependent toroidal field.',
    },
    {
      title: 'MIT Electromagnetic Field Theory · Chapter 5, Helmholtz coils',
      url: 'https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/MITRES_6_002S08_chapter5.pdf#page=19',
      lookFor: 'Derive the effect of coil separation on the axial curvature of the combined field.',
    },
  ],
} satisfies Week
