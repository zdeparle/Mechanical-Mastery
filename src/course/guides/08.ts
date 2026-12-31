import {decide as d, type Guides} from '../teaching'

export default [
  {
    id:'08-01',
    objective:'Predict the direction, speed and available torque of an external gear train with and without an idler.',
    encounter:'The drive fits under the bench, but its output turns the feed roller backward. There is room for one more gear. The roller also needs enough torque to pull a loaded strip.',
    prediction:d(
      'Insert one external gear on its own free shaft between the driver and output. At the same input speed, how does the output rotation change?',
      'Direction changes while the speed magnitude stays the same.',
      'Both direction and speed magnitude depend on the extra gear’s tooth count.',
      'The extra mesh adds one reversal. The intermediate gear receives and passes on the same number of teeth per second, so its tooth count cancels out of the speed ratio.',
      'Give the intermediate wheel a tooth count and write its role as a driven gear and then as a driver.'
    ),
    investigate:'Select Lossless pair. Under Gear train, switch from Direct mesh to With idler. Watch the sign of Output speed. Lower Efficiency per mesh to 0.90 and compare Delivered power for the two arrangements.',
    explain:[
      'At an external mesh the teeth meet on opposite sides of two centers. Both pitch circles have the same local tangential speed, so the shafts rotate in opposite directions. A wheel with more teeth needs fewer turns to pass the same number of teeth.',
      'Call the intermediate tooth count I. With driver D and output O, the two speed ratios multiply to (−D/I)(−I/O) = D/O. The free wheel is an idler. Replacing it with two different gears locked to one shaft changes that calculation.',
      'Follow the power separately. At a shaft with torque magnitude T and signed angular velocity ω, the power magnitude is T|ω|. Each mesh passes on a fraction of what reaches it. Two meshes at 90% pass on 0.90 × 0.90 = 81%.',
      'A slower output can carry greater torque because the available power is divided by a smaller speed. The bearings and housing still have to react the forces at the teeth.'
    ],
    reason:d(
      'The speed ratio has the same magnitude, yet the added idler leaves less output torque. Where did the missing power go?',
      'An additional mesh dissipates part of the power that reaches it.',
      'The idler stores that power continuously as rotational kinetic energy.',
      'The shaft speeds are steady, so rotational energy stays constant. Losses at the added mesh reduce the power left for the output.',
      'A spinning wheel stores more kinetic energy only if its speed increases or its inertia changes.'
    ),
    example:{
      brief:'A motor supplies 3.0 N·m at +1200 rpm. It drives a wheel with 60 teeth from a pinion with 20. Each mesh passes 90% of its input power. Can adding an idler give positive output rotation while retaining at least 7.50 N·m?',
      estimate:'The reduction is three to one. An ideal train would deliver 9 N·m. Two losses near ten percent each put the torque close to the required minimum.',
      model:'Use rigid external gears, one free idler and fixed input torque and speed. Assume steady motion without skipping. Count the output torque as a delivered magnitude.',
      steps:[
        'A direct mesh gives −1200 × 20/60 = −400 rpm. With the idler the second reversal gives +400 rpm.',
        'Convert 1200 rpm to 40π rad/s. Input power is 3 × 40π ≈ 377.0 W.',
        'One mesh delivers about 339.3 W. A second leaves 0.90 × 339.3 ≈ 305.4 W.',
        'The output speed magnitude is 400 × 2π/60 ≈ 41.89 rad/s. Divide the two output powers by this rate to get 8.10 N·m direct and 7.29 N·m with the idler.'
      ],
      result:'The idler corrects the direction but leaves a torque deficit of 0.21 N·m. The proposed drive misses the combined requirement.',
      check:'The ideal 9 N·m times 0.81 gives 7.29 N·m directly. At unit efficiency both trains would deliver the same torque magnitude.'
    },
    finish:{
      prompt:'A steady gear train has an ideal torque multiplication of 2.5 and a 4 N·m input. Two meshes each pass 95% of the arriving power. Give the delivered output torque magnitude.',
      unit:'N·m',answer:9.025,tolerance:.006,
      hint:'Apply each efficiency to the power left after the preceding mesh.',
      solution:'Ideal output is 2.5 × 4 = 10 N·m. Multiplying by 0.95 twice gives 9.025 N·m.'
    },
    setup:d(
      'A driver meshes with a 45-tooth wheel. A 24-tooth pinion on that same intermediate shaft drives the final gear. Both meshes are external. How do you find the output-to-input speed ratio?',
      'Use the tooth ratio at each mesh and multiply the two signed ratios.',
      'Cancel both middle tooth counts because they share one shaft.',
      'The two middle gears share angular speed, but their pitch circles pass different numbers of teeth per turn. Their unequal counts remain in the product.',
      'Follow the incoming mesh to the 45-tooth wheel and the outgoing mesh from the 24-tooth pinion.'
    ),
    reflect:'If the output direction and speed are now correct but the feed stalls, which power or torque readings would you compare under load?',
    takeaway:'Count teeth to follow speed, count external meshes for direction and account for the power lost at each contact.',
    glossary:[
      ['Pitch circle','Reference circle of a gear that rolls with its mate at a common tangential speed.'],
      ['Idler','An intermediate gear on its own shaft that passes motion between two other gears.'],
      ['Mesh efficiency','Delivered power divided by entering power at one loaded gear contact.']
    ]
  },
  {
    id:'08-02',
    objective:'Estimate the preload and elastic stretch range associated with one torque setting and uncertain friction.',
    encounter:'Two fasteners reach the same wrench setting. An extensometer across one active length shows considerably more stretch. The washers came from different surface-finishing runs.',
    prediction:d(
      'The nut factor K measures the torque needed per unit of tension and bolt diameter. With torque and diameter fixed, which bolt takes more tension?',
      'The bolt with the smaller nut factor',
      'The bolt with the larger nut factor',
      'The nut factor relates required tightening torque to tension and diameter. A lower factor means less torque is needed for each unit of tension.',
      'Imagine the same target tension on both bolts. Compare the torque each would need before fixing the wrench setting.'
    ),
    investigate:'Select No scatter. Increase Nut factor spread to ±25% without moving Tightening torque. Compare Lowest preload and Highest preload with Nominal preload. Double Active bolt length from 40 to 80 mm and inspect the stretches.',
    explain:[
      'After the faces seat, tightening stretches the bolt and compresses the stack. The tension stored before the service load arrives is the preload.',
      'Much of the turning effort goes into friction at the threads and under the bearing face. The nut factor K groups several effects into an empirical relationship, T = KdFᵢ. Its diameter d is the nominal thread size.',
      'Inverting this relation puts K in the denominator. Equal percentage changes above and below nominal K give unequal changes in preload. Lower K raises the tension faster than higher K reduces it.',
      'To estimate elastic stretch, use the effective tensile area of the loaded section. Its stiffness is EA/L. A longer active bolt stretches farther at the same load, making the change easier to resolve on a length gauge.'
    ],
    reason:d(
      'Why can a newly calibrated wrench still give a broad preload range?',
      'The torque can repeat while friction varies at the threads and bearing face.',
      'Different active lengths change the force even when the nut factor and torque repeat.',
      'In T = KdFᵢ, friction changes K. Active length affects stretch but never enters this preload estimate. Check tension or stretch on representative hardware.',
      'Compare what the wrench measures with what the joint needs to hold the faces together.'
    ),
    example:{
      brief:'Use a classroom fixture with a 10 mm nominal bolt at 29 N·m. Nominal K is 0.20 with ±25% spread. Estimate the stretch range over a 50 mm active length using 58 mm² tensile area and E = 200 GPa.',
      estimate:'Nominal preload should be close to 15 kN. An axial stiffness of a few hundred kN/mm puts stretch in the tens of micrometers.',
      model:'Treat the active section as one elastic bar. Use the specified nut-factor interval as a bound, without assigning probabilities. Ignore seating loss and temperature change.',
      steps:[
        'K runs from 0.20 × 0.75 = 0.15 to 0.20 × 1.25 = 0.25. The nominal tension is 29/(0.20 × 0.010) = 14,500 N.',
        'The largest K gives 29/(0.25 × 0.010) = 11,600 N, or 11.60 kN. The smallest gives 29/(0.15 × 0.010) ≈ 19,333 N, or 19.33 kN.',
        'In millimeter units E = 200 kN/mm². The bolt stiffness is 200 × 58/50 = 232 kN/mm.',
        'Divide the force bounds by 232 kN/mm. The two extensions are 0.0500 mm and about 0.08333 mm.'
      ],
      result:'The wrench setting corresponds to an estimated stretch from 50.0 to 83.3 μm. Nominal stretch is 62.5 μm.',
      check:'A 25% drop in K raises stretch by one third. A 25% rise in K reduces it by one fifth. With zero scatter both become 62.5 μm. The exercise bounds cannot set an installation torque for real hardware.'
    },
    finish:{
      prompt:'A calibrated elastic section has stiffness 232 kN/mm and carries 10.0 kN of tension. Find the resulting extension in micrometers.',
      unit:'μm',answer:10000/232,tolerance:.05,
      hint:'Divide kilonewtons by kilonewtons per millimeter. Convert the resulting length to micrometers.',
      solution:'10/232 ≈ 0.04310 mm. That is an extension of about 43.1 μm.'
    },
    setup:d(
      'A longer spacer doubles the active length with area, material, nut factor and torque held fixed. Which relationship changes the stretch prediction?',
      'Stiffness EA/L halves, so the extension at the same tension doubles.',
      'The preload stays fixed, so the bolt extension must stay fixed too.',
      'A spacer changes the active length. The thread diameter is unchanged. In this idealization length enters the stiffness relation alone.',
      'Separate the dimensions used to estimate tension from the dimensions used to estimate extension.'
    ),
    reflect:'Which surface conditions would you document before using a torque-to-stretch calibration on another batch of bolts?',
    takeaway:'A torque reading gives an estimate of preload. Representative stretch measurements help check the uncertain friction conversion.',
    glossary:[
      ['Preload','Bolt tension established during tightening, before the external service load acts.'],
      ['Nut factor','Dimensionless empirical coefficient linking tightening torque, nominal diameter and preload.'],
      ['Active length','Equivalent length of the elastic bolt section used in the stretch calculation.'],
      ['Tensile area','Effective area used for axial stiffness and nominal tensile stress of a threaded section.']
    ]
  },
  {
    id:'08-03',
    objective:'Track how a separating load changes bolt tension and remaining compression through the first opening of a joint.',
    encounter:'The mount sits on two load cells. One reports tension in the bolt and the other reports how hard the faces press together. A small upward pull on the mounting plate moves both readings in opposite directions.',
    prediction:d(
      'While the faces still touch, can the bolt tension be greater than the outside pull?',
      'Yes, the compressed faces also push upward on the top plate.',
      'No, the outside pull is the only force the bolt can balance.',
      'The bolt head pushes down on the upper plate. Both the external pull and the contact reaction push up. Bolt tension balances their sum.',
      'Isolate just the upper plate and draw the force from the lower plate on its underside.'
    ),
    investigate:'Set Initial preload to 12 kN and Bolt load fraction C to 0.25. At 100% of each run, record Bolt tension and Remaining clamp for pulls of 15, 16 and 17 kN. Compare the increase in tension for each 1 kN step.',
    explain:[
      'At installation the bolt is stretched and the joint members are squeezed together. With no outside pull, tension and compression have equal magnitudes. Call that shared magnitude Fᵢ.',
      'While the mating faces stay together, the distance from the bolt head to the nut can still grow slightly. The bolt stretches and the compressed members recover by the same distance. Each force change is a stiffness times that distance.',
      'If the bolt and member stiffnesses are kᵦ and kₘ, the bolt receives the fraction C = kᵦ/(kᵦ + kₘ) of each added pull. The remaining fraction relieves compression.',
      'Compression reaches zero at Fᵢ/(1 − C). An ordinary contact cannot pull the plates back together. From that point the bolt carries the entire outside pull, so its force curve becomes steeper.'
    ],
    reason:d(
      'Keep the preload and member stiffness fixed. Why can a more compliant bolt make the faces open at a lower outside pull?',
      'A smaller bolt fraction leaves a larger share of each increment to release compression.',
      'A softer bolt needs less extension to reach the selected preload.',
      'A softer bolt needs more extension for the same preload. Its smaller C leaves more of each added pull to unload the faces. The initial clamp is unchanged.',
      'Read the slope of remaining clamp against the applied pull for two different C settings.'
    ),
    example:{
      brief:'In a single concentric joint, the bolt stiffness is 100 kN/mm and the compressed members have stiffness 400 kN/mm. Initial tension is 10 kN. Follow the forces from zero pull to 5 kN and then to 15 kN.',
      estimate:'The members are four times stiffer than the bolt. Most of a small pull should release compression. A pull of 15 kN may exhaust it.',
      model:'Use linear springs up to first loss of contact. The pull acts through the bolt axis, with no prying or bending. The open interface carries no tension.',
      steps:[
        'The bolt fraction is C = 100/(100 + 400) = 0.20.',
        'At 5 kN the extra bolt tension is 1 kN. Bolt tension becomes 11 kN and compression falls by 4 kN to 6 kN.',
        'The clamp reaches zero at 10/(1 − 0.20) = 12.5 kN. At that same pull the closed-joint expression gives 10 + 0.20 × 12.5 = 12.5 kN in the bolt.',
        'The pull then rises another 2.5 kN. With no contact reaction, that entire increment goes to the bolt.'
      ],
      result:'At 15 kN of pull the bolt carries 15 kN and the faces carry zero compression.',
      check:'At 5 kN both springs change length by 1/100 = 4/400 = 0.010 mm. Force balance gives 11 − 6 = 5 kN. At first opening the bolt force meets the outside pull exactly, without a jump.'
    },
    finish:{
      prompt:'A concentric joint starts with 16 kN preload. While closed, the bolt takes fraction C = 0.30 of added pull. At 10 kN of external pull, how much compression remains across the faces?',
      unit:'kN',answer:9,tolerance:.005,
      hint:'Use the share of pull that relieves member compression. The bolt takes the other share.',
      solution:'The faces lose (1 − 0.30) × 10 = 7 kN of compression. This leaves 16 − 7 = 9 kN, so the closed-joint model is still valid.'
    },
    setup:d(
      'Two sensors report bolt tension and remaining compression as positive magnitudes. The actuator lost its force channel. In static equilibrium, which check recovers the separating pull?',
      'Subtract the remaining compression from bolt tension.',
      'Add the bolt tension and remaining compression.',
      'The upper plate stays in force balance. The bolt holds down both the outside pull and the upward contact reaction. Subtraction isolates the pull.',
      'At installation the two recorded forces have equal magnitudes. Your expression should give zero outside pull in that state.'
    ),
    reflect:'If a calculation gives negative remaining compression, which force would it require the open faces to exert?',
    takeaway:'Use the spring fractions only while the faces carry compression. At zero clamp, rebuild the force balance without a contact reaction.',
    glossary:[
      ['Clamp force','Compression still carried across the joint interface under the current external pull.'],
      ['Load fraction C','Share of an added axial separating force that increases bolt tension in a closed joint.'],
      ['Separation threshold','Outside pull at which the modeled contact force first reaches zero.'],
      ['Prying','Additional bolt loading caused by the lever action of a bending or rotating connected part.']
    ]
  },
  {
    id:'08-04',
    objective:'Compare the bolt stress cycle across an installation range and identify which tightening gives the greatest fatigue index.',
    encounter:'The same wrench setting leaves a range of clamp forces across a batch. The tightest assembly has the highest bolt stress at full pull. The loosest assembly opens near the top of each cycle.',
    prediction:d(
      'Can the loosest assembly have the larger alternating stress even though its peak stress is lower?',
      'Yes. Opening can increase its force excursion over the cycle.',
      'No. The tighter bolt carries more load even at the top of the cycle.',
      'The swing depends on the difference between the peak and the trough. The loose assembly starts lower, and its bolt takes every additional newton once the faces open.',
      'Compare the minimum and maximum bolt forces in each assembly before ranking their stress ranges.'
    ),
    investigate:'Set 21 N·m, ±20% spread, C = 0.25 and a 2 to 14 kN pull. Record Low-end stress now and High-end stress now at 0% and 50% of the replay. Compare the stress swings. Lower Maximum pull in 0.5 kN steps until Minimum clamp becomes positive.',
    explain:[
      'Divide bolt tension by tensile area to get nominal axial stress. For this fatigue check, mean stress σₘ is halfway between the two extremes, even when opening changes the waveform. The alternating amplitude σₐ is half the difference between the extremes.',
      'While a joint stays closed, the alternating force depends on C and the outside pull range. Increasing preload shifts both extremes upward together. Once a joint opens partway through a cycle, the top of the force trace follows the steeper open-joint line.',
      'The classroom Goodman check sums two fractions, σₐ/Sₑ and σₘ/Sᵤ. The first compares amplitude with a fatigue strength and the second compares tensile mean with ultimate strength. Increasing the mean can worsen the check even at constant amplitude.',
      'The chapter challenge limits the index to 0.70. It also requires at least 0.50 kN of clamp and a peak tensile stress no higher than 360 MPa. Check each condition separately.',
      'Across a range of preloads, check both endpoints and the preload values where contact first changes at either extreme of the pull. Between those changes each bolt force is linear in preload, so the sum cannot have a larger isolated maximum inside a segment.'
    ],
    reason:d(
      'A bolt has a Goodman index of 0.66. What can you infer about service life from that value alone?',
      'The nominal stress pair is below the exercise limit. Life still needs separate evidence.',
      'The bolt has used 66% of its fatigue life and has 34% left.',
      'The index compares a nominal stress pair with an assumed boundary. A life estimate requires material evidence at relevant load levels and a description of the actual service cycles.',
      'Inspect the terms in the index. None supplies a relation between stress and cycles to failure.'
    ),
    example:{
      brief:'Use the rig’s 58 mm² bolt with Sₑ = 100 MPa and Sᵤ = 800 MPa. At 21 N·m, the 10 mm bolt has K from 0.16 to 0.24. For C = 0.25 and a 2 to 14 kN pull, find the largest Goodman index in this installation range.',
      estimate:'A closed joint would add just 3 kN across the cycle. The low end may open and exceed that swing. Compare it with the larger mean stress at the high end.',
      model:'Use T/(Kd) for preload. Treat the cycle as a succession of static loads and check contact at both extremes. Use the given exercise strengths and nominal axial stress. Ignore local bending and plasticity.',
      steps:[
        'The preload bounds are 21/(0.24 × 0.010) = 8,750 N and 21/(0.16 × 0.010) = 13,125 N. Divide by 1,000 to get 8.75 and 13.125 kN. At peak pull, contact changes at a preload of 0.75 × 14 = 10.50 kN.',
        'At 8.75 kN preload the bolt runs from 9.25 to 14.00 kN. At the upper pull the faces have opened. The stress amplitude is 2375/58 ≈ 40.95 MPa and the mean is 11625/58 ≈ 200.43 MPa.',
        'This low-preload index is 40.95/100 + 200.43/800 ≈ 0.660. At the 10.50 kN transition, the force runs from 11 to 14 kN, giving an index of about 0.528.',
        'At 13.125 kN preload the bolt runs from 13.625 to 16.625 kN. The amplitude is 25.86 MPa and the mean is 260.78 MPa. The index is about 0.585.'
      ],
      result:'The greatest index, about 0.660, occurs at the lowest preload. The highest peak stress, about 286.64 MPa, occurs at the other end. The index and peak stress stay within the chapter limits, but the low-preload joint loses clamp.',
      check:'At the lowest pull the contact threshold in preload is only 0.75 × 2 = 1.50 kN, outside the installed range. The three checked preloads cover every endpoint and change of slope in the range.'
    },
    finish:{
      prompt:'A closed assembly has 24 MPa alternating stress and 208 MPa tensile mean stress. With fatigue strength Sₑ = 100 MPa and ultimate strength Sᵤ = 800 MPa, find the dimensionless Goodman sum.',
      unit:'',answer:.50,tolerance:.001,
      hint:'Pair the alternating stress with the fatigue strength and the tensile mean with the ultimate strength.',
      solution:'The amplitude contributes 24/100 = 0.24 and the mean contributes 208/800 = 0.26. Their sum is 0.50.'
    },
    setup:d(
      'The service pull now has a higher maximum. Before calculating the new stress swing, what should you check at each possible preload?',
      'Determine contact at both the low and high pulls.',
      'Multiply the new external load range by C in every assembly.',
      'The fraction C applies only to increments that occur while the faces remain compressed. A higher maximum can introduce opening into part of the cycle.',
      'Compare the new maximum with the opening threshold for the loosest assembly.'
    ),
    reflect:'If you could measure either the bolt stretch or the interface force during a test, which would best check the particular failure you are concerned about?',
    takeaway:'Check clamp, peak stress and stress swing separately. Different ends of the same tightening range can govern them.',
    glossary:[
      ['Stress amplitude','Half the range from the minimum stress to the maximum stress in a cycle.'],
      ['Mean stress','Midpoint of the two stress extremes used here for a cyclic stress comparison.'],
      ['Goodman index','A dimensionless linear combination of alternating and mean stress relative to specified strengths.'],
      ['Fatigue','Damage that can accumulate under repeated loading, including cycles below static failure stress.']
    ]
  }
] satisfies Guides
