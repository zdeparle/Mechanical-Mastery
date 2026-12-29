import figures from '../figures/dynamics/11'
import type {Week} from '../types'

export default {
  figures,
  id:'11', title:'Rigid-body energy and angular impulse',
  question:'A striker hits a hinged arm. Can you choose the contact point so the hinge feels almost no impulse?',
  goals:['Compute kinetic energy and power for a translating and rotating body.','Choose a moment center to simplify a short impact with an unknown support impulse.','Apply restitution at the contact point and check linear momentum of the supported member.'],
  needs:['Center and pivot moments of inertia','Contact velocity and angular acceleration','Impulse and relative separation speed'],
  workshop:'07-02',
  sections:[
    {title:'Account for all kinetic energy once',steps:[
        {text:'Write every particle velocity as the center velocity plus its rotational velocity relative to the center. In the sum of particle energies the cross term contains the first mass moment about G and vanishes. For planar motion the result separates translation and spin.',math:String.raw`K=\frac12 m|\mathbf v_G|^2+\frac12 I_G\omega^2`},
        {text:'For a body turning about a fixed pivot O the center speed is |ω| times the pivot distance. Combining the terms gives Iₒω²/2 by the parallel-axis theorem. Adding the center energy a second time would double-count the translation.'},
        {text:'An applied force contributes power at its own moving point P. A couple contributes its signed moment times the signed angular velocity in the same convention. Opposite signs give negative power. This is why a fixed ideal pin can exert a large force and do zero work, while a moving pin may transfer power between links.',math:String.raw`\dot W=\mathbf F\cdot\mathbf v_P+M\omega`},
      ]},
    {title:'Choose the moment origin for an impact',steps:[
        {text:'During a short impact, force magnitudes can change too quickly to resolve. Integrate the force and moment equations over the contact interval. For a rigid body in a plane, the following angular balance about its mass center uses central inertia.',math:String.raw`m(\mathbf v_G^+-\mathbf v_G^-)=\sum\mathbf J,\qquad I_G(\omega^+-\omega^-)=\int\sum M_G\,dt`},
        {text:'At a stationary pivot O use the angular impulse about O instead. The bearing impulse has zero moment there. If an applied impulse J is perpendicular to a lever arm a throughout the short event, its moment contribution is ±aJ.'},
        {text:'Neglect weight impulse only after checking that the product of weight and contact time is small on the impulse scale of interest. Even if its moment disappears from the pivot equation, an impulsive support reaction can remain essential to linear momentum.'},
      ]},
    {title:'Close impact with the velocity of the actual contact',steps:[
        {text:'Model the striker as a translating particle of mass m approaching a stationary hinged arm at speed u along the contact normal. Assume no other impulse on the striker along that line. A smooth normal impulse at radius a is perpendicular to the arm. Choose positive angular motion to move the contact in the incoming direction. Let J be the impulse on the arm.'},
        {text:'The striker leaves at u − J/m. The arm contact speed is aω, where Iₒω = aJ. Apply restitution between these two surface velocities. The denominator combines inverse striker mass and the rotational response per unit impulse.',math:String.raw`a\omega-(u-J/m)=eu,\qquad J=\frac{(1+e)u}{1/m+a^2/I_O}`},
        {text:'These formulas assume an effectively fixed hinge, planar rigid motion and negligible configuration change during impact. At higher frequencies, flexural waves and bearing compliance can invalidate the rigid-body impulse estimate.'},
      ]},
    {title:'Can the contact rebound while the center keeps advancing?',steps:[
      {text:'A plate slides freely on a smooth table. Its raised lug meets a fixed smooth stop that delivers a leftward impulse of magnitude J. The lug is 0.20 m above the center in plan view. Use mass 5 kg, center inertia 0.20 kg·m² and restitution 0.40. Neglect rotation of the geometry during impact.'},
      {text:'The center approaches to the right at 2.8 m/s. Counterclockwise spin at 4 rad/s slows the lug. Its normal velocity must change from +2.0 to −0.80 m/s.',
        math:'v_P=v_G-0.20\\omega'},
      {text:'The impulse slows the center and increases counterclockwise spin. In SI, both changes reduce the lug speed.',
        math:'\\begin{aligned}v_G^+&=2.8-J/5,\\quad \\omega^+=4+0.20J/0.20\\\\-0.80&=2.0-(1/5+0.20^2/0.20)J\\end{aligned}'},
      {text:'The 7 N·s impulse leaves the center moving right at 1.4 m/s and spin at 11 rad/s. The lug separates. Translation plus spin energy drops from 21.2 J to 17.0 J.'}
    ]},
  ],
  worked:[
    {title:'Recover driving work from a rotating assembly',prompt:'A wheel of mass 8 kg, central inertia 0.16 kg·m² and radius 0.20 m rolls without slip on a fixed level floor. A drive couple speeds the center from 1 to 3 m/s with no loss. Find mechanical drive work.',
      steps:[
        {text:'The angular speed magnitudes increase from 5 to 15 rad/s. The increase of translational kinetic energy is 0.5(8)(9 − 1) = 32 J.'},
        {text:'Spin energy increases by 0.5(0.16)(225 − 25) = 16 J. The drive supplies 48 J. The contact force does zero work here because the material point at contact has zero velocity.'},
        {text:'Equivalently the rolling constraint gives an effective translational inertia m + I/R² = 12 kg.'},
      ],check:'Half that effective inertia times the change in speed squared gives 48 J again. Ignoring the wheel spin misses a third of the work.'},
    {title:'Apply an impulse away from a free body’s center',prompt:'A 5 kg plate on a frictionless horizontal table is initially at rest. A +x impulse of 2.0 N·s acts along a line 0.15 m above its center in the xy plane. Its central inertia is 0.075 kg·m². Find the immediate center velocity and signed angular velocity with counterclockwise positive.',
      steps:[
        {text:'Linear impulse gives center velocity (+0.40, 0) m/s.'},
        {text:'The line above the center creates clockwise angular impulse −0.30 N·m·s. Dividing by central inertia gives ω = −4.0 rad/s.'},
        {text:'The translational kinetic energy is 0.40 J and the rotational kinetic energy is 0.60 J. A point-mass model would miss most of the energy.'},
      ],check:'A parallel impulse shifted to pass through the center would leave the center speed unchanged and remove the spin.'},
    {
      title:"Locking counter-rotating disks",
      prompt:"Two coaxial disks have inertias 0.120 and 0.180 kg·m² about their common fixed axis. Their initial signed angular speeds are +30 and −10 rad/s. A friction clutch with negligible inertia locks the disks together. No external torque acts about the axis, and no energy is stored in the clutch. Find the final speed, the signed angular impulse delivered to each disk and the energy dissipated.",
      steps:[
        {text:"Take the two disks together. The clutch torques cancel in the angular momentum balance even while they do work on each disk.",math:"H=0.120(30)+0.180(-10)=1.80\\ \\mathrm{N\\,m\\,s},\\qquad \\omega_f=1.80/(0.120+0.180)=6\\ \\mathrm{rad/s}"},
        {text:"Now isolate each disk. The second one crosses zero and ends turning in the positive direction. It gains enough angular momentum to reverse.",math:"J_1=0.120(6-30)=-2.88,\\quad J_2=0.180(6+10)=+2.88\\quad(\\mathrm{N\\,m\\,s})"},
        {text:"Square both initial angular speeds in the energy calculation. The disks start with 63.0 J and end with 5.40 J. The clutch dissipates 57.6 J.",math:"T_i=\\tfrac12[0.120(30)^2+0.180(10)^2],\\qquad T_f=\\tfrac12(0.300)(6)^2"},
      ],
      check:"In a frame already rotating at 6 rad/s the two initial relative angular speeds are +24 and −16 rad/s. The relative kinetic energies are 34.56 and 23.04 J. Both vanish on locking. Their sum is the same 57.6 J loss.",
    },
  ],
  practice:[
    {kind:'number',label:'Kinetic energy',unit:'J',value:25,abs:0.01,slips:[
        {value:18,feedback:'This includes translation alone. The plate also rotates around its mass center.'},
      ],prompt:'A planar plate has mass 4 kg, center speed 3 m/s, central inertia 0.14 kg·m² and angular speed 10 rad/s. Find total kinetic energy.',hint:'Use the center velocity for the translation term and central inertia for the spin term.',
      solution:[
        {text:'The translational term is 0.5(4)(3²) = 18 J.'},
        {text:'The spin term is 0.5(0.14)(10²) = 7 J. Total energy is 25 J.'},
      ],check:'Reversing the direction of spin would preserve the energy while reversing central angular momentum.'},
    {kind:'number',label:'Angular velocity change',unit:'rad/s',value:-5,abs:0.01,slips:[
        {value:5,feedback:'A downward force to the right of the pivot produces a clockwise angular impulse.'},
      ],prompt:'An ideal hinged arm has pivot inertia 0.30 kg·m². A 5 N·s impulse acts downward at a point 0.30 m to the right of the pivot. Neglect all other angular impulses. Find the signed change in angular velocity with counterclockwise positive.',hint:'Compute the angular impulse about the fixed pivot, including the cross-product sign.',
      solution:[
        {text:'The angular impulse is −0.30(5) = −1.50 N·m·s.'},
        {text:'Dividing by the pivot inertia gives a change of −5.0 rad/s.'},
      ],check:'Any reaction impulse through the pin adds zero angular impulse about the pin.'},
    {kind:'choice',correct:0,options:[
        {text:'The relative normal speed at the two contact points.',feedback:'Restitution links local separation and approach along the common normal.'},
        {text:'The relative velocity of the two mass centers regardless of impact site.',feedback:'The rod contact can move faster or slower than its center according to its radius.'},
        {text:'The striker speed relative to the hinge.',feedback:'The hinge can be stationary while the impacted point moves substantially.'},
      ],prompt:'A smooth striker rebounds from a pinned rod. Which relative velocity belongs in the restitution equation?',hint:'Consider the two material points that first meet and later separate.',
      solution:[
        {text:'Find the velocity of the impacted material point using rigid-body kinematics.'},
        {text:'Project the relative velocity along the normal before and after impact. Apply the stated restitution law to those components.'},
      ],check:'Using center velocity would happen to agree only if its normal projection matched the contact point’s.'},
    {kind:'number',label:'Impulse magnitude',unit:'N·s',value:2.4,abs:0.01,slips:[
        {value:3,feedback:'The striker need not stop. The paddle contact moves in the same direction after this impact.'},
      ],prompt:'A 1.0 kg particle moving at 3.0 m/s strikes a stationary hinged paddle normally 0.30 m from its fixed pivot. The line of impact is perpendicular to the radius. Pivot inertia is 0.36 kg·m². Use e = 0 and neglect all other impulses except the hinge reaction. Find the contact impulse magnitude.',hint:'At zero restitution the final normal velocities at contact agree. The paddle can still move.',
      solution:[
        {text:'The contact response coefficient is 0.30²/0.36 = 0.25 kg⁻¹.'},
        {text:'The impulse is 3/(1 + 0.25) = 2.40 N·s.'},
      ],check:'The outgoing striker speed is 0.60 m/s. Paddle speed at the contact is also 0.60 m/s.'},
  ],
  assignment:{title:'Place the striker on a hinged test arm',brief:'A uniform slender 3.0 kg rod of length 0.90 m hangs vertically from a fixed upper pin. Model a smooth 1.0 kg striker as a particle approaching horizontally to the right at 4.0 m/s. The rod starts at rest. Take normal restitution 0.50, negligible gravitational impulse and negligible rotation during contact. Compare hits 0.30 m and 0.60 m below the pin.',
    deliverables:['Find pivot inertia, contact impulse, rod angular velocity and striker velocity for both positions.','Use horizontal momentum of the rod to recover the pin impulse on the rod. Derive the impact radius giving zero horizontal pin impulse.','Check the energy loss in each impact. Explain which result would need reconsideration for a flexible beam.'],
    review:[
        {text:'Pivot inertia is mL²/3 = 0.81 kg·m². At 0.30 m the contact impulse is 5.40 N·s. The rod gains +2.00 rad/s and the striker leaves at −1.40 m/s. At 0.60 m the values are 4.154 N·s, +3.077 rad/s and −0.154 m/s.'},
        {text:'The pin impulse is 3(0.45)ω − J. It is −2.70 N·s for the near hit and zero for the farther one. Substituting ω = aJ/Iₒ gives the zero-impulse radius Iₒ/(3 × 0.45) = 0.60 m. This is the center of percussion for this idealization.'},
        {text:'Initial kinetic energy is 8.0 J. The final energies are 2.60 and about 3.846 J, giving losses of 5.40 and 4.154 J. In each case the relative separation speed is 2.0 m/s.'},
        {text:'Flexibility could change the instantaneous velocity of the contact relative to the hinge and excite bending modes. Even a zero net impulse does not bound the peak bearing force. Positive and negative force contributions can cancel over time. A peak estimate would require a force history and a model of beam and bearing flexibility.'},
      ]},
  readings:[
    {title:'MIT 16.07, rigid-body work and energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec22/',lookFor:'Distinguish work at a moving force application point from the translation of the center.'},
    {title:'MIT 16.07, rigid-body impulse and momentum',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec23/',lookFor:'Check the angular impulse balance about a stationary hinge and the role of the support reaction.'},
  ],
} satisfies Week
