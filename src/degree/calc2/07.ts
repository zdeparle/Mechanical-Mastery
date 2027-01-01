import {weighted} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/07'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[weighted],
  id: '07',
  title: 'Work, fluid force and centers of mass',
  question:
    'Water pushes on a hatch with a known total force. Why can a latch calculation still come out too low?',
  goals: [
    'Build a work integral from a varying force or a varying lift distance.',
    'Calculate the net force and line of action on a vertical surface from a pressure difference.',
    'Locate the center of mass of a rod or a thin plate using first moments, including a cutout.',
  ],
  needs: [
    'Resolve signed force along a direction of motion.',
    'Use slices to express length, area and volume.',
    'Integrate polynomials and interpret a weighted mean.',
    'A 2 N force acts 0.30 m from a hinge, perpendicular to its arm. If the same moment comes from twice the arm, what force is needed? The product must still be 0.60 N·m.',
  ],
  workshop: '06-02',
  sections: [
    {
      title: 'Attach the right distance to the right force',
      steps: [
        {
          text: 'For one-dimensional motion, take a fixed positive axis. A short displacement dx contributes the parallel force times that signed displacement. A resisting force does negative work during a positive stroke.',
          math: String.raw`W=\int_a^b F_x(x)\,dx`,
        },
        {
          text: 'When pumping liquid, layers start at different heights. Measure y upward from the bottom. A layer with area A(y) and thickness dy has mass ρA(y) dy. Its weight travels a vertical distance H − y to an outlet above the liquid.',
          math: String.raw`dW=\rho g A(y)(H-y)\,dy`,
        },
        {
          text: 'This gives ideal lifting work for the removed layers when surface and outlet pressures match, changes in kinetic energy are negligible and losses are ignored. A motor efficiency would enter separately. Limits follow the layers actually removed.',
        },
      ],
    },
    {
      title: 'Weight a gate by pressure difference',
      steps: [
        {
          text: 'A still fluid of constant density adds pressure with depth. Measure z downward from its free surface. Subtract the pressure on the opposite side of a vertical plate. If the other side is at constant pressure, the surface difference p₀ supplies a uniform offset.',
          math: String.raw`\Delta p(z)=p_0+\rho gz`,
        },
        {
          text: 'A horizontal strip of width w(z) and thickness dz sees nearly one pressure. In the limit its force acts normal to the plate. Define positive force from the fluid toward the opposite side.',
          math: String.raw`dF=\Delta p(z)\,w(z)\,dz,\quad F=\int dF`,
        },
        {
          text: 'To locate the single force that gives the same turning effect, multiply each strip force by its depth measured from the same reference. For nonzero resultant force, divide the depth moment by that force. This locates the depth of the pressure center and suffices for a horizontal hinge. On an asymmetric plate, the lateral position requires another first moment, weighting each force element by its horizontal coordinate.',
          math: String.raw`z_{\rm cp}=\frac{\int z\,dF}{F},\quad M_{\rm hinge}=\int(z-z_h)\,dF`,
        },
        {
          text: 'Here positive hinge moment is defined as the sense produced by a positive force below the hinge. If pressure acts on both sides, choose a common coordinate and write each pressure over its own wetted region. A zero resultant can still leave a moment.',
        },
      ],
    },
    {
      title: 'The same first moment locates mass',
      steps: [
        {
          text: 'On a thin rod let λ(x) be mass per unit length. Replacing the rod with a point mass must preserve its total mass and first moment. With positive total mass, the center is the weighted mean of position.',
          math: String.raw`m=\int\lambda(x)\,dx,\quad\bar x=\frac{\int x\lambda(x)\,dx}{m}`,
        },
        {
          text: 'A uniform thin plate has constant mass per area, so that common factor cancels. For strips bounded by y = f(x) above y = g(x), write h = f − g and integrate across their horizontal span.',
          math: String.raw`A=\int h\,dx,\qquad \bar x=\frac1A\int xh\,dx`,
        },
        {
          text: 'The center of a vertical strip lies midway between its faces. Multiply this height by the strip area before summing. With unequal areal density along a strip, its geometric midpoint need not be its mass center.',
          math: String.raw`\bar y=\frac1A\int\frac{f+g}{2}h\,dx=\frac1{2A}\int(f^2-g^2)\,dx`,
        },
        {
          text: 'For a hole, subtract its mass and its moment from the full shape using the same origin. The centroid is a geometric property. It equals the mass center for uniform areal density. A pressure center uses a different weighting.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Stop a pump before the tank empties',
      prompt:
        'An open upright cylinder of radius 0.50 m contains water to height 2.0 m. Remove water until the depth is 0.50 m through an atmospheric outlet 3.0 m above the bottom. Find ideal lifting work using ρ = 1000 kg/m³ and g = 9.81 m/s².',
      steps: [
        {
          text: 'The removed volume corresponds to the layers initially between heights 0.50 and 2.0 m. Compare initial and final gravitational energy while neglecting losses and kinetic energy changes.',
          math: String.raw`W=9810\pi(0.50)^2\int_{0.50}^{2.0}(3-y)\,dy`,
        },
        {
          text: 'The cross-sectional area is constant, so the removed layers have mean elevation 1.25 m. The integral equals the removed depth times mean lift.',
          math: String.raw`W=9810\pi(0.50)^2(1.50)(1.75)\,\mathrm J\approx20.225\,\mathrm{kJ}`,
        },
      ],
      check:
        'Every removed layer moves up between 1.0 and 2.5 m. The mean lift of 1.75 m is plausible. Pumping the remaining water would require its own lower limits.',
    },
    {
      title: 'A submerged inspection panel',
      prompt:
        'A vertical rectangular panel 1.2 m wide extends from 1 to 3 m below a water surface. Both the surface and the dry back face are at atmospheric pressure. Find force, depth of its line of action and opening moment about the horizontal top edge. Use ρg = 9810 N/m³.',
      steps: [
        {
          text: 'Atmospheric pressure cancels. A depth z contributes pressure 9810z Pa with z in meters. Symmetry places the resultant on the vertical centerline.',
          math: String.raw`F=9810(1.2)\int_1^3 z\,dz=47088\,\mathrm N`,
        },
        {
          text: 'Weight once more by depth for the pressure center. The common scale cancels in the ratio.',
          math: String.raw`z_{\rm cp}=\frac{\int_1^3 z^2\,dz}{\int_1^3 z\,dz}=\frac{13}6\,\mathrm m`,
        },
        {
          text: 'The top edge is already 1 m below the surface. Subtract that depth before multiplying by the resultant.',
          math: String.raw`M=47088(13/6-1)\,\mathrm{N\cdot m}=54936\,\mathrm{N\cdot m}`,
        },
      ],
      check:
        'Pressure at the centroid times area gives the correct total force for this linear pressure law. Acting there would give 47088 N·m, too small because the deeper strips carry more force.',
    },
    {
      title: 'Balance a curved template',
      prompt:
        'A uniform thin sheet occupies the region above y = 0 and below y = 4 − x² with coordinates in centimeters. Find its mass center.',
      steps: [
        {
          text: 'The endpoints are x = ±2. Left-right symmetry gives a horizontal coordinate of zero. Double the area of the right half.',
          math: String.raw`A=2\int_0^2(4-x^2)\,dx=\frac{32}{3}\,\mathrm{cm}^2`,
        },
        {
          text: 'Each vertical strip has its center at half its height. The two identical halves cancel the factor one half in the vertical first moment.',
          math: String.raw`A\bar y=\int_0^2(4-x^2)^2\,dx=\frac{256}{15}\,\mathrm{cm}^3`,
        },
        {
          text: 'The vertical coordinate is 1.60 cm. The first moment of area had length cubed, so division by area returns a length.',
        },
      ],
      check:
        'The template becomes narrower toward the top. Its mass center should lie below the midheight of 2 cm.',
    },
    {
      title: 'How far should a sampler reach?',
      prompt:
        'A 300 mm strip carries a powder deposit with mass per length λ(x) = λ₀(1 − x/L)², where L is the strip length, λ₀ > 0 and x starts at the heavy end. A sampler removes everything from 0 to a. Would stopping at the deposit’s mass center collect 75% of its mass? Find the required reach.',
      steps: [
        {
          text: 'Each strip dx contributes λ(x) dx. Use u = x/L to put every limit on the same scale. The unknown density multiplier appears in both mass and first moment.',
          math: String.raw`M=\lambda_0L\int_0^1(1-u)^2\,du=\frac{\lambda_0L}3`,
        },
        {
          text: 'Weight each strip by its position to find the balance point. The dimensionless integral is 1/2 − 2/3 + 1/4.',
          math: String.raw`\bar x=\frac{\lambda_0L^2}{M}\int_0^1u(1-u)^2\,du=\frac L4=75\,\mathrm{mm}`,
        },
        {
          text: 'For collection, count all the mass up to a and divide by the total. This defines a function of the stop position.',
          math: String.raw`F(a)=\frac1M\int_0^a\lambda(x)\,dx=1-(1-a/L)^3,\quad 0\le a\le L`,
        },
        {
          text: 'At 75 mm the sampler collects 1 − (3/4)³ = 57.8125%. Set the remaining fraction to 1/4. The required reach is L times one minus the cube root of 1/4, about 111.012 mm.',
        },
      ],
      check:
        'Differentiating F gives λ(a)/M, which is positive inside the strip. The target has one solution. If a speck is chosen in proportion to mass, F(a) is also the probability that its position is at most a.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A linear spring has stiffness 4000 N/m. Increase its compression slowly from 20 to 50 mm, neglecting losses. How much positive work does the external agent supply?',
      label: 'External work',
      unit: 'J',
      value: 4.2,
      abs: 0.005,
      slips: [
        {
          value: 5,
          feedback:
            'Five joules is the total stored energy at final compression. The spring started with stored energy.',
        },
        {
          value: 1.8,
          feedback:
            'The spring was already loaded at the start. Integrate from its actual initial compression.',
        },
        {
          value: -4.2,
          feedback:
            'That is work done by the spring on the agent. The question asks for the opposite transfer.',
        },
      ],
      hint: 'Let x be compression measured from the relaxed state. The external compressive force is kx at each position.',
      solution: [
        {
          text: 'Use meters for both endpoints. Integrating the increasing force gives the change in elastic energy.',
          math: String.raw`W=\frac{4000}{2}(0.050^2-0.020^2)\,\mathrm J=4.20\,\mathrm J`,
        },
      ],
      check: 'Average force is halfway between 80 N and 200 N. Multiplying by 0.030 m gives the same work.',
    },
    {
      kind: 'choice',
      prompt:
        'A vertical rectangular gate has a horizontal top edge at the free surface and a bottom edge at depth H. Still water of uniform density pushes on one side, air at surface pressure on the other. At what depth should one horizontal force act along the gate’s centerline to match both total force and moment?',
      options: [
        {
          text: 'At H/2 below the surface.',
          feedback: 'That is the geometric center. The pressure field increases with depth.',
        },
        {
          text: 'At H/3 below the surface.',
          feedback: 'For this triangular pressure field H/3 is the distance up from the bottom.',
        },
        {
          text: 'At 2H/3 below the surface.',
          feedback:
            'The force-weighted mean depth lies below midheight because the deepest strips carry most of the load.',
        },
      ],
      correct: 2,
      hint: 'In the depth moment, each strip supplies one power of depth through pressure and a second through its moment arm.',
      solution: [
        {
          text: 'Width and specific weight are constants. They divide out of the pressure-weighted mean.',
          math: String.raw`z_{\rm cp}=\frac{H^3/3}{H^2/2}=\frac{2H}{3}`,
        },
      ],
      check:
        'A nearly uniform pressure offset much larger than the water pressure difference would move the center toward H/2.',
    },
    {
      kind: 'number',
      prompt:
        'An upright wall is 1 m wide. Still water reaches 2 m above its bottom on the left and 1 m on the right. Both surfaces are vented to the same air. Take rightward as positive and use ρg = 9810 N/m³. Find the net horizontal force in kN.',
      label: 'Net force',
      unit: 'kN',
      value: 14.715,
      abs: 0.00055,
      slips: [
        {
          value: 4.905,
          feedback:
            'Using only the difference in water levels omits the constant pressure difference across the bottom meter.',
        },
        {
          value: 24.525,
          feedback:
            'The two faces exert forces in opposite directions. Preserve the sign when combining them.',
        },
      ],
      hint: 'Integrate each triangular pressure field from its own free surface. Subtract the two forces after integration.',
      solution: [
        {
          text: 'A face with water depth H has force magnitude ρg times width times H²/2. Use both depths in the same unit.',
          math: String.raw`F=\tfrac{9810}{2}(2^2-1^2)\,\mathrm N=14.715\,\mathrm{kN}`,
        },
      ],
      check:
        'The bottom meter contributes 9.81 kN and the exposed upper meter adds 4.905 kN. Both net contributions point right.',
    },
    {
      kind: 'number',
      prompt:
        'On a 2 m rod, the line density in kg/m is 2 + x², where x is measured numerically in meters from the left end. Find the mass-center coordinate from that end.',
      label: 'Mass center',
      unit: 'm',
      value: 1.2,
      abs: 0.00055,
      slips: [
        { value: 1, feedback: 'The midpoint would suit a uniform rod. The right half gains more mass here.' },
        { value: 8, feedback: 'Eight is the numerical first moment in kg·m. Divide by total mass.' },
      ],
      hint: 'Form the mass and first moment separately. The moment integrand has one more factor of x.',
      solution: [
        {
          text: 'Integrate line density for mass and multiply by position for the first moment.',
          math: String.raw`m=\int_0^2(2+x^2)\,dx=\tfrac{20}3\,\mathrm{kg}`,
        },
        {
          text: 'Use the same origin in both integrals.',
          math: String.raw`\bar x=\frac{\int_0^2 x(2+x^2)\,dx}{20/3}\,\mathrm m=\frac8{20/3}\,\mathrm m=1.2\,\mathrm m`,
        },
      ],
      check: 'The higher density at the right shifts the center past 1 m. It stays inside the 2 m rod.',
    },
    {
      kind: 'choice',
      prompt:
        'Remove a circular hole entirely to the right of a uniform plate’s original mass center. The plate stays connected. What happens to the horizontal mass-center coordinate, measured from that original center with right positive?',
      options: [
        {
          text: 'It becomes negative.',
          feedback:
            'The removed part carried positive first moment. The remaining first moment is negative and its mass is positive.',
        },
        {
          text: 'It remains zero.',
          feedback: 'Removing a positive moment changes the balance even if density stays uniform.',
        },
        {
          text: 'It becomes positive.',
          feedback: 'Adding material on the right would do that. A cutout subtracts its moment.',
        },
      ],
      correct: 0,
      hint: 'Write the original first moment about the original center and subtract the removed moment.',
      solution: [
        {
          text: 'For plate mass M, removed mass m and positive hole center d, keep both numerator and denominator consistent.',
          math: String.raw`\bar x_{\rm remaining}=\frac{0-md}{M-m}<0`,
        },
      ],
      check:
        'As the hole mass tends to zero the shift tends to zero. A centered hole would produce zero shift.',
    },
  ],
  assignment: {
    title: 'Find the missing pressure allowance',
    brief:
      'A closed water tank has a vertical rectangular hatch 0.90 m wide and 1.20 m tall. Its horizontal top hinge lies 0.40 m below the free surface. Air above the water is 8.0 kPa above outside atmospheric pressure. A horizontal latch force normal to the hatch at the midpoint of the bottom edge resists opening. Assume still water with ρg = 9810 N/m³, an ideal hinge with no resisting couple and no other opening moments. Compare to a hypothetical 10.0 kN latch limit for this static model.',
    deliverables: [
      'Calculate net force, center of pressure depth and opening moment about the hinge. Give a sign convention.',
      'Find the resisting latch force magnitude. Check it against the stated limit and repeat with the surface vented.',
      'Find the largest nonnegative surface gauge pressure consistent with the model limit. Explain why omission of the gas pressure affects both force and its location.',
    ],
    review: [
      {
        text: 'Use y downward from the hinge, in meters. Define positive moment as opening. The pressure difference is the surface gauge term plus water pressure at depth 0.40 + y.',
        math: String.raw`F=0.90\int_0^{1.20}[8000+9810(0.40+y)]\,dy`,
      },
      {
        text: 'Net outward force is 19234.8 N. To take moments about the hinge, insert y under the integral. The pressure difference is 11924 + 9810y in pascals. The moment is 0.90[11924(1.20²/2) + 9810(1.20³/3)] = 12812.256 N·m. Add the hinge depth to the moment-to-force ratio to obtain 1.0661 m below the free surface.',
      },
      {
        text: 'Divide moment by the 1.20 m latch arm. Required force is 10.677 kN, beyond the model limit. Vented force on the hatch is 10594.8 N at depth 1.120 m. The vented latch demand is 6.357 kN.',
      },
      {
        text: 'The uniform gas contribution acts at midheight, 0.60 m below the hinge. The water contribution acts 0.72 m below it. Adding gas pressure raises the total force while shortening its effective lever arm. The latch must resist half the uniform gas force in addition to the vented demand. With p₀ in pascals, solve the linear inequality below.',
        math: String.raw`6356.88+0.54p_0\le10000,\qquad p_0\le\frac{10000-6356.88}{0.54}\,\mathrm{Pa}\approx6746.52\,\mathrm{Pa}`,
      },
      {
        text: 'The uniform part shifts the resultant toward the geometric center as its magnitude increases. This static calculation excludes transients, strength variability and load factors. A hardware rating would require that additional evidence.',
      },
    ],
  },
  readings: [
    {
      title: 'Penn State STAT 414, Lesson 14 · Continuous Random Variables',
      url: 'https://online.stat.psu.edu/stat414/Lesson14',
      lookFor: 'Compare a weighted mean with the upper limit needed to accumulate a given fraction.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §2.5 · Physical Applications',
      url: 'https://openstax.org/books/calculus-volume-2/pages/2-5-physical-applications',
      lookFor:
        'Contrast layer lift distance with pressure depth. In each setup, identify the units of the differential contribution.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §2.6 · Moments and Centers of Mass',
      url: 'https://openstax.org/books/calculus-volume-2/pages/2-6-moments-and-centers-of-mass',
      lookFor: 'Trace the midpoint of a thin strip into its first moment and check the reference axis.',
    },
    {
      title: 'University of Texas at Austin, CE 319F · Hydrostatic Forces',
      url: 'https://caee.webhost.utexas.edu/prof/kinnas/319LAB/Lab/lab%202-HydroStatic%20Forces/Lab2Statics.htm',
      lookFor:
        'In the plane-surface experiment, distinguish the predicted force location from the independent pivot-moment observation.',
    },
  ],
} satisfies Week
