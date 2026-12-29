import figures from '../figures/machine/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Compression spring geometry and rate',
  question:'Why does a slight increase in wire diameter make a coil much stiffer, and when can that change increase wire stress?',
  goals:['Derive spring rate from torsion of the wire.','Distinguish active turns, mean coil diameter and wire diameter.','Evaluate corrected shear stress under a force limit and a travel limit.'],
  needs:['Torsion of a solid circular shaft','Elastic strain energy','Powers and ratios'],
  workshop:'05-04',
  onPaper: {
    after:"Distinguish force control from imposed compression",
    title:"A thicker spring in a flexible frame",
    ask:"Does thicker wire raise nominal shear when the actuator moves 4 mm? The actuator compresses a coil and a flexible frame in series. Each has stiffness 16 N/mm and starts unloaded. Increase wire diameter by a factor of 1.5 at fixed mean diameter, active turns and material. Use linear springs with no turn contact. Compare torsional shear alone, ignoring direct shear and curvature.",
    steps:[
      {text:"The frame and coil carry one force, but they share the stroke. Add their deflections. Initially each takes 2 mm and the force is 32 N.",
        math:"4=\\frac{F}{k_c}+\\frac{F}{16}\\quad\\text{in mm}"},
      {text:"The fourth-power rate change stiffens the coil. The frame now takes most of the motion.",
        math:"\\begin{aligned}k_c'&=16(1.5)^4=81\\ \\mathrm{N/mm}\\\\F'&=\\frac{4(16)(81)}{16+81}\\approx53.44\\ \\mathrm N\\end{aligned}"},
      {text:"At fixed mean diameter nominal shear scales with force divided by wire diameter cubed. The force rises, but the nominal shear falls to about half its former value.",
        math:"\\frac{\\tau'}{\\tau}=\\frac{F'}{32(1.5)^3}=\\frac{48}{97}\\approx0.495"},
    ],
    verify:"A rigid frame would put all 4 mm into the coil. Then force would rise by 1.5⁴ and nominal shear by 1.5. Specifying the actuator stroke alone does not prescribe the spring travel.",
  },
  sections:[
    {title:'A compression spring stores energy in twisted wire',steps:[
        {text:'For a round-wire, close-coiled helix, let d be the wire diameter, D the mean coil diameter and N the number of active turns. The mean circle passes through the center of the wire. Its diameter is the unloaded outside diameter minus d. The spring index C equals D/d.'},
        {text:'Imagine cutting the wire away from an end turn. An axial force F acts roughly D/2 from the cut, producing a twisting moment in the wire. Ignoring helix angle, direct shear energy and end effects gives an active wire length of about πDN and the following strain energy.',math:String.raw`T=\frac{FD}{2},\qquad J=\frac{\pi d^4}{32},\qquad U=\frac{T^2\pi DN}{2GJ}`},
        {text:'Equate that energy to half the product of force and axial deflection x in a linear spring loaded from zero. G measures shear stiffness. Entering G in MPa with both diameters in mm gives k in N/mm.',math:String.raw`x=\frac{8FD^3N}{Gd^4},\qquad k=\frac{F}{x}=\frac{Gd^4}{8D^3N}`},
      ]},
    {title:'Specify the ends before counting turns',steps:[
        {text:'An end turn that seats against a flat support can transfer load without twisting like the interior coils. Use the active count from the specified end treatment. A common idealization for squared and ground ends assigns two turns to the ends and the rest to the active body.'},
        {text:'Increasing active turns at fixed D and d adds compliant wire in series. The rate falls while the shear stress under a given force stays nearly the same. Check whether the longer stack can still fit when all coils touch.'},
        {text:'Logarithmic differentiation gives the first-order sensitivities below. With fixed outside diameter, ΔD = −Δd. Combining both diameter terms then gives a relative rate change of roughly (4 + 3/C)Δd/d if G and N stay fixed.',math:String.raw`\frac{\Delta k}{k}\approx\frac{\Delta G}{G}+4\frac{\Delta d}{d}-3\frac{\Delta D}{D}-\frac{\Delta N}{N}`},
      ]},
    {title:'Distinguish force control from imposed compression',steps:[
        {text:'The straight-wire torsion estimate omits the curvature of the helix and transverse shear. For conventional round-wire compression springs use the following Wahl estimate of peak shear on the inner side of the coil. The factor here already includes a direct shear contribution.',math:String.raw`\tau=K_W\frac{8FD}{\pi d^3},\qquad K_W=\frac{4C-1}{4C-4}+\frac{0.615}{C}`},
        {text:'Under fixed force, thicker wire strongly reduces nominal shear. At fixed travel, force itself grows with the fourth power of d. Substituting F = kx gives nominal shear Gdx/(πD²N). With D, N, G and x fixed, a 10% increase in wire diameter raises this nominal stress by 10%, even though the larger wire resists a fixed load more effectively. Recalculate the curvature correction when C changes.'},
        {text:'These estimates assume elastic response without turn contact, significant lateral bowing or dynamic amplification. Verify the stress convention used by a supplied allowable before applying a correction. A supplier curve may already account for the spring geometry.'},
      ]},
  ],
  worked:[
    {title:'Choose the correct diameter and count',prompt:'A squared and ground spring has 27 mm outside diameter, 3 mm wire and ten total turns. Take eight active turns and G = 80 GPa. Determine its change in length and energy at 120 N from zero load.',
      steps:[
        {text:'The mean diameter is 27 − 3 = 24 mm. The index is 8. Use G = 80000 N/mm².'},
        {text:'The rate is 80000(3⁴)/(8 × 24³ × 8) ≈ 7.324 N/mm.'},
        {text:'Compression is 120/7.324 ≈ 16.38 mm and energy is 120(16.384)/2 = 983.04 N·mm, or 0.983 J.'},
      ],check:'Taking all ten turns as active would give 25% more deflection. Confirm the end treatment before blaming a low measured rate on the material.'},
    {title:'Compare stress conventions',prompt:'A second spring with 4 mm wire and mean diameter 32 mm carries 125 N. Estimate the maximum corrected shear and compare it with a 180 MPa limit specified on that basis.',
      steps:[
        {text:'The index is 8. The twisting moment in the wire is 125(16) = 2000 N·mm.'},
        {text:'The nominal torsional stress is 16(2000)/(π × 4³) ≈ 159.2 MPa. The Wahl factor is 31/28 + 0.615/8 ≈ 1.184.'},
        {text:'The corrected estimate is 188.4 MPa. It exceeds the specified limit even though the straight torsion estimate is lower.'},
      ],check:'The applied force is unchanged by adding the correction. The difference describes a local stress distribution that the simple rate model cannot resolve.'},
    {
      title:"When does the nested spring take load?",
      prompt:"A guided platen compresses an outer spring from first contact. A shorter inner spring has 3.00 mm initial clearance. Both use G = 80 GPa. Outer wire diameter, mean coil diameter and active turns are 3 mm, 24 mm and 6. Inner values are 2 mm, 16 mm and 5. The springs do not rub or bind. At a quasistatic 75 N, what travel and force split result?",
      steps:[
        {text:"Use mean diameters and 80,000 N/mm². The individual rates apply only while each spring is in contact.",math:"k=\\frac{Gd^4}{8D^3 n},\\qquad k_o\\approx9.766,\\quad k_i\\approx7.813\\quad(\\mathrm{N/mm})"},
        {text:"At first contact with the inner spring the outer spring already carries 29.30 N. The requested load lies beyond this transition.",math:"F_o=k_o x,\\qquad F_i=k_i\\max(0,x-3)"},
        {text:"Both springs share subsequent travel. Use the unrounded rates to recover the two compressions and their forces.",math:"x=\\frac{75+3k_i}{k_o+k_i}=5.60\\ \\mathrm{mm},\\qquad F_o\\approx54.69\\ \\mathrm N,\\quad F_i\\approx20.31\\ \\mathrm N"},
      ],
      check:"Starting from engagement, an extra 2.60 mm at the sum of the rates takes the load from 29.30 to 75 N. Treating both springs as active from the start would underpredict the travel.",
    },
  ],
  practice:[
    {kind:'number',label:'Axial rate',unit:'N/mm',value:3.75,abs:0.005,slips:[
        {value:2.81743,feedback:'Using the outside diameter lengthens the moment arm and the estimated wire length.'},
      ],prompt:'A spring has 3 mm wire, 33 mm outside diameter, eight active turns and G = 80 GPa. Find its axial rate.',hint:'Follow the centerline of the coiled wire when estimating wire length and moment arm.',
      solution:[
        {text:'The mean diameter is 33 − 3 = 30 mm.'},
        {text:'The rate is 80000(3⁴)/(8 × 30³ × 8) = 3.75 N/mm.'},
      ],check:'A 60 N load would compress this ideal spring by 16 mm.'},
    {kind:'number',label:'Corrected shear',unit:'MPa',value:301.508,abs:0.15,slips:[
        {value:254.648,feedback:'This gives the straight-wire estimate before accounting for curvature and transverse shear.'},
      ],prompt:'A round-wire spring with d = 2 mm and D = 16 mm carries 50 N. Calculate peak shear with the stated Wahl correction.',hint:'Compute the spring index before rounding the numerical factor.',
      solution:[
        {text:'At C = 8, the correction is 1.184018.'},
        {text:'Multiply 8(50)(16)/(π × 2³) by that factor to obtain about 301.51 MPa.'},
      ],check:'The correction exceeds unity, as expected for the locally more highly stressed inner side.'},
    {kind:'choice',correct:1,options:[
        {text:'It decreases to about 75% of its original value.',feedback:'That inverse-cube scaling applies when force is held fixed.'},
        {text:'It increases by 10%.',feedback:'The fourth power in force leaves one positive power of wire diameter after division by d cubed.'},
        {text:'It increases by about 46%.',feedback:'This is the change in force. Wire section resistance also increases.'},
      ],prompt:'Compare two close-coiled springs with equal shear modulus, mean diameter, active count and imposed compression. Only wire diameter increases by 10%. What happens to nominal wire stress from torsion alone?',hint:'Eliminate the unknown force using the rate expression before comparing diameters.',
      solution:[
        {text:'With fixed compression, force scales as d⁴.'},
        {text:'Nominal stress scales as F/d³, leaving a factor of 1.10.'},
      ],check:'A force-limited actuator could fail to reach the original stop with the thicker wire.'},
    {kind:'number',label:'Active turns',unit:'active turns',value:6,abs:0.005,slips:[
        {value:8,feedback:'Eight might represent a total turn count if two end turns are inactive.'},
      ],prompt:'Choose the ideal active turn count for 3 mm wire wound to a 30 mm mean diameter. Require 5 N/mm with G = 80 GPa.',hint:'Move the active count to the left side of the rate equation.',
      solution:[
        {text:'Solve for N by dividing Gd⁴ by 8D³k.'},
        {text:'The result is 80000(81)/(8 × 27000 × 5) = 6 active turns.'},
      ],check:'An otherwise identical eight-active-turn spring is softer by the ratio 6/8.'},
  ],
  assignment:{title:'Choose the active length of a return spring',brief:'Compare seven, eight and nine active turns on 4 mm wire with a mean diameter of 28 mm and G = 80 GPa. Each spring has two additional inactive turns and free length 58 mm. Estimate solid length as total turns times wire diameter. At 160 N require compression from 10 to 12 mm and at least 3 mm remaining before solid. The peak corrected shear limit is 230 MPa. Assume guided quasistatic motion.',
    deliverables:['Tabulate rate, travel, remaining clearance and peak stress for all three candidates.','Choose a spring and examine a 1 mm reduction in free length at unchanged force.','As a separate comparison, restore the original 58 mm free length and replace the force command with 11 mm compression for all three candidates. Compare forces and explain why the largest stress can shift to a different candidate.'],
    review:[
        {text:'The rates from seven to nine active turns are about 16.660, 14.577 and 12.958 N/mm. The corresponding deflections are 9.604, 10.976 and 12.348 mm.'},
        {text:'The clearances are 12.396, 7.024 and 1.652 mm. Each spring reaches about 216.2 MPa at 160 N. Only the eight-turn spring meets all requirements. Its clearance falls to 6.024 mm with the shorter free length.'},
        {text:'At 11 mm travel the forces are about 183.3, 160.35 and 142.53 N. The seven-turn candidate now carries the largest force and reaches approximately 247.6 MPa. The nine-turn spring has 58 − 11 − 4(9 + 2) = 3 mm of clearance. At this command the eight-turn design retains 7 mm and stays below the peak shear limit.'},
        {text:'A decision made under one type of command needs rechecking after the actuator or stop is changed. Identify which quantity the real assembly actually controls.'},
      ]},
  readings:[
    {title:'University of Washington ME 356, helical springs',url:'https://faculty.washington.edu/vkumar/me356/helical_sp.pdf',lookFor:'Relate the wire torque and active length to the axial stiffness expression.'},
    {title:'Fairfield University MEEG 3311, mechanical springs',url:'https://www.faculty.fairfield.edu/wdornfeld/ME311/MEEG3311MachineDesignNotes10.pdf',lookFor:'Check end configurations and the convention used for the stress correction.'},
    {title:'University of Illinois, shear stress and strain in torsion',url:'https://mechref.engr.illinois.edu/sol/torsion.html',lookFor:'Recover the polar moment and surface shear used in the nominal estimate.'},
  ],
} satisfies Week
