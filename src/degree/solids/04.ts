import figures from '../figures/solids/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Compatibility and indeterminate bars',
  question:'A hanger is made slightly short. How much load does it carry before the machine is switched on?',
  goals:[
    'Count independent force and displacement equations for an axial assembly.',
    'Use signed free lengths to handle fabrication error and locked-in forces.',
    'Distinguish equal movement, equal strain and equal force in connected bars.',
  ],
  needs:['Extension and compliance of a uniform bar','Moment equilibrium and small rigid rotations'],
  workshop:'04-02',
  sections:[
    {title:'Equilibrium does not choose every load path',steps:[
      {text:'A rigid plate held by several bars can satisfy force and moment balance for many different force distributions. To select the realized distribution, connect the displacements permitted by geometry to forces through each component’s stiffness.'},
      {text:'For an axial bar let δ be the relative movement of its attachment points measured along the bar, positive for extension. Let δ₀ be the length change it would choose at zero force relative to a common assembly datum. The elastic deformation is the difference.',math:String.raw`N=k(\delta-\delta_0),\qquad k=EA/L`},
      {text:'A bar manufactured short has negative δ₀ in this convention. If forced back to the datum length it carries tension. A heated bar with positive free growth can enter compression. Use the correct stress-free length when defining stiffness or state a small-mismatch approximation.'},
      {text:'Bars in series with an unloaded junction carry the same axial force. Side-by-side parallel bars joining fixed anchors to one translating plate share the same axial movement at the plate. If the anchors are at different heights the bars can have unequal lengths and therefore unequal strain increments.'},
    ]},
    {title:'A rigid plate can tilt',steps:[
      {text:'Consider three vertical hangers with fixed tops attached to a straight rigid spreader. For small motion define d as the downward movement at x = 0 and θ positive for a tilt that lowers the right side. Then each vertical end movement is an affine function of its signed horizontal coordinate.',math:String.raw`\delta_i=d+\theta x_i`},
      {text:'A downward force P at x = a requires two scalar balances. Substitute Nᵢ = kᵢ(d + θxᵢ − δ₀ᵢ) in each balance. In the moment equation the coefficient on θ is Σkᵢxᵢ². The arm enters twice, first in the extension and then in the moment.',math:String.raw`\sum_i N_i=P,\qquad\sum_i x_iN_i=Pa`},
      {text:'A perfectly rigid spreader remains straight, but it need not stay level. Enforcing equal extension everywhere would silently add a restraint against rotation. Verify every tension sign if a member is a cable or a rod that can go slack.'},
    ]},
    {title:'What happens if a hanger goes slack?',steps:[
      {text:'A light horizontal arm pivots at its center. Vertical rods from fixed anchors above it attach at x = −120 and +240 mm relative to the pivot. Their respective axial stiffnesses are 30 and 12 kN/mm. Both start unstressed and remain linearly elastic. Apply 6.24 kN downward at x = 180 mm. Assume small rotation and rods capable of tension and compression.'},
      {text:'The pivot fixes d at zero. With clockwise tilt θ positive, a rod at x extends by θx. Its upward force on the arm is kθx. A negative result pushes down. The same signed x enters again in the moment.',
        math:'[30(120)^2+12(240)^2]\\theta=6.24(180)'},
      {text:'The tilt is 0.001 rad. Left and right extensions are −0.120 and +0.240 mm. The forces are −3.60 and +2.88 kN. The pivot supplies 6.96 kN upward, more than the applied force because the two rods together push down.'},
      {text:'Replace just the left rod by an initially straight cable of the same unstretched length and axial stiffness. The left end rises, so the cable slackens. Drop its moment term and solve again.',
        math:'\\theta=\\frac{6.24(180)}{12(240)^2}=0.001625\\ \\mathrm{rad}'},
      {text:'The right rod now carries 4.68 kN. The new tilt still shortens the left span, confirming the slack assumption. Simply zeroing one force in the original answer would leave an unbalanced moment.'}
    ]},
    {title:'Release a redundant reaction',steps:[
      {text:'A second method is to remove one restraint, calculate the free displacement there and restore the reaction as an unknown load. Choose a released structure that stays stable. Let f be the displacement at the released point from a unit force there in the positive direction.'},
      {text:'Linear elasticity and small motion permit addition of the free movement and the movement from the redundant reaction X. Equate the sum to the support’s prescribed movement.',math:String.raw`\delta_{\rm free}+fX=\delta_{\rm support}`},
      {text:'A negative X means the required support force is opposite to the chosen positive direction. Check whether the support can transmit it. A one-way stop that needs to pull must instead be released.'},
    ]},
  ],
  worked:[
    {title:'Load the junction between two fixed ends',prompt:'A straight horizontal bar is held between rigid walls. The left portion has axial stiffness 30 kN/mm and the right portion 20 kN/mm. Both portions start stress-free. A 10 kN force pulls the junction right. Find the junction movement and axial force in each portion.',steps:[
      {text:'A rightward movement u lengthens the left part by u and shortens the right part by u. Both parts exert leftward forces on the junction.'},
      {text:'The restoring stiffnesses add at the moving node. With force in kN and u in mm, solve 30u + 20u = 10. The node moves 0.200 mm right.'},
      {text:'Axial force in the left part is +6.00 kN and in the right part −4.00 kN. Their signed length changes sum to zero.'},
    ],check:'A mistaken equal-force assumption would assign half the load to each branch and predict two different movements for one junction.'},
    {title:'Bond materials with different free expansion',prompt:'Two parallel bars of length 1.00 m share rigid end plates kept parallel. Their stiffnesses are 40 and 60 kN/mm. A temperature change gives free expansions 0.600 and 0.200 mm. With no net external axial load and no initial stress, find their common extension and forces.',steps:[
      {text:'Call the common length change d in mm. The sum of their signed axial forces is zero.',math:String.raw`40(d-0.600)+60(d-0.200)=0`},
      {text:'Solving gives d = 0.360 mm. The first bar, restrained from expanding fully, carries −9.60 kN. The second is stretched beyond its free length and carries +9.60 kN.'},
    ],check:'The common extension lies between the two free expansions and closer to that of the stiffer bar. The parallelism restraint may carry a moment if the force lines are separated.'},
    {
      title:"Identify when a backup support touches",
      prompt:"A rigid platen translates vertically without rotation. Its guides carry no vertical force. Stack A touches it at zero load and has compression stiffness 60 kN/mm. Stack B has unknown positive stiffness and an initial gap g. Each stack has a linear law while compressed and cannot pull. A static test gives downward movements of 0.10, 0.20 and 0.30 mm under 6, 14 and 30 kN, respectively. Take the readings as exact. Recover g and the stiffness of B. How much of a 22 kN load will B carry?",
      steps:[
        {text:"At displacement u in mm, A carries 60u kN. Subtract that contribution from each measured force to isolate B without assuming when it touches.",math:"P_B=P-60u:\\qquad 0,\\ 2,\\ 12\\quad(\\mathrm{kN})"},
        {text:"The last two observations both have positive reaction. Only their movement increments can be compared directly to infer the stiffness of B.",math:"k_B=\\frac{12-2}{0.30-0.20}=100\\ \\mathrm{kN/mm},\\qquad g=0.20-\\frac{2}{100}=0.180\\ \\mathrm{mm}"},
        {text:"First contact occurs at 60(0.180) = 10.8 kN. At 22 kN both stacks are active, but B compresses by u − g while A compresses by u."},
        {text:"Force balance gives 0.250 mm of travel. Stack A carries 15 kN and B carries 7 kN.",math:"22=60u+100(u-0.180)"},
      ],
      check:"The inferred gap exceeds the first displacement, consistent with zero force in B. The 22 kN trial is halfway between the two fully engaged loads. Its force in B is likewise halfway between 2 and 12 kN.",
    },
  ],
  practice:[
    {kind:'number',label:'Force in the stiffer branch',unit:'kN',value:12,abs:.01,
      prompt:'Two unstressed parallel rods with stiffnesses 30 and 60 kN/mm support a translating rigid plate under 18.0 kN tension. The plate cannot rotate. What tension develops in the stiffer rod?',
      hint:'Calculate the common movement from the sum of the stiffnesses.',
      slips:[{value:9,feedback:'Equal force would require equal stiffnesses here. Both rods undergo the same end displacement.'}],
      solution:[
        {text:'The combined stiffness is 90 kN/mm, giving 0.200 mm movement.'},
        {text:'The 60 kN/mm rod carries 12.0 kN and the other carries the remaining 6.0 kN.'},
      ],check:'Both calculated extensions are 0.200 mm.'},
    {kind:'number',label:'Signed axial force',unit:'kN',value:3,abs:.01,
      prompt:'A bar has a natural length 0.0600 mm shorter than the separation of two rigid attachment points. Assembly fits it between them without moving the supports. For k = 50 kN/mm, find the final axial force, tension positive.',
      hint:'To reach the fixed attachment points, must the bar lengthen or shorten relative to its own relaxed length?',
      slips:[{value:-3,feedback:'The negative mismatch belongs to the free length. Forcing this short bar to the attachment separation stretches it.'}],
      solution:[
        {text:'The prescribed separation change is zero from the nominal datum, but the free change is −0.0600 mm.'},
        {text:'Their difference gives +0.0600 mm of extension and therefore +3.00 kN.'},
      ],check:'The two supports feel equal and opposite forces before any service load is added.'},
    {kind:'choice',prompt:'Two vertical rods of different lengths hang from fixed upper anchors. Both lower ends attach to the same rigid plate, which can translate vertically but cannot rotate. What must agree after a small downward translation?',
      options:[
        {text:'Each rod’s axial strain',feedback:'Strain divides the length change by each original length. Those lengths differ.'},
        {text:'Each rod’s extension',feedback:'Vertical translation moves both lower ends by the same amount and the upper ends stay fixed.'},
        {text:'The stress in each rod',feedback:'Stress depends on strain, material and any free length change. Kinematics alone cannot enforce equal stress.'},
      ],correct:1,hint:'Write the movement of the two lower points on the plate before using either material law.',
      solution:[
        {text:'Rigid vertical translation gives the same vertical movement at every point on the plate. This equals the end-separation change of each rod.'},
        {text:'Only after imposing that equality can the changes be divided by the individual lengths and converted to stresses.'},
      ],check:'If rotation were allowed, even the end-separation changes could differ.'},
    {kind:'number',label:'Reaction, right positive',unit:'kN',value:-6,abs:.01,
      prompt:'Removing a redundant axial restraint leaves a stable assembly. Applied loads then cause 0.420 mm rightward displacement at that point. A positive 1 kN force there adds 0.0600 mm rightward. The real support moves 0.0600 mm right. Find its signed force on the assembly.',
      hint:'Use the actual support movement as the target. Only the excess free displacement must be removed.',
      slips:[{value:-7,feedback:'This would restore the original position exactly. The support itself has moved right.'}],
      solution:[
        {text:'Write the compatibility equation with X in kN.',math:String.raw`0.420+0.0600X=0.0600`},
        {text:'The required X is −6.00 kN. The support pushes or pulls the assembly left.'},
      ],check:'Subtracting 0.360 mm from 0.420 mm leaves the prescribed 0.0600 mm.'},
  ],
  assignment:{
    title:'Measure the effect of one short hanger',
    brief:'Three vertical, compression-capable elastic rods support a light rigid spreader at x = −500, 0 and +500 mm. Their top ends are fixed. Each outer rod has stiffness 100 kN/mm and is stress-free at the horizontal datum. The middle rod has stiffness 80 kN/mm and is 0.0200 mm short at that datum. Allow the spreader to translate vertically and rotate slightly. Use a downward point load of 36.0 kN at adjustable coordinate a on the spreader. Limit each outer force magnitude to 16.0 kN and the middle one to 12.0 kN. Ignore buckling.',
    deliverables:[
      'Calculate the residual forces after assembly, before the point load acts. Show how the free rotation enters the movement equations.',
      'For a = +100 mm, report translation, tilt and three signed rod forces. Check the limits and both equilibrium equations.',
      'Find the allowed range of a under the same load. Decide which part of the analysis would fail if the outer rods were replaced by tension-only links.',
    ],
    review:[
      {text:'With d in mm and θ positive when the right end descends, the outer forces in kN are 100(d − 500θ) and 100(d + 500θ). The central force is 80(d + 0.0200). Before loading, symmetry gives zero tilt and d = −1.60/280 mm. Each outer rod has −0.57143 kN and the middle one +1.14286 kN.'},
      {text:'The applied force changes d to (36 − 1.60)/280 = 0.122857 mm. Moment balance gives the tilt below.',math:String.raw`\theta=\frac{36a}{2(100)(500)^2}`},
      {text:'At a = 100 mm, θ = 0.000072 rad. The forces from left to right are 8.6857, 11.4286 and 15.8857 kN. Their sum is 36 kN. The outer force difference times 500 mm gives 3600 kN·mm.'},
      {text:'The outer forces are 86/7 ± 36a/1000 kN with a in mm. Their largest absolute value is 86/7 + 36|a|/1000 kN. Requiring this to be at most 16 gives |a| ≤ 6500/63 mm, about 103.1746 mm. The middle force stays within its limit. Tension-only outer links could not carry the predicted unloaded compression. The initial contact set and possible slack would need to be solved anew.'},
    ],
  },
  readings:[
    {title:'MIT 2.001, force, deformation and indeterminacy',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec7/',lookFor:'Identify the missing displacement relation in a statically redundant structure.'},
    {title:'University of Illinois, axial loading and thermal effects',url:'https://mechref.engr.illinois.edu/sol/axial.html',lookFor:'Track the sign of a fabrication mismatch and the associated strain.'},
  ],
} satisfies Week
