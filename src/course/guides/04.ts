import {decide as d,type Guides} from '../teaching'
export default [
{
 id:'04-01',objective:'Choose a line of action and calculate a signed moment about a socket.',
 encounter:'A lighting clamp is tucked under a deck. You can reach the wrench from either side of a cable, but neither pull is perpendicular to the handle. Will reaching over the cable buy any more turning effect?',
 prediction:d('The handle points right. Which equal upward pull gives the greater moment, 30° or 150° from the handle axis?','They give the same moment.','The 150° pull gives a larger moment.','The two forces have equal upward components. Their opposite horizontal components run through the pivot.','Fold the two force arrows toward the vertical. Compare their heights.'),
 investigate:'Use the same handle and force for both angles. Set the added couple to zero and watch the shortest distance from the pivot to the force line. Try a downward pull before adding a clockwise couple.',
 explain:['Extend the pull into a straight line. Its shortest distance to the pivot is the moment arm. Multiply by the full force for the magnitude and use the tendency to turn for the sign.','Equivalently, keep the full handle length and take only the force perpendicular to it. Using both the shortened arm and the reduced force would count the angle twice.','A couple is a pair of equal and opposite forces with separated lines of action. It has zero net force and a moment that is the same about every pivot.'],
 reason:d('A force slides along its own line of action on a rigid handle. What stays constant?','The moment about the fixed pivot','The distance from the pivot to the point of application','The perpendicular separation between pivot and line is unchanged. The point itself can be farther away.','Draw the line before moving the arrow. Has the shortest distance changed?'),
 example:{
  brief:'A 0.25 m horizontal handle extends right. A technician pulls with 80 N at 150° counterclockwise from the positive handle axis. An opposing 3 N·m couple acts clockwise. Find the net applied moment.',
  estimate:'A perpendicular pull would give 20 N·m. This shallow pull supplies half the perpendicular force. Expect a positive result below 10 N·m once the couple is included.',
  model:'Take the socket as the pivot and counterclockwise as positive. The handle is rigid. We want the applied moment, before the restrained socket supplies its reaction.',
  steps:['The upward component is 80 sin 150° = 40 N. The leftward component acts along the handle and has zero arm.','The force contributes +0.25 × 40 = +10 N·m. The couple contributes −3 N·m directly.'],
  result:'The net applied moment is +7 N·m, counterclockwise.',
  check:'The moment arm is 0.25 sin 150° = 0.125 m. Using the full pull gives 80 × 0.125 = 10 N·m before the couple, matching the first route.'
 },
 finish:{prompt:'Another pull acts downward with a perpendicular component of 36 N at the end of a 0.20 m rightward handle. A +2 N·m couple also acts. Give the signed applied moment.',unit:'N·m',answer:-5.2,tolerance:.01,hint:'The pull alone turns the handle clockwise.',solution:'−36 × 0.20 + 2 = −5.2 N·m. The added couple cancels only part of the clockwise effect.'},
 setup:d('A handle has a bend and the pull is along a cable. Which distance multiplies the cable tension directly?','Shortest distance from the pivot to the extended cable line','Distance measured along the bent metal','The line of action fixes the force moment. The shape of the rigid handle between its endpoints is irrelevant.','If the cable pointed directly through the pivot, what moment would it produce?'),
 reflect:'How would you demonstrate the difference between a long handle and a long moment arm without a calculator?',
 takeaway:'Use the full force with its perpendicular arm, or the perpendicular force with the full radius.',
 glossary:[['Line of action','The infinite line through the point of application in the direction of a force.'],['Moment arm','The perpendicular distance from a pivot to a force’s line of action.'],['Couple','Equal and opposite forces separated by a perpendicular distance, giving a pure moment.']]
},
{
 id:'04-02',objective:'Use force and moment balance to find two reactions and check whether the supports can supply them.',
 encounter:'A lamp rolls past the right support of its track. A scale under the right foot reads more than the lamp’s entire weight. At the other end, the anchor bolts start to matter.',
 prediction:d('Can the right foot legitimately carry more than the lamp weighs?','Yes, if the left anchor pulls down.','No, a reaction can never exceed the applied weight.','The forces must add with their signs. A downward reaction lets the opposite support carry more than the applied weight.','Sketch the moments about the right support with the lamp on its overhang.'),
 investigate:'Start with a 4 m support spacing. Move the lamp from 3 m to 4 m, then out to 5 m. Follow the sign of the pin reaction as the lamp passes the roller.',
 explain:['Discard the supports from the sketch and replace them with the forces they can exert. This pin is anchored, so either vertical direction is possible. The roller can only push up.','Taking moments about the pin eliminates its reaction and gives the roller force directly. Vertical equilibrium then determines the pin force. There is no horizontal load.','If the left foot were loose, a negative reaction would mean loss of contact. A third vertical support would add an unknown. Its share would also depend on deformation and fit.'],
 reason:d('Why does using an anchored pin matter on the overhang?','It supplies the downward force needed to resist rotation.','It prevents all rotation by applying a reaction couple.','An ideal pin can transmit force but permits rotation. Its downward force has a lever arm about the roller.','An ideal pin supplies no couple. Which force could produce the needed moment about the roller?'),
 example:{
  brief:'A 400 N lamp hangs 5 m from an anchored pin. An upward roller sits 4 m from the pin. The track is weightless. Find both signed vertical reactions.',
  estimate:'The lamp has 25% more arm about the pin than the roller. The roller must push harder than 400 N.',
  model:'Use one rigid body in static equilibrium. Take upward reactions as positive and counterclockwise moments as positive.',
  steps:['Moment balance about the pin gives 4 Rᵦ − 400 × 5 = 0 in N·m. Thus Rᵦ = +500 N.','Vertical balance gives Rₐ = 400 − 500 = −100 N.'],
  result:'The roller pushes up with 500 N. The floor anchor at the pin must pull down with 100 N.',
  check:'About the roller, the 100 N downward force on the left has a 4 m arm and balances 400 N on a 1 m overhang. Moving the lamp directly above the roller makes the anchor force zero.'
 },
 finish:{prompt:'A 750 N lamp is between the supports. The right roller supplies +450 N. With no other vertical loads, find the left reaction, upward positive.',unit:'N',answer:300,tolerance:.1,hint:'Add the two signed vertical reactions.',solution:'Rₐ + 450 − 750 = 0, so Rₐ = +300 N.'},
 setup:d('A rigid rail rests on three vertical springs. All reactions are unknown. What additional information can determine the shares?','Spring stiffnesses, initial contact heights and compatible deflections','A third moment equation about a different point','For parallel vertical forces only two independent equilibrium equations remain. Each spring needs a force–deflection law and a consistent contact model.','A moment equation about another point can be formed from the previous force and moment equations.'),
 reflect:'What would you change in the model if the anchored foot were simply resting on a pad?',
 takeaway:'Solve the reactions, then check whether each physical support can deliver its assigned sign.',
 glossary:[['Reaction','Force or couple exerted by a support on the body it constrains.'],['Pin support','An ideal planar joint that can exert two force components and allows rotation.'],['Roller support','A support that transmits a normal force while allowing tangential motion.'],['Compatibility','The condition that connected parts deform in ways that fit together.']]
},
{
 id:'04-03',objective:'Determine the force signs in a triangular truss and predict how a shallow rise affects the tie.',
 encounter:'A scenic roof must fit beneath a lower ceiling. The crew proposes moving the top joint down while keeping the base and suspended lamp unchanged. The scale readings at the supports look exactly as before.',
 prediction:d('Does lowering the apex change the pull in the horizontal tie?','Yes. The tie carries a larger pull.','No. The reactions stayed the same.','A shallow rafter supplies less vertical support per newton along its length. The horizontal component grows.','Keep the vertical component fixed while rotating a force arrow closer to the floor.'),
 investigate:'Hold the span at 4 m and the load at 600 N. Halve the rise from 2 m to 1 m. Compare the tie forces. Then check the vertical reaction on each side.',
 explain:['A straight bar with only two end forces must have those forces equal, opposite and on a common line. Otherwise it accelerates or turns. The pin-jointed truss uses this fact at every joint.','At the top, the two compressed rafters push up toward the joint. Symmetry splits the vertical load. At each bottom joint the rafter pushes outward and the tie pulls inward.','Lower the top joint and the force triangle gets flatter. The reactions depend on external load placement. Internal forces also depend on the geometry of the load path.'],
 reason:d('What would invalidate the two-force description of a rafter?','Hanging a lamp from the middle of the bar','Changing the rise while keeping all loads at pins','A transverse load between the pins requires shear and bending within the member.','Count the distinct points at which other bodies push or pull on the isolated bar.'),
 example:{
  brief:'A symmetric pin-jointed truss spans 3 m and rises 2 m. A vertical 800 N load acts at its apex. Neglect bar weights. Find the axial forces, taking tension as positive.',
  estimate:'Each side must provide 400 N upward. The rafter is steeper than 45°, so its horizontal component should be less than 400 N.',
  model:'Resolve forces at the apex and one lower joint. A pin and roller support the base ends. There are no transverse loads between joints.',
  steps:['Half the span is 1.5 m. The rafter is √(1.5² + 2²) = 2.5 m long, giving sin θ = 0.8 and cos θ = 0.6.','Each rafter must push upward at the top with 400 N. Its axial force is −400/0.8 = −500 N.','At the foot the outward horizontal component is 500 × 0.6 = 300 N. The tie has to pull inward by that much.'],
  result:'Each rafter carries 500 N in compression. The bottom tie carries 300 N in tension.',
  check:'The components form a 300–400–500 N triangle. As the rise approaches zero, the ideal forces grow without bound. A flat arrangement cannot carry this load as a pin-jointed triangle.'
 },
 finish:{prompt:'A compressed rafter carries 750 N. Its horizontal projection is 0.8 of its length. With no other horizontal force at the roller joint, give the tie tension.',unit:'N',answer:600,tolerance:.1,hint:'Resolve the axial force in the horizontal direction.',solution:'The horizontal component is 750 × 0.8 = 600 N. The tie supplies +600 N in tension.'},
 setup:d('The roof span doubles at fixed rise and apex weight. Which change predicts the tie force?','The ratio of half-span to rise doubles, so the tie force doubles.','The vertical reactions stay equal, so the tie force stays fixed.','The horizontal component equals the vertical half-load multiplied by half-span divided by rise.','Draw the geometry triangle beneath the force triangle. Which leg length changed?'),
 reflect:'Why would two bathroom scales under this truss fail to tell you how much tension is in the tie?',
 takeaway:'External equilibrium can stay unchanged while a change of geometry multiplies the internal forces.',
 glossary:[['Two-force member','A body in equilibrium with forces at just two points and no applied couples.'],['Tie','A structural member carrying axial tension.'],['Rafter','A sloping roof member, idealized here as a pin-ended axial bar.']]
},
{
 id:'04-04',objective:'Compare the force for slipping with the force that unloads a foot, and stop at the first limit.',
 encounter:'A stagehand pushes a loaded lighting stand to the right. Raising the point of application changes which foot feels light. Fitting grippier pads might keep the stand from sliding, but what else could happen first?',
 prediction:d('At the same horizontal push, what happens as the hand moves higher?','The left foot unloads more.','The total friction capacity grows.','The same force has a longer arm about the right foot. Total vertical load stays fixed.','Compare the moment of the push about the right edge at two different heights.'),
 investigate:'Put a 600 N lamp 3.8 m from the left foot. Set the push height to 2 m and static friction to 0.45. Increase the push. Lower the friction to 0.25 and repeat.',
 explain:['While the stage is still, friction matches the horizontal demand up to its limiting value. The two feet together carry the total weight as long as both are in contact.','A rightward push also tries to tip the stand about its right edge. At incipient lift the left reaction is zero. Taking moments about the right foot gives the force required to reach that state.','Calculate both thresholds before choosing a failure mode. Once sliding or lift begins, the two-contact static equations no longer describe the motion.'],
 reason:d('Why can stickier pads change the first failure from slip to lift?','They raise the sliding threshold without changing the moments of the weights.','They increase the restoring moment of each weight.','The weights have the same positions. More friction lets the horizontal push reach the tipping threshold.','Find the friction coefficient in the two threshold equations. It appears in only one.'),
 example:{
  brief:'A 200 N frame spans 4 m with its weight at midspan. A 600 N lamp sits 3.8 m from the left foot. Both feet rest on the floor without anchors, with μₛ = 0.45. Increase a rightward horizontal push 2 m above the floor. Which happens first, slip or lift, and at what force?',
  estimate:'The lamp sits only 0.2 m inside the tipping edge. It adds much more to the available friction than to the restoring moment.',
  model:'Treat the stage as rigid on a level floor. Increase the horizontal force slowly and assume the feet can share the friction demand.',
  steps:['The friction threshold is 0.45 × (200 + 600) = 360 N.','About the right foot the weights supply 200 × 2 + 600 × 0.2 = 520 N·m of restoring moment.','The left foot unloads at a push of 520/2 = 260 N. Compare that with 360 N.'],
  result:'Left-foot lift comes first at 260 N. The model stops at this threshold.',
  check:'The remaining foot carries 800 N and can supply up to 360 N horizontally, more than the required 260 N. At μ = 0.25 the sliding threshold becomes 200 N and comes first.'
 },
 finish:{prompt:'A different stand has a restoring moment of 630 N·m and a horizontal push height of 2.5 m. At what push would the far foot first lift if it did not slip?',unit:'N',answer:252,tolerance:.1,hint:'Balance the restoring moment with force times height.',solution:'At lift, F × 2.5 m = 630 N·m. Divide to obtain 252 N.'},
 setup:d('The lamp is moved inward with all weights unchanged. Which threshold needs recalculation?','Lift, because the lamp’s arm about the edge changes','Slip, because the total weight increases','The lamp’s weight stays the same. On this uniform surface the total friction limit stays the same while the restoring moment increases.','Mark the new distance from lamp to right foot.'),
 reflect:'Which measurement would distinguish impending slip from impending lift before the stand moves?',
 takeaway:'The first limit is the smaller of the friction and contact-loss thresholds.',
 glossary:[['Static friction','A tangential contact force opposing relative slip, bounded in this model by μ times the normal force.'],['Incipient lift','The instant a supporting normal force reaches zero and contact may open.'],['Restoring moment','A moment that opposes the proposed rotation about an edge.']]
}
] satisfies Guides
