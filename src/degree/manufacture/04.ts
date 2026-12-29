import figures from '../figures/manufacture/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Sheet cutting, bending and springback',
  question:'A bracket’s legs are right, but the bend misses its angle. Should you change the blank?',
  goals:['Estimate the load for simultaneous cuts in sheet.','Develop a flat pattern from tangent lengths and a calibrated neutral axis.','Use released angles to estimate springback and distinguish it from length error.'],
  needs:['Arc length in radians','Perimeter and area','Linear interpolation between measurements'],
  workshop:'02-01',
  sections:[
    {title:'Decide which side of the cut to keep',steps:[
        {text:'Piercing produces a hole and discards a slug. Blanking preserves the cutout. The distinction matters because the tool has clearance. In the usual first sizing model the punch controls the pierced hole and the die controls the outline of the blank.'},
        {text:'With radial clearance c on each side, a round piercing die has diameter two clearances greater than its punch. Measure the actual edge to find rollover, burnish, fracture and burr. A sheared edge is rarely a single ideal cylinder.'},
        {text:'For simultaneous engagement of flat cutting edges, multiply the total cut perimeter by thickness to get the sheared area. Use the effective shear strength for this material and condition. A staggered tool changes the peak load.',math:String.raw`F_{\rm cut}\approx \tau_s\,t\sum_i P_i`},
      ]},
    {title:'Unroll the layer that keeps its length',steps:[
        {text:'In a bend the outside stretches and the inside compresses. Approximate the layer with zero longitudinal strain as an arc at a fraction K of the thickness above the inner radius. Infer K from coupons of the same material and tooling.'},
        {text:'Define bend angle θ as the change in direction from flat. A 120 degree inside opening means a 60 degree bend. Multiply its radian measure by the neutral radius to find the developed arc.',math:String.raw`BA=\theta(R_i+Kt),\qquad L_{\rm flat}=\ell_1+\ell_2+BA`},
        {text:'Here the straight lengths end at the tangent points. Outside dimensions measured to a virtual sharp corner extend beyond those points. For a simple bend, draw radii perpendicular to the two outside tangent lines. The line from the bend center to the virtual corner bisects the angle between these two radii. The resulting right triangle gives an outside setback SB opposite θ/2 with adjacent side Rᵢ + t. Subtract SB from each outside leg before adding the arc.',math:String.raw`SB=(R_i+t)\tan(\theta/2)`},
      ]},
    {title:'Learn the unloaded shape from a trial',steps:[
        {text:'A bending moment leaves a gradient of stress across the sheet. Unloading recovers part of the curvature and usually opens the included angle. Define springback here as the reduction in bend angle between the loaded and released states.'},
        {text:'Record both angles on the same convention. Near a target, interpolate the released angle against the loaded command. A measured slope different from one means a single fixed compensation may fail across the range.'},
        {text:'When the angle is right and tangent lengths still miss, examine blank length, bend location and the calibrated allowance. Changing command angle to fix a linear measurement also changes the mating face orientation.'},
      ]},
    {title:'Peaks in two operations can overlap',steps:[
      {text:'One cutting operation in a simulated die develops a triangular force history. It rises from zero at 0 mm of travel to 40 kN at 2 mm and returns to zero at 4 mm. A second rises from zero at 1 mm to 30 kN at 3 mm and returns to zero at 5 mm. Both are piecewise linear. Add their forces at the same travel.'},
      {text:'Between consecutive corners the total is a straight line. Its maximum occurs at a corner or across a flat interval. Evaluate the two histories on the union of their travel stations.',
        math:'\\begin{array}{c|rrrrrr} x\\ (\\mathrm{mm})&0&1&2&3&4&5\\\\ \\hline F_1\\ (\\mathrm{kN})&0&20&40&20&0&0\\\\ F_2\\ (\\mathrm{kN})&0&0&15&30&15&0\\end{array}'},
      {text:'The combined peak is 55 kN at 2 mm. Adding isolated peaks gives 70 kN, which never occurs. Taking the larger isolated peak gives 40 kN and misses the overlap. The area under the combined history still equals the sum of the two individual areas.'}
    ]},
  ],
  worked:[
    {title:'Two holes and an outline',prompt:'A compound die simultaneously cuts a 60 by 30 mm rectangular blank and two 10 mm round holes in 1.5 mm sheet. Effective shear strength is 250 MPa. Neglect corner radii and stripping forces. Estimate peak cutting load.',
      steps:[
        {text:'The retained blank has an outer perimeter of 180 mm. Each pierced hole adds a circumference of 10π mm.'},
        {text:'Total sheared area is 1.5 times 242.83 mm, or about 364.25 mm². Multiplying by 250 N per square millimeter gives about 91.06 kN.'},
        {text:'A separate piercing stage would give a different simultaneous perimeter. The work of separating the material still remains in the process.'},
      ],check:'Ignoring the holes gives 67.5 kN. Their combined share of about 23.56 kN closes the estimate.'},
    {title:'Recover the bend factor from a sample',prompt:'An 80.00 mm blank forms a 90 degree bend at an inside radius of 3.00 mm in 2.00 mm sheet. After release, tangent lengths total 74.00 mm. What effective K matches the sample?',
      steps:[
        {text:'The developed arc accounts for 6.00 mm. A quarter circle of that length has neutral radius 12 divided by π, about 3.820 mm.'},
        {text:'The neutral layer sits about 0.820 mm above the inside radius. Divide this distance by 2.00 mm to obtain K of about 0.410.'},
        {text:'Use more samples to assess variability. A radius or tangent-location error will appear as a change of K in this inverse calculation.'},
      ],check:'The inferred layer lies within the sheet and the recovered arc plus straight legs returns 80.00 mm.'},
    {
      title:"Will the louver tip stay over its stop?",
      prompt:"A formed louver has a straight flap 36.00 ± 0.15 mm long from tangency to tip. After springback it stands 90° ± 0.90° from the base. Tangency may shift horizontally by ±0.10 mm. The tip must land within ±0.50 mm of its nominal vertical line. Ignoring twist, what angular tolerance can the design afford if all extremes can coincide?",
      steps:[
        {text:"The nominal flap stands upright. A departure δ from vertical creates a horizontal projection. Its magnitude is largest for the longest flap.",math:"x=u+L\\sin\\delta,\\qquad |u|\\le0.10\\ \\mathrm{mm}"},
        {text:"Take the tangency shift and the tip motion in the same direction. The current angular variation can carry the tip beyond the stop.",math:"|x|_{\\max}=0.10+36.15\\sin(0.90^\\circ)\\approx0.668\\ \\mathrm{mm}"},
        {text:"Reserve the tangency allowance first. Only 0.40 mm remains for rotation. At hundredth-degree resolution, specify at most ±0.63° for this model.",math:"|\\delta|\\le\\arcsin(0.40/36.15)\\approx0.634^\\circ"},
      ],
      check:"Use the small-angle estimate in radians. A change of 0.011 rad moves the tip about 0.398 mm, consistent with the remaining allowance.",
    },
  ],
  practice:[
    {kind:'number',label:'Die diameter',unit:'mm',value:12.18,abs:0.002,slips:[
        {value:12.09,feedback:'This adds the clearance at one side only.'},
      ],prompt:'A piercing punch is 12.00 mm in diameter. A drawing for this exercise specifies 0.09 mm radial tool clearance per side. Find the nominal die opening diameter.',hint:'Mark clearance at both ends of a line crossing the punch center.',
      solution:[
        {text:'The die radius equals the 6.00 mm punch radius plus 0.09 mm.'},
        {text:'Doubling the radius gives a die diameter of 12.18 mm.'},
      ],check:'Half the difference in diameters returns the prescribed 0.09 mm.'},
    {kind:'number',label:'Developed length',unit:'mm',value:63.72271,abs:0.01,slips:[
        {value:66.44543,feedback:'This uses the opening angle itself as the turn of the arc.'},
      ],prompt:'Two straight legs to the tangent points total 61.00 mm. Sheet thickness is 1.50 mm, K is 0.40 and the inner radius is 2.00 mm. The released inside opening is 120 degrees. Find the flat length.',hint:'Measure the direction change from flat before converting to radians.',
      solution:[
        {text:'The turn is 60 degrees, or π over three. The neutral radius is 2.00 plus 0.60, giving 2.60 mm.'},
        {text:'Its arc measures about 2.723 mm. Add the straight 61.00 mm to obtain 63.723 mm.'},
      ],check:'A 60 degree arc should be a sixth of the neutral circumference.'},
    {kind:'choice',correct:1,options:[
        {text:'A higher springback correction for both batches.',feedback:'The released angles already match, so more angle correction changes an accepted feature.'},
        {text:'The bend line position relative to the blank edge.',feedback:'Moving the line transfers straight length between the legs at fixed arc length.'},
        {text:'An increase in blank length on both batches.',feedback:'An extra length cannot alone account for equal and opposite leg errors at constant total.'},
      ],prompt:'Two batches have identical released bend angles and inside radii. One batch has a longer first leg and a shorter second leg by the same amount. The blanks have equal measured lengths. What should you inspect first?',hint:'Ask what can transfer length from one leg to the other without changing the total.',
      solution:[
        {text:'The common angle and radius leave the arc allowance approximately fixed for matching sheet and tooling.'},
        {text:'A location offset increases one straight segment at the expense of the other. Check the reference edge and gauge position on the two batches.'},
      ],check:'The sum of tangent lengths should remain unchanged under a pure bend-line shift.'},
    {kind:'number',label:'Loaded bend angle',unit:'°',value:94,abs:0.02,slips:[
        {value:93,feedback:'This assumes a constant three-degree loss, inconsistent with the second trial.'},
      ],prompt:'A loaded bend of 92 degrees releases to 89 degrees. A loaded bend of 96 releases to 91. Using local linear interpolation, which loaded bend gives 90 degrees after release?',hint:'Locate the target between the two released angles.',
      solution:[
        {text:'The target is midway from 89 to 91 degrees.'},
        {text:'Take the midpoint of the loaded commands to get 94 degrees.'},
      ],check:'A four-degree increase in command produces only two extra degrees in the released measurements.'},
  ],
  assignment:{title:'Reconstruct a bracket from outside dimensions',brief:'A right-angle bracket has outside leg dimensions of 35 and 45 mm to the virtual corner. Its inner radius is 2 mm in 2 mm sheet. Take K equal to 0.38. For loaded bends of 92, 94 and 96 degrees the respective released bend readings are 88.6, 90.2 and 91.5 degrees. At the selected setting a later batch has released outside legs 35.4 and 44.6 mm with the correct angle and radius.',
    deliverables:['Develop the initial blank and identify both setbacks.','Estimate the command for a released 90 degree bend using the closest bracketing samples.','Diagnose the new batch and design a measurement separating a changed K from a location error.'],
    review:[
        {text:'Each outside setback is 4 mm, leaving 72 mm of straight stock. The neutral radius is 2.76 mm and the arc is 4.335 mm. The estimated blank is 76.335 mm.'},
        {text:'Between 92 and 94 degrees the required fraction of the interval is 1.4 divided by 1.6. The resulting command is 93.75 degrees. Verify after release on replicate samples.'},
        {text:'The leg sum stays at 80 mm. The 35 mm leg is 0.4 mm too long and the 45 mm leg is 0.4 mm too short. Check whether the bend line moved 0.4 mm toward the edge of the nominal 45 mm leg.'},
        {text:'Measure the initial blank and the two tangent lengths independently. Subtract the measured tangent sum from the measured blank length to recover BA. A change of K alters this allowance at fixed radius, thickness and angle. A pure bend-line shift changes the leg difference by twice the shift and leaves BA fixed.'},
      ]},
  readings:[
    {title:'MIT 2.008, forging, extrusion and sheet metal',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec20_pdf/',lookFor:'Locate the separate mechanisms for shearing sheet and bending it into shape.'},
    {title:'Montana State, Manufacturing Processes Lab Manual',url:'https://www.montana.edu/jdavis/etme216-217/documents/Mfg%20Processes%20Lab%20ManualVersion_9.pdf',lookFor:'Find the bend allowance expression in Attachment 17 and translate its angle convention.'},
  ],
} satisfies Week
