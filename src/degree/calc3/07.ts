import figures from '../figures/calc3/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Double integrals and polar regions',

  question:
    'An annular heater delivers more power per square meter near its centerline. How much power reaches an offset sector of the plate?',
  goals: [
    'Build a double integral from a density per unit area and recover an area-weighted mean.',
    'Write the same bounded region in two integration orders, splitting only where a boundary changes.',
    'Use polar bounds and the area factor r for a region swept exactly once.',
  ],
  needs: [
    'Integrate functions while holding a second variable fixed.',
    'Solve for the crossings of plane curves.',
    'Translate boundaries between Cartesian and polar form.',
  ],
  workshop: '11-02',
  sections: [
    {
      title: 'Add contributions from small patches',
      steps: [
        {
          text: 'A heat-flux map gives power per unit area. Divide the plate into patches, multiply the local value by its patch area, and add. Refining the partition produces a double integral for a continuous field on a bounded regular region.',
          math: String.raw`Q=\iint_D q(x,y)\,dA=\lim_{\max\,\mathrm{diam}(D_i)\to0}\sum_i q(x_i^*,y_i^*)\,\Delta A_i`,
        },
        {
          text: 'Integrating one gives area. Divide the accumulated quantity by this area to get the field’s area mean. A simple average assigns the same weight to each sample. That matches the area weights only when the samples represent equal areas. A point sample may still differ from its own patch mean if the field varies across the patch.',
          math: String.raw`\bar q=\frac{\iint_D q\,dA}{\iint_D 1\,dA}`,
        },
        {
          text: 'On a rectangle with continuous integrand, Fubini’s theorem permits either order of integration. Evaluate the inner integral for one fixed outer coordinate. The result can depend only on the outer coordinate.',
        },
        {
          text: 'A double integral of signed height gives signed volume relative to a plane. A physical thickness must be nonnegative. Where the surfaces exchange order, split the region or integrate their absolute difference.',
        },
      ],
    },
    {
      title: 'Read bounds as instructions for a sweep',
      steps: [
        {
          text: 'For vertical slices, choose an x in the projected horizontal interval. At that x, find the lowest and highest y in the region. Put those bounds on the inner integral.',
          math: String.raw`\iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx`,
        },
        {
          text: 'For horizontal slices reverse the geometric question. At each y, identify the left and right edges in x. The outer limits now span the region’s vertical projection.',
        },
        {
          text: 'If a slice has two disjoint pieces, include both. If the boundary changes formula, split the outer interval there. For example, take 0 ≤ y ≤ 2 and 0 ≤ x ≤ 1 − |y − 1|. Horizontal widths increase as y up to y = 1, then decrease as 2 − y up to y = 2. In the other order one description works throughout, with 0 ≤ x ≤ 1 and x ≤ y ≤ 2 − x.',
        },
        {
          text: 'For continuous functions on these bounded regions, changing order often avoids an inconvenient primitive. Singular or unbounded integrals need additional convergence checks before exchanging limits.',
        },
      ],
    },
    {
      title: 'A tiny polar patch widens with radius',
      steps: [
        {
          text: 'Between radii r and r + Δr and angles separated by Δθ, subtract the inner sector from the outer one. A first-order radial factor survives in the area element.',
          math: String.raw`\Delta A=\tfrac12[(r+\Delta r)^2-r^2]\Delta\theta,\quad dA=r\,dr\,d\theta`,
        },
        {
          text: 'Use a nonnegative radius and one traversal. Transform the integrand as well as the limits. Every factor of x becomes r cos θ and every factor of y becomes r sin θ.',
          math: String.raw`\iint_D f\,dA=\int_\alpha^\beta\int_{a(\theta)}^{b(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta`,
        },
        {
          text: 'For concentric annuli the radial bounds are constant. For an offset disk or a straight cut they may depend on angle. Check the origin and rays where the radial interval shrinks to zero.',
        },
      ],
    },
    {title:'Where a radial sweep changes its outer edge',steps:[
      {text:'A scanning head covers a quarter disk of radius 2 m in the first quadrant. A mask removes everything with x greater than 1 m. What first moment of the visible area remains about the y axis? Use numerical coordinates in meters.'},
      {text:'A ray from the origin first hits either the mask edge or the circle. The mask gives r cos θ = 1. At θ = 0 the mask wins. Near π/2 the circle wins. Find the changeover where both ceilings agree.',
        math:'\\frac{1}{\\cos\\theta}=2\\quad\\Longrightarrow\\quad\\theta=\\frac{\\pi}{3}'},
      {text:'The moment arm is x = r cos θ. Include a second factor of r from area and integrate first from zero to the nearer edge.',
        math:'\\begin{aligned}\\iint_D x\\,dA&=\\tfrac13\\int_0^{\\pi/3}\\sec^2\\theta\\,d\\theta\\\\&\\quad+\\tfrac83\\int_{\\pi/3}^{\\pi/2}\\cos\\theta\\,d\\theta\\\\&=\\frac{8-3\\sqrt3}{3}\\,\\mathrm{m^3}\\end{aligned}'},
      {text:'Check the same patch with vertical strips. Their height is √(4 − x²) for 0 ≤ x ≤ 1. Integrating x times this height gives about 0.935 m³. One ceiling used for every angle would either restore the masked area or extend beyond the circle.'}
    ]},
  ],
  worked: [
    {
      title: 'Which average describes the plate?',
      prompt:
        'On a rectangle 0 ≤ x ≤ 2 and 0 ≤ y ≤ 1, coordinates in meters, the incident heat flux is 100 + 20x + 30y² in W/m². Find total power and mean heat flux.',
      steps: [
        {
          text: 'For a fixed x, integrate over the one-meter width in y. The quadratic term supplies 10 after integration.',
          math: String.raw`Q=\int_0^2(110+20x)\,dx=260\,\mathrm W`,
        },
        {
          text: 'The area is 2 m², so the mean flux is 130 W/m². The value at the geometric center is 127.5 W/m². Curvature of the field in y separates these readings.',
        },
      ],
      check: 'Flux ranges from 100 to 170 W/m². Its area-weighted mean lies inside that range.',
    },
    {
      title: 'Reverse the order to avoid a difficult primitive',
      prompt: 'Evaluate the integral of exp(−y²) over the triangle 0 ≤ x ≤ 1 and x ≤ y ≤ 1.',
      steps: [
        {
          text: 'Integrating with respect to y first would require a nonelementary antiderivative. At a given y between zero and one, x runs from zero to y.',
          math: String.raw`\int_0^1\int_x^1 e^{-y^2}\,dy\,dx=\int_0^1\int_0^y e^{-y^2}\,dx\,dy`,
        },
        {
          text: 'The inner integral multiplies the fixed height by strip width y. This supplies the derivative needed for a substitution.',
          math: String.raw`\int_0^1 y e^{-y^2}\,dy=\tfrac12(1-e^{-1})\approx0.3161`,
        },
      ],
      check:
        'The triangle has area one half. The integrand ranges from 1/e to 1, placing the integral between 1/(2e) and 1/2.',
    },
    {
      title: 'A disk whose center is off the pole',
      prompt: 'Find the area where x² + y² ≤ 4x and y ≥ 0. Coordinates are in centimeters.',
      steps: [
        {
          text: 'Substitute polar coordinates. Away from r = 0 the inequality becomes r ≤ 4 cos θ. The upper half-plane and nonnegative upper radius restrict angles to the first quadrant.',
          math: String.raw`0\le\theta\le\pi/2,\qquad 0\le r\le4\cos\theta`,
        },
        {
          text: 'Include the origin as the lower radial endpoint. Integrate the area factor first.',
          math: String.raw`A=\int_0^{\pi/2}\int_0^{4\cos\theta}r\,dr\,d\theta=8\int_0^{\pi/2}\cos^2\theta\,d\theta=2\pi\,\mathrm{cm}^2`,
        },
      ],
      check:
        'Completing the square gives a disk of radius 2 cm centered at (2, 0). Its upper half has area 2π cm².',
    },
  ],
  practice: [
    {
      kind: 'number',
      prompt:
        'A sheet occupies 0 ≤ x ≤ 3 m and 0 ≤ y ≤ 2 m. Its areal density in kg/m² is 2 + x when x is entered in meters. Find the mass.',
      label: 'Mass',
      unit: 'kg',
      value: 21,
      abs: 0.001,
      slips: [
        {
          value: 10.5,
          feedback: 'That integrates along x only. Each increment represents a full 2 m width.',
        },
        { value: 3.5, feedback: 'That is the area-mean density. Convert to mass by multiplying by area.' },
      ],
      hint: 'At fixed x the density is constant across y. Use the width before integrating in x.',
      solution: [
        {
          text: 'A strip of the sheet has area (2 m) dx. Multiply this area by the areal density. No through-thickness dimension is needed.',
          math: String.raw`m=2\int_0^3(2+x)\,dx=2(6+4.5)=21\,\mathrm{kg}`,
        },
      ],
      check: 'Mean density is 3.5 kg/m² over 6 m², matching the mass.',
    },
    {
      kind: 'choice',
      prompt:
        'Reverse the integration order for the region 0 ≤ x ≤ 1, x² ≤ y ≤ x. At fixed y in [0, 1], what are the x limits?',
      options: [
        {
          text: 'From y² to y.',
          feedback:
            'Those follow the original boundary labels after swapping variable names. Solving x² = y for nonnegative x gives √y.',
        },
        {
          text: 'From √y to y.',
          feedback: 'At y = 1/4 this runs right to left from 1/2 to 1/4. The region needs positive widths.',
        },
        {
          text: 'From y to √y.',
          feedback: 'The line supplies x ≥ y. The parabola supplies x ≤ √y because x is nonnegative.',
        },
      ],
      correct: 2,
      hint: 'Use x² ≤ y and y ≤ x as separate inequalities.',
      solution: [
        {
          text: 'For each horizontal slice the left boundary is the line and the right boundary is the square-root branch.',
          math: String.raw`\int_0^1\int_{x^2}^x f\,dy\,dx=\int_0^1\int_y^{\sqrt y}f\,dx\,dy`,
        },
      ],
      check: 'Integrating one in either order gives area 1/6.',
    },
    {
      kind: 'number',
      prompt: 'Compute the area mean of x² + y² over the disk x² + y² ≤ 9 in dimensionless coordinates.',
      label: 'Mean squared radius',
      unit: '',
      value: 4.5,
      abs: 0.001,
      slips: [
        {
          value: 3,
          feedback:
            'That is the mean of r² for uniform radial sampling. Equal radial widths contain more area at larger radii.',
        },
        {
          value: 40.5 * Math.PI,
          feedback: 'The integral needs to be divided by the disk area to give the mean.',
        },
      ],
      hint: 'The polar integrand for the numerator is r² times the area factor r.',
      solution: [
        {
          text: 'A ring at radius r has area element 2πr dr. Weight it by r² and divide the resulting integral by the full area 9π. The mean squared radius is 9/2 = 4.5.',
          math: String.raw`\overline{r^2}=\frac{2\pi}{9\pi}\int_0^3r^3\,dr=\frac92`,
        },
      ],
      check:
        'The result is half the maximum squared radius, consistent with disk area growing in proportion to radius squared.',
    },
    {
      kind: 'choice',
      prompt:
        'Two sensor values are 8 and 14 W/m². The first represents one quarter of the plate and the second represents three quarters. Each represented zone is uniform. What is the area mean?',
      options: [
        { text: '12.5 W/m².', feedback: 'Weight each reading by its share of total area.' },
        {
          text: '11 W/m².',
          feedback: 'An equal-weight average would assume both sensors represent equal areas.',
        },
        { text: '9.5 W/m².', feedback: 'That places the larger area weight on the lower reading.' },
      ],
      correct: 0,
      hint: 'Use the given area fractions as weights that sum to one.',
      solution: [
        {
          text: 'The mean is 0.25 × 8 + 0.75 × 14 = 12.5 W/m². Total power additionally requires the actual plate area.',
        },
      ],
      check: 'The answer lies closer to 14 because that zone is larger.',
    },
    {
      kind: 'number',
      prompt:
        'The entire first-quadrant sector between r = 1 m and r = 3 m carries a distributed pressure normal to the plane. The pressure is numerically 6r Pa with r entered in meters. Find the resultant magnitude to two decimals in N.',
      label: 'Resultant',
      unit: 'N',
      value: 26 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 12 * Math.PI,
          feedback:
            'One power of radius is missing. The pressure and the polar area element each contribute one.',
        },
      ],
      hint: 'Integrate pressure against r dr dθ across one quarter turn.',
      solution: [
        {
          text: 'The pressure normal is constant in direction. Add the scalar magnitudes over the quarter annulus.',
          math: String.raw`F=\frac\pi2\int_1^3 6r^2\,dr=26\pi\,\mathrm N\approx81.68\,\mathrm N`,
        },
      ],
      check: 'The area is 2π m². The implied mean pressure is 13 Pa, within the local range of 6 to 18 Pa.',
    },
  ],
  assignment: {
    title: 'Check the sector-heater energy budget',
    brief:
      'An annular heater covers 0.020 ≤ r ≤ 0.060 m and −π/3 ≤ θ ≤ π/3. Its steady heat input in W/m² is q = 8000[1 − r²/(2R²)](1 + 0.25 cos θ), with R = 0.060 m. Outside the sector it contributes zero. Ignore losses. The sector must receive at least 4.10 kJ over 180 s.',
    deliverables: [
      'Find the active area. By what factor would using the full annulus overstate that area?',
      'Write a double integral for input power. Factor it into radial and angular integrals and check the units of each.',
      'Calculate the active-area mean flux, total energy and budget margin. Compare with an estimate using the input value at r = 0.040 m and θ = 0 everywhere.',
    ],
    review: [
      {
        text: 'The angle span is one third of a turn. The active area is π(0.060² − 0.020²)/3 ≈ 0.00335103 m². Using the full annulus would triple it.',
      },
      {
        text: 'Write a = 0.020 m. The power is the integral of q times the polar area element. Both the field and the limits separate, so the radial and angular integrals multiply.',
        math: String.raw`\begin{aligned}Q&=\int_{-\pi/3}^{\pi/3}\int_a^R q(r,\theta)\,r\,dr\,d\theta\\&=8000\left[\frac{r^2}{2}-\frac{r^4}{8R^2}\right]_a^R\left[\theta+\frac14\sin\theta\right]_{-\pi/3}^{\pi/3}\end{aligned}`,
      },
      {
        text: 'The radial factor has area units and is about 0.00115556 m². The angular factor is dimensionless and is about 2.52741. Input is 23.3645 W, for an active-area mean about 6972.3 W/m². In 180 s this supplies 4.2056 kJ, about 0.1056 kJ above target.',
      },
      {
        text: 'The centerline sample is about 7777.8 W/m². Applying it everywhere predicts about 4.69 kJ. That overweights a high-flux angle and ignores both radial variation and the larger areas of outer rings.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §5.1 · Double Integrals over Rectangular Regions',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions',
      lookFor: 'Follow the area weighting in a rectangular Riemann sum through both orders of integration.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §5.2 · Double Integrals over General Regions',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-2-double-integrals-over-general-regions',
      lookFor:
        'Describe a region using both vertical and horizontal slices. Identify where a boundary changes formula.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §5.3 · Double Integrals in Polar Coordinates',
      url: 'https://openstax.org/books/calculus-volume-3/pages/5-3-double-integrals-in-polar-coordinates',
      lookFor: 'Connect the extra radial factor to the area of a thin annular sector.',
    },
  ],
} satisfies Week
