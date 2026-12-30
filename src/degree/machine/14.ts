import figures from '../figures/machine/14'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Design review of a reversing carriage',
  question:'Can a reversing carriage meet a new payload request without changing its drive, guide preload or service plan?',
  goals:['Build one consistent set of interface loads from a motion requirement.','Close component checks for speed, torque, spring life, joint slip and bearing exposure.','Issue a design recommendation with traceable limits and a plan to resolve remaining uncertainty.'],
  needs:['Acceleration profiles, RMS torque and gear ratio','Spring stress and clamped interface friction','Bearing rating life and fit verification'],
  workshop:'08-01',
  sections:[
    {title:'Freeze one coherent configuration',steps:[
        {text:'Give each model a common set of operating states. For an indexing carriage use acceleration, cruise, braking, the stationary operation and the return. Define the sign of positive travel once. Reverse both velocity and the direction of guide resistance for the return.'},
        {text:'For each transition between components, identify the action transmitted on either side. For a translating load and a belt pulley the difference of the span tensions drives the carriage. The vector sum of forces exerted on the pulley loads the shaft. Include the pulley inertia when calculating motor torque.'},
        {text:'A candidate gear ratio changes peak motor speed, rotor energy and available braking margin. It leaves the required force history of a prescribed ideal carriage motion unchanged. Record the variables the ratio actually influences before ranking changes.'},
      ]},
    {title:'Preserve dependencies through the calculation',steps:[
        {text:'For a translating mass m, resistance magnitude R, pulley radius r and inertia Jₚ, compute the accelerating torque at the pulley from signed acceleration a and velocity v during motion. The reducer is ideal here, with g motor revolutions per pulley revolution.',math:String.raw`T_p=r[ma+R\,\operatorname{sgn}(v)]+J_p\frac{a}{r},\qquad T_m=\frac{T_p}{g}+J_mg\frac{a}{r}`},
        {text:'The signed force history also identifies the maximum load difference between belt spans. If a tensioning model maintains a constant sum S, the lowest tension follows from the largest difference magnitude. An impossible negative result signals loss of the assumed tensile load path.',math:String.raw`T_{\rm low}=\frac{S-|\Delta T|}{2}`},
        {text:'Distinguish stresses repeated within one build from variation across builds. A probe spring sees one installed compression and a repeated stroke. A bolted mount sees one retained preload and repeated duty loads. Use the sensitive end of each input interval for each individual screen.'},
      ]},
    {title:'Can extra belt tension cure slip without overloading the shaft?',steps:[
      {text:'An ideal tensioner holds the total span force S constant while a carriage demands up to 140 N of tension difference in either direction. Both spans pull toward the same side of a centered pulley. Each simple bearing may carry 205 N radially in this exercise. Ignore other loads.'},
      {text:'A supplied flat-belt model limits the ratio of larger to smaller tension to 2.0. The low span must remain in tension. Express the traction constraint using the largest absolute difference.',
        math:'\\frac{S+140}{S-140}\\le2,\\qquad S>140\\ \\mathrm N'},
      {text:'Traction requires at least 420 N total. Equal bearing reactions limit S to 410 N. Raising pretension alone cannot close the gap. At the traction boundary the span forces are 280 and 140 N, giving 210 N per bearing.'},
      {text:'If a revised wrap can support a verified ratio of 2.2, the required sum drops to 1120/3 N. At S = 390 N the spans carry 265 and 125 N and each bearing carries 195 N. Reversal exchanges the spans. The new wrap must still preserve the assumed pull directions or the bearing calculation changes.'}
    ]},
    {title:'Write the decision so another engineer can challenge it',steps:[
        {text:'State what passed under the model, what failed and what still needs evidence. A zero predicted reserve is particularly sensitive to rounding, load sharing, friction assumptions and measurement limits. Avoid treating several equalities as an independent reliability calculation.'},
        {text:'Specify a test sequence that spans the relevant states. For a reversal, record motor angle, output displacement and relative motion across any friction joint at common times. At dwell, measure seating force and the actual endpoint location under the working load.'},
        {text:'When the payload changes, reconstruct the affected load path. If an ideal tensioner keeps the sum constant, the simplified shaft reaction may remain unchanged. That conclusion relies on the tensioner maintaining its behavior under the new acceleration pulse.'},
      ]},
  ],
  worked:[
    {title:'Separate pulley force, shaft torque and bearing load',prompt:'Two parallel belt spans pull a motor-driven pulley toward the same side with a combined 500 N. The pulley drives a carriage that needs a 100 N tension difference during acceleration. Pulley radius is 30 mm and inertia is 0.002 kg·m². Find the span forces and the required shaft torque for angular acceleration 150 rad/s². Neglect bearing drag.',
      steps:[
        {text:'Solve the sum and difference equations. The tight and slack sides carry 300 and 200 N.'},
        {text:'The belt consumes 100(0.030) = 3.0 N·m. An additional 0.002(150) = 0.30 N·m accelerates the pulley, giving 3.30 N·m total.'},
        {text:'With exactly parallel pulls and a centered pulley, symmetric ideal bearings each react 250 N transversely. The drive transmits a pure torque at its coupling in this idealization.'},
      ],check:'A calculation using 3.30/0.030 would assign the pulley inertia to the belt and overstate the tension difference by 10 N.'},
    {title:'Test the meaning of a contact margin',prompt:'A mounting plate relies on a single friction interface. Two equal bolts each retain 1.4 kN and C = 0.25. Concurrent total separating force is 0.8 kN shared equally. The interface transmits 0.40 kN shear. Compare μ = 0.20 and 0.17.',
      steps:[
        {text:'The remaining clamp is 2(1.4) − 0.75(0.8) = 2.20 kN.'},
        {text:'The friction limits are 0.440 and 0.374 kN. The lower coefficient causes failure of the no-slip screen.'},
        {text:'The threshold coefficient is 0.40/2.20 ≈ 0.182. An assumed value of 0.20 needs evidence under representative surface conditions.'},
      ],check:'The bolt tension and contact status are unchanged in the model. A new friction estimate alone changes the positioning assessment.'},
    {
      title:"Which pulley clears the speed and torque limits together?",
      prompt:"An inspection carriage of 9 kg accelerates at 4 m/s² against 6 N resistance up to 0.60 m/s. A direct-drive drum and rotor have combined inertia 0.004 kg·m² for every candidate radius. Assume no slip and neglect other losses. Available radii are 20, 24 and 28 mm. The drive supplies up to 1.70 N·m through 26 rad/s. Which radius clears this acceleration phase?",
      steps:[
        {text:"Keep the translation fixed. The required belt force is 42 N. A smaller drum reduces the torque from that force while increasing angular acceleration.",math:"T=(ma+F_r)r+\\frac{Ja}{r}=42r+\\frac{0.016}{r}\\quad(r\\ \\mathrm{in\\ m})"},
        {text:"At the final speed the drum radius must reach 23.08 mm to the precision shown. The 20 mm choice needs 30 rad/s, outside the drive range.",math:"r\\ge\\frac{0.60}{26}\\ \\mathrm m"},
        {text:"Evaluate both remaining radii in meters. The larger drum asks for more torque than the drive supplies. The 24 mm choice reaches only 25 rad/s and passes both checks.",math:"T_{24}\\approx1.675\\ \\mathrm{N\\,m},\\qquad T_{28}\\approx1.747\\ \\mathrm{N\\,m}"},
      ],
      check:"The minimum torque occurs when the two terms balance, at r ≈ 19.52 mm. That appealing optimum misses the speed requirement. Braking and thermal duty remain separate checks.",
    },
  ],
  practice:[
    {kind:'number',label:'Lower span tension',unit:'N',value:155,abs:0.1,slips:[
        {value:310,feedback:'Subtracting the difference from the sum leaves twice the smaller tension.'},
      ],prompt:'A drive maintains the sum of its two belt tensions at 420 N. During braking the required force difference has magnitude 110 N. Find the lower span tension.',hint:'Use the sum and difference equations even when the high-tension side changes on reversal.',
      solution:[
        {text:'Let the smaller tension be t. The two forces are t and t + 110.'},
        {text:'Solving 2t + 110 = 420 gives 155 N.'},
      ],check:'The opposite tension is 265 N and the sum is 420 N.'},
    {kind:'number',label:'Motor speed magnitude',unit:'rad/s',value:90,abs:0.02,slips:[
        {value:10,feedback:'This divides by the reduction. The motor turns more often than the pulley.'},
      ],prompt:'A belt travels at 0.60 m/s on a pulley of radius 20 mm. The reduction is three motor turns per pulley turn. Find the motor angular speed magnitude with no slip.',hint:'Find pulley angular speed first and apply the stated reduction.',
      solution:[
        {text:'The pulley turns at 0.60/0.020 = 30 rad/s.'},
        {text:'The motor therefore reaches 3(30) = 90 rad/s.'},
      ],check:'At that speed, dividing by three and multiplying by 20 mm recovers 600 mm/s.'},
    {kind:'choice',correct:1,options:[
        {text:'Repeat the encoder counts over the same reversal cycles.',feedback:'A repeated motor count already coexists with a downstream shift.'},
        {text:'Vary reversal load and track joint slip and clamp force.',feedback:'This tests whether the shift starts near a load-dependent friction threshold.'},
        {text:'Compare winding resistance with and without the payload.',feedback:'It provides limited evidence about a localized mechanical shift at the mount.'},
      ],prompt:'A stage repeats commanded stops with a changed payload at fixed temperature. Motor angle repeats, but an indicator across a mounting joint shows a permanent shift after reversal. Which test best investigates a possible cause?',hint:'A repeatable encoder constrains only one point in the load path.',
      solution:[
        {text:'A permanent offset across the joint is consistent with local slip or seating. Recoverable bending alone would vanish after unloading.'},
        {text:'Independent interface and output readings under controlled force can distinguish a local event from an instrument change.'},
      ],check:'A threshold consistent with slip supports that mechanism. Check other causes and the actual surface state before assigning a definitive cause.'},
    reported({kind:'number',label:'Total pulley travel',unit:'rev',value:800000,abs:1,slips:[
        {value:0,feedback:'Net angular position returns to its initial value. Rolling contacts still experience travel in both directions.'},
      ],prompt:'Each one-way stroke uses exactly two pulley turns. A service interval includes 200000 complete out-and-back cycles. Find total absolute pulley revolutions for exposure accounting.',hint:'Work from total traveled distance, including both directions.',
      solution:[
        {text:'Each complete cycle contributes four turns in absolute travel.'},
        {text:'Multiplying by 200000 gives 800000 revolutions of exposure.'},
      ],check:'A life model for frequent reversal still needs suitability checks. Absolute travel alone need not capture local rolling damage.'},'revolutions'),
  ],
  assignment:{title:'Release review for a reversing inspection carriage',brief:'A 10 kg carriage travels 100 mm each way. Each stroke starts from rest, accelerates uniformly for 0.10 s, cruises for 0.10 s, brakes symmetrically to rest and dwells for 0.10 s at zero motor torque. Resistance is 12 N during travel. Pulley radius is 25 mm, pulley inertia 0.001 kg·m² and rotor inertia 0.0004 kg·m². Compare ideal reductions 2, 4 and 6. Motor limits are 100 rad/s, 0.80 N·m peak and 0.50 N·m RMS. Two parallel spans pull the pulley toward the same side with a constant total of 400 N. The pulley sits midway between identical radial ball bearings of C = 0.40 kN. Ignore other transverse loads. Use the basic revolution screen over three million complete cycles. A base joint transmits this 400 N shear across one plane with μ = 0.20. A simultaneous total separating load of 0.50 kN divides equally between two bolts with retained preload 1.20 to 1.50 kN each and stiffness fraction 0.20. A separate vertical probe spring cycles once per round trip during dwell and adds no horizontal load. Its rate is 20 N/mm, initial compression 2.0 ± 0.2 mm, added stroke 1.0 mm and shear slope 3 MPa/N. Require 35 N minimum force and use fatigue intercepts 100 MPa alternating and 300 MPa mean for this exposure.',
    deliverables:['Select a ratio by calculating motion, span loads, signed torques, RMS demand and peak speed. Check the bearing revolution budget.','Check the joint and spring at the adverse build conditions. Identify the weakest supported assumption and propose a test.','Increase the total moving mass to 12 kg while keeping resistance and trajectory fixed. Recheck the selected motor and affected interfaces. State which design claims remain unresolved.'],
    review:[
        {text:'Two triangular ramps and the cruise give 0.10 m = (0.05 + 0.10 + 0.05) s times peak speed. This gives 0.50 m/s, acceleration magnitude 5 m/s² and pulley angular acceleration magnitude 200 rad/s². The maximum tension difference is 62 N, leaving at least 169 N on the lower side. The positive stroke pulley torques are 1.75, 0.30 and −1.15 N·m before dwell.'},
        {text:'For ratios 2, 4 and 6 the peak speeds are 40, 80 and 120 rad/s. Peak torque magnitudes are 1.035, 0.7575 and 0.7717 N·m. RMS values are about 0.639, 0.487 and 0.512 N·m. Only ratio 4 clears all motor screens. At ratio 4 the rotor adds 0.0004(4)(200) = 0.32 N·m during acceleration and subtracts the same amount during braking. Signed outbound motor torques are 0.7575, 0.075, −0.6075 and zero. The RMS value is the square root of the mean of those four squares because the phases are equally long. Return signs reverse.'},
        {text:'Each bearing carries 200 N, giving 8 million basic rating revolutions against 600000 m divided by the 0.15708 m circumference, about 3.82 million turns. Confirm suitability for actual reversals and lubrication. At minimum preload the joint retains 2.0 kN total compression, exactly 400 N friction capacity. Test clamp, slip and surface variability before relying on equality.'},
        {text:'The spring minimum force is 36 N. At the largest initial compression the cycle is 44 to 64 N. Shear amplitude is 30 MPa and mean is 162 MPa, giving utilization 0.84. Confirm remaining travel, peak strength and representative fatigue data.'},
        {text:'At 12 kg the maximum tension difference rises to 72 N and lower span tension falls to 164 N. The added mass changes accelerating and braking motor torques by ±2(5)(0.025)/4 = ±0.0625 N·m. Outbound torque becomes 0.820, 0.075, −0.670 and zero N·m. RMS rises to about 0.531 N·m. Both exceed limits. The constant tension sum leaves the modeled bearing and base shear unchanged. Verify that assumption, revise the drive or motion and recheck actual endpoint accuracy and return energy.'},
      ]},
  readings:[
    {title:'MIT 2.007, problem definition and design',url:'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/resources/mit2_007s09_lec02/',lookFor:'Examine how a change in requirement propagates through the proposed design.'},
    {title:'MIT 2.72, actuator selection',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec14/',lookFor:'Check the actuator against actual speeds and signed torque demand.'},
    {title:'SKF, bearing size selection based on rating life',url:'https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life',lookFor:'Interpret the rolling-contact rating and its limits in this duty.'},
    {title:'NASA Systems Engineering Handbook, verification and validation matrices',url:'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',lookFor:'Organize a design review by requirement, evidence and unresolved item.'},
  ],
} satisfies Week
