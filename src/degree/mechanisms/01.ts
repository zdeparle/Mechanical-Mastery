import figures from '../figures/mechanisms/01'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Joints, mobility and assembly modes',
  question:'A linkage drawing shows one motor. Does that mean the mechanism has exactly one controllable motion?',
  goals:['Reduce a physical assembly to rigid links and joints with explicit allowed motions.','Count generic planar mobility and identify when the count overstates the number of independent constraints.','Distinguish a continuous degree of freedom from multiple isolated assembly configurations.'],
  needs:['Planar translation and rotation','Independent equations and matrix rank','Triangle inequalities'],
  workshop:'04-02',
  sections:[
    {title:'Start with the motions an interface permits',steps:[
        {text:'One planar rigid body has two position coordinates and an angle. Fixing one body as ground establishes the reference. All parts fastened into one rigid frame count as that single ground link, even if they are separated in a drawing.'},
        {text:'A revolute joint makes two pin centers coincide while permitting relative rotation. A prismatic joint fixes the relative orientation and the transverse offset while permitting one sliding motion. Each removes two relative coordinates in a plane.'},
        {text:'A smooth maintained contact between profiles generally imposes one scalar gap equation. It permits tangential slip. A rolling-without-slip condition adds a velocity restriction when it is justified. If a contact opens, its closed-contact mobility count no longer applies.'},
        {text:'A pin connecting three independent links imposes two binary revolute joints. Attach the second and third links to the first. Counting all three pairs independently would count a coincidence twice.'},
      ]},
    {title:'Count equations, then check independence',steps:[
        {text:'Let n include the ground link, j₁ count binary joints allowing one relative planar motion and j₂ count joints allowing two. The generic planar mobility estimate is the number of moving coordinates minus the number of independent constraints expected from these joints.',math:String.raw`M=3(n-1)-2j_1-j_2`},
        {text:'This count assumes a realizable geometry and independent restrictions. Redundant constraints or a special configuration can change the rank. A different issue arises when a roller can spin freely. The count may be right for the full mechanism while including an internal motion that never changes the tool position.'},
        {text:'For an explicit check let q collect all moving coordinates and write the constraint equations as g(q) = 0. Differentiating gives linear velocity restrictions. At a regular configuration the number of independent instantaneous motions is the number of variables minus the rank of the constraint Jacobian.',math:String.raw`\frac{\partial\mathbf g}{\partial\mathbf q}\dot{\mathbf q}=0,\qquad M_{\rm inst}=\dim\mathbf q-\operatorname{rank}\!\left(\frac{\partial\mathbf g}{\partial\mathbf q}\right)`},
        {text:'At a singular configuration the linearized mobility can rise without a corresponding family of finite motions. Examine the original distance equations on both sides of that configuration before adding an actuator.'},
      ]},
    {title:'Separate branch choice from motion',steps:[
        {text:'A link endpoint constrained to lie a fixed distance from each of two known points lies at an intersection of circles. With radii a and b and center distance d greater than zero, an intersection requires the triangle inequalities.',math:String.raw`|a-b|\le d\le a+b`},
        {text:'Strict inequalities give two mirror assemblies. Equality gives one tangent intersection. With coincident centers and equal radii the circles coincide, which is a different degeneracy. A mechanism can have zero continuous mobility once its input is fixed and still offer two assembly choices.'},
        {text:'To follow a prescribed branch, record the signed area of the defining triangle or the side of a reference line. Watch for zero area, limits of travel and collisions. The joint count alone cannot establish a usable range.'},
      ]},
    {title:'Could the pin move in the direction its velocity equation allows?',steps:[
      {text:'Two rigid links of lengths 10 and 8 cm join a common pin to fixed pivots at (0, 0) and (d, 0) cm respectively. Ignore interference between links. Subtract the two squared distances to eliminate y.',
        math:'x^2+y^2=100,\\quad (x-d)^2+y^2=64,\\quad 2dx=36+d^2'},
      {text:'For d = 6 cm, the pin can sit at (6, 8) or (6, −8) cm. The sign labels the assembly. Neither position allows continuous travel with the pivots fixed.'},
      {text:'Now rebuild with d = 2 cm. The only possible point is (10, 0) cm. Yet both first derivatives of the distance constraints give just one restriction, zero horizontal velocity. Why does the vertical component seem free?'},
      {text:'At this pose a vertical step changes each squared distance only to second order. Differentiate both constraints again and use the known zero horizontal speed.',
        math:'10\\ddot x+\\dot y^2=0,\\qquad 8\\ddot x+\\dot y^2=0'},
      {text:'The same horizontal acceleration must satisfy both. Subtraction forces it to vanish and then the vertical speed must vanish too. A single linearized test missed this obstruction.'}
    ]},
  ],
  worked:[
    {title:'Count a planar positioning stage',prompt:'A horizontal carriage slides on a fixed way. A second carriage slides vertically relative to the first. A link is pinned between ground and the second carriage. Find the generic mobility, ignoring stops and collisions.',
      steps:[
        {text:'Count ground, the two carriages and the link. There are four links, two prismatic joints and two revolute joints. The estimate is 3(4 − 1) − 2(4) = 1.'},
        {text:'The two translating coordinates would be independent without the link. The fixed pin-to-pin length restricts the moving endpoint to a circle.'},
        {text:'Once a horizontal coordinate is prescribed, the vertical position can have two branches. A physical stop can select one.'},
      ],check:'The distance equation gives the same one-dimensional motion at regular points. Write the carriage constraint as x² + y² = L² relative to the ground pin. Differentiating gives xẋ + yẏ = 0. At y = 0, x is nonzero and ẋ must vanish. The linkage can have vertical velocity there even though horizontal position is a poor local input.'},
    {title:'Identify a redundant guide',prompt:'A rigid carriage is constrained by two ideal parallel prismatic joints to the same frame. The guides have perfectly matching orientation and spacing. Does the generic count describe its actual motion?',
      steps:[
        {text:'With two links and two one-motion joints the count gives 3 − 4 = −1. A negative count signals a need to examine the restrictions.'},
        {text:'One exact way fixes the transverse position and rotation. The second, if truly compatible, repeats both constraints. The rank remains two for the three carriage coordinates.'},
        {text:'One longitudinal translation remains. In a real assembly small misalignment can cause binding or loads that depend on compliance.'},
      ],check:'A redundant rigid guide can leave the intended motion unchanged while making reaction sharing indeterminate.'},
    {
      title:"Does the second motion need a second motor?",
      prompt:"A planar crank of radius 40 mm carries a freely spinning roller of radius 10 mm on its end pin. The roller runs in a vertical straight slot in a yoke that slides horizontally on the frame. First allow sliding against one slot wall while contact is maintained. How many independent motions remain? Now require rolling against the right wall. With the crank pointing right and turning counterclockwise at 3 rad/s, can the roller also roll without slip against a second vertical wall on its left?",
      steps:[
        {text:"Count three moving bodies. The crank pivot, the roller pin and the yoke guide each remove two planar freedoms. Touching one slot wall fixes one distance.",math:"M=3(3)-2(3)-1=2"},
        {text:"Crank angle determines yoke position while that contact is maintained. The second freedom is the roller spin, which does not change the yoke stroke. A single motor can control the stroke."},
        {text:"Rolling adds one tangential velocity condition. The roller center now moves up at 120 mm/s while the slot has zero vertical velocity. At the right contact, counterclockwise roller spin adds upward velocity. Solve for the absolute spin.",math:"120+10\\omega_r=0\\quad\\Rightarrow\\quad \\omega_r=-12\\ \\mathrm{rad/s}"},
        {text:"Touching a second wall in a slot exactly one diameter wide repeats the normal constraint. Rolling there would require 120 − 10ωᵣ = 0, demanding +12 rad/s. Both rolling constraints cannot hold during this motion."},
      ],
      check:"With the roller rolling on the right, the point on its left moves up at 240 mm/s. Its center speed is the average of the two opposite rim velocities, (0 + 240)/2 = 120 mm/s.",
    },
  ],
  practice:[
    discrete({kind:'number',label:'Planar mobility',unit:'count',value:1,abs:0.001,slips:[
        {value:3,feedback:'Counting only the pins leaves out both restrictions of the prismatic guide.'},
      ],prompt:'A generic planar slider-crank consists of a grounded frame, a crank, a connecting rod and a slider. It has three revolute joints and one prismatic joint. Find its mobility away from singular positions.',hint:'Include the slider as a link and the slide as a one-motion joint.',
      solution:[
        {text:'The three moving links supply nine planar coordinates.'},
        {text:'The four joints remove eight independent scalar motions. Subtracting gives 9 − 8 = 1 degree of freedom.'},
      ],check:'Prescribing the crank angle locally fixes the remaining positions on a selected nonsingular branch.'},{count:['motion','motions','degree of freedom','degrees of freedom','DOF']}),
    discrete({kind:'number',label:'Binary joint count',unit:'count',value:3,abs:0.001,slips:[
        {value:6,feedback:'Counting every pair separately repeats constraints already enforced through the reference link.'},
      ],prompt:'Four independent links share one ideal planar pin at a common center. How many binary revolute joints represent their independent coincidences?',hint:'Choose one link as the reference for the other three at that pin.',
      solution:[
        {text:'The second link must meet the first at the pin. The third and fourth must meet it there as well.'},
        {text:'Choosing one reference link leaves 4 − 1 = 3 binary joints. Each imposes two scalar position constraints, for six in total.'},
      ],check:'Relative rotations remain free unless another connection restrains them.'},{count:['joint','joints','binary joint','binary joints','revolute joint','revolute joints','binary revolute joint','binary revolute joints']}),
    {kind:'choice',correct:1,options:[
        {text:'Two. Each gear can rotate independently.',feedback:'That would ignore the engaged contact relating their pitch motions.'},
        {text:'One. Either gear sets the other angle.',feedback:'The gear relation removes one independent rotation from the two supported bodies.'},
        {text:'Zero. The tooth contact acts as a pin.',feedback:'A tooth contact supplies a local normal constraint while allowing sliding along the profiles.'},
      ],prompt:'Two external gears rotate on fixed axes. Contact stays engaged with no backlash. How many independent input rotations does this pair have?',hint:'Count the two revolute joints, then the speed relation imposed by the mesh.',
      solution:[
        {text:'Ground and two gears give six moving coordinates. The two fixed axes remove four.'},
        {text:'The engaged mesh adds one independent relation, leaving one input rotation.'},
      ],check:'With a finite backlash gap there can be a short interval with neither driving flank in contact.'},
    {kind:'number',label:'Minimum center distance',unit:'mm',value:25,abs:0,context:'length limit',slips:[
        {value:165,feedback:'This is the maximum spacing for the extended assembly. The minimum occurs at internal tangency.'},
      ],prompt:'Two links of lengths 95 and 70 mm connect a common moving pin to two known centers. Find the minimum distance between the centers for an assembly.',hint:'Check both external and internal tangency of the circles.',
      solution:[
        {text:'The difference of the two lengths is 25 mm. The sum is 165 mm.'},
        {text:'Feasible spacing lies between these bounds inclusive, giving 25 mm as the lower limit.'},
      ],check:'At either bound the three pin centers are collinear.'},
  ],
  assignment:{title:'Decide which branch a pick arm can use',brief:'A planar arm has two serial links, 120 mm and 90 mm long, from a fixed base pivot at (0, 0) to a tool. The 120 mm link connects to the base. Use millimetres for both coordinates. A separate carriage constrains the tool pin to the horizontal line y = 60 mm. Its x coordinate is commanded from 0 to 210 mm. All joints are ideal. Treat the tool connection as a revolute joint to the carriage and neglect link thickness.',
    deliverables:['Count generic mobility and write the closure inequalities in terms of x.','Determine the feasible part of the commanded interval. Find the number of elbow locations at x = 0, 180 and 210 mm.','Compute the two elbow positions at x = 0. Propose a way to label one continuous branch and explain what happens near its outer endpoint.'],
    review:[
        {text:'Ground, two links and one carriage have three pins and one slide. The generic mobility is one. Center spacing must satisfy 30 ≤ √(x² + 60²) ≤ 210 mm.'},
        {text:'The lower condition is always satisfied. The upper bound gives x ≤ √40500 = 201.246 mm on this interval. At x = 0 and 180 mm there are two assemblies. At 210 mm there is none.'},
        {text:'At x = 0 the elbow coordinates satisfy xₑ² + yₑ² = 120² and xₑ² + (yₑ − 60)² = 90². Subtracting gives yₑ = 82.5 mm and xₑ = ±87.14 mm.'},
        {text:'Use the sign of the cross product from base-to-tool and base-to-elbow to distinguish assemblies. At outer tangency the branches meet, the sign vanishes and further positive carriage travel is impossible.'},
      ]},
  readings:[
    {title:'Carnegie Mellon, mechanisms, mobility of planar mechanisms',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt4.html',lookFor:'Compare the restrictions imposed by revolute joints, slides and higher pairs.'},
    {title:'MIT 2.72, constraint-based alignment and preload',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec06/',lookFor:'Relate redundant geometric constraints to the practical alignment of guiding surfaces.'},
    {title:'University of Illinois, four-bar linkages',url:'https://mechref.engr.illinois.edu/dyn/aml.html',lookFor:'Check how different assemblies of one set of lengths produce distinct motion branches.'},
  ],
} satisfies Week
