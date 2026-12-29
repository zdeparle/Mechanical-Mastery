import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 1, after: 2,
    start: {
      prompt: 'Suppose the largest possible pilot and smallest allowed finish could occur together. Where would you look for the thinnest layer left to remove?',
      options: [
        {text: 'On the ray from the finish center through the displaced pilot center.', feedback: 'The pilot boundary reaches farthest toward the finished wall in that direction. The offset consumes radial stock there.'},
        {text: 'On the opposite side of the finish center from the pilot center.', feedback: 'A displacement away from that wall adds to the stock there. That side matters for the maximum amount to remove.'},
        {text: 'On the line through the finish center perpendicular to the offset.', feedback: 'The displacement is tangential to that line. The pilot’s greatest reach from the finish center occurs along the offset.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Keeping both diameter specifications fixed, how much center offset could the process permit at most while still guaranteeing the minimum cleanup?',
      options: [
        {text: '0.60 mm.', feedback: 'This spends all the concentric allowance on center displacement. The radius at the nearest wall would have no stock left.'},
        {text: '0.15 mm.', feedback: 'This halves the required cleanup before applying it. The quoted 0.30 mm and the center offset are already radial distances.'},
        {text: '0.30 mm.', feedback: 'From 0.60 mm of available stock, reserve 0.30 mm for cleanup. The remainder is the maximum displacement of the center.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 1, after: 2,
    start: {
      prompt: 'Under the same thermal conditions, why could a smaller region remain liquid after a larger one freezes?',
      options: [
        {text: 'Less metal always releases more heat during freezing.', feedback: 'For the same material the heat to remove generally scales with metal volume. The smaller region has less total heat to remove.'},
        {text: 'A smaller volume guarantees a lower cooling rate per unit area.', feedback: 'Local heat transfer depends on boundary conditions. Volume alone does not set heat flux through a square centimeter.'},
        {text: 'A smaller region can have less cooling area per unit volume.', feedback: 'Compare the amount of metal served by each unit of cooling area. A compact shape can hold its heat longer despite a smaller volume.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the only liquid path to the boss passes through a plate section that freezes after 2 min, what can a reservoir still liquid at 8 min guarantee?',
      options: [
        {text: 'A complete supply to the boss because the reservoir outlasts it.', feedback: 'A reservoir can hold available liquid while a frozen connection prevents it from reaching the region that needs it.'},
        {text: 'Only that the reservoir itself outlasts the boss under these conditions.', feedback: 'Feeding also requires a path that stays open long enough. A 2 min freeze across that path interrupts later delivery.'},
        {text: 'That the boss will finish freezing when the plate does.', feedback: 'Loss of the feeding path affects the supply of liquid. It does not by itself set the boss’s freezing time.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 1, after: 2,
    start: {
      prompt: 'Assume uniform plastic compression at constant volume, neglect friction, and use compressive true strain as a positive magnitude. Why does the press demand rise toward the end?',
      options: [
        {text: 'The original area carries the load while the flow stress falls.', feedback: 'Constant volume means the area increases as height falls. The positive strain exponent also gives rising flow stress.'},
        {text: 'The load-bearing area grows while the material hardens.', feedback: 'Less height leaves more area for the same volume. The fitted law also predicts increasing resistance as strain accumulates.'},
        {text: 'Only the changing area matters because the coefficient is constant.', feedback: 'The 300 MPa coefficient is fixed, but the strain factor multiplying it changes throughout the stroke.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Why would multiplying the 225 kN end load by the whole 10 mm travel overestimate ideal work?',
      options: [
        {text: 'It replaces the rising force curve by its largest value everywhere.', feedback: 'Work is the area under the force–travel curve. An end-load rectangle includes extra area over the lower-force part of the stroke.'},
        {text: 'The product uses incompatible units that make it a thousand times too large.', feedback: 'One kilonewton times one millimeter is one joule. That conversion is valid, though the constant-force approximation is poor.'},
        {text: 'A force times a distance is valid only in elastic loading.', feedback: 'The integral of force along displacement applies in plastic forming too. The varying force must be accounted for.'},
      ],
      correct: 0,
    },
  },
  {
    week: '04', example: 2, after: 1,
    start: {
      prompt: 'Assume the stated radius and bend angle describe the released part. What lets you isolate the developed length assigned to the bend itself?',
      options: [
        {text: 'Subtract two outside dimensions from the blank length.', feedback: 'Dimensions extended to an imaginary sharp corner include extra lengths beyond the bend tangencies.'},
        {text: 'Use the outside arc length in place of the developed length.', feedback: 'The outer material stretches during forming. The developed bend length belongs to the effective neutral layer.'},
        {text: 'Subtract the straight tangent lengths from the original blank length.', feedback: 'The tangent points delimit the curved material. The remaining portion of the flat length is assigned to that curve.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A second measurement leaves the straight lengths and angle unchanged but places the inside radius 0.20 mm higher. With thickness fixed, how does the inferred K change?',
      options: [
        {text: 'It rises by 0.10.', feedback: 'The neutral radius stays fixed by the developed arc. Increasing the inside radius puts that surface closer to the neutral layer.'},
        {text: 'It falls by 0.10.', feedback: 'The neutral-layer offset falls by 0.20 mm. Dividing the change by the 2.00 mm thickness gives a change of −0.10.'},
        {text: 'It stays fixed because the developed length stays fixed.', feedback: 'The length fixes the neutral radius. K locates that radius relative to the measured inside surface.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 1, after: 1,
    start: {
      prompt: 'Assume steady orthogonal cutting with constant density and no lateral spreading. Which comparison will tell you whether the chip is moving faster or slower than the uncut material approaches?',
      options: [
        {text: 'Compare the cross-sectional areas of the two streams perpendicular to their own velocities.', feedback: 'The same volume per second crosses each section. With unchanged width, the thicker chip has to move more slowly.'},
        {text: 'Compare the two measured force components.', feedback: 'Their ratio helps resolve the cutting load. It does not by itself enforce conservation of material through the chip.'},
        {text: 'Compare only the rake angle with 45°.', feedback: 'Rake contributes to chip geometry, but it cannot determine the chip speed without more information about the deformation.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Why would dividing the resolved shear force by 2 × 0.20 mm² overstate the mean shear stress?',
      options: [
        {text: 'The 0.40 mm² value includes the entire chip after deformation.', feedback: 'It is the original uncut section. The actual chip thickness is larger, and its own cross section is also distinct from the shear plane.'},
        {text: 'The shear angle makes the force itself larger when divided by area.', feedback: 'The force has already been resolved along the plane. The remaining geometry determines which area carries it.'},
        {text: 'The inclined shear plane is larger than its uncut-area projection.', feedback: 'Its length through the layer is the uncut thickness divided by sin φ. Using the smaller projected area inflates the stress estimate.'},
      ],
      correct: 2,
    },
  },
  {
    week: '06', example: 1, after: 2,
    start: {
      prompt: 'The project tracks both elapsed cutting travel and material use. Where should the 6 mm of extra travel enter if that distance lies outside the stock?',
      options: [
        {text: 'Include it in the volume and the elapsed feed time.', feedback: 'No annulus exists beyond the workpiece. Motion through empty space takes time without generating chips.'},
        {text: 'Include it in elapsed feed time only.', feedback: 'At the stated constant feed, every millimeter of travel costs time. The material volume comes from the actual 90 mm work length.'},
        {text: 'Omit it from both calculations.', feedback: 'Ignoring approach travel is valid for the material volume. It would shorten the predicted feed time.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A planner estimates removed volume using circumference at 60 mm times radial depth times work length. How does that compare with the exact annulus?',
      options: [
        {text: 'It is exact because spindle speed was set at 60 mm.', feedback: 'The speed setting affects elapsed time. The true swept circumference shrinks from the outer surface toward the finish diameter.'},
        {text: 'It understates removal because the chip travels farther during each turn.', feedback: 'The chip path does not alter the solid volume lost. The outer circumference is the largest one in the annulus.'},
        {text: 'It overstates removal because the correct mean circumference uses 58 mm.', feedback: 'Difference of squared radii factors into radial depth times the sum of radii. The effective circumference lies halfway between the two surface values.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'If 19.980 mm is the measured diameter of the first completed piece, which expression gives the diameter of piece j in micrometers?',
      options: [
        {text: '19,980 + 3(j − 1).', feedback: 'The first part has experienced zero increments since the stated baseline. Each additional part introduces one more increment.'},
        {text: '19,980 + 3j.', feedback: 'This starts counting drift one piece early. Substituting j = 1 would already move away from the measured first piece.'},
        {text: '19,980 + 3(j + 1).', feedback: 'The baseline is a finished part, with no extra drift assigned to initial setup. This rule puts the first reading two increments too high.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A process change reduces the drift to exactly 2.5 μm per additional part. With the same first piece, does the ninth fit the diameter requirement?',
      options: [
        {text: 'Yes, it falls exactly on the inclusive upper limit.', feedback: 'Eight increments of 2.5 μm use all 20 μm of headroom. The original limit allows equality.'},
        {text: 'No, it exceeds the limit by 2.5 μm.', feedback: 'This would charge nine increments. The starting piece is already included in the count of nine.'},
        {text: 'No, a part exactly on the limit must be rejected.', feedback: 'The question gives an inclusive upper limit and assumes no measurement uncertainty. No extra margin is specified.'},
      ],
      correct: 0,
    },
  },
  {
    week: '08', example: 2, after: 1,
    start: {
      prompt: 'Under the stated thermal similarity, why should a modest thickness increase have a pronounced effect on the cooling time?',
      options: [
        {text: 'A thicker region requires proportionally more handling time.', feedback: 'Handling and filling already have their own duration. The thermal comparison concerns the time to reach a release temperature.'},
        {text: 'The time grows in direct proportion to the volume of the whole component.', feedback: 'A local hot region can delay release even in a nearly unchanged total volume. The diffusion distance controls this comparison.'},
        {text: 'Cooling by diffusion needs time proportional to the square of the distance to a cooled surface.', feedback: 'A similar temperature profile at a larger length requires the same thermal diffusivity times time divided by length squared.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose the junction is hollowed so its estimated cooling time falls to 6 s. The original wall remains, both cool at once and the other work is unchanged. What cycle now follows?',
      options: [
        {text: '13 s.', feedback: 'The wall still requires 8 s. Releasing when the modified junction alone is ready would be too early for that wall.'},
        {text: '15 s.', feedback: 'The wall becomes the slower of the two regions. Its 8 s interval plus the separate 7 s of other work sets the model cycle.'},
        {text: '21 s.', feedback: 'This adds both local cooling times despite their overlap. Only the later completion controls the shared cooling interval.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 2, after: 1,
    start: {
      prompt: 'In a comparison of the two build times, which contribution cancels even though it matters for the absolute times?',
      options: [
        {text: 'The time spent exposing the 90 cm³ of part material.', feedback: 'The part volume and exposure rate match. Extra support volume and the number of layers are the quantities that differ.'},
        {text: 'The total time spent on layer overhead.', feedback: 'Each layer costs the same amount, but the two heights require different numbers of layers.'},
        {text: 'The total time spent exposing support material.', feedback: 'The two orientations have different support volumes. At the same exposure rate those volumes lead to different times.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'What overhead per layer would make the two build times tie at the stated exposure rate?',
      options: [
        {text: '0.5 s.', feedback: 'Saving 600 such intervals recovers only 300 s. Scanning the extra support requires more than that.'},
        {text: '3.0 s.', feedback: 'At this overhead the shorter build saves 1,800 s of layer work. That more than offsets the extra support time.'},
        {text: '1.5 s.', feedback: 'The extra 18 cm³ costs 900 s to expose. Spread over 600 avoided layers, that is 1.5 s per layer.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'The two tensile load lines are parallel but separated. Which pair of quantities captures the difference between changing overlap and changing alignment?',
      options: [
        {text: 'Force divided by bonded area and force divided by offset.', feedback: 'Force divided by length has the wrong units for a moment. The moment should vanish as the load lines come together.'},
        {text: 'Force divided by bonded area and force times line separation.', feedback: 'The first quantity tracks average shear. The second measures the couple created by the offset force path.'},
        {text: 'Bonded area times force and overlap length times force.', feedback: 'The relevant moment arm is the perpendicular distance between load lines. The overlap length runs along the joint.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Another design doubles the overlap and doubles the line separation at the same applied force. What would the two estimates say?',
      options: [
        {text: 'Average shear falls to 2 MPa while the couple rises to 24 N·m.', feedback: 'The area doubles and halves the average stress. The perpendicular distance doubles as well, amplifying the bending demand.'},
        {text: 'Both quantities stay fixed because overlap and offset grow together.', feedback: 'The two geometry changes enter separate relations. They cannot cancel one another in either estimate.'},
        {text: 'Both quantities halve because twice the area carries the force.', feedback: 'Area spreads nominal shear, but the eccentric force pair creates a larger moment at greater separation.'},
      ],
      correct: 0,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'If an identical contaminant were also under the other locator, how would the ideal small-motion error change?',
      options: [
        {text: 'The angular error would double.', feedback: 'The two equal rises cancel in the displacement difference. Rotation depends on that difference across the baseline.'},
        {text: 'The whole location error would vanish.', feedback: 'The tilt vanishes, but both reference contacts have moved by the contaminant thickness in the same direction.'},
        {text: 'The tilt would disappear, leaving a common translation.', feedback: 'Equal offsets preserve the line direction. The reference line and its attached feature shift together.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Return to a single raised locator. A second feature lies 60 mm on the opposite side of the unchanged pivot along the same extended line. How will it move relative to the raised locator?',
      options: [
        {text: 'It shifts 6 μm in the same direction.', feedback: 'Its distance is half the locator spacing, but lying on the opposite side of the pivot reverses the signed displacement.'},
        {text: 'It shifts 6 μm in the opposite direction.', feedback: 'Signed displacement in this small rotation is proportional to signed distance from the pivot. The distance ratio is −60/120.'},
        {text: 'It shifts 12 μm in the opposite direction.', feedback: 'Equal and opposite shifts would need equal distances from the pivot. The second feature is only half as far away.'},
      ],
      correct: 1,
    },
  },
  {
    week: '12', example: 1, after: 1,
    start: {
      prompt: 'Suppose all four readings increase by the same 2 μm. Which statistic would remain exactly unchanged?',
      options: [
        {text: 'The subgroup range.', feedback: 'The maximum and minimum increase by equal amounts. Their difference therefore stays fixed.'},
        {text: 'The subgroup mean.', feedback: 'Adding a constant to every reading adds that same constant to their average.'},
        {text: 'The largest individual deviation from the historical mean.', feedback: 'The reference mean is fixed. Since all four original readings lie above it, an upward change increases the largest departure.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Does the observed range being inside its control limits establish that the subgroup mean is consistent with the historical center?',
      options: [
        {text: 'Yes, because the mean and range use the same four readings.', feedback: 'A common shift changes the mean while leaving the range unchanged. The range cannot detect such a shift by itself.'},
        {text: 'Yes, because all four values also meet the drawing limits.', feedback: 'Product limits address individual pieces. The center of the process can move before those pieces leave their permitted range.'},
        {text: 'No, the mean needs its own comparison with the historical center and limits.', feedback: 'The range tests short-term spread. A displaced group can have a perfectly ordinary range, so examine the location statistic too.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'If a unit fails its retest and becomes scrap, how should it be counted in the capacity model?',
      options: [
        {text: 'One visit, because the first test already identified it.', feedback: 'The retest consumes another slot even if the final disposition stays the same. Capacity is stated in visits.'},
        {text: 'Two visits and no accepted unit.', feedback: 'The original and follow-up tests each use bench time. A failed retest supplies no good output.'},
        {text: 'One visit and one accepted unit because the retest was completed.', feedback: 'A completed visit can still fail. Both the bench workload and the acceptance decision must be counted separately.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the same saturated bench stops all retesting, discards that group and fills every freed slot with a new unit. Holding the original pass rates fixed, what happens to ideal good output?',
      options: [
        {text: 'It falls, because recovering any good units must help output.', feedback: 'A retest occupies a slot that could instead test a fresh unit. Compare the expected good output per occupied slot.'},
        {text: 'It stays fixed at 120 visits per hour.', feedback: 'Visit capacity stays fixed, but the probability of obtaining a good unit differs between a retest and a fresh visit.'},
        {text: 'It rises slightly, from about 101.5 to 102 good units per hour.', feedback: 'A new visit has an 85% direct pass rate compared with 80% on a retest. This comparison covers throughput only, leaving material cost and waste for another decision.'},
      ],
      correct: 2,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'To assess whether this clean pilot is surprising at a defect probability of 1%, which event probability should you examine?',
      options: [
        {text: 'The probability that a single part passes at that rate.', feedback: 'A clean pilot requires all 60 independent parts to pass. A single-unit probability ignores the sample size.'},
        {text: 'The probability that exactly one part fails in 60.', feedback: 'The observed count is already zero. For evidence of a lower failure probability, no outcome is more extreme in that direction.'},
        {text: 'The probability that all 60 parts pass at that rate.', feedback: 'At the proposed boundary each part passes with probability 0.99. Independence lets you check the entire observed event against that boundary.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Another proposed fixed pilot would inspect 200 independent parts. If all pass, is that enough for the same one-sided 95% upper limit to reach 1% or less?',
      options: [
        {text: 'No, a clean run would still have probability about 0.134 at a 1% defect rate.', feedback: 'That outcome is more common than the 0.05 cutoff. The upper confidence bound would still exceed the target.'},
        {text: 'Yes, because the expected number of failures at 1% would be two.', feedback: 'A mean of two allows a substantial chance of zero. The exact zero-count probability determines this rule.'},
        {text: 'Yes, because the observed failure fraction would remain zero.', feedback: 'The observed fraction is the same for any clean sample. Its uncertainty decreases with the number of independent parts.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
