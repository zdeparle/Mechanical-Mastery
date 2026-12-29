import figures from '../figures/robotics/12'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Tracking, compliance and force control',
  question:'A robot follows a free-space trajectory closely but pushes too hard when a surface is a millimetre higher than expected. What should the controller regulate?',
  goals:['Derive ideal tracking error dynamics with feedforward and feedback terms.','Predict equilibrium force from robot and environment stiffness.','Allocate compatible motion and contact objectives and test their assumptions.'],
  needs:['Second-order differential equations','Manipulator inverse dynamics','Series stiffness and force balance'],
  workshop:'07-04',
  sections:[
    {title:'Track a physically feasible reference',steps:[
        {text:'Define joint error e = qᵈ − q with the same winding convention as the planned motion. A velocity-input controller can command the desired rate plus a proportional error correction. Under an ideal velocity source with k > 0, subtract the commanded rate from the reference rate. The remaining error decays as e(0) exp(−kt). If a stationary target is sampled and the velocity held for Δt instead, each update multiplies the error by 1 − kΔt. Only 0 < kΔt < 2 makes that multiplier smaller than one in magnitude.',math:String.raw`\dot q_{\rm cmd}=\dot q_d+ke,\qquad \dot e=-ke`},
        {text:'A torque-controlled manipulator needs effort to accelerate its inertia and balance velocity and gravity terms. Under an exact model without unmodeled contact, use the inverse dynamics evaluated at the actual state with a corrected acceleration command.',math:String.raw`\tau=M(q)(\ddot q_d+K_d\dot e+K_pe)+h(q,\dot q)+g_q(q)`},
        {text:'Cancel the matching velocity and gravity terms and solve through the nonsingular mass matrix. Actual acceleration is the desired acceleration plus the signed correction Kd ė + Kp e. Since ë = q̈ᵈ − q̈, that correction enters the error equation with the opposite sign. In one decoupled coordinate choose positive natural frequency ωₙ and damping ratio ζ to set the acceleration feedback gains. These are normalized gains inside the mass multiplication.',math:String.raw`\ddot e+K_d\dot e+K_pe=0,\qquad K_p=\omega_n^2,\qquad K_d=2\zeta\omega_n`},
        {text:'Sampling, delay, actuator saturation, friction, flexible transmission modes and model error change the ideal response. A more aggressive acceleration command may simply hit a torque limit. Check actual tracking and effort under the same duty.'},
      ]},
    {title:'Distinguish a position error from a contact command',steps:[
        {text:'If a stiff position servo tries to move beyond a surface, the force depends on geometry and combined compliance. Model the robot as a spring of rate kᵣ toward its commanded position and the environment as a spring of rate kₑ resisting penetration.'},
        {text:'When the commanded overlap δ is positive at static equilibrium, both paths carry the same force and their deflections add. With unilateral contact the force drops to zero if there is a gap.',math:String.raw`F=\left(\frac1{k_r}+\frac1{k_e}\right)^{-1}\max(0,\delta)`},
        {text:'Let the desired force be 12 N with an allowed range of 8 to 16 N. Write K for combined stiffness in N/mm. An overlap error of ±0.20 mm shifts force by ±0.20K while contact holds. If nominal overlap is limited to 0.75 mm, then',math:String.raw`0.20 K\le4,\qquad \frac{12}{K}\le0.75\quad\Longrightarrow\quad16\le K\le20\quad(\mathrm{N/mm}).`},
        {text:'The smallest nominal overlap in that range is 0.60 mm, so subtracting 0.20 mm still leaves compression. Always recheck contact after using the linear formula.'},
        {text:'An impedance objective specifies a relation between force and motion, often involving effective inertia, damping and stiffness. It can limit sensitivity to geometric error, yet it does not guarantee an exact force independent of surface location or dynamics.'},
      ]},
    {title:'Assign compatible directions',steps:[
        {text:'At a smooth, nearly rigid surface, a polishing tool might track tangential velocity while regulating normal force. Define the surface normal and tangential directions explicitly. Use a measured wrench expressed at the correct point and account for weight and sensor bias.'},
        {text:'In an ideal constrained direction the environment sets position once contact is established. Prescribing an independent incompatible normal position and contact force can produce excessive effort. A hybrid control law separates the selected motion and force directions. For example, measure static normal force after each small move and subtract 0.030 mm of commanded overlap for each newton above target. With effective stiffness 18 N/mm and a fixed surface, an initial excess of 2 N falls by 18 × 0.060 = 1.08 N. The remaining 0.92 N assumes the move has settled and the contact stays closed.'},
        {text:'Before contact there is no reaction to regulate. A free-space approach, contact detection, transition strategy, bounded force response and deliberate release need separate consideration. A large integrator error accumulated during approach can cause overshoot at first contact.'},
      ]},
  ],
  worked:[
    {title:'Check a requested error correction',prompt:'A single joint has inertia 0.20 kg·m², zero velocity and exact gravity compensation of +1.5 N·m at the current pose. A stationary reference is 0.050 rad ahead. Choose ωₙ = 10 rad/s and ζ = 0.8. Find the initial torque demand.',
      steps:[
        {text:'Normalized gains are Kₚ = 100 per second squared and Kd = 16 per second. Initial rate error is zero.'},
        {text:'Corrective acceleration is 100(0.050) = 5 rad/s². Its torque is 0.20(5) = 1.0 N·m.'},
        {text:'Total torque is 2.5 N·m. A 2 N·m actuator could deliver only 0.5 N·m above gravity at that pose.'},
      ],check:'Under that limit the initial acceleration would be 2.5 rad/s². The nominal second-order error equation no longer predicts the actual initial response.'},
    {title:'Compare a tracking strategy with a compliant one',prompt:'A robot commands a point 1.5 mm into a nominal surface of stiffness 60 N/mm. Compare robot stiffnesses 120 and 30 N/mm. Estimate contact force at static equilibrium.',
      steps:[
        {text:'The first pair has equivalent stiffness 120(60)/(120 + 60) = 40 N/mm. Contact force is 60 N.'},
        {text:'The second pair has equivalent stiffness 30(60)/(30 + 60) = 20 N/mm. Contact force is 30 N.'},
        {text:'A 0.5 mm error increasing overlap would add 20 N in the first case and 10 N in the second.'},
      ],check:'At the softer setting the robot deflects 1.0 mm and the surface 0.5 mm under 30 N. Their sum recovers the imposed overlap.'},
    {
      title:"Can a normal load move a tool sideways?",
      prompt:"A planar polishing head has independent robot stiffnesses of 20 N/mm in x and 80 N/mm in y. A frictionless flat surface has normal stiffness 100 N/mm. The inward unit normal is (0.6,0.8) and the tangent is (−0.8,0.6). The unloaded command penetrates the undeformed plane by 0.720 mm along the normal. At static equilibrium, find the contact force magnitude and test a 0.300 mm limit on tangential deviation from the command.",
      steps:[
        {text:"The surface reaction on the head is −F times the inward normal. Divide its components by the respective robot stiffnesses to get actual position minus commanded position in mm.",math:"\\Delta p=(-0.6F/20,-0.8F/80)"},
        {text:"The robot retreats along the normal while the surface compresses. The two displacements must consume the original overlap.",math:"0.720=F\\left(\\frac{0.6^2}{20}+\\frac{0.8^2}{80}+\\frac{1}{100}\\right)=0.036F"},
        {text:"The force is 20.0 N and the tool shift is (−0.600,−0.200) mm. Its projection on the tangent is +0.360 mm, outside the limit. Different axis compliances turn even a purely normal force into a sideways error."},
      ],
      check:"The normal retreat is 0.520 mm and the surface compression is 0.200 mm. They close the overlap. If both robot stiffnesses were equal, the tool shift would be parallel to the reaction and the tangent error would vanish.",
    },
  ],
  practice:[
    reported({kind:'number',unitWords:'v1',label:'Normalized derivative gain',unit:'s⁻¹',value:18,abs:0.01,slips:[
        {value:9,feedback:'The damping term includes twice the damping ratio times natural angular frequency.'},
      ],prompt:'Use the acceleration-form tracking law with ωₙ = 12 rad/s and ζ = 0.75. Find Kd in inverse seconds.',hint:'Match the coefficient of the first derivative of error to the standard second-order equation.',
      solution:[
        {text:'The derivative coefficient is 2ζωₙ.'},
        {text:'It equals 2(0.75)(12) = 18 per second.'},
      ],check:'Multiplying this by rate error gives acceleration, as required inside the acceleration command.'},'nonperiodic rate'),
    {kind:'number',label:'Static contact force',unit:'N',value:24,abs:0.02,slips:[
        {value:36,feedback:'This assigns the full displacement to the environment and ignores robot compliance.'},
      ],prompt:'A robot of stiffness 80 N/mm and a contact of stiffness 40 N/mm experience 0.90 mm commanded overlap. Find the ideal static normal force.',hint:'Use the two elastic deflections whose sum equals the overlap.',
      solution:[
        {text:'Combined compliance is 1/80 + 1/40 = 0.0375 mm/N.'},
        {text:'Dividing 0.90 mm by this compliance gives 24 N.'},
      ],check:'The robot and environment deflect 0.30 and 0.60 mm respectively.'},
    {kind:'choice',correct:0,options:[
        {text:'Track motion tangent to the surface and regulate force in the normal direction.',feedback:'The contact determines normal position while its reaction can be adjusted through effort.'},
        {text:'Independently command arbitrary force and arbitrary position in the same normal direction.',feedback:'At a rigid contact the chosen position may be inconsistent with the requested normal reaction.'},
        {text:'Apply a large constant contact-force error before touching and accumulate it indefinitely.',feedback:'Stored error can cause excessive demand at contact and does not establish a controlled approach.'},
      ],prompt:'A tool must move along a rigid planar surface while maintaining a prescribed normal reaction. Which idealized objective assignment respects the contact constraint?',hint:'Separate the direction of permitted sliding from the direction in which reaction develops.',
      solution:[
        {text:'Identify a normal and an orthogonal tangent in a known frame.'},
        {text:'Choose the motion objective within the allowed tangent space and the reaction objective in the constrained direction.'},
      ],check:'Friction, uncertain normal orientation and loss of contact may require additional logic and bounds.'},
    {kind:'number',label:'Error after one sample',unit:'mm',value:3,abs:0.005,slips:[
        {value:1,feedback:'This is the displacement completed during the sample. The error is what remains.'},
      ],prompt:'An ideal sampled velocity servo with a stationary target holds a command of k times the position error over each 0.010 s interval. Let k = 25 per second and initial error +4 mm. Find signed error after one interval.',hint:'With a held velocity the movement over the sample is the start-of-sample command times sample duration.',
      solution:[
        {text:'The held command is 25(4) = 100 mm/s and moves the output 1 mm.'},
        {text:'The new error is 4 − 1 = +3 mm.'},
      ],check:'The discrete error multiplier is 1 − kΔt = 0.75. The exact continuously updated feedback law would give a different result.'},
  ],
  assignment:{title:'Specify compliance for a polishing pass',brief:'A polishing head is modeled as a commanded spring in series with an environment stiffness of 100 N/mm. Surface uncertainty changes overlap by ±0.40 mm from the nominal command. Normal force should stay between 20 and 40 N across this interval with a nominal target of 30 N. Candidate robot stiffnesses are 20, 40 and 100 N/mm. Assume static unilateral contact and no friction coupling in this screen.',
    deliverables:['For each stiffness choose the overlap that gives exactly 30 N at nominal geometry. Compute the force interval under the height error.','Check each candidate against a maximum permitted nominal overlap of 1.5 mm. Derive a continuous feasible range of effective stiffness.','Propose a separated motion and force strategy and specify what data would test the model during initial contact and a moving pass.'],
    review:[
        {text:'Effective rates are 16.667, 28.571 and 50 N/mm. Nominal overlaps are 1.80, 1.05 and 0.60 mm. The respective force ranges are about 23.33 to 36.67, 18.57 to 41.43 and 10 to 50 N.'},
        {text:'Only the softest choice meets the force interval, but it exceeds the nominal overlap limit. None of the three qualifies.'},
        {text:'The force tolerance permits effective stiffness at most 10/0.40 = 25 N/mm. The nominal overlap limit requires at least 30/1.5 = 20 N/mm. Solve 1/kᵣ = 1/k_eff − 1/100 for the robot spring. This gives 25 to about 33.33 N/mm. For example, at 30 N/mm the nominal overlap is 1.30 mm and the force spans about 20.77 to 39.23 N.'},
        {text:'Track tangential motion and evaluate normal force control with explicit approach and release states. Measure force, surface displacement, commanded motion and actuator saturation at a common time base. The static interval gives no bound on transient overshoot.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, motion control with torque inputs',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/11-4-motion-control-with-torque-or-force-inputs-part-2-of-3/',lookFor:'Compare acceleration feedback and actual torque commands under a dynamics model.'},
    {title:'Northwestern, Modern Robotics, force control',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/11-5-force-control/',lookFor:'Identify when a measured contact reaction can support a force objective.'},
    {title:'Northwestern, Modern Robotics, hybrid motion and force control',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/11-6-hybrid-motion-force-control/',lookFor:'Examine how permissible velocity and reaction directions differ in constrained motion.'},
    {title:'MIT Robotic Manipulation, manipulator control',url:'https://manipulation.csail.mit.edu/force.html',lookFor:'Relate position tracking, stiffness and contact behavior in a manipulator.'},
  ],
} satisfies Week
