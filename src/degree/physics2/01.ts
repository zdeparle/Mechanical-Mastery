import {direction,distance,normal,element} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/01'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[direction,distance,normal,element],
  id: '01',
  title: 'Charge, electric fields and superposition',

  question:
    'A charged droplet passes between two electrodes and misses its collection slot. Which part of the miss arose inside the electric field, and which part accumulated after the force ended?',
  goals: [
    'Account for the sign and conservation of electric charge, including charge transferred by electrons.',
    'Superpose electric fields from point and distributed sources before applying the test charge.',
    'Connect the field to translation of a charged particle and torque on an electric dipole.',
  ],
  needs: [
    'Resolve a force vector in a right-handed coordinate frame.',
    'Integrate along a curve using a charge per length.',
    'Apply Newton’s law and constant-acceleration motion to independent axes.',
  ],
  sections: [
    {
      title: 'Separate the sources from the test object',
      steps: [
        {
          text: 'Charge is a signed property measured in coulombs. An electron carries −e and a proton carries +e, where e is approximately 1.602 × 10⁻¹⁹ C. Ordinary charging by contact transfers charge. The total for an isolated system remains constant.',
        },
        {
          text: 'A conductor has charges that can move readily over macroscopic distances. In an insulator, bound positive and negative charge can shift slightly relative to one another. A neutral object may polarize while its total charge stays zero.',
        },
        {
          text: 'Define the electric field E at a position as the force per unit positive test charge in the limit that the test object negligibly changes the source distribution. The force on a small pointlike probe of signed charge q is qE. A negative charge accelerates opposite the field if other forces vanish.',
        },
        {
          text: 'For a point source Q at position rₛ, subtract source position from observation position. The signed source multiplies a vector pointing away from its location. Use k ≈ 8.99 × 10⁹ N·m²/C² in vacuum.',
          math: String.raw`\mathbf E(\mathbf r)=kQ\,\frac{\mathbf r-\mathbf r_s}{|\mathbf r-\mathbf r_s|^3},\qquad k=\frac1{4\pi\epsilon_0}`,
        },
      ],
    },
    {
      title: 'Add components before taking a magnitude',
      steps: [
        {
          text: 'Electrostatic fields add as vectors. At a location with several sources, compute each displacement vector and its own length. Sum their x, y and z contributions. A negative source reverses its contribution once.',
        },
        {
          text: 'For a continuous distribution replace Q by a small element dq, use the field of that element and integrate over the source. On a wire with linear charge density λ, dq = λ dl. Surface and volume densities multiply area and volume elements respectively.',
          math: String.raw`\mathbf E(\mathbf r)=k\int\frac{\mathbf r-\mathbf r'}{|\mathbf r-\mathbf r'|^3}\,dq`,
        },
        {
          text: 'Use pairs related by symmetry to identify the components that cancel. Opposite transverse components can vanish even though each element contributes a nonzero field. Keep the axial projection factor inside the integral if it varies.',
        },
        {
          text: 'Place a thin rod in vacuum on the negative y axis. Label each point by its positive distance s below the origin, from a to 2a, with a > 0. Let its line density grow as λ₀s/a with λ₀ positive. A slice of length ds contributes an upward field at the origin. Its charge grows with s, but its contribution per unit length falls as 1/s.',
          math: String.raw`E_y(0)=\int_a^{2a}\frac{k}{s^2}\,\frac{\lambda_0 s}{a}\,ds=\frac{k\lambda_0}{a}\ln 2`,
        },
        {
          text: 'Moving this rod to the positive y axis reverses that field. When looking for a zero along a line, first mark each source’s field direction on each interval between and beyond the sources. Compare magnitudes only where the contributions oppose.',
        },
        {
          text: 'Check a distant observation against the total charge. For a localized source with nonzero total charge, the leading distant field is that of a point carrying the total. A neutral pair cancels this leading term.',
        },
      ],
    },
    {
      title: 'A neutral device can still turn',
      steps: [
        {
          text: 'An electric dipole consists of opposite charges separated by a small vector d pointing from negative to positive. Its dipole moment p equals the positive charge magnitude times d.',
        },
        {
          text: 'A uniform field exerts equal and opposite forces, giving zero net force. About the midpoint the positive charge has lever vector d/2 and force qE. The negative charge has lever vector −d/2 and force −qE. Their moments add to qd × E and vanish when the two forces are collinear.',
          math: String.raw`\mathbf p=q\mathbf d,\qquad \boldsymbol\tau=\mathbf p\times\mathbf E,\qquad U=-\mathbf p\cdot\mathbf E`,
        },
        {
          text: 'The dipole is stable when parallel to the prescribed field and unstable when antiparallel. A small deflection from parallel produces a restoring torque. Without damping the dipole can oscillate about that orientation. The energy expression chooses zero at perpendicular orientation. In a nonuniform field the two forces can have different magnitudes and directions, so translation is also possible.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Two equal sources over a centerline',
      prompt:
        'In vacuum place +2 nC point charges at (−3, 0) cm and (3, 0) cm. Find the field at (0, 4) cm. Use k = 8.99 × 10⁹ N·m²/C².',
      steps: [
        {
          text: 'Each distance is 5 cm = 0.05 m. Each field magnitude is 8.99 × 10⁹·2 × 10⁻⁹/0.05² = 7192 N/C.',
        },
        {
          text: 'The x components cancel. Both y components point upward with projection factor 4/5. The total is (0, 11507.2) N/C.',
        },
        {
          text: 'A −50 nC test charge at the point experiences a downward force of magnitude 0.57536 mN if it leaves the sources undisturbed.',
        },
      ],
      check:
        'The total magnitude is less than twice 7192 N/C. Each source spends part of its magnitude on a horizontal component canceled by the other.',
    },
    {
      title: 'A charged ring seen on its axis',
      prompt:
        'A thin circular ring of radius a carries total charge Q distributed uniformly. Find the vacuum field at distance z along its axis from the center.',
      steps: [
        {
          text: 'Each element is √(a² + z²) away. Diametrically opposite transverse components cancel. Project the remaining component with the signed factor z/√(a² + z²).',
        },
        {
          text: 'The rest of the integrand is independent of angle. Integrating dq gives the full charge.',
          math: String.raw`E_z=k\int\frac{z\,dq}{(a^2+z^2)^{3/2}}=\frac{kQz}{(a^2+z^2)^{3/2}}`,
        },
        {
          text: 'At z = 0 the axial component vanishes as expected. Far along the positive axis, the expression approaches kQ/z².',
        },
      ],
      check:
        'Changing z to −z reverses the field. Every factor has the right power of length for an inverse-square field after the axial projection.',
    },
    {
      title: 'A couple with no resultant',
      prompt:
        'Two charges ±3 nC are held 8 mm apart along +x from negative to positive. A uniform field of 20 kV/m points along +y. Find the torque and net force.',
      steps: [
        {
          text: 'Each force magnitude is 3 × 10⁻⁹·20000 = 0.00006 N, with opposite signs along y. The net force is zero.',
        },
        {
          text: 'The force lines are separated by 0.008 m. Their couple is 4.8 × 10⁻⁷ N·m along +z, the direction of x crossed with y.',
        },
      ],
      check: 'Summing the two moments about the midpoint gives twice the single-force moment at a 4 mm arm.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Net charge',
      unit: 'nC',
      value: -3.204,
      abs: 0.0005,
      slips: [{ value: 3.204, feedback: 'The added carriers are electrons. Each adds negative charge.' }],
      prompt:
        'An initially neutral bead receives 2.00 × 10¹⁰ electrons from another body and is then isolated. Take e = 1.602 × 10⁻¹⁹ C. Find its signed charge in nC.',
      hint: 'Multiply the count by the charge on one electron before converting coulombs to nanocoulombs.',
      solution: [{ text: 'The change is −2.00 × 10¹⁰·1.602 × 10⁻¹⁹ C = −3.204 × 10⁻⁹ C = −3.204 nC.' }],
      check:
        'If the bead and its donor form an isolated pair, the donor’s charge increases by 3.204 nC. The pair’s net charge stays constant.',
    },
    {
      kind: 'choice',
      prompt:
        'At the midpoint of two point charges of equal magnitude and opposite sign, what is the direction of the net electric field?',
      hint: 'Use a positive test charge and draw each force separately.',
      options: [
        {
          text: 'The two contributions cancel at the midpoint.',
          feedback:
            'Zero total charge does not imply zero local field. These two contributions point the same way.',
        },
        {
          text: 'From the positive charge toward the negative charge.',
          feedback: 'Repulsion from the positive and attraction toward the negative both point this way.',
        },
        {
          text: 'From the negative charge toward the positive charge.',
          feedback: 'That is the force direction on a negative test charge.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The two equal-sized fields add along the joining line toward the negative source. The field magnitude is twice either individual contribution.',
        },
      ],
      check: 'Replacing the negative source by an equal positive charge would make the midpoint field zero.',
    },
    {
      kind: 'number',
      label: 'Electric field magnitude',
      unit: 'N/C',
      value: 899,
      abs: 0.005,
      slips: [{ value: 89.9, feedback: 'Divide by the squared distance in meters.' }],
      prompt:
        'A point charge of +1.00 nC is 0.10 m from the observation point in vacuum. Find the electric field magnitude using k = 8.99 × 10⁹ N·m²/C².',
      hint: 'Convert nC to C and square the distance.',
      solution: [{ text: 'Multiplication by k gives 8.99 N·m²/C. Dividing by 0.01 m² gives 899 N/C.' }],
      check: 'Moving to 0.20 m would reduce the field to a quarter of this value.',
    },
    {
      kind: 'number',
      label: 'Signed force along x',
      unit: 'mN',
      value: -0.6,
      abs: 0.0005,
      slips: [{ value: 0.6, feedback: 'A negative test charge feels a force opposite the applied field. The external field still points along +x.' }],
      prompt:
        'At a point in a uniform field E = +3000 N/C along x, a small bead has charge −0.20 μC. Find the signed electric force along x in mN.',
      hint: 'Apply the bead charge only after determining the field.',
      solution: [{ text: 'The product is −0.20 × 10⁻⁶·3000 N = −0.0006 N = −0.6 mN.' }],
      check:
        'A bead of opposite charge and the same mass would have the same electric acceleration magnitude in the opposite direction.',
    },
    {
      kind: 'choice',
      prompt:
        'A permanent dipole is perpendicular to a uniform nonzero electric field. Compare force and torque with those at other orientations at fixed field and dipole strength.',
      hint: 'Consider the resultant force and the moment about the midpoint separately.',
      options: [
        {
          text: 'Zero force and zero torque.',
          feedback: 'The separated forces form a couple when the dipole is perpendicular.',
        },
        {
          text: 'An axial force and zero torque.',
          feedback: 'The two forces have equal magnitude and opposite direction.',
        },
        {
          text: 'Zero force and peak torque.',
          feedback: 'The cross-product magnitude pE sin θ is largest at a right angle.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Uniform field gives no resultant on the pair. Their force lines are separated by the full dipole length at this orientation, maximizing torque.',
        },
      ],
      check: 'An aligned dipole still has zero resultant but its torque vanishes.',
    },
  ],
  assignment: {
    title: 'Check a charged-droplet collection slot',
    brief:
      'A droplet of mass 5 mg and charge −2 nC enters a 0.10 m field region at 5 m/s along +x with no lateral speed. A uniform field of +12 kV/m along y acts inside that region and vanishes afterward. The collection plane is 0.15 m beyond the field exit. Treat x and y as horizontal, neglect drag, fringe fields and charge loss, and measure lateral displacement from the entry line.',
    deliverables: [
      'Compute the signed lateral acceleration and exit displacement and velocity.',
      'Predict lateral position at the collection plane. A slot accepts centers within 0.5 mm of y = −4 mm. Apply the criterion.',
      'Repeat for twice the forward speed at the same charge and field. Explain the scaling.',
    ],
    review: [
      {
        text: 'Mass is 5 × 10⁻⁶ kg. The lateral force is −24 × 10⁻⁶ N, giving −4.8 m/s². The field acts for 0.10/5 = 0.020 s. In that interval y = aᵧt²/2 gives −0.96 mm and vᵧ = aᵧt gives −0.096 m/s.',
      },
      {
        text: 'During the 0.15/5 = 0.030 s drift, lateral velocity stays constant. It contributes another −2.88 mm. The final center is at −3.84 mm, only 0.16 mm from the slot center, so it passes the stated model criterion.',
      },
      {
        text: 'Doubling forward speed halves both durations and halves the lateral exit speed. Both displacement terms shrink by four, giving −0.96 mm at the collector. This misses the slot. The test is sensitive to the speed distribution as well as to charge.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 5.3 Coulomb’s Law',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/coulombs-law/',
      lookFor: 'Track the sign of each source and the distinction between magnitude and direction.',
    },
    {
      title: 'OpenStax University Physics 2 · 5.5 Calculating Electric Fields of Charge Distributions',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/calculating-electric-fields-of-charge-distributions/',
      lookFor: 'Reconstruct the axial field of a ring from the component of one small source element.',
    },
    {
      title: 'OpenStax University Physics 2 · 5.7 Electric Dipoles',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electric-dipoles/',
      lookFor: 'Compare the resultant and the moment on a pair of charges in a uniform field.',
    },
  ],
} satisfies Week
