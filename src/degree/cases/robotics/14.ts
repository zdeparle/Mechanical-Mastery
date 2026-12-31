import drawings from '../../figures/cases/robotics/14'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'The insert shifts inside the gripper',
  weeks:['08','09','10','14'],
  setup:'Draw two upward forces on a part whose center of mass lies to the right of the jaw midpoint. Which local force is likely to set the limit right as the lift starts?',
  main:{
    brief:'A simulated vertical axis raises a 1.25 kg rigid block without rotation or horizontal acceleration. Two point contacts on opposite vertical faces are at x = −40 and +40 mm from the jaw midpoint at equal heights. The mass center is 12 mm to the right of the midpoint. Each pad supplies a constant 28 N inward normal force and a signed vertical force bounded in magnitude by static friction with μ = 0.35. Use g = 9.80 m/s². The axis moves 0.450 m upward in T seconds from rest to rest at speed no greater than 0.520 m/s. Use the prescribed cubic including its one-sided endpoint accelerations. Ignore compliance and other loads.',
    math:String.raw`z=0.450(3u^2-2u^3)\ \mathrm m,\quad u=t/T,\quad 0\le u\le 1`,
    tasks:[
      num('For a one-second move, what upward force would the right pad have to supply just after motion starts? Compute demand even if it exceeds capacity.','Right pad demand','N',10.15625,.0001,'Write a moment equation about the mass center and a vertical force equation including acceleration.',[
        t('At the start, acceleration is 6(0.450)/T² = 2.70 m/s². The total required force is 1.25(9.80 + 2.70) = 15.625 N.'),
        t('Zero moment about the mass center requires 28fᵣ = 52fₗ using millimeters. The right contact supplies 52/80 of the total, or 10.15625 N.')],
        'The left pad takes 5.46875 N.',[[7.8125,'A centered block would split the load equally. The insert moves the line of action.'],[7.9625,'That holds the block at rest. Include the start acceleration.']]),
      num('Find the largest upward acceleration that both contacts can sustain in this mathematical model.','Acceleration ceiling','m/s²',2.26153846,.00006,'Each contact has its own capacity. Divide by that contact’s share to bound the total.',[
        t('The larger share is 0.65. Saturation there limits total force to 9.80/0.65 N. Divide by mass and subtract gravity to obtain 2.26154 m/s².')],
        'The other pad is below 9.80 N at the limit.',[[5.88,'You pooled the available friction without satisfying moment balance.']]),
      num('What is the shortest admissible duration T of this particular cubic?','Minimum duration','s',1.298076923,.00006,'Compare a duration from peak velocity with a separate duration from acceleration.',[
        t('Speed peaks at u = 0.5, requiring T ≥ 0.675/0.520 = 1.298077 s. The acceleration bound requires T ≥ √(2.70/2.26154) = 1.09265 s.'),
        t('At the longer duration deceleration still leaves a positive upward contact demand. The right force peaks near 9.2644 N at the start.')],
        'The peak speed is exactly 0.520 m/s.',[[1.09265,'The contacts can follow this move but the axis would exceed its speed rating.']]),
      decide('A reviewer checks only the instant of greatest speed. What defect can that check miss?',[
        ['Peak static friction demand at the start.','Acceleration there increases the force even though speed is initially zero.'],
        ['A second interior velocity maximum.','The velocity is a concave parabola with one maximum.'],
        ['Loss of moment balance whenever speed is nonzero.','The unequal force split can satisfy moment balance throughout.']],0,'Compare the times at which the first and second derivatives attain maxima.',[
          t('At midstroke acceleration vanishes. The right force is the static value even in an excessively short move.')],
        'Two trajectories can give the same midstroke force and very different endpoint forces.')
    ],
    defend:'Show the free-body equations and locate the worst absolute contact load over the whole cubic. Why is pooling the two friction limits optimistic?',
    review:[
      t('Equal normals at equal height make no net couple. A vertical resultant through the mass center places a fraction (40 + 12)/80 on the right.'),
      t('The acceleration changes linearly, so absolute demand at either pad is greatest at an endpoint. Gravity makes the positive acceleration endpoint at least as demanding as either sign at the other end.',String.raw`f_R=0.65m\left(g+\frac{6(0.450)}{T^2}(1-2u)\right)`),
      t('At one second 15.625 N is below the pooled 19.6 N, yet the right pad alone would exceed its limit. The shorter force-based duration also violates the speed bound.')
    ]},
  transfer:{
    brief:'An insert is relocated inside the block, leaving total mass unchanged but moving the center to x = +26 mm in the original grasp. For this trial a rigid carrier of negligible mass provides the two opposed vertical contact faces. Adjust the carrier horizontally relative to the block and lock it before grasping. Its contacts remain level and 80 mm apart. Require a stationary hold before the move. Keep the same friction model.',
    tasks:[
      num('With the original jaw positions, find the required right contact force during the stationary hold.','Static demand','N',10.10625,.0001,'Place the vertical resultant under the new mass center.',[
        t('The right fraction is 66/80 and total weight is 12.25 N. Their product is 10.10625 N.')],
        'This already exceeds 9.80 N before any acceleration.'),
      {...num('How far to the right must the grasp midpoint move at minimum to permit a static hold at the friction limit?','Minimum shift','mm',2,0,'Solve for the largest admissible mass offset first.',[
        t('The right fraction can be at most 9.80/12.25 = 0.80. This puts the mass center 0.80(80) − 40 = 24 mm from the midpoint. Reduce the offset by 2 mm.')],
        'At equality there is no reserve for upward acceleration.'),
        context:'length limit',limitFeedback:{
          below:'This shift still overloads the right contact at rest. Recheck the moment about the displaced mass center.',
          above:'The required shift is smaller. Move the contact midpoint only until the heavier side first reaches its static limit.'
        }},
      decide('At exactly the limiting static shift, can the axis execute the cubic by waiting longer?',[
        ['Yes, once the peak velocity is small enough.','Velocity alone does not set the pad forces.'],
        ['Yes, once peak acceleration falls below its old bound.','The fraction of weight on the right has changed.'],
        ['No finite duration allows the initial upward acceleration.','The right pad is already saturated at rest.']],2,'Is the acceleration exactly zero at the start of any finite-duration cubic?',[
          t('The added right force is proportional to 1/T² and is strictly positive for every finite T.')],
        'A limit approached as T tends to infinity need not be attained.')
    ],
    defend:'Distinguish a static grasp from one that can complete a lift. What should be recalculated if the midpoint can be moved farther?',
    review:[
      t('A 2 mm shift restores static equilibrium at equality. The required force exceeds that limit immediately on the cubic.'),
      t('A larger shift toward the mass center can restore dynamic reserve. Recompute both fractions, the acceleration interval and the duration bound for the new contact geometry.')
    ]},
  rubric:['Did I take moments about the moving mass center or include its inertial term?','Did I check speed and the largest magnitude of each contact force at their own extrema?','Did I distinguish static equality from a positive acceleration reserve?']
} satisfies StudyCase
