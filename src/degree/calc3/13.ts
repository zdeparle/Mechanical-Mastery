import figures from '../figures/calc3/13'
import type { Week } from '../types'

export default {
  figures,
  id: '13',
  title: 'Surface integrals and flux',

  question:
    'A curved hood needs a coating and a flow measurement. Why does one calculation use the full area while the other needs a signed projection?',
  goals: [
    'Construct a regular surface parameterization with a chosen orientation and single coverage.',
    'Evaluate a scalar integral using the true area scale and a flux integral using a vector area element.',
    'Check orientation, units and the contributions of any edges, caps or seams.',
  ],
  needs: [
    'Differentiate a vector map with respect to two parameters.',
    'Use an ordered cross product and a signed dot product.',
    'Integrate over a planar or polar parameter region.',
  ],
  workshop: '11-02',
  onPaper: {
    after: 'Graphs over the horizontal plane',
    title: 'Flow through a curved screen',
    ask: 'What is the net volume flow through a screen shaped by z = 2 − x² over −1 ≤ x ≤ 1 and 0 ≤ y ≤ 1? Orient it upward. Use numerical coordinates in meters and the velocity (3x, 4y, −2) in m/s. Integrate over the curved screen only.',
    steps: [
      {
        text: 'The surface slopes along x alone. Use the upward vector area per unit horizontal area. It already contains the slope factor. Motion parallel to y contributes nothing.',
        math: '\\mathbf v\\cdot(-z_x,-z_y,1)=(3x)(2x)-2=6x^2-2',
      },
      {
        text: 'The y interval has unit length. The x component contributes +4 m³/s, exactly canceling the −4 m³/s from the downward velocity.',
        math: '\\begin{aligned}\\Phi&=\\int_{-1}^{1}(6x^2-2)\\,dx\\\\&=\\left[2x^3-2x\\right]_{-1}^{1}=0\\end{aligned}',
      },
    ],
    verify:
      'Flow reverses its sign through the screen at x = ±1/√3 m. The middle strip contributes about −1.54 m³/s and the outer strips together contribute +1.54 m³/s. A zero net reading hides local transfer in both directions.',
  },
  sections: [
    {
      title: 'Two tangent directions describe a patch',
      steps: [
        {
          text: 'A surface parameterization r(u,v) supplies a position in space for each point of a plane region D. Hold one parameter fixed and vary the other to get two tangent vectors. Where their cross product is nonzero, they span the tangent plane.',
        },
        {
          text: 'A small parameter rectangle maps approximately to a parallelogram. Its physical area is controlled by the magnitude of the ordered cross product.',
          math: String.raw`dS=\|\mathbf r_u\times\mathbf r_v\|\,du\,dv`,
        },
        {
          text: 'Choose bounds that trace the desired patch once. Split a surface into smooth pieces where necessary. Common edges contribute no area to an ordinary bounded surface integral. A duplicated face would count twice.',
        },
        {
          text: 'For a scalar density per true surface area, evaluate the density at the physical point before multiplying by the scale factor.',
          math: String.raw`\iint_S \sigma\,dS=\iint_D\sigma(\mathbf r(u,v))\,\|\mathbf r_u\times\mathbf r_v\|\,du\,dv`,
        },
      ],
    },
    {
      title: 'Choose a side before computing flux',
      steps: [
        {
          text: 'Flux through an oriented surface measures a field component through the surface. Select a continuous unit normal n on each smooth piece. Positive flux points along the chosen normal.',
          math: String.raw`\Phi=\iint_S\mathbf F\cdot\mathbf n\,dS`,
        },
        {
          text: 'With the correct order of parameters the normalizing factor cancels the scalar area scale. The cross product already includes both direction and area.',
          math: String.raw`\mathbf n\,dS=(\mathbf r_u\times\mathbf r_v)\,du\,dv`,
        },
        {
          text: 'Evaluate the cross product at one convenient regular point and check which way it points. Reverse it if necessary, checking compatible orientations across pieces. An outward normal on an inner cavity points into the cavity.',
        },
        {
          text: 'Integrating a velocity field in m/s against vector area gives volume flow in m³/s. Multiplying the field by mass density first gives mass flow in kg/s. Tangential motion contributes zero normal flow.',
        },
      ],
    },
    {
      title: 'Graphs over the horizontal plane',
      steps: [
        {
          text: 'For z = g(x,y), take r = (x,y,g). The x and y tangents have an ordered cross product with positive third component, giving the upward orientation.',
          math: String.raw`\mathbf r_x\times\mathbf r_y=(-g_x,-g_y,1)`,
        },
        {
          text: 'The scalar area element depends on both slopes. For flux use signed products with the three field components evaluated at z = g(x,y).',
          math: String.raw`\begin{aligned}dS&=\sqrt{1+g_x^2+g_y^2}\,dx\,dy\\ \mathbf F\cdot\mathbf n\,dS&=(-P g_x-Q g_y+R)\,dx\,dy\end{aligned}`,
        },
        {
          text: 'A constant vertical field sees only horizontal projected area on an upward graph. A horizontal field can cross a sloped patch as well. At vertical faces choose a different projection or parameterize directly.',
        },
      ],
    },
    {title:'How a changing field alters a flux reading',steps:[
      {text:'A fixed horizontal screen has an upward normal. A uniform upward velocity of 0.8 m/s increases at 0.3 m/s². Software reports volume flow through a circular part of the screen. At this instant the selected radius is 0.50 m.'},
      {text:'For a fixed bounded patch and a field with continuous time derivative, integrate the local time derivative over that same patch. The area and orientation do not change.',
        math:'\\frac{d\\Phi}{dt}=\\iint_S \\frac{\\partial\\mathbf v}{\\partial t}\\cdot\\mathbf n\\,dS=0.075\\pi\\,\\mathrm{m^3/s^2}'},
      {text:'Now let the software expand the selected radius at 0.10 m/s. An extra thin ring contributes flow even if the velocity field holds steady. Differentiate the reported quantity itself.',
        math:'\\begin{aligned}\\Phi&=\\pi R^2v\\\\\\dot\\Phi&=\\pi R^2\\dot v+2\\pi R\\dot Rv\\\\&=(0.075+0.080)\\pi\\,\\mathrm{m^3/s^2}\\end{aligned}'},
      {text:'Setting the radius rate to zero recovers the fixed-patch result. Both readings use the same physical velocity. The second also changes which points the software includes.'}
    ]},
  ],
  worked: [
    {
      title: 'A sloped screen',
      prompt:
        'A screen follows z = 5 − 2x + y above 0 ≤ x ≤ 1 and 0 ≤ y ≤ 2, with coordinates in meters. A constant velocity is (3, 4, −1) m/s. Find actual area and upward-oriented flux.',
      steps: [
        {
          text: 'The graph slopes are −2 and 1. Its upward vector area per unit horizontal area is (2, −1, 1). The magnitude is √6. Multiplying by the footprint area gives 2√6 m².',
        },
        {
          text: 'Take the dot product with the unnormalized area vector. The horizontal components more than offset the negative vertical speed.',
          math: String.raw`\Phi=(3\cdot2-4-1)(2)=2\ \mathrm{m^3/s}`,
        },
      ],
      check:
        'The unit-normal speed is 1/√6 m/s. Multiplying by 2√6 m² recovers 2 m³/s. Reversing orientation would negate the flux and preserve the area.',
    },
    {
      title: 'The side of a cylinder',
      prompt:
        'A cylinder of radius R and height H is centered on the z-axis and extends from z = 0 to z = H. On its curved side, a velocity field in SI coordinates is (kx, ky, c), where k has units s⁻¹ and c has units m/s. Find outward flux through the side only.',
      steps: [
        {
          text: 'Use r(θ,z) = (R cos θ, R sin θ, z). Cross the angular tangent with the height tangent. At θ = 0 the result should point along positive x.',
          math: String.raw`\mathbf r_\theta\times\mathbf r_z=(R\cos\theta,R\sin\theta,0)`,
        },
        {
          text: 'The axial speed c is tangential to this surface. The dot product is the constant kR². Integrate over a full turn and height H.',
          math: String.raw`\Phi_{\rm side}=\int_0^H\int_0^{2\pi}kR^2\,d\theta\,dz=2\pi kR^2H`,
        },
      ],
      check:
        'Normal speed kR times lateral area 2πRH gives the same result. The end caps would each receive axial flow with opposite outward signs.',
    },
    {
      title: 'A coating heavier near the top',
      prompt:
        'The curved upper hemisphere of radius 2 m centered at the origin carries coating density σ = 1 + z/2 kg/m² with z in meters. Determine coating mass on the curved surface alone.',
      steps: [
        {
          text: 'Use inclination φ from positive z and azimuth θ. On a sphere of radius two, meridian length is 2 dφ and circumferential length is 2 sin φ dθ.',
          math: String.raw`dS=4\sin\phi\,d\phi\,d\theta,\qquad \sigma=1+\cos\phi`,
        },
        {
          text: 'Inclination spans zero through π/2. Substitute u = cos φ for the remaining integral.',
          math: String.raw`m=8\pi\int_0^{\pi/2}(1+\cos\phi)\sin\phi\,d\phi=12\pi\ \mathrm{kg}`,
        },
      ],
      check:
        'The curved area is 8π m², so the inferred average is 1.5 kg/m², between the rim and apex values.',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A graph has constant slopes gₓ = 3 and gᵧ = 4 over a rectangular horizontal footprint of area 2 m². Find the true surface area to three decimal places.',
      label: 'Surface area',
      unit: 'm²',
      value: 2 * Math.sqrt(26),
      abs: 0.00055,
      slips: [
        {
          value: 10,
          feedback:
            'The cross product also has a vertical component of one. Keep its square in the magnitude.',
        },
        { value: 2, feedback: 'That is the horizontal projection. A sloped graph covers more area.' },
      ],
      hint: 'Form the upward vector area per unit horizontal footprint first.',
      solution: [
        {
          text: 'The upward vector area factor is (−3, −4, 1). Its magnitude is √26.',
          math: String.raw`S=2\sqrt{26}\ \mathrm{m}^2\approx10.198\ \mathrm{m}^2`,
        },
      ],
      check: 'For a constant slope this factor is uniform across the entire footprint.',
    },
    {
      kind: 'choice',
      prompt:
        'You have already computed rᵤ × rᵥ with the desired orientation. Which integrand gives flux per unit parameter area?',
      options: [
        {
          text: 'The field magnitude times the cross-product magnitude.',
          feedback: 'This treats all motion as positive and normal. Purely tangent motion should give zero.',
        },
        {
          text: 'The field dotted with the ordered cross product.',
          feedback: 'That dot product contains the signed normal component and the physical area factor.',
        },
        {
          text: 'The field dotted with the unit normal alone.',
          feedback: 'That is flux per unit physical area. The parameter patch still needs its area scale.',
        },
      ],
      correct: 1,
      hint: 'Write n dS as a single vector quantity.',
      solution: [
        {
          text: 'Unit normalization divides by cross-product magnitude. The area scale multiplies by the same magnitude, leaving the original oriented cross product.',
        },
      ],
      check:
        'At a point, doubling one tangent vector while keeping the other fixed doubles the ordered cross product. A change in the angle between the tangents can also change the area scale.',
    },
    {
      kind: 'number',
      prompt:
        'A constant velocity (0, 0, −3) m/s crosses an upward-oriented graph over a disk of radius 2 m. The graph covers the disk once. Give signed flux to two decimal places in m³/s.',
      label: 'Signed volume flow',
      unit: 'm³/s',
      value: -12 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 12 * Math.PI,
          feedback: 'The velocity points down and the chosen normal points up. Preserve the negative sign.',
        },
      ],
      hint: 'The upward area vector has vertical component one per unit horizontal area, independent of slope.',
      solution: [
        {
          text: 'The two horizontal velocity components vanish. Integrate the constant −3 over the footprint.',
          math: String.raw`\Phi=-3(4\pi)\ \mathrm{m^3/s}\approx-37.70\ \mathrm{m^3/s}`,
        },
      ],
      check: 'Changing the graph height while keeping one upward sheet over this disk preserves the result.',
    },
    {
      kind: 'number',
      prompt:
        'A parameterization in centimeters is r(u,v) = (2u, v, u + 2v) on the unit square. The sheet has constant areal density 0.50 g/cm². Find its mass to three decimal places.',
      label: 'Sheet mass',
      unit: 'g',
      value: Math.sqrt(21) / 2,
      abs: 0.00055,
      slips: [
        {
          value: 1,
          feedback: 'The horizontal projection has area two. Coating mass follows the sloping patch itself.',
        },
        { value: Math.sqrt(21), feedback: 'That gives the surface area in cm². Apply the density in g/cm².' },
      ],
      hint: 'Cross (2, 0, 1) with (0, 1, 2). Use the length of the resulting vector.',
      solution: [
        {
          text: 'The ordered cross product is (−1, −4, 2), with norm √21. The parameter area is one.',
          math: String.raw`m=0.50\sqrt{21}\ \mathrm g\approx2.291\ \mathrm g`,
        },
      ],
      check:
        'The mass exceeds the value based on horizontal projection alone, as required for this tilted patch.',
    },
    {
      kind: 'choice',
      prompt:
        'A spherical shell surrounds a concentric spherical cavity. For outward flux from the material, how should the inner unit normal point?',
      options: [
        {
          text: 'Radially toward the center.',
          feedback: 'Leaving the material through its inside wall means moving into the void.',
        },
        {
          text: 'Radially away from the center.',
          feedback:
            'At the inner surface that direction enters the material. It reverses the required inner contribution.',
        },
        {
          text: 'Tangent to the cavity wall.',
          feedback: 'A tangent does not define a normal area element.',
        },
      ],
      correct: 0,
      hint: 'Take a short step in the proposed normal direction. Does it move out of the material?',
      solution: [
        {
          text: 'On a concentric shell the outer normal points radially out and the inner normal points radially in. Both leave the material region.',
        },
      ],
      check:
        'Two nested surfaces can require opposite radial signs even though both are called outward boundaries.',
    },
  ],
  assignment: {
    title: 'Coat the hood and audit the flow meter',
    brief:
      'A hood is the graph z = 4 − x² − y² above the disk x² + y² ≤ 4, with coordinates entered in meters. Cover only the curved surface with 0.20 kg/m² of film. A separate ideal flow model gives velocity (0.2x, 0.2y, 1 + 0.1z) in m/s. Use the upward orientation on the hood.',
    deliverables: [
      'Find curved area and coating mass. Explain the error in using footprint area alone.',
      'Calculate signed volume flow through the hood. Identify the contributions from horizontal motion and vertical motion.',
      'Close the region with the bottom disk at z = 0. Find its outward flux and the combined net outward flow. Describe whether that net value is compatible with steady incompressible flow without sources.',
    ],
    review: [
      {
        text: 'The upward vector area per unit footprint is (2x, 2y, 1). Its magnitude supplies the area integral. In polar coordinates integrate the radial factor as well.',
        math: String.raw`S=2\pi\int_0^2r\sqrt{1+4r^2}\,dr=\frac\pi6(17^{3/2}-1)`,
      },
      {
        text: 'Use u = 1 + 4r² so that du = 8r dr. The curved area is about 36.177 m² and coating mass about 7.235 kg. A footprint calculation uses only 4π m² and would predict 0.20(4π) ≈ 2.513 kg. It omits the extra area of every sloped strip.',
      },
      {
        text: 'Horizontal motion contributes 0.4r² per unit footprint, while the vertical term is 1.4 − 0.1r². Integrating gives 3.2π and 4.8π m³/s respectively.',
        math: String.raw`\Phi_{\rm hood}=2\pi\int_0^2 (1.4+0.3r^2)r\,dr=8\pi\ \mathrm{m^3/s}`,
      },
      {
        text: 'The enclosed region lies below the hood, so its upward orientation is outward. The bottom disk instead has outward normal (0, 0, −1). At z = 0 the vertical velocity is 1 m/s, giving −4π m³/s through the disk and +4π m³/s net outward. A steady source-free incompressible model would require zero net volume flow across this closed boundary. This field fails that check.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §6.6 · Surface Integrals',
      url: 'https://openstax.org/books/calculus-volume-3/pages/6-6-surface-integrals',
      lookFor:
        'Compare the parameter-area scale in a scalar surface integral with the oriented vector area used for flux. Reverse the parameter order to check the sign.',
    },
  ],
} satisfies Week
