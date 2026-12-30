import figures from '../figures/calc3/08'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Triple integrals and coordinate choices',

  question:
    'A hopper has curved inner and outer walls, a cone-shaped opening and one blocked sector. Which coordinate system makes the capacity easiest to verify?',
  goals: [
    'Describe a solid by a base region and ordered limits for the remaining coordinate.',
    'Translate surfaces among Cartesian, cylindrical and spherical coordinates with explicit angle conventions.',
    'Choose and verify the volume scale factor, then use it to calculate a volume or an average.',
  ],
  needs: [
    'Build a double integral over a projected region.',
    'Express a plane through its intercepts.',
    'Use polar coordinates and spherical right triangles.',
  ],
  workshop: '03-01',
  sections: [
    {
      title: 'Project the solid before choosing limits',
      steps: [
        {
          text: 'A triple integral adds a local quantity per volume over small boxes or curved cells. Integrating one gives volume. If a vertical line through each base point meets the solid in one segment, its endpoints give the inner limits.',
          math: String.raw`\iiint_E f\,dV=\iint_D\int_{z_-(x,y)}^{z_+(x,y)}f(x,y,z)\,dz\,dA`,
        },
        {
          text: 'Find the base by asking where the upper surface stays at least as high as the lower one. Solving their equality often locates the boundary. Check other side constraints as well.',
        },
        {
          text: 'When the inner integral contains one, it gives thickness. For a volume mean of f divide its integral by volume. For a mass-weighted mean include density in both numerator and denominator.',
        },
      ],
    },
    {
      title: 'Cylinders keep one ordinary height',
      steps: [
        {
          text: 'Cylindrical coordinates use the distance r from the z-axis, azimuth θ in the xy-plane and signed height z. Measure θ from positive x toward positive y.',
          math: String.raw`x=r\cos\theta,\quad y=r\sin\theta,\quad dV=r\,dz\,dr\,d\theta`,
        },
        {
          text: 'The polar area factor comes from the horizontal projection. Extruding the patch vertically multiplies by dz. The volume factor is r even for a tall, narrow element.',
        },
        {
          text: 'On the lateral surface of a circular cylinder centered on the z-axis, r is constant. A cone with vertex at the origin and axis along z can have z proportional to r. A sphere centered at the origin has r² + z² constant. Choose the coordinate that isolates the simplest pair of bounds.',
        },
      ],
    },
    {
      title: 'Spheres need a distance and two angles',
      steps: [
        {
          text: 'Use ρ for distance from the origin, θ for azimuth and φ for inclination measured down from positive z. Inclination runs from zero to π. Elevation above the horizontal would use a different convention.',
          math: String.raw`r=\rho\sin\phi,\quad z=\rho\cos\phi,\quad x=r\cos\theta,\quad y=r\sin\theta`,
        },
        {
          text: 'The three short edges have lengths approximately dρ, ρ dφ and ρ sin φ dθ. Their product supplies the spherical volume scale.',
          math: String.raw`dV=\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`,
        },
        {
          text: 'A sphere centered at the origin fixes ρ. A cone with vertex at the origin and axis along z can fix φ. A half-plane bounded by the z-axis fixes θ. An azimuthal sector between two such half-planes gives an interval of θ values. Inspect which side of a cone is intended using a sample point.',
        },
        {
          text: 'The z-axis has no unique azimuth, and the origin has neither unique angle. For a bounded continuous integrand these sets have zero volume and do not change the accumulated total.',
        },
      ],
    },
    {title:'Which rays actually reach the material?',steps:[
      {text:'A solid lies inside a sphere of radius 2 m centered at (0, 0, 2) m and outside a sphere of radius 2 m centered at the origin. Keep the polar axis along positive z and use numerical lengths in meters.'},
      {text:'The outer condition is x² + y² + (z − 2)² ≤ 4. Insert z = ρ cos φ and x² + y² + z² = ρ². The exclusion already requires ρ ≥ 2, so division by ρ is safe here.',
        math:'\\rho^2\\le 4\\rho\\cos\\phi\\quad\\Longrightarrow\\quad 2\\le\\rho\\le4\\cos\\phi'},
      {text:'Both inequalities can hold only where cos φ ≥ 1/2. Beyond π/3 the interval is empty. Reversing the limits there would subtract volume from a different direction.'},
      {text:'All azimuths remain available. Integrate in ρ and use u = cos φ for the remaining integral.',
        math:'\\begin{aligned}V&=\\frac{2\\pi}{3}\\int_0^{\\pi/3}(64\\cos^3\\phi-8)\\sin\\phi\\,d\\phi\\\\&=\\frac{2\\pi}{3}\\int_{1/2}^1(64u^3-8)\\,du=\\frac{22\\pi}{3}\\,\\mathrm{m^3}\\end{aligned}'},
      {text:'Check a boundary ray. At φ = π/3 the only allowed point on that ray lies at ρ = 2 and z = 1. The two spheres meet precisely in the horizontal plane z = 1.'}
    ]},
  ],
  worked: [
    {
      title: 'A wedge between three coordinate planes',
      prompt:
        'Find the volume of the first-octant solid cut off by x/2 + y/3 + z/6 = 1. Coordinates are in centimeters.',
      steps: [
        {
          text: 'At fixed x and y, the upper surface is z = 6 − 3x − 2y. Requiring a nonnegative height gives the triangular base.',
          math: String.raw`V=\int_0^2\int_0^{3-3x/2}\int_0^{6-3x-2y}1\,dz\,dy\,dx`,
        },
        {
          text: 'The first integral gives height. Integrating in y then gives the triangular cross-sectional area (6 − 3x)²/4.',
          math: String.raw`V=\frac14\int_0^2(6-3x)^2\,dx=6\ \mathrm{cm}^3`,
        },
      ],
      check:
        'The tetrahedron has a right-triangle base of area 3 cm² and perpendicular height 6 cm. One third of their product is 6 cm³.',
    },
    {
      title: 'A bowl below a level cover',
      prompt:
        'In dimensionless coordinates a solid lies above z = x² + y² and below z = 4. Find its volume and mean height coordinate.',
      steps: [
        {
          text: 'The two surfaces meet at radius two. Cylindrical columns run from z = r² to z = 4. Their height vanishes at the rim.',
          math: String.raw`V=2\pi\int_0^2(4-r^2)r\,dr=8\pi`,
        },
        {
          text: 'For the first moment, integrate z over each column before averaging. A column’s mean coordinate is halfway between its ends.',
          math: String.raw`\iiint_E z\,dV=2\pi\int_0^2\frac{16-r^4}{2}r\,dr=\frac{64\pi}{3}`,
        },
        { text: 'Divide by the full volume to get mean height 8/3.' },
      ],
      check:
        'Horizontal sections have area πz for 0 ≤ z ≤ 4. Integrating this area and its product with z independently returns the same mean, above midheight.',
    },
    {
      title: 'One solid with two natural descriptions',
      prompt:
        'Find the volume inside a sphere of radius 3 m and above the cone z = √(x² + y²). Both surfaces are centered on the origin and the cone opens upward.',
      steps: [
        {
          text: 'Above the cone means z ≥ r. In spherical coordinates this requires 0 ≤ φ ≤ π/4. Every azimuth and every radius up to 3 m is included.',
          math: String.raw`V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^3\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`,
        },
        {
          text: 'The radial factor integrates to nine. The inclination factor integrates to 1 − cos(π/4), giving 18π(1 − 1/√2) m³.',
        },
        {
          text: 'In cylindrical coordinates the cone meets the sphere at r = 3/√2. A vertical segment runs from r to √(9 − r²). This gives a separate setup for checking the result.',
          math: String.raw`V=2\pi\int_0^{3/\sqrt2}(\sqrt{9-r^2}-r)r\,dr`,
        },
      ],
      check:
        'The volume is less than one upper hemisphere. Replacing the cone condition with z ≥ 0 would extend inclination to π/2 and give 18π m³. Removing every angular restriction would give the full ball, 36π m³.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'Which inclination bounds describe the lower half of the ball of radius 5 centered at the origin? Measure φ from positive z. Use all azimuths and 0 ≤ ρ ≤ 5.',
      options: [
        {
          text: '−π/2 ≤ φ ≤ 0.',
          feedback:
            'This treats φ as signed elevation from the horizontal. The stated convention measures down from positive z.',
        },
        { text: 'π/2 ≤ φ ≤ π.', feedback: 'Cosine is nonpositive on this interval, giving z ≤ 0.' },
        {
          text: '0 ≤ φ ≤ π/2.',
          feedback: 'This covers the upper hemisphere, since z = ρ cos φ is nonnegative.',
        },
      ],
      correct: 1,
      hint: 'Write the expression for z and choose the sign of its cosine.',
      solution: [
        {
          text: 'The horizontal plane has φ = π/2 away from the origin. Continuing toward negative z increases inclination to π.',
        },
      ],
      check:
        'The integral of sin φ over either hemisphere is one. Equal volumes illustrate why a numerical volume check alone cannot distinguish the two sides.',
    },
    {
      kind: 'number',
      prompt:
        'A pipe section has constant inner radius 2 cm, outer radius 3 cm and length 10 cm. Find its material volume to two decimal places in cm³.',
      label: 'Volume of material',
      unit: 'cm³',
      value: 50 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 20 * Math.PI,
          feedback: 'A constant integral over radius alone omits the cylindrical area factor r.',
        },
        { value: 90 * Math.PI, feedback: 'The inner cylinder is empty. Exclude radii below two.' },
      ],
      hint: 'Integrate a full azimuth, a constant height and radii from two to three.',
      solution: [
        {
          text: 'Integrate the cylindrical Jacobian over each radial interval.',
          math: String.raw`V=2\pi(10)\int_2^3 r\,dr=50\pi\,\mathrm{cm}^3\approx157.08\,\mathrm{cm}^3`,
        },
      ],
      check: 'The annular end area is 5π cm². Multiplying by length gives the same material volume.',
    },
    {
      kind: 'number',
      prompt:
        'A ball has radius 2 m. Compute the volume-mean squared distance to the center, to two decimal places in m².',
      label: 'Mean squared distance',
      unit: 'm²',
      value: 12 / 5,
      abs: 0.005,
      slips: [
        {
          value: 4 / 3,
          feedback:
            'Uniform radial spacing underweights the outer shells. Each shell has volume proportional to radius squared.',
        },
        { value: 4, feedback: 'Four is the squared surface radius. Interior points are closer.' },
      ],
      hint: 'The two angular factors cancel between numerator and denominator. Keep the radial factor ρ² in both.',
      solution: [
        {
          text: 'Spherical shells carry weight 4πρ² dρ. Multiply this by ρ² for the numerator and use the shell volume alone for the denominator. After the common 4π cancels, the mean is 2.40 m².',
          math: String.raw`\overline{\rho^2}=\frac{\int_0^2\rho^4\,d\rho}{\int_0^2\rho^2\,d\rho}=\frac{12}{5}\,\mathrm{m}^2`,
        },
      ],
      check:
        'The result lies between the squared center and surface distances, with greater weight near the surface.',
    },
    {
      kind: 'choice',
      prompt:
        'The solid satisfies x² + y² ≤ z ≤ 9. If z is the outer variable, what radial range belongs to each height?',
      options: [
        { text: '0 ≤ r ≤ √z.', feedback: 'At fixed z the cross section is a disk bounded by r² = z.' },
        { text: '0 ≤ r ≤ z².', feedback: 'Solving r² ≤ z for nonnegative radius requires a square root.' },
        {
          text: '√z ≤ r ≤ 3.',
          feedback: 'Those points lie outside the bowl at this height, inside its bounding cylinder.',
        },
      ],
      correct: 0,
      hint: 'Test the cross sections at z = 0 and z = 9.',
      solution: [
        {
          text: 'The allowed heights span zero through nine. For each height all smaller radii than √z are included, giving disk area πz.',
        },
      ],
      check: 'The sections grow from a point at the bottom to a disk of radius three at the top.',
    },
    {
      kind: 'number',
      prompt:
        'A rectangular box occupies 0 ≤ x ≤ 2, 0 ≤ y ≤ 3 and 0 ≤ z ≤ 1 in meters. Density in kg/m³ is 4 + 2z with z entered in meters. Find the mass.',
      label: 'Mass',
      unit: 'kg',
      value: 30,
      abs: 0.001,
      slips: [
        { value: 24, feedback: 'Using only the base density overlooks its rise with height.' },
        { value: 5, feedback: 'That is the mean density. Multiply by the full volume.' },
      ],
      hint: 'Integrate the density along a vertical column first. Every column has the same height and density law.',
      solution: [
        {
          text: 'Each column has integrated density 5 kg/m². Multiplying by the footprint gives mass.',
          math: String.raw`m=(2)(3)\int_0^1(4+2z)\,dz=30\,\mathrm{kg}`,
        },
      ],
      check:
        'At the bottom the density is 4 kg/m³ and at the top it is 6 kg/m³. The linear variation makes their mean exact here.',
    },
  ],
  assignment: {
    title: 'How much catalyst fits between the liners?',
    brief:
      'A chamber lies between concentric spheres of radii 0.20 and 0.40 m. It covers directions within 45° of positive z. A service vane excludes one full azimuthal wedge 30° wide across all these radii and inclinations. Ideal bulk density is 725 kg/m³, already accounting for voids. The process needs 23.0 kg per fill.',
    deliverables: [
      'Give spherical bounds and calculate usable volume in liters. Explain why the fractional loss from the vane is simple here.',
      'Find the mass and determine whether one fill meets the stated target.',
      'Calculate the mean vertical coordinate of the usable chamber relative to the sphere center. Determine whether removing this particular wedge changes it.',
    ],
    review: [
      {
        text: 'Choose the zero of azimuth at one edge of the usable region. The span is 11π/6. Inclination runs from 0 to π/4 and radius from 0.20 to 0.40 m.',
        math: String.raw`V=\frac{11\pi}{6}\left(1-\frac1{\sqrt2}\right)\frac{0.40^3-0.20^3}{3}`,
      },
      {
        text: 'The usable volume is about 0.0314896 m³, or 31.490 L. The excluded wedge removes one twelfth of the original region. Multiplication by bulk density gives about 22.83 kg, short by 0.17 kg.',
      },
      {
        text: 'For mean z insert ρ cos φ into the numerator integral. The radial and inclination limits are the same at every usable azimuth. The volume element and the height ρ cos φ are independent of azimuth too, so the common factor 11π/6 cancels. The wedge can shift horizontal coordinates without changing this vertical mean.',
        math: String.raw`\bar z=\frac{\int_{0.2}^{0.4}\rho^3\,d\rho}{\int_{0.2}^{0.4}\rho^2\,d\rho}\,\frac{\int_0^{\pi/4}\cos\phi\sin\phi\,d\phi}{\int_0^{\pi/4}\sin\phi\,d\phi}`,
      },
      {
        text: 'The radial ratio is 9/28 m and the inclination ratio is (1 + 1/√2)/2. Their product gives a mean height of about 0.27436 m. It lies between the lowest vertical coordinate 0.20/√2 m and the highest coordinate 0.40 m.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §2.7 · Cylindrical and Spherical Coordinates',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-7-cylindrical-and-spherical-coordinates',
      lookFor:
        'Translate a point between the two angle conventions and verify the sign of its vertical component.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §5.4 · Triple Integrals',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-4-triple-integrals',
      lookFor: 'Look at the base projection implied by each order of integration.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §5.5 · Triple Integrals in Cylindrical and Spherical Coordinates',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-5-triple-integrals-in-cylindrical-and-spherical-coordinates',
      lookFor:
        'Follow the cylindrical and spherical scale factors and confirm the angle names before comparing formulas.',
    },
  ],
} satisfies Week
