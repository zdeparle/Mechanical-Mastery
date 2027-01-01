import type {Item} from '../bank/types'
import type {PracticeSlot} from '../bank/blueprint'
import {practiceRetakeTitle,setupId} from '../bank/scenario'
import {checkCard} from '../bank/checks'

/** A reserved question may have no exact counterpart in ordinary practice.
 * Each column connects that source to a useful piece of the work, without
 * copying its statement or implying equivalence. These connections inform
 * selection and explanation only. They can never mark a step as checked.
 * Columns are placement, first chapter task, second chapter task, cumulative. */
type Connection=[PracticeSlot,string]
const tasks:Record<string,[Connection,Connection,Connection,Connection]>={
  '01-01':[
    ['mixed','A recorder label and a rate reading both need the right kind of quantity.'],
    ['apply','Both reports describe travel over a measured interval in different units.'],
    ['exit','The travel and the feeder estimates both combine a rate with a clock.'],
    ['debug','Reviewing a size conversion isolates the units behind a volume reading.']
  ],
  '01-02':[
    ['exit','The coordinate command gives another way to check the signs of a move.'],
    ['apply','Here the angle is known. The earlier question supplied part of the velocity.'],
    ['apply','The angled move reverses the question of how a component relates to the whole vector.'],
    ['debug','A dashboard offset gives a smaller example of the distance reported by a tracker.']
  ],
  '01-03':[
    ['apply','A trip that turns back lets you compare the journey with the change in position.'],
    ['exit','Compare a route described in words with a recorded journey.'],
    ['exit','Trace one moving cart before comparing the motion of two carts.'],
    ['apply','Use a particular journey to examine what two summary readings can describe.']
  ],
  '01-04':[
    ['exit','The launched marker lets you follow a flight beyond a single instant.'],
    ['exit','The second launch asks for two readings during a flight.'],
    ['exit','Compare predicting a position at a known time with locating the top of a flight.'],
    ['apply','A short drop gives a specific prediction to compare with a motion record.']
  ],
  '02-01':[
    ['apply','Read two observations before interpreting what the chart reports.'],
    ['apply','The same sort of straight segment can give a position or a motion rate.'],
    ['concept','Compare a change in recorded coordinates with a change in the motion itself.'],
    ['mixed','Match the shape of a trace to the motion it could record.']
  ],
  '02-02':[
    ['concept','A turning point gives a particular instant at which to interpret a trace.'],
    ['apply','The live velocity is one input to a short prediction.'],
    ['apply','Find a reading at a known instant before trying to locate a particular event.'],
    ['exit','Working with nearby observations gives a concrete version of the sampling decision.']
  ],
  '02-03':[
    ['concept','Compare a change inferred from a record with the position at the end.'],
    ['mixed','Plan how to handle a motion record before calculating the two trip totals.'],
    ['apply','Both commands include a change of speed and a steady run.'],
    ['exit','This shorter command lets you carry a changing velocity through to a final reading.']
  ],
  '02-04':[
    ['apply','A whole-second controller gives a concrete choice between permitted commands.'],
    ['apply','Compare two speed profiles that must cover a fixed travel.'],
    ['mixed','The selection procedure comes before choosing a row of settings.'],
    ['exit','A stated cost gives one way to weigh competing requirements.']
  ],
  '03-01':[
    ['apply','Building the whole diagram tests which contacts belong on an isolated body.'],
    ['exit','The parcel and the sled need different contacts on their force diagrams.'],
    ['apply','Identifying the forces on a block prepares you to find a contact reading.'],
    ['concept','The chosen system changes which interactions appear in the diagram.']
  ],
  '03-02':[
    ['mixed','Compare the direction of travel with what the forces are doing to that motion.'],
    ['exit','A specified stop and an acceleration record both connect forces with a timed change.'],
    ['concept','Start with the interaction between two carts before working out a particular contact force.'],
    ['apply','Work along a single track before combining motions along two axes.']
  ],
  '03-03':[
    ['apply','An angled pull gives another way to examine the work of one force.'],
    ['exit','Compare slowing a cart with adding energy to a carriage.'],
    ['apply','A constant pull gives a reference case for work during a changing stroke.'],
    ['debug','A drive report lets you check what the power reading says about a whole interval.']
  ],
  '03-04':[
    ['apply','A timed stop asks for a numerical force with its direction.'],
    ['exit','The pulse is supplied here. Compare that with specifying the pulse a stop needs.'],
    ['debug','The rebound is a shorter example of momentum changing through a collision.'],
    ['concept','Compare what a bumper changes during contact with what a latch changes afterward.']
  ],
  '04-01':[
    ['apply','Compare a lever judgment with an actual angled pull.'],
    ['concept','The spool and the handwheel each carry a pair of forces.'],
    ['exit','A force on a gripper also has a turning effect about a separate point.'],
    ['mixed','Check how making one change alters the turning effect on a pivoted part.']
  ],
  '04-02':[
    ['mixed','The beam drawing puts the support decision into a complete force diagram.'],
    ['exit','Compare a supported bar with a plank that can lose contact.'],
    ['apply','Predicting reactions from a known load reverses the earlier question.'],
    ['apply','Calculate the effect of one load position before considering a moving load.']
  ],
  '04-03':[
    ['debug','A signed solver result gives a second view of what a member does at a pin.'],
    ['exit','The two joints both use an inclined member to carry a specified load.'],
    ['mixed','Check when a bar can carry a force along its length before making a section cut.'],
    ['concept','Examine one joint before deciding what a count of the whole truss can establish.']
  ],
  '04-04':[
    ['apply','The sled asks for a limit you can compare with a push below that limit.'],
    ['apply','Here the surface property is known and the required force is missing.'],
    ['debug','A cabinet calculation provides a second check on the position of the push.'],
    ['exit','Compare the limits on a particular stand before changing its dimensions.']
  ],
  '05-01':[
    ['apply','The tensile test gives a numerical example of a load carried by a section.'],
    ['apply','Two specimen records use different ways to report the loaded section.'],
    ['apply','Finding stress from a section reverses the earlier sizing decision.'],
    ['apply','Check a single strip before distributing a load over several wires.']
  ],
  '05-02':[
    ['debug','An unloading calculation tests what remains after the pull ends.'],
    ['apply','The same elastic record can give a material property or a strain.'],
    ['concept','Compare alloy properties before identifying a transition on a curve.'],
    ['debug','The calculation gives a second way to inspect what remains after unloading.']
  ],
  '05-03':[
    ['apply','A single tie lets you check the effect of length on extension.'],
    ['apply','Compare predicting extension from a tie with reading stiffness from a test.'],
    ['debug','A guided pair gives a reference case for springs that engage at different times.'],
    ['concept','Compare how the links connect before considering a design change.']
  ],
  '05-04':[
    ['apply','The calculation asks for the magnitude of the extreme stress on a round section.'],
    ['apply','The known torque and unknown stress exchange roles between these problems.'],
    ['concept','Change the shaft length here and compare with a change in diameter.'],
    ['mixed','Review changes to an ordinary shaft before considering a local feature or a new section.']
  ],
  '06-01':[
    ['debug','Check how a load appears in a drawing of the beam’s internal forces.'],
    ['concept','An unloaded interval gives a simpler link between two beam readings.'],
    ['apply','Work through one load and one cut before returning to a rail with several loads.'],
    ['mixed','Match a diagram feature with the condition that could produce it.']
  ],
  '06-02':[
    ['debug','A change of reference axis lets you examine the contribution of an offset.'],
    ['debug','Check the effect of moving the axis on a single rib before combining flanges.'],
    ['exit','Compare adding two pieces with removing one from a known section.'],
    ['concept','Track the effect of moving material relative to a reference axis.']
  ],
  '06-03':[
    ['apply','The sled gives a numerical check on a proposed change to a rail.'],
    ['apply','Compare the measured drop in one arrangement with a required drop in another.'],
    ['debug','Review how the rail responds to a change of section before choosing its dimensions.'],
    ['mixed','Compare what changes in the readings when the rail design changes.']
  ],
  '06-04':[
    ['exit','A mast with stated restraints gives a specific choice of bending plane.'],
    ['debug','Compare a known support arrangement with a support inferred from a load test.'],
    ['apply','Start with a known strut section and predict the load it can reach.'],
    ['mixed','Examine the limits of the ideal model before interpreting the column prediction.']
  ],
  '07-01':[
    ['exit','The pulley keeps a record of turns through an entire speed ramp.'],
    ['exit','Compare two timed changes of rotational speed.'],
    ['debug','A rim marker gives a second view of acceleration during rotation.'],
    ['concept','Compare points at two radii before following the changing radius of a roll.']
  ],
  '07-02':[
    ['debug','Different placements of the same mass also matter for a solid disk.'],
    ['debug','Compare a continuous disk with separate masses around a wheel.'],
    ['apply','Use a known rotor inertia to predict the acceleration measured in a motor test.'],
    ['apply','Predict the response of one rotor before comparing the readings of two.']
  ],
  '07-03':[
    ['debug','A sequence of peaks gives a second way to read an oscillation.'],
    ['apply','Start with a known mount and mass and predict what the test would read.'],
    ['apply','Check one equivalent mount before combining two supports.'],
    ['mixed','A carriage redesign also changes the link between mass and frequency.']
  ],
  '07-04':[
    ['mixed','Compare the records left by different conditions during vibration.'],
    ['apply','A tap test gives another view of a mount with specified damping.'],
    ['debug','Peak readings and a fitted decay curve describe the shrinking oscillation in different ways.'],
    ['debug','Measure the change across successive crests before comparing two mounts.']
  ],
  '08-01':[
    ['apply','Follow one gear pair from the driver to the output.'],
    ['apply','Use a known efficiency to predict the output of a pair.'],
    ['apply','Check an individual gear pair before choosing between several candidates.'],
    ['debug','The encoder example also connects a shaft reading to a count of teeth.']
  ],
  '08-02':[
    ['exit','The measured stretch and the applied tension exchange roles.'],
    ['apply','Check the installation tension before inferring a change in length.'],
    ['debug','A single torque setting lets you inspect the spread in achieved tension.'],
    ['apply','Here the calibration is given and the tension has to be found.']
  ],
  '08-03':[
    ['concept','Compare the bolt and clamp readings before and during a pull.'],
    ['apply','Use the known joint data to predict two force readings.'],
    ['apply','Check one bolt and clamp pair before allowing for a range of preloads.'],
    ['debug','A simpler opening joint gives a reference for a seal that lifts locally.']
  ],
  '08-04':[
    ['debug','Reconstruct both parts of a stress cycle from a different record.'],
    ['apply','Use specified stresses to evaluate a loading point before finding an allowed limit.'],
    ['exit','A joint that stays closed gives a comparison for one that may separate.'],
    ['concept','Classify a stress history before interpreting loading on a real part.']
  ],
  '09-01':[
    ['mixed','Try a different boundary and track what can cross it.'],
    ['exit','Calculating a property per unit mass prepares you to compare different amounts of gas.'],
    ['concept','Inspect the meaning of a state record before deciding how well two readings represent a gas.'],
    ['mixed','Two choices of system give another way to inspect transfers across a boundary.']
  ],
  '09-02':[
    ['debug','A heated bottle lets you check what pressure the instrument actually reports.'],
    ['apply','Here the amount of gas is known and the pressure has to be found.'],
    ['exit','Follow one change in volume before drawing a complete pressure record.'],
    ['concept','Compare the conditions imposed on two gas samples before choosing a model.']
  ],
  '09-03':[
    ['apply','A compression stroke gives a numerical test of the signs assigned to transfers.'],
    ['debug','Review one stroke on a pressure–volume record before inspecting the full cycle.'],
    ['apply','Account for the simultaneous transfers on one stroke before following a second.'],
    ['apply','The known transfers and the stored energy exchange roles in the two records.']
  ],
  '09-04':[
    ['apply','Track the change in a single reservoir before considering a whole system.'],
    ['debug','Use two temperatures to inspect the limit on an engine.'],
    ['exit','A complete cycle lets you compare a machine’s performance with its thermal limits.'],
    ['exit','Inspect the combined effect of the engine and its reservoirs for a specified cycle.']
  ],
  '10-01':[
    ['apply','Check a pressure reading at a known position in a tank.'],
    ['debug','The sloping line tests which separation matters between taps.'],
    ['exit','Use known fluid properties to predict pressure through a pair of layers.'],
    ['apply','A single tap reading gives a reference for a profile through the tank.']
  ],
  '10-02':[
    ['apply','A measured coolant rate gives a numerical example of flow through a bore.'],
    ['apply','The new tube has a measured rate and an unknown speed.'],
    ['exit','Compare how flow and bore size are related in two hoses.'],
    ['debug','A missing branch gives a shorter example of reconciling the rates on a flow record.']
  ],
  '10-03':[
    ['apply','A line with both a speed change and a height change gives another pressure comparison.'],
    ['exit','A rising line gives a smaller example of a measured loss and a height change.'],
    ['exit','Separate the energy terms in a line before working back to the pump input.'],
    ['concept','Compare pressure changes across two different sections of a line.']
  ],
  '10-04':[
    ['apply','Calculate the operating readings of one pump and circuit.'],
    ['exit','A loop with two restrictions gives another way to read the losses at a chosen flow.'],
    ['apply','Check one operating point before choosing a pump speed.'],
    ['debug','Compare the flows in individual branches before interpreting a controller change.']
  ],
  '11-01':[
    ['apply','A thermal pad gives a numerical example of a layer carrying heat.'],
    ['debug','Check a second stack made of a chip, a joint and a sink.'],
    ['debug','Trace a complete stack before assigning an allowance to one layer.'],
    ['mixed','Compare possible paths for heat through an assembly.']
  ],
  '11-02':[
    ['apply','A signed heat rate gives a numerical test of the direction at a surface.'],
    ['apply','Use a stated coefficient to predict a power reading.'],
    ['exit','The housing has a temperature limit and a heat load of its own.'],
    ['concept','A change in airflow gives a second comparison between surface and free stream.']
  ],
  '11-03':[
    ['debug','Review which thermometer readings belong in a radiation calculation.'],
    ['exit','A vacuum measurement supplies a different route to the surface property.'],
    ['apply','Start from a known surface area and predict the net meter reading.'],
    ['apply','Inspect a single panel’s rate before comparing two records.']
  ],
  '11-04':[
    ['apply','Inspect an intermediate point in a cooldown before predicting its endpoint.'],
    ['apply','The time constant and the temperature reading exchange roles.'],
    ['mixed','Compare different readings from a thermal system over time.'],
    ['concept','A full cooldown gives context for the reading just after cutoff.']
  ],
  '12-01':[
    ['apply','A slot and tongue give another pair of sizes with a signed clearance.'],
    ['concept','Compare the range of fits that different dimensions can produce.'],
    ['mixed','A shaft offset gives another example of a change that consumes available clearance.'],
    ['mixed','An off-center shaft provides another comparison between diameter and local gap.']
  ],
  '12-02':[
    ['exit','A tolerance allocation uses several widths from a single drawing.'],
    ['apply','Inspect the possible endplay of a second stack.'],
    ['debug','Review uncertainty in a single measurement before combining several readings.'],
    ['debug','A corrected indication gives a second way to inspect the interval around a reading.']
  ],
  '12-03':[
    ['exit','Check a cutter against the geometry of a pocket.'],
    ['apply','A printed pocket gives a second way to assess the material left at each wall.'],
    ['apply','Count what each side needs before checking the total width.'],
    ['concept','Review a manufacturing restriction before deciding whether a part can be finished.']
  ],
  '12-04':[
    ['concept','Compare the evidence supplied by different kinds of model checks.'],
    ['exit','Inspect a prediction error alongside limits on the inputs and measurement.'],
    ['concept','Consider which checks could support a numerical result.'],
    ['mixed','Ask whether the available evidence covers the proposed use of a model.']
  ]
}
const column={diagnostic:0,test1:1,test2:2,exam:3} as const
// The ordinary slot has a separate opening question. Its comparison may
// name equipment or conditions absent from the later setup.
const retakes:Record<string,[Item['slot'],string]>={
  '01-03-exit':['test1','A microscope moves in two directions and stops to take a reading. Reconstruct the position at each mark.'],
  '02-03-apply':['test1','The scanner feeds a strip and then reverses. Compare the readings on two motion counters.'],
  '03-01-exit':['test2','Springs act on a body resting on a scale. Find the load carried by the supporting surface.'],
  '04-01-exit':['test2','The cable attaches away from the locating pin. Express its effect at the reporting point.'],
  '06-03-exit':['test2','A thread guide needs a different support. Check whether one cross section meets the full drawing.'],
  '07-01-exit':['test2','A drive slows through a measured interval. Resolve the acceleration of a mark at one instant.'],
  '08-03-apply':['test2','A filter seal must hold under a service pull. Test a bolt setting across the full installation range.'],
  '09-01-debug':['test1','The software changes the region of air used for a measurement. Compare the entries in both records.'],
  '09-02-debug':['test2','A bellows compresses a sealed charge. Check each reading as the volume changes.'],
  '09-03-exit':['test2','Follow a mixer through a complete cycle and account for the last transfer across its wall.'],
  '10-02-mixed':['test1','A filling station and an inventory system record the same stream on different time scales.'],
  '10-04-apply':['test2','The wash station has a different pair of curves. A single speed must meet both operating limits.'],
  '11-02-exit':['test2','The sensor housing needs a cooling setting. Check the surface limit and whether a weaker setting would suffice.'],
}
export function connection(from:Item,to:Item) {
  if(from.skill!==to.skill)return
  const check=checkCard(to)
  if(check?.[1]==='transfer')return from.slot==='transfer'&&!from.revision&&setupId(from).endsWith(':primary')?check[3]:undefined
  if(!Object.hasOwn(column,from.slot))return
  if(check)return check[1]===from.slot||check[4]?.some(slot=>slot===from.slot)?check[3]:undefined
  if(practiceRetakeTitle(to.skill,to.slot)&&setupId(to).endsWith(':alternate')){
    const pair=retakes[to.id]
    return pair?.[0]===from.slot?pair[1]:undefined
  }
  const pair=tasks[from.skill]?.[column[from.slot as keyof typeof column]]
  if(pair?.[0]===to.slot)return pair[1]
}

// One comparison in each skill runs either way. A star narrows the promise to
// the second setup. A question can share the subject without testing the same
// step, so these descriptions have no part in the evidence calculation.
type Branch=PracticeSlot|'transfer'|'transfer*'
const pairs:Record<string,[Branch,Branch,string]>={
  '01-01':['exit','transfer*','The conveyor reports distance per minute. The nozzle reports volume per minute. Both jobs need a motion estimate.'],
  '01-02':['exit','transfer*','The pick head and the crane hook both need a command that will reach a specified point.'],
  '01-03':['apply','exit','Compare a return trip described in words with a reversal captured by a position sensor.'],
  '01-04':['apply','transfer','The parcel question asks where the object falls vertically. The drone question asks where it lands along the tray.'],
  '02-01':['apply','transfer','A carriage changes position while a tank loses paste. The two instruments record different quantities over time.'],
  '02-02':['apply','transfer','The focus stage and pressure logger each supply a curve. Each question asks for a signed rate at one instant.'],
  '02-03':['apply','transfer*','The camera records speed over a move. The battery meter records power over a stroke. Each question asks for a total.'],
  '02-04':['exit','transfer*','One design needs a move with low cost. The other needs a box with high capacity. Each setting has physical limits.'],
  '03-01':['apply','exit','Draw the forces on two different bodies. The block slides along its track. The parcel rides without sliding.'],
  '03-02':['apply','exit','The cart question gives the drive and drag. The sled question gives a stopping time and asks for the brake force.'],
  '03-03':['debug','exit','One drive pushes a load through a stroke. One brake stops a cart within a measured distance. The reports request different quantities.'],
  '03-04':['concept','mixed','The bumper and the latch both act briefly. Compare what the two contact records let you say about the force.'],
  '04-01':['apply','debug','The wrench question gives the pull angle and asks for a moment. The controller gives a moment and asks for a pull angle.'],
  '04-02':['exit','transfer*','The cable pulls between the two supports. The display hangs beyond one of them. Compare what the pins must do.'],
  '04-03':['apply','exit','Two symmetric rods meet at one loaded joint. The other joint has a horizontal member and an inclined brace.'],
  '04-04':['debug','transfer','The cabinet question gives the push height. The exhibit question asks which height puts two kinds of motion at their limits.'],
  '05-01':['apply','transfer','The tensile strip gives the change in spacing of gauge marks. The conveyor belt gives strain and asks for the change in spacing.'],
  '05-02':['apply','exit','An elastic test asks for the modulus. The latch drawing asks for the force at first yield. Compare the stress readings and units.'],
  '05-03':['exit','transfer*','One job predicts the movement of joined ties. The other starts with a combined test frame reading and asks about the tie alone.'],
  '05-04':['debug','transfer','The shaft report asks for an angle. The drum takes an angle as input and asks about label movement.'],
  '06-01':['apply','transfer*','The beam problem gives a load and asks for the readings at a cut. The tray supplies readings from two cuts.'],
  '06-02':['debug','transfer','The rib calculation changes the measuring axis. The rung calculation changes the material inside the section.'],
  '06-03':['apply','debug','The technician makes a claim about a rotated section. The inspection sled gives a measured sag to use in a prediction.'],
  '06-04':['debug','transfer','One calculation changes the restraint at the end of a mast. The other changes the spacing of braces on a link.'],
  '07-01':['apply','transfer','One instrument counts spindle turns per minute. The other counts encoder ticks as a carriage advances.'],
  '07-02':['apply','exit','The servo problem gives the motor torque. The speed ramp asks what torque the motor must supply.'],
  '07-03':['apply','exit','The printer problem asks for a frequency. The mount problem gives a frequency requirement and asks for a stiffness.'],
  '07-04':['apply','exit','One mount receives a short tap. The other moves under a continuing periodic force. Compare what the frequency means in each test.'],
  '08-01':['debug','exit','An idler sits between the end gears in one train. The other train has two gears fixed to an intermediate shaft.'],
  '08-02':['concept','mixed','Both shops need to know whether the torque reading still describes bolt tension after a surface change.'],
  '08-03':['apply','exit','One joint has a specified pull. The other test asks for the pull at the instant the faces lose contact.'],
  '08-04':['apply','exit','The link test reports the stress extrema. The bolt test reports the limits of the external force cycle.'],
  '09-01':['apply','exit','A piston record asks for the volume of the whole sample. A state table asks for its specific volume.'],
  '09-02':['concept','exit','One piston operates at constant temperature. The other ends its stroke with a different temperature.'],
  '09-03':['apply','exit','The compression problem asks how the energy of the gas changes. The expansion problem asks how much heat crosses its boundary.'],
  '09-04':['apply','exit','One entropy calculation covers the hot reservoir. The other covers the entire engine and both reservoirs.'],
  '10-01':['apply','transfer','The tap is in a pressurized tank. The diaphragm sits below an open surface and has a dry face exposed to the room.'],
  '10-02':['apply','transfer','Both meters give a volume rate. The coolant line needs a speed estimate and the oil filler needs a time setting.'],
  '10-03':['apply','exit','Both pipes rise. One question specifies the losses and asks about pressure. The other supplies the pressure readings.'],
  '10-04':['apply','exit','One loop needs its operating flow. The second runs at a known flow and needs a head loss at one restriction.'],
  '11-01':['apply','debug','One calculation covers a thermal pad. The other asks how much a missing joint changes a temperature estimate.'],
  '11-02':['apply','exit','The lid problem asks for the heat leaving a surface. The housing problem starts with a fixed heat load and a temperature limit.'],
  '11-03':['apply','exit','The panel problem gives emissivity and asks for the radiation rate. The vacuum test gives the rate and asks for emissivity.'],
  '11-04':['apply','transfer','The module problem gives an elapsed time. The optical instrument needs a waiting time before calibration.'],
  '12-01':['apply','exit','One drawing specifies both mating sizes and asks for clearances. The other sets a clearance requirement for a designer.'],
  '12-02':['apply','exit','The spacer stack has a complete set of tolerances. The pad drawing leaves part of the allowance to allocate.'],
  '12-03':['apply','transfer','The printer adds material along paths. The laser removes it along paths. Both drawings need a finished width.'],
  '12-04':['apply','exit','The fixture report asks for a signed residual. The gap check asks how much discrepancy remains after accounting for uncertainty.']
}
const branch=(item:Item)=>item.slot+(setupId(item).endsWith(':alternate')?'*':'')
export function comparison(from:Item,to:Item) {
  if(from.skill!==to.skill)return
  if(checkCard(from)||checkCard(to))return
  const pair=pairs[from.skill]
  if(!pair)return
  const [a,b,line]=pair,x=branch(from),y=branch(to)
  if((x===a&&y===b)||(x===b&&y===a)){
    const transfer=from.slot==='transfer'?from:to
    if(transfer.revision===2&&transfer.id==='02-02-transfer')return 'The focus stage needs one tangent. At the valve, compare slopes on the two sides of the switch.'
    if(transfer.revision===2&&transfer.id==='05-04-transfer')return 'The shaft report asks for twist in one test. The drum needs the rim movement after both torque and shaft size change.'
    return line
  }
}
