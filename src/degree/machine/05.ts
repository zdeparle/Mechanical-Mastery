import figures from '../figures/machine/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Bolt preload and joint stiffness',
  question:'How can a tightening torque that works on one joint leave an identical-looking joint loose or overloaded?',
  goals:['Compute the effective axial stiffness of a stepped fastener.','Relate tightening displacement and subsequent settlement to clamp force.','Distinguish a feasible torque setting from a nominal preload estimate.'],
  needs:['Axial extension of a uniform bar','Linear springs in series','Multiplication and division of positive bounds'],
  workshop:'08-02',
  sections:[
    {title:'Find the closed force loop',steps:[
        {text:'With no external load, an ideal centered joint contains tension in the bolt and equal compression in the clamped members. The axial force returns under the head and nut through the compressed material. Isolating the complete joint hides this pair of internal forces.'},
        {text:'Approximate the bolt by a series of tensile segments. Use a shank area for the smooth portion and a specified effective area for the threaded portion. Effective lengths may include compliance of the head and engaged threads. A thread stress area is a supplied property in this model.'},
        {text:'Each segment carries the same force and adds extension. For member stiffness use a supplied compression model, measurement or a justified effective loaded area. Load spreading under the washers usually makes the effective area different from the entire flange area.',math:String.raw`\frac{1}{k_b}=\sum_i\frac{L_i}{E_iA_i},\qquad \delta_b=\frac{F_i}{k_b},\qquad \delta_m=\frac{F_i}{k_m}`},
      ]},
    {title:'Turn advance is shared between two elastic changes',steps:[
        {text:'From a specified snug condition, ideal nut advance stretches the bolt and shortens the clamped stack. Their displacement magnitudes add. For a single-start thread the lead p equals its pitch. Let θ be additional turning angle in radians, with the bolt prevented from turning.',math:String.raw`a=\frac{p\theta}{2\pi},\qquad \Delta F=\frac{a}{1/k_b+1/k_m}`},
        {text:'If contact asperities flatten permanently after tightening, part of the imposed advance is lost. At fixed nut position, permanent thickness loss e removes the same amount from the elastic advance. Starting from preload Fᵢ, the remaining clamp is the larger of zero and Fᵢ − e/(1/kᵦ + 1/kₘ).'},
        {text:'A longer compliant bolt can reduce force loss from the same settlement. Check its required extension space and its loading under external force. This simple law assumes the seating surfaces remain engaged and both parts unload approximately linearly.'},
      ]},
    {title:'Infer force cautiously from torque',steps:[
        {text:'A common empirical model uses nominal thread diameter d and a calibrated dimensionless nut factor K. Friction at the thread and bearing faces accounts for much of the applied torque. Surface finish, lubrication and reuse can change K.',math:String.raw`T=KF_i d`},
        {text:'For positive diameter and nut factor, Fᵢ = T/(Kd). With independent bounds, the smallest clamp occurs at low torque and high K. The highest tensile preload occurs at high torque and low K. Check both against a permitted interval at the correct point in the assembly sequence.'},
        {text:'A proof-load screen uses a supplied proof stress times an appropriate tensile stress area. Tightening also produces torsion and local thread stresses. A nominal axial calculation alone cannot establish a permissible assembly process. For a narrow window consider measuring elongation or clamp force directly on representative joints.'},
      ]},
  ],
  worked:[
    {title:'Estimate preload loss in a stepped bolt',prompt:'Use E = 200 GPa for both bolt segments. The first is 30 mm long with area 80 mm², the second 10 mm long with effective area 50 mm². Member stiffness is 800 kN/mm. Find the loss from 0.020 mm permanent settlement after tightening to 18 kN.',
      steps:[
        {text:'The bolt compliance is (30/80 + 10/50)/200 = 0.002875 mm/kN when E is entered as 200 kN/mm².'},
        {text:'Member compliance is 1/800 = 0.00125 mm/kN. Total compliance is 0.004125 mm/kN.'},
        {text:'The force decrease is 0.020/0.004125 ≈ 4.85 kN. About 13.15 kN remains.'},
      ],check:'The original imposed advance is 18(0.004125) = 0.07425 mm. The settlement consumes about 27% of it, consistent with the force loss.'},
    {title:'Screen a proposed torque range',prompt:'An illustrative 10 mm bolt needs 12 to 18 kN immediately after assembly. Tests bound K between 0.16 and 0.24. Does a setting of 28 N·m with ±5% torque error cover that window?',
      steps:[
        {text:'With d in mm and F in kN, the product Fd is numerically in N·m. The applied torque lies between 26.6 and 29.4 N·m.'},
        {text:'The lower force is 26.6/(0.24 × 10) ≈ 11.08 kN. The upper force is 29.4/(0.16 × 10) ≈ 18.38 kN.'},
        {text:'The stated torque process can miss either side. Even with exact torque, the lower clamp requires at least 28.8 N·m while the upper limit permits at most 28.8 N·m.'},
      ],check:'Any nonzero torque uncertainty breaks that exact intersection unless the nut factor range narrows or the design window changes.'},
    {
      title:"Can a settled joint regain too much preload?",
      prompt:"A bolt initially clamps a stack at 11 kN. Before service the stack settles by 0.012 mm. Both then warm uniformly by 100 K over a common 50 mm grip. Expansion coefficients are 23 μm/(m·K) for the stack and 12 μm/(m·K) for the bolt. Stiffnesses are 420 and 180 kN/mm respectively. With no external force, linear elasticity and retained contact, does bolt tension stay below 16 kN?",
      steps:[
        {text:"The stack wants to lengthen more than the bolt. The excess free expansion stretches the bolt and compresses the stack relative to its hot free length.",math:"\\Delta L=(23-12)10^{-6}(50)(100)=0.055\\ \\mathrm{mm}"},
        {text:"A common force change causes both elastic displacements. Add their compliances. Settlement consumes part of the differential expansion.",math:"k_{\\rm eq}=(1/420+1/180)^{-1}=126\\ \\mathrm{kN/mm}"},
        {text:"Settlement reduces tension to 9.488 kN. Warming then adds 6.930 kN, taking the joint slightly above the limit.",math:"F_{\\rm hot}=11+126(0.055-0.012)=16.418\\ \\mathrm{kN}"},
      ],
      check:"The allowable 5 kN increase can absorb only 0.03968 mm elastically. Including settlement, the joint reaches its limit after about 94 K of warming.",
    },
  ],
  practice:[
    {kind:'number',label:'Bolt stiffness',unit:'kN/mm',value:250,abs:0.1,slips:[
        {value:1000,feedback:'Adding both segment stiffnesses would put them side by side under a common extension.'},
      ],prompt:'A bolt model has a 24 mm shank segment of 60 mm² and a 16 mm effective thread segment of 40 mm². Use E = 200 kN/mm² for both. Find the combined axial stiffness.',hint:'The segments lie along a single force path, so add elongations per unit force.',
      solution:[
        {text:'Compliance is 24/(200 × 60) + 16/(200 × 40) = 0.004 mm/kN.'},
        {text:'Its reciprocal is 250 kN/mm.'},
      ],check:'Each half contributes 0.002 mm/kN despite the different lengths and cross sections.'},
    {kind:'number',label:'Preload increase',unit:'kN',value:15,abs:0.01,slips:[
        {value:18.75,feedback:'This assigns all advance to bolt stretch. Include compression of the clamped members.'},
      ],prompt:'After seating, a single-start thread of pitch 1.5 mm advances 30°. Bolt stiffness is 150 kN/mm and stack stiffness is 600 kN/mm. Find the ideal increase in preload.',hint:'Split one twelfth of a turn between bolt stretch and stack compression.',
      solution:[
        {text:'The advance is 1.5(30/360) = 0.125 mm.'},
        {text:'Series stiffness is 120 kN/mm. Added force equals 120(0.125) = 15 kN.'},
      ],check:'Bolt extension is 0.100 mm and member compression is 0.025 mm, summing to the imposed advance.'},
    {kind:'choice',correct:2,options:[
        {text:'A smaller preload because surface friction falls.',feedback:'Lower resistance means more preload at the same torque in the stated model.'},
        {text:'Equal preload because torque is controlled.',feedback:'The torque-to-force relation still contains a surface-dependent factor.'},
        {text:'A greater preload on the lubricated bolt.',feedback:'At fixed torque and diameter, force varies inversely with the nut factor.'},
      ],prompt:'Two otherwise identical bolts receive equal applied torque. One has a verified lower nut factor after lubrication. What does the empirical model predict?',hint:'Rearrange the torque equation with force as the unknown.',
      solution:[
        {text:'The inferred force equals T/(Kd).'},
        {text:'Reducing K reduces the denominator. The same setpoint can give excess preload.'},
      ],check:'A torque specification needs the applicable surface and lubrication condition.'},
    {kind:'number',label:'Remaining clamp',unit:'kN',value:12.8,abs:0.01,slips:[
        {value:3.2,feedback:'This gives the loss. The question asks for the force left after settlement.'},
      ],prompt:'A bolt and clamped member have stiffnesses 200 and 800 kN/mm. Initial preload is 16 kN. Settlement permanently reduces stack height by 0.020 mm. Assuming retained contact, what force remains?',hint:'Translate the lost height into a force decrease using the sum of compliances.',
      solution:[
        {text:'The series stiffness is 1/(1/200 + 1/800) = 160 kN/mm.'},
        {text:'Loss is 3.2 kN and residual force is 16 − 3.2 = 12.8 kN.'},
      ],check:'With zero settlement the formula returns the original 16 kN.'},
  ],
  assignment:{title:'Specify an assembly window that survives settlement',brief:'A model joint with d = 8 mm must retain at least 9 kN after up to 0.010 mm settlement. It may carry no more than 15 kN during assembly. Use bolt and member stiffnesses of 150 and 450 kN/mm. Applied torque varies by ±4% of setpoint. An initial process has K between 0.16 and 0.23. An alternative process narrows K to 0.18 through 0.21. Treat the input bounds as independent.',
    deliverables:['Convert settlement to a required minimum assembly force.','Determine the allowable nominal torque interval for each process and choose a setting if possible.','Check both limits at your setting and propose a force-based verification on sample assemblies.'],
    review:[
        {text:'Series stiffness is 112.5 kN/mm. The largest force drop is 1.125 kN, so assembly force must reach at least 10.125 kN.'},
        {text:'For the first process the lower setpoint is 10.125(0.23)(8)/0.96 ≈ 19.406 N·m while the upper is 15(0.16)(8)/1.04 ≈ 18.462 N·m. The interval is empty.'},
        {text:'The alternative yields about 17.719 to 20.769 N·m. At 19 N·m the smallest retained clamp is 19(0.96)/(0.21 × 8) − 1.125 ≈ 9.732 kN. The greatest assembly force is 19(1.04)/(0.18 × 8) ≈ 13.722 kN. Use no settlement credit for this check because the limit applies during assembly.'},
        {text:'Check installed elongation under controlled temperature against a calibrated force relation before and after representative seating cycles. Record the actual surface condition and repeatability as well as the mean force.'},
      ]},
  readings:[
    {title:'MIT 2.72, bolted joints',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec10/',lookFor:'Relate joint deformation to fastener tension and member compression.'},
    {title:'NASA Reference Publication 1228, Fastener Design Manual',url:'https://ntrs.nasa.gov/citations/19900009424',lookFor:'Examine the dependence of torque control on surface condition and lubrication.'},
  ],
} satisfies Week
