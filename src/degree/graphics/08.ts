import figures from '../figures/graphics/08'
import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Orientation and position',
  question:'A hole is inside its size limits and centered at the top face. Why might a straight pin still strike the far wall?',
  goals:['Distinguish a parallelism or perpendicularity requirement from a location requirement.','Check a straight hole axis against a cylindrical position zone with fixed datums.','Account for the extra position tolerance available on an ideal internal feature at maximum material condition.'],
  needs:['Datum precedence and form tolerances','Vector length in a plane and size limits'],workshop:'12-01',
  onPaper: {
    after: 'Measure twice the radial miss',
    title: 'A bore that drifts in two directions',
    ask: 'Does this bore satisfy the position limit at mid-depth? What about the full axis? In a fixed datum frame a perfectly straight axis has entry and exit offsets of (0.06, 0) mm and (0, 0.08) mm from the basic axis. The fixed cylindrical zone has diameter 0.12 mm. Accept points on the boundary.',
    steps: [
      {
        text: 'A straight axis has linearly varying components through the depth. Average the two offset vectors at half depth.',
        math: '\\begin{aligned}\\mathbf e_{1/2}&=\\tfrac12[(0.06,0)+(0,0.08)]\\ \\mathrm{mm}\\\\&=(0.03,0.04)\\ \\mathrm{mm}\\end{aligned}',
      },
      {
        text: 'Take the length of the resulting vector. The midpoint is inside and the entry lies on the boundary. The exit radius of 0.08 mm exceeds the allowed 0.06 mm, so the axis fails.',
        math: '\\begin{aligned}|\\mathbf e_{1/2}|&=\\sqrt{0.03^2+0.04^2}\\ \\mathrm{mm}\\\\&=0.05\\ \\mathrm{mm}\\end{aligned}',
      },
    ],
    verify:
      'The required position diameter at the midpoint is 0.10 mm. Averaging the endpoint radii would give a false 0.14 mm diameter. That shortcut requires both offsets to point along the same ray.',
  },
  sections:[
    s('Specify what the zone is free to do',
      t('A surface flatness zone can rotate. A surface parallelism zone relative to a planar datum A has two boundary planes parallel to A. It can shift in the normal direction until it encloses the controlled surface. It limits tilt and form together, without specifying the surface’s exact height.'),
      t('An axis perpendicularity requirement with a diameter symbol can put the axis inside a cylindrical zone oriented normal to A. Its center is free to move laterally unless a separate condition fixes it. Position can fix both the location and orientation of a cylindrical zone.'),
      t('Read a position frame from the control through the zone size and modifiers to the datum references in sequence. In these exercises, the basic coordinates are exact target values and the datum reference frame is fixed. Treat each actual hole as a perfect cylinder with a straight axis.')),
    s('Measure twice the radial miss',
      t('Let the nominal axis be normal to A at the basic position (x₀, y₀). In a plane parallel to A measure the difference between the actual and nominal axis intersections. The diameter of the smallest coaxial target zone reaching this offset is twice the radial distance.',String.raw`D_{\rm req}=2\sqrt{(x-x_0)^2+(y-y_0)^2}`),
      t('A Ø0.20 mm zone allows 0.10 mm of radial offset. It does not permit ±0.10 mm independently in both directions at once. The corner of that square is about 0.141 mm away.'),
      t('Check the full controlled length. For a straight axis whose offset varies linearly through the plate, every interior offset vector lies on the segment joining the two endpoint vectors. A circular disk is convex, so testing both ends suffices in this ideal model. A bowed or irregular feature needs more evidence.')),
    s('Know what the material modifier changes',
      t('For a hole, maximum material condition or MMC corresponds to its smallest permitted diameter. With a position control specified at MMC and no datum mobility, an ideal hole larger than that size gains an equal amount of additional diametral tolerance. Size must still pass independently.',String.raw`T_{\rm available}=T_{\rm MMC}+(D_{\rm actual}-D_{\rm MMC})`),
      t('The internal virtual condition for this ideal perpendicular cylindrical hole equals the MMC hole diameter minus the position tolerance at MMC. A larger hole permits more location error while preserving that inner boundary. A position control regardless of feature size has a fixed tolerance throughout the size interval.'),
      t('Use a governing standard and a measurement method appropriate to actual mating features for release decisions. These calculations assume ideal surfaces, no datum shift and no projected extension beyond the part.')),
    {title:'Two holes must fit in the same position',steps:[
      {text:'A plate slides only along x before clamping. Two straight pins enter circular holes. After accounting for size, the permitted radial offsets are 0.040 and 0.050 mm. There is no y error. At the trial position, the signed offsets of the holes from their pins are +0.080 and −0.020 mm. Can a single translation s align both pairs?'},
      {text:'A translation increases both signed offsets by s. Write one interval for each fit using the same displacement.',
        math:'\\begin{aligned}|0.080+s|&\\le0.040\\\\|-0.020+s|&\\le0.050\\end{aligned}'},
      {text:'The first allows s from −0.120 to −0.040 mm. The second allows −0.030 to +0.070 mm. Their closest ends miss by 0.010 mm. Each pin fits in isolation. A drawing review of the pair must retain the common adjustment and the prohibition on rotation.'}
    ]}
  ],
  worked:[
    ex('A hole in a circular zone','A parallel axis misses its basic location by +0.03 mm in x and −0.04 mm in y. Check a Ø0.12 mm position tolerance regardless of feature size.',[
      t('The radial error is √(0.03² + 0.04²) = 0.05 mm. The diameter needed is 0.10 mm.'),
      t('The remaining diametral allowance is 0.02 mm, equivalent to 0.01 mm of additional radial offset along the same direction.')],
      'Changing the sign of one offset changes direction but preserves its length.'),
    ex('An acceptable entrance and a failing exit','An ideal straight bore axis has offsets (0, 0) mm and (0.08, 0.06) mm at the two ends of a plate. The control is Ø0.16 mm with no bonus.',[
      t('At entry the required diameter is zero. At exit it is twice √(0.08² + 0.06²) = 0.20 mm.'),
      t('The axis extends outside the permitted cylinder at the far side. A check at the entry alone would have accepted it.')],
      'A check at the thickness midpoint would also miss the largest deviation.'),
    ex('A hole above its smallest size','A 10.000 to 10.040 mm hole has a Ø0.08 mm position tolerance at MMC. Its actual ideal diameter is 10.025 mm. Find the available tolerance and virtual condition.',[
      t('The extra diameter above MMC is 0.025 mm. The position allowance becomes 0.105 mm.'),
      t('The virtual condition is 10.000 − 0.080 = 9.920 mm. Subtracting 0.105 from 10.025 recovers the same value.')],
      'The 9.920 mm boundary belongs at the basic location in the established frame.')
  ],
  practice:[
    reported(num('In a fixed datum frame, a vertical hole axis is 0.05 mm to the right and 0.12 mm behind its target at both ends. Find the required position-zone diameter.','Required diameter','mm',.26,0,'Use twice the Euclidean distance.',[t('The radial offset is √(0.05² + 0.12²) = 0.13 mm. Double it to get 0.26 mm.')],'The diameter must cover the same offset on the opposite side of the target.',[[.13,'That is the radial error. The specified zone is diametral.']]), 'length limit'),
    reported(num('An ideal hole has limits 8.000 to 8.050 mm and position tolerance Ø0.070 mm at MMC. The hole is 8.032 mm. Assume fixed datums. Find the available position-zone diameter.','Available tolerance','mm',.102,0,'The smallest permitted hole is the MMC size.',[t('The extra opening is 8.032 − 8.000 = 0.032 mm. Add it to 0.070 mm for 0.102 mm.')],'The implied internal boundary remains 7.930 mm.'), 'length limit'),
    decide('A designer wants a broad upper face to remain between two planes parallel to the seating datum. The exact gap to the datum has its own size limits. Which geometric control addresses the orientation directly?',[
      ['Parallelism of the upper face to the datum','This fixes the two zone planes parallel to the datum.'],['Flatness of the upper face across its width','A flat surface can be tilted.'],['Position of a locating hole from the datum','That controls a different feature.']],0,'Choose a zone that references the seating plane.',[t('Surface parallelism limits the full face within a datum-oriented pair of planes. The size limits still control the separate spacing requirement.')],'An ideal wedge has flat faces that may be far from parallel.'),
    reported(num('An ideal perpendicular hole has diameter limits 12.015 to 12.050 mm. Its position tolerance is Ø0.045 mm at MMC. Find the internal virtual-condition diameter.','Boundary diameter','mm',11.97,0,'Use the maximum material hole size and subtract the tolerance.',[t('For an internal feature the boundary is 12.015 − 0.045 = 11.970 mm.')],'At maximum opening the allowance becomes 0.080 mm. The same subtraction gives 11.970 mm.'), 'length limit')
  ],
  assignment:assignment('Investigate a pin that stops halfway','An assembler reports that a pin stops halfway into a hole. No pin dimensions or contact measurements accompany the report. The plate is 20 mm thick and its hole has diameter limits of 6.000 to 6.050 mm. Position is Ø0.100 mm at MMC with a fixed datum frame. The actual bore is a perfect cylinder of diameter 6.030 mm. Its straight axis runs through offsets (+0.020, +0.015) mm at entry and (+0.056, +0.042) mm at exit from the specified basic axis.',[
    'Sketch the two offset vectors and a circular zone. Compute the available tolerance, both required diameters and the governing margin.',
    'Measure depth from the entry face normal to the plate. Find where the straight axis first reaches the position boundary and explain whether that depth predicts the pin stop. State which part of the conclusion depends on the two vectors pointing the same way.',
    'Find the minimum ideal hole diameter that could accept this same axis under the stated control. Decide whether changing size would help without the material modifier.'
  ],[
    t('The available position diameter is 0.100 + 0.030 = 0.130 mm. The required diameters are 0.050 and 0.140 mm. The exit exceeds the allowance by 0.010 mm.'),
    t('Both offsets point in the same direction, so radial error grows linearly from 0.025 to 0.070 mm. The allowable radius is 0.065 mm. It is reached at 20 × (0.065 − 0.025)/(0.070 − 0.025) ≈ 17.78 mm. With differing directions interpolate vector components before taking the norm.'),
    t('At the exit we need Ø0.140 mm. The allowance above the stated Ø0.100 mm must be 0.040 mm, so the smallest acceptable ideal bore is 6.000 + 0.040 = 6.040 mm. This is 0.010 mm larger than the current bore. It is within size limits. A fixed Ø0.100 mm zone regardless of feature size would still fail. No physical insertion force or exact stopping depth follows from this axis check alone.')
  ]),
  readings:[reading('GD&T Basics · Position tolerance','https://www.gdandtbasics.com/true-position/','Follow the diameter symbol from the frame to the radial distance and compare fixed and material-dependent tolerances.'),reading('GD&T Basics · Parallelism','https://www.gdandtbasics.com/parallelism/','Locate the freedom to translate an orientation zone relative to its datum.')]
} satisfies Week
