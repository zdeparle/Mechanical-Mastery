import figures from '../figures/machine/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Slip, separation and cyclic bolt loads',
  question:'Why can a joint pass the bolt strength check yet slip, separate or develop a damaging stress range?',
  goals:['Calculate bolt tension and remaining compression before separation.','Follow the change in load transfer after the interface opens.','Test friction capacity and cyclic stress at the appropriate preload extremes.'],
  needs:['Axial compliance and preload','Static friction','Mean and alternating stress'],
  workshop:'08-03',
  sections:[
    {title:'Unload the compressed members',steps:[
        {text:'Apply a centered, quasistatic separating force P across the outer faces of a preloaded joint. Let B denote bolt tension and Q the positive magnitude of the remaining compression on the interface. An isolated half-joint gives B − Q = P. At zero applied load both equal the retained preload Fᵢ.'},
        {text:'While the faces remain in contact, the small increase in bolt length equals the elastic recovery of the compressed stack. Let δ denote the increase in distance between the bolt bearing faces. While the faying surfaces still touch, this adds kᵦδ to bolt tension and removes kₘδ from compression.',math:String.raw`P=(k_b+k_m)\delta,\qquad C=\frac{k_b}{k_b+k_m}`},
        {text:'The two force changes add to the applied load. A more compliant bolt takes a smaller fraction of P, which can reduce its cycle amplitude. The remaining fraction unloads the interface.',math:String.raw`B=F_i+CP,\qquad Q=F_i-(1-C)P`},
      ]},
    {title:'Change equations at separation',steps:[
        {text:'When the predicted compression reaches zero, no normal contact force remains to unload. For this ideal single centered path the bolt then carries the entire axial force. Both expressions agree at the transition.',math:String.raw`P_{\rm sep}=\frac{F_i}{1-C},\qquad B=\max(F_i+CP,P),\qquad Q=\max(F_i-(1-C)P,0)`},
        {text:'For one friction interface in this model, a concurrent in-plane force V requires |V| ≤ μQ to avoid gross slip. For several bolts under a common rigid plate, sum the relevant residual clamp forces on that plane after accounting for unequal loading. A bolt count alone cannot tell how many sliding interfaces there are.'},
        {text:'A moment, flexible flange, prying force or unusual load introduction can open part of the joint early. Inspect the actual force path before treating the lumped stiffness fraction as a measured fact. After gross slip, a new bearing and shear model may be needed.'},
      ]},
    {title:'Compare two different ends of preload variation',steps:[
        {text:'At low retained preload the contact and slip checks are weakest. At high retained preload the peak bolt tension and mean tensile stress tend to be highest. Both conditions belong in the review.'},
        {text:'For one assembly with a fixed preload, compute maximum and minimum B at the two cyclic load endpoints. Divide by a specified thread stress area to obtain nominal stresses. If both endpoints are closed, the force amplitude is C times half the applied force range. The mean bolt force is the retained preload plus C times the mean of the two applied endpoints.'},
        {text:'Crossing into separation increases the incremental slope of B from C to unity. Recalculate both endpoints for each credible preload. Mixing the low force from one assembly and the high force from another can invent a fatigue cycle that no single bolt experiences.'},
      ]},
    {title:'Which preload reduces the bolt force swing?',steps:[
      {text:'One centered joint cycles from 5 to 15 kN of separating load with C = 0.40. Compare builds by retained preload F in kN. Keep F fixed within each cycle. Neglect prying and alternate load paths, and assume elastic bolt response.'},
      {text:'Consider nonnegative preload. At the low endpoint the contact reaches zero compression when F = 0.60(5) = 3 kN. The high endpoint requires 9 kN to reach the same boundary. Below 3 kN both endpoints are open. Between 3 and 9 only the high endpoint is open.'},
      {text:'Use half the difference of the bolt loads within each build. The adjacent branches agree at each boundary. The result below uses kilonewtons.',
        math:'\\begin{aligned}B_a&=\\tfrac12[\\max(F+6,15)-\\max(F+2,5)]\\\\&=\\begin{cases}5&F\\le3\\\\(13-F)/2&3<F<9\\\\2&F\\ge9\\end{cases}\\end{aligned}'},
      {text:'At 7 kN preload, bolt tension ranges from 9 to 15 kN. At 10 kN it ranges from 12 to 16 kN. Increasing preload reduced the amplitude but raised the peak. Once contact lasts throughout the cycle, further preload buys no amplitude reduction in this model.'}
    ]},
  ],
  worked:[
    {title:'Track the opening transition',prompt:'A joint has Fᵢ = 12 kN and C = 0.25. External axial load cycles from 4 to 20 kN. Find the bolt force endpoints and amplitude.',
      steps:[
        {text:'The opening force is 12/0.75 = 16 kN. The low endpoint is closed and the high endpoint is open.'},
        {text:'At 4 kN the bolt carries 13 kN while 9 kN remains in compression. At 20 kN it carries all 20 kN with zero remaining compression.'},
        {text:'The bolt force amplitude is (20 − 13)/2 = 3.5 kN. Continuing the closed law throughout would give only 2 kN.'},
      ],check:'At the 16 kN transition, 12 + 0.25(16) = 16 kN. The force remains continuous while its slope changes.'},
    {title:'Find the first lost function',prompt:'Two identical bolts each retain 10 kN in a symmetric flange with C = 0.20. A total separating load P divides equally. A 2.4 kN shear acts on one interface with μ = 0.20. Find the largest P before the friction limit is reached.',
      steps:[
        {text:'Friction needs at least 2.4/0.20 = 12 kN total compression. The unperturbed total is 20 kN.'},
        {text:'Each bolt loses 0.80(P/2) of its associated compression. Setting 20 − 0.80P = 12 gives P = 10 kN.'},
        {text:'At this point each bolt has 11 kN tension and its share of compression is 6 kN. Neither region is open.'},
      ],check:'Symmetric separation would require 25 kN total. The lower friction threshold controls the specified positioning function.'},
    {
      title:"Can a stiffness break reveal retained clamp force?",
      prompt:"A simulated single-bolt tensile test shows a slope of 0.003 mm/kN on a graph of crosshead travel from the zero-load position against separating load up to 12 kN, then 0.006 mm/kN. The load frame contributes 0.002 mm/kN in series throughout. Assume a centered, linear joint and a slope break caused only by complete separation. Infer the retained preload.",
      steps:[
        {text:"Remove the frame travel per kilonewton before taking reciprocals. While closed, bolt stretch and member unloading share the same displacement. Only the bolt resists further opening.",math:"k_b+k_m=\\frac1{0.003-0.002}=1000,\\qquad k_b=\\frac1{0.006-0.002}=250\\quad(\\mathrm{kN/mm})"},
        {text:"Of each additional kilonewton while closed, 0.25 kN increases bolt tension and 0.75 kN removes member compression.",math:"C=\\frac{k_b}{k_b+k_m}=0.25"},
        {text:"At separation the entire initial compression has been relieved. The initial tensile preload has the same magnitude.",math:"F_i=(1-C)P_{\\rm sep}=0.75(12)=9.00\\ \\mathrm{kN}"},
      ],
      check:"At 12 kN, actual joint motion is 0.012 mm after subtracting frame travel. The bolt gains 3 kN, bringing it from 9 to 12 kN, exactly the external load when contact force reaches zero.",
    },
  ],
  practice:[
    {kind:'number',label:'Remaining compression',unit:'kN',value:6.6,abs:0.005,slips:[
        {value:11.4,feedback:'The factor 0.30 acts on bolt tension. The members unload by the complementary fraction.'},
      ],prompt:'A single centered bolt retains 15 kN preload. Use bolt stiffness 300 kN/mm and member stiffness 700 kN/mm. Find the compression remaining under a 12 kN axial separating force.',hint:'Only the portion of the external load that bypasses the bolt increment unloads the joint.',
      solution:[
        {text:'The stiffness fraction is 300/(300 + 700) = 0.30.'},
        {text:'Remaining compression is 15 − 0.70(12) = 6.6 kN.'},
      ],check:'Bolt tension is 18.6 kN. Subtract 6.6 kN to recover the applied force.'},
    {kind:'number',label:'Bolt stress amplitude',unit:'MPa',value:50,abs:0.05,slips:[
        {value:33.333,feedback:'The upper endpoint is beyond separation. Its bolt force exceeds the extrapolated closed-joint value.'},
      ],prompt:'A bolt of stress area 60 mm² initially carries 10 kN. Use C = 0.25. Applied tension cycles between 0 and 16 kN. Compute nominal stress amplitude using the opening condition.',hint:'Locate separation before converting the applied force range to a bolt force range.',
      solution:[
        {text:'The transition is at 10/0.75 ≈ 13.33 kN. Force endpoints are 10 and 16 kN.'},
        {text:'The amplitude is 3000 N divided by 60 mm², or 50 MPa.'},
      ],check:'Mean stress is about 216.7 MPa. Adding the amplitude recovers 16 kN divided by area.'},
    {kind:'number',label:'Shear capacity',unit:'kN',value:3.6,abs:0,context:'specified limit',
      limitFeedback:{
        below:'This shear is below the limiting friction force on the single interface. Use the full residual compression.',
        above:'This shear exceeds the available static friction after the axial load reduces the clamp.',
      },
      slips:[
        {value:4.8,feedback:'This is the initial threshold before applying the separating load.'},
      ],prompt:'Four bolts each retain 6 kN. A total centered axial separating load of 8 kN divides equally. Use C = 0.25 and one interface with μ = 0.20. Find the gross-slip threshold.',hint:'Apply the friction law to the residual normal force across the loaded plane.',
      solution:[
        {text:'The total clamp drops from 24 kN by 0.75(8) = 6 kN.'},
        {text:'The remaining 18 kN supports 0.20(18) = 3.6 kN at the friction limit.'},
      ],check:'All four equal regions still carry positive compression at this point.'},
    {kind:'choice',correct:1,options:[
        {text:'Both mean force and force amplitude increase.',feedback:'The constant preload term drops out of the difference.'},
        {text:'Mean force rises and amplitude stays fixed.',feedback:'The closed joint adds the same preload increment to both endpoints.'},
        {text:'Mean force stays fixed and amplitude decreases.',feedback:'Changing the stiffness fraction or avoiding opening could reduce the range. Neither occurs here.'},
      ],prompt:'A joint stays closed throughout a force cycle. Raising retained preload alone leaves stiffnesses and the applied force history unchanged. What changes in the ideal bolt loading?',hint:'Subtract the bolt forces at the endpoints of the same cycle.',
      solution:[
        {text:'The endpoint difference is C times the applied force difference.'},
        {text:'The average includes the full preload. This shift can affect a mean-stress fatigue screen.'},
      ],check:'Check the retained clamp and bolt proof limit separately whenever preload changes.'},
  ],
  assignment:{title:'Investigate a locating plate that moves on reversal',brief:'Two equal bolts clamp a plate across one interface. Retained preload per bolt is between 9 and 12 kN and C = 0.20. Total centered separating load varies from 0 to 16 kN and shares equally. Shear magnitude never exceeds 1.5 kN and can reach that value in either direction at the maximum separating load. Use μ = 0.25, stress area 50 mm² per bolt, a nominal peak limit of 300 MPa and amplitude limit of 20 MPa. Use the stated friction model without partial slip.',
    deliverables:['Check opening, slip, peak stress and stress amplitude over the preload range.','Find the minimum retained preload per bolt that can satisfy friction at full load and the maximum permitted by peak stress.','Check a revised interval from 10 to 12 kN and define a displacement measurement that tests the model during reversal.'],
    review:[
        {text:'At 9 kN each retains 9 − 0.8(8) = 2.6 kN compression. Contact persists, but total friction capacity is only 1.30 kN. At 12 kN, peak stress is 13.6 kN divided by 50 mm², or 272 MPa. For either retained preload the force range is 0.20 × 8 = 1.6 kN. Dividing half the range by 50 mm² gives an amplitude of 16 MPa.'},
        {text:'The required compression per bolt is 1.5/(2 × 0.25) = 3 kN. Minimum preload is 9.4 kN. Peak tension may reach 15 kN, so the preload ceiling is 13.4 kN.'},
        {text:'For the revised lower value the threshold rises to 2(0.25)(10 − 6.4) = 1.80 kN. Stress checks remain satisfied. These bounds assume equal load sharing and the specified friction coefficient.'},
        {text:'Measure relative tangential motion on opposite sides of the interface under synchronized axial and reversing shear loads. Distinguish recoverable plate deformation from a residual shift after unloading.'},
      ]},
  readings:[
    {title:'MIT 2.72, bolted joints',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec10/',lookFor:'Recover the load-sharing slopes from the joint stiffness diagram.'},
    {title:'NASA Reference Publication 1228, Fastener Design Manual',url:'https://ntrs.nasa.gov/citations/19900009424',lookFor:'Examine preload variation and connections loaded in tension and shear.'},
    {title:'MIT 2.72, fatigue and modeling methods',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec04/',lookFor:'Compare effects of a change in mean stress and a change in amplitude.'},
  ],
} satisfies Week
