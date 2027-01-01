import {quadrant} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/09'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[quadrant],
  id: '09',
  title: 'Polar coordinates and area',
  question:
    'A cutter follows a spiral edge. How can one angle interval tell you both how much material remains and how far the cutter travels?',
  goals: [
    'Convert points and curves between Cartesian and polar coordinates, including negative radii and the pole.',
    'Choose a single traversal for area, tangent and arc calculations.',
    'Classify a conic by eccentricity and interpret a radial formula relative to its focus.',
  ],
  needs: [
    'Use radians and inverse trigonometric functions with quadrant information.',
    'Differentiate parametric curves and compute their arc lengths.',
    'Integrate trigonometric products and quadratic radicals.',
    'A radius points toward (−3, 4). Check its direction using cosine and sine. Their values are −3/5 and +4/5, so an angle in the first quadrant cannot work.',
  ],
  workshop: '04-03',
  onPaper: {
    after:"Differentiate both moving coordinates",
    title:"A constant feed along a spiral groove",
    ask:"A tool follows r = 12 exp(3θ/4) mm from θ = 0 until r reaches 36 mm. It moves toward increasing θ at 8 mm/s along the groove. Ignore the entry and exit transients. Derive the required radial and angular speeds and find the travel time. Could both axes run at constant speed?",
    steps:[
      {text:"Use radians. A short step has a radial part dr and a perpendicular part r dθ. Their ratio stays fixed because the derivative of the exponential is proportional to its value.",
        math:"\\frac{dr}{d\\theta}=\\frac34 r,\\qquad \\frac{ds}{d\\theta}=\\sqrt{r^2+(3r/4)^2}=\\frac54r"},
      {text:"Set the speed v along the groove to 8 mm/s. The radial slide runs uniformly. The rotary axis must slow down as r grows.",
        math:"\\dot\\theta=\\frac{4v}{5r},\\qquad \\dot r=\\frac{3v}{5}=4.8\\ \\mathrm{mm/s}"},
      {text:"The angular speed drops from about 0.533 to 0.178 rad/s. The constant radial speed gives the elapsed time directly.",
        math:"t=\\frac{(36-12)\\ \\mathrm{mm}}{4.8\\ \\mathrm{mm/s}}=5\\ \\mathrm s"},
    ],
    verify:"The rotary contribution rθ̇ is 6.4 mm/s throughout. Its square plus 4.8² gives 8² in squared speed units. Integrating ds = (5/3) dr independently gives 40 mm of groove.",
  },
  sections: [
    {
      title: 'One location can have several angle labels',
      steps: [
        {
          text: 'Take the positive x-axis as the reference and counterclockwise angles as positive. A positive radius moves along the ray. A negative radius moves the same distance along the opposite ray.',
          math: String.raw`x=r\cos\theta,\quad y=r\sin\theta,\quad r^2=x^2+y^2`,
        },
        {
          text: 'For a nonzero point, first choose a positive radius and use the signs of both coordinates to select the angle. A calculator’s one-argument inverse tangent loses quadrant information. A two-argument atan2(y, x) keeps it.',
        },
        {
          text: 'The labels below describe the same point. At the pole the radius is zero and every angle label works.',
          math: String.raw`(r,\theta)\sim(r,\theta+2\pi)\sim(-r,\theta+\pi)`,
        },
        {
          text: 'Equating two radial formulas at the same angle finds some intersections. Also test whether the curves reach the pole at different angles and whether an opposite-ray representation supplies another common point. Verify candidates in Cartesian coordinates.',
        },
      ],
    },
    {
      title: 'Accumulate sectors instead of strips',
      steps: [
        {
          text: 'A thin sector of opening Δθ radians and radius r occupies the fraction Δθ/(2π) of a disk. Add these sector areas over an angular interval that covers the region once.',
          math: String.raw`A=\frac12\int_\alpha^\beta r(\theta)^2\,d\theta`,
        },
        {
          text: 'For a region between two radial boundaries on the same physical ray, subtract the inner sector from the outer sector. Use nonnegative distances on that ray.',
          math: String.raw`A=\frac12\int_\alpha^\beta(R^2-r^2)\,d\theta,\qquad R\ge r\ge0`,
        },
        {
          text: 'Split at exchanges of the outer and inner boundaries. Squaring a signed radius makes a positive sector area but leaves any repeated coverage intact. A loop can close before a full turn.',
        },
      ],
    },
    {
      title: 'Differentiate both moving coordinates',
      steps: [
        {
          text: 'A changing radius moves the point along the ray while the changing angle turns the ray. Apply the product rule to the Cartesian pair.',
          math: String.raw`\begin{aligned}x'&=r'\cos\theta-r\sin\theta\\y'&=r'\sin\theta+r\cos\theta\end{aligned}`,
        },
        {
          text: 'Where the horizontal derivative is nonzero, the slope is y′/x′. Else inspect the derivative pair or take a limiting secant at a stationary point.',
        },
        {
          text: 'The mixed products cancel when the squared derivatives are added. The two perpendicular contributions to length combine by Pythagoras.',
          math: String.raw`\ell=\int_\alpha^\beta\sqrt{r^2+(r')^2}\,d\theta`,
        },
        {
          text: 'For a constant positive radius, the expression returns radius times angle. A changing radius generally makes the curve longer than the integral of radius alone.',
        },
      ],
    },
    {
      title: 'Read a conic relative to a focus',
      steps: [
        {
          text: 'Place the focus at the pole and a vertical directrix at x = d, with d positive. On the side x < d, ask for points whose distance to the focus is e times their perpendicular distance to this line. Use r ≥ 0 and e > 0.',
          math: String.raw`r=e(d-r\cos\theta),\qquad r=\frac{ed}{1+e\cos\theta}`,
        },
        {
          text: 'For 0 < e < 1 the locus is an ellipse. At e = 1 it is a parabola. For e > 1 it is a hyperbola, and the side restriction matters. The other side requires the corresponding absolute distance to the directrix.',
        },
        {
          text: 'Work backward from two measurements. An ellipse with this orientation has radius 2 cm at angle zero and 6 cm at angle π. At those angles the cosine is +1 and −1. Both equations must describe the same numerator ed.',
          math: String.raw`2(1+e)=6(1-e),\qquad e=\tfrac12`,
        },
        {
          text: 'With lengths in centimeters, ed = 3, so the directrix is x = 6. At angle π/2 the predicted radius is 3 cm. That third reading would test the inferred model. The point there is 6 cm from the directrix and 3 cm from the focus.',
        },
        {
          text: 'Use only directions with positive denominator in this representation. A denominator tending to zero signals unbounded distance. Check that the computed point lies on the assumed side of the line.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'How many times does a rose close?',
      prompt:
        'For r = 2 cos(3θ), find the area of the petal centered on the positive x-axis and the total area of the rose. Use dimensionless coordinates.',
      steps: [
        {
          text: 'At θ = 0 the radius is 2. The nearest zeros on either side occur at ±π/6. Positive radius between them sweeps one complete petal.',
          math: String.raw`A_1=\frac12\int_{-\pi/6}^{\pi/6}4\cos^2(3\theta)\,d\theta`,
        },
        {
          text: 'The interval spans one period of cosine squared in its argument. Its mean is one half, giving a petal area of π/3.',
        },
        {
          text: 'Rotating the angle by 2π/3 repeats the radial formula on a different petal. Adding π reverses the sign of the radius and also reverses the ray. The physical point repeats. Three distinct petals give total area π.',
        },
      ],
      check:
        'Integrating half the squared radius over a full 2π gives 2π, double the physical area. The same three petals were traversed twice.',
    },
    {
      title: 'Where two profiles overlap',
      prompt:
        'Find the common interior area of the curves r = 1 + cos θ and r = 1 − cos θ. Both enclose regions from the pole to their nonnegative radial boundaries.',
      steps: [
        {
          text: 'For the common region the nearer boundary wins. On the right half-plane cosine is nonnegative, so the limiting radius is 1 − cos θ. On the left the other curve takes over.',
        },
        {
          text: 'Reflection across the y-axis swaps the curves. Double the right-hand area, canceling the sector factor one half.',
          math: String.raw`A=\int_{-\pi/2}^{\pi/2}(1-\cos\theta)^2\,d\theta`,
        },
        {
          text: 'Expand and integrate the constant, cosine and cosine squared separately. The two curves also meet at the pole through different angle labels.',
          math: String.raw`A=\pi-4+\frac\pi2=\frac{3\pi}{2}-4\approx0.7124`,
        },
      ],
      check:
        'The overlap has zero radial reach along each horizontal direction and reaches one unit vertically. It fits inside the unit disk.',
    },
    {
      title: 'A spiral tangent at the vertical axis',
      prompt: 'A point traces r = 2θ cm from θ = 0 to θ = π. Is its tangent horizontal at θ = π/2?',
      steps: [
        {
          text: 'At this angle the point is (0, π) cm. The radius is still increasing at 2 cm per radian. The horizontal derivative is −π and the vertical derivative is 2 in the same units.',
        },
        {
          text: 'Divide the derivatives. The tangent slopes downward as x increases.',
          math: String.raw`\frac{dy}{dx}=-\frac2\pi`,
        },
      ],
      check:
        'A circle through this point would have a horizontal tangent if centered at the pole. The spiral’s outward motion supplies the nonzero vertical component.',
    },
    {
      title: 'Where must a radial probe stop?',
      prompt:
        'A probe follows the branch of a conic with focus at the pole, directrix x = 16 mm, eccentricity 1.5 and x < 16 mm. It starts at θ = 0 and sweeps counterclockwise with nonnegative radius. The probe is limited to a distance of 60 mm from the pole. At what angle does it first reach that radius? A spreadsheet also reports a finite point at θ = π. Is it reachable on this sweep?',
      steps: [
        {
          text: 'The distance to the directrix on this side is 16 − r cos θ in millimeters. Equate the focus distance to 1.5 times that distance and isolate r.',
          math: String.raw`r=1.5(16-r\cos\theta),\qquad r=\frac{24}{1+1.5\cos\theta}\quad\text{in mm}`,
        },
        {
          text: 'At zero the radius is 9.60 mm. As θ increases toward π, cosine decreases. While the denominator stays positive, it shrinks and r increases. The branch can therefore reach r = 60 only once before the denominator vanishes.',
          math: String.raw`\cos\theta=\frac{24/60-1}{1.5}=-0.4,\qquad\theta\approx113.58^\circ`,
        },
        {
          text: 'The denominator reaches zero near 131.81°. The required radius grows without bound on approach. At π the spreadsheet uses r = −48 mm, which plots at (+48, 0) mm. This point lies on the other side of the directrix.',
        },
      ],
      check:
        'At the travel limit x = 60(−0.4) = −24 mm. The directrix lies 40 mm away, exactly 60/1.5. An angle alone would miss the change of branch.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt:
        'A position is reported as radius −3 and angle π/6. Which positive-radius representation names the same point?',
      options: [
        {
          text: 'Radius 3 at 7π/6.',
          feedback:
            'A half turn compensates for the negative radius. Both Cartesian components stay negative.',
        },
        {
          text: 'Radius 3 at 11π/6.',
          feedback: 'That reflects the angle across the horizontal axis. The x-coordinate would be positive.',
        },
        {
          text: 'Radius 3 at π/6.',
          feedback: 'Changing just the sign sends the point to the opposite side of the pole.',
        },
      ],
      correct: 0,
      hint: 'Find the direction of the ray opposite the original one.',
      solution: [
        {
          text: 'Add π and change the sign of the radius. Both labels give the same Cartesian point.',
          math: String.raw`(x,y)=(-3\sqrt3/2,-3/2)`,
        },
      ],
      check: 'The point lies in the third quadrant and its distance from the origin is three.',
    },
    {
      kind: 'number',
      prompt:
        'A quarter-turn sector has an outer radius of 6 cm and an inner radius of 2 cm. What area remains between the arcs? Report two decimal places in cm².',
      label: 'Sector area',
      unit: 'cm²',
      value: 8 * Math.PI,
      abs: 0.0051,
      slips: [
        {
          value: 4 * Math.PI,
          feedback: 'The difference in radii was squared. Subtract the two sector areas instead.',
        },
        {
          value: 16 * Math.PI,
          feedback: 'The angular interval is π/2. Include the factor of one half in the area of a sector.',
        },
      ],
      hint: 'Take one quarter of the full outer disk and subtract one quarter of the inner disk.',
      solution: [
        {
          text: 'Both radii are constant. The integration interval has width π/2.',
          math: String.raw`A=\tfrac12(6^2-2^2)\frac\pi2\,\mathrm{cm}^2=8\pi\,\mathrm{cm}^2\approx25.13\,\mathrm{cm}^2`,
        },
      ],
      check: 'The entire outer quarter disk has area 9π cm². The missing inner sector accounts for π cm².',
    },
    {
      kind: 'number',
      prompt:
        'A closed outline has r = 3(1 + cos θ) cm. Find the length of one complete traversal from 0 to 2π, including both sides of the cusp.',
      label: 'Outline length',
      unit: 'cm',
      value: 24,
      abs: 0.005,
      slips: [
        {
          value: 0,
          feedback: 'The half-angle cosine changes sign at π. A length element stays nonnegative.',
        },
        {
          value: 12,
          feedback: 'That is one half of the symmetric outline. Include the return from the cusp.',
        },
        { value: 6 * Math.PI, feedback: 'Integrating radius alone neglects radial motion.' },
      ],
      hint: 'Square r and its derivative, then use 1 + cos θ = 2 cos²(θ/2). Keep the absolute value.',
      solution: [
        {
          text: 'The sum of squares reduces to 36 cos²(θ/2) in squared centimeters. The square root changes expression at π.',
          math: String.raw`\ell=6\int_0^{2\pi}|\cos(\theta/2)|\,d\theta=12\int_0^\pi\cos(\theta/2)\,d\theta`,
        },
        { text: 'The last integral is two, so the outline length is 24 cm.' },
      ],
      check:
        'The two equal halves each connect the farthest point to the pole. Neither contributes a negative length.',
    },
    {
      kind: 'choice',
      prompt:
        'A radial scanner records r = 6/(1 + 0.5 cos θ) with distance in meters. What can you infer about the locus?',
      options: [
        {
          text: 'It is a parabola with the pole at a focus.',
          feedback: 'The coefficient of cosine determines eccentricity in this normalized form.',
        },
        {
          text: 'It is an ellipse with the pole at a focus.',
          feedback: 'The eccentricity is one half. The denominator stays positive through every direction.',
        },
        {
          text: 'It is a circle centered on the pole with radius 6.',
          feedback: 'The pole distance varies as the angle changes. Its minimum and maximum differ.',
        },
      ],
      correct: 1,
      hint: 'Compare the normalized denominator with 1 + e cos θ.',
      solution: [
        {
          text: 'The eccentricity is 0.5. The numerator equals ed, so d = 12 m. Nearest and farthest radii are 4 m and 12 m.',
        },
      ],
      check: 'The two extreme points occur in opposite directions. The center is displaced from the focus.',
    },
    {
      kind: 'number',
      prompt:
        'A spiral has radius r = 2θ mm for 0 ≤ θ ≤ π/2. Find the area swept between the spiral, the pole and its final radial segment. Report three decimal places in mm².',
      label: 'Swept area',
      unit: 'mm²',
      value: Math.PI ** 3 / 12,
      abs: 0.00055,
      slips: [
        { value: Math.PI ** 3 / 6, feedback: 'Integrating r² alone gives twice the area of the sectors.' },
      ],
      hint: 'The radius starts at zero and increases on this single quarter turn. Build the area from angular slices.',
      solution: [
        {
          text: 'The integrand is half the square of the radius. Integrate the resulting quadratic.',
          math: String.raw`A=2\int_0^{\pi/2}\theta^2\,d\theta=\frac{\pi^3}{12}\,\mathrm{mm}^2\approx2.584\,\mathrm{mm}^2`,
        },
      ],
      check: 'A full quarter disk at the final radius would have three times this area.',
    },
  ],
  assignment: {
    title: 'Quote a spiral insert by area and edge length',
    brief:
      'A thin planar insert occupies 0 ≤ θ ≤ π. The outer edge has radius 20 + 10θ mm, with θ in radians. The inner edge is a circular arc of radius 12 mm centered at the pole. Radial cuts close both ends. A cutter follows all edges once. Ignore kerf, entry moves and tool radius.',
    deliverables: [
      'Find the retained area in mm² by integrating sectors. Check that the two curves stay in the required order.',
      'Integrate the actual length of the outer edge. State the variable change and either show an antiderivative or justify a numerical approximation.',
      'Add all remaining boundary pieces. Would 200 mm of total cutting travel complete the outline? Quantify the difference.',
    ],
    review: [
      {
        text: 'The smallest outer radius is 20 mm, leaving an 8 mm radial gap. Substitute u = 2 + θ for both calculations.',
        math: String.raw`A=\frac12\int_2^{2+\pi}(100u^2-144)\,du\approx1905.86\,\mathrm{mm}^2`,
      },
      {
        text: 'The outer radius changes at 10 mm per radian. The squared arc element contains both (10u)² and 10², so the length in millimeters is 10 times the integral of √(1 + u²). Substituting u = tan φ gives sec³ φ. In its primitive use tan φ = u and sec φ = √(1 + u²).',
        math: String.raw`F(u)=\frac12\left(u\sqrt{1+u^2}+\ln(u+\sqrt{1+u^2})\right)`,
      },
      {
        text: 'Trace the outline back to the start. The area integral already closed each sector along its rays. A tool must actually travel the two radial cuts. The spiral contributes 10 times the difference F(2 + π) − F(2), about 116.777 mm. The inner arc contributes 12π mm. The two radial edges are 8 mm and 8 + 10π mm.',
      },
      {
        text: 'Total travel is about 201.892 mm. The 200 mm allowance falls short by 1.892 mm even before any approach motion.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §7.3 · Polar Coordinates',
      url: 'https://openstax.org/books/calculus-volume-2/pages/7-3-polar-coordinates',
      lookFor:
        'Compare positive and negative radius labels and trace a rose through one complete physical traversal.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §7.4 · Area and Arc Length in Polar Coordinates',
      url: 'https://openstax.org/books/calculus-volume-2/pages/7-4-area-and-arc-length-in-polar-coordinates',
      lookFor:
        'Separate the sector-area derivation from the parametric length derivation. The derivative of radius enters only the latter.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §7.5 · Conic Sections',
      url: 'https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections',
      lookFor:
        'Relate eccentricity and the focus-to-directrix distance to the coefficients of a polar conic.',
    },
  ],
} satisfies Week
