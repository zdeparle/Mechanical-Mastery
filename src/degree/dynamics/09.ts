import figures from '../figures/dynamics/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Planar force and moment equations',
  question:'A servo arm pivots on an accelerating carriage. Which torque is missing if the pivot is treated as fixed?',
  goals:['Write the planar Newton–Euler equations at the mass center.','Transfer the moment equation to a fixed or accelerating material point.','Find drive torque and bearing reactions from prescribed motion.'],
  needs:['Rigid-body acceleration','Central and parallel-axis inertia','Free-body diagrams with applied couples'],
  workshop:'04-02',
  sections:[
    {title:'Separate translation from rotation',steps:[
        {text:'Choose one rigid body and draw every external force acting on it, including ideal pin forces and any motor couple. For a body of constant mass in an inertial plane, the resultant accelerates its mass center G. The external moment about G changes its angular momentum relative to G.',math:String.raw`\sum F_x=m a_{Gx},\qquad \sum F_y=m a_{Gy},\qquad \sum M_G=I_G\alpha`},
        {text:'These are three scalar equations. Known motion makes them inverse dynamics equations for unknown loads. Known forces can instead determine the motion, subject to geometric constraints. The kinematics and the free body should describe the same object.'},
        {text:'A pin at the mass center can exert a large reaction without contributing a moment there. A pure couple has the same signed moment about every origin and contributes no net force. Reaction forces in different links must appear in opposite pairs when the links are isolated.'},
      ]},
    {title:'Transfer a moment to a moving point',steps:[
        {text:'For any point A, use the moment transfer formula with r from A to G. Replace the resultant force by m times the absolute acceleration of G. This first expression does not require A to be fixed in the body.',math:String.raw`\sum\mathbf M_A=I_G\alpha\mathbf k+\mathbf r_{G/A}\times m\mathbf a_G`},
        {text:'If A is a material point in the body, the rigid acceleration relation separates its translation, angular acceleration and a centripetal term. Taking the moment about A removes the parallel centripetal term. The moment of the tangential term is m|r|²α, since its acceleration is perpendicular to the arm. Adding this term to I_G α gives I_A α by the parallel-axis theorem.',math:String.raw`\sum M_A=I_A\alpha+(\mathbf r_{G/A}\times m\mathbf a_A)_z`},
        {text:'A stationary pivot makes the added term zero. A translating pivot moving at constant velocity also has zero acceleration. An instantaneous center of zero velocity can still have acceleration transverse to r and require the extra term.'},
      ]},
    {title:'Close the reaction equations',steps:[
        {text:'A useful order for prescribed motion is to compute G acceleration first, use force balance for the reaction components and check the torque about two points. When solving for motion at a fixed pivot, the moment equation about that pivot can eliminate both reaction components at once.'},
        {text:'An ideal revolute bearing can supply forces while an adjacent motor supplies the drive couple. Keep those mechanisms distinct even when they act at the same station. The force on the supporting frame is opposite the support force on the arm.'},
        {text:'For an arm sliding in a guide, a calculated reaction sign can indicate contact on the other wall. For a single surface that cannot pull, a negative required normal force means the assumed constraint must be reexamined.'},
      ]},
    {title:'Can a moving hinge change the motor torque?',steps:[
      {text:'A 5 kg plate swings about a driven pin A accelerating at (2, 1.5) m/s². Its center G is (0.20, 0.10) m from A in rightward and upward coordinates. Take clockwise spin 2 rad/s, counterclockwise acceleration 3 rad/s², center inertia 0.08 kg·m² and g = 9.8 m/s². Only weight, pin force and motor couple act.'},
      {text:'Transport the acceleration to G. Then use force balance to infer the pin force R on the plate.',
        math:'\\begin{aligned}\\mathbf a_G&=(2,1.5)+(-0.3,0.6)-(0.8,0.4)\\\\&=(0.9,1.7)\\ \\mathrm{m/s^2}\\\\\\mathbf R&=(4.5,57.5)\\ \\mathrm N\\end{aligned}'},
      {text:'Take counterclockwise moments about G. The upward reaction acts to the left of G, so its moment is clockwise.',
        math:'C-0.20(57.5)+0.10(4.5)=0.08(3),\\qquad C=11.29\\ \\mathrm{N\\,m}'},
      {text:'Taking moments about A removes the reaction. The last 0.50 N·m comes from the pin acceleration. Dropping it would understate the motor torque.',
        math:'C-9.8=0.33(3)+5[0.20(1.5)-0.10(2)]'}
    ]},
  ],
  worked:[
    {title:'Release a horizontal slender rod',prompt:'A uniform 3 kg rod of length 0.80 m extends to the right from a fixed frictionless end pin. It is released from horizontal rest under gravity. Find its initial angular acceleration and the upward pin reaction. Use g = 9.81 m/s².',
      steps:[
        {text:'Take counterclockwise positive. Gravity supplies −mgL/2 about the pin. With end inertia mL²/3, the initial angular acceleration is −3g/(2L) = −18.39 rad/s².'},
        {text:'The center has zero centripetal acceleration at release. Its vertical acceleration is −3g/4. The horizontal reaction vanishes.'},
        {text:'The vertical pin force is m(g − 3g/4) = 7.36 N upward. The difference between weight and pin force is 3mg/4 downward, equal to the required mass times center acceleration.'},
      ],check:'Static vertical equilibrium would predict the full weight at the pin. That would suppress the actual release acceleration.'},
    {title:'Drive an eccentric rotor at constant speed',prompt:'A 4 kg rotor turns at a steady 20 rad/s about a fixed horizontal shaft. In the vertical plane its mass center is instantaneously 30 mm to the right of the shaft. Neglect losses and use g = 9.81 m/s². Find the shaft force and the applied torque for steady speed.',
      steps:[
        {text:'The center acceleration is 20²(0.030) = 12 m/s² toward the shaft. The shaft force on the rotor must be 48 N to the left and 39.24 N upward.'},
        {text:'Gravity exerts −39.24(0.030) = −1.177 N·m about the shaft. Angular acceleration is zero, so the drive supplies +1.177 N·m.'},
        {text:'A quarter turn later the weight passes through the shaft axis and this torque contribution vanishes. The eccentric center still needs radial acceleration.'},
      ],check:'The constant angular speed removes the inertial torque about the shaft. It does not eliminate bearing force or the torque needed to oppose gravity.'},
    {
      title:"When a lift shoe falls away from a tray",
      prompt:"A rigid tray starts level and at rest on two smooth lift shoes. The contacts lie 0.30 m either side of its mass center G at the same height as G. The tray has mass 12 kg and central inertia 0.36 kg·m² for rotation in this vertical plane. The shoes begin moving with accelerations −20 m/s² on the left and +4 m/s² on the right. Take upward as positive and g = 9.80 m/s². Which shoe carries load immediately after startup? Find the angular acceleration. The shoes can push only.",
      steps:[
        {text:"First keep both contacts. With zero initial angular speed the contact accelerations are the center acceleration plus or minus 0.30α. Counterclockwise α raises the right point.",math:"a_G=(-20+4)/2=-8\\ \\mathrm{m/s^2},\\qquad\\alpha=(4+20)/0.60=40\\ \\mathrm{rad/s^2}"},
        {text:"Let L and R be the upward shoe forces in newtons. The two-contact equations would require L = −13.2 N. That solution violates the contact law.",math:"L+R=12(9.80-8)=21.6,\\qquad 0.30(R-L)=0.36(40)"},
        {text:"Release the left shoe and retain the right constraint. Substitute translation and rotation into the acceleration of the right point.",math:"4=a_G+0.30\\alpha=\\frac{R}{12}-9.80+\\frac{0.30^2 R}{0.36}"},
        {text:"The right shoe carries 41.4 N. The tray center accelerates at −6.35 m/s² and the tray turns with +34.5 rad/s² angular acceleration."},
      ],
      check:"The tray point over the released shoe accelerates at −6.35 − 0.30(34.5) = −16.7 m/s². The shoe falls faster. Their gap starts opening at a relative acceleration of +3.3 m/s², consistent with zero contact force.",
    },
  ],
  practice:[
    {kind:'number',label:'Angular acceleration',unit:'rad/s²',value:6,abs:0.005,slips:[
        {value:8,feedback:'The drive torque alone would give this acceleration. Include the resisting couple.'},
      ],prompt:'A flywheel has inertia 0.75 kg·m² about a fixed axle. A +6.0 N·m drive couple acts against a −1.5 N·m friction couple. Find signed angular acceleration.',hint:'Take moments about the fixed axle and use the signed sum of applied couples.',
      solution:[
        {text:'The resulting axle moment is 4.50 N·m.'},
        {text:'Dividing by 0.75 kg·m² yields +6.00 rad/s².'},
      ],check:'A support force through the axle contributes zero moment about this axis.'},
    {kind:'number',label:'Transverse pin force',unit:'N',value:16,abs:0.02,slips:[
        {value:3.2,feedback:'This is the transverse acceleration. Multiply by the mass for the pin force.'},
      ],prompt:'A 5 kg arm rotates in a horizontal plane about a fixed vertical pin. Its center is 0.40 m to the right of the pin. A pure motor couple produces angular acceleration +8 rad/s². With no other horizontal forces, find the pin force component along +y in the plane.',hint:'The transverse acceleration at this orientation comes from angular acceleration times radius.',
      solution:[
        {text:'At this instant the y component of acceleration is 0.40(8) = 3.20 m/s².'},
        {text:'The pin must therefore supply +16.0 N along y.'},
      ],check:'Changing angular speed changes the radial reaction without changing this transverse term at fixed angular acceleration.'},
    {kind:'choice',correct:2,options:[
        {text:'The velocity of A vanishes.',feedback:'A point can be instantaneously still while accelerating transversely to the link.'},
        {text:'The angular speed of the link vanishes.',feedback:'The pivot acceleration can still contribute a moment even at zero speed.'},
        {text:'Acceleration at A lies along AG.',feedback:'The cross product of the offset with the pivot acceleration then vanishes.'},
      ],prompt:'A rigid planar link is attached at A to a moving carriage. Its mass center G is distinct from A and Iₐ is the mass moment about the normal axis through A. Which condition guarantees that the external moment about A equals Iₐα?',hint:'Inspect the direction of the extra moment in the moving-point equation.',
      solution:[
        {text:'The correction is the cross product of the offset from A to G with m times the acceleration of A. It vanishes whenever that acceleration is zero.'},
        {text:'A parallel or antiparallel acceleration makes that correction zero.'},
      ],check:'A stationary pivot is an important special case because its acceleration is zero.'},
    {kind:'number',label:'Required moment',unit:'N·m',value:-0.9,abs:0.005,slips:[
        {value:2.1,feedback:'This is the fixed-pivot term. The accelerating support contributes an additional signed term.'},
      ],prompt:'A 4 kg plate has I about material point A equal to 0.30 kg·m². Its mass center is 0.25 m above A. At this instant A accelerates right at 3 m/s² and α = +7 rad/s². Find the net external moment about A.',hint:'The offset points upward and the pivot acceleration points right. Their cross product points clockwise.',
      solution:[
        {text:'The angular term is +2.1 N·m. The transport correction is −0.25(4)(3) = −3.0 N·m.'},
        {text:'The required net moment is −0.9 N·m.'},
      ],check:'The moment and angular acceleration can have opposite signs about an accelerating point.'},
  ],
  assignment:{title:'Check a moving-base servo arm',brief:'A uniform slender arm of mass 6 kg and length 0.60 m pivots at A on a carriage accelerating to the right at 2.0 m/s². The arm is 30° above the rightward horizontal, turning at −3 rad/s with α = +4 rad/s² in a vertical plane. An ideal pin at A supplies force and a motor applies a couple there. Use g = 9.81 m/s² and counterclockwise positive.',
    deliverables:['Find the center acceleration and both components of the pin force on the arm.','Compute motor torque using moments about A. Check independently by taking moments about G.','Quantify the torque error if the carriage acceleration is omitted. Report the reaction force on the carriage and distinguish it from the load on the arm.'],
    review:[
        {text:'The center offset from A is (0.25981, 0.15000) m. Add the base acceleration, α times the rotated offset and −9 times the offset. The result is (−0.93827, −0.31077) m/s².'},
        {text:'Force balance gives a pin force on the arm of (−5.63, +57.00) N. Its opposite acts on the carriage. The motor housing also receives a reaction couple.'},
        {text:'The end inertia is 0.72 kg·m². About A the net moment is 0.72(4) − 0.15(6)(2) = 1.08 N·m. Gravity contributes −15.292 N·m, so motor torque is +16.372 N·m.'},
        {text:'The vector from G to the pin is (−0.25981, −0.15000) m. Its cross product with the pin force gives (−0.25981)(57.00) − (−0.15)(−5.63) ≈ −15.65 N·m, or −15.652 N·m before rounding the inputs. Adding the motor torque gives 0.720 N·m, equal to 0.18(4). Omitting the pivot correction would overpredict torque by 1.80 N·m.'},
      ]},
  readings:[
    {title:'MIT 2.003SC, equations for rigid-body rotation',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/finding-equations-of-motion-for-rigid-body-rotation/',lookFor:'Identify which point is fixed when reducing the moment balance to inertia times angular acceleration.'},
    {title:'MIT 16.07, planar rigid-body dynamics',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec21/',lookFor:'Check the mass-center equations against moments written about another point.'},
    {title:'MIT 2.003SC, angular momentum and torque',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/angular-momentum-and-torque/',lookFor:'Trace the reference point and direction in the angular momentum balance.'},
  ],
} satisfies Week
