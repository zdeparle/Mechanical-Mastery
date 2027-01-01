import type {Item} from '../types.js'
import {reviews} from './reviews.js'

// Keep only titles and the link to an earlier task in the synchronous
// index. Statements, answers and solutions live in the chapter chunks.
type Origin='diagnostic'|'test1'|'test2'|'exam'|'transfer'
type Branch='alternate'|'workshop'
export type Card=[setup:Branch,source:Origin,title:string,comparison:string,also?:Origin[]]
export const checkIndex:Record<string,Card>={
  '01-02-exit':['alternate','test2','Size the pull on a lifting sling','A load sensor reports one component of a sling force. Reconstruct the force reported along the sling.'],
  '01-03-apply':['alternate','test2','Time two passing scan heads','Two scan heads travel at once. Use the signed readings to decide when their positions coincide.'],
  '02-02-apply':['alternate','test1','Project the position of a print head','A trigger records a position and a velocity. Estimate where the head will be a short interval later.'],
  '02-04-exit':['alternate','test1','Find the reach of a moving walkway','A drive changes speed at both ends of the run. Check the distance available before it stops.'],
  '03-01-apply':['alternate','test1','Isolate a puck on an air table','A tether pulls a puck across a smooth support. Draw one arrow for each external interaction with the puck.'],
  '03-02-apply':['alternate','test1','Recover net force during a reversal','A motion record gives two velocity readings. Find the net force acting during the interval.'],
  '03-02-exit':['alternate','exam','Set the north thruster','Use a coast test and an acceleration target to recover the second thrust.'],
  '03-03-apply':['alternate','test2','Find the energy stored in a flexure','A flexure loads progressively. Check how much work the actuator supplies over the displacement.'],
  '04-01-exit':['workshop','test1','Find the moment of a force pair','Two opposed jets act along parallel lines. Report the signed moment of the pair at a marked point.'],
  '05-01-exit':['alternate','exam','Check a hanger under an offset load','Use the position of a suspended load to find the force and stress in the right rod.'],
  '05-03-apply':['alternate','test1','Measure guide stiffness from a test record','The loading branch starts away from zero. Recover its slope from two observations.'],
  '05-03-debug':['alternate','test2','Reconstruct the load on a second stop','One pad takes load before the second touches. Review how far each pad is compressed.'],
  '05-04-apply':['alternate','test2','Compare two torsion bars','A change in solid diameter affects both twist and capacity. Compare the stiffnesses of two bars.'],
  '06-01-apply':['alternate','test1','Continue a bending record from a known station','A shear record begins at a station where the moment is known. Carry that reading to the far station.'],
  '06-02-apply':['alternate','test1','Find the offset contribution of two stiffeners','Two pieces sit on opposite sides of a reference axis. Isolate their contributions due to offset.'],
  '06-02-exit':['alternate','test2','Locate a plate centroid after drilling','A through-hole removes material on one side of a plate. Locate the new center of area.'],
  '07-02-apply':['alternate','test1','Count the inertia of trim weights','A rotor carries several weights at the same radius. Determine their combined inertia.'],
  '07-02-exit':['alternate','test2','Infer inertia from two torque trials','Two tests share a constant resisting torque. Decide how much inertia the motor accelerates.'],
  '07-03-apply':['alternate','test2','Calculate the bounce frequency of a floating tray','Several springs move together as the tray rises. Check their combined effect on its oscillation.'],
  '07-04-exit':['alternate','test2','Time a sensor’s return to its tolerance band','The oscillation envelope decays continuously. Determine when all later peaks are small enough.'],
  '07-04-apply':['alternate','exam','Decide how early the trigger can fire','Two envelopes have different decay rates. Use an observed waiting time to find a new trigger time.'],
  '08-02-apply':['alternate','diagnostic','Predict a tie bolt’s elastic stretch','A measured change in tension stretches the bolt. Use its measured stiffness to find the extra length.'],
  '08-02-exit':['alternate','test1','Allow for settlement under a washer','A washer can settle after tightening. Find the largest settlement consistent with a residual preload.'],
  '08-04-exit':['alternate','test2','Check bolt stress after a joint opens','A pull cycle crosses the separation threshold. Follow the bolt tension through both ends of the cycle.'],
  '09-03-apply':['alternate','exam','Read the heat meter on a bellows','The plate pushes against the atmosphere and a spring. Account for both before estimating the heat supplied.'],
  '10-01-apply':['alternate','test2','Identify the density of a tank sample','A pair of taps measures pressure at two heights. Use the change to estimate liquid density.'],
  '10-03-apply':['alternate','test2','Budget input power for a process pump','The flow meter and head rise describe energy reaching a liquid. Account for losses on the way in.'],
  '11-04-exit':['alternate','exam','Measure the power inside a probe','A small heater and a bath both affect the first temperature reading. Use the measured slope to infer heater power.'],
  '12-01-exit':['alternate','test2','Determine when a heated stop first binds','The measured clearance changes with temperature. Locate first contact on the actual temperature scale.'],
  '12-02-apply':['alternate','test1','Report free play in a latch assembly','A pin and two spacers use part of a slot. Report nominal free play and its possible departure.'],
  '12-02-exit':['alternate','test2','Combine two independent travel readings','Two independent probes measure a change in spacing. Report the standard uncertainty of their difference.'],
  '12-03-exit':['alternate','diagnostic','Check a round tool at an inside turn','A cutter must stay within the walls of a channel. Find the tightest unrelieved corner it can leave.'],
  '12-03-apply':['alternate','test1','Inspect the thinnest wall of an offset channel','A groove can shift within its blank. Find the minimum wall that survives all stated limits.'],
  '12-03-debug':['alternate','test2','Correct a rough blank allowance','Both faces need finishing stock. Check whether the narrowest blank still provides it.'],
  '12-04-exit':['alternate','test1','Scale the error of a displacement model','A measured result and a prediction each have uncertainty. Compare their separation with the uncertainty of the difference.'],
}

// A later practice problem for each new assessment decision. The ordinary
// branch used by an earlier paper stays in circulation with its own title.
export const followups:Record<string,Card>={
  // These four also serve learners who answered an earlier transfer.
  // Keep those narrower questions in ordinary practice only.
  '02-02-exit':['workshop','transfer','Read the pressure instrument','An earlier pressure rate and an acceleration of the pointer determine a later rate.'],
  '05-04-apply':['workshop','transfer','Locate a mark on an indexing wheel','An angular discrepancy at the shaft appears as a position error at the rim.'],
  '07-04-apply':['workshop','transfer','Time the ridges on a milled edge','Use a measured length and the pass speed to reconstruct an oscillation rate.'],
  '10-04-apply':['workshop','transfer','Adjust the head of a wash pump','The flow target stays fixed after an added restriction. Compare the required pump curves.'],
  '01-04-debug':['workshop','test1','Read the motion from a moving camera','Two moving objects share a clock. Check which velocities to compare in the camera frame.'],
  '03-04-apply':['workshop','test2','Reconstruct two thrust intervals','Read a force log and follow the momentum through both commands.'],
  '04-01-mixed':['workshop','exam','Compare two torque sensor readings','A sensor moves on a loading frame. Compare the effect of each load system at its new location.'],
  '06-03-debug':['alternate','exam','Audit a beam calculation','Use the dimensions of a replacement beam to check the stress and deflection predictions separately.'],
  '11-02-exit':['workshop','test2','Calibrate a finned cooler','A test measures the heat carried by the fins. Decide how much cooling a new load will require.'],
}
export const followupFor=(id:string)=>Object.hasOwn(followups,id)?followups[id]:undefined
export function checkFor(id:string){
  return Object.hasOwn(checkIndex,id)?checkIndex[id]:Object.hasOwn(reviews,id)?reviews[id]:followupFor(id)
}
// A new question can exercise the same skill in a different way. An
// issued question keeps its own title, introduction and solution.
const earlierPractice:Record<string,Card>={
  '03-02-exit':['alternate','exam','Combine the thrusters on a test platform','Two drives push along different axes. Check the magnitude of the platform’s acceleration.'],
  '05-01-exit':['alternate','exam','Read the stress in one support rod','Several parallel members share a load. Compare the load and area belonging to one member.'],
  '07-04-apply':['alternate','exam','Compare the settling times of two instruments','Two instruments share an undamped frequency. Compare their times to reach the same fractional envelope.'],
  '09-03-apply':['alternate','exam','Find the resisting pressure on a bellows','The supplied energy has two destinations. Use the measured volume change to recover a resisting pressure.'],
  '11-04-exit':['alternate','exam','Estimate a bead’s initial temperature slope','A probe enters a bath at a different temperature. Find the instantaneous rate just after immersion.'],
  '09-01-exit':['alternate','exam','Account for the power supply location','Two enclosures receive electrical energy at an internal element. Decide which transfers cross each selected wall.'],
  '10-02-exit':['alternate','exam','Check the sign of a level trend','Account for two feed lines and a withdrawal before converting a net flow into a signed surface speed.'],
  '11-02-mixed':['workshop','exam','Compare two plate cooling tests','Different convection coefficients and surface temperatures act together. Compare the full heat rates including their direction.',['diagnostic']],
  '12-03-mixed':['workshop','exam','Inspect a printed passage before release','Mark the route by which temporary material can leave the part. Check the route against tool access and the allowed process.'],
}
export const newPractice=(id:string)=>Object.hasOwn(earlierPractice,id)
export function checkCard(item:Pick<Item,'id'|'setup'|'revision'>){
  const later=followupFor(item.id)
  if(later&&item.setup===later[0])return later
  const card=item.revision===undefined&&newPractice(item.id)?earlierPractice[item.id]:checkFor(item.id)
  return item.setup&&card?.[0]===item.setup?card:undefined
}
