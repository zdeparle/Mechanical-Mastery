import figures from '../figures/statics/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Area moments and principal axes',
  question:'If a section has its centroid at the origin, can a diagonal axis still be much weaker than either drawing axis?',
  goals:[
    'Integrate a second moment of area and distinguish its dimensions from mass inertia.',
    'Combine shifted parts and voids with the correct product-of-inertia signs.',
    'Find principal area moments and directions, and verify the result with a rotation invariant.',
  ],
  needs:['Area centroid and integration over strips','Double-angle identities and the meaning of a rotated axis'],
  workshop:'06-03',
  sections:[
    {title:'Measure how far the material lies from an axis',steps:[
      {text:'Two plates can have equal area and still differ greatly in bending response. Weight each element of area by the square of its perpendicular distance from the selected axis. An infinitesimal area element moved twice as far contributes four times as much. For a finite patch only its centroid-offset term scales this way. Its own centroidal moment remains when translated.'},
      {text:'For axes x and y in the section plane, define the product of inertia with a positive integral of xy. Some tensor conventions put a minus sign in an off-diagonal matrix entry. Keep the integral convention consistent here.',math:String.raw`I_x=\int y^2\,dA,\qquad I_y=\int x^2\,dA,\qquad I_{xy}=\int xy\,dA`},
      {text:'All three have units of length to the fourth power. A mass moment instead weights dm and has units of mass times length squared. The polar second moment about the perpendicular axis through the intersection is J = Iₓ + Iᵧ because r² = x² + y².'},
      {text:'For a rectangle of width b and vertical depth h, take a horizontal strip with area b dy. Integrate about the horizontal centerline. The depth is cubed, so turning the rectangle can radically change this value.',math:String.raw`I_x=b\int_{-h/2}^{h/2}y^2\,dy=\frac{bh^3}{12}`},
    ]},
    {title:'Translate a centroidal result',steps:[
      {text:'Write y as a local centroidal coordinate plus the centroid offset dᵧ. Expanding y² gives a cross term proportional to the local first moment, which vanishes. Translation from the part’s centroidal axes therefore gives',math:String.raw`I_x=I_{x,c}+A d_y^2,\qquad I_y=I_{y,c}+A d_x^2`},
      {text:'For the product use both signed offsets. Opposite quadrants can reinforce rather than cancel. A region in the upper right and its copy in the lower left both make positive contributions.',math:String.raw`I_{xy}=I_{xy,c}+A d_xd_y`},
      {text:'Use one common reference for all components. For a void subtract its entire shifted result, including its own centroidal second moment. Splitting a shape into overlapping rectangles requires subtracting the overlap once.'},
    ]},
    {title:'Rotate to the principal directions',steps:[
      {text:'Rotate the coordinate axes counterclockwise through θ while keeping the section fixed. A point’s new vertical coordinate is y cos θ − x sin θ. Square this expression and integrate to find the rotated moment.',math:String.raw`I_{x'}=\frac{I_x+I_y}{2}+\frac{I_x-I_y}{2}\cos2\theta-I_{xy}\sin2\theta`},
      {text:'Differentiate with respect to θ in radians. The derivative is −(Iₓ − Iᵧ) sin 2θ − 2Iₓᵧ cos 2θ. This is −2 times the rotated product, as can be checked by multiplying x′ = x cos θ + y sin θ by y′ and integrating. Thus a stationary direction has zero product. The following angle gives the maximum horizontal-axis moment under our convention. The minimum occurs 90° away.',math:String.raw`2\theta_{\max}=\operatorname{atan2}(-2I_{xy},I_x-I_y)`},
      {text:'The two-argument arctangent takes the signed vertical component first and horizontal component second to preserve the quadrant. If both arguments vanish, every direction has the same moment. Otherwise the extremes are',math:String.raw`I_{\max,\min}=\frac{I_x+I_y}{2}\pm\sqrt{\left(\frac{I_x-I_y}{2}\right)^2+I_{xy}^2}`},
      {text:'The sum of principal moments equals the original polar moment. Neither principal area moment can be negative. A negative result suggests a unit, offset or subtraction error.'},
    ]},
    {title:'Which principal axis gives the smaller radius?',steps:[
      {text:'Suppose a section of area 12 cm² has centroidal moments Iₓ = 40 cm⁴, Iᵧ = 70 cm⁴ and positive product Iₓᵧ = 20 cm⁴. Which axis gives the smaller radius of gyration?'},
      {text:'The mean moment is 55 cm⁴. The rotating terms give a variation of amplitude 25 cm⁴ because 15² + 20² = 25². Thus the extreme moments are 80 and 30 cm⁴. To find the larger one, the cosine and sine must point along the coefficient pair (−15, −20).',
        math:'I_{x\'}=55-15\\cos 2\\theta-20\\sin 2\\theta\\quad\\mathrm{in\\ cm^4}'},
      {text:'The maximizing double angle is about −126.87°, giving θ ≈ −63.43°. The smaller moment lies a quarter turn away, at θ ≈ +26.57°. A one-argument arctangent of 20/15 would skip the quadrant check and could swap the labels.'},
      {text:'Test the smaller direction directly. Its double angle has cosine 0.6 and sine 0.8, giving 55 − 9 − 16 = 30 cm⁴. A radius of gyration k places the whole area at a distance giving this same moment.',
        math:'Ak^2=I_{\\min}\\quad\\Longrightarrow\\quad k=\\sqrt{30/12}\\,\\mathrm{cm}\\approx1.58\\,\\mathrm{cm}'},
      {text:'This radius describes the spread of area about a centroidal axis. Using mass in the denominator would mix an area property with a different kind of inertia.'}
    ]},
  ],
  worked:[
    {title:'Shift the axis to the bottom of a rectangle',prompt:'A flat section is 20 mm wide and 60 mm deep. Find the second moment about its bottom edge by direct integration and by shifting from the centroid.',steps:[
      {text:'Horizontal strips run from y = 0 at the bottom to y = 60 mm at the top. Their contribution is width times y² dy.',math:String.raw`I_{\rm edge}=20\int_0^{60}y^2\,dy=1\,440\,000\,\mathrm{mm^4}`},
      {text:'The centroidal value is 360000 mm⁴. Add 1200 mm² times (30 mm)², giving another 1080000 mm⁴. The sum agrees.'},
    ],check:'The edge value is four times the centroidal one. Shifting away from a parallel centroidal axis must increase the moment of a positive area.'},
    {title:'Subtract an eccentric opening',prompt:'A 100 mm wide, 80 mm high rectangular section is centered on the drawing origin. A 20 mm square opening has center (20, −15) mm. Find Iₓ and Iₓᵧ about the original drawing axes.',steps:[
      {text:'The rectangle contributes 100(80³)/12 = 4266666.67 mm⁴ about x. The square’s own moment is 13333.33 mm⁴. Its offset adds 400(15²) = 90000 mm⁴.'},
      {text:'Subtract the full shifted square to obtain Iₓ ≈ 4163333.33 mm⁴. The original product is zero. The removed product was 400(20)(−15) = −120000 mm⁴.'},
      {text:'Subtracting that negative contribution leaves Iₓᵧ = +120000 mm⁴. The origin is no longer the remaining section’s centroid.'},
    ],check:'An opening on the x axis would still reduce Iₓ by its own centroidal value while contributing zero translation term to that moment.'},
    {
      title:"Recover a weak direction from three section readings",
      prompt:"A section report lists second moments about centroidal axes. Along x and y the values are 55 and 45 cm⁴. About an axis rotated 45° counterclockwise from x the value is 38 cm⁴. The section must provide at least 38 cm⁴ about every centroidal in-plane axis. Do the three readings establish compliance? Take Iₓᵧ = ∫xy dA and use the reported values as exact.",
      steps:[
        {text:"A point’s signed distance to a rotated axis is y cos θ − x sin θ. Squaring and integrating gives the moment in cm⁴.",math:"I(\\theta)=50+5\\cos(2\\theta)-I_{xy}\\sin(2\\theta)"},
        {text:"At 45° the cosine drops out. The third reading identifies the product of inertia and the amplitude of the double-angle variation.",math:"I_{xy}=50-38=12,\\qquad \\sqrt{5^2+12^2}=13"},
        {text:"The range is 50 ± 13 cm⁴. The minimum of 37 cm⁴ misses the requirement. To find its direction, point the unit pair (cos 2θ, sin 2θ) opposite the coefficients (5, −12)."},
        {text:"Both signs place 2θ in the second quadrant. The weak axis is about 56.31° counterclockwise from x, between the tested directions.",math:"\\cos 2\\theta=-5/13,\\qquad\\sin 2\\theta=12/13"},
      ],
      check:"The two principal moments are 37 and 63 cm⁴. Their sum is 100 cm⁴ and their product is 2331 cm⁸, equal to 55 × 45 − 12². Both invariants survive the rotation.",
    },
  ],
  practice:[
    {kind:'number',label:'Centroidal horizontal second moment',unit:'mm⁴',value:40000,abs:1,
      prompt:'A rectangular section measures 60 mm horizontally by 20 mm vertically. Find its second moment of area about a horizontal line through its center.',
      hint:'Use the vertical distance to the horizontal axis. Which dimension is cubed?',
      slips:[{value:360000,feedback:'That is the value about the vertical centerline. Swap the roles of width and depth.'}],
      solution:[
        {text:'Horizontal strips have width 60 mm and vertical coordinates from −10 to 10 mm.'},
        {text:'The integral gives 60(20³)/12 = 40000 mm⁴.'},
      ],check:'The ratio between vertical-axis and horizontal-axis moments is the squared side ratio, nine.'},
    {kind:'number',label:'Radius of gyration about x',unit:'mm',value:15,abs:0.01,
      prompt:'A section has area 800 mm² and Iₓ = 180000 mm⁴. The radius of gyration is the common distance at which the entire area would give the same moment. Find that distance.',
      hint:'Set Iₓ equal to the area times a squared distance. Check the dimensions of the quotient.',
      slips:[{value:225,feedback:'The quotient I/A has units of area. Take the positive square root.'}],
      solution:[
        {text:'Set Ar² = Iₓ. Divide by A to get r² = 225 mm².'},
        {text:'The radius is 15.0 mm. It summarizes this one moment about this one axis.'},
      ],check:'Putting 800 mm² at a 15 mm distance gives 800 × 225 = 180000 mm⁴.'},
    {kind:'choice',prompt:'A section is symmetric under a 180° rotation about its centroid. Does that fact alone make its centroidal horizontal and vertical axes principal?',
      options:[
        {text:'Yes, opposite points cancel their products.',feedback:'The product (−x)(−y) equals xy, so a half-turn preserves each sign.'},
        {text:'Yes, vanishing first moments suffice.',feedback:'First moments involve x or y individually. The product involves both together.'},
        {text:'No, opposite points can contribute like signs.',feedback:'Half-turn symmetry leaves the product unchanged. Reflection about an axis would reverse its sign.'},
      ],correct:2,hint:'Compare xy with the product at the rotated point (−x, −y).',
      solution:[
        {text:'Products at opposite positions add. A tilted rectangle with unequal side lengths is a counterexample to the proposed rule.'},
        {text:'Mirror symmetry about x or y would pair elements of opposite product. That stronger condition suffices to make the product zero.'},
      ],check:'The principal directions of the tilted rectangle run parallel to its sides.'},
    {kind:'number',label:'Smaller principal moment',unit:'mm⁴',value:3000,abs:1,
      prompt:'About two perpendicular axes through one point, Iₓ = 11000 mm⁴, Iᵧ = 5000 mm⁴ and Iₓᵧ = −4000 mm⁴. Find the smaller principal moment there.',
      hint:'Combine half the difference with the product using a square root. Subtract that radius from the mean.',
      slips:[{value:5000,feedback:'This is the smaller original drawing-axis moment. A nonzero product means a rotation can reduce it further.'}],
      solution:[
        {text:'The mean is 8000 mm⁴ and the half-difference is 3000 mm⁴. The distance to either principal value is √(3000² + 4000²) = 5000 mm⁴.'},
        {text:'The smaller value is 8000 − 5000 = 3000 mm⁴.'},
      ],check:'The larger value is 13000 mm⁴. Together they preserve the 16000 mm⁴ polar moment.'},
  ],
  assignment:{
    title:'Find the weak axis of a Z section',
    brief:'A thin Z-shaped section consists of three nonoverlapping rectangles, all dimensions in millimeters. A vertical web of width 10 and height 80 is centered at (0, 0). The top and bottom flanges each measure 50 horizontally by 10 vertically and have centers (20, 45) and (−20, −45). Take the product integral as positive for area in quadrants I and III.',
    deliverables:[
      'Verify the centroid. Tabulate each rectangle’s centroidal and shifted contributions to Iₓ, Iᵧ and Iₓᵧ.',
      'Find both principal moments, directions measured counterclockwise from positive x, and principal radii of gyration. Check the product after rotation.',
      'A preliminary screen requires at least 300000 mm⁴ about every centroidal direction. Compare a check of only the drawing axes with a principal-axis check.',
    ],
    review:[
      {text:'The paired flanges have opposite first moments. Total area is 1800 mm². The web contributes (426666.67, 6666.67, 0) mm⁴. Each flange has central values (4166.67, 104166.67, 0) mm⁴ and offset terms (1012500, 200000, 450000) mm⁴.'},
      {text:'The sums are Iₓ = 2460000, Iᵧ = 615000 and Iₓᵧ = 900000 mm⁴. The mean and half-difference are 1537500 and 922500 mm⁴. The extreme values are approximately 2826300 and 248700 mm⁴.'},
      {text:'The maximum axis is at −22.1463° or equivalently 157.8537°. The minimum axis is at 67.8537°. For each direction use the radius √(I/A) with A = 1800 mm². The radii are 39.63 and 11.75 mm. At the maximum, (cos 2θ, sin 2θ) is proportional to (922500, −900000). Substituting this pair after normalization makes the product cancel exactly. A further 90° reverses both terms and preserves the cancellation.',math:String.raw`I_{x'y'}=\tfrac12(I_x-I_y)\sin2\theta+I_{xy}\cos2\theta`},
      {text:'The sum of principal moments remains 3075000 mm⁴. Both drawing axes exceed the screen, but the actual minimum falls below 300000 mm⁴. The section fails an all-directions requirement.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 10.3, Parallel Axis Theorem',url:'https://engineeringstatics.org/parallel-axis-theorem-section.html',lookFor:'Inspect the reference axis needed for each translation.'},
    {title:'Engineering Statics, 10.7, Products of Inertia',url:'https://engineeringstatics.org/products-of-inertia.html',lookFor:'Trace the sign of the product for an offset part and a removed part.'},
    {title:'Mississippi State University, principal axes and principal moments of inertia',url:'https://www.ae.msstate.edu/vlsm/shape/area_moments_of_inertia/papmi.htm',lookFor:'Compare the two principal values with their invariant sum.'},
  ],
} satisfies Week
