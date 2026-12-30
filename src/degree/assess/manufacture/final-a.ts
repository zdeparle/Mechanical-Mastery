import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Manufacturing processes · Final A', minutes:160,
  description:'Trace a component from a shrinking blank through joining, location and inspection. Decide how capability and flow affect a release decision under the stated criteria.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A formed thermoplastic shell uses an initial sheet area of 420 cm² and thickness 2.4 mm. After forming, 60 cm² of the original sheet remains as a flat flange of unchanged thickness. The rest forms a shell with mid-surface area 540 cm². Assume constant density and no material loss. Find the area-weighted mean thickness of the formed region only.',
      label:'Mean shell thickness', unit:'mm', value:1.6, abs:0.002,
      slips:[
        {value:1.68,feedback:'That averages over the flange and formed surfaces together. Exclude the unchanged flange.'},
        {value:420*2.4/540,feedback:'The flange still contains some of the original sheet volume.'},
      ],
      hint:'Separate the volume that remains in the flat flange from the material drawn into the shell.',
      solution:[
        {text:'The sheet contributing to the formed region originally covered 360 cm².',math:String.raw`V_{\rm formed}=(420-60)(0.24)=86.4\ \mathrm{cm^3}`},
        {text:'Divide by the final formed area to obtain mean thickness and convert centimeters to millimeters.',math:String.raw`\bar h=86.4/540=0.160\ \mathrm{cm}=1.60\ \mathrm{mm}`},
      ],
      check:'Volume conservation fixes the mean. It leaves the minimum thickness near a corner unknown.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Two additive build orientations satisfy the same envelope and layer-count limit. A tensile coupon tested parallel to the layers shows acceptable strength. In the first orientation the critical bracket load acts mainly across the layers, while in the second it acts mainly in the layer plane. Which next check best addresses the outstanding strength evidence?',
      correct:2,
      options:[
        {text:'Use the matching nominal grade to approve the faster build.',feedback:'A shared grade alone cannot establish directional strength after processing.'},
        {text:'Scale the measured coupon strength by the ratio of build heights.',feedback:'No supplied material model relates strength to that ratio.'},
        {text:'Test the critical load directions with representative processing.',feedback:'This follows the orientation that matters at the load path and preserves the process conditions.'},
        {text:'Use support counts to infer strength across the layers.',feedback:'Support area informs access and build costs. It does not measure interlayer strength.'},
      ],
      hint:'Identify which material direction the existing coupon actually loaded.',
      solution:[
        {text:'A coupon loaded within layers directly tests a different direction from a tensile stress opening layer interfaces.'},
        {text:'Document orientation at the critical section, relevant local geometry and postprocessing. Obtain matching evidence for each proposed load path before comparing performance.'},
      ],
      check:'Even matched uniaxial data may need further evidence where the component experiences stress concentration or multiaxial loading.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'In an idealized bonded bracket, two equal adhesive strips share a centered in-plane force of 12.0 kN equally. Each strip is 18 mm wide. Two end zones totaling 8 mm per strip are excluded from effective bonded length. The supplied permissible uniform average shear for this classroom calculation is 5.0 MPa. Find the minimum physical length of each strip. Ignore peel and edge concentrations in this model.',
      label:'Minimum strip length', unit:'mm', value:6000/(18*5)+8, abs:0.01,
      slips:[
        {value:6000/(18*5),feedback:'That is the effective bonded length. Add the 8 mm of excluded end zones to recover the physical strip length.'},
        {value:12000/(18*5)+8,feedback:'Under the stated symmetry each strip carries half the total force.'},
      ],
      hint:'Find the required effective area per strip before accounting for unusable ends.',
      solution:[
        {text:'One strip carries 6000 N. With 5 N/mm² average shear it needs 1200 mm² of effective area.',math:String.raw`18(L-8)\ge6000/5`},
        {text:'Solve for physical length including excluded zones.',math:String.raw`L_{\min}=8+1200/18=74.667\ \mathrm{mm}`},
      ],
      check:'The nominal average check says nothing about peel resistance or end effects. Those need separate evidence for an actual joint.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A fixture locates a long bar on two pads 240 mm apart. With the left pad as the height datum, the right pad sits 0.036 mm higher. The rigid bar follows the pads with both in contact. Find the signed height error at a feature 400 mm to the right of the left pad along the same horizontal baseline, using small-angle geometry. Positive means higher.',
      label:'Feature height error', unit:'μm', value:60, abs:0.02,
      slips:[
        {value:36,feedback:'The feature is beyond the right pad. Extend the tilted reference line beyond the pad span.'},
        {value:24,feedback:'That is only the extra rise beyond the right pad. Reference the total rise to the left pad.'},
      ],
      hint:'Find the slope of the seated bar, then extrapolate to the feature station.',
      solution:[
        {text:'The pad mismatch tilts the fixture reference by approximately 150 μrad.',math:String.raw`\theta\simeq0.036/240=0.00015\ \mathrm{rad}`},
        {text:'The feature is 160 mm beyond the high pad. Extrapolate the same positive slope over that overhang. It contributes an additional 24 μm on top of the 36 μm at the right pad.',math:String.raw`\Delta z_{\rm beyond}=36\,\frac{400-240}{240}=24\ \mu\mathrm m`},
        {text:'Multiply the slope by the full distance from the zero-height pad.',math:String.raw`e_z=(0.00015)(400)=0.060\ \mathrm{mm}=60\ \mathrm{\mu m}`},
      ],
      check:'The left pad has zero error and the right has 36 μm in this convention. The extrapolated value should exceed both.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A cast boss must be machined to an outside diameter about a bore axis established later. The drawing controls the outside diameter relative to that axis. A supplier reports only a distribution of raw boss diameters. Which additional observation is most directly needed to establish guaranteed cleanup on the limiting side?',
      correct:1,
      options:[
        {text:'The average mass of the complete casting with its boss.',feedback:'Overall mass need not locate material about the future bore axis.'},
        {text:'The smallest raw radius about the finished bore axis.',feedback:'This bounds the actual material available at the limiting location.'},
        {text:'The average tool life on a concentric test bar.',feedback:'Tool life can affect scheduling and drift, but it cannot establish where raw material exists.'},
        {text:'A tighter interval for the mean raw boss diameter.',feedback:'A mean diameter still cannot bound the side with least stock after datum transfer.'},
      ],
      hint:'Consider two parts with equal boss diameters but different offsets from the future bore axis.',
      solution:[
        {text:'For ideal circles with center offset e the raw radius available on the limiting side is reduced by e.',math:String.raw`r_{\min}=D_{\rm raw}/2-e`},
        {text:'Compare that minimum radial envelope with the largest required final radius and cleanup allowance.',math:String.raw`r_{\min}\ge R_{\rm final,max}+a_{\rm cleanup}`},
      ],
      check:'A raw boss of adequate diameter can still fail locally if the final axis lies close to its boundary.',
    }},
    {week:'12',task:{
      kind:'number',unitWords:'v1',
      prompt:'For a stable process producing normally distributed dimensions, specification limits are 49.85 and 50.15 mm. Within-subgroup standard deviation is 0.025 mm. Assume it stays fixed. How far may the process mean move in either direction from 50.00 mm while keeping Cpk at least 1.40? Report the magnitude in micrometers.',
      label:'Maximum mean offset', unit:'μm', value:45, abs:0, context:'length limit',
      limitFeedback:{
        below:"This offset leaves more than the required margin to the nearer limit. Move the mean farther until that margin sets the minimum capability index.",
        above:"The nearer limit lacks the required clearance. Subtract the offset from half the tolerance span and check the resulting capability index."
      },
      slips:[
        {value:105,feedback:'That is the required distance to the nearer specification limit. The question asks for the remaining room for mean offset.'},
        {value:150,feedback:'A mean at a specification limit gives zero capability to that side. Reserve the required dispersion margin.'},
      ],
      hint:'Write distance to the nearer specification as half the tolerance width minus the offset.',
      solution:[
        {text:'With absolute mean offset d, the limiting distance is 0.15 − d in millimeters.',math:String.raw`C_{pk}=\frac{0.15-d}{3(0.025)}\ge1.40`},
        {text:'Subtract the required distance from the half-width.',math:String.raw`d_{\max}=0.15-1.40(0.075)=0.045\ \mathrm{mm}`},
        {text:'Convert the permitted offset to micrometres. As a check, move the mean toward the upper limit by this amount and compare the remaining gap with the required multiple of the process spread.',math:String.raw`d_{\max}=45\ \mu\mathrm m,\quad 50.15-50.045=0.105\ \mathrm{mm}=4.2\sigma`},
      ],
      check:'At the limit the closer side is 4.2 standard deviations away. Recentering would restore Cpk to 2.0 at the same spread.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A feed reservoir initially contains 1.80 kg of liquid. In the supplied mass model, only 65% of this amount can reach the casting before the path closes. The freezing region requires additional feed equal to 4.5% of its own initial mass. Neglect all other sources. What is the largest region mass supportable by this budget?',
      label:'Maximum region mass', unit:'kg', value:26, abs:0, context:'specified limit',
      limitFeedback:{
        below:"This region would leave some reachable liquid unused. Increase its mass until the feed demand equals the usable part of the reservoir.",
        above:"The region demands more feed than can reach it. Apply the usable fraction to the reservoir and the feed fraction to the region, then compare the two masses."
      },
      slips:[
        {value:40,feedback:'The full reservoir is not transferable before the feed path closes. Use its deliverable fraction.'},
        {value:14,feedback:'This corresponds to the fraction trapped in the reservoir. Use the 65% available for feeding.'},
      ],
      hint:'Compare the deliverable mass with the mass deficit, both on the same time boundary.',
      solution:[
        {text:'The transferable part is the fraction reaching the region through the available path.',math:String.raw`m_{\rm available}=0.65(1.80)=1.17\ \mathrm{kg}`},
        {text:'The required feed mass rises with initial region mass M.',math:String.raw`0.045M\le1.17\quad\Rightarrow\quad M\le26.0\ \mathrm{kg}`},
      ],
      check:'This is a mass ceiling under the stipulated delivery fraction. It does not prove the fraction is attainable in a different geometry.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'At a rework cell a stable daily report shows 80 unique pieces leave the rework area each hour and the time-averaged inventory is 24 unique pieces, including those awaiting service. Some pieces revisit a bench before leaving. What duration does Little’s law estimate from these figures?',
      correct:3,
      options:[
        {text:'18 minutes of bench labor per visit',feedback:'The count is by unique pieces across the area boundary. It does not count service visits or separate labor time.'},
        {text:'3.33 minutes waiting before the first visit',feedback:'The reciprocal reverses units, and the inventory includes service as well as waiting.'},
        {text:'18 minutes from original factory release to final shipment',feedback:'The given inventory and throughput cover the rework area alone.'},
        {text:'18 minutes inside rework per departing piece',feedback:'Inventory divided by throughput gives elapsed time for the population counted at that boundary.'},
      ],
      hint:'Keep the boundary and the unit of flow identical for the inventory and throughput terms.',
      solution:[
        {text:'The inventory includes every piece present within the stated area, whether waiting or undergoing service.',math:String.raw`W=L/\lambda=24/80=0.30\ \mathrm h`},
        {text:'Convert the total residence time to minutes. Multiple bench visits contribute to the same elapsed interval.',math:String.raw`W=0.30(60)=18\ \mathrm{min}`},
      ],
      check:'A separate count of visits and a service-time record would be needed to estimate bench labor per visit.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A virtual press stroke has the measured load values below. Load is piecewise linear in tool travel between readings. The drive delivers 75% of consumed energy to the workpiece over this stroke. Neglect other consumption. Find the input energy for one stroke.',
      math:String.raw`\begin{array}{c|rrrr}x\ (\mathrm{mm})&0&4&10&12\\\hline F\ (\mathrm{kN})&0&90&150&120\end{array}`,
      label:'Drive input energy', unit:'kJ', value:1.56, abs:0.003,
      slips:[
        {value:1.17,feedback:'That is the area under the workpiece force curve. The drive consumes more energy because of the stated efficiency.'},
        {value:2.4,feedback:'That assumes peak force persists over all 12 mm. Integrate the measured piecewise-linear history.'},
      ],
      hint:'Integrate by trapezoids with their actual travel widths.',
      solution:[
        {text:'Each kN·mm contributes one joule. The intervals have widths 4, 6 and 2 mm.',math:String.raw`W=4(45)+6(120)+2(135)=1170\ \mathrm J`},
        {text:'Divide mechanical work by the energy transfer efficiency.',math:String.raw`E_{\rm in}=1.170/0.75=1.560\ \mathrm{kJ}`},
      ],
      check:'The actual mechanical work lies below the peak-force rectangle of 1.8 kJ.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A release rule requires acceptable part measurements, a stable production record and demonstrated cleanup stock at every location. A pilot lot passes all final dimension checks and stable reference checks. One approved blank configuration can leave negative cleanup stock at a tolerance extreme. Which decision follows from these requirements?',
      correct:0,
      options:[
        {text:'Hold that configuration until cleanup stock is assured at every location.',feedback:'Passing pilot dimensions cannot remove a geometric counterexample within the approved input range.'},
        {text:'Release every configuration because the pilot samples passed final inspection.',feedback:'The independent stock requirement applies to the entire approved blank envelope.'},
        {text:'Replace the stock requirement with a tighter control chart on finished dimensions.',feedback:'Process monitoring cannot create missing material. A change of release criteria would require separate authorization.'},
        {text:'Release the configuration because reference checks were stable.',feedback:'Reference checks address measurement behavior. They do not prove raw material coverage.'},
      ],
      hint:'Treat the requirements as a logical conjunction. Identify whether a single approved configuration disproves any guarantee.',
      solution:[
        {text:'A negative stock margin at one permitted extreme contradicts the required lower bound. Observations elsewhere in the input range cannot make that point disappear.'},
        {text:'Constrain the incoming blank or change the route, verify the corrected worst-case allowance and then reassess the remaining release conditions.'},
      ],
      check:'The evidence can support specific measured parts even when it falls short of release for the full production envelope.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A virtual bend coupon has two finished straight tangent lengths totaling 88.0 mm. Its measured developed length was 94.6 mm before bending. The bend turns through 90°, with inside radius 3.0 mm and thickness 2.50 mm. Infer the dimensionless neutral-axis factor K measured from the inside using the supplied tangent-length model.',
      math:String.raw`L=L_{\rm straight}+\theta(R_i+Kt)`,
      label:'Neutral-axis factor', unit:'', value:(6.6*2/Math.PI-3)/2.5, abs:0.001,
      slips:[
        {value:6.6*2/Math.PI,feedback:'This is the neutral radius in millimeters. Convert to the fractional depth through the sheet.'},
        {value:(6.6*2/Math.PI-3),feedback:'This is the distance from the inside surface in millimeters. Divide by the thickness.'},
      ],
      hint:'Subtract the two straight portions to isolate bend allowance.',
      solution:[
        {text:'The 6.6 mm remainder lies on a neutral arc of angle π/2.',math:String.raw`R_n=6.6/(\pi/2)=4.2017\ \mathrm{mm}`},
        {text:'Measure neutral depth from the inside radius and express it relative to sheet thickness.',math:String.raw`K=(4.2017-3.0)/2.50=0.4807`},
      ],
      check:'The reconstructed neutral radius lies between inside and outside radii. The inferred factor is specific to these trial conditions.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A molded part has a thin skin of 1.8 mm and a boss with an effective cooling thickness of 3.6 mm. The process model makes local cooling time proportional to thickness squared at unchanged material and temperatures. A proposal reduces only the skin thickness by 10%. The slowest region controls ejection. What does this model predict?',
      correct:2,
      options:[
        {text:'The skin and boss each need 19% less cooling time.',feedback:'Only the skin thickness changes. Its local cooling ratio is 0.9².'},
        {text:'The boss needs twice the original skin cooling time.',feedback:'The thickness ratio enters squared. The original boss cooling time is four times the skin time.'},
        {text:'The unchanged boss time still sets the ejection time.',feedback:'Reducing a noncontrolling local time leaves the maximum unchanged.'},
        {text:'The thinner skin now controls ejection as its surface cools first.',feedback:'The stated model assigns control to the largest cooling time. A thinner skin reduces that time further.'},
      ],
      hint:'Compare the maximum of the two local times before and after the change.',
      solution:[
        {text:'Take the original skin time as one unit. The boss needs four units.',math:String.raw`t_{b}/t_s=(3.6/1.8)^2=4`},
        {text:'The revised skin needs 0.81 units while the boss still needs four.',math:String.raw`\max(0.81,4)=4`},
      ],
      check:'Changing the boss heat path or effective thickness would alter the controlling term in this simplified model.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A virtual orthogonal cutting trial has uncut thickness 0.24 mm, chip thickness 0.40 mm and positive rake angle 12°. Assume a single shear plane and uniform chip geometry. Find the acute shear angle in degrees using the supplied geometric relation.',
      math:String.raw`r=t_0/t_c,\qquad \tan\phi=\frac{r\cos\alpha}{1-r\sin\alpha}`,
      label:'Shear angle', unit:'°', value:Math.atan(.6*Math.cos(Math.PI/15)/(1-.6*Math.sin(Math.PI/15)))*180/Math.PI, abs:0.03,
      slips:[
        {value:Math.atan(.6)*180/Math.PI,feedback:'That sets the rake angle to zero. Include both trigonometric factors.'},
        {value:Math.atan(.6*Math.cos(Math.PI/15)/(1+.6*Math.sin(Math.PI/15)))*180/Math.PI,feedback:'The denominator uses one minus the signed sine term in this positive-rake convention.'},
      ],
      hint:'Form chip ratio as incoming thickness divided by measured chip thickness. Check the trigonometric mode.',
      solution:[
        {text:'The measured ratio is 0.60 and the denominator is positive.',math:String.raw`\tan\phi=\frac{0.60\cos12^\circ}{1-0.60\sin12^\circ}=0.6705`},
        {text:'Take the inverse tangent in the specified acute range.',math:String.raw`\phi\approx33.84^\circ`},
      ],
      check:'The positive rake gives a larger angle than the zero-rake estimate of about 31° at this chip ratio.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A sintered bushing is formed from material with fully dense density 7.80 g/cm³. Its final dry mass is 140.4 g and the geometrical volume of material including pores is 20.0 cm³ after subtracting the through-hole. Assume all density reduction comes from pores with negligible mass. Find the final porosity by volume.',
      label:'Porosity', unit:'%', value:10, abs:0.01,
      slips:[
        {value:90,feedback:'That is relative density, the solid volume fraction. Take the complement.'},
        {value:100*2/18,feedback:'Use the total volume including pores as the denominator.'},
      ],
      hint:'Divide mass by fully dense density to find solid material volume.',
      solution:[
        {text:'The mass corresponds to 18.0 cm³ of fully dense material.',math:String.raw`V_s=140.4/7.80=18.0\ \mathrm{cm^3}`},
        {text:'The remaining two cubic centimeters within the wall are pore volume.',math:'P=\\frac{20-18}{20}=0.100=10.0\\%'},
      ],
      check:'The bulk density is 7.02 g/cm³, exactly 90% of the fully dense value.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A milling program keeps commanded feed per tooth, tooth count, width and depth unchanged while doubling spindle speed. Spindle speed reaches its command but actual table speed stops at 1.5 times the original rate. What happens to actual feed per tooth and engaged removal rate?',
      correct:3,
      options:[
        {text:'Feed per tooth reaches 200% and removal rate reaches 200%.',feedback:'Removal follows the clamped table speed and feed per tooth involves the actual spindle speed.'},
        {text:'Feed per tooth stays at 100% and removal rate reaches 200%.',feedback:'That requires the table to double its speed. It reaches the ceiling first.'},
        {text:'Feed per tooth falls to 50% and removal rate stays at 100%.',feedback:'The table still advances 50% faster than before.'},
        {text:'Feed per tooth falls to 75% and removal rate reaches 150%.',feedback:'The new feed ratio is 1.5/2. The removed cross section is unchanged.'},
      ],
      hint:'Express both outputs using actual table and spindle speeds after limiting.',
      solution:[
        {text:'With z teeth, actual feed per tooth is table speed divided by zn.',math:String.raw`f_z'/f_z=1.5/2=0.75`},
        {text:'The engaged volume rate is cut area times table speed.',math:String.raw`Q'/Q=1.5`},
      ],
      check:'A process model holding feed per tooth fixed despite clamping would misstate actual chip load.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Two longitudinal seams on an idealized panel are 180 mm apart. On release the upper seam shortens 0.24 mm more than the lower. Use a small-angle model in which the differential shortening rotates the end section by that difference divided by seam spacing. A reference point lies 600 mm from the rotation axis. Measure its transverse shift along the initial tangent to its circular motion. Ignoring translation and other distortions, estimate the magnitude of its transverse shift.',
      label:'Transverse shift', unit:'mm', value:0.8, abs:0.001,
      slips:[
        {value:0.24,feedback:'The seam difference sets the rotation through the seam spacing. The point has a different lever arm.'},
        {value:.24/180,feedback:'That is the small rotation in radians. Multiply by the point radius for displacement.'},
      ],
      hint:'Turn differential contraction into an angle before applying it to the inspection point.',
      solution:[
        {text:'The prescribed compatibility model gives a small end-section rotation.',math:String.raw`|\theta|\simeq0.24/180=1.333\times10^{-3}\ \mathrm{rad}`},
        {text:'A point at radius r has tangential displacement r sin θ. The assigned rotation is just over a milliradian, so the tangent displacement is very close to the arc length. Use the magnitude because the requested shift is unsigned.',math:String.raw`|e|=r|\sin\theta|\approx r|\theta|`},
        {text:'Scale that angle by the distance to the feature.',math:String.raw`|e|\simeq600|\theta|=0.800\ \mathrm{mm}`},
      ],
      check:'Equal shortening of both seams would remove this rotational contribution even if common contraction remained.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Two matched virtual wear trials reach the same criterion in 64 and 8 cutting minutes at speeds of 150 and 225 m/min respectively. Fit the Taylor exponent n in VTⁿ = C for these conditions.',
      label:'Taylor exponent', unit:'', value:Math.log(1.5)/Math.log(8), abs:0.0006,
      slips:[
        {value:Math.log(8)/Math.log(1.5),feedback:'The unknown exponent multiplies the logarithm of the life ratio. Check which logarithm belongs in the denominator.'},
        {value:-Math.log(1.5)/Math.log(8),feedback:'Pair the faster speed with its shorter life. A positive exponent gives decreasing life as speed increases.'},
      ],
      hint:'Eliminate C by setting the two speed–life products equal.',
      solution:[
        {text:'Using the exact life ratio isolates the exponent.',math:String.raw`150(64)^n=225(8)^n\quad\Rightarrow\quad8^n=1.5`},
        {text:'Take logarithms with the same base.',math:String.raw`n=\ln(1.5)/\ln8=0.19499`},
      ],
      check:'Raising the life ratio to this exponent reproduces the 1.5 speed ratio. Extrapolation beyond the two trials needs separate evidence.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A bore specification is 30.000 to 30.030 mm inclusive. A corrected result is 30.028 mm with a bounded error of ±0.004 mm. The agreed rule accepts only when the entire possible interval lies in specification and rejects only when it is disjoint. What follows for this part?',
      correct:1,
      options:[
        {text:'Accept on the corrected reading inside the limits.',feedback:'Acceptance requires the upper endpoint to stay inside as well.'},
        {text:'Withhold judgment on an interval crossing the upper limit.',feedback:'The interval contains both permissible and oversize values.'},
        {text:'Reject on the possible oversize at the upper endpoint.',feedback:'A possible nonconforming value is insufficient for rejection under the specified disjointness rule.'},
        {text:'Reject by comparing the error bound with the deviation from nominal.',feedback:'The decision compares the interval to both specification limits. Its distance from a nominal target is not the stated test.'},
      ],
      hint:'Write the lower and upper possible dimensions before applying either condition.',
      solution:[
        {text:'Expand the corrected reading by the bounded error.',math:String.raw`I=[30.024,\ 30.032]\ \mathrm{mm}`},
        {text:'The overlap is nonempty, and part of the possible interval lies above the upper limit.',math:String.raw`I\cap S=[30.024,\ 30.030]\ \mathrm{mm},\qquad I\not\subset S`},
      ],
      check:'An error bound no larger than 0.002 mm at the unchanged center would satisfy this acceptance rule.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A shop quotes all charges in cost units. An order starts exactly 1000 parts. Initial processing costs 6 per start and setup costs 1200 for the run. Of the starts, 880 are accepted immediately, 90 are reworked at 4 each and 30 are scrapped immediately. Rework recovers 72 parts and the rest are scrapped. There is no salvage credit. What is cost per accepted part in the same currency?',
      label:'Cost per accepted part', unit:'cost units/part', value:7560/952, abs:0.005,
      slips:[
        {value:7.56,feedback:'That divides by all starts, including the pieces lost to scrap.'},
        {value:7560/880,feedback:'The 72 recovered parts count toward good output as well as the initial 880.'},
      ],
      hint:'Compute the cost and accepted quantity separately, each across the entire order.',
      solution:[
        {text:'Setup, all starts and all rework attempts contribute to order cost.',math:String.raw`C=1200+1000(6)+90(4)=7560`},
        {text:'Only immediate passes and successful recoveries enter accepted output.',math:String.raw`c_{\rm good}=7560/(880+72)=7.9412`},
      ],
      check:'The 952 accepted pieces plus 30 immediate and 18 rework scrap pieces reconcile to 1000 starts.',
    }},
    {week:'14',task:discrete({
      kind:'number',
      prompt:'A pilot for a machined guide has independent binary inspection outcomes at a constant unknown defect fraction. The release screen requires the one-sided upper bound after zero defects to be no more than 2.0%. Using the supplied formula, find the smallest whole number of inspected units that can meet this screen with zero defects.',
      math:String.raw`p_{\rm upper}=1-0.05^{1/n}`,
      label:'Minimum pilot count', unit:'', value:149, abs:0.01,
      slips:[
        {value:148,feedback:'Check the inequality at 148. A required lower bound on sample size must be rounded upward.'},
        {value:150,feedback:'The approximation 3/n gives a nearby conservative count. Use the exact supplied bound for the smallest integer.'},
      ],
      hint:'Take logarithms of the probability of observing a clean run at the limiting defect fraction.',
      solution:[
        {text:'A defect fraction of 0.02 must give probability at most 0.05 of zero defects in n units.',math:String.raw`(0.98)^n\le0.05\quad\Rightarrow\quad n\ge\ln(0.05)/\ln(0.98)`},
        {text:'Both logarithms are negative. Round the lower bound upward.',math:String.raw`n_{\min}=\lceil148.284\rceil=149`},
      ],
      check:'At 148 units the clean-run probability at 2% defects remains above 0.05. This calculation assumes independence and a common defect fraction.',
    },{count:['unit','units','part','parts','sample','samples']})},
  ],
} satisfies Assessment
