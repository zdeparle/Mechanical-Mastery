import figures from '../figures/calc3/10'
import type { Week } from '../types'

export default {
  figures,
  id: '10',
  title: 'Mass, centroids and inertia',

  question:
    'Two rotors weigh the same. Can a density gradient shift a balance point while leaving the inertia about the spin axis unchanged?',
  goals: [
    'Choose a line, area or volume mass element with consistent dimensions.',
    'Use symmetry and first moments to locate a center of mass.',
    'Compute a mass moment of inertia about a specified axis and justify a parallel-axis change.',
  ],
  needs: [
    'Integrate over a region in rectangular, polar or cylindrical coordinates.',
    'Find perpendicular distance from a point to a line.',
    'Use a weighted mean and convert squared lengths.',
  ],
  workshop: '07-02',
  onPaper: {
    after:"Shift a centroidal axis carefully",
    title:"Swing a rectangular panel about a diagonal",
    ask:"A thin, uniform 2.5 kg panel spans 0.60 m in x and 0.80 m in y, starting at the origin. A massless shaft runs in the plane from the origin to the opposite corner. Integrate the panel’s mass moment of inertia about the shaft. A second design shifts that line parallel to itself by 20 mm perpendicular to the panel. Find the change in inertia.",
    steps:[
      {text:"The diagonal is 1 m long. A unit vector in the plane normal to it gives a signed distance. Squaring removes the choice of side.",
        math:"\\mathbf u=(0.6,0.8),\\quad\\mathbf n=(-0.8,0.6),\\quad d=-0.8x+0.6y"},
      {text:"Label positions by fractions of the two edge lengths. Each small rectangle carries the same fraction of the total mass as its fraction of panel area.",
        math:"x=0.60u,\\quad y=0.80v,\\quad d=0.48(v-u)\\ \\mathrm m,\\quad dm=2.5\\,du\\,dv\\ \\mathrm{kg}"},
      {text:"Integrate the square on the unit square. The two square terms each give one third. The mixed term contributes minus one half.",
        math:"I=2.5(0.48)^2\\left(\\tfrac13+\\tfrac13-\\tfrac12\\right)=0.096\\ \\mathrm{kg\\,m^2}"},
      {text:"The original diagonal passes through the center of mass. Convert the shift to meters before adding the parallel-axis term.",
        math:"\\Delta I=2.5(0.020)^2=0.001\\ \\mathrm{kg\\,m^2}"},
    ],
    verify:"For the raised shaft, a panel point has squared distance d² + (0.020 m)² by a right triangle. Integrating this directly gives 0.097 kg·m². A shift along the diagonal itself would leave the line unchanged.",
  },
  sections: [
    {
      title: 'Select the measure that carries the mass',
      steps: [
        {
          text: 'For a thin wire use mass per length λ. If the wire follows a regular curve r(t), then ds = ‖r′(t)‖ dt. For example, a uniform semicircular wire of radius R has length πR and mass λπR. Sweeping its entire interior instead would use the wrong physical measure. For a thin plate use mass per area σ. For a three-dimensional body use mass per volume ρ. The differentials must combine to produce a mass.',
          math: String.raw`dm=\lambda\,ds,\qquad dm=\sigma\,dA,\qquad dm=\rho\,dV`,
        },
        {
          text: 'In a density model require nonnegative density throughout the body and positive total mass. A signed subtraction can still represent a hole when it removes material already included in a larger body.',
        },
        {
          text: 'Add the contributions to mass and to each first moment. Divide only after integration. If density is uniform, the common factor cancels from the center calculation.',
          math: String.raw`m=\int_B dm,\qquad\bar{\mathbf r}=\frac1m\int_B\mathbf r\,dm`,
        },
        {
          text: 'A reflection symmetry of both geometry and density puts the center on the reflection plane. Shape symmetry alone is insufficient. A hollow part can also have its mass center in empty space.',
        },
      ],
    },
    {
      title: 'Distance to which axis?',
      steps: [
        {
          text: 'Rotational inertia uses perpendicular distance to the chosen line. For a line through a point P with unit direction u, remove the parallel part or take a cross product.',
          math: String.raw`d_\perp=\|(\mathbf r-\mathbf P)\times\mathbf u\|,\qquad I=\int_B d_\perp^2\,dm`,
        },
        {
          text: 'About the z-axis the squared distance is x² + y². Motion along z changes neither that distance nor the inertia contribution of a fixed mass element.',
          math: String.raw`I_z=\iiint_B(x^2+y^2)\rho\,dV`,
        },
        {
          text: 'With mass in kilograms and distance in meters the result is in kg·m². A geometric second moment of area uses dA in place of dm and has units of length to the fourth power. These answer different questions.',
        },
        {
          text: 'For a thin plate in the xy-plane, Iₓ + Iᵧ = I_z for perpendicular axes through the same origin. For a thick solid the two in-plane-axis expressions each also include a z² term.',
        },
      ],
    },
    {title:'A wire parameter can stretch the mass scale',steps:[
      {text:'A uniform wire bends at right angles. From the origin it runs 2 cm along x. From the bend it advances 3 cm along y and 4 cm along z. Its line density is 2 g/cm. Find the mass moment of inertia about the z axis in g·cm².'},
      {text:'Give each straight piece its own parameter u from 0 to 1. One unit of parameter sweeps different lengths on the two pieces. Multiply each length by the density to get its mass per unit parameter.',
        math:'\\begin{aligned}\\mathbf r_1&=(2u,0,0)\\,\\mathrm{cm},&dm_1&=4\\,du\\,\\mathrm g\\\\\\mathbf r_2&=(2,3u,4u)\\,\\mathrm{cm},&dm_2&=10\\,du\\,\\mathrm g\\end{aligned}'},
      {text:'The second piece’s rise in z increases wire length and hence mass. Only x and y enter its squared distance from the spin axis.',
        math:'\\begin{aligned}I_z&=\\int_0^1 4(2u)^2\\,du+\\int_0^1 10(4+9u^2)\\,du\\\\&=\\frac{16}{3}+70=\\frac{226}{3}\\,\\mathrm{g\\,cm^2}\\end{aligned}'},
      {text:'Check the two pieces before adding. The second holds 10 g at squared radii from 4 to 13 cm², so its contribution must lie between 40 and 130 g·cm². Giving each piece half of the mass would already contradict their lengths.'}
    ]},
    {
      title: 'Shift a centroidal axis carefully',
      steps: [
        {
          text: 'Begin with an axis through the mass center. Shift to a parallel axis at perpendicular distance d. Expand the squared transverse distance in coordinates measured from the mass center.',
        },
        {
          text: 'The mixed term integrates to zero because the first moment about the center is zero. The remaining terms give the parallel-axis theorem.',
          math: String.raw`I_{\rm shifted}=I_{\rm center}+m d^2`,
        },
        {
          text: 'This formula compares parallel axes and the same collection of mass. If the first axis misses the center, recover the centroidal value first. Rotating the axis to a different direction generally requires a different calculation.',
        },
        {
          text: 'The radius of gyration k is the distance at which concentrating the same total mass on a ring would preserve this one inertia. It is the mass-weighted root mean square of perpendicular distance.',
          math: String.raw`k=\sqrt{I/m}`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A coating grows thicker to the right',
      prompt:
        'A thin plate occupies 0 ≤ x ≤ 2 and 0 ≤ y ≤ 1 in meters. Its areal density is 3(1 + x) kg/m² with x entered in meters. Find mass and mass center.',
      steps: [
        {
          text: 'The density has no y dependence. Every vertical strip balances at y = 0.5 m. Integrate its mass along x.',
          math: String.raw`m=\int_0^2 3(1+x)\,dx=12\,\mathrm{kg}`,
        },
        {
          text: 'For the horizontal center, weight the strip by its x-coordinate. The first moment is 14 kg·m.',
          math: String.raw`\bar x=\frac1{12}\int_0^2 3x(1+x)\,dx=\frac76\ \mathrm m`,
        },
      ],
      check:
        'The x-coordinate exceeds the geometric midpoint of 1 m and stays below the right edge. Replacing the density by its average would preserve mass but miss this shift.',
    },
    {
      title: 'A uniform disk and a rim',
      prompt:
        'Compare the central spin inertia of a thin uniform disk and a thin circular hoop. Each has mass M and radius R. Spin is about the line normal to its plane through the center.',
      steps: [
        {
          text: 'The disk has areal density M/(πR²). A ring of radius r and thickness dr carries mass 2πr dr times this density. Its inertia has two further factors of radius.',
          math: String.raw`I_{\rm disk}=\frac{2M}{R^2}\int_0^R r^3\,dr=\frac12 MR^2`,
        },
        {
          text: 'The hoop has all its mass at radius R. Its inertia is MR², twice that of the disk. The disk’s radius of gyration is R/√2.',
        },
      ],
      check:
        'Every element of the disk lies at or inside the hoop. Its mean squared distance must be smaller than the squared outer radius.',
    },
    {
      title: 'Cut a hole and keep one common axis',
      prompt:
        'A uniform disk of radius 0.10 m and initial mass 4 kg is centered at the origin in the xy-plane. A circular through-hole of radius 0.025 m is centered at x = 0.050 m, y = 0. Find the remaining center coordinate and spin inertia about the original z-axis.',
      steps: [
        {
          text: 'The hole’s mass fraction is the squared radius ratio, 1/16. Subtract 0.25 kg at x = 0.050 m from a disk centered at zero.',
          math: String.raw`\bar x=\frac{-0.25(0.050)}{4-0.25}\,\mathrm m\approx-0.003333\,\mathrm m`,
        },
        {
          text: 'The full disk inertia is 0.020 kg·m². To subtract the hole’s contribution about the same axis, add its centroidal inertia and offset term.',
          math: String.raw`I_{\rm hole}=0.25\left(\frac{0.025^2}{2}+0.050^2\right)\,\mathrm{kg\cdot m^2}`,
        },
        {
          text: 'Remaining inertia about the original axis is about 0.019297 kg·m². Finding inertia about a new parallel axis through the remaining center would require subtracting the remaining mass times the center shift squared.',
        },
      ],
      check:
        'The hole lowers inertia about the original axis and shifts the center in the opposite horizontal direction. Both effects vanish as the hole radius tends to zero.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt: 'A point mass of 2 kg is at (3, 4, 12) m. Find its mass moment of inertia about the z-axis.',
      label: 'Mass moment of inertia',
      unit: 'kg·m²',
      value: 50,
      abs: 0.001,
      slips: [
        {
          value: 338,
          feedback: 'That uses squared distance to the origin. The z-coordinate lies along the chosen axis.',
        },
        { value: 10, feedback: 'Use the square of the perpendicular distance in the inertia integral.' },
      ],
      hint: 'Project into the plane perpendicular to z first.',
      solution: [
        {
          text: 'Perpendicular distance is √(3² + 4²) = 5 m. Inertia is mass times squared distance.',
          math: String.raw`I_z=2(25)=50\ \mathrm{kg\cdot m^2}`,
        },
      ],
      check: 'Moving the point from z = 12 m to z = 0 would leave this result unchanged.',
    },
    {
      kind: 'choice',
      prompt:
        'A solid is geometrically symmetric across x = 0. Its density is greater at every interior point on the positive side than at its reflected partner. What follows for a body of positive volume?',
      options: [
        {
          text: 'Its center stays on x = 0.',
          feedback: 'The geometry pairs equal volumes, but those volumes carry different masses.',
        },
        {
          text: 'Its center shifts to positive x.',
          feedback: 'Each reflected pair contributes a positive net x first moment.',
        },
        {
          text: 'Its center shifts to negative x.',
          feedback: 'The heavier side contributes the larger positive moment. Recheck the sign.',
        },
      ],
      correct: 1,
      hint: 'Compare the moments of two equally sized volume elements at x and −x.',
      solution: [
        {
          text: 'For x positive the pair’s first moment is x times the difference between the positive-side and negative-side masses. That difference is positive. Divide the total by positive mass.',
        },
      ],
      check: 'Equal density at every reflected pair would instead make the first moment vanish.',
    },
    {
      kind: 'number',
      prompt:
        'A part has mass 6 kg and inertia 0.18 kg·m² about a shaft. The parallel line through its mass center is 0.10 m from that shaft. Find the inertia about this centroidal line.',
      label: 'Centroidal inertia',
      unit: 'kg·m²',
      value: 0.12,
      abs: 0.0001,
      slips: [
        {
          value: 0.24,
          feedback:
            'The given axis is already offset. Recover the smaller centroidal value by removing the offset term.',
        },
      ],
      hint: 'Write the given inertia on the left of the parallel-axis relation.',
      solution: [
        {
          text: 'The offset contribution is 6(0.10)² = 0.06 kg·m². Subtract it from the measured shaft value.',
          math: String.raw`I_C=0.18-0.06=0.12\ \mathrm{kg\cdot m^2}`,
        },
      ],
      check:
        'Among parallel axes with a fixed direction, the line through the mass center minimizes inertia.',
    },
    {
      kind: 'number',
      prompt:
        'A thin uniform rectangular plate has mass 3 kg and spans −2 ≤ x ≤ 2 and −1 ≤ y ≤ 1 in meters. Find the inertia about the y-axis through its center.',
      label: 'Inertia about y',
      unit: 'kg·m²',
      value: 4,
      abs: 0.001,
      slips: [
        { value: 1, feedback: 'That uses the spread along y and would give the inertia about x.' },
        {
          value: 5,
          feedback: 'That includes both coordinate spreads and describes the perpendicular z-axis.',
        },
      ],
      hint: 'Integrate x² against the uniform density. The strip height along y is 2 m.',
      solution: [
        {
          text: 'Areal density is 3/8 kg/m². Each vertical strip has distance |x| from the y-axis.',
          math: String.raw`I_y=\frac38\int_{-2}^2 2x^2\,dx=4\ \mathrm{kg\cdot m^2}`,
        },
      ],
      check: 'The plate’s squared radius of gyration is 4/3 m², below the maximum squared distance of 4 m².',
    },
    {
      kind: 'choice',
      prompt:
        'Two thin circular rings have the same mass. One has twice the radius of the other. How does the larger ring’s inertia about its own central axis normal to the plane compare?',
      options: [
        {
          text: 'Twice as large.',
          feedback: 'This would scale linearly with radius. Mass moment of inertia weights radius squared.',
        },
        {
          text: 'Eight times as large.',
          feedback:
            'Both masses are specified equal. An additional mass factor would require a different comparison.',
        },
        {
          text: 'Four times as large.',
          feedback:
            'Every mass element has twice the perpendicular distance, giving four times the squared distance.',
        },
      ],
      correct: 2,
      hint: 'Both rings concentrate a fixed mass at one radius.',
      solution: [
        {
          text: 'For a thin hoop I = MR². Holding M fixed and replacing R by 2R multiplies the result by four.',
        },
      ],
      check: 'The radius of gyration doubles even though moment of inertia quadruples.',
    },
  ],
  assignment: {
    title: 'Balance an axially graded rotor',
    brief:
      'A hollow cylindrical rotor fills 0.050 ≤ r ≤ 0.080 m and 0 ≤ z ≤ H = 0.240 m, at all azimuths. Its volume density is 2500(1 + z/H) kg/m³. Compare it to a rotor of the same shape with constant density 3750 kg/m³. Neglect end fittings.',
    deliverables: [
      'Find mass and center coordinates for the graded rotor. Compare with the uniform reference.',
      'Calculate the spin inertia about the z-axis and explain why the axial gradient does or does not change it.',
      'Calculate the graded rotor’s inertia about the x-axis at the bottom and about a parallel line through its mass center. Give a separate check on the difference.',
    ],
    review: [
      {
        text: 'Azimuthal symmetry sets both horizontal center coordinates to zero. The density varies linearly from 2500 to 5000 kg/m³ over a constant cross section, so its volume mean is 3750 kg/m³. Both masses equal 3750π(0.080² − 0.050²)(0.240) kg, about 11.0270 kg.',
      },
      {
        text: 'The graded axial center is the ratio of two one-dimensional integrals. Write u = z/H. Uniform density instead gives H/2 = 0.120 m.',
        math: String.raw`\bar z=H\frac{\int_0^1 u(1+u)\,du}{\int_0^1(1+u)\,du}=\frac59 H\approx0.13333\ \mathrm m`,
      },
      {
        text: 'Integrate the density over the full height at any fixed radius. Both rotors give the same areal mass, so corresponding annular strips have equal mass. For bore radius a and outer radius b, divide the integral of r³ by the integral of r over [a, b]. This gives (b⁴ − a⁴)/[2(b² − a²)] = (a² + b²)/2 for the mean squared radius. Multiplying by m gives 0.049070 kg·m² for either spin inertia.',
      },
      {
        text: 'About the bottom x-axis the squared distance is y² + z². By rotational symmetry the y² contribution is half the spin inertia. For the mean of z² the normalized numerator uses u²(1 + u), which integrates from 0 to 1 to give 1/3 + 1/4. Divide by 1 + 1/2 for the density weight and restore H². The result is 7H²/18.',
        math: String.raw`I_{x,0}=\frac12 I_z+m\frac7{18}H^2\approx0.271540\ \mathrm{kg\cdot m^2}`,
      },
      {
        text: 'Subtract m times the squared center height to get about 0.075504 kg·m² through the mass center. A direct integration of (z − z̄)² gives mean squared axial offset 13H²/162, recovering the same answer.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §5.6 · Calculating Centers of Mass and Moments of Inertia',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-6-calculating-centers-of-mass-and-moments-of-inertia',
      lookFor:
        'Compare the mass center with the geometric centroid, then track the squared distance to each axis in the inertia integrals.',
    },
  ],
} satisfies Week
