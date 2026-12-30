import figures from '../figures/calc3/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Surfaces, limits and partial derivatives',

  question:
    'A calibration surface agrees with every straight approach to a test point. Could it still give a different answer along a curved approach?',
  goals: [
    'Read a function of two inputs through its domain, traces and level curves.',
    'Use paths to disprove a limit and a uniform distance bound to prove one.',
    'Compute first and mixed partial derivatives and interpret which variables and units each reading holds fixed.',
  ],
  needs: [
    'Apply single-variable limits and the squeeze theorem.',
    'Complete a square and recognize a circle, ellipse and hyperbola.',
    'Differentiate a polynomial or composition.',
  ],
  workshop: '03-03',
  sections: [
    {
      title: 'Distinguish the input region from the output surface',
      steps: [
        {
          text: 'For a real function z = f(x,y), the domain is the set of allowable input pairs. The graph consists of triples. A contour at level k is the set of inputs with output k. Several contours can describe a surface without requiring a single preferred viewing direction.',
        },
        {
          text: 'A square root requires a nonnegative radicand. A real logarithm requires a strictly positive argument. A denominator must be nonzero. Apply all the restrictions at once and then include any physical range limits.',
        },
        {
          text: 'Fix x or y to obtain a vertical trace. Fix z to get a horizontal slice. The traces of a quadratic equation often reveal its shape before you try to solve for one coordinate.',
        },
        {
          text: 'For example, the plus sign below gives upward parabolas in both coordinate directions and circular positive contours. The minus sign gives opposing parabolas and hyperbolic nonzero contours. The latter is a saddle.',
          math: String.raw`z=x^2+y^2\qquad z=x^2-y^2`,
        },
        {
          text: 'If a coordinate is entirely absent, the same cross section repeats along that axis. A closed ellipsoid instead has bounded traces in all three directions. Its upper and lower halves generally need separate height functions.',
        },
      ],
    },
    {
      title: 'What every approach must mean',
      steps: [
        {
          text: 'Let r be the distance from (x,y) to the target point (a,b). At an accumulation point of the domain, a limit L must work for every sufficiently close allowed point except the target itself.',
          math: String.raw`0<r=\sqrt{(x-a)^2+(y-b)^2}<\delta\quad\Rightarrow\quad|f(x,y)-L|<\varepsilon`,
        },
        {
          text: 'For each positive output tolerance ε you need one positive distance δ that works for all directions and paths. Two paths with different limits disprove a shared limit. Even matching every straight line can miss a family of curved approaches. A radius δ chosen separately for each line can shrink toward zero as the slope changes.',
        },
        {
          text: 'A bound that depends on r alone and tends to zero can provide the missing proof. In polar coordinates check that any angular factor stays bounded even when angle changes with radius.',
        },
        {
          text: 'Continuity at the point also requires that the function be defined there and take the limiting value. A removable hole can be filled only if a common finite limit exists.',
        },
      ],
    },
    {
      title: 'Measure one sensitivity at a time',
      steps: [
        {
          text: 'The partial derivative with respect to x is the slope of the trace with y fixed. Hold every other independent input constant during the calculation.',
          math: String.raw`f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}h`,
        },
        {
          text: 'A subscript xy here means differentiate first with respect to x, then with respect to y. A mixed partial measures how one sensitivity changes as a different input changes.',
          math: String.raw`f_{xy}=\frac{\partial}{\partial y}\left(\frac{\partial f}{\partial x}\right)`,
        },
        {
          text: 'If both mixed partials are continuous in a neighborhood, they agree there. Equality is safe for polynomials. At a piecewise junction the differentiability hypotheses deserve an explicit check.',
        },
        {
          text: 'Two partial derivatives at a single point sample only two directions. Their existence alone cannot even guarantee continuity. For a smooth polynomial, multiplying each starting slope by its input change and adding gives a first-order estimate. Expanding the polynomial also shows the omitted terms, including any product of the two changes. The next lesson asks when such a plane is justified for a general surface.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Approaching the origin along straight lines and curves',
      prompt:
        'Investigate x²y/(x⁴ + y²) near the origin. Decide whether assigning zero at the origin makes the function continuous.',
      steps: [
        {
          text: 'Along the vertical axis the function is zero. Along y = mx with fixed nonzero m the reduced expression tends to zero. The horizontal axis gives zero as well.',
          math: String.raw`f(x,mx)=\frac{mx}{x^2+m^2}\longrightarrow0\quad(m\ne0)`,
        },
        {
          text: 'Now balance the two terms in the denominator. Choosing y = x² makes them equal. The numerator then has the same order.',
          math: String.raw`f(x,x^2)=\frac{x^4}{2x^4}=\frac12\quad(x\ne0)`,
        },
        {
          text: 'There is no common limit. Defining the origin value as zero gives both coordinate partials equal to zero there, since the axis traces vanish. The function still fails to be continuous.',
        },
      ],
      check: 'The path y = −x² produces −1/2. Straight-line tests miss both persistent values.',
    },
    {
      title: 'One bound covers all angles',
      prompt: 'Prove that (x³ − 2y³)/(x² + y²) tends to zero at the origin.',
      steps: [
        {
          text: 'Write r = √(x² + y²). Each coordinate magnitude is at most r. Keep two powers of each coordinate inside the numerator to match the denominator.',
          math: String.raw`|x^3-2y^3|\le r(x^2+2y^2)\le2r^3`,
        },
        {
          text: 'Away from the origin divide by r². The entire function lies between −2r and 2r. Given ε, selecting δ = ε/2 makes its magnitude less than ε.',
        },
      ],
      check:
        'The bound makes no assumption about how x and y are related. It applies equally to spirals and axis traces.',
    },
    {
      title: 'Contours of an inspection dome',
      prompt:
        'An idealized surface is z = √(16 − 4x² − y²). Coordinates are numerical values in centimeters. Find the domain, the level curve at z = 2, and the x-slope at (1, 0).',
      steps: [
        {
          text: 'Set the radicand nonnegative. This gives the closed elliptical footprint. Squaring the height gives the upper half of an ellipsoid.',
          math: String.raw`4x^2+y^2\le16,\qquad z\ge0`,
        },
        {
          text: 'At height 2 the section satisfies 4x² + y² = 12. Its semiaxes are √3 cm along x and 2√3 cm along y.',
        },
        {
          text: 'Hold y fixed and differentiate the root. At the given point the slope is −2/√3 centimeters of height per centimeter along x.',
          math: String.raw`z_x=\frac{-4x}{\sqrt{16-4x^2-y^2}}`,
        },
      ],
      check:
        'The height falls as positive x increases from one. The derivative expression requires positive height and cannot be evaluated directly at the rim.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'Which domain is correct for this real-valued function?',
      math: String.raw`g(x,y)=\frac{\ln(4-x^2-y^2)}{x-y}`,
      options: [
        {
          text: 'The closed disk of radius two with the line x = y removed.',
          feedback: 'A zero argument is excluded from the logarithm, so the rim cannot be included.',
        },
        {
          text: 'The open disk of radius two with the line x = y removed.',
          feedback:
            'The logarithm requires strict positivity. The denominator also excludes every point of the diagonal within the disk.',
        },
        {
          text: 'The open disk of radius two alone.',
          feedback:
            'The central diagonal would divide by zero. The logarithm being defined does not remove that restriction.',
        },
      ],
      correct: 1,
      hint: 'Test one point on the circle and one point on its diagonal separately.',
      solution: [
        {
          text: 'Both restrictions must hold at the same pair of inputs.',
          math: String.raw`x^2+y^2<4,\qquad x\ne y`,
        },
      ],
      check: 'The origin is inside the circle but excluded by its zero denominator.',
    },
    {
      kind: 'number',
      prompt: 'For f(x,y) = 2x²y − 3xy², find the derivative with respect to y at (2, −1).',
      label: 'Partial derivative',
      unit: '',
      value: 20,
      abs: 0.001,
      slips: [
        { value: -11, feedback: 'That is the derivative with respect to x. Hold x fixed instead.' },
        { value: -4, feedback: 'The term −6xy is positive when x = 2 and y = −1.' },
      ],
      hint: 'Replace x by the constant two, then differentiate the remaining quadratic in y.',
      solution: [
        {
          text: 'The y trace at x = 2 is 8y − 6y². Its slope at y = −1 is 20.',
          math: String.raw`f_y(2,-1)=8-12(-1)=20`,
        },
      ],
      check: 'Near y = −1 both terms increase with y. The positive derivative agrees.',
    },
    {
      kind: 'number',
      prompt:
        'A dimensionless correction is given below away from the origin. What limit does it approach as x tends to zero along y = 3x²?',
      math: String.raw`c(x,y)=\frac{xy^2}{x^2+y^2}+\frac{x^2y}{x^4+y^2}`,
      label: 'Limit on the specified path',
      unit: '',
      value: 0.3,
      abs: 0.0001,
      slips: [
        {
          value: 0,
          feedback:
            'The first term tends to zero. In the second term, y² and x⁴ are comparable on this path.',
        },
      ],
      hint: 'Substitute the path in each term separately and simplify before taking the limit.',
      solution: [
        {
          text: 'Along y = 3x² the first term becomes 9x³/(1 + 9x²) and vanishes in the limit. In the second, 3x⁴ divided by 10x⁴ gives 0.30 for every nonzero x on this path.',
          math: String.raw`\lim_{x\to0}c(x,3x^2)=0+\frac3{10}`,
        },
      ],
      check:
        'This is a path limit only. On the horizontal axis both terms are zero, so there is no common two-variable limit.',
    },
    {
      kind: 'choice',
      prompt:
        'An error satisfies |e(x,y)| ≤ 5√(x² + y²) for all nonzero points within unit distance of the origin. What is established?',
      options: [
        {
          text: 'The error has limit zero at the origin.',
          feedback: 'The radial upper bound shrinks uniformly as the point approaches the origin.',
        },
        {
          text: 'The error must be differentiable at the origin.',
          feedback:
            'A multiple of distance itself can have a corner. A linear upper bound on magnitude alone is insufficient.',
        },
        {
          text: 'The error must already equal zero at the origin.',
          feedback: 'The inequality explicitly excludes the origin. Its assigned value is still unspecified.',
        },
      ],
      correct: 0,
      hint: 'Choose a single radius that forces the error inside an arbitrary positive tolerance.',
      solution: [
        {
          text: 'Choose δ equal to the smaller of one and ε/5. Every point with distance strictly between zero and δ then satisfies the limit inequality.',
        },
      ],
      check: 'Defining the central value to be one would break continuity without changing the limit.',
    },
    {
      kind: 'number',
      prompt:
        'A surface has height in micrometers given by h = 8 + 3x² − 0.6xy + 2y², with x and y entered in millimeters. By how much does the x-slope change when y increases by 5 mm at fixed x?',
      label: 'Signed slope change',
      unit: 'μm/mm',
      value: -3,
      abs: 0.001,
      slips: [
        { value: -0.6, feedback: 'This is the change per millimeter of y. Multiply by the full distance.' },
      ],
      hint: 'Once you differentiate with respect to x, keep x fixed and compare the two resulting slope values.',
      solution: [
        {
          text: 'The x-slope is 6x − 0.6y in µm/mm. Its y derivative is −0.6 µm/mm² everywhere. A 5 mm shift changes slope by −3 µm/mm.',
        },
      ],
      check: 'The initial value of x cancels. The stated surface has a constant mixed derivative.',
    },
  ],
  assignment: {
    title: 'Separate axial shifts from cross sensitivity',
    brief:
      'An inspection model gives height H = 40 + 6u² − 4uv + 9v² in micrometers. The normalized coordinates are u = x/50 and v = y/30 with x and y entered in millimeters. Use |u| ≤ 1 and |v| ≤ 1. Begin at (30, −15) mm. The probe then moves +1 mm in x and −2 mm in y.',
    deliverables: [
      'Find the initial height and the two physical partial derivatives. Include the normalization factors and correct units.',
      'Use the starting slopes to predict the total change and compare with direct substitution at the new position.',
      'Compute the mixed derivative in physical coordinates. How much height change would be missed by adding the two exact single-axis changes measured separately from the same starting point?',
    ],
    review: [
      {
        text: 'Initial normalized coordinates are (0.60, −0.50), giving height 45.61 µm. Differentiate the scaled coordinates to obtain the physical slopes.',
        math: String.raw`H_x=\frac{12u-4v}{50}=0.184,\qquad H_y=\frac{18v-4u}{30}=-0.380`,
      },
      {
        text: 'The slopes are in µm/mm. Their combined first-order estimate is 0.184 + 0.760 = 0.944 µm. Direct substitution at (31, −17) mm gives a change of about 0.991733 µm.',
      },
      {
        text: 'The mixed derivative is −4/(50 × 30) µm/mm². Multiply it by the signed product of increments, −2 mm², to get an extra 0.005333 µm missed by the two separate exact moves.',
      },
      {
        text: 'The exact x-only change is 0.184 + 6/50² = 0.1864 µm. The exact y-only change is 0.760 + 9(2/30)² = 0.800 µm. Their sum, 0.9864 µm, misses only the mixed term. The slope estimate also omits 0.0024 + 0.040 µm from the two pure squares. A model can pass both isolated axis checks while still missing a coupled move.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 3, §2.6 · Quadric Surfaces',
      url: 'https://openstax.org/books/calculus-volume-3/pages/2-6-quadric-surfaces',
      lookFor:
        'Compare traces in the three coordinate planes to distinguish a saddle, a dome and a cylinder.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §4.1 · Functions of Several Variables',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables',
      lookFor: 'Separate the graph from its footprint and the contour from its height label.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §4.2 · Limits and Continuity',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-2-limits-and-continuity',
      lookFor: 'Contrast a failed path test with a radial bound valid for every direction.',
    },
    {
      title: 'OpenStax Calculus Volume 3, §4.3 · Partial Derivatives',
      url: 'https://openstax.org/books/calculus-volume-3/pages/4-3-partial-derivatives',
      lookFor:
        'Follow the order of differentiation in each mixed partial and check the continuity hypothesis.',
    },
  ],
} satisfies Week
