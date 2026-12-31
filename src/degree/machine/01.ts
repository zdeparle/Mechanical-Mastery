import figures from '../figures/machine/01'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Requirements, duty and concept selection',
  question:'A team asks for a faster carriage with repeatable stops. How would you turn that request into a testable design decision?',
  goals:['Separate nonnegotiable operating constraints from preferences and tentative solutions.','Translate a cycle description into a motion profile, peak demand and life exposure.','Compare feasible concepts and test whether the ranking survives a change in priorities.'],
  needs:['Kinematics of acceleration and constant speed','Mechanical power and work','Weighted sums and inequalities'],
  workshop:'02-04',
  sections:[
    {title:'Start at the output interface',steps:[
        {text:'Name the moving member, the load it carries and the reference relative to which motion matters. A motor encoder may return to the same count while a compliant carriage moves under a different load. Define repeatability at the functional point in the assembly.'},
        {text:'A useful requirement includes the quantity, numerical bound, direction, operating condition and evidence for acceptance. For a positioning stage, distinguish one-direction repeatability from the error after approaching from opposite directions. State whether a reported error is a full range, a maximum absolute error or a statistical spread.'},
        {text:'Keep a proposed solution separate from the performance need. A target output force can be met with a screw, belt or direct drive under suitable conditions. Specifying a screw at the outset would remove alternatives before assessing their loads, package or measurement needs.'},
        {text:'Record unresolved inputs explicitly. A maximum payload alone cannot determine motor size if travel time, gravity direction, friction and transmission efficiency are unspecified.'},
      ]},
    {title:'Convert cycle time into a load history',steps:[
        {text:'For a symmetric rest-to-rest move of duration tₘ, let acceleration and braking each last tₐ, with 0 < tₐ ≤ tₘ/2. Between those intervals the cart runs at constant speed. Assume constant acceleration on each ramp. The cruise rectangle covers vₘₐₓ(tₘ − 2tₐ), and each triangular ramp covers vₘₐₓtₐ/2. Adding the three areas gives the stroke L.',math:String.raw`L=v_{\max}(t_m-t_a),\qquad v_{\max}=\frac{L}{t_m-t_a},\qquad |a|=\frac{v_{\max}}{t_a}`},
        {text:'For a level carriage with constant resistance R opposing positive motion, a drive must provide ma + R along the direction of travel. Near the end of acceleration the speed is largest while full accelerating force is still acting. Check this state separately from steady travel and braking.'},
        {text:'Count reversals, holds and distance over the intended duty. A rolling guide accumulates travel, a return spring cycles between loads and a clamping joint may see vibration even while motion is stopped. A single number of operating hours can conceal different component exposures.'},
      ]},
    {title:'Which motion limit sets the shortest stroke time?',steps:[
      {text:'A level indexer starts and ends at rest. It can accelerate at 3.2 m/s² and brake at 8.0 m/s². The speed limit is 1.20 m/s. Assume instantaneous changes of acceleration and no other restrictions. What is the fastest schedule over 350 mm?'},
      {text:'At any proposed peak speed v the shortest ramps use the full accelerations. Their times are v/3.2 and v/8.0 in SI units. The two triangular areas give the least distance used in reaching v and stopping.',
        math:'L_{\\rm ramps}=\\frac{v^2}{2}\\left(\\frac{1}{3.2}+\\frac{1}{8.0}\\right)'},
      {text:'At the speed limit the ramps need 0.315 m. Cruise over the remaining 0.035 m. The minimum time is 0.375 + 0.035/1.20 + 0.150, about 0.554 s. For any allowed total time T, speed at t cannot exceed the least of 3.2t, 1.20 and 8.0(T − t) in SI units. This profile follows that upper bound throughout.'},
      {text:'For a 0.1575 m stroke the same speed would require more distance than exists. Set the ramp distance equal to the stroke. The peak drops to 0.849 m/s, with no cruise and still unequal ramp times.'}
    ]},
    {title:'Screen the hard limits before ranking preferences',steps:[
        {text:'Write one row for each measured or predicted performance quantity and each relevant operating state. A concept missing a mandatory limit is infeasible for the current brief. A concept with no supporting evidence for a mandatory limit remains unresolved. Neither should win by collecting points on unrelated preferences.'},
        {text:'For feasible choices, define the direction and scale of each preference before applying weights. A weighted sum assumes that the chosen scores are comparable and that gains in one preference can compensate for losses in another.',math:String.raw`S_i=\sum_j w_j u_{ij},\qquad w_j\ge0,\quad\sum_j w_j=1`},
        {text:'Change a weight systematically. For two preferences, use weights w and 1 − w and solve for the crossover between concepts. If small changes flip the result, identify which uncertain preference or measurement deserves attention first.'},
        {text:'A strong recommendation also describes a test that could reverse it. Explain whether a weak point is a missing measurement, an uncertain material property or an actual predicted failure of a stated condition.'},
      ]},
  ],
  worked:[
    {title:'Translate a stop requirement',prompt:'A 10 kg carriage must move 0.40 m from rest to rest in 0.60 s. Allow 0.10 s each for constant acceleration and braking. On a level guide, a constant 15 N opposes motion. Ignore rotary inertia and all other losses. Find peak forward force and the force just after braking starts.',
      steps:[
        {text:'The two ramps leave 0.40 s of cruise. Peak speed is 0.40/(0.60 − 0.10) = 0.80 m/s and acceleration magnitude is 8.0 m/s².'},
        {text:'During acceleration the drive provides 10(8) + 15 = 95 N. Just before the ramp ends it supplies 95(0.80) = 76 W mechanically.'},
        {text:'During braking the required drive force is 10(−8) + 15 = −65 N. At the start of braking drive power is −52 W. The drive or a separate device must accept this return.'},
      ],check:'The net mechanical drive work over the move is 15(0.40) = 6.0 J because kinetic energy starts and ends at zero. This small net work does not describe the peak power exchange.'},
    {title:'Locate a concept crossover',prompt:'Two otherwise feasible designs have normalized scores for low mass and quick service. A scores 0.90 and 0.40. B scores 0.60 and 0.85. Find the mass weight at which they tie.',
      steps:[
        {text:'Let w weight the low-mass preference. The service weight is 1 − w.'},
        {text:'The scores are 0.40 + 0.50w and 0.85 − 0.25w. Equating them gives 0.75w = 0.45, hence w = 0.60.'},
        {text:'A wins above 0.60 and B below it. At the tie either needs another decision principle or a justified refinement of the scores.'},
      ],check:'Checking w = 0 and 1 recovers the rankings within each single preference.'},
    {
      title:"Can the clamp keep the promised rate?",
      prompt:"A bidirectional clamp holds +160 N for 0.40 s, −80 N for 0.60 s and +30 N for 1.00 s per part. A controller may add a zero-force rest. Force is proportional to current. Screen against 170 N peak magnitude and 75 N root-mean-square over repeated cycles. Demand is 26 parts/min. Can any rest duration meet all three conditions?",
      steps:[
        {text:"The peak magnitude passes. For a heating screen proportional to current squared, reversing the force still contributes positive demand.",math:"\\int F^2\\,dt=160^2(0.40)+80^2(0.60)+30^2(1.00)=14980\\ \\mathrm{N^2\\,s}"},
        {text:"Rest increases cycle time without adding to this integral. The original cycle gives 86.54 N RMS. Solve for the shortest cycle at the continuous rating.",math:"T_{\\min}=\\frac{14980}{75^2}\\ \\mathrm s\\approx2.6631\\ \\mathrm s"},
        {text:"The shortest possible rest is about 0.6631 s. Even with continuous timing the clamp can make only 22.53 parts/min. If the controller sets whole milliseconds, round the rest up to 664 ms. A cycle then lasts 2.664 s, giving 60/2.664 ≈ 22.52 parts/min. Both rates fall short of 26.",math:"T_{\\max}=60/26\\approx2.3077\\ \\mathrm s<T_{\\min}"},
      ],
      check:"At the demanded rate the force budget is 75² × 60/26, about 12,981 N²·s per part, less than the 14,980 required. Transient motor temperatures would need a separate model.",
    },
  ],
  practice:[
    {kind:'number',label:'Cruise speed',unit:'m/s',value:0.6,abs:0.002,slips:[
        {value:0.466667,feedback:'This is the average speed across the move. Starting and stopping require a higher peak.'},
      ],prompt:'A symmetric trapezoidal move covers 0.42 m in 0.90 s. Acceleration and braking each last 0.20 s. Find the constant speed between the ramps.',hint:'The two triangular ramp areas add to the area of one rectangle lasting a single ramp duration.',
      solution:[
        {text:'The effective area width at peak speed is 0.90 − 0.20 = 0.70 s.'},
        {text:'Divide 0.42 m by 0.70 s to obtain 0.600 m/s.'},
      ],check:'Cruise lasts 0.50 s. Its 0.30 m travel plus 0.12 m from the ramps closes the stroke.'},
    {kind:'choice',correct:0,options:[
        {text:'Infeasible under the current envelope unless revised.',feedback:'The assembly exceeds a required physical bound. A revised geometry or requirement needs a separate check.'},
        {text:'Preferred because performance points can offset interference.',feedback:'The score has no mechanism for making a 144 mm part fit a 140 mm space.'},
        {text:'Unresolved because no other candidate has been measured.',feedback:'The candidate can be compared directly with the known limit.'},
      ],prompt:'A design must fit a 140 mm wide envelope. A measured candidate is 144 mm wide under the stated assembly condition, but has the best total preference score. How should it be classified?',hint:'Decide whether the brief permits compensation for exceeding the width limit.',
      solution:[
        {text:'The measured width is 4 mm beyond the maximum.'},
        {text:'Record a failed requirement and keep the concept available for redesign. Compare the remaining feasible choices separately.'},
      ],check:'A negotiated envelope change could reopen this decision. Documenting the original bound preserves why the choice was made.'},
    {kind:'number',label:'Forward drive force',unit:'N',value:67,abs:0.02,slips:[
        {value:54,feedback:'This is the accelerating resultant. The drive must also overcome the stated resistance.'},
      ],prompt:'A 12 kg horizontal slider accelerates at +4.5 m/s² while moving right against 13 N resistance. Find the signed applied drive force.',hint:'Write the net force as drive minus resistance.',
      solution:[
        {text:'The mass times acceleration is 12(4.5) = 54 N.'},
        {text:'Drive force is 54 + 13 = 67 N.'},
      ],check:'At the same speed with zero acceleration the drive would need only 13 N.'},
    discrete({kind:'number',label:'Service cycles',unit:'count',value:1440000,abs:1,slips:[
        {value:2880000,feedback:'This counts two travel strokes as two spring cycles. The specified spring completes one load cycle per pair.'},
      ],prompt:'A test machine performs 12 complete out-and-back cycles per minute for 8 operating hours per day and 250 operating days. A spring undergoes one full load cycle per complete out-and-back motion. Find its annual cycle count.',hint:'Use the stated component cycle definition before counting direction changes.',
      solution:[
        {text:'The operating minutes are 8(60)(250) = 120000.'},
        {text:'One spring cycle per complete return gives 12 × 120000 = 1440000 cycles.'},
      ],check:'The motor can experience a different number of direction changes even over this same year.'},{count:['cycle','cycles','service cycles','load cycle','load cycles','cycles per year','cycles/year','load cycles per year']}),
  ],
  assignment:{title:'Choose an architecture for a sample positioner',brief:'A horizontal carriage must move 0.30 m in 0.50 s from rest to rest, with equal constant acceleration and deceleration magnitudes over 0.10 s at each end. Total translating mass is 8 kg and resistance is 12 N. Required absolute endpoint error at the carriage is at most 0.080 mm from either direction after settling. Candidates A, B and C have compatible output envelopes of 85, 90 and 100 N through 0.80 m/s in both directions. Across the full duty, including approaches from both directions, the maximum absolute endpoint errors attained by A, B and C are 0.060, 0.100 and 0.070 mm. Treat those maxima as exact for this comparison. Assume all meet the energy-return requirement.',
    deliverables:['Determine peak speed, forward force, braking force and largest mechanical power magnitude. Screen the candidates.','Among feasible designs compare normalized low-mass and service scores. A scores 0.85 and 0.50, B scores 0.95 and 0.95, and C scores 0.60 and 0.90. Test low-mass weights between 0.50 and 0.70.','A revised payload increases total mass to 10 kg with no other changes. Repeat the force screen and describe an endpoint test to repeat after a payload change.'],
    review:[
        {text:'Peak speed is 0.75 m/s and acceleration magnitude is 7.5 m/s². Required forces are +72 and −48 N. The largest mechanical power magnitude is 54 W. All three meet the force and speed limits. B actually reaches 0.100 mm of endpoint error, exceeding the allowed 0.080 mm by 0.020 mm. A loose upper bound by itself would leave that decision open.'},
        {text:'The feasible scores are 0.50 + 0.35w and 0.90 − 0.30w. C is preferred below w = 0.40/0.65 ≈ 0.6154 and A above that point. The stated range does not give a unique preference.'},
        {text:'At 10 kg the peak forward force becomes 87 N and braking force −63 N. A fails forward force by 2 N. B and C retain 3 and 13 N of forward margin. B already missed the endpoint requirement at the original load. C remains within its force envelope, but its original endpoint evidence is tied to the original duty.'},
        {text:'Test the actual carriage against the functional reference after approaches from both directions, with the new payload and a specified settling time. Record the error bound, measurement uncertainty and operating conditions before closing the revised requirement.'},
      ]},
  readings:[
    {title:'MIT 2.007, problem definition and design',url:'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/resources/mit2_007s09_lec02/',lookFor:'Separate a design objective from the constraints and candidate solutions.'},
    {title:'NASA Systems Engineering Handbook, verification and validation matrices',url:'https://www.nasa.gov/reference/system-engineering-handbook-appendix/',lookFor:'Link each measurable requirement to a method and record of verification.'},
    {title:'MIT 2.007, engineering optimization',url:'https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/resources/mit2_007s09_lec21/',lookFor:'Distinguish a feasible set from the objective used to rank points inside it.'},
  ],
} satisfies Week
