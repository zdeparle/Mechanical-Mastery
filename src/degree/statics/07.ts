import {discrete} from '../discrete'
import type {Week} from '../types'

import figures from '../figures/statics/07'

export default {
  figures,
  id:'07', title:'Trusses by joints and sections',
  question:'A diagonal truss member carries zero force in a balanced test. What happens when the load moves to the next panel?',
  goals:[
    'Distinguish a pin-jointed truss from a frame and test whether a member is a two-force body.',
    'Use joints and local zero-force rules with a consistent tension convention.',
    'Choose a section that isolates a desired member and identify a reversal from tension to compression.',
  ],
  needs:['Joint equilibrium and cable directions','External support reactions','Moments about a chosen point'],
  workshop:'03-01',
  sections:[
    {title:'Earn the axial-force model',steps:[
      {text:'An ideal plane truss uses straight members joined by frictionless pins. External forces act at joints. A member with just two end forces and no other load needs those forces to be collinear, equal and opposite. Moment balance enforces collinearity.'},
      {text:'A load attached between joints, an eccentric connection or a moment-resisting weld can introduce bending. If member weight matters, explicitly decide whether lumping half at each end is a reasonable approximation. A detailed bending check requires a different member model.'},
      {text:'With j plane joints, m axial member forces and r external reaction components, a simple determinate truss needs as many independent joint equations as unknowns. Counting alone cannot detect an unbraced panel or a dependent restraint.',math:String.raw`m+r=2j`},
      {text:'Inspect the topology. Triangles with noncollinear corners resist shape changes with fixed lengths. A four-sided cell can rack unless a diagonal or other restraint controls it. A redundant panel elsewhere can hide this weakness in a numerical count.'},
    ]},
    {title:'Isolate a joint',steps:[
      {text:'First solve the whole truss for external reactions when possible. At an isolated joint draw each unknown member pulling away. Positive force means tension. A negative result indicates compression and reverses both end forces.'},
      {text:'At a joint with two unknown nonparallel directions, use horizontal and vertical balance. Transfer a solved signed force to the next joint using the unit vector pointing away from that new joint. Reversing the unit vector already reverses the force.'},
      {text:'At an unloaded, unsupported joint with just two noncollinear members, both are zero-force members for that loading. With three members of which two are collinear, the third must vanish if no external component acts perpendicular to the pair. Resolve perpendicular to the line to see why.'},
      {text:'A support reaction is an external load on the joint. A member idle in one loading may be needed to resist different loads or prevent an instability. A zero calculation alone never justifies deleting it.'},
    ]},
    {title:'Cut across the panel of interest',steps:[
      {text:'A section exposes the axial forces where it crosses each member. Retain whichever side has simpler external loading. Draw each positive cut force pulling the retained part toward the removed part.'},
      {text:'A planar cut gives at most three independent equations. For example, retain the left piece and let two cut members meet on the lower chord at P. The only other load is a support reaction R acting upward a distance d to the left of P. If the third member lies a height h above P and pulls horizontally right with tension T, moment balance gives −Rd − Th = 0. Thus this upper member is in compression when R > 0. Take moments at the intersection of two cut-force lines to remove both. If two members are parallel, a force balance perpendicular to them can isolate the third.'},
      {text:'Three concurrent unknown lines provide no independent moment about their common intersection. A cut through more than three unknowns can still yield one useful force if a projection or moment removes all the others. Choose the cut for the unknown you need.'},
    ]},
    {title:'Separate two parallel bars in a section cut',steps:[
      {text:'Cut three bars above the lower portion of a stable pin-jointed truss. On the retained portion the two outer bars pull up at (0, 0) and (2, 0) if in tension. The middle bar pulls along (3, 4)/5 at (0.50, 0). Take tension positive. Call the outer forces L on the left and R on the right, and the diagonal force D. All coordinates are in meters with y upward.'},
      {text:'The only known loads are 6 kN left at (0, −1) and 8 kN down at (1, −0.50), both at joints. Neither outer bar carries any horizontal load. Solve horizontally first, then add the vertical components. Use kilonewtons.',
        math:'\\tfrac35D=6\\quad\\Rightarrow\\quad D=10,\\qquad L+R+\\tfrac45D=8'},
      {text:'The diagonal already carries the required 8 kN upward, leaving L + R = 0. The two outer bars can still form a couple. About the origin the leftward force below it turns clockwise. Take counterclockwise positive.',
        math:'2R+0.50(8)-1(6)-1(8)=0'},
      {text:'The right bar is in 5 kN tension and the left in 5 kN compression. Their 10 kN·m couple balances the remaining clockwise moment. If the left bar were a cable, this solution would demand a push it cannot provide.'}
    ]},
  ],
  worked:[
    {title:'Solve the peak joint first',prompt:'A triangular roof truss has a 6 m base and a peak 4 m above its midpoint. A 10 kN downward force acts at the peak. A pin and a vertical roller support the base ends. Find the two sloping member forces and the horizontal tie force.',steps:[
      {text:'The two slope directions from the peak are (−3/5, −4/5) and (3/5, −4/5). Horizontal balance makes their signed axial forces equal. Denote each by S.'},
      {text:'Vertical equilibrium makes S negative. Both slopes push the peak upward.',math:String.raw`-2(4/5)S-10=0\quad\Rightarrow\quad S=-6.25\,\mathrm{kN}`},
      {text:'At the left support the slope pushes 3.75 kN left and 5.00 kN down. The tie supplies 3.75 kN to the right, so it is in tension.'},
    ],check:'Each support carries 5 kN upward. The horizontal components at either end cancel without external horizontal force.'},
    {title:'A king post under two roof loadings',prompt:'Divide the horizontal tie of the roof truss into two collinear members at its midpoint. Connect that midpoint to the peak by a vertical post. Compare the post force with the original 10 kN peak load alone and after adding 2 kN downward at the tie midpoint.',steps:[
      {text:'The two tie members cannot supply a vertical component at the midpoint. In the original loading the post therefore carries zero force.'},
      {text:'After the new load is added the post must pull the midpoint upward by 2 kN. It is in tension. At the peak it now adds 2 kN to the downward demand.'},
      {text:'The two slopes each carry 12/(2 × 0.8) = 7.50 kN in compression. Each tie segment carries 4.50 kN in tension.'},
    ],check:'The sum of the two vertical reactions increases from 10 to 12 kN. The 2 kN in the post is internal to the whole truss.'},
    {
      title:"Can one cable brace handle reversing side load?",
      prompt:"Four weightless bars with ideal end pins form the perimeter of a rectangle A(0,0), B(4,0), C(4,3), D(0,3) in meters. A is pinned and B rests on a smooth horizontal roller. A taut, unprestressed cable braces AC. Joints C and D each carry 3 kN down. A separate horizontal force P at D can be +3 or −3 kN, positive right. Which load can the original rectangular geometry support?",
      steps:[
        {text:"First test the support, using kN and m. Moments about A give the upward roller reaction. Its values are 5.25 and 0.75 kN, so neither case fails at the roller.",math:"4B_y-4(3)-3P=0\\quad\\Rightarrow\\quad B_y=3+0.75P"},
        {text:"Assume tension positive in every member. At D the horizontal force in DC must balance P. At C the same member acts with the opposite direction, and the cable pulls toward A.",math:"N_{DC}=-P,\\qquad -N_{DC}-\\tfrac45 T_{AC}=0"},
        {text:"With P = +3 kN, the cable tension is 3.75 kN. The top bar carries 3 kN compression. With P = −3 kN the equations demand −3.75 kN in the cable, which cannot push."},
        {text:"Once the cable goes slack, the four perimeter bars can sway. A second cable along BD could take tension for the opposite loading direction if its length and connections engage it at the rectangle."},
      ],
      check:"In the rightward case the cable pulls down on C by 2.25 kN. The vertical bar BC must then push up with 3 + 2.25 = 5.25 kN, exactly the roller reaction found from the whole truss.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed force in the rising member',unit:'kN',value:-5,abs:0.01,
      prompt:'An isolated truss joint has a known 4.00 kN upward support reaction. One member runs horizontally right and the other rises along (3, 4) from the joint. There is no other load. Find the force in the rising member, tension positive.',
      hint:'Only the rising member contributes a vertical component. Assume it pulls away from the joint, then keep the algebraic sign.',
      slips:[{value:5,feedback:'A tensile force would pull up alongside the support reaction. The member must push the joint downward.'}],
      solution:[
        {text:'With both member forces assumed tensile, vertical balance gives 4 + 0.8S = 0 in kN.'},
        {text:'The result S = −5.00 kN means compression. Its horizontal component acts 3 kN left.'},
      ],check:'A 3 kN tensile horizontal member completes the force balance.'},
    {kind:'choice',prompt:'At an ideal truss joint two horizontal members extend in opposite directions and a diagonal slopes at 40° to horizontal. A roller pushes upward with a known nonzero force. No other load acts at the joint. Which result follows?',
      options:[
        {text:'The diagonal is a zero-force member.',feedback:'The support applies a vertical force at this joint. The zero-force rule requires the perpendicular external component to vanish.'},
        {text:'The diagonal supplies a downward component.',feedback:'Neither horizontal member can balance the upward support reaction.'},
        {text:'Both horizontal members have the same signed tension.',feedback:'Equal signed forces in the horizontal members would cancel. The loaded diagonal also has a horizontal component to balance.'},
      ],correct:1,hint:'Treat the roller force as part of the isolated joint. Look only at vertical equilibrium.',
      solution:[
        {text:'The upward support force must be balanced by a downward component of the inclined member. Its sign as an axial force depends on whether the member rises or falls away from the joint.'},
        {text:'The horizontal equation then determines the difference between the two horizontal forces. Another joint can provide the remaining information.'},
      ],check:'If the roller force dropped to zero, the inclined member would become a zero-force member for that case.'},
    {kind:'number',label:'Signed force in the upper chord',unit:'kN',value:-18,abs:0.02,
      prompt:'A cut leaves the right end of a truss. Its only external load on this side is 9.00 kN upward at a support 4.00 m right of point P. Two cut member lines pass through P. The remaining cut crosses a horizontal upper chord 2.00 m above P, continuing left into the removed side. Find its force, tension positive.',
      hint:'A tensile upper chord pulls the retained right piece to the left. What moment would that make about P?',
      slips:[{value:18,feedback:'A leftward pull above P would reinforce the support moment. A push is needed to cancel it.'}],
      solution:[
        {text:'The upward support produces +36 kN·m. The assumed tensile upper chord force T produces +2T kN·m with T in kN.'},
        {text:'The other cut forces have zero moment about P. Solve 36 + 2T = 0 to obtain −18.0 kN.'},
      ],check:'The upper chord pushes right. Its 2 m lever supplies 36 kN·m clockwise.'},
    discrete({kind:'number',label:'Member count for a determinate candidate',unit:'count',value:13,abs:0.001,
      prompt:'A plane truss has eight joints, one ideal pin and one vertical roller. How many axial members would make the simple count of unknowns match the joint equations? This count is only a screening test.',
      hint:'Each joint offers two component balances. Include the support unknowns in the total.',
      solution:[
        {text:'Eight joints give sixteen scalar balances. The pin contributes two reaction components and the roller one.'},
        {text:'Counting one axial force per member gives m + 3 = 16. The count balances at m = 13 members.'},
      ],check:'The member layout must still be checked for mechanisms or dependent equations.'},{count:['member','members','bar','bars']}),
  ],
  assignment:{
    title:'Find a reversible diagonal’s load range',
    brief:'Use plane joints A(0,0), B(2,0), C(4,0), F(6,0), D(2,1.5) and E(4,1.5) in meters. The nine members are AB, BC, CF, AD, DE, EF, BD, CE and DC. A is pinned and F has a vertical roller. Apply 6.00 kN down at B and a variable Q from 2 to 10 kN down at C. Treat the members as weightless two-force bars. Member DC can carry 2.00 kN tension or 1.00 kN compression. Member DE has a 10.0 kN compression limit. Check only these two member criteria.',
    deliverables:[
      'Find the vertical reactions as functions of Q. Cut through BC, DC and DE, retain C, E and F, and solve for all three cut forces with tension positive.',
      'Find the load that unloads the diagonal. Determine the allowed interval of Q and identify which condition governs each end.',
      'Check the zero-force case by a joint balance. Decide whether a tension-only replacement for DC could preserve the entire allowed interval.',
    ],
    review:[
      {text:'The nine bars and three reactions match the twelve joint equations. Triangles ABD, BCD, CDE and CEF brace the shape. In kN and meters the whole-truss moment equation about A is 6Fᵧ = 6(2) + 4Q. Thus Fᵧ = 2 + 2Q/3, Aᵧ = 4 + Q/3 and Aₓ = 0. At C the cut diagonal points left and up with direction (−0.8, 0.6).'},
      {text:'Vertical force balance gives the diagonal. Taking moments about C removes both DC and BC. The support is 2 m to the right and the upper chord pulls left at a height of 1.5 m, so 2Fᵧ + 1.5T = 0 for chord tension T. Horizontal balance then gives the bottom chord.',math:String.raw`\begin{aligned}T_{DC}&=(Q-F_y)/0.6=(Q-6)/1.8\\ T_{DE}&=-2F_y/1.5\\ T_{BC}&=-0.8T_{DC}-T_{DE}\end{aligned}`},
      {text:'DC is unloaded at Q = 6. Impose −1 ≤ (Q − 6)/1.8 ≤ 2 for the diagonal. This gives 4.20 ≤ Q ≤ 9.60. At the lower endpoint the diagonal reaches its compression limit. The DE limit requires Fᵧ ≤ 7.50 kN, or Q ≤ 8.25 kN. Together these allow 4.20 through 8.25 kN.'},
      {text:'At Q = 6, the right support carries 6 kN. Joint F gives EF in 10 kN compression and CF in 8 kN tension. The vertical component at E requires CE in 6 kN tension. At C this balances the load, leaving DC unloaded. Below 6 kN the diagonal must push, which a tension-only substitute cannot do.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 6.2, Interactions between members',url:'https://engineeringstatics.org/Chapter_06-interactions-between-members.html',lookFor:'Compare the forces at opposite ends of an isolated two-force member.'},
    {title:'Engineering Statics, 6.4, Method of Joints',url:'https://engineeringstatics.org/method-of-joints.html',lookFor:'Follow the transfer of a solved tension or compression from one joint to the next.'},
    {title:'Engineering Statics, 6.5, Method of Sections',url:'https://engineeringstatics.org/method-of-sections.html',lookFor:'Look for the moment point that removes two unknown cut forces.'},
  ],
} satisfies Week
