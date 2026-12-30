import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Engineering graphics and design · Final A', minutes:160,
  description:'Treat each case as a separate drawing review. Label the actual size, allowed zone, datum frame and measured result before comparing them. Unless stated otherwise, surfaces and axes have ideal geometry, datums are fixed, dimensions are in millimeters and limit values are inclusive.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'Two ideal vertical holes have separate basic locations in a fixed frame. Each has diameter limits 8.000 to 8.080 mm and a diametral position tolerance of 0.100 mm at maximum material condition. Hole A measures 8.024 mm and its axis offset is (0.030, 0.040) mm. Hole B measures 8.048 mm with offset (−0.060, 0.045) mm. Compute the smaller signed diametral margin across the two holes, defined as available position tolerance minus required position diameter.',
      label:'Governing diametral margin', unit:'mm', value:-0.002, abs:0, context:'length limit',
      limitFeedback:{
        below:"This reports a larger shortfall than either hole requires. For each hole, add its own size departure to the tolerance before subtracting twice the axis offset.",
        above:"One hole has less margin. Compare the length of each offset vector with half its available tolerance, then express the smaller signed margin on a diameter basis."
      },
      slips:[
        {value:0.024,feedback:'This is hole A’s margin only. Each feature must satisfy its own available tolerance.'},
        {value:-0.001,feedback:'This is the radial miss at the governing hole. The requested margin is diametral.'},
      ],
      hint:'Find each bonus from its measured bore diameter. Compare the full zone diameter with twice the offset vector length, one hole at a time.',
      solution:[
        {text:'Both diameters satisfy the size requirement. The internal maximum-material size is the smallest permitted opening.',math:String.raw`T_A=0.100+0.024=0.124,\qquad T_B=0.100+0.048=0.148`},
        {text:'Each offset vector ends at an axis. Its length is the required zone radius. A cylindrical position value specifies a diameter, so compare twice that offset with the available tolerance.',math:String.raw`D_{\rm req}=2\sqrt{\Delta x^2+\Delta y^2}`},
        {text:'Compute the diameters needed to include the two parallel axes.',math:String.raw`D_A=2\sqrt{0.030^2+0.040^2}=0.100,\quad D_B=2\sqrt{0.060^2+0.045^2}=0.150`},
        {text:'The lesser margin is negative at B.',math:String.raw`\min(0.124-0.100,\ 0.148-0.150)=-0.002\ \mathrm{mm}`},
      ],
      check:'At B the permitted radial offset is 0.074 mm and the actual offset is 0.075 mm. Extra clearance at A cannot be transferred to B.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A cover has width W between vertical edges. Hole centers on a common horizontal centerline must stay 12 mm from the left and right edges respectively. Pitch may vary with W. Which relation set preserves this behavior for W > 40 mm?',
      correct:0,
      options:[
        {text:'Constrain each center 12 mm from its own edge and let pitch follow.',feedback:'The edges control both offsets. Pitch follows as W − 24 mm and changes with the parent width.'},
        {text:'Hold the first offset at 12 mm and keep the original pitch.',feedback:'A fixed pitch would move the second center away from its promised edge offset when the cover width changes.'},
        {text:'Hold the pair symmetric about midwidth and keep the original pitch.',feedback:'Symmetry alone gives equal offsets, but a constant pitch makes their common value change with width.'},
        {text:'Hold both offsets at 12 mm and independently fix the original pitch.',feedback:'The extra pitch constraint prevents the requested width change without conflict or loss of a relation.'},
      ],
      hint:'Write the left and right center coordinates as functions of W. Decide whether pitch is an input or a derived value.',
      solution:[
        {text:'Measure x from the left edge. The two independent center coordinates are determined by the requested offsets.',math:String.raw`x_L=12,\qquad x_R=W-12`},
        {text:'Their separation changes one-for-one with width.',math:String.raw`p=x_R-x_L=W-24`},
      ],
      check:'For widths 60 and 80 mm, the pitches must be 36 and 56 mm. A two-size rebuild distinguishes all four proposals.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A model consists of a circular flange of diameter 60 mm and thickness 8 mm plus a centered boss of diameter 32 mm standing 12 mm above the flange. A coaxial through bore of diameter 20 mm crosses both. All faces are sharp and the two added solids meet at a plane with no overlapping volume. Density is 2.70 g/cm³. Compute the finished mass in grams.',
      label:'Solid mass', unit:'g', value:Math.PI*8272*2.7/1000, abs:0.08,
      slips:[
        {value:Math.PI*10272*2.7/1000,feedback:'This includes the central material removed by the bore. Use the full cut length through the boss and flange.'},
        {value:Math.PI*9472*2.7/1000,feedback:'This removes the hole from the flange only. Continue it through the boss.'},
      ],
      hint:'Split the part at the flange face. Compute two annular cylinders, then convert cubic millimeters to cubic centimeters.',
      solution:[
        {text:'In each axial interval subtract the area of the same 10 mm radius bore.',math:String.raw`V=\pi[(30^2-10^2)8+(16^2-10^2)12]=8272\pi\ \mathrm{mm^3}`},
        {text:'A cubic centimeter contains 1000 cubic millimeters.',math:String.raw`m=2.70(8272\pi/1000)\approx70.17\ \mathrm g`},
      ],
      check:'The outer solids contribute 10272π mm³ before the cut. Removing the full 20 mm of bore subtracts 2000π mm³.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A round pin slides along the centerline of a straight slot with semicircular ends. The specified slot length is 48.00 ± 0.15 mm overall from extreme end to extreme end. The pin diameter ranges from 9.90 to 10.05 mm and the slot is at least 10.40 mm wide. Allow 0.60 mm axial clearance from the pin surface to each end at its respective travel limit. What minimum end-to-end center travel is guaranteed? Ignore tilt and form error.',
      label:'Guaranteed center travel', unit:'mm', value:36.6, abs:0, context:'length limit',
      limitFeedback:{
        below:"The pin can travel farther even in the shortest slot. Measure between the two limiting center positions, using one radius at each end.",
        above:"Check the shortest slot with the largest pin. Leave a full surface clearance at each end of the center travel."
      },
      slips:[
        {value:37.8,feedback:'This permits contact at both slot ends. Reserve the specified axial gap at each end.'},
        {value:37.2,feedback:'A single 0.60 mm margin protects only one end of the stroke. Both travel limits need it.'},
      ],
      hint:'Draw the two limiting pin circles in the narrowest permitted axial opening. Measure their center separation.',
      solution:[
        {text:'The smallest overall length is 47.85 mm. Each pin center must stay at least one maximum radius plus the clearance from its end.',math:String.raw`d_{\rm end}=10.05/2+0.60=5.625\ \mathrm{mm}`},
        {text:'Subtract that condition at both ends.',math:String.raw`S_{\min}=47.85-2(5.625)=36.60\ \mathrm{mm}`},
      ],
      check:'The slot width clears the largest pin. Centerline motion and semicircular ends make the two extreme axial gaps the limiting conditions in this ideal model.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A tray slips sideways during a stop. Its drawing shows one vertical clamp pressing the tray onto a flat seat. For analysis the contact faces are frictionless. No key, side stop or other contact transmits horizontal force. Which change to the design brief addresses the missing load path?',
      correct:3,
      options:[
        {text:'Increase the vertical preload and verify clamp force on the frictionless faces.',feedback:'A frictionless normal remains vertical regardless of its magnitude. This model would still supply no horizontal force.'},
        {text:'Tighten the seat flatness limit and inspect the horizontal seating surface.',feedback:'Improved flatness cannot supply the absent in-plane reaction under the specified assumptions.'},
        {text:'Limit vertical sag and measure it under the maximum payload.',feedback:'That may verify a separate stiffness requirement. It cannot expose the missing lateral restraint.'},
        {text:'Add a side stop and verify tray shift under the specified lateral load.',feedback:'This identifies the missing force component and turns alignment during stopping into a checkable installed requirement.'},
      ],
      hint:'Sketch the tray alone with every permitted contact normal. Ask which force could balance an applied horizontal load.',
      solution:[
        {text:'In the stated model the clamp and seating faces contribute only vertical forces. The tray free body has no support action opposing the sideways stop load.'},
        {text:'A lateral contact can supply the needed normal component. Specify the stop direction, available load case and measuring reference, then check that the chosen reaction line does not introduce an uncontrolled rotation.'},
      ],
      check:'A one-sided stop can react only the direction that loads it. If the tray also stops in reverse, its load path needs its own check.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A released base drawing changes the slot centerline by 2 mm in revision D. The solid model and drawing agree at D, but the drill template and inspection coordinates still match C. The part number is unchanged and stock includes both configurations. What is the sound next release action?',
      correct:2,
      options:[
        {text:'Use the latest drawing for existing units with the same part number.',feedback:'A common number does not establish which slot an existing part has or whether its mating assembly accepts the change.'},
        {text:'Update inspection coordinates and use the results to clear parts made with the old template.',feedback:'Inspection can detect a discrepancy. It cannot relocate a slot produced from a superseded template.'},
        {text:'Resolve the stock and mating interfaces and update template and inspection before release.',feedback:'This keeps functional review, build instructions and verification aligned for each configuration.'},
        {text:'Change the template label to D without changing its geometry, since the model is already correct.',feedback:'A revision label cannot establish that the physical template places the holes in the revised locations.'},
      ],
      hint:'Trace the changed dimension from the controlled design to manufacturing, inspection and stock already made. Check how each physical unit is identified.',
      solution:[
        {text:'Separate the old and new configurations by traceable identifiers. Verify how the changed slot affects each mating part and decide whether old stock can be used, reworked or needs review.'},
        {text:'Update the production and inspection references together. Document the affected unit range and the verification needed for the first relevant build before accepting it against D.'},
      ],
      check:'A reviewer should be able to select one actual unit and recover the controlling drawing, tool configuration, inspection coordinates and disposition that apply to it.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A transfer pin runs from point A to point B in the same block. The front projection gives A = (10, 6) and B = (25, 26) in x and z. The top projection gives A = (10, 8) and B = (25, 28) in x and y. All coordinates are in millimeters. What elevation angle does the pin make above the horizontal xy plane? Give a positive angle in degrees.',
      label:'True elevation', unit:'°', value:Math.atan2(20,25)*180/Math.PI, abs:0.04,
      slips:[
        {value:Math.atan2(20,15)*180/Math.PI,feedback:'That is the angle visible in front. The true horizontal travel includes the y difference as well.'},
        {value:45,feedback:'This uses a single 20 mm horizontal coordinate difference. Combine x and y to get the total horizontal run.'},
      ],
      hint:'The top view supplies the full horizontal projection. The front view supplies the rise. Use the two together in a right triangle.',
      solution:[
        {text:'Horizontal differences are 15 and 20 mm, and the vertical difference is 20 mm.',math:String.raw`L_{xy}=\sqrt{15^2+20^2}=25\ \mathrm{mm}`},
        {text:'Measure the angle from the horizontal projection to the pin axis.',math:String.raw`\alpha=\tan^{-1}(20/25)\approx38.660^\circ`},
      ],
      check:'The true pin length is √1025 mm. Multiplying it by the sine of this elevation recovers the 20 mm rise.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'Two opposing surfaces define a clearance C = B − A. The instruments read B = 30.080 mm and A = 30.000 mm. Both use the same additive zero shift, unknown within ±0.010 mm. After that common shift, the remaining individual reading errors can independently reach ±0.004 mm on B and ±0.006 mm on A. Assume exact geometry and a simultaneous setup. Find the smallest true clearance consistent with these hard bounds.',
      label:'Lower clearance bound', unit:'mm', value:0.07, abs:0, context:'length limit',
      limitFeedback:{
        below:"The same zero shift occurs in both readings and disappears on subtraction. Use only the two independent errors to reduce the difference.",
        above:"Try a smaller true B and a larger true A at the same time. Their individual errors can both reduce the gap."
      },
      slips:[
        {value:0.05,feedback:'This applies opposite extremes of a single common offset to the two readings. The given zero shift is identical and cancels.'},
        {value:0.078,feedback:'The independent remaining errors can oppose one another in sign and reinforce in the difference. Add their magnitudes.'},
      ],
      hint:'Write each measured value as true coordinate plus the same zero shift plus its separate error. Subtract before bounding the independent terms.',
      solution:[
        {text:'The common offset disappears from the difference of readouts.',math:String.raw`B_m-A_m=C+e_B-e_A=0.080\ \mathrm{mm}`},
        {text:'The display overstates clearance most when eB is positive and eA is negative.',math:String.raw`C_{\min}=0.080-0.004-0.006=0.070\ \mathrm{mm}`},
      ],
      check:'The true difference lies from 0.070 to 0.090 mm. A reset between the two measurements could destroy the common-offset assumption.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An axial section of a part shows two concentric blind cylindrical recesses cut from opposite faces. Each ends at a full-diameter flat floor and has no drill point. The part thickness is 24.0 ± 0.1 mm. The upper depth is 9.0 ± 0.2 mm. The lower recess has nominal depth d and independent ±0.15 mm variation. A solid web at least 2.50 mm thick must remain wherever the recesses overlap in plan. Find the largest possible d.',
      label:'Maximum lower depth', unit:'mm', value:12.05, abs:0, context:'length limit',
      limitFeedback:{
        below:"Test a deeper nominal recess in the thinnest plate. Reserve the upper tolerances of both depths and check how much web is still available.",
        above:"Both cutters can reach their deepest positions on the thinnest part. Subtract both depths there and compare the remaining web with the minimum."
      },
      slips:[
        {value:12.5,feedback:'That uses nominal dimensions. Check the thinnest stock and the two deepest permitted recesses.'},
        {value:12.2,feedback:'This is the permitted upper limit on the actual lower depth. Subtract its positive deviation before choosing nominal d.'},
      ],
      hint:'Draw the center section with the two depths measured inward from opposite faces. Express the remaining web using common axial coordinates.',
      solution:[
        {text:'Use the minimum 23.90 mm thickness and maximum 9.20 mm upper depth. The lower recess may reach d + 0.15 mm.',math:String.raw`w_{\min}=23.90-9.20-(d+0.15)`},
        {text:'Set the remaining material equal to its lower limit.',math:String.raw`d_{\max}=23.90-9.20-0.15-2.50=12.05\ \mathrm{mm}`},
      ],
      check:'At the upper depth limits the two cuts together remove 21.40 mm of axial material. The smallest blank then retains exactly 2.50 mm.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A locator drawing and its inspection report both pass the specified hole-size and position checks. A pilot build also meets static alignment under load. The release brief requires replacement with the machine still mounted and a minimum tool clearance of 3 mm throughout removal. Only the installed tool position has been checked. What is the correct status of this evidence?',
      correct:1,
      options:[
        {text:'Approve removal access on the strength of the installed alignment test.',feedback:'Static alignment measures the assembled state. It gives no path through which a driver or wrench must move.'},
        {text:'Retain the passing checks. Defer access approval pending a removal trial.',feedback:'The existing tests cover real requirements, but no evidence yet establishes the swept clearance while mounted.'},
        {text:'Discard the existing checks and repeat machining before testing access.',feedback:'The missing service test does not invalidate unrelated size and static results. Preserve evidence while resolving its scope.'},
        {text:'Replace the clearance requirement with the installed reading and approve access.',feedback:'An installed observation cannot silently redefine the full-path requirement. Any requirement change needs its own review.'},
      ],
      hint:'Match one piece of evidence to each stated requirement. Identify where the configuration or motion differs between test and use.',
      solution:[
        {text:'Size, position and static alignment each have a corresponding result. Service access requires a separate sequence with the machine mounted and the actual tool or its controlled envelope.'},
        {text:'Trace the removal motion, record the limiting clearance and compare it with 3 mm. Keep the release record explicit about any remaining unsupported claim.'},
      ],
      check:'A static 4 mm gap can disappear during tool withdrawal. The minimum over the full path is the appropriate result.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A spacer stack establishes a working gap G between two faces. The gap equals a fixed cavity height H minus a removable spacer S. H ranges from 6.98 to 7.04 mm. A seal of free thickness 3.00 to 3.08 mm must compress by at least 0.30 mm and at most 0.52 mm. Model compression as free thickness minus G. For a spacer specified with ±0.02 mm variation, what is the greatest nominal S meeting both limits in every combination?',
      label:'Maximum nominal spacer', unit:'mm', value:4.4, abs:0, context:'length limit',
      limitFeedback:{
        below:"A thinner spacer reduces compression. Solve for the nominal spacer interval from both compression limits and use its upper end.",
        above:"Check for too much squeeze with the thickest seal in the shallowest cavity. Use the upper tolerance on the spacer as well."
      },
      slips:[
        {value:4.42,feedback:'This is the greatest permissible actual spacer. Allow separately for its +0.02 mm deviation.'},
        {value:4.36,feedback:'This is the smallest viable nominal spacer, driven by minimum compression. Check the upper compression limit as well.'},
      ],
      hint:'A thicker spacer reduces the gap and increases compression. Build both minimum and maximum compression from the extreme dimensions.',
      solution:[
        {text:'Name the actual seal thickness t and actual spacer width s. Increasing either one raises compression. Increasing the cavity height lowers it. Those signs specify which manufacturing extremes must coincide.',math:String.raw`c=t-(H-s)=t+s-H,\qquad S-0.02\le s\le S+0.02`},
        {text:'The most compression occurs with thick seal, thick spacer and short cavity.',math:String.raw`3.08+(S+0.02)-6.98\le0.52\quad\Rightarrow\quad S\le4.40`},
        {text:'The least compression occurs at the opposite extremes.',math:String.raw`3.00+(S-0.02)-7.04\ge0.30\quad\Rightarrow\quad S\ge4.36`},
        {text:'The interval is feasible. Its upper endpoint is 4.40 mm.'},
      ],
      check:'At 4.40 mm nominal, compression ranges from 0.34 to 0.52 mm. This geometric check does not predict seal force or durability.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A plate boresight must remain perpendicular to its seating plane A and its line must stay within a fixed circular neighborhood of the target coordinates measured from side datums B and C. The designer proposes only a cylindrical perpendicularity zone relative to A plus a hole diameter limit. What remains uncontrolled in this ideal model?',
      correct:2,
      options:[
        {text:'Bore size, despite the stated diameter limits.',feedback:'The independent diameter limits still apply. The geometric zone and the size requirement address different quantities.'},
        {text:'Bore axis tilt relative to the seating plane.',feedback:'A cylindrical axis perpendicularity zone fixes its orientation normal to the seating datum.'},
        {text:'Bore axis position in the seating plane.',feedback:'A parallel offset of the axis preserves perpendicularity but changes both functional coordinates.'},
        {text:'Opposite-face flatness, with the bore fully specified.',feedback:'An additional surface shape check would leave the requested bore location unspecified.'},
      ],
      hint:'Imagine translating a perfect perpendicular hole sideways without tilting it. Decide which of the proposed limits would notice.',
      solution:[
        {text:'A cylindrical perpendicularity zone normal to A can move laterally to contain the actual axis. The diameter controls the opening separately.'},
        {text:'Basic coordinates in a fixed frame and an appropriate positional zone can restrict that translation as well as the axis direction. Check that the proposed zone matches the functional assembly limit.'},
      ],
      check:'A hole offset by 2 mm yet perfectly normal to A could pass both proposed checks. The target coordinates are what this design depends on.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A locator’s functional datum is the left seating plane at x = 0. An inspector instead reports each feature from the right face of its own part. Unit 1 is 100.08 mm wide with a feature 69.96 mm inward from the right face. Unit 2 is 99.94 mm wide with a feature 69.90 mm inward from the right face. Assume parallel faces. Find the signed change in left-based feature coordinate from Unit 1 to Unit 2.',
      label:'Coordinate change', unit:'mm', value:-0.08, abs:0.0001,
      slips:[
        {value:-0.06,feedback:'This is the change in the right-based distances. The right faces themselves also moved relative to the functional datum.'},
        {value:0.08,feedback:'Use the second unit’s coordinate minus the first after both are expressed from the common left datum.'},
      ],
      hint:'Convert each right-based distance with that unit’s own width, then compare the two left-based coordinates.',
      solution:[
        {text:'The functional coordinates use the width minus the inward distance from the opposite face.',math:String.raw`x_1=100.08-69.96=30.12,\qquad x_2=99.94-69.90=30.04`},
        {text:'The feature on Unit 2 is closer to the left seating plane.',math:String.raw`\Delta x=x_2-x_1=-0.080\ \mathrm{mm}`},
      ],
      check:'The width change is −0.14 mm and the right-based distance change is −0.06 mm. Their difference is −0.08 mm.',
    }},
    {week:'09',task:discrete({
      kind:'number',
      prompt:'A planar parametric sketch starts with two free circles. Each has a center and a radius. The radii are made equal and one radius is then fixed at 5 mm. Both centers are constrained to the fixed horizontal line y = 12 mm. Their center-to-center distance is fixed at 40 mm. Work on the branch where the second center lies to the right of the first. How many continuous scalar degrees of freedom remain?',
      label:'Continuous freedoms', unit:'', value:1, abs:0,
      slips:[
        {value:0,feedback:'The pair can still translate along the line together. The fixed distance controls separation only.'},
        {value:2,feedback:'The two x coordinates are tied by the fixed separation. They cannot move independently.'},
      ],
      hint:'Write the six unknown scalar quantities explicitly. Identify each independent relationship and distinguish a discrete branch from a continuous degree of freedom.',
      solution:[
        {text:'The radius equality and radius value fix two unknowns. The horizontal line fixes both y coordinates.',math:String.raw`r_1=r_2=5,\quad y_1=y_2=12`},
        {text:'The branch choice converts the separation to one relation between the two x coordinates.',math:String.raw`x_2=x_1+40`},
        {text:'One translation parameter x₁ remains. Fixing the pattern midpoint or one center would remove it.'},
      ],
      check:'Increasing both x coordinates by 10 mm preserves all five independent constraints. Changing just one violates the pitch.',
    },{count:['freedom','freedoms','degree of freedom','degrees of freedom','DOF']})},
    {week:'10',task:{
      kind:'choice',
      prompt:'A family of flanged bushings changes in overall length and flange thickness. The central bore must always remain open through every axial step. The flange-to-body blend must stay 1.5 mm and must not locate the bore. Which feature strategy best preserves these requirements?',
      correct:1,
      options:[
        {text:'Sketch the bore on a tangent plane attached to the blend and cut the original total length.',feedback:'The blend is unrelated to the bore axis. Both the reference and the fixed cut length are vulnerable to family changes.'},
        {text:'Use a stable axis for the envelope and through cut, with a separate outer radius.',feedback:'The profile carries the axial and radial design dimensions. The bore follows the common axis through each changed length.'},
        {text:'Create three independent blind cuts from the original end faces and leave each depth at its initial value.',feedback:'Length changes can leave a web between cuts or make them overlap unpredictably.'},
        {text:'Scale the entire original solid uniformly to achieve the requested overall length.',feedback:'Uniform scaling changes the specified blend and bore diameters along with length. The family needs independent dimensions.'},
      ],
      hint:'Separate invariant references from dimensions that must change. Test the effect of a longer body and a thicker flange independently.',
      solution:[
        {text:'The centerline and two end references remain meaningful across the family. A revolved section defines each step using its own diameter and axial length.'},
        {text:'A coaxial through cut follows the changed solid thickness. An independent 1.5 mm blend can then be checked for feasibility without controlling the bore location.'},
      ],
      check:'Rebuild a short thick-flange variant and a long thin-flange variant. Check bore continuity, center alignment and blend radius in axial sections.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'The center of a round tool pad follows a 45 mm radius arc about the origin, with angle from 0° to 90° measured from +x. The pad has radius 4 mm. A fixed circular post of radius 3 mm is centered at (30, 40) mm in the same plane. Other parts have ample clearance. Find the minimum signed surface gap over the entire motion. A negative result denotes overlap.',
      label:'Minimum signed gap', unit:'mm', value:-2, abs:0, context:'length limit',
      limitFeedback:{
        below:"This would require the centers to approach more closely than the difference of their distances from the pivot. Recheck the signed gap on the common radial line.",
        above:"The pad passes closer than this during the sweep. Check whether the radial line to the post lies between the stops, then subtract both radii at alignment."
      },
      slips:[
        {value:5,feedback:'This is the least center distance. Subtract both solid radii to obtain the surface gap.'},
        {value:2,feedback:'The minimum center distance is smaller than the sum of radii. A penetration has a negative signed gap.'},
      ],
      hint:'Locate the post relative to the pivot in polar coordinates. Check whether its direction lies inside the allowed sweep.',
      solution:[
        {text:'The fixed post lies 50 mm from the pivot at an angle of about 53.13°, within the sweep.',math:String.raw`R=\sqrt{30^2+40^2}=50,\qquad \theta=\tan^{-1}(40/30)`},
        {text:'Call the post angle φ. Squared center distance decreases as the two radii align. Because φ lies inside the motion interval, the closest position is reached between the two stops.',math:String.raw`d^2=45^2+50^2-2(45)(50)\cos(\theta-\phi)`},
        {text:'The two centers are closest on the same radial line. Their separation reaches the difference in radii from the pivot.',math:String.raw`g_{\min}=|50-45|-4-3=-2.00\ \mathrm{mm}`},
      ],
      check:'Both endpoints are clear. At the critical angle the pad center is (27, 36) mm, exactly 5 mm from the post center.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'At the worst permissible sizes an ideal straight round pin has diameter 14.980 mm and a parallel round bore has diameter 15.036 mm. Their axes are displaced laterally by 0.015 mm in x and 0.020 mm in y. Find the smallest local radial gap. Assume both axes remain parallel along the mating length. Report micrometers.',
      label:'Minimum local gap', unit:'μm', value:3, abs:0, context:'length limit',
      limitFeedback:{
        below:"Even the near side retains more gap in this model. Start with half the diameter difference and subtract the length of the two-component offset vector.",
        above:"The axes are not concentric. Measure the near-side gap along the line joining their centers, using the entire lateral offset there."
      },
      slips:[
        {value:28,feedback:'This is the concentric gap. The center displacement reduces the local gap in its own direction.'},
        {value:31,feedback:'Subtract the offset from the radial gap. A diameter difference is twice the centered wall-to-wall gap on one side.'},
      ],
      hint:'Use the vector magnitude of the lateral offset and compare it to the concentric gap on one side.',
      solution:[
        {text:'From the two diameters the concentric radial gap is 28 μm. Orthogonal offsets combine by the distance formula.',math:String.raw`e=\sqrt{15^2+20^2}=25\ \mathrm{\mu m}`},
        {text:'The smallest gap lies on the line joining the centers, on the near side.',math:String.raw`g_{\min}=(15036-14980)/2-25=3\ \mathrm{\mu m}`},
      ],
      check:'The far-side gap is 53 μm. Adding the two opposite gaps recovers the original 56 μm diametral clearance.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A drawing limits surface flatness to 15 μm. On five reliable points, an analyst proves that the minimum separation of parallel planes enclosing those exact three-dimensional points is 18 μm after optimizing orientation. A second scan will include all five points and many more. Under the exact-point assumption, what can that additional scan change?',
      correct:3,
      options:[
        {text:'A new average plane can bring the enclosing width below 15 μm.',feedback:'The original value was already minimized over every plane orientation. An average fit is a different objective.'},
        {text:'The extended point set must require a width greater than 18 μm.',feedback:'New points lying inside an existing minimum enclosure may leave the required width unchanged.'},
        {text:'Many close readings can dilute the original deviations enough to pass.',feedback:'An enclosing zone is constrained by its extremes. Additional points cannot outvote the retained extremes.'},
        {text:'The enlarged set still needs at least 18 μm, so the failure stands.',feedback:'Every feasible enclosure of the expanded set must also contain the original five points.'},
      ],
      hint:'Imagine a pair of planes containing the expanded sample. Ask whether it also contains the original subset.',
      solution:[
        {text:'The set of admissible zones can only shrink when more exact points must be contained.',math:String.raw`S_1\subseteq S_2\quad\Rightarrow\quad w_{\min}(S_2)\ge w_{\min}(S_1)=18\ \mathrm{\mu m}`},
        {text:'The initial optimized result already rules out 15 μm for the retained points. More observations can help locate the cause without reversing that bound.'},
      ],
      check:'A real review could revisit calibration, setup or point validity. Under the stated exact-point assumption those separate issues are excluded.',
    }},
    {week:'13',task:{
      kind:'number',unitWords:'v1',
      prompt:'A gap must lie between 0.180 and 0.240 mm inclusive. The inspection rule permits acceptance only when the entire interval formed by the reading plus or minus a documented absolute error bound lies within the specification. Two parts read 0.194 and 0.231 mm. With one common bound applied separately to each result, what is the largest bound that permits both to be accepted? Give micrometers.',
      label:'Largest admissible error bound', unit:'μm', value:9, abs:0, context:'length limit',
      limitFeedback:{
        below:"Measure the distance from each reading to each acceptance edge. All four distances exceed this proposed uncertainty.",
        above:"The higher reading can extend past the upper limit. Compare its remaining margin with the margin at the lower reading before converting to micrometers."
      },
      slips:[
        {value:14,feedback:'This protects the lower edge for the 0.194 mm part. The second reading is closer to its upper edge.'},
        {value:30,feedback:'Half the tolerance width would work only for a reading exactly at the center. Test the observed values individually.'},
      ],
      hint:'Calculate the distance from each reading to each specification limit. Every distance must cover the error bound.',
      solution:[
        {text:'The first reading lies 14 μm above the lower limit and 46 μm below the upper. The other has margins of 51 and 9 μm.',math:String.raw`E\le\min(194-180,\ 240-194,\ 231-180,\ 240-231)`},
        {text:'The second part controls at the upper limit.',math:String.raw`E_{\max}=9\ \mathrm{\mu m}`},
      ],
      check:'With a 9 μm bound the second interval reaches 240 μm exactly. Increasing the bound even slightly would prevent confirmed acceptance under this rule.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A removable gauge head must meet two independent static requirements. The moment magnitude at its seat may not exceed 4.80 N·m. The probe’s vertical shift relative to the rigid base may not exceed 0.100 mm. Fixed hardware contributes 1.20 N·m and 0.028 mm respectively. An added downward service load P acts 90 mm from the seat and adds 0.0020 mm of shift per newton. Assume linear response and that both contributions act in the adverse direction. Find the largest P satisfying both requirements.',
      label:'Allowable added load', unit:'N', value:36, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Some capacity remains under both requirements. Subtract the fixed contributions first and find the added load each remaining allowance permits.",
        above:"The shift limit is already exceeded at this load. Satisfying the moment limit alone cannot protect the probe position."
      },
      slips:[
        {value:40,feedback:'This reaches the moment limit. Check the shift requirement with 40 N added.'},
        {value:50,feedback:'The probe already uses part of its shift allowance under the fixed hardware. Reserve that contribution first.'},
      ],
      hint:'Give the load two separate upper bounds. Apply the remaining allowance for each physical requirement and identify the tighter one.',
      solution:[
        {text:'The added moment is force times 0.090 m. The seat allows an additional 3.60 N·m.',math:String.raw`P\le(4.80-1.20)/0.090=40\ \mathrm N`},
        {text:'The displacement budget permits less load.',math:String.raw`P\le(0.100-0.028)/0.0020=36\ \mathrm N`},
        {text:'The intersection of the two allowable ranges ends at 36 N. Record both limits and identify probe movement as the current controlling condition.'},
      ],
      check:'At 36 N the seat moment is 4.44 N·m and the shift is exactly 0.100 mm. This calculation covers only the specified static load case.',
    }},
  ],
} satisfies Assessment
