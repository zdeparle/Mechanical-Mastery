import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Engineering graphics and design · Midterm A', minutes:100,
  description:'Use a pencil sketch to reconcile the views and mark functional interfaces. State the assumptions behind your section lines and dimension chains. Use the numerical limits supplied here. The idealized geometry supports a design review.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A probe on a removable arm must check a spindle shoulder. At a specified operating extension, its axial movement under the 8 N probe spring load must be at most 0.030 mm relative to the spindle seat. Which test in a revised brief would directly verify this static compliance requirement?',
      correct:1,
      options:[
        {text:'Measure midspan arm deflection without the base under 8 N and compare with 0.030 mm.',feedback:'The installed attachment and probe point are both absent. A compliant joint could dominate the actual measurement.'},
        {text:'With the base locked, compare settled axial tip positions relative to the seat at zero and 8 N.',feedback:'This measures settled axial movement in the installed assembly. Compare that change with the stated 0.030 mm limit.'},
        {text:'Measure spindle runout at operating speed and compare the range with 0.030 mm.',feedback:'This combines spindle motion, dynamics and the measurement chain. It cannot isolate the static movement requested in this brief.'},
        {text:'Verify steel composition and the specified 0.030 mm mounting-face flatness.',feedback:'Shape and material can influence the result but do not determine displacement under the installed load.'},
      ],
      hint:'Trace the spring reaction from the tip through the arm and attachment to the machine. Identify the reference from which tip motion matters.',
      solution:[
        {text:'The tip and spindle seat form the functional measurement pair. Relative motion anywhere along the intervening structural loop contributes to the reading.'},
        {text:'A reproducible test uses that loop at the stated extension and load direction. The limit corresponds to a minimum secant stiffness for this test.',math:String.raw`k_{\rm sec}\ge 8/0.030\approx267\ \mathrm{N/mm}`},
      ],
      check:'A passing static result would still leave vibration and repeatability after removing the arm to be verified by separate tests.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Sketch a straight slot axis using front and top orthographic views. Its endpoint difference is +12 mm along x in both aligned views. Its projected length is 13 mm on the front xz view and 20 mm on the top xy view. Find the true three-dimensional distance between the slot endpoints.',
      label:'True endpoint distance', unit:'mm', value:Math.sqrt(425), abs:0.022,
      slips:[
        {value:Math.sqrt(569),feedback:'Adding the squared projected lengths counts the shared x component twice.'},
        {value:20,feedback:'The top projection omits the nonzero z difference seen in front.'},
      ],
      hint:'Recover the missing y and z differences by separate right triangles. Include the common x difference once.',
      solution:[
        {text:'The front view retains x and z, while the top retains x and y. The signs of the other two differences do not affect length.',math:String.raw`|\Delta z|=\sqrt{13^2-12^2}=5,\qquad |\Delta y|=\sqrt{20^2-12^2}=16\ \mathrm{mm}`},
        {text:'The x difference appears in both projections. Adding the two squared projected lengths counts it twice. Remove one copy to recover exactly one of each coordinate difference.',math:String.raw`L^2=L_{\rm front}^2+L_{\rm top}^2-(\Delta x)^2`},
        {text:'Combine the three mutually perpendicular components.',math:String.raw`L=\sqrt{12^2+16^2+5^2}=\sqrt{425}\approx20.616\ \mathrm{mm}`},
      ],
      check:'A right-side projection would have length √281 mm. No projection can exceed the true edge length.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A cylindrical through bore is perpendicular to the top of a block. A vertical section plane passes parallel to the bore axis but 6.00 mm away from it. In a view normal to the section plane, the cut opening is 16.0 mm wide between its two parallel walls. Assume a perfectly circular bore and exact coordinates. Recover the bore diameter.',
      label:'Bore diameter', unit:'mm', value:20, abs:0.02,
      slips:[
        {value:16,feedback:'An offset axial section intersects a chord shorter than the full diameter.'},
        {value:10,feedback:'The right triangle from the bore center to one cut wall gives the radius. The drawing asks for diameter.'},
      ],
      hint:'Sketch the circular bore in plan. The cutting plane appears as a chord a known perpendicular distance from the center.',
      solution:[
        {text:'Look down the bore axis. The cutting plane traces a line across the circular opening. Its nearest point to the center bisects the chord, giving a right triangle with two known legs.',math:String.raw`d_\perp=6.00\ \mathrm{mm},\qquad c/2=8.00\ \mathrm{mm}`},
        {text:'Half of the chord is 8 mm. Radius joins its endpoint to the center.',math:String.raw`r^2=6^2+(16/2)^2=100\ \mathrm{mm^2}`},
        {text:'Convert radius to diameter.',math:String.raw`D=2r=20.0\ \mathrm{mm}`},
      ],
      check:'A center section would reveal the full 20 mm width. Shifting the plane 10 mm from the axis would reduce the chord to a tangent point.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A cassette fits between two stops separated by 120.00 ± 0.10 mm. It contains a block 116.40 ± 0.06 mm wide and two identical liners, each of nominal width t with independent ±0.04 mm variation. A total axial free space of at least 0.40 mm is required. Find the greatest permitted nominal width of each liner using worst-case limits. Neglect deformation.',
      label:'Maximum nominal liner width', unit:'mm', value:1.48, abs:0, context:'length limit',
      limitFeedback:{
        below:"The two liners can use more space. Reserve the total free space once, then distribute the remaining width equally and allow for both tolerances.",
        above:"The widest block and both thickest liners can occur between the closest stops. Include both liner variations before checking the free space."
      },
      slips:[
        {value:1.6,feedback:'This budgets only nominal dimensions. Include the shortest stop spacing and all material upper limits.'},
        {value:1.52,feedback:'This is the largest actual width each liner may reach under the equal allocation. Back off the positive thickness tolerance.'},
      ],
      hint:'Write the smallest possible opening minus the largest possible material stack. Each liner contributes its upper limit.',
      solution:[
        {text:'The smallest stop spacing is 119.90 mm. The largest block is 116.46 mm. The two liners may each be 0.04 mm over nominal.',math:String.raw`119.90-116.46-2(t+0.04)\ge0.40`},
        {text:'Solve for one nominal liner width.',math:String.raw`2t\le2.96\ \mathrm{mm}\quad\Rightarrow\quad t_{\max}=1.480\ \mathrm{mm}`},
      ],
      check:'With each liner at 1.52 mm, the stack measures 119.50 mm. It leaves exactly 0.40 mm in the shortest opening.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A rigid plate stays seated against six frictionless contacts. Three bottom pads with z normals are noncollinear. Two side contacts have y normals, identical x coordinates and different heights. An end stop has an x normal at y = 0. What does this arrangement allow to first order?',
      correct:2,
      options:[
        {text:'The two side contacts block yaw by acting at different heights.',feedback:'Height separation affects a tilt already restrained by the base. Yaw needs separation in x for y-normal contacts.'},
        {text:'The plate can translate vertically until it contacts the end stop.',feedback:'The seated bottom pads already constrain vertical translation and both horizontal-axis rotations.'},
        {text:'The plate can yaw in its plane and translate as needed to retain contact.',feedback:'The two side constraints coincide for planar motion. The end stop supplies one additional scalar condition, leaving one freedom.'},
        {text:'The side contacts and end stop overconstrain in-plane motion.',feedback:'Count independent equations after enforcing the base constraints. The nominal third planar condition duplicates one already present.'},
      ],
      hint:'After seating, describe the remaining small motion by translations u and v and yaw θ. Write the y displacement at each side contact.',
      solution:[
        {text:'At in-plane position (x, y) the small displacement is (u − θy, v + θx). Both side contacts have x = x₀, so they give the same remaining equation.',math:String.raw`v+\theta x_0=0,\qquad u-\theta(0)=0`},
        {text:'A nonzero yaw with v = −θx₀ and u = 0 satisfies all these normal constraints.',math:String.raw`(u,v,\theta)=(0,-x_0\theta,\theta)`},
      ],
      check:'Moving one side contact along x introduces a second distinct yaw equation. With seating maintained, that geometry can locate the remaining planar rotation.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'A circular aluminum bore has its smallest reference diameter 25.020 mm at 20 °C. A matching steel shaft has its largest reference diameter 25.000 mm there. In operation the bore reaches 40 °C and the shaft 100 °C. Use free linear expansion with the given coefficients and exact temperatures. Find the minimum signed operating diametral clearance in micrometers. Ignore form and alignment error.',
      math:String.raw`\alpha_b=23\times10^{-6}\ \mathrm{K^{-1}},\qquad\alpha_s=12\times10^{-6}\ \mathrm{K^{-1}}`,
      label:'Operating diametral clearance', unit:'μm', value:7.5092, abs:0, context:'length limit',
      limitFeedback:{
        below:"This understates the minimum gap in the stated free-expansion model. Start from the smallest bore and largest shaft, then give each its own temperature rise.",
        above:"A shaft at its upper size limit and bore at its lower one leave less clearance. Keep both expanded diameters unrounded until after the subtraction."
      },
      slips:[
        {value:3.7546,feedback:'This is the concentric radial gap. The question asks for the difference of diameters.'},
        {value:-4,feedback:'This assumes a cold bore. The operating temperature also expands the aluminum opening.'},
      ],
      hint:'Apply the separate temperature rises to the relevant extreme reference diameters. Subtract the two expanded sizes before changing units.',
      solution:[
        {text:'The bore warms by 20 K while the shaft warms by 80 K. Each grows in proportion to its own initial diameter.',math:String.raw`D_b=25.020(1+23\times10^{-6}\cdot20)=25.0315092\ \mathrm{mm}`},
        {text:'The larger shaft growth consumes part of the initial clearance.',math:String.raw`D_s=25.000(1+12\times10^{-6}\cdot80)=25.024\ \mathrm{mm},\quad C=7.5092\ \mathrm{\mu m}`},
      ],
      check:'The original 20 μm allowance gains about 11.5 μm from the bore and loses 24 μm to the shaft. Thermal gradients or restraint would require another model.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A profile trace records heights of 2, 22 and 26 μm at x = 0, 20 and 60 mm. In this fixture the reference line may be translated freely but its slope b may range from −0.20 to +0.30 μm/mm, including both endpoints. For each allowed line, subtract its height from every measured height. Find the smallest possible vertical range of the three residuals. Use the small-slope vertical model with exact inputs.',
      label:'Minimum vertical range', unit:'μm', value:14, abs:0, context:'length limit',
      limitFeedback:{
        below:"Subtracting a common height cannot change the separation of the first two residuals. Even the steepest permitted positive slope leaves that pair farther apart.",
        above:"Try the steepest permitted positive slope. Compare the third residual with the interval between the first two before deciding how wide a band is needed."
      },
      slips:[
        {value:12, feedback:'This uses the 0.40 μm/mm slope that levels the endpoints. The fixture cannot reach that slope.'},
        {value:24, feedback:'That is the raw range. A positive allowed tilt can reduce it.'},
        {value:7, feedback:'Centering the best residual band about zero gives this maximum magnitude. The full range spans both sides.'},
      ],
      hint:'Whatever the third point does, the total range must be at least the residual difference between the first and second points.',
      solution:[
        {text:'The reference height cancels on subtraction. The first pair gives a bound for every allowed setting.', math:'r_{20}-r_0=20-20b\\ge20-20(0.30)=14\\ \\mathrm{\\mu m}'},
        {text:'At b = 0.30 μm/mm, use a zero intercept. The third residual falls between the first two.', math:'(r_0,r_{20},r_{60})=(2,16,8)\\ \\mathrm{\\mu m}'},
      ],
      check:'At this tilt subtracting an additional 9 μm gives residuals of −7, +7 and −1 μm. The range is still 14 μm.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A drawing shows a horizontal overhung instrument tray. In a planar service-load model the rail pushes vertically upward at a narrow contact at x = 0. A retaining strap pulls vertically downward at x = −40 mm. A 36 N instrument weight acts at x = +100 mm and the tray’s own 12 N weight acts at x = +30 mm. Find the required strap force for static equilibrium. Ignore pretension and other contacts.',
      label:'Strap force on tray', unit:'N', value:99, abs:0.1,
      slips:[
        {value:90,feedback:'The instrument alone would require 90 N. Include the tray weight acting beyond the support contact.'},
        {value:147,feedback:'This is the required upward contact force. The strap provides the downward part of that load path.'},
      ],
      hint:'Take moments about the narrow rail contact. A downward force to the left turns the tray opposite to the weights on the right.',
      solution:[
        {text:'Take moments about the rail contact at x = 0. Both weights act to the right and turn the tray clockwise. A downward strap force on the left counters them. The rail force has zero arm.',math:String.raw`M_z=xF_y,\qquad M_{\rm strap}=(-40)(-T)\quad(\mathrm{N\,mm})`},
        {text:'Using millimeters for every arm gives a consistent moment equation.',math:String.raw`40T=36(100)+12(30)=3960\ \mathrm{N\,mm}`},
        {text:'Divide by the strap arm to find the downward force.',math:String.raw`T=3960/40=99\ \mathrm N`},
      ],
      check:'Vertical balance requires 147 N upward at the seat. This exceeds the carried weight because the seat and retaining strap also form a resisting couple.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'The front view of a rectangular block shows two parallel hidden vertical lines ending at a common horizontal hidden line above its base, equally spaced about a vertical centerline. The top view shows a visible circle centered at the same x position. The feature opens only at the top. Which interpretation best matches both views, assuming one plain machined feature and no omitted hidden edges?',
      correct:0,
      options:[
        {text:'A vertical blind bore ending on a flat internal floor.',feedback:'Its top opening is visible as a circle. The front view places the cylindrical walls behind material and shows them ending before the lower face.'},
        {text:'A vertical cylindrical boss rising from the top face.',feedback:'A raised boss would have a visible exterior profile above the top surface in the front view.'},
        {text:'A vertical through bore extending to the bottom face.',feedback:'A through bore’s projected walls would continue to the lower face. The stated lower termination is internal.'},
        {text:'A transverse bore running along the front viewing direction.',feedback:'That axis would present its circular opening in the front projection. The top view shows the true circle here.'},
      ],
      hint:'Identify which view looks along the cylinder axis. In the other view decide where the feature begins and ends relative to the exterior faces.',
      solution:[
        {text:'The circular boundary is visible from above and the sidewalls project vertically in front. These two observations are consistent with a vertical cylinder cut into the top.'},
        {text:'Its hidden wall lines terminate within the block. With an internal flat floor joining their ends, the section would reveal material remaining below the bore.'},
      ],
      check:'A section through the vertical centerline can confirm the floor shape and reveal the remaining wall. The front view alone would leave the transverse shape uncertain.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A through bore of diameter 8.00 mm receives a concentric countersink with a 90° included angle. The circular mouth in the top face is 18.0 mm across. The plate thickness is 9.00 mm. In a center section, how much straight 8.00 mm bore length remains below the countersink? Treat all corners as sharp.',
      label:'Straight bore length', unit:'mm', value:4, abs:0.005,
      slips:[
        {value:5,feedback:'This is the axial depth occupied by the tapered opening. Subtract it from the plate thickness.'},
        {value:-1,feedback:'This uses the full diameter change as a radial change. Follow one half of the section to recover the depth.'},
      ],
      hint:'Draw one half of the axial section. The cone wall makes half the included angle with the centerline.',
      solution:[
        {text:'The radial change equals half the difference of diameters. At a 45° half-angle the axial and radial changes match.',math:String.raw`h=\frac{(18-8)/2}{\tan45^\circ}=5.00\ \mathrm{mm}`},
        {text:'The cylindrical portion starts at the narrow end of the taper.',math:String.raw`L=9.00-5.00=4.00\ \mathrm{mm}`},
      ],
      check:'Rebuilding the mouth from an 8 mm bore and two slopes over a 5 mm depth gives 8 + 2 × 5 = 18 mm.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A drawing locates two hole centers from the left edge at 20.00 ± 0.15 mm and 70.00 ± 0.15 mm. The critical requirement is their separation of 50.00 ± 0.05 mm, while the first center may shift by 0.15 mm and the second edge coordinate is informational. Which revision directly controls pitch without a redundant independent third dimension in the same one-dimensional loop?',
      correct:3,
      options:[
        {text:'Keep both edge dimensions as they are and add a reference pitch of 50.00 mm.',feedback:'A reference value imposes no tighter pitch requirement. Independent edge tolerances allow a pitch error up to 0.30 mm.'},
        {text:'Keep both edge dimensions and make the pitch an additional independently toleranced dimension.',feedback:'That closes the same loop with three controlling dimensions. The requested scheme calls for an independent set.'},
        {text:'Control pitch at 50.00 ± 0.05 mm and omit the position relative to the edge.',feedback:'The pair could then move arbitrarily far along the part. The common position still matters.'},
        {text:'Control the first center at 20.00 ± 0.15 mm and pitch at 50.00 ± 0.05 mm from it.',feedback:'The first dimension locates the pair and the direct pitch controls the functional separation without a third independent constraint.'},
      ],
      hint:'Separate translation of the pair from change in spacing. Decide which two independent distances determine both center coordinates.',
      solution:[
        {text:'With independent edge dimensions the pitch inherits both errors in opposite senses.',math:String.raw`p=x_2-x_1,\qquad p_{\min}=69.85-20.15=49.70\ \mathrm{mm}`},
        {text:'Using x₁ and pitch as the two controlling dimensions permits translation within the first tolerance and limits relative spacing directly. The second edge coordinate follows from their sum.'},
      ],
      check:'This revision assumes the absolute second-center limit may be derived from the other two. If it has its own mating function, reconcile that requirement separately.',
    }},
    {week:'05',task:{
      kind:'number',unitWords:'v1',
      prompt:'A rigid side fence is defined in plan by two locating pads. Their normal offsets from the intended straight line are +0.010 mm at x = 0 and −0.020 mm at x = 60 mm. Treat the line through their actual points as the realized reference. A stop projects to x = 180 mm. Find the signed y offset there in micrometers, with positive y in the same sense as the pad offsets.',
      label:'Reference offset at stop', unit:'μm', value:-80, abs:0.09,
      slips:[
        {value:-90,feedback:'That is the change from the first pad. Add its +10 μm initial offset to report the coordinate relative to the intended line.'},
        {value:-60,feedback:'This scales the second pad offset from an assumed zero first pad. Use the difference between both actual offsets.'},
      ],
      hint:'Fit the unique line through the two contacts, retaining its intercept. Evaluate it at the stop coordinate even though the stop lies beyond the pads.',
      solution:[
        {text:'In micrometers the pad offsets are +10 and −20. The slope is −30 μm across 60 mm.',math:String.raw`m=(-20-10)/60=-0.500\ \mathrm{\mu m/mm}`},
        {text:'The extrapolated line includes the shift of the first pad.',math:String.raw`y(180)=10-0.500(180)=-80\ \mathrm{\mu m}`},
      ],
      check:'The stop is two pad spacings beyond the second pad. Continuing from −20 μm by two increments of −30 μm gives the same −80 μm.',
    }},
  ],
} satisfies Assessment
