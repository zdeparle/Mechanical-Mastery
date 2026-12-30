import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Engineering graphics and design · Final B', minutes:160,
  description:'Review each part or assembly independently. Sketch alternate positions and identify which interfaces set a dimension. Use ideal straight axes, rigid components and fixed datum frames unless a question specifies otherwise. All unmarked drawing lengths are in millimeters.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'An ideal straight bore axis has the given offsets from its basic line at depth z into a plate. Position is controlled by a cylindrical zone of diameter 0.200 mm regardless of feature size. The plate starts at z = 0. The thickness can be set in increments of 0.001 mm. What is the greatest setting that keeps the axis inside the zone at every depth? The bore’s size already passes. Use the numerical depths and offsets in millimeters.',
      math:String.raw`\Delta x=0.030+0.002z,\qquad \Delta y=0.040`,
      label:'Maximum allowable depth', unit:'mm', value:30.825, abs:0, context:'length limit',
      limitFeedback:{
        below:"Check the radial offset at both ends of a slightly thicker plate. A straight axis between two points in the cylindrical zone stays in the zone.",
        above:"The exit point falls outside the radial allowance. Compare both offset components together against half the zone diameter and choose the last passing depth."
      },
      slips:[
        {value:30.826,feedback:'That rounds the boundary to the nearest increment. Substitute your value into the squared radius and compare it with 0.010000 mm².'},
        {value:35,feedback:'This spends the full radial allowance on x. The nonzero y displacement already uses some of the available radius.'},
        {value:25,feedback:'The offset at entry has magnitude 0.050 mm, but further motion is in x alone. Its direction differs from the initial offset vector.'},
      ],
      hint:'Convert the diameter to radius. Test the squared vector magnitude as a function of z and identify where it is greatest.',
      solution:[
        {text:'Both x offset and its square increase for nonnegative z. The far endpoint therefore controls.',math:String.raw`(0.030+0.002z)^2+0.040^2\le0.100^2`},
        {text:'Solve the positive branch for depth.',math:String.raw`z_{\max}=\frac{\sqrt{0.100^2-0.040^2}-0.030}{0.002}\approx30.825757\ \mathrm{mm}`},
        {text:'The entire axis must lie in the zone. Take the last whole increment below the boundary, 30.825 mm.'},
      ],
      check:'The radial offset is about 0.09999861 mm at 30.825 mm depth. At 30.826 mm it rises to 0.10000045 mm, just outside the zone.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A linkage sketch places point C exactly 30 mm from both A and B. The fixed points are A = (−18, 0) and B = (18, 0). A valid rebuild flips C below the baseline, causing a physical collision. Which review finding correctly identifies the issue?',
      correct:3,
      options:[
        {text:'The flip indicates a remaining continuous degree of freedom.',feedback:'Two isolated feasible points do not form a continuous motion. The distances fix each branch locally.'},
        {text:'The flip indicates a conflict between the two radii.',feedback:'The two 30 mm circles intersect in two points. Both satisfy the given distances exactly.'},
        {text:'The flip can be prevented by duplicating the distance constraints.',feedback:'Duplicate equations provide no new information about which side of the baseline is required.'},
        {text:'The flip selects the other solution. Check the side of AB.',feedback:'The dimensions determine the magnitude of the height. The sign needs explicit design intent or a rebuild check.'},
      ],
      hint:'Intersect the two distance circles on paper and compare the signs of the two candidate heights.',
      solution:[
        {text:'Subtracting the equal squared-distance equations places C at x = 0.',math:String.raw`(x+18)^2+y^2=(x-18)^2+y^2\quad\Rightarrow\quad x=0`},
        {text:'The height has two possible signs. Both are fully located geometrically.',math:String.raw`y=\pm\sqrt{30^2-18^2}=\pm24\ \mathrm{mm}`},
        {text:'Specify the branch that carries the mechanism clear of the interference and verify it after every driven edit.'},
      ],
      check:'A sketch reporting zero remaining continuous freedoms may still select the wrong assembly branch. Test the sign of the point’s oriented height above AB.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A rectangular plate is 80 mm by 60 mm by 12 mm. Four separate Ø8 mm through holes each receive a concentric Ø14 mm flat-bottomed counterbore 5 mm deep from the top. No cuts overlap between different holes, and all lie within the stock. Find the final solid volume. Ignore edge breaks.',
      label:'Remaining solid volume', unit:'mm³', value:57600-1428*Math.PI, abs:55,
      slips:[
        {value:57600-1748*Math.PI,feedback:'The full-depth through cut overlaps the center of the counterbore. Count the material in that shared region only once.'},
        {value:57600-768*Math.PI,feedback:'The through holes are present, but the top 5 mm also loses an annular shoulder around each hole.'},
      ],
      hint:'Split each opening into an upper cylinder and a narrower lower cylinder with disjoint depth intervals.',
      solution:[
        {text:'The top 5 mm has radius 7 mm. Only the remaining 7 mm has radius 4 mm.',math:String.raw`V_{\rm one}=\pi[7^2(5)+4^2(12-5)]=357\pi\ \mathrm{mm^3}`},
        {text:'As a check, count one full-depth small hole first. Above its shoulder only a ring of additional material remains to be removed. Subtracting a full large cylinder there would count the central core twice.',math:String.raw`V_{\rm one}=\pi(4^2)(12)+\pi(7^2-4^2)(5)`},
        {text:'Subtract four independent cuts from the stock.',math:String.raw`V=80(60)(12)-4(357\pi)=57600-1428\pi\approx53114\ \mathrm{mm^3}`},
      ],
      check:'Starting with four through holes and then removing only four 5 mm deep annuli gives the same result. Full cylinders counted twice would overstate the cut.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A thin rectangular operating handle rotates in a plane about its center. The half-length is 40 mm and the half-width is 30 mm. The long axis sweeps from horizontal to vertical through positive angles. A fixed vertical barrier spans the whole height at x = 52 mm measured from the pivot. Find the smallest horizontal clearance over the complete 0° to 90° motion. Ignore all other parts.',
      label:'Minimum swept gap', unit:'mm', value:2, abs:0, context:'length limit',
      limitFeedback:{
        below:"This gap would require a point beyond the corner radius. Compute that radius from the two perpendicular half-dimensions.",
        above:"Check the intermediate pose where a corner lies directly to the right of the pivot. Its horizontal reach exceeds both end-pose projections."
      },
      slips:[
        {value:12,feedback:'This is the clearance in the horizontal starting pose. Check when a corner points most directly toward the wall.'},
        {value:22,feedback:'This is the clearance in the vertical final pose. The rectangular corner can extend farther at an intermediate angle.'},
      ],
      hint:'Write the x support of the rectangle as the sum of the two nonnegative projections. Maximize it over the allowed angles.',
      solution:[
        {text:'In the first quadrant the leading x coordinate is the sum of the projected half-length and half-width.',math:String.raw`x_{\max}(\theta)=40\cos\theta+30\sin\theta`},
        {text:'It reaches the corner radius when tan θ = 30/40, an angle in the interval.',math:String.raw`g_{\min}=52-\sqrt{40^2+30^2}=2.00\ \mathrm{mm}`},
      ],
      check:'At the critical angle the cosine and sine are 0.8 and 0.6. The corner reaches 32 + 18 = 50 mm, farther than either endpoint pose.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A scanning head must track a line on a moving strip. The acceptance requirement is a maximum tracking error of 0.20 mm at the specified travel speed, measured relative to a mark on the strip. An engineer reports only bench deflection under the correct static weight. What test most directly addresses the missing evidence?',
      correct:0,
      options:[
        {text:'Log head and strip mark together at speed and compare their relative travel errors.',feedback:'The reference, operating condition and time-dependent output match the tracking requirement.'},
        {text:'Repeat the static weight test on a stiffer bench and report the average over ten trials.',feedback:'This may improve repeatability of static deflection data but still leaves operating motion untested.'},
        {text:'Measure the unpowered carriage relative to the floor.',feedback:'The floor is not the specified strip reference. A common rigid motion might be irrelevant to relative tracking.'},
        {text:'Use a thicker mounting plate and infer tracking accuracy from its new thickness.',feedback:'Geometry alone does not establish the dynamic response of the head, joint and moving strip.'},
      ],
      hint:'Identify the two points whose relative motion matters. Check the load state and time dependence in each test proposal.',
      solution:[
        {text:'With a common coordinate and synchronized clocks, subtract the two positions to obtain the requested signal.',math:String.raw`e(t)=x_{\rm head}(t)-x_{\rm mark}(t)`},
        {text:'The requirement concerns the peak magnitude across the specified motion. Record the sampling and reference conditions with the result.',math:String.raw`\max_{t\in I}|e(t)|\le0.20\ \mathrm{mm}`},
      ],
      check:'A time offset between otherwise correct logs can look like tracking error. Verify synchronization and sufficient sampling for the frequencies of interest.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'Two drawing revisions specify the same hole diameter and numerical position tolerance. The revised drawing changes the secondary datum from a machined locating edge to a bore axis. A supplier proposes copying every prior acceptance result because the numbers are unchanged. Which response is justified?',
      correct:1,
      options:[
        {text:'Accept the old results automatically since equal tolerance diameters define identical allowed regions.',feedback:'Equal diameters specify the same zone size. The datum change can move or reorient the zone on the actual part.'},
        {text:'Recheck the recorded geometry in the new frame and remeasure missing features.',feedback:'Prior evidence is reusable only to the extent it supports the revised reference frame and measurement rule.'},
        {text:'Discard position and size results from the previous revision.',feedback:'An unaffected size result may still be applicable if the feature, part identity, method and conditions remain valid.'},
        {text:'Subtract the printed tolerance difference from the previous position errors.',feedback:'The two printed values are equal. A change of frame can affect coordinate components even at unchanged zone diameter.'},
      ],
      hint:'Trace what physically locates each unit in the inspection setup for both revisions. Ask what information was retained beyond pass or fail.',
      solution:[
        {text:'A feature’s positional error is evaluated relative to its established datum frame. Replacing a locating edge with a different feature can alter the origin or the direction of the axes.'},
        {text:'For a simple translation, imagine a feature read at 10.02 mm from the old origin. A new origin 0.05 mm farther along the same axis changes its coordinate to 9.97 mm. The measured diameter does not change.',math:String.raw`x_{\rm new}=10.02-0.05=9.97\ \mathrm{mm}`},
        {text:'Compare the old and new setups, check raw geometry and part identity, and document which results can be reconstructed. A prior pass flag alone cannot recover a new position measurement.'},
      ],
      check:'A unit with an imperfect edge but a well-centered datum bore could shift substantially between the two frames. Check that risk before transferring evidence.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Aligned front and top views show the endpoints of a straight internal passage. Its front xz projection goes from (10, 12) to (70, 42) mm. Its top xy projection goes from (10, 50) to (70, 14) mm. An inspection section normal to x is taken at x = 30 mm. At what y coordinate will the passage centerline pierce that section? Use the drawing’s common x origin.',
      label:'Section center coordinate y', unit:'mm', value:38, abs:0.04,
      slips:[
        {value:32,feedback:'This is the midspan y coordinate. The cutting plane is 20 mm from the first end of a 60 mm run.'},
        {value:22,feedback:'This is the z coordinate read from the front projection. Use the top projection for y.'},
      ],
      hint:'Mark the cutting plane at its x position in each view. Use the same fraction of the passage length in both projections.',
      solution:[
        {text:'Both projections span x = 10 to x = 70. The section occurs at the fraction shown from the first endpoint.',math:String.raw`u=\frac{30-10}{70-10}=\frac13`},
        {text:'The top view carries the required y coordinate. Its value decreases with increasing x.',math:String.raw`y=50+(14-50)(1/3)=38.0\ \mathrm{mm}`},
      ],
      check:'The front view gives z = 22 mm at this same station. The side section should mark the center at (38, 22) in y and z.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'An inspection chain measures a distance from the face against a stop. The known measurement model is indicated value = true value + fixed bias + remaining error. The indication is 15.028 mm. A reference artifact establishes a +0.012 mm bias in the same setup. The remaining error has a hard bound of ±0.005 mm including the uncertainty of that correction. Find the largest true distance compatible with the reading.',
      label:'Largest true distance', unit:'mm', value:15.021, abs:0, context:'length limit',
      limitFeedback:{
        below:"The remaining error can be negative. Subtract the known bias first, then choose the sign that makes the true distance largest.",
        above:"This distance would require an error beyond the documented bound. The known positive bias makes the indication larger than the corrected distance."
      },
      slips:[
        {value:15.045,feedback:'This adds a positive readout bias to the reported value. An instrument that reads high needs a subtraction.'},
        {value:15.016,feedback:'This is the bias-corrected center. The unknown remaining error can still move the true value upward.'},
      ],
      hint:'Solve the measurement equation for the true distance. Choose the sign of the residual error that makes it largest.',
      solution:[
        {text:'A positive bias means the reading overstates the dimension. Remove that contribution before applying the bound.',math:String.raw`x_{\rm corrected}=15.028-0.012=15.016\ \mathrm{mm}`},
        {text:'The largest true distance occurs at residual error −0.005 mm.',math:String.raw`x_{\max}=15.016-(-0.005)=15.021\ \mathrm{mm}`},
      ],
      check:'Reinserting 15.021 mm, the +0.012 mm bias and the −0.005 mm residual reproduces the original 15.028 mm indication.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A transverse section through the constant part of a hollow round boss shows an outer circle of diameter 36 mm and an interior polished bore of diameter 20 mm. The bore center lies 3 mm to the right and 4 mm above the outer-circle center. Find the least remaining material thickness between the circles. Use ideal circles and ignore all end features.',
      label:'Minimum wall', unit:'mm', value:3, abs:0, context:'length limit',
      limitFeedback:{
        below:"This wall would require more bore offset than the two perpendicular center shifts produce. Combine them by the distance formula before subtracting from the centered thickness.",
        above:"Follow the line from the outer center through the bore center. The bore reaches its own radius plus the center separation along that line."
      },
      slips:[
        {value:8,feedback:'This is the centered wall thickness. The offset brings the bore closer to one side.'},
        {value:1,feedback:'The two offset components are perpendicular. Use the distance formula to combine them.'},
      ],
      hint:'Draw the line through the two section centers. The thinnest ligament occurs on that line toward the displaced bore.',
      solution:[
        {text:'The center spacing is 5 mm. On the thin side the bore reaches its radius plus that spacing from the outer-circle center.',math:String.raw`e=\sqrt{3^2+4^2}=5,\qquad r_{\rm far}=5+20/2=15\ \mathrm{mm}`},
        {text:'Subtract this reach from the outside radius.',math:String.raw`w_{\min}=36/2-15=3.00\ \mathrm{mm}`},
      ],
      check:'The opposite side has 13 mm of material. Both walls plus the 20 mm bore span the 36 mm outside diameter.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A fixture must satisfy three release gates. It needs a nonnegative signed fit margin, at least 2.0 mm of measured tool clearance through service motion and a repeatable load-test result no greater than 0.08 mm. All results below are verified under the same required configuration except where marked pending. Which option meets every gate under these rules?',
      correct:2,
      options:[
        {text:'Fit +0.03 mm, tool clearance 2.8 mm, load movement 0.09 mm.',feedback:'The tool access and fit pass, but the movement exceeds the stated maximum.'},
        {text:'Fit −0.01 mm, tool clearance 3.0 mm, load movement 0.05 mm.',feedback:'A negative signed fit margin fails independently of the clearance and load results.'},
        {text:'Fit 0.00 mm, tool clearance 2.0 mm, load movement 0.08 mm.',feedback:'All three comparisons are inclusive. This option meets every threshold with no excess margin.'},
        {text:'Fit +0.06 mm, installed tool clearance 3.1 mm with service motion pending, load movement 0.04 mm.',feedback:'Installed clearance alone cannot establish the minimum through the service motion.'},
      ],
      hint:'Evaluate each gate as written. Keep missing evidence separate from a numerical result that meets a threshold.',
      solution:[
        {text:'The 0.09 mm movement exceeds the limit. A −0.01 mm fit margin indicates interference. Installed-only tool clearance leaves service motion untested.'},
        {text:'The case with zero fit margin meets all three limits at equality.',math:String.raw`0.00\ge0,\quad2.0\ge2.0,\quad0.08\le0.08`},
        {text:'Its lack of margin is still useful design information. A requirement for positive margin or an uncertainty guard would need separate justification.'},
      ],
      check:'A higher margin on one gate cannot compensate for a failed independent gate. Record each acceptance condition with its own evidence.',
    }},
    {week:'04',task:{
      kind:'number',unitWords:'v1',
      prompt:'An external dimension H is the sum of three separately made lengths. The assembly target is 100.00 ± 0.20 mm. The first two lengths are 20.00 ± 0.035 and 30.00 ± 0.055 mm. The third has nominal 50.04 mm with a symmetric ±t tolerance. What is the greatest t that guarantees the assembly target in all independent combinations? Give micrometers.',
      label:'Maximum symmetric half-tolerance', unit:'μm', value:70, abs:0, context:'length limit',
      limitFeedback:{
        below:"There is still room for a wider tolerance. Compute the distances from the nominal stack to both assembly limits before allocating the remaining margin.",
        above:"The nominal stack already sits above center. Assemble all three upper limits together to test for an oversized part."
      },
      slips:[
        {value:110,feedback:'This allocates the remaining half-width as if the nominal sum were centered. The stack is already 0.04 mm high.'},
        {value:140,feedback:'This is the entire permitted tolerance width. The question asks for the ± value on the third length.'},
      ],
      hint:'Start at the actual nominal stack. Calculate remaining room at each target boundary before sharing it among the tolerances.',
      solution:[
        {text:'The nominal sum is 100.04 mm. The first two lengths consume 0.090 mm of either worst-case deviation.',math:String.raw`H_{\max}=100.04+0.090+t,\qquad H_{\min}=100.04-0.090-t`},
        {text:'Both target boundaries must hold independently.',math:String.raw`t\le100.20-100.13=0.070,\qquad t\le99.95-99.80=0.150\quad(\mathrm{mm})`},
        {text:'The upper assembly limit controls. A symmetric ±70 μm tolerance is the largest one permitted by this model.'},
      ],
      check:'The resulting lower assembly extreme is 99.88 mm. Centering the third nominal at 50.00 mm would recover 40 μm of symmetric allowance.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two ideal internal holes have identical size limits and basic coordinates on different parts. The same diameter position tolerance is printed on each. One uses the maximum material condition modifier and the other applies regardless of feature size. Both actual openings grow by 0.030 mm from their smallest permitted size while staying within size limits. Datums are fixed. Which comparison is correct?',
      correct:0,
      options:[
        {text:'First hole gains 0.030 mm. Second has no change.',feedback:'For the specified internal feature the departure from the smallest size adds to the MMC position allowance. The other control stays fixed.'},
        {text:'First hole gains 0.030 mm. Second gains 0.030 mm.',feedback:'A physical opening change affects mating clearance, but the extra geometric tolerance is available only under the stated material modifier.'},
        {text:'First hole gains 0.060 mm. Second has no change.',feedback:'The input change is already a diameter difference. Doubling it again would overstate the bonus.'},
        {text:'First hole loses 0.030 mm. Second has no change.',feedback:'A larger internal opening leaves less material. The maximum material condition occurs at the smaller permitted hole diameter.'},
      ],
      hint:'Keep size and location separate. Identify which control explicitly relates a change of actual hole diameter to the allowed location zone.',
      solution:[
        {text:'Let the printed diameter allowance be T. Under the maximum material condition rule the position zone grows by the increase in hole diameter.',math:String.raw`T_1=T+0.030\ \mathrm{mm},\qquad T_2=T`},
        {text:'Both holes still need a separate size check. The available extra radial displacement for the first is only half its diametral increase.'},
      ],
      check:'Subtracting total allowed diameter tolerance from actual hole diameter leaves a constant internal boundary for the first case.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two inspection nests establish parallel vertical reference planes at y = 0 and y = 0.060 mm respectively in the same machine coordinates. Their positive y directions are identical. A feature lies at y = 18.020 mm in machine coordinates. A drawing expects 18.000 mm from the plane used in the second nest. What is the signed feature error in that nest, actual minus nominal?',
      label:'Error in second nest', unit:'mm', value:-0.04, abs:0.00005,
      slips:[
        {value:0.02,feedback:'That is the error relative to the first reference plane. The second origin is shifted toward the feature.'},
        {value:0.08,feedback:'The datum has moved toward the feature. Subtract its coordinate to obtain the relative distance.'},
      ],
      hint:'Compute the coordinate measured from the second plane first. Keep the machine coordinate and the drawing coordinate in their own frames.',
      solution:[
        {text:'The second origin lies 0.060 mm in the positive y direction. Its axes are parallel, so only translation is required.',math:String.raw`y_2=18.020-0.060=17.960\ \mathrm{mm}`},
        {text:'The feature lies short of the drawing target in that frame.',math:String.raw`e=17.960-18.000=-0.040\ \mathrm{mm}`},
      ],
      check:'The error reported in the two nests differs by exactly the offset between their origins. Verify which setup reproduces the functional contact.',
    }},
    {week:'09',task:discrete({
      kind:'number',
      prompt:'A sketch begins with two independent planar line segments, each represented by two free endpoints. The second endpoint of the first segment is made coincident with the first endpoint of the second. Both lengths are specified as positive values, and the two segments are constrained perpendicular to each other. No point or direction is attached to the sketch axes. How many continuous scalar freedoms remain away from any degenerate configuration?',
      label:'Continuous freedoms', unit:'', value:3, abs:0,
      slips:[
        {value:4,feedback:'Point coincidence imposes two scalar equations in the plane. Both coordinates of the shared endpoint must match.'},
        {value:2,feedback:'A fixed right angle controls relative orientation. The entire pair can still rotate together in the sketch plane.'},
      ],
      hint:'Start with two scalar coordinates per endpoint. Count independent scalar equations, then describe a motion for each remaining parameter.',
      solution:[
        {text:'Four independent endpoints give eight coordinates. Coincidence identifies two coordinates, the lengths supply two constraints and perpendicularity supplies one.',math:String.raw`8-2-2-1=3`},
        {text:'Choose the meeting point freely in the plane and turn the first segment to any heading. Once a side has been chosen, both free ends now follow from their lengths and the right angle.',math:String.raw`(x_{\rm joint},y_{\rm joint},\theta)`},
        {text:'The resulting rigid elbow has two free translations and a common rotation. Its possible mirror branches are discrete choices.'},
      ],
      check:'Fixing the shared point at the origin would remove two motions. One line direction would then locate the elbow up to the permitted discrete branch.',
    },{count:['freedom','freedoms','degree of freedom','degrees of freedom','DOF']})},
    {week:'10',task:{
      kind:'choice',
      prompt:'A design family contains a rectangular sliding key and two holes. A customer parameter changes only the key’s length. The first hole stays 8 mm from the left end. The second must stay 18 mm from the right end. Both lie on the midwidth line, and the corner rounds change independently. Which feature plan best preserves this behavior?',
      correct:1,
      options:[
        {text:'Keep the second hole at the original pitch from the first hole on the midwidth line.',feedback:'A fixed pitch prevents the second hole from following the right end as the key length changes.'},
        {text:'On the midwidth line, locate the first hole from the left end and the second from the right.',feedback:'Each end offset survives a length edit. Independent round edits leave the locating references intact, subject to geometric feasibility.'},
        {text:'Set the second hole’s offset from the long edge’s point of tangency with the right round.',feedback:'The tangent point can move when the round changes even if the functional end plane stays fixed.'},
        {text:'Scale the finished key about the left end to move the holes as its length changes.',feedback:'Scaling changes the hole diameters and both specified offsets as well as the length.'},
      ],
      hint:'Choose references that correspond to the functional dimensions. Ask whether altering a blend radius should change a hole location.',
      solution:[
        {text:'For length L the centers ideally have longitudinal coordinates 8 and L − 18 from the left functional end.',math:String.raw`p=(L-18)-8=L-26`},
        {text:'The pitch therefore changes with length. Use end references and a shared midwidth reference, then change a corner radius separately to check the dependency.'},
      ],
      check:'A short key can still violate the edge or hole-to-hole material requirement even with a valid feature tree. Verify geometry after the rebuild.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A guided slide carries a straight insertion pin. Before engagement, the full pin and an axial driver must fit between the bore entrance and a parallel wall. Their aligned lengths are 42.0 ± 0.2 mm and 15.0 ± 0.4 mm. They sit end to end during insertion. A bracket projecting from the wall occupies 3.0 ± 0.3 mm of that space. Maintain at least 1.50 mm additional axial clearance. Find the smallest actual wall-to-entrance distance guaranteeing this motion. No tilting, overlap or compression is possible.',
      label:'Minimum actual access distance', unit:'mm', value:62.4, abs:0, context:'length limit',
      limitFeedback:{
        below:"Line up the longest pin and driver with the largest bracket projection. The remaining opening falls short of the required extra clearance.",
        above:"More room is available than the motion requires. Add just the maximum occupied lengths and the specified free space to find the minimum opening."
      },
      slips:[
        {value:61.5,feedback:'This adds the nominal stack and clearance. All three lengths can reach their upper limits.'},
        {value:59.1,feedback:'This allows the driver and pin but omits the wall bracket projection.'},
      ],
      hint:'Sketch a single axial chain before engagement. Use the greatest size of each object occupying the gap.',
      solution:[
        {text:'The insertion tool and pin require a combined 57.6 mm at their upper limits. The wall projection can consume another 3.3 mm.',math:String.raw`L_{\rm occupied}=42.2+15.4+3.3=60.9\ \mathrm{mm}`},
        {text:'Add the specified margin beyond that maximum occupied length.',math:String.raw`G_{\min}=60.9+1.50=62.40\ \mathrm{mm}`},
      ],
      check:'At 62.40 mm actual spacing, removing the largest obstruction leaves 59.10 mm for a 57.60 mm stack and the specified 1.50 mm clearance.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'A pin at 20 °C has maximum diameter 20.000 mm, and its mating bore has minimum diameter 20.030 mm. The bore remains at 20 °C. The pin expands freely at a constant linear coefficient of 12 × 10⁻⁶ per kelvin. At least 0.010 mm diametral clearance must remain. An ideal controller holds the pin at its set temperature in steps of 0.1 °C. What is the highest setting that meets the requirement?',
      label:'Maximum pin temperature', unit:'°C', value:103.3, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Convert the allowable increase in pin diameter to a temperature rise. Add the reference temperature, then find the last passing controller setting.",
        above:"Check the controller grid as well as the clearance. The next setting above the continuous temperature bound closes too much of the gap."
      },
      slips:[
        {value:103.4,feedback:'This uses the first setting above the threshold. Calculate the diameter growth at that temperature and compare it with the available 0.020 mm.'},
        {value:.020/(20*12e-6),feedback:'This is the allowable temperature rise. The requested reading starts from 20 °C.'},
        {value:145,feedback:'That temperature consumes the entire reference gap. The specified minimum operating gap must remain.'},
      ],
      hint:'Use the difference between the initial clearance and the required final clearance as permitted diameter growth.',
      solution:[
        {text:'Pair the smallest stationary bore with the largest expanded pin at the limiting temperature. Keep the specified clearance even after the pin grows.',math:String.raw`20.030-20.000(1+\alpha\Delta T)\ge0.010\quad(\mathrm{mm})`},
        {text:'The permitted increase is 0.030 − 0.010 = 0.020 mm. Apply it to the largest pin.',math:String.raw`\Delta T_{\max}=\frac{0.020}{20.000(12\times10^{-6})}=\tfrac{250}{3}\ \mathrm K`},
        {text:'Add the allowable rise to the reference temperature.',math:String.raw`T_{\max}=\left(20+\tfrac{250}{3}\right)^\circ\mathrm C`},
        {text:'The controller accepts tenths of a degree. Its highest permissible setting is 103.3 °C.'},
      ],
      check:'At 103.3 °C the gap is 0.010008 mm. The next setting leaves 0.009984 mm. The small difference matters in this ideal model.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A rectangular face has a slight twist. In scaled coordinates its exact height is z = kxy with nonzero k. Every trace parallel to x and every trace parallel to y is individually straight. What does this establish about the entire face?',
      correct:3,
      options:[
        {text:'The sampled rows and columns are straight, so the surface is flat.',feedback:'Lines from different rows can have different slopes. Straight traces along two directions need not share a single plane.'},
        {text:'A datum-relative control is required before flatness can be defined.',feedback:'Single-surface flatness can be evaluated with a freely oriented pair of parallel planes.'},
        {text:'Zero pure second derivatives imply a flatness zone of zero width.',feedback:'The mixed variation remains. An affine plane has constant slopes in both directions, a stronger condition.'},
        {text:'The row slopes vary with y, so the surface is nonplanar.',feedback:'At fixed y the x slope is ky. Different rows tilt differently and the diagonal z = kx² is curved.'},
      ],
      hint:'Compare two distinct rows and then inspect the line y = x. Ask whether one plane can contain all the corner heights.',
      solution:[
        {text:'On the unit square the heights form a four-point coplanarity test.',math:String.raw`z(0,0)+z(1,1)=k,\qquad z(1,0)+z(0,1)=0`},
        {text:'A plane has equal opposite-corner sums. Nonzero k violates that identity even though every coordinate-parallel line is straight.'},
      ],
      check:'A nonzero twist does not by itself settle compliance with a finite tolerance. The acceptable width and extent of the surface matter.',
    }},
    {week:'13',task:discrete({
      kind:'number',
      prompt:'An inspection study models independent repeat readings with standard deviation 12 μm. A shared reference contributes a standard uncertainty of 3 μm to the reported mean, independent of repeatability and unaffected by repeat count. Use unit sensitivities, combine standard terms in quadrature, and take coverage factor k = 2. Find the least whole number of readings that brings the expanded uncertainty of the mean to at most 8 μm.',
      label:'Required readings', unit:'', value:21, abs:0,
      slips:[
        {value:9,feedback:'This meets 8 μm after expansion only if the common reference term is ignored. It does not average away.'},
        {value:20,feedback:'The real-valued bound exceeds twenty. A whole-number count must be rounded upward to satisfy the maximum.'},
      ],
      hint:'Apply the square-root-of-count reduction only to the independent readings. Divide the expanded target by k before comparing variances.',
      solution:[
        {text:'Average the readings in symbols. Each independent deviation enters with weight 1/n. The shared reference error enters n times with that weight, so its net coefficient remains one.',math:String.raw`\bar e=b+\frac1n\sum_{i=1}^n e_i,\qquad u^2(\bar e)=u_b^2+u_e^2/n`},
        {text:'The standard uncertainty target is 4 μm. Keep the reference contribution separate from the repeated measurements.',math:String.raw`2\sqrt{12^2/n+3^2}\le8\quad\Rightarrow\quad 144/n\le7`},
        {text:'The minimum count is the least integer meeting the derived lower bound.',math:String.raw`n\ge144/7\approx20.57\quad\Rightarrow\quad n_{\min}=21`},
      ],
      check:'Using 20 readings gives about 8.05 μm expanded uncertainty. With 21 the result drops to about 7.96 μm. The interpretation relies on the stated uncertainty model.',
    },{count:['reading','readings','repeat','repeats']})},
    {week:'14',task:{
      kind:'number',
      prompt:'A fixture uses a single replacement key for all base variants. At reference temperature the narrowest slot is 18.060 mm and the widest is 18.120 mm. The key will be specified at nominal width W with a symmetric ±0.010 mm manufacturing tolerance. During use each slot remains at its reference width and the key may grow by any amount from 0 to 0.020 mm. Total transverse clearance must always be at least 0.030 mm and at most 0.140 mm. Find the largest feasible nominal W. Ignore angular and form errors.',
      label:'Largest common key width', unit:'mm', value:18, abs:0, context:'length limit',
      limitFeedback:{
        below:"The narrow slot limits the largest key. Check that end with maximum growth, then test the cold, narrowest key for excess play in the wide slot.",
        above:"The hot key at its upper manufacturing limit leaves too little clearance in the narrow slot. Count thermal growth and the width tolerance together."
      },
      slips:[
        {value:18.02,feedback:'At this width the reference fit covers the lower clearance, but key growth can consume part of that margin.'},
        {value:17.99,feedback:'This is the smallest feasible nominal width from the maximum-clearance requirement. The requested limit is the other end of the range.'},
      ],
      hint:'Test the narrowest hot fit and widest cold fit independently. Translate each into a limit on nominal key width.',
      solution:[
        {text:'Write the clearance for any base as slot width minus the actual key width including growth. More growth threatens the lower clearance limit. No growth threatens the upper one.',math:String.raw`C=S-(W+e+g),\quad |e|\le0.010,\quad 0\le g\le0.020\quad(\mathrm{mm})`},
        {text:'Minimum clearance occurs with the narrowest slot and largest key after growth.',math:String.raw`18.060-(W+0.010+0.020)\ge0.030\quad\Rightarrow\quad W\le18.000`},
        {text:'Maximum clearance occurs with the widest slot and the smallest cold key.',math:String.raw`18.120-(W-0.010)\le0.140\quad\Rightarrow\quad W\ge17.990`},
        {text:'Both limits can be met. The largest common nominal width is 18.000 mm.'},
      ],
      check:'At the chosen width the total clearance can range from 0.030 to 0.130 mm. The hot narrow fit has zero spare margin beyond its requirement.',
    }},
  ],
} satisfies Assessment
