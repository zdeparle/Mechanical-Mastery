import figures from '../figures/statics/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Frames, internal hinges and machines',
  question:'A gantry balances as a whole. Which way does its center hinge push on each half?',
  goals:[
    'Identify two-force links, multi-force members and ideal pins in a mixed assembly.',
    'Use the zero moment transfer at a hinge to recover reactions hidden in a whole-frame balance.',
    'Calculate force multiplication in a machine and distinguish jaw force from pivot load.',
  ],
  needs:['Rigid-body free-body diagrams and signed moments','Newton’s third law at a joint','Two-force member directions'],
  workshop:'04-02',
  sections:[
    {title:'Find the useful boundary',steps:[
      {text:'A truss model treats each unloaded straight bar as an axial member. A frame or machine often has a bent arm with a pin, an applied load and another connection at three different points. Replacing all of those interactions by one axial force would remove the lever that makes the device work.'},
      {text:'Inspect individual members before solving. A light link held by only two ideal pins and carrying no other load transmits one force along the line joining the pins, even if the link itself is curved. Its internal section forces can still include bending.'},
      {text:'A rigid member acted on by exactly three nonparallel forces and no couple needs concurrent force lines. Take moments about the intersection of two. The third must pass through the same point. Parallel forces require separate force and moment balances.'},
    ]},
    {title:'Separate at a hinge',steps:[
      {text:'An ideal internal pin transmits two planar force components but no couple. On the whole assembly its interaction cancels. On the two separated members use equal and opposite vectors at the same joint.'},
      {text:'Two planar rigid bodies connected by one pin offer six balance equations. The internal pin introduces two shared force unknowns. This can leave four equations for external support components, even though a single rigid body would provide only three.'},
      {text:'Begin with the whole frame when that eliminates internal forces. Then take moments of one isolated half about the internal hinge. The hinge forces drop out, revealing a relation between the external reactions. A rigid welded joint could transfer an additional unknown moment and invalidate that shortcut.'},
      {text:'If more than two members meet at a pin, the forces of two selected members need not be opposites. Isolate the pin itself and balance every attached force, including any applied load at the pin.'},
    ]},
    {title:'Recover the force inside a hinged frame',steps:[
      {text:'Two light rigid arms meet at hinge H = (2, 1) m. Ground pins are at A = (0, 0) on the left and B = (4, 0) m on the right. The left arm receives a counterclockwise couple of 4 kN·m. The right arm carries 6 kN downward at x = 3 m. All pins are ideal.'},
      {text:'The hinge forces cancel on the complete frame. Take moments about A, then balance the vertical forces. Use kilonewtons for force, with right and up positive.',
        math:'\\begin{aligned}4B_y+4-3(6)&=0\\\\B_y&=3.5,\\qquad A_y=2.5\\end{aligned}'},
      {text:'The two horizontal reactions cancel, but their common magnitude is still unknown. Isolate the left arm and take moments about H. The position of A relative to H is (−2, −1) m. The applied couple still acts on this arm.',
        math:'-2A_y+A_x+4=0\\quad\\Rightarrow\\quad A_x=1\\,\\mathrm{kN}'},
      {text:'Force balance on the left now requires H to supply (−1, −2.5) kN. The right arm receives the opposite force. With Bₓ = −1 kN, a separate moment check on the right about H gives 2(3.5) − 1 − 6 = 0 in kN·m.'},
      {text:'Had we drawn the left pin forces along AH, they would contribute no moment about H and could never balance the imposed couple.'}
    ]},
    {title:'Track the action at the tool',steps:[
      {text:'Machines trade motion for force. Isolate one lever and use the perpendicular moment arms of the input and contact forces about its pivot. For opposing moments with no other load, the force ratio follows directly.',math:String.raw`F_{\rm out}d_{\rm out}=F_{\rm in}d_{\rm in}`},
      {text:'The force drawn on a jaw is the workpiece acting on the jaw. Reverse it to report the force the jaw applies to the workpiece. The pivot reaction follows from the vector sum of the forces on that lever.'},
      {text:'Two opposed jaws can apply large forces to a part even though the net external force on it is zero. Report force per face or the vector resultant explicitly. Bearing load and grip force are different design quantities.'},
    ]},
  ],
  worked:[
    {title:'Estimate a clamp pin load',prompt:'One light lever of a clamp pivots at O. The hand pushes down with 70 N at x = −120 mm. A workpiece pushes down on the same lever at x = +20 mm. No other contact acts on it. Find the jaw force on the workpiece and the pin force on this lever.',steps:[
      {text:'The downward hand force at negative x makes a counterclockwise moment. The workpiece reaction balances it on the opposite side.',math:String.raw`70(120)-F(20)=0\quad\Rightarrow\quad F=420\,\mathrm N`},
      {text:'The jaw exerts 420 N upward on the workpiece. The lever receives a downward reaction of that magnitude. Both applied forces on the lever point down, so the pin must push up with 490 N.'},
    ],check:'A pin sized using only the 70 N hand force would miss most of its load. The isolated workpiece would show the opposite direction at this jaw.'},
    {title:'Support a shelf with a diagonal link',prompt:'A light shelf is pinned at O = (0, 0) m. A light link with ideal pins joins the shelf tip (1.20, 0) to a second wall pin (0, −0.90) m. It carries no intermediate loads. A 500 N downward load acts at (0.720, 0) m. Find the signed axial force in the link and the wall reaction at O. Use tension positive.',steps:[
      {text:'From the shelf tip the link direction toward the wall is (−0.8, −0.6). The shelf needs an upward force at its tip to balance the load moment.',math:String.raw`1.20(-0.6T)-0.720(500)=0`},
      {text:'The result T = −500 N indicates compression. The link pushes the shelf with (400, 300) N. The pin at O supplies (−400, 200) N.'},
    ],check:'An ideal cable on the same lower route could not replace this strut. It would pull the tip down.'},
    {
      title:"How close to straight should the press links be?",
      prompt:"Two identical 100 mm links run from a fixed lower pin to a knee pin and then to a punch constrained by a smooth vertical guide directly above the lower pin. The knee sits x mm to the right of the guide, midway up. A 168 N horizontal actuator pushes the knee left. Consider static poses with 0 < x < 100 and a workpiece blocking the punch at each pose. Neglect weight and pin friction. Find the offsets giving at least 300 N upward punch force while neither link exceeds 350 N in compression.",
      steps:[
        {text:"Let h be the vertical rise of one link. Each link has only two pin forces. At the knee their vertical components must cancel. The common compression C supplies two rightward components to balance the actuator."},
        {text:"Use mm for the geometry. The force in each link increases without bound in this ideal calculation as x approaches zero.",math:"h=\\sqrt{100^2-x^2},\\qquad 2C(x/100)=168,\\qquad C=8400/x\\quad(\\mathrm N)"},
        {text:"At the punch the guide supplies the horizontal reaction. The upper link pushes upward with the remainder. Since its horizontal force has magnitude 84 N, the requested output sets a lower bound on C.",math:"F_{\\rm punch}=\\sqrt{C^2-84^2},\\qquad \\sqrt{300^2+84^2}\\le C\\le350"},
        {text:"The link limit sets the smallest offset. The output requirement sets the largest. The rounded upper value below lies just outside the range. If the offset is set in 0.001 mm increments, the last permissible setting is 26.962 mm.",math:"24\\le x\\le\\frac{8400}{\\sqrt{300^2+84^2}}\\approx26.963\\quad(\\mathrm{mm})"},
      ],
      check:"At x = 28 mm each link carries only 300 N. The rise is 96 mm and the upward force is 288 N, below target even though both links pass the compression test.",
    },
  ],
  practice:[
    {kind:'number',label:'Jaw force per face',unit:'N',value:360,abs:0.1,
      prompt:'One plier arm has perpendicular moment arms of 90 mm at the handle and 15 mm at the jaw. A 60 N hand force balances one normal jaw contact about a frictionless pivot. What compressive force does that jaw apply?',
      hint:'Take moments on the one arm. Its pivot force has zero lever about the pivot.',
      slips:[{value:720,feedback:'The requested force is for one face. Counting the opposite jaw again would double the reported contact load.'}],
      solution:[
        {text:'The hand supplies 5400 N·mm. The jaw reaction must supply the same moment magnitude in reverse.'},
        {text:'Dividing by the 15 mm arm gives 360 N. The force on the workpiece has this magnitude and the opposite sense.'},
      ],check:'The lever ratio is six. The force gain has the same ratio.'},
    {kind:'choice',prompt:'A curved bracket in static equilibrium has distinct ideal pins at A and B. Neglect its weight. No other force or couple acts. If both end forces are nonzero, what follows?',
      options:[
        {text:'Each force follows the local tangent at its pin.',feedback:'Those tangents may have different lines. Two separated noncollinear forces would leave an unbalanced moment.'},
        {text:'The curvature allows a force and couple at either pin.',feedback:'An ideal pin allows rotation. Curvature of the member does not change the joint model.'},
        {text:'The forces are equal and opposite along AB.',feedback:'Force balance gives opposite vectors. Moment balance requires a common line through the two pins.'},
      ],correct:2,hint:'Take moments about A. Which direction must the force at B have?',
      solution:[
        {text:'The force through A cannot cancel any moment about A. The force at B must also pass through A, fixing its line.'},
        {text:'The external end forces are collinear. A cut away from their line can still expose an internal bending moment.'},
      ],check:'Adding a load at the curved midpoint would invalidate the two-force idealization.'},
    {kind:'number',label:'Signed horizontal reaction at A',unit:'kN',value:3,abs:0.01,
      prompt:'The left half of a light frame is pinned at A = (0, 0) m and joined to the other half at a frictionless hinge K = (3, 2) m. The vertical reaction at A is known to be 4.00 kN upward. A 3.00 kN downward load acts on the left half at x = 1 m. Find the horizontal reaction at A, right positive.',
      hint:'Balance moments of only the left half about K. The vertical force at A is 3 m left of K, and the horizontal force at A is 2 m below it.',
      slips:[{value:-3,feedback:'A rightward reaction below K creates the positive moment needed to balance the residual clockwise moment.'}],
      solution:[
        {text:'About K, the A vertical reaction contributes −12 kN·m and the downward load adds +6 kN·m.'},
        {text:'The balance 2Aₓ − 12 + 6 = 0 gives Aₓ = +3.00 kN.'},
      ],check:'The hinge force on this half is (−3, −1) kN. Its moment about A is +3 kN·m, balancing the applied load.'},
    {kind:'number',label:'Horizontal force on the pin from member C',unit:'N',value:-80,abs:0.1,
      prompt:'A massless pin joins three members. Member A exerts (120, 50) N on the pin and member B exerts (−40, 70) N. A separate 30 N downward force acts on the pin. Find the signed horizontal force that C applies to the pin, right positive.',
      hint:'Isolate the pin. Sum the given horizontal components before solving for the final one.',
      slips:[{value:80,feedback:'That is the horizontal force on C from the pin. Reverse it for the force C applies to the pin.'}],
      solution:[
        {text:'A and B together supply +80 N horizontally. The extra downward force has no horizontal projection.'},
        {text:'C must act with −80 N horizontally. Its vertical contribution would be −90 N to close the second equation.'},
      ],check:'The vector sum (120, 50) + (−40, 70) + (0, −30) + (−80, −90) vanishes.'},
  ],
  assignment:{
    title:'Check the center hinge of a portable gantry',
    brief:'Two rigid halves meet at an ideal internal hinge K = (2, 2) m. Ground pins are A = (0, 0) on the left and B = (5, 0) on the right. Neglect frame weight. On the left half a 4.00 kN downward load acts at x = 1 m. On the right half a horizontal force H acts at y = 1.50 m. It varies between −0.800 and +0.800 kN, positive rightward. Limit the magnitude of the hinge force between the halves to 1.50 kN.',
    deliverables:[
      'Find all four ground reactions as functions of H. Identify which equation requires separating the two halves.',
      'Compute both components of the force at K on the left half. Test the full H range against the hinge criterion.',
      'Find the permitted part of the original interval and the largest symmetric ±H rating it would support. Verify the right half separately at H = 0.',
    ],
    review:[
      {text:'Using kN and meters, the assembly moment balance about A is 5Bᵧ − 4(1) − 1.50H = 0. Thus Bᵧ = 0.8 + 0.3H and vertical balance gives Aᵧ = 3.2 − 0.3H. On the left half alone, moments about K give 2Aₓ − 2Aᵧ + 4 = 0. Thus Aₓ = 1.2 − 0.3H and Bₓ = −1.2 − 0.7H.'},
      {text:'The hinge on the left acts with components (−1.2 + 0.3H, 0.8 + 0.3H) kN. The squared force is convex, so its maximum over a closed interval occurs at an endpoint.',math:String.raw`|K|^2=2.08-0.24H+0.18H^2`},
      {text:'The two endpoint magnitudes are 1.5451 kN at −0.800 and 1.4153 kN at +0.800. Require 0.18H² − 0.24H − 0.17 ≤ 0. The positive root exceeds +0.800 kN. The negative root sets the lower endpoint of the range.',math:String.raw`H_{\min}=\frac{0.24-\sqrt{0.24^2+4(0.18)(0.17)}}{0.36}\approx-0.51184464\ \mathrm{kN},\quad H_{\min}\le H\le0.800\ \mathrm{kN}`},
      {text:'The largest symmetric range about zero has magnitude −Hₘᵢₙ at each end. In 0.001 kN increments choose ±0.511 kN. A setting of −0.512 kN already exceeds the hinge limit.'},
      {text:'At H = 0 the right half has a hinge force (1.2, −0.8) kN and a pin force (−1.2, 0.8) kN. They lie along KB, whose direction is (3, −2). This two-force check also verifies the sign reversal across the hinge.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 6.2, Interactions between members',url:'https://engineeringstatics.org/Chapter_06-interactions-between-members.html',lookFor:'Check how a joint with three members differs from an isolated two-member connection.'},
    {title:'Engineering Statics, 6.6, Frames and Machines',url:'https://engineeringstatics.org/frames-and-machines.html',lookFor:'Identify when separating one rigid member exposes a useful independent equation.'},
  ],
} satisfies Week
