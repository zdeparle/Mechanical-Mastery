import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'In a plan view through the barrel, where should the clearance dimension begin?',
      options: [
        {text: 'At the screw axis', feedback: 'The axis locates the driver. The tool itself still occupies part of the axis-to-wall distance.'},
        {text: 'At the nearest barrel surface', feedback: 'A radial gap measures empty space between the envelope of the tool and the wall.'},
        {text: 'At the farthest barrel surface', feedback: 'That span includes the entire barrel as well as the gap.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keep the wall and screw fixed. What change to the driver would recover the missing millimeter?',
      options: [
        {text: 'Reduce its diameter by 1 mm', feedback: 'The near surface would retreat only 0.5 mm.'},
        {text: 'Shift its centerline 1 mm away', feedback: 'That leaves the driver off the required screw axis.'},
        {text: 'Reduce its diameter by 2 mm', feedback: 'A 10 mm barrel occupies 5 mm on each side of the screw axis.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 2, after: 1,
    start: {
      prompt: 'Which test tells you a principal projection preserves the edge length? Take z as height.',
      options: [
        {text: 'The two endpoints fall on one line of sight', feedback: 'That projection collapses the whole edge to a point.'},
        {text: 'The edge crosses the projection plane', feedback: 'An oblique edge can cross the plane and still be foreshortened.'},
        {text: 'Both endpoints have the same depth along the viewing direction', feedback: 'The projection then discards zero component of the displacement.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'An auxiliary view looks along the edge itself. What should you see?',
      options: [
        {text: 'A point', feedback: 'The entire 50 mm displacement now lies along the line of sight.'},
        {text: 'A line 50 mm long', feedback: 'That requires looking across the edge with no displacement toward the viewer.'},
        {text: 'A line 10 mm long', feedback: 'Subtracting the two in-plane components does not measure the projected length.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'Move the cutting plane farther from the axis while it still cuts the bore. Which trend should the drawing show?',
      options: [
        {text: 'A narrower strip', feedback: 'As the plane approaches tangency, its two intersection lines approach one another.'},
        {text: 'A wider strip', feedback: 'The widest slice already occurs through the centerline.'},
        {text: 'Constant width until the bore disappears', feedback: 'The cylinder has constant diameter along its length, but parallel cuts sample different chords.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Another reviewer measures 8 mm across this section. Could that measurement alone establish the diameter?',
      options: [
        {text: 'Yes, because the plane is parallel to the axis', feedback: 'Parallelism fixes the orientation of the strip. The offset still changes its width.'},
        {text: 'Yes, by adding twice the offset to the width', feedback: 'The offset is perpendicular to the half-chord, so their lengths cannot simply be added.'},
        {text: 'No, a centered cut of an 8 mm bore would look the same', feedback: 'The offset or another view is needed to distinguish an 8 mm diameter from an 8 mm chord.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'The nominal stack is centered. Which spacer combination must a guaranteed upper limit cover?',
      options: [
        {text: 'One high and one low', feedback: 'Those errors cancel and hide the longest possible stack.'},
        {text: 'Two spacers near their average', feedback: 'An average suggests a typical build. It cannot bound every allowed build.'},
        {text: 'Both at their high limits', feedback: 'Each adds length and both high limits are allowed together.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The nominal stack moves 0.02 mm above target. What symmetric allowance can the block now have?',
      options: [
        {text: '±0.09 mm', feedback: 'That spends the extra room on the low side and exceeds the high side.'},
        {text: '±0.05 mm', feedback: 'The high side has only 0.13 mm available. The two spacers can consume 0.08 mm.'},
        {text: '±0.07 mm', feedback: 'That used the full high-side budget even before the nominal shift.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'Treat the two fence contacts as a straight reference that pivots about the fixed pad. If their spacing doubles and the burr stays the same, what happens to the small angle?',
      options: [
        {text: 'It roughly halves', feedback: 'The same transverse step is spread over twice the baseline.'},
        {text: 'It roughly doubles', feedback: 'A longer baseline suppresses the tilt produced by a fixed step.'},
        {text: 'It stays the same', feedback: 'The burr sets a displacement. The pad separation converts it into an angle.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Where would the same tilt cause a transverse shift equal in magnitude but opposite in sign to that at +180 mm?',
      options: [
        {text: 'At +60 mm', feedback: 'This lies on the same side of the pivot and has one third the lever arm.'},
        {text: 'At −180 mm', feedback: 'The displacement is the signed distance from the pivot times the slope.'},
        {text: 'At 0 mm', feedback: 'The pivot has no shift, so it cannot provide a nonzero opposite reading.'},
      ],
      correct: 1,
    },
  },
  {
    week: '06', example: 2, after: 1,
    start: {
      prompt: 'An assembler pairs parts by size. Which pair has the greatest size interference?',
      options: [
        {text: 'Largest bore and largest pin', feedback: 'That bore gives the largest pin more room than the minimum bore would.'},
        {text: 'Smallest bore and largest pin', feedback: 'This combination minimizes bore minus pin diameter.'},
        {text: 'Smallest bore and smallest pin', feedback: 'The smaller pin relieves some of the interference in the smallest bore.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'What claim can the two clearance extremes support without a production distribution?',
      options: [
        {text: 'A matched pair can have zero size clearance', feedback: 'Both part limits include 25.015 mm, for example.'},
        {text: 'Press fits will outnumber loose fits', feedback: 'The longer negative interval does not tell us how often sizes fall there.'},
        {text: 'Every pair needs at least 0.011 mm clearance', feedback: 'That positive value is the largest available clearance, not a lower bound.'},
      ],
      correct: 0,
    },
  },
  {
    week: '07', example: 1, after: 1,
    start: {
      prompt: 'Which operation tests the four heights for form while allowing the rectangle to tilt?',
      options: [
        {text: 'Subtract the lowest height from every reading', feedback: 'A common shift leaves the tilt in the data.'},
        {text: 'Subtract the mean of the four heights', feedback: 'Centering removes a constant offset but leaves both slopes.'},
        {text: 'Remove the plane through three noncollinear corners', feedback: 'The fourth residual then tests whether a single plane contains the whole sample.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose a new center reading is 0.030 mm. How does it compare with this plane?',
      options: [
        {text: 'It is 0.005 mm above', feedback: 'At (30,20) the two slope contributions add to 0.025 mm.'},
        {text: 'It is 0.020 mm below', feedback: 'That compares the center to the far corner instead of to the plane at the center.'},
        {text: 'It lies on the plane', feedback: 'Matching the height at (60,0) does not match the predicted center height.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 2, after: 1,
    start: {
      prompt: 'Why could a separate limit of ±0.08 mm on each offset give a misleading inspection?',
      options: [
        {text: 'It excludes points on the true circle', feedback: 'The square contains the circle, including its four axis intercepts.'},
        {text: 'It admits corners outside the circular zone', feedback: 'Both coordinates can satisfy their limits while the radial distance exceeds the permitted radius.'},
        {text: 'It makes the radial limit depend on plate thickness', feedback: 'Thickness affects the tilt for given endpoints. The zone radius stays fixed.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For a straight axis and a fixed cylindrical zone, could both ends lie inside while the midpoint lies outside?',
      options: [
        {text: 'Yes, if the two offsets point in opposite directions', feedback: 'Opposite offsets pull the midpoint toward the nominal axis.'},
        {text: 'Yes, whenever the plate is thick enough', feedback: 'Thickness changes the axis angle for fixed offsets, not the segment joining them.'},
        {text: 'No, the cylinder contains the segment joining any two of its points', feedback: 'A bowed centerline would require additional checks. Straightness makes the endpoint argument work here.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'Which sketch edit would preserve the distance and height while letting the solver return a different isolated configuration?',
      options: [
        {text: 'Reflect the point across the y-axis', feedback: 'This changes the sign of x while preserving the distance from the origin and the specified y.'},
        {text: 'Reflect the point across the x-axis', feedback: 'Its height would become negative.'},
        {text: 'Rotate the point 180° about the origin', feedback: 'The radius survives, but a half-turn also reverses the height.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'What would select just the right-hand configuration without adding another length?',
      options: [
        {text: 'Require the radius to be positive', feedback: 'Both positions have a positive distance of 5 mm.'},
        {text: 'Lock the point to the horizontal line at y = 3 mm', feedback: 'That constraint is already present and both positions meet it.'},
        {text: 'Require the point to lie in x > 0', feedback: 'The inequality chooses a branch of the squared equation.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'Which comparison would still work if the volume were accidentally entered in the wrong unit for both materials?',
      options: [
        {text: 'Absolute mass in kilograms', feedback: 'Both masses would inherit the erroneous volume scale.'},
        {text: 'Difference in mass in kilograms', feedback: 'Subtracting two scaled masses leaves the same scale error.'},
        {text: 'Ratio of the two masses', feedback: 'The common volume cancels from the quotient.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The model reports 585 kg for the denser plate. Which volume entry would account for that result at 7800 kg/m³?',
      options: [
        {text: '0.000075 m³', feedback: 'This is the converted volume and gives less than a kilogram.'},
        {text: '0.075 m³', feedback: 'Dividing the reported mass by density gives a volume one thousand times too large.'},
        {text: '75 m³', feedback: 'That entry would give 585000 kg, another factor of one thousand higher.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'At which instant should you check the full pin length against the wall spacing?',
      options: [
        {text: 'After the leading end has entered by 3 mm', feedback: 'That position already assumes a way to get the tip into the bore.'},
        {text: 'Just before the leading end crosses the entrance', feedback: 'The entire aligned pin must fit in the exterior space at that instant.'},
        {text: 'When the pin reaches its final seat', feedback: 'The seated model can hide a collision earlier in assembly.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Moving the wall outward by exactly 3 mm would establish which result?',
      options: [
        {text: 'A limiting fit with no extra axial room', feedback: 'The available span would equal the pin length, leaving no allowance for a longer pin or closer wall.'},
        {text: 'A guaranteed 3 mm installation gap', feedback: 'The extra 3 mm is consumed by the existing shortage.'},
        {text: 'A guaranteed tool path', feedback: 'The calculation considers only the pin. Tool geometry was expressly excluded.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Both slot limits move by the same amount. With the tab unchanged, what should happen to the range of possible clearances?',
      options: [
        {text: 'It shifts while its width stays fixed', feedback: 'Subtracting the same amount from every slot size translates every clearance by that amount.'},
        {text: 'It gets narrower around the old minimum', feedback: 'The tolerance widths of both features stay fixed.'},
        {text: 'Its lower end stays fixed and its upper end falls', feedback: 'The smallest slot moves just as far as the largest one.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Keep the revised nominal slot. Could tightening only the symmetric slot tolerance restore the original minimum clearance?',
      options: [
        {text: 'Yes, a slot tolerance of ±0.04 mm would do it', feedback: 'The smallest slot would be 18.06 mm, leaving 0.02 mm at the largest tab.'},
        {text: 'Only if the slot has zero size variation', feedback: 'The slot must never fall below 18.10 mm. That is already the revised nominal for a symmetric tolerance.'},
        {text: 'No, even an exact nominal slot would be too small', feedback: 'At exactly 18.10 mm the largest tab still leaves the original 0.06 mm.'},
      ],
      correct: 1,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'Under the stated bias model, which quantity is immune to the common gauge offset?',
      options: [
        {text: 'The ratio of part reading to block reading', feedback: 'A constant added to both numbers generally changes their ratio.'},
        {text: 'The mean of the two readings', feedback: 'The mean retains the full additive bias.'},
        {text: 'The part reading minus the block reading', feedback: 'The same offset appears with opposite signs in the difference.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'The gauge instead reads the block as 19.998 mm on a later day. Assume the new bias holds for that day. How should you correct that day’s part readings?',
      options: [
        {text: 'Subtract 0.002 mm', feedback: 'That would push an already low reading farther down.'},
        {text: 'Add 0.002 mm', feedback: 'The new block reading is low by 0.002 mm, so the correction changes sign.'},
        {text: 'Keep subtracting 0.004 mm', feedback: 'That correction belonged to the earlier bias and fails the new block check.'},
      ],
      correct: 1,
    },
  },
  {
    week: '14', example: 1, after: 1,
    start: {
      prompt: 'With pin and bore axes parallel, which dimensions must use the same radial convention before you compare them?',
      options: [
        {text: 'Pin radius and position zone radius alone', feedback: 'Those two lengths omit the bore size. Without it you cannot estimate the space between the surfaces.'},
        {text: 'Centered clearance and maximum axis offset', feedback: 'The offset consumes clearance on one side. Both terms must be one-sided distances.'},
        {text: 'Maximum axis offset and minimum bore radius alone', feedback: 'That comparison locates the bore wall relative to the nominal axis. It leaves out the pin radius.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Keep the same diameters. If the hole shifts toward the right wall of its allowed zone, where is the smallest clearance around the fixed pin?',
      options: [
        {text: 'On the left of the pin', feedback: 'The left bore wall moves right toward the pin as the bore center shifts right.'},
        {text: 'On the right of the pin', feedback: 'The right bore wall moves away, widening that gap.'},
        {text: 'At the top and bottom equally', feedback: 'Those distances change less than the gap along the line joining the centers.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
