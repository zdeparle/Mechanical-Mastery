import figures from '../figures/graphics/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Dimensions, limits and tolerance chains',
  question:'Every part is inside its drawing limits. Why can the camera still bind when the cover is tightened?',
  goals:['Write a size as upper and lower limits and distinguish tolerance width from a plus-or-minus allowance.','Construct a signed dimension loop and evaluate the worst combinations.','Choose a baseline or chain that protects a functional distance and avoid redundant control.'],
  needs:['Intervals on a number line','Orthographic and section views'],workshop:'12-02',
  sections:[
    s('Start with the surfaces that can collide',
      t('Consider a cover enclosing a sliding block and a thrust pad. Put one end of a pencil on the inner face at the left. Trace the available housing width W to the opposite face, then return along the pad thickness P, block width B and open gap g. The start and end are the same surface.'),
      t('Mark a plus sign for each distance traveled to the right and a minus sign on the way back. Solve the closure equation for the gap you need.',String.raw`W-P-B-g=0,\qquad g=W-P-B`),
      t('Make each variable refer to a definite pair of surfaces in a stated direction. In this one-dimensional model the faces are parallel and rigid. Tilt, waviness, thermal change and contact deflection can consume additional space.')),
    s('Use limits as boundary cases',
      t('A dimension of 20.00 ± 0.04 mm has a lower limit of 19.96 mm and an upper limit of 20.04 mm. Its tolerance width is 0.08 mm. A unilateral size of 20.00 mm with deviations of +0.08 and 0.00 mm has the same width and a different center.'),
      t('To minimize the gap, make the available width small and the occupied distances large. To maximize it, reverse those choices. This gives an enclosure for all allowed combinations. It is tight when the chosen extremes can occur together.',String.raw`g_{\min}=W_{\min}-P_{\max}-B_{\max},\qquad g_{\max}=W_{\max}-P_{\min}-B_{\min}`),
      t('When a dimension appears twice, simplify the signed loop first. Two appearances of the same physical quantity are linked. Treating a shared offset as two independent variables can exaggerate the interval. Statistical stacking needs a distribution and dependence assumptions.')),
    s('Decide which distance the drawing controls',
      t('Two holes can be located by a distance to the first hole followed by a pitch to the second. The second location from the starting face then inherits both variations. Giving each location from the same face controls position relative to that face directly, but their pitch becomes a difference.'),
      t('Locate the pair by pitch when the mating feature depends on pitch. Use a common baseline when distances from a locating face control the fit. For this introductory exercise, treat each coordinate separately. A positional tolerance offers a different way to control the whole pattern.'),
      t('Avoid turning a calculated closing distance into a third controlling dimension of an already closed chain. If a derived value helps a reader, identify it as reference information according to the drawing convention. Decide acceptance from the controlling requirements.')),
    {title:'A shared dimension can enter twice',steps:[
      {text:'A single adjustment t moves two guides symmetrically away from the centerline. Each side also has its own installation error. At zero adjustment the faces are at −20 and +20 mm. Let t vary from −0.05 to +0.05 mm and each signed installation error vary independently from −0.02 to +0.02 mm. Either endpoint may occur.'},
      {text:'Write both coordinates in one fixed frame. Positive t moves the left face leftward. Use the same symbol each time the single adjustment appears.',
        math:'\\begin{aligned}x_L&=-20-t+e_L\\\\ x_R&=20+t+e_R\\end{aligned}'},
      {text:'Subtract the coordinates. The adjustment doubles in the opening. It cancels from the position of the midpoint.',
        math:'\\begin{aligned}x_R-x_L&=40+2t+e_R-e_L\\\\(x_R+x_L)/2&=(e_R+e_L)/2\\end{aligned}'},
      {text:'The smallest opening is 39.86 mm, yet the midpoint can shift only 0.02 mm either way. The way a common source moves both surfaces decides whether it cancels, doubles or does something in between.'}
    ]}
  ],
  worked:[
    ex('A sliding block','Housing width is 40.20 ± 0.06 mm. The block is 38.00 ± 0.05 mm and the pad is 2.00 ± 0.03 mm. Find the gap range.',[
      t('The nominal gap is 0.20 mm. The smallest is 40.14 − 38.05 − 2.03 = 0.06 mm.'),
      t('The largest is 40.26 − 37.95 − 1.97 = 0.34 mm. The nominal gap varies by up to 0.14 mm.')],
      'A 0.10 mm minimum clearance requirement would fail in the smallest combination.'),
    ex('A repeated origin','A bore center is O + 45 ± 0.10 mm along a rail. A second bore is O + 80 ± 0.15 mm. Both share exactly the same unknown origin shift O. Find the worst pitch interval.',[
      t('Subtract the coordinates before expanding limits. The O terms cancel. Nominal pitch is 35 mm.'),
      t('If both local errors can vary freely, the pitch is between 79.85 − 45.10 = 34.75 and 80.15 − 44.90 = 35.25 mm.')],
      'The absolute positions still depend on O. The pitch does not.'),
    ex('Spend a tolerance budget','Two spacers and one block form a stack. The stack must stay within ±0.15 mm. Each spacer is controlled to ±0.04 mm. Allocate the remaining symmetric allowance to the block.',[
      t('In the worst case the spacers contribute 0.08 mm in the same direction. That leaves 0.15 − 0.08 = 0.07 mm.'),
      t('Specify the block with a half-width no greater than 0.07 mm, assuming the nominal stack is centered on the requirement.')],
      'The corresponding total block tolerance width is 0.14 mm.')
  ],
  practice:[
    num('A plate width is 24.00 mm with upper deviation +0.12 and lower deviation −0.03 mm. Find its full tolerance width.','Width of interval','mm',.15,.00001,'Subtract the lower limit from the upper limit.',[t('The limits are 23.97 and 24.12 mm. Their difference is 0.15 mm.')],'Half the interval would be 0.075 mm.'),
    num('A 62.00 ± 0.08 mm pocket contains a 60.00 ± 0.06 mm insert and a 1.80 ± 0.03 mm shim in series. Find the minimum signed gap.','Minimum gap','mm',.03,.00001,'Use the low pocket and both high occupants.',[t('The pocket adds to the available space. Both solids subtract from it. Allowing the independent extremes together gives the smallest pocket with the largest insert and shim, or 61.92 − 60.06 − 1.83 = 0.03 mm.')],'The nominal gap is 0.20 mm.',[[.2,'Use the limits that consume the most available space.']]),
    decide('The pin-to-pin spacing of a rigid mating part is critical. The distance from the first pin to a nonfunctional edge can vary widely. In a one-dimensional drawing exercise, what most directly controls assembly?',[
      ['Specify the spacing between the two centers.','This protects the functional pitch directly.'],['Locate each center loosely from the edge.','The difference can vary by both coordinate allowances.'],['Use the printed scale to recover the spacing.','A drawing can be resized or distorted.']],0,'Name the two points the other part actually touches.',[t('Control the pitch first. A separate, less restrictive location can place the pair relative to the edge.')],'A full pin fit also requires control of pin size, direction and transverse location.'),
    num('Starting from a face, a first center is 12.00 ± 0.05 mm away and a second lies another 30.00 ± 0.08 mm in the same direction. Find the largest coordinate of the second center.','Upper coordinate','mm',42.13,.0001,'Both distances add along this path.',[t('The longest combination is 12.05 + 30.08 = 42.13 mm.')],'The smallest coordinate is 41.87 mm.')
  ],
  assignment:assignment('Rescue the cover clearance','A machined cavity is 50.00 ± 0.06 mm wide. A slider is 47.80 ± 0.05 mm wide. A separate removable strip is 2.00 ± 0.04 mm thick. The assembled gap must be at least 0.10 mm and at most 0.40 mm. Assume parallel faces, no thermal changes and freely combinable part limits.',[
    'Make a section sketch and close a signed loop through the actual bearing surfaces. Report nominal, minimum and maximum gaps.',
    'For the nominal adjustment, keep all tolerance widths fixed. Find every nominal strip thickness that can meet both requirements. Explain the significance of the width of your answer interval.',
    'Now allow one tolerance width to change. Propose a revision that adds 0.02 mm of margin at both limits. State which manufacturing capability would need verification.'
  ],[
    t('Subtract the slider and strip from the available width. The gap is 0.20 ± 0.15 mm, so the range is 0.05 to 0.35 mm. The lower requirement fails.'),
    t('With nominal strip thickness t, the two limits require 2.20 − t − 0.15 ≥ 0.10 and 2.20 − t + 0.15 ≤ 0.40. The first requires t ≤ 1.95 mm and the second t ≥ 1.95 mm. This leaves one nominal gap of 0.25 mm. The nominal strip is forced to 50.00 − 47.80 − 0.25 = 1.95 mm. There is no reserve.'),
    t('For instance, hold the strip at 1.95 ± 0.02 mm instead. The resulting gap is [0.12, 0.38] mm. Verify the ability to produce and measure that tighter thickness. A process change may be needed.')
  ]),
  readings:[reading('Iowa State · Limit dimensioning','https://home.engineering.iastate.edu/~jcshahan/Technical%20Graphics/113_1_LimitDim-Basic.pdf#page=4','Read the upper limit, lower limit and full tolerance from two different callout formats.'),reading('Engineering LibreTexts · Dimensioning and tolerancing','https://eng.libretexts.org/Courses/Western_Technical_College/Inventor_Parametric_Design%3A_Level_1_%28Bahl%29/01%3A_Technical_Drawings/1.01%3A_Understanding_Technical_Drawings/1.1.06%3A_Dimensioning_and_Tolerancing','Identify a dimension that controls function and a dimension that could be derived.')]
} satisfies Week
