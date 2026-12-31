import figures from '../figures/mechanisms/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Select and defend a reducer assembly',
  question:'A reducer meets its speed target. Which change in tooth width, shaft diameter and bearing rating keeps it within its limits when torque rises?',
  goals:['Carry one duty history through mesh, shaft and bearing calculations without double-counting loads.','Compare local tooth stress, deflection, rotating fatigue and accumulated bearing exposure.','Make a conditional selection and identify the measurements most likely to change it.'],
  needs:['Spur gear mesh forces and nominal contact pressure','Shaft flexure, twist and rotating fatigue','Bearing life under variable duty'],
  workshop:'04-04',
  sections:[
    {title:'Make a consistent load ledger',steps:[
        {text:'Choose one reference shaft and give every operating state a signed speed, transmitted torque magnitude, time and load direction. Confirm that the selected tooth numbers and module meet speed and center-distance requirements. For an ideal external pair at the standard centers, label pinion 1 and wheel 2.',math:String.raw`n_2=-n_1\frac{z_1}{z_2},\qquad |T_2|=|T_1|\frac{z_2}{z_1},\qquad F_t=\frac{2|T_1|}{d_1}=\frac{2|T_2|}{d_2}`},
        {text:'The gear forces on the two shafts are opposites. They belong on separate free bodies. A torque ratio from energy balance and a tangential force at the working radius are two descriptions of the same transmission.'},
        {text:'A service factor supplied for a local tooth calculation may represent a particular overload or modeling convention. Record its intended use. Do not silently apply it again to a separately specified measured load spectrum or to every section of the machine.'},
      ]},
    {title:'Track each limit to its location',steps:[
        {text:'For a centered spur gear between two ideal radial supports the transverse resultant is the normal mesh load. Each support takes half, assuming no other transverse loads. The maximum bending moment occurs at the gear. A torque path leading to a coupling on one side makes the two adjacent cuts different.',math:String.raw`F_n=\frac{F_t}{\cos\alpha},\qquad R_A=R_B=\frac{F_n}{2},\qquad M_{\max}=\frac{F_n L}{4}`},
        {text:'A simple shaft model can give center displacement and torsional lag. A fatigue screen needs the bending amplitude seen by the rotating surface and the steady or varying shear on that same side. The bearing calculation instead uses its support load and revolutions at each state.'},
        {text:'For a variable-duty report, say whether a fatigue check treats peak load as persistent, uses an equivalent load or sums interval damage. A peak-only assumption may help bound an exercise if all states have the same stress path and the supplied strength covers the entire cycle count. It cannot address unspecified transients.'},
      ]},
    {title:'Record which conclusions survive variation',steps:[
        {text:'With fixed geometry and no independent preload, scaling all torques by a common positive factor λ scales mesh forces, shaft deflection and nominal root stress by λ. Under the Hertz assumptions contact pressure scales by √λ. If all equivalent bearing loads scale by λ with the same operating speeds and time fractions, basic rating life scales by λ to the power −p. An independent preload or a change in load factors can break this rule.',math:String.raw`\frac{\sigma_F^{\rm new}}{\sigma_F}=\lambda,\qquad \frac{p_0^{\rm new}}{p_0}=\sqrt{\lambda},\qquad \frac{L_{10}^{\rm new}}{L_{10}}=\lambda^{-p}`},
        {text:'This sensitivity test is especially useful when a nominal design barely passes. A larger shaft can reduce deflection without changing mesh force. A larger gear face can reduce pressure without changing static bearing reaction in the centered model. Real choices can move the gear station or alter a shoulder, coupling or seat.'},
        {text:'A defensible selection states the available alternatives and objective, what the model actually checked, how to measure a controlling quantity and what remains outside its scope. A rating for each bearing separately also leaves the reliability of the full machine unresolved.'},
      ]},
  ],
  worked:[
    {title:'Catch a duplicated torque',prompt:'A pinion transmits 24 N·m through a 60 mm pitch diameter to a 180 mm mating gear. A draft free body applies the 800 N tangential tooth force at its actual pitch point and also adds a 72 N·m drive couple at the large gear center. Assess the model.',
      steps:[
        {text:'The ideal gear ratio gives a 72 N·m output. The force 24/0.030 = 800 N acts with a 0.090 m arm about the large gear center.'},
        {text:'Taking moments of that force already supplies the 72 N·m torque. Adding a same-sense couple at the center would double the applied torque.'},
        {text:'To shift the force to the shaft center, retain a parallel force there and add the 72 N·m couple once. Then add the actual opposing torque at the load station.'},
      ],check:'Both valid free bodies give the same resultant force and moment about any point. Compare these two invariants whenever loads are moved.'},
    {title:'Choose which limit to revisit',prompt:'An ideal reducer has root utilization 0.82, contact-pressure utilization 0.93, shaft deflection utilization 0.81 and basic bearing life 1.40 times target. Applied torque increases by 15% at unchanged speeds and times. Keep geometry and limits fixed. Assume all forces scale with torque and use a ball-bearing exponent of three. Which checks pass, and how must the bearing rating change to meet the life target?',
      steps:[
        {text:'Root and deflection utilizations rise to 0.943 and 0.932. Contact utilization rises to 0.93√1.15 ≈ 0.997. These three remain within unity.'},
        {text:'Bearing life relative to target falls to 1.40/1.15³ ≈ 0.921. The design no longer meets the bearing target.'},
        {text:'Retaining geometry, the required factor on the present dynamic rating is 1.15 divided by the cube root of 1.40, about 1.028.'},
      ],check:'The original bearing reserve looked substantial in hours. Its equivalent reserve in load was only about 11.9%.'},
    {
      title:"A reversing reducer with a constant belt pull",
      prompt:"An ideal spur reducer delivers 60 N·m in each direction at a speed magnitude of 500 rpm. Each direction accounts for half the running revolutions. Its output shaft lies along x with simple radial bearings at 0 and 0.30 m. A gear at midspan has pitch radius 60 mm and pressure angle 20°. Tangential force reverses along y while separation always acts along +z. At x = 0.36 m an output pulley of radius 0.10 m has parallel belt spans pulling along +y. Their tensions swap on reversal and sum to 1000 N. Neglect weight and other loads. Choose the smaller common ball-bearing rating, 9 or 10 kN, that gives each bearing at least 10,000 running hours of basic rating life. Use cubic revolution-weighted usage.",
      steps:[
        {text:"The gear needs 1 kN tangential force and about 0.364 kN separation. The pulley needs a 600 N tension difference, so the two belt tensions are 800 and 200 N. Their sum loads the shaft in the same direction on both runs.",math:"|F_t|=60/0.060=1000\\ \\mathrm N,\\qquad F_r=1000\\tan20^\\circ\\ \\mathrm N"},
        {text:"Let A and B be the left and right bearings. The overhung pulley alone gives y reactions of +0.20 and −1.20 kN. Each centered gear component is shared equally. Take s = ±1 for the sign of the gear force along y. The reactions below are in kN.",math:"A_y=0.20-0.50s,\\quad B_y=-1.20-0.50s,\\quad A_z=B_z=-\\tfrac12\\tan20^\\circ"},
        {text:"Combining perpendicular components gives A loads of about 0.351 and 0.723 kN. B sees 1.710 and 0.723 kN. With the same rating at each station B governs."},
        {text:"Average cubes over the equal revolutions. The target spans 300 million revolutions. The required rating at B is about 9.31 kN, so select 10 kN for both under this life model.",math:"P_B=\\sqrt[3]{(P_{B+}^3+P_{B-}^3)/2}\\approx1.390\\ \\mathrm{kN},\\qquad C_{\\min}=P_B\\sqrt[3]{300}"},
      ],
      check:"Using the two unrounded B loads, 9 kN gives about 9040 h and 10 kN gives about 12,401 h. Averaging the two B force magnitudes before cubing would predict about 13,500 h even for 9 kN, changing the decision.",
    },
  ],
  practice:[
    {kind:'number',label:'Output torque magnitude',unit:'N·m',value:96,abs:0.02,slips:[
        {value:10.6667,feedback:'The driven gear turns more slowly and has the larger torque arm.'},
      ],prompt:'An ideal external pair has 25 and 75 teeth. The smaller gear receives 32 N·m at steady positive speed. Determine delivered output torque magnitude.',hint:'Use the radius or tooth-count ratio and preserve power in this lossless example.',
      solution:[
        {text:'The output speed magnitude is one third of the input.'},
        {text:'Constant power requires three times the input torque magnitude, giving 96 N·m.'},
      ],check:'The angular velocities have opposite signs. The requested magnitude is positive.'},
    {kind:'number',label:'Maximum bending moment',unit:'N·m',value:105,abs:0.1,slips:[
        {value:147,feedback:'This uses a scalar sum of the perpendicular forces. Combine them as a vector.'},
      ],prompt:'A gear applies perpendicular transverse components 1400 and 1050 N at the midpoint of a simply supported 240 mm shaft. Find the maximum resultant bending moment.',hint:'Find the transverse resultant at this station and use a half-load reaction at half the span.',
      solution:[
        {text:'The radial resultant of the two tooth components is 1750 N. Each bearing takes 875 N.'},
        {text:'The midspan moment is 875(0.120) = 105 N·m.'},
      ],check:'A separate transmitted torque is a twisting action and does not enter this bending magnitude.'},
    {kind:'choice',correct:2,options:[
        {text:'Increase gear face width alone while keeping the load station fixed.',feedback:'This can reduce nominal tooth stresses. The same centered resultant still bends the shaft.'},
        {text:'Increase bearing dynamic rating without changing support stiffness.',feedback:'A fatigue rating does not change this ideal support condition.'},
        {text:'Increase uniform shaft diameter.',feedback:'Bending inertia grows with the fourth power of the diameter.'},
      ],prompt:'An ideal centered gear pair passes tooth strength but fails the output shaft displacement check. With gear geometry, speed, load and bearing positions fixed, which change directly reduces shaft flexure?',hint:'Identify which geometric quantity appears in the beam stiffness EI.',
      solution:[
        {text:'The load, span and elastic modulus stay unchanged in this comparison.'},
        {text:'A larger diameter raises I and reduces deflection. It also requires a fresh check of seats and clearances.'},
      ],check:'The single change may have secondary effects in a real housing. Those require an updated assembly model.'},
    {kind:'number',label:'Remaining basic life',unit:'h',value:10240,abs:2,slips:[
        {value:16000,feedback:'This divides the life once by 1.25. The ball-bearing law has exponent three.'},
      ],prompt:'A ball bearing has basic life 20000 running hours. At fixed geometry and speed every equivalent load increases by 25%. Estimate revised life under the same rating equation.',hint:'Use the inverse cube of the load multiplier.',
      solution:[
        {text:'The increased load reduces the ratio C/P by a factor 1/1.25.'},
        {text:'The new life is 20000/1.25³ = 10240 h.'},
      ],check:'A 25% load change nearly halves the calculated rolling fatigue life.'},
  ],
  assignment:{title:'Release a reducer recommendation with conditions',brief:'An ideal 20° spur pair has 20 and 60 teeth, module 3 mm and standard centers. A six-hour block runs 2 h at 1200 rpm input and 60 N·m, then 4 h at 600 rpm and 30 N·m. Both torques may be 10% higher together. Select the smallest passing item in each independent list. Assess 30000 running hours. For the shaft fatigue check, the life multiplier means the common factor on bending and torque that reaches the fatigue boundary at this fixed life. The wheel sits midway between ideal bearings 240 mm apart. It drives a torque-only coupling at B. Ignore other loads and losses.',
    deliverables:['For tooth widths 24, 30 and 36 mm, apply K = 1.25 to tooth forces only. Use Y = 0.33 and 0.40 for pinion and wheel, 100 MPa root limits, E* = 115 GPa, R* = 7.7 mm and a 660 MPa contact limit. Compare nominal and increased duty.','For uniform output diameters 30, 35 and 40 mm use E = 200 GPa and G = 78 GPa. Limit center movement to 0.080 mm and gear-to-B lag to 0.210°. Use a peak-load rotating bending screen over the whole target life with Kf = 1.6, steady torsion factor 1.4, Sₙ = 170 MPa and Sᵤ = 570 MPa. Require a life multiplier of 1.50.','For each output ball bearing choose C of 7.2 or 9.0 kN using actual radial duty. Assume both choices fit each shaft for this exercise. Recommend the set that tolerates the increase. Name verification measurements and unexamined failure modes.'],
    review:[
        {text:'The output runs at −400 and −200 rpm with 180 and 90 N·m torque magnitudes. At the heavier nominal condition Fₜ = 2000 N and Fₙ = 2128.36 N. Each bearing carries 1064.18 N. The light load halves these forces.'},
        {text:'Nominal pinion root stresses are 105.22, 84.18 and 70.15 MPa. The wheel stresses are 0.33/0.40 times those values. Contact pressures are 725.94, 649.30 and 592.73 MPa. The first nominal pass is 30 mm. At 10% more torque the 30 mm pressure rises to about 681 MPa and 36 mm is needed.'},
        {text:'Maximum bending is 127.70 N·m nominal. At 30 mm the center displacement is 0.07708 mm and lag is 0.19952°. Bending amplitude and steady torsional shear are 48.18 and 33.95 MPa. The indicated fatigue multiplier is 1.673. With 10% more torque the 30 mm displacement and lag rise to about 0.08479 mm and 0.21948°. Both exceed their limits. The fatigue multiplier falls to about 1.521, still above 1.50, so the movement checks govern the change.'},
        {text:'At 35 mm under increased load the displacement is 0.04577 mm, lag is 0.11847° and fatigue multiplier is about 2.414. Select 35 mm. For the stated fatigue screen the force and moment used on the shaft exclude the separate tooth-only factor.'},
        {text:'Each interval contributes 48000 output revolutions. Mean running speed is 266.67 rpm. Equivalent nominal bearing load is 878.46 N. The target is 480 million revolutions, giving required C = 6.878 kN nominal and 7.566 kN at increased load. At fixed duty the 7.2 kN option falls from about 34,412 to 25,854 h. With the larger 9.0 kN rating the increased-load calculation gives 25,854 × (9.0/7.2)³ ≈ 50,500 running hours per bearing. This is a basic rating result for each bearing separately.'},
        {text:'Recommend 36 mm face, 35 mm shaft and 9.0 kN dynamic rating per bearing under these assumptions. Measure actual torque peaks, shaft motion and the contact pattern across the face. Housing compliance, alignment variation, local yield, keyway details, static bearing loading, lubrication and assembly fits remain separate checks.'},
      ]},
  readings:[
    {title:'MIT 2.72, gear mechanics and selection',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec13/',lookFor:'Connect tooth geometry and load to distinct root and contact failure modes.'},
    {title:'MIT 2.72, shafts and ways',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec03/',lookFor:'Compare deflection and stress as separate drivers of shaft size.'},
    {title:'SKF, bearing size selection based on rating life',url:'https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life',lookFor:'Check the variable-load exposure used to compare bearing capacities.'},
  ],
} satisfies Week
