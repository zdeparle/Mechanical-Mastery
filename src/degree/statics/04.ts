import figures from '../figures/statics/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Planar supports and rigid-body equilibrium',
  question:'A carriage moves beyond the last support. When must the first support start pulling downward?',
  goals:[
    'Replace each planar support by the reaction components its construction permits.',
    'Test geometric stability before treating a reaction count as proof of determinacy.',
    'Derive the admissible position range of a moving load with unilateral or limited restraints.',
  ],
  needs:['Moment arms and free couples','Solving signed linear equations and inequalities'],
  workshop:'02-04',
  sections:[
    {title:'Read the connection, then draw the free body',steps:[
      {text:'An unconstrained rigid body in a plane has two translations and one rotation. Imagine moving it a tiny amount at each support. A smooth contact blocks penetration along its normal. A pin blocks both translations of its attachment but lets the body rotate. A clamp also restrains rotation.'},
      {text:'A frictionless roller on a ramp supplies one force normal to the ramp, even when that force has two nonzero components in your axes. A straight link with ideal pins at both ends, negligible weight and no other load supplies one axial force. Balancing moments about either pin places the opposite force on the line through both pins. An ordinary cable can pull only. At a truly fixed connection include a reaction couple along with two force components.'},
      {text:'Remove the surroundings and put those reactions on the body. Mark each line of action, coordinate difference, applied load and free couple. Use the sign of the solution to test the proposed sense. A negative component at a pin is ordinary. A negative compressive reaction at a bare roller means the assumed contact cannot supply equilibrium.'},
    ]},
    {title:'Count independent restraints',steps:[
      {text:'A planar body offers three independent equilibrium equations in the general case. They constrain two resultant force components and one resultant moment.',math:String.raw`\sum F_x=0,\qquad\sum F_y=0,\qquad\sum M_A=0`},
      {text:'Three vertical reactions cannot block horizontal motion. Three reaction lines through a common point cannot resist a pure couple about that point. Either arrangement can fail to support a general load despite having three unknown magnitudes.'},
      {text:'For a pin at A and one roller with reaction R at B, take moments about A. The signed lever d is the moment of a unit reaction about the pin. When d approaches zero a modest load moment can demand a very large reaction.',math:String.raw`R\,d+M_{A,\rm loads}=0,\qquad d=(\mathbf r_{AB}\times\hat{\mathbf n})_z`},
      {text:'More unknown reactions than independent balances in an otherwise stable system usually requires deformation or installation data. Dropping a redundant support to obtain a convenient answer changes the load path.'},
    ]},
    {title:'Turn a balance into a position limit',steps:[
      {text:'Keep the position x of a moving load symbolic. For a downward load P at x measured from a left support, and a right vertical reaction a distance L away, the right reaction contribution is Px/L. That expression remains algebraically valid beyond the span.'},
      {text:'The left reaction contribution is P(1 − x/L), which changes sign beyond L. Combine all load contributions first, then check whether each physical support can supply its total reaction.'},
      {text:'With a position range and a reversible applied horizontal force at fixed height, a reaction can be affine in both variables. Its largest and smallest values occur at corners of the allowed rectangle. If a support opens, recompute for the new support arrangement before predicting further motion.'},
    ]},
  ],
  worked:[
    {title:'Resolve a sloped roller reaction',prompt:'A horizontal light bar is pinned at A. A roller at B, 2.00 m right of A, can push the bar along the unit vector (−0.6, 0.8). A 400 N load acts downward 1.50 m right of A. Find all support forces.',steps:[
      {text:'Take moments about A. Only the vertical roller component has a lever. With positive counterclockwise moment, its contribution balances 600 N·m clockwise.',math:String.raw`2(0.8 R_B)=400(1.5)\quad\Rightarrow\quad R_B=375\,\mathrm N`},
      {text:'B supplies (−225, 300) N. The pin must supply (+225, +100) N to balance the remaining components.'},
      {text:'The roller reaction is compressive and therefore admissible. Its upward component, 300 N, is smaller than the total reaction.'},
    ],check:'About B the pin contributes −200 N·m and the applied load +200 N·m. The horizontal pin component has zero moment about B.'},
    {title:'What goes wrong with a third vertical foot?',prompt:'A rigid horizontal bench has three smooth feet at x = 0, 1 and 2 m on a level floor. Its entire downward load, including its own weight, is equivalent to 900 N at x = 1 m. Find the vertical reactions that satisfy equilibrium and explain what is undetermined.',steps:[
      {text:'By moments about the middle foot, the two end reactions are equal. Call each R. Vertical balance leaves the middle reaction as 900 N minus 2R.'},
      {text:'All three contacts can be nonnegative over an entire interval.',math:String.raw`0\leq R\leq450\,\mathrm N,\qquad R_{\rm mid}=900\,\mathrm N-2R`},
      {text:'Foot stiffnesses and installed heights could select a particular sharing. The idealized bench also lacks any horizontal restraint. A lateral load would expose that separate instability.'},
    ],check:'Equal 300 N reactions and two 450 N end reactions both close the vertical balance. Different installation conditions can lead to different contact sets.'},
    {
      title:"Which wall of a slot carries the roller?",
      prompt:"A light planar bracket pivots at A = (0, 0). A roller at B = (0.30, 0.40) m fits a smooth vertical slot with zero clearance. Model one wall at a time, with no preload. Either wall can exert at most 200 N. A 300 N load acts downward at x = 0.40 m. An actuator pushes upward with adjustable force P at x = 0.50 m. With x right and y up, find the allowed force interval and the wall carrying the roller on each side of the switch. The pin has no force limit.",
      steps:[
        {text:"The slot can apply only a horizontal force H. Take H positive rightward. Its lever arm about A is the 0.40 m height, independent of the roller’s x coordinate.",math:"0.50P-0.40(300)-0.40H=0\\quad\\Rightarrow\\quad H=1.25P-300"},
        {text:"Either sign of H is possible because the two walls face one another. Apply the force limit to its magnitude, in newtons.",math:"-200\\le 1.25P-300\\le200\\quad\\Rightarrow\\quad80\\le P\\le400"},
        {text:"At 240 N the moment from the actuator exactly cancels the load moment. Below that value the right wall pushes left. Above it the left wall pushes right. With no preload both walls are unloaded at the switch."},
      ],
      check:"At P = 80 N the pin force is (200, 220) N. About B its moment is 14 N·m counterclockwise. The two vertical loads give 16 − 30 = −14 N·m, so the moment sum vanishes about this second point.",
    },
  ],
  practice:[
    {kind:'number',label:'Vertical pin reaction, upward positive',unit:'N',value:-150,abs:0.2,
      prompt:'A light horizontal rail has a bolted pin support at x = 0 and a roller pushing upward at x = 2.00 m. A 600 N load acts downward at x = 2.50 m. What is the signed vertical reaction of the pin on the rail?',
      hint:'Take moments about the pin and compare the roller force with the total applied downward load.',
      slips:[{value:150,feedback:'The roller carries more than the entire downward load. Which way must the pin act to balance it?'},{value:750,feedback:'This is the roller reaction. Use vertical balance to obtain the pin reaction.'}],
      solution:[
        {text:'The roller needs 600 × 2.50/2.00 = 750 N upward. Its moment balances the load about the pin.'},
        {text:'The pin reaction is 600 − 750 = −150 N. The connection must hold the rail down.'},
      ],check:'Replacing the pin with a loose foot would remove the required downward action.'},
    {kind:'choice',prompt:'A light horizontal arm is pinned at A. A smooth stop above the arm at B can push only downward, 0.40 m right of A. A suspended load pulls 60 N downward, 0.20 m right of A. With the arm touching the stop, what does a static check show?',
      options:[
        {text:'Contact holds with 30 N downward at B and 90 N upward at A.',feedback:'Those forces balance vertically, but the load and the stop both turn the arm clockwise about A.'},
        {text:'The arm loses contact because balance requires an upward force at B.',feedback:'The stop would have to pull. With contact gone, the clockwise moment of the load remains.'},
        {text:'The stop carries zero force while the pin alone holds the arm level.',feedback:'A pin can balance the weight but cannot supply an independent counterclockwise couple.'},
      ],correct:1,hint:'Assume a positive downward force at B. What sign does the moment equation give it?',
      solution:[
        {text:'Take counterclockwise moments about A. A downward stop force R gives −0.40R − 0.20(60) = 0, with distances in meters and forces in newtons.'},
        {text:'The algebra gives R = −30 N. The stop cannot act upward. If released from rest, the arm turns away from it.'},
      ],check:'Move the stop beneath the arm. An upward reaction of 30 N now balances the moment and the pin supplies the other 30 N.'},
    {kind:'number',label:'Support couple, counterclockwise positive',unit:'N·m',value:105,abs:0.1,
      prompt:'A horizontal cantilever of negligible weight extends 0.750 m rightward from a clamp. At its tip a force of 180 N acts down and a separate 30 N·m couple acts counterclockwise. Find the signed reaction couple at the clamp.',
      hint:'Combine the signed moments of the applied loads before balancing them.',
      slips:[{value:135,feedback:'The tip force alone gives that demand. The applied couple partly offsets it.'},{value:165,feedback:'The two applied effects turn in opposite senses. Check the sign on the applied couple.'}],
      solution:[
        {text:'The force creates −135 N·m and the couple adds +30 N·m. Applied moments sum to −105 N·m.'},
        {text:'The clamp must exert +105 N·m and an upward force of 180 N. The force at the clamp has zero moment about that same point.'},
      ],check:'About the tip, the upward clamp reaction supplies −135 N·m. The two positive couples cancel that moment.'},
    {kind:'number',label:'Least support spacing',unit:'m',value:1.5,abs:0.002,
      prompt:'A horizontal light beam carries 900 N down at x = 1.20 m. A pin is at the origin and an upward roller lies at adjustable x = L. Limit the roller reaction to 720 N. Find the least positive L meeting that bound.',
      hint:'Keep L symbolic in the moment equation. More spacing increases the leverage of the roller.',
      solution:[
        {text:'Taking moments about the pin gives R = (1080 N·m)/L. This decreases as L increases.'},
        {text:'At the smallest permitted spacing the bound is active. Divide 1080 N·m by 720 N to obtain 1.50 m.'},
      ],check:'The pin carries the remaining 180 N upward at this spacing.'},
  ],
  assignment:{
    title:'Set a stop on the inspection carriage',
    brief:'A rail is pinned to a base at A, x = 0. A roller at B, x = 2.40 m, pushes vertically upward. The support points are level. Rail weight 0.800 kN acts at x = 1.20 m. A 1.60 kN carriage load moves from x = 0.400 to 3.20 m. A horizontal hose force H acts 1.00 m above the support line and can take any value from −0.400 to +0.400 kN, with right positive. The roller limit is 2.60 kN. The pin anchorage can pull downward on the rail by at most 0.150 kN. Assume adequate capacity in its other directions.',
    deliverables:[
      'Derive all reactions as functions of H and carriage position. Determine which load combinations give the peak and minimum roller forces.',
      'Find the furthest right stop position that meets every stated limit for all hose forces. Report the controlling reaction and check the other limit.',
      'Repeat with a compression-only vertical support at A. A separate horizontal restraint acts through A with no reaction couple. Explain what a negative reaction would mean for that proposal.',
    ],
    review:[
      {text:'Use kN and meters. A rightward hose force at positive height produces a clockwise moment. The horizontal pin reaction is −H.',math:String.raw`B_y=\frac{0.960+1.60x+H}{2.40},\qquad A_y=2.40-B_y`},
      {text:'Both x and H increase the roller force. The original endpoints give a minimum of 0.500 kN at x = 0.400 m with H = −0.400 kN, and a maximum of 2.700 kN at x = 3.20 m with H = +0.400 kN. The latter would require 0.300 kN downward at A.'},
      {text:'The pin criterion requires Bᵧ ≤ 2.550 kN, stricter than the roller rating. For H = +0.400 kN the condition becomes 0.960 + 1.60x + 0.400 ≤ 2.40(2.550). It gives x ≤ 2.975 m. Using the roller rating alone would allow 3.050 m and overload the pin. The roller has 0.050 kN margin at this mathematical limit.'},
      {text:'Without hold-down, require Bᵧ ≤ 2.400 kN. The right stop must be at or before 2.750 m. At equality A is just unloaded vertically. Further travel under that hose force would require a pulling reaction the loose support cannot supply.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 5.2, Free-Body Diagrams',url:'https://engineeringstatics.org/Chapter_05-free-body-diagrams.html',lookFor:'Inspect the allowed motion of each removed support before adding its reaction.'},
    {title:'Engineering Statics, 5.4, 2D Rigid Body Equilibrium',url:'https://engineeringstatics.org/Chapter_05-2d-rigid-body-equilibrium.html',lookFor:'Choose a moment center that removes two unknown components at once.'},
    {title:'Engineering Statics, 5.6, Stability and Determinacy',url:'https://engineeringstatics.org/Chapter_05-stability-and-determinacy.html',lookFor:'Compare reaction counting with a geometric test for a free rotation.'},
  ],
} satisfies Week
