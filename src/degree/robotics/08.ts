import figures from '../figures/robotics/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Wrenches, virtual work and grasp limits',
  question:'Two grasps can both lift a part. Which one can also resist a torque without sliding or exceeding a joint limit?',
  goals:['Move a force and moment to a specified reference point.','Map an intended endpoint wrench to actuator torques by virtual work.','Check planar grasp equilibrium against friction and contact force constraints.'],
  needs:['Planar moment and cross product','Jacobian as a velocity map','Static friction and paired normal forces'],
  workshop:'04-01',
  sections:[
    {title:'Specify the action, frame and reference point',steps:[
        {text:'A wrench describes a force and its associated moment. In the angular-first twist convention, pair a moment m with angular velocity and a force f with linear velocity. Express the vectors in the same frame and refer the wrench and twist to matching points so their dot product is power.'},
        {text:'Changing the moment reference from point P to origin O uses the displacement from O to P. A pure couple is the same about either point. A nonzero force generally changes the moment when the reference shifts.',math:String.raw`m_O=m_P+(p_P-p_O)\times f,\qquad \mathcal P=m_P^T\omega+f^Tv_P`},
        {text:'State whether the force is exerted by the robot on a part or by the part on the robot. These are opposite members of an action-reaction pair. An omitted sign convention can reverse the actuator command.'},
      ]},
    {title:'Use virtual work to transfer demand',steps:[
        {text:'For an ideal quasistatic arm, define F as the wrench the robot is required to exert on the environment. If the Jacobian maps joint rates to the matching endpoint velocity coordinates, equating input and output power for arbitrary virtual joint rates gives the joint effort needed for F.',math:String.raw`\tau^T\dot q=F^TJ\dot q,\qquad \tau=J^TF`},
        {text:'With the position Jacobian of a planar two-joint arm, F includes only force components. For an independently specified tool couple, add each joint’s angular contribution or use the full planar pose Jacobian. Include gravity, friction and acceleration separately when they matter.'},
        {text:'At a singular pose, a force perpendicular to every achievable endpoint velocity does zero joint work and can map to zero drive torque in the rigid model. It can still produce substantial compressive force in links, bearings and supports. Check structural limits independently.'},
      ]},
    {title:'Constrain the contact forces',steps:[
        {text:'A specified tool force already needs −1.7 N·m from a planar revolute joint. An added local couple M reaches that joint with angular Jacobian entry +1. If the total effort must lie between −2 and +2 N·m, the allowed couple is −0.3 to +3.7 N·m. A positive couple can reduce the original demand. Intersect the signed intervals for all joints with the contact constraints.'},
        {text:'For two opposing planar point contacts on vertical faces, let each normal force have magnitude N, with equal and opposite directions. Under a simple Coulomb model each contact’s tangential force fᵢ is bounded by μN. Compression must be nonnegative and an open contact cannot provide friction.'},
        {text:'Take the contacts at x = −a and x = +a on a horizontal line through the center. For upward resultant W and a required positive counterclockwise contact moment M, equilibrium determines the two tangential forces.',math:String.raw`f_L+f_R=W,\qquad a(f_R-f_L)=M,\qquad |f_i|\le\mu N`},
        {text:'Add and subtract the two balance equations after dividing the moment by a. Then fᵣ = (W + M/a)/2 and fₗ = (W − M/a)/2. If M > aW for an upward lift, the left force points downward even though the pair lifts the object. The symmetric lift condition alone uses only the sum. For example, if each contact permits 15 N tangential magnitude, a 26 N lift uses 13 N per side at zero moment. Only 2 N can shift to the more heavily loaded side. With a = 0.050 m the largest positive moment is 0.050 × (15 − 11) = 0.20 N·m. An added moment redistributes the two tangential loads. A grasp that balances one specified wrench need not resist arbitrary perturbations in three dimensions. Check actual contact locations and the force capacity of each finger mechanism. To see the spatial limitation, take moments about the straight line joining the two contact points. Either point force has zero moment component about that line. With no torsional capacity at either point, an external couple along that line cannot be balanced by increasing the squeeze.'},
      ]},
  ],
  worked:[
    {title:'Check a tool force two ways',prompt:'A two-link arm has its shoulder at (0,0), elbow at (0.4,0) and tool at (0.4,0.3) m. It must exert (+20,−10) N at the tool without an applied couple. Ignore other loads.',
      steps:[
        {text:'About the shoulder the required moment is 0.4(−10) − 0.3(20) = −10 N·m.'},
        {text:'About the elbow only the horizontal force contributes, giving −0.3(20) = −6 N·m.'},
        {text:'The two position Jacobian columns are (−0.3,0.4) and (−0.3,0) m/rad. Their dot products with force give the same −10 and −6 N·m.'},
      ],check:'At joint rates (+1,−1) rad/s the tool moves vertically at 0.4 m/s. Both joint power and tool power equal −4 W.'},
    {title:'Lift and counter a twisting load',prompt:'A gripper must apply 40 N upward and +0.60 N·m about a part center. Each contact lies 30 mm from the center along the x-axis. Use μ = 0.50 and equal normal forces.',
      steps:[
        {text:'The tangential difference is 0.60/0.030 = 20 N. Together the two tangential forces must add to 40 N.'},
        {text:'The left contact provides 10 N upward and the right 30 N upward. The right contact sets the higher friction demand.'},
        {text:'Each jaw needs at least 30/0.50 = 60 N normal force under the model. Without the couple only 40 N per jaw would be needed.'},
      ],check:'At 60 N the right contact is exactly at its friction limit. There is no allowance for lower friction or an increase of the applied moment.'},
    {
      title:"Lateral force can exhaust a gripper’s squeeze budget",
      prompt:"Two point pads touch a plate at (−30,0) and (+30,0) mm about its center. The left normal pushes right and the right normal pushes left in an x-right, y-up frame. Each vertical friction magnitude is limited to half its own normal force. The two normals may sum to at most 120 N. Can the pads exert (+20,+40) N and +0.600 N·m counterclockwise about the center? Repeat with the horizontal force reversed. Ignore other limits.",
      steps:[
        {text:"The normals have zero moment about the center. Upward friction at the right contact produces positive moment. Solve for the signed vertical components in newtons.",math:"f_L+f_R=40,\\qquad0.030(f_R-f_L)=0.600\\quad\\Rightarrow\\quad (f_L,f_R)=(10,30)"},
        {text:"Friction therefore requires at least 20 N of left normal force and 60 N on the right. To push right overall, the left pad must exceed the right by 20 N.",math:"N_L-N_R=20,\\qquad N_L+N_R=2N_R+20\\ge140\\ \\mathrm N"},
        {text:"That exceeds the budget. Reversing the horizontal force leaves the moment equation unchanged. The pair 40 N left and 60 N right now works, with 100 N total."},
      ],
      check:"With reversed force, increasing both normals by 10 N preserves horizontal balance and uses the full budget. Vertical capacities become 25 and 35 N. This adds friction margin while leaving the applied wrench unchanged.",
    },
  ],
  practice:[
    {kind:'number',label:'Moment about base',unit:'N·m',value:-9,abs:0.01,slips:[
        {value:6,feedback:'The horizontal coordinate lies along the force. Use the perpendicular lever arm and sign.'},
      ],prompt:'A horizontal force (+30,0) N is applied at (0.20,0.30) m with no local couple. Find its moment about the origin, positive counterclockwise.',hint:'The perpendicular arm of a horizontal force is the vertical coordinate.',
      solution:[
        {text:'The cross product is xFᵧ − yFₓ.'},
        {text:'Substitution gives 0 − 0.30(30) = −9 N·m.'},
      ],check:'A rightward force above the origin tends to rotate the system clockwise.'},
    {kind:'number',label:'Second joint torque',unit:'N·m',value:5,abs:0.01,slips:[
        {value:-5,feedback:'This would be the generalized reaction from the environment. The question asks for the matching actuator contribution.'},
      ],prompt:'A robot is to exert a force (−40,+10) N on a part. The second column of its position Jacobian is (−0.10,+0.10) m/rad at the point of application. Compute the ideal second joint contribution for this load.',hint:'Take the column dot product with the force exerted by the robot.',
      solution:[
        {text:'Multiply corresponding components to obtain +4 and +1 N·m.'},
        {text:'Their sum is +5 N·m.'},
      ],check:'At unit second joint rate and zero other rates the output power would be +5 W.'},
    {kind:'choice',correct:1,options:[
        {text:'The structure has unlimited capacity for axial force.',feedback:'A kinematic force map contains no check for buckling, yielding or bearing load.'},
        {text:'Members carry axial force at zero first-order joint work.',feedback:'A force in the null space of the transpose can have a structural load path.'},
        {text:'Zero drive torque means no axial force.',feedback:'An axial reaction can pass through a joint center with zero moment arm.'},
      ],prompt:'A fully extended horizontal arm can transmit an ideal axial force with zero calculated joint torques. What is the correct design inference?',hint:'Consider the velocity columns and then the axial forces in the physical members.',
      solution:[
        {text:'Under the axial force the instantaneously available tool velocities are perpendicular to the force.'},
        {text:'The individual links can still carry equal and opposite end forces. A slight angular error also creates nonzero torque demand.'},
      ],check:'Evaluate structural stability, transmission loads and alignment variation before using such a pose for force transmission.'},
    {kind:'number',label:'Required normal force per contact',unit:'N',value:100,abs:0.1,slips:[
        {value:75,feedback:'This covers the centered lift alone. The couple raises the force required on one side.'},
      ],prompt:'A grasp must supply 60 N upward and a +1.0 N·m couple. Contacts lie at x = ±0.050 m. With μ = 0.40 and equal normal loads, find the minimum normal force per contact in the stated planar model.',hint:'Use the moment to determine the difference between tangential forces before applying the friction bound.',
      solution:[
        {text:'The difference is 1/0.050 = 20 N. Combining with a 60 N sum gives 20 and 40 N upward.'},
        {text:'The larger tangential load needs 40/0.40 = 100 N normal force at each equally driven jaw.'},
      ],check:'Reversing moment exchanges the left and right demands without changing the minimum equal normal force.'},
  ],
  assignment:{title:'Audit a grasp and the arm that carries it',brief:'A two-link arm moves in the xy plane, with +y up on the diagram and positive joint rotations counterclockwise. The shoulder is at (0,0), elbow at (0.30,0) and tool at (0.30,0.20) m. A task requires the robot to exert a +50 N vertical in-plane force and a +0.80 N·m local couple at the tool center. Disregard gravity and dynamics of the arm. Limits are 16 and 1 N·m magnitude for the two joints. A symmetric gripper at the center has contacts x = ±0.040 m relative to the center and normal capacity 90 N per contact. Friction coefficient lies between 0.35 and 0.50.',
    deliverables:['Calculate the force and moment contributions to each joint and check both torque limits.','Solve for the gripper tangential forces and the least friction coefficient needed at maximum normal force.','Determine the largest positive couple feasible at μ = 0.35 for a 50 N force, considering the arm and gripper together.'],
    review:[
        {text:'The force contributes +15 N·m at the shoulder and zero at the elbow. Both planar joint rotations contribute to tool heading, so the local couple adds +0.80 N·m to each. The totals 15.80 and 0.80 N·m pass.'},
        {text:'The required tangential forces are 15 and 35 N. Friction coefficient must reach 35/90 ≈ 0.389 at maximum normal force. The grasp cannot be guaranteed over the specified interval.'},
        {text:'At μ = 0.35 each tangential capacity is 31.5 N. For maximum positive couple use 31.5 N on the right and 18.5 N on the left. The resulting couple is 0.040(13) = 0.52 N·m.'},
        {text:'The shoulder and elbow each permit a total positive tool couple up to 1 N·m at this force. At 0.52 N·m the joint torques are 15.52 and 0.52 N·m, leaving 0.48 N·m at each actuator. Contact friction governs the combined model. A physical change to contact spacing requires checking geometry and the changed grasp as well.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, wrenches',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-4-wrenches/',lookFor:'Relate the reference point of a wrench to the corresponding power expression.'},
    {title:'Northwestern, Modern Robotics, statics of open chains',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-2-statics-of-open-chains/',lookFor:'Derive the joint effort map through virtual work.'},
    {title:'Northwestern, Modern Robotics, friction at contacts',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/12-2-1-friction/',lookFor:'Connect normal force, tangential capacity and a possible slip direction.'},
    {title:'Northwestern, Modern Robotics, force closure',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/12-2-3-force-closure/',lookFor:'Distinguish resisting a selected wrench from resisting arbitrary small wrench perturbations.'},
  ],
} satisfies Week
