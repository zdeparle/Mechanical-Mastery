import {useEffect,useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {Link} from '../core/route'
import {Action,Tag} from '../ui/base'
import {chapters,skills} from '../course/catalog'
import {slots} from '../bank/types'
import {getLesson} from '../course/book'
type Inventory={version:string,built:string,counts:Record<string,number>}
const labels=[
  ['chapters','Chapters',12],['lessons','Written lessons',48],['models','Experiments',48],['challenges','Chapter design reviews',12],
  ['shortStudies','Two-run experiments for Today',48],['shortPrompts','Predictions and follow-ups',96],
  ['channelChecks','Single-instrument checks',288],
  ['workedCases','Second worked examples',48],['refreshers','Math refreshers',48],['inspections','Lab predictions',48],
  ['tools','General tools',9],['calculations','Calculator setups',23],['conversions','Unit categories',44],
  ['briefs','Design briefs',24],['adjustments','One-control exercises',24],['targets','Inverse calculations',48],
  ['families','Question families',480],['chapterForms','Chapter test forms',24],['examForms','Cumulative exam forms',2],
  ['faults','Mystery faults',48],['coached','Skills with follow-up questions',48],
  ['readings','Scene-by-scene readers',48],['projects','Design projects',3],['films','Published narrated films',48]
] as const
const checkpoints=[
  {
    title:'Will the scanner hold its position?',
    changes:[
      ['/courses/senior-design/drive','Choose a scanner drive','Try two combinations of shaft, pulley and bearings. Take one into a second trial. Does the reading support your design?'],
      ['/courses/capstone2/01#assignment','Where does the first exposure land?','Open the assignment review. Compare two trigger settings that give the same spacing but place every image on opposite sides of its intended center.'],
      ['/courses/capstone1/09#assignment','Time a complete pass','Work back from the opening delay to the first trigger. Give the scanner enough room to reach cruise speed before that point.'],
      ['/courses/senior-design#assembly','Keep the two trials together','Revisit your designs and download your decisions, from the first forecast through the final defense.'],
      ['/test/11?form=A','What part of a fin does the cooling?','The fin tip runs cooler than the base. Use the efficiency of the fin to decide how much air cooling the assembly needs.'],
      ['/test/01?form=B','Two objects in free fall','One object has a head start. Decide which measurements you need to describe their relative motion.']
    ]
  },
  {
    title:'Read both sides of the line',
    changes:[
      ['/lab/06-01','Why are there two shear values at midspan?','Move the sample to the camera. Step across the load with an arrow key. The cut stays at the same station while the force changes sign.'],
      ['/lab/11-01','Measure the drop across a joint','Take a reading on each face of the contact. How much of the temperature drop comes from the joint itself?'],
      ['/lab/09-04','Can pressure change while volume stays fixed?','Follow a vertical leg of the cycle. Compare the work on that leg with the work during expansion.'],
      ['/lab/02-02','Time the shutter','Narrow the interval between the two frames. Read the time of each exposure before estimating the speed at the middle one.'],
      ['/courses/statics/final-a','Can a support pull down?','Use the drawing in question 11 to decide which reactions the guides can exert on the beam.'],
      ['/courses/measure/final-b','Do the two instruments share a reference?','Trace the path from the reference to both readings in question 8. Decide which uncertainty remains in the difference.']
    ]
  },
  {
    title:'Work from a drawing',
    changes:[
      ['/lesson/06-03/text#case','Try the same load on a shelf','The load stays at 192 N. Predict how the sag will change when you spread it over the shelf instead of placing it at the center.'],
      ['/lesson/11-04/text','When will the camera cool?','Sketch where the temperature will settle before you calculate a time. The camera still draws power.'],
      ['/lesson/08-03/text#case','Will the warm joint stay shut?','Compare how far the bolt and the grip would grow if they were free. Then put the joint back together.'],
      ['/lesson/02-02/text#case','Read the travel of a press','Compare the line through two measured positions with the slope at the instant between them.']
    ]
  },
  {
    title:'Put the design to the test',
    changes:[
      ['/projects/ghost','Why does the print have a second edge?','Follow the cutter across the upright of the letter F. Open Cut edge and compare the raised surface with the profile the operator asked for.'],
      ['/projects/rover','Can the hoist lift the rover?','Watch the cable wind in. Switch to Loads. Why does the rail carry more than the tension in the line?'],
      ['/projects/cooling','Follow heat out of the camera','Pull air past the fins on a sealed case. Compare the temperatures of the module and its heat sink over half an hour.'],
      ['/courses/physics2/lab-09','Read the winding before opening the log','Trace the turns of the coil and find the reference for the voltage. Each of the 136 investigations now opens with a drawing of its setup.'],
      ['/courses/vibrations/lab-13','Find the missing command','The force log and the motion disagree. Use three consecutive positions to check one entry. How much of the difference could come from rounding?'],
      ['/courses/thermo/lab-13','Does the refrigerator use less power?','Compare two cycles at the same refrigerant flow rate. Include the auxiliary loads before you choose one.'],
      ['/test/08?form=A','How narrow is the torque range?','Try the bolt question on Form A. Check both ends of the range. A small error can put the preload outside its limits.'],
      ['/placement','Decide where to pick up','Try a few questions from memory. If you haven’t chosen a goal, Today uses your answers to suggest a place to start.']
    ]
  },
  {
    title:'See what your answer describes',
    changes:[
      ['/test/03?form=A','Draw the forces you chose','In the first problem on Form A, select a force and watch its arrow appear. Try a different direction. You can revise your diagram before handing in the paper.'],
      ['/test/01?form=A','Plot your own readings','Open question 3 on Form A. Enter two readings, leave a gap and see what the graph can show with the points you supplied.'],
      ['/lesson/02-03?step=practice','Where did the camera stop?','A distance and a position can both be measured in meters. Work through a reversal and decide which quantity locates the camera.'],
      ['/lesson/06-03','The view from the camera','Predict where the rail bends most. Compare the drawing with the filmed view at the same point on the rail.'],
      ['/courses/physics1/08#problem-2','Count turns in more than one unit','Enter the spindle’s angular travel in degrees. Check the conversion to revolutions, then try an equivalent answer.']
    ]
  },
  {
    title:'Follow a change through the machine',
    changes:[
      ['/lab/07-03','Where did the ridges come from?','Change the stiffness and damping of the printer head. Compare the ripples behind a corner under the same raking light.'],
      ['/lab/10-04','Watch the bypass','Open the bypass valve. Compare the total flow with the flow through each cooler.'],
      ['/watch/12-04','Can you trust the simulation?','Compare a carriage model with four simulated observations, then ask what the evidence says about a hotter day.'],
      ['/watch/02-03','What counts as negative area?','Watch a camera reverse and decide which reading tells you where it stops.'],
      ['/lab/12-02','Which slides can you accept?','Compare the gauge reading and its uncertainty with both edges of the tolerance band.'],
      ['/lab/03-01','One force, two bodies','Draw the boundary around the full sled, then isolate the instrument. Follow the force at the mount.']
    ]
  },
  {
    title:'Watch the rail bend',
    changes:[
      ['/watch/06-03','Why does the shot drift?','Watch the roofline as the camera moves. Pause to predict where it will dip most, then try the same shot with the rail on edge.'],
      ['/watch/06-03?chapter=6','Follow two strips of metal','Keep the curvature fixed. Watch how moving two equal strips away from the neutral axis changes the force in each strip and its lever arm.'],
      ['/watch/06-03?chapter=10&mode=read','A bracket above the rail','Keep the same amount of metal under a 24 mm bracket. What is the smallest drop you can achieve?'],
      ['/courses/physics1/lab-02','From a forecast to a lab report','Mark a forecast before you see the second set of observations. Take your readings, units and reasoning with you when you leave.']
    ]
  },
  {
    title:'A design decision at the end of each term',
    changes:[
      ['/courses/term-1/design','A sign that turns a quarter turn','Mark where the stop can meet the pawl. A weight that works at the nominal angle may fail at one end of the tolerance band.'],
      ['/courses/term-4/design','A flywheel and a speed pickup','Choose when the flywheel takes over. Then check the same trigger after a spacer changes the starting volume.'],
      ['/courses/term-5/design','A gap in the dye pump','Trace the return path and test the flow at the largest gap the inspector might accept. Decide what to do with the gauge uncertainty.'],
      ['/courses/term-8/design','A panel in a headwind','Choose a route between two exhibition halls. When the forecast changes, check the loads on both drive wheels before making a second recommendation.']
    ]
  },
  {
    title:'A drawing for the week’s question',
    changes:[
      ['/courses?term=1&week=3#week-question','Check the section','A program treats a round tie as a square. Sketch the missing area and decide which way the stress estimate will move.'],
      ['/courses?term=2&week=4#week-question','Move the supports closer','Keep the load fixed and slide one support. Use the moment balance to find how quickly the reaction changes.'],
      ['/courses?term=4&week=2#week-question','A speed reading on a bend','The meter draws current from the speed sensor. How much does that change your estimate of the cart’s acceleration?'],
      ['/courses?term=8&week=14#week-question','What remains open on the test arm?','Check the load limit at the higher speed. Record what the calculation tells you about the joint and what still needs investigation.']
    ]
  },
  {
    title:'One machine in two courses',
    changes:[
      ['/courses/statics/from-physics1','A tow eye on a print stand','Measure how much more force the floor can resist. Move the tow eye higher and decide whether the stand will slide or lift a foot first.'],
      ['/courses/manufacture/from-graphics','Two locating pads and a probe','Extend the reference line past the pads to the winding guide. How much error can hide in a reading that looks acceptable?'],
      ['/courses/fracture/from-machine','A cover bolt under load','The two faces of the joint begin to separate. Work out how the bolt carries the load before and after contact ends.'],
      ['/courses/capstone2/from-capstone1','A ruler you can read by touch','First check the spacing between two raised marks. Then check where a fresh mark lands each time you put the jig back.']
    ]
  },
  {
    title:'What would you measure next?',
    changes:[
      ['/courses/physics1/lab-02','Is the bead slowing down?','Follow the bead and the stripe on the wall through the same camera. Use both readings to predict the bead’s position for two more frames.'],
      ['/courses/calc2/lab-05','Pressure at a sharp edge','The pressure keeps rising as the mesh gets finer. Integrate over the first strip to see what happens to the total force.'],
      ['/courses/machine/lab-06','Does the joint still hold?','A bolt carries more tension as you pull on the plates. Use the tension readings to check whether friction can keep the plates aligned.'],
      ['/courses/capstone2/lab-05','During the first exposure','Use five vibration peaks to predict image travel while the shutter is open. Test a gentler start against the same 25 μm limit.']
    ]
  },
  {
    title:'What changes the result?',
    changes:[
      ['/courses/robotics/case-14','Can the jaws still hold the part?','Shift an insert without changing the mass. Compare the forces at the two contacts and decide which side slips first.'],
      ['/courses/calc2/case-07','Balance a curved rail','Find where a vertical support would balance a parabolic rail. Then check whether the same support can balance the tapered rail with its new tip.'],
      ['/courses/energy/case-14','Can a shorter charge keep the shop warm?','Account for the heat lost on the way into and out of storage. Check what the site meter would read when the backup heater runs.'],
      ['/courses/capstone2/case-14','One setting for two printed tags','Test the contrast and temperature limits together. Decide which measurements still apply after the team adds a protective cover.']
    ]
  },
  {
    title:'Which measurement would settle it?',
    changes:[
      ['/courses/capstone1/readiness?skill=2#check','Can one probe rule out a hot spot?','A flash of light heats one small patch. Choose a measurement, then follow the heat transfer reading back to the design problem.'],
      ['/courses/machine/readiness?skill=2#check','How much wall can disappear?','A bore can grow and its center can move. Use the drawing to find the largest loss of wall thickness.'],
      ['/courses/aero/readiness?skill=3#check','Three taps across a strip','The taps are unevenly spaced. Use the pressure between each pair and the loaded width to find the force on the whole strip.'],
      ['/courses/capstone2/readiness?skill=2#check','Which timestamp matters?','The carriage keeps moving after the sample arrives. Find the correction the controller needs when it finally uses the reading.']
    ]
  },
  {
    title:'When does rounding change the decision?',
    changes:[
      ['/courses/capstone2/review#week-08','Recenter a scanner after twelve runs','Choose one correction for all twelve readings. Then test whether it could bring both extremes within the same tolerance.'],
      ['/courses/physics2/final-b','Can the aperture resolve both points?','Open question 20. Use the source spacing and distance in the side view to find the smallest aperture that resolves both points.'],
      ['/courses/dynamics/final-b','Will the disk slip?','In question 4, a belt starts moving under a disk. Find the least friction that keeps the contact point moving with the belt.'],
      ['/courses/dynamics/review#week-04','How long does the next doubling take?','A drive reaches its power limit. Compare the time to get there with the time to double the speed.']
    ]
  },
  {
    title:'Take a note beside the reading',
    changes:[
      ['/courses?book=shigley&by=section&at=8.2#book-index','Find a lesson from a textbook page','Look up section 8–2 in Shigley’s. Compare how Statics and Mechanisms use the same passage.'],
      ['/courses/capstone1/04#margin-note','What can the encoder miss?','Trace the drive from the motor to the carriage. Write a first choice, check the argument and record the measurement you would add.'],
      ['/courses/fluids/14#problem-1','Can this flow carry the heat?','Use the energy balance to find the minimum flow. Try the same answer in liters per minute.'],
      ['/courses/computing/03#guide-2','When is a part definitely oversize?','Use both ends of a measurement interval before you reject the part.']
    ]
  },
  {
    title:'Read the drawing, then check the limits',
    changes:[
      ['/courses/graphics/14#problem-1','Will the pin clear the bore?','Enlarge the end view. Locate both axes before deciding how much space remains on the tight side.'],
      ['/courses/machine/final-a','How much tolerance is left for the blocks?','In question 6, one dimension appears twice. After submitting the paper, open the solution to find the matching reading in Shigley and try a second assembly.'],
      ['/courses/capstone2/mid-b','Which trials can you trust?','In question 11, use three signed reference readings to decide whether either block of trials must be set aside.'],
      ['/courses/solids/13#problem-1','Which way does shear act?','Follow the tractions around a small element, then calculate the equivalent stress.']
    ]
  },
  {
    title:'Find your place in the textbook',
    changes:[
      ['/courses/calc2','Calculus II with Stewart','Start with the work done by a press. Compare what a force curve tells you with the rectangles you use to approximate it.'],
      ['/courses/physics1','Physics I with Giancoli','Use the reading list to find the section for each week. Then apply the model to a new situation.'],
      ['/courses/fluids/01#example-1','Fluid mechanics with White','Check the drawing before opening the worked steps. Use the arrow keys to pan across an enlarged figure.'],
      ['/courses/capstone1/06','Senior design with Shigley','Trace the load through a pinion and decide which component the bearing must carry even though it transmits no power.']
    ]
  },
  {
    title:'Carry an idea into another course',
    changes:[
      ['/courses/thermo/from-calc2','How much energy stays in a dosing cylinder?','Integrate a changing spring force. On the next stroke, account for all the work done by the gas.'],
      ['/courses/statics/from-physics1','Where should the tow eye go?','Start with the available friction under a stand. Move the attachment point and decide which foot unloads.'],
      ['/courses/robotics/from-mechatronics','Did the wheel reverse?','Find out how long a controller can wait between readings. Recover the signed turn when the encoder rolls through zero.'],
      ['/courses/practice/from-manufacture','What is a better die worth?','Price a run of badges by the number accepted. Compare two yields and find what the saved press time is worth today.'],
      ['/courses/capstone2/from-capstone1','Can the jig place the next mark?','Decide which measurements share the same error and what three new readings establish about placement.']
    ]
  },
  {
    title:'Take a fresh exam',
    changes:[
      ['/courses/statics/final-a','Will the carriage slide or tip?','In question 5 the drive pulls above the floor and applies a couple at the same time. Find the first limit.'],
      ['/courses/aero/mid-a','Which speed did the tunnel instruments report?','The tunnel display and an independent calculation give different drag coefficients for the same run. Question 9 asks you to trace the discrepancy to a speed reading.'],
      ['/courses/machine/final-a','How hard can the motor brake?','Question 14 gives you eight seconds of operation. Use the full duty cycle to check the heating limit.'],
      ['/courses/controls/final-a','What lies between the test frequencies?','In question 8 a test samples a feedback loop at regular intervals. Decide what the sweep establishes about stability.'],
      ['/courses/capstone2/final-a','Does the displacement channel agree with the rail?','In question 4 all three readings share a reference error. Estimate the discrepancy where the block touches the rail.']
    ]
  },
  {
    title:'Take a closer look at the mechanics',
    changes:[
      ['/courses/calc3/12#idea-4','Which way does a square of fluid turn?','Follow two edges. One rotates counterclockwise while their average rotation is clockwise. Check the rate of change in area separately.'],
      ['/courses/linear/12#idea-3','What keeps a linkage in equilibrium?','Reduce two displacements to one allowed motion. Carry the applied load into the energy calculation and find the reaction that remains.'],
      ['/courses/fluids/03#idea-4','Can a gate with zero net pressure force swing open?','Balance the moments of the upper and lower halves about a hinge. The forces cancel and the latch still carries a load.'],
      ['/courses/practice/11#idea-4','How many trips will a carrier really make?','Account for containers that never return. Replacing actual service with a four-trip promise reverses the comparison.'],
      ['/courses/capstone2/09#idea-4','Could these two scanner records be the same?','The positions and speeds at the endpoints match. One exposure travels 24 µm, the other 30 µm. Decide where to take a reading.']
    ]
  },
  {
    title:'Derive a formula before choosing numbers',
    changes:[
      ['/courses/calc2/01#derive','How far does the carriage drift?','A carriage moves back and forth. Its velocity dies away as it moves. Integrate one full cycle and check what happens when the damping vanishes.'],
      ['/courses/physics1/01#derive','Recover the initial acceleration','An encoder gives the signed displacement. Two velocity readings add enough information to find the initial acceleration if it changes linearly with time.'],
      ['/courses/solids/08#derive','Locate a hidden force','A cantilever bends under a single load. Use the slope and displacement at its tip to locate the load without knowing the beam stiffness.'],
      ['/courses/controls/09#derive','Do two controllers forget their history?','Both outputs hit the same limit. Follow the integral terms for two updates to see whether the next voltage requests agree.'],
      ['/courses/capstone2/14#derive','What could happen between two measurements?','Combine reading uncertainty and a curvature limit to check a probe over its full travel. Find the margin that the evidence supports.']
    ]
  },
  {
    title:'Work from a physical model',
    changes:[
      ['/courses/calc2/14#idea-3','What cancels between two sensors?','Estimate a reading halfway between two sensors. Work out how much error can remain when the two readings agree.'],
      ['/courses/physics1/07#idea-4','Resolve a glancing impact','A puck hits another off center. Find the impulse along the line of contact, then check where the energy went.'],
      ['/courses/statics/04#problem-2','Can the stop hold the arm?','A set of reactions can balance the weight and still leave a turning moment. Decide what the hardware can do.'],
      ['/courses/solids/02#problem-1','Read a strain gauge','Enter an answer in mm/m. After you check it, compare your reading with the equivalent value in microstrain.'],
      ['/courses/linear/14#problem-4','Where will the sliders settle?','Two sliders share a spring and a track. Decide what a static model can tell you about their final positions.']
    ]
  },
  {
    title:'Prepare for a midterm or final',
    changes:[
      ['/courses/calc2/review?set=midterm','Recover work from a stiffness curve','Try seven questions before the midterm. Write a note, mark what you want to revisit and print a clean set for later.'],
      ['/courses/physics1/review','Find acceleration from three positions','Compare average velocities. Decide whether a carriage can accelerate forward while moving backward.'],
      ['/courses/calc2/05#problem-4','Choose a whole number of panels','A quadrature rule has both an error limit and a condition on the mesh. Check your proposed count against both.'],
      ['/courses/fracture/05','Read a fatigue curve','Interpolate the stress and life data on logarithmic axes and check the effect of a stress concentration.']
    ]
  },
  {
    title:'Make the next decision in a worked example',
    changes:[
      ['/courses/calc2/01#guide-4','When does the heat arrive?','The heater records total energy. Choose what should carry the weight in a time average, then see what happens when the meter has a fixed offset.'],
      ['/courses/physics1/01#guide-4','Catch a turn between readings','Two motion schedules end at the same speed. Find the instant the carriage reaches its leftmost position and explain what the two displacements tell you.'],
      ['/courses/physics1?view=record','Read your Physics I course record','Find a first attempt, a draft or a point you flagged in a report. A guided example stays separate from your independent work.'],
      ['/courses/practice/04#problem-1','Compare annual costs','Write your answer in dollars per year or cents per year. A percentage describes a rate of return and cannot be used for an annual cost.'],
      ['/courses/capstone2/14#assignment','Defend the release decision','Find a flaw in a sample argument and identify the lines of your own work that support your decision. Every assignment now has a review like this.']
    ]
  },
  {
    title:'Come back to a different problem',
    changes:[
      ['/courses/recall','Practice from memory','Start from any of the listed weeks. When you return, the new question leaves out the lesson title and your earlier answer until you respond.'],
      ['/courses/physics1/01#problem-2','Compare two attempts','The carriage reverses direction. Work out what a travel counter would record. After you edit a checked answer, you can compare the two values and revisit the original feedback.'],
      ['/courses/calc2/01#assignment','Test a fixture recommendation','Two loads have the same total force. Compare their moments before deciding where to put one equivalent force. Save your draft and diagnose a sample answer.'],
      ['/courses/physics1/01#assignment','Review your first physics assignment','Compare the reasoning in your notes with a worked solution. Point to the line in your work that supports each conclusion.'],
      ['/courses/fluids/06#problem-1','Predict the force from a jet','Separate the normal force on a plate from the force parallel to it. Check which assumptions you need to find the total.'],
      ['/courses/calc2/01#problem-3','From a force pulse to a turning shaft','Find the impulse over part of a pulse. Come back later for a different problem with a new physical setting.'],
      ['/courses/physics1/01#problem-2','Follow the travel counter','An accelerating carriage reverses. Find the length of guide it crossed, then compare that distance with its displacement.'],
      ['/courses/computing','Check a calculation','Test what happens when data are missing, time stamps disagree or a sensor curve gives two possible inputs.'],
      ['/courses/graphics','Check the drawing against the part','Read datums, limits and fits. Decide which variations matter when the parts go together.']
    ]
  },
  {
    title:'Prerequisite checks and predictions in the lab',
    changes:[
      ['/courses/calc2/readiness','Check your calculus','Differentiate a product, reconstruct a change from a rate and work with radians. Try a fresh question after each worked refresher.'],
      ['/courses/physics1/readiness','Read a motion record','Compare an average over an interval with the velocity at one instant. Your first answer and the follow-up stay side by side.'],
      ['/courses/calc2/lab-01#forecast','Predict the energy reading','Use the first four observations to predict what the counter will show. Record your forecast before you see the last three readings.'],
      ['/courses/physics1/lab-02#record','Follow a bead with a moving camera','Use a stripe on the wall to separate the camera’s acceleration from the bead’s. Test your model against the remaining observations.'],
      ['/courses/numerical/03#problem-3','Bound the remaining error','An iteration changes a temperature estimate. Give the error bound as a temperature difference in kelvins, Celsius or Fahrenheit.'],
      ['/courses?term=1&week=1','Plan the first week','Every subject has an optional starting check and a printable worksheet. Start with a refresher or go straight to the lesson.']
    ]
  },
  {
    title:'Extended problems and a senior design notebook',
    changes:[
      ['/courses/calc2/case-07','Balance a curved rail','A metre of rail near the steep end takes up less horizontal space. Find the support position, then see what changes when the rail tapers.'],
      ['/courses/physics1/case-07','Keep a sample on a moving shuttle','The sample speeds up while it slips toward the rear edge. Decide whether it will reach the edge before it stops sliding.'],
      ['/courses/robotics/case-07','Follow a moving ink mark','A camera tracks a point in a different frame from the arm. Find which joint reaches its speed limit first.'],
      ['/courses/senior-design','Keep a project notebook','Carry decisions from the first client interview through the final defense. Link each decision to a requirement and keep the evidence for each build separate.'],
      ['/courses/senior-design?step=28&build=B3&row=R5#evidence','Check a temperature claim','A thermometer samples the sheet between exposures. Account for the peak it may have missed before you accept the final build.'],
      ['/courses/physics1/14','Place a microphone in a duct','A microphone in the wrong place can miss a resonance. Predict how the pressure nodes move before you repeat the test at 600 Hz.'],
      ['/courses/computing/14','Audit an energy calculation','Reproduce the energy balance from a pair of power records. Test the calculation on bad inputs before relying on the result. Eleven new Python examples show how to check your code in the first term.'],
      ['/courses/capstone2#exams','Review the final scanner trials','Both senior design subjects now have two midterm and two final papers. The project defense is a separate written assignment.']
    ]
  },
  {
    title:'Eight terms, from Calculus II to senior design',
    changes:[
      ['/courses?term=1&week=1','Open the first week','Calculate the work done by a press in Calculus II and reconstruct motion in Physics I. A new worked example in every week of these two courses gives you a second setting to test the idea.'],
      ['/courses#sequence','Plan a course of study','All 34 subjects have fourteen weeks of lessons and four investigations. Every week on the timetable ends with a question that connects subjects.'],
      ['/courses/capstone1/01','Design a scanner for an archive','Follow one drawing from the tray to the reader. Decide what counts as a successful scan before you specify a drive, a sensor or an exposure.'],
      ['/courses/capstone2/lab-08','Check an image at the edges','A repeated scan can put the same mark in the wrong place every time. Use an independent reference to separate scatter from a persistent offset.'],
      ['/courses/aero/14','Defend a wind tunnel report','Find which wing and surface conditions the evidence supports. Decide what to repeat after a lost zero measurement.'],
      ['/courses/capstone2/14','Give the final design defense','Review the failed trial alongside the revised machine. Explain which claims the simulated records support and what remains open.'],
      ['/lesson/02-04','Check a camera speed limit','Try 700 mm/s against the 0.70 m/s limit. The controller distinguishes unit conversion noise from an actual overspeed.']
    ]
  },
  {
    title:'Data investigations and the sixth term',
    changes:[
      ['/courses#investigations','Choose an investigation','Make a prediction, work with a synthetic data set and write a report. Save the observations as a CSV or compare a fitted line with rows you held back.'],
      ['/courses/calc2/lab-01','How much energy is in one pulse?','Integrate a power model and check it against the energy counter. Decide how much of the answer depends on what happened between readings.'],
      ['/courses/physics1/lab-02','Is the bead slowing down?','Use a stripe on the wall to separate the motion of a bead from the motion of a camera. Predict the last two frames.'],
      ['/courses?term=6&week=14','Release the reversing drive','The cold tracking test passed. Calculate what happens to the drive when it reaches operating temperature.'],
      ['/courses/heat/14','Qualify a sealed enclosure','The cabinet changes the air speed around a camera controller. Find the power that the electronics can dissipate under the new conditions.'],
      ['/courses/practice/14','Review an investment','Check whether the proposed upgrade meets its service requirements before ranking it by cost.'],
      ['/courses/energy/14','Which boiler must stay?','Divide the campus load between steam and hot water. Price a heat pump and check how much backup the campus needs during a winter outage.']
    ]
  },
  {
    title:'Five terms of engineering coursework',
    changes:[
      ['/courses?term=5&week=14','Study a cooling loop from four perspectives','Compare the two branch flows, verify pump efficiency, specify a reducer and judge the manufacturing evidence for a bearing carrier.'],
      ['/courses/fluids/14','Find the starved branch','A filter clogs. The pump develops more head while one load gets less cooling water. Use the pump and branch curves to explain why.'],
      ['/courses/measure/14','Check an efficiency claim','Work from the raw signal to the reported result. Test the calibration on independent readings and include the uncertainty.'],
      ['/courses/manufacture/14','Review a bearing carrier','Distinguish an accepted part from a stable process and decide what the pilot run establishes.'],
      ['/courses/circuits/14','Read a load cell','Select the amplifier gain and check whether a new reference load exposes a calibration error.'],
      ['/courses/controls/14','Test a servo controller','Compare three gains after a late command and a change in sensor noise.'],
      ['/courses/mechatronics/14','Decide whether a stage has arrived','Check sample age, tracking error and the position reference before accepting a completion signal.'],
      ['/courses/robotics/14','Move a transfer arm around a post','Compare both elbow configurations and check clearance and torque between the waypoints.'],
      ['/courses?term=4&week=14','Take a fourth-term final','Find both forms in dynamics, thermodynamics, circuits, numerical methods and statistics.']
    ]
  },
  {
    title:'Study one week across a whole term',
    changes:[
      ['/courses?term=1&week=1','Open the weekly timetable','Study calculus, mechanics, computing and design together. Return to your next untried problem or open a saved assignment.'],
      ['/courses/thermo/14','Audit a cogeneration plant','Check an 80% recovery claim against the heat demand on a second shift.'],
      ['/courses/materials/14','Choose a lightweight tie','Find the smallest acceptable stock section. Repeat the decision after a change in payload.'],
      ['/courses/numerical/09','Recover an impact impulse','Test whether a short force pulse can fall between samples and escape a numerical integral.'],
      ['/courses/statistics/14','Separate two process effects','Use a blocked experiment to see whether changing one setting alters the effect of another.'],
      ['/courses/machine/14','Review a drive under load','Trace a heavier payload through the shaft, belt, bearings and motor.'],
      ['/courses/fea/14','Review a finite element result','Integrate the pin load with Python and decide which reported stress is meaningful.'],
      ['/courses/fracture/14','Investigate a cracked drive link','Compare the fracture surface and operating record with the limits of a previous inspection.'],
      ['/courses?term=3&week=14','Find the third-term finals','Choose a paper in differential equations, Physics II, mechanics of materials or materials science.']
    ]
  },
  {
    title:'From a camera drawing to a cooling plate',
    changes:[
      ['/courses/graphics/14','Check a camera fixture','Work from the bore and pin limits to the smallest clearance. Decide what the drawing proves and what still needs a load test.'],
      ['/courses/chemistry/13','Trace a corrosion current','Integrate a current record and infer the metal lost. Explain why a deep pit can escape a mass check.'],
      ['/courses/solids/14','Review a guide strut','Compare competing buckling axes and decide what a proposed brace would change.'],
      ['/courses/diffeq/14','Find the mode a sensor misses','Use an initial velocity to predict which standing waves move a string and which ones a midpoint sensor can see.'],
      ['/courses/physics2/06','Decide when to trust a meter','Model how a meter loads a circuit and how long its reading takes to settle.'],
      ['/courses/mechanisms/14','Choose a reducer','Check the teeth, shaft and bearings against a change in torque.'],
      ['/courses','Find a problem by topic','Search weekly sections, examples and assignments. Print a blank problem sheet from any open week.']
    ]
  },
  {
    title:'From a first integral to the final exam',
    changes:[
      ['/courses/calc2','Work through Calculus II','Fourteen weeks take you from integration by parts to a bound on the error in a sensor approximation.'],
      ['/courses/physics1','Study mechanics alongside calculus','Follow a cart, a rolling wheel and a vibrating string. Each week includes an assignment with a worked review.'],
      ['/courses#exams','Take a midterm or a cumulative final','Save your reasoning as you work. After submission, use the score for each week to choose where to return. Try the second form with fresh problems.'],
      ['/courses/computing/01','Predict the first line of output','Convert drum speed to cable speed in Python. Trace the operations, predict the printed line, then open the explanation.'],
      ['/courses/physics1/14','Place a microphone in a duct','A microphone in the wrong place can miss a resonance. Predict how the pressure nodes move before you repeat the test at 600 Hz.'],
      ['/courses/computing/14','Audit an efficiency claim','Carry a torque offset through an entire drive cycle. Decide whether the data establish the promised efficiency.'],
      ['/courses/statics/04','Draw the support reactions','Decide what each support can supply before you count the equations. Check whether the geometry makes those equations independent.'],
      ['/courses/calc3/05','Follow a changing field','Use the gradient, a tangent plane and the chain rule to distinguish a change at one point from a change along a path.']
    ]
  },
  {
    title:'Start with Calculus II and Physics I',
    changes:[
      ['/courses','See the eight terms','Find the open coursework and see how each subject fits into the mechanical engineering sequence.'],
      ['/courses/calc2/01','Integrate the force over a press stroke','Derive integration by parts from the product rule. Test the sign and scale of the work before trusting the arithmetic.'],
      ['/courses/physics1/01','Find the turn between samples','Work backward from a position record. An assignment asks whether the carriage could have crossed a limit between two readings.'],
      ['/test/06?form=B','Review an entry before handing in','An unfinished field or a unit conflict now links back to the exact spot in your test. You can type measurements directly beside the sliders.'],
      ['/lab/11-04','Identify a sealed camera','Compare two warm-up tests. Choose a power change and a reading time that separate two explanations.'],
      ['/today#plan','Pick the next experiment','Choose any of the 48 subjects, or let Today suggest one you haven’t compared yet. Open your earlier work from the notebook.'],
      ['/today#experiment-04-02','Move a lamp past a support','Can a roller carry more than the lamp weighs? Compare the two positions and check the direction of the force at the pin.'],
      ['/lab/07-03','Weigh the head without a scale','Open “Repeat with a 50 g mass”. Two models fit the original vibration. Decide how much of the second run you need to tell them apart.'],
      ['/watch/08-04?mode=read&chapter=5','Which joint would you accept?','Read the clamp requirement, test the tightening torque and compare the requested margin with the workshop’s usual minimum.'],
      ['/watch/11-03?mode=read&chapter=5','Turn the radiation test around','Put the case inside a hotter enclosure and check the sign on the heat meter before changing the finish.']
    ]
  },
  {
    title:'What can you tell from two readings?',
    changes:[
      ['/today','Take five minutes','Make a prediction, run two cases and compare the readings. Save each run and reopen either one at the same instant.'],
      ['/practice/fault?case=s06-03','Two camera positions, one drop','Work out which side of the rail carried the camera. Then disconnect one instrument. What can you still tell?'],
      ['/practice/fault?case=s07-02','Weigh the print head','Check which changes agree with the two readings. If two explanations still fit, decide what else to measure.'],
      ['/reference/06-03','Find both camera positions','The same sag can occur on each side of center. Ask the calculator for a second measurement that tells the two settings apart.'],
      ['/mistakes','Try the missed decision again','A fresh problem can test the same physical choice. The notebook keeps the first answer beside later attempts.'],
    ]
  },
  {
    title:'Can one adjustment fix it?',
    changes:[
      ['/challenge/10-04#one-change','Look between the valve marks','The pump speed is fixed. Predict how many marked bypass settings will supply both coolers, then try a value between marks.'],
      ['/challenge/03-04#one-change','Run out of braking room','The peak force falls as a triangular pulse gets longer. Does the sled run out of track before the instrument is safe?'],
      ['/challenge/07-04#one-change','Time the print head','Find the first and last delays that work. Keep the same design for a comparison, then try a heavier head.'],
      ['/lab/11-04','Leave the camera running','Compare the temperature at 180 seconds with the temperature the case approaches if the heat stays on.'],
      ['/projects/ghost','Read the whole print','After a return move, compare the largest error across the face with the ringing left at the end.'],
      ['/mistakes','Check a missed step','A new question can test the same decision in a different setting. Your first answer stays on file.'],
    ]
  },
  {
    title:'When the conditions change',
    changes:[
      ['/lesson/01-01/text#case','Set the speed of a sewing line','A fabric feed and a needle run on different clocks. Keep the stitches close enough, then check what changes with a second needle.'],
      ['/lesson/11-03?step=worked#case','Check a hot window','The cool lining surrounds most of a test piece. How much of the hot window must a shield cover to reverse the net heat flow?'],
      ['/lesson/12-01/text#case','Inspect a running fit','The fit works cold and at steady temperature. Check what happens if one part warms up more quickly.'],
      ['/lab/10-04','Follow the operating point','In “Read the data”, follow the crossing. Open the bypass and check which way flow changes in each cooler.'],
      ['/mistakes','Revisit a missed decision','The coach now distinguishes different setups within a topic. Finish a mixed set to see which questions still need a check.'],
      ['/progress','Compare two answers','After a successful recheck, see the question you missed alongside the one you solved. Open a skill to find the answers behind your progress.'],
    ]
  },
  {
    title:'When one reading is misleading',
    changes:[
      ['/harder/06-03?part=gauge','Find the lowest point','One gauge follows the lens. Another scans the whole rail. Can one instrument give the all clear while the other trips?'],
      ['/harder/06-03?part=stop','Add a third support','How much of the camera’s weight does the new stop carry? Move the carriage to the quarter mark and watch what happens at the far end.'],
      ['/harder/06-03','Check the height restriction','The new bracket leaves only 24 mm above the base. Calculate the smallest possible sag before sending the job to the shop.'],
      ['/harder/06-03?part=flanges','Order a cut','Check the available sizes. Add side liners or a heavier camera cable and decide whether the order still works.'],
      ['/lab/06-01','Read both sides of a cut','Select the second and third shear samples at the same position. Why does the force jump while the bending moment stays continuous?'],
      ['/projects/ghost','Inspect the face of a print','Compare two crests to estimate damping. Then look for a flaw that the final vibration reading could miss.'],
      ['/mistakes','Revisit a missed step','The notebook looks for a new problem that asks for the same decision. If a related question tests a different step, you’ll see what changed.'],
      ['/progress','Reopen a project','See which saved submissions can be replayed and which need the original model.']
    ]
  },
  {
    title:'Bring your own measurements',
    changes:[
      ['/tools','Open the engineering tools','Look up a calculation outside a lesson. Each setup keeps its own inputs. Save a result to compare it with a change.'],
      ['/tools/beam','Send a beam into the camera lab','Choose Camera rail, then swap width and depth. Copy both settings to the lab. Pause the carriage and bring a reading back.'],
      ['/tools/converter?unit=mm%5E4&to=in%5E4','Convert a section property','Try a fourth power of length. See why multiplying by the length conversion alone gives a different answer.'],
      ['/tools/process?case=adiabatic','Compress a gas','Follow the work into a thermally insulated cylinder and check the change in temperature.'],
      ['/tools/pipe?case=custom','Stop the flow','Set the speed to zero. Which readings vanish and which lose their meaning?'],
      ['/tools/heat?case=cooling','Test the uniform temperature assumption','Choose the insulating block. Check whether one temperature can represent the whole solid.']
    ]
  },
  {
    title:'Check the reasoning behind a result',
    changes:[
      ['/math/01-02','Work out the sign','Find a missing length from a diagonal. The arithmetic gives a magnitude. A coordinate direction supplies the sign.'],
      ['/math/06-03','Change units on a section property','Convert a fourth power of length and test your answer in a different unit.'],
      ['/lab/06-03','Try a change at the rail','Open “What would change?” under the instrument. Predict a reading, compare two runs, then move to the support and reconsider.'],
      ['/lab/10-03','Find a gap in the pipe data','Compare conditions and decide when the model can report a useful value.'],
      ['/mistakes','Choose a second attempt','Filter your previous mistakes and try fresh questions that test the same decision. The notebook identifies cases where only related practice is available.'],
      ['/math','Find the math you need','Search 48 short exercises. Your estimates and working answers stay available when you return.'],
    ]
  },
  {
    title:'Work backward from a measurement',
    changes:[
      ['/reference/06-03#find-setting','Locate the camera','Find two positions that give the same sag. Try a position in the calculator, then take those settings into the lab.'],
      ['/reference/11-01#calculator','Check a temperature rise','Switch the source reading to degrees Fahrenheit. Compare it with the temperature change across the joint.'],
      ['/lesson/02-03?step=practice','Finish a camera move','The final step now carries all its own measurements. Enter 85 cm and check which part of the motion that describes.'],
      ['/challenge/08-04#working-design','Defend a bolted joint','Check the weakest clamp and the highest stress. Test your recommendation under a changed load and compare both submissions.'],
      ['/learn','Continue after placement','Choose Refresh and take the starting check. Today can now build a session around the same recommendation.'],
      ['/practice','Choose a short set','Set a time budget and difficulty. See which questions belong together and how much time a first attempt should take.'],
      ['/test/06','Compare two attempts','On a retake, see which decisions changed on fresh questions under the same conditions.'],
      ['/exam','Try a cumulative exam','Both halves now cover all twelve chapters with an even mix of calculation, interpretation, concepts and model selection.'],
    ]
  },
  {
    title:'What changed on the machine?',
    changes:[
      ['/practice/fault?case=s06-03','Diagnose the second take','The camera drops by the same amount at two positions. Use the force at the left support to tell them apart.'],
      ['/practice/fault?case=s01-01','Challenge the conveyor log','Try three settings. If two explanations fit, ask for another measurement before naming the cause.'],
      ['/quiz/04-01','Check a step with the coach','After a missed question, try a short comparison. The coach can show a reading from the experiment without changing your grade.'],
      ['/progress','See how a skill holds up','Separate assisted work and retries from new applications you solved without help at least a week later.'],
      ['/projects/ghost','Inspect a failed print','Replay the critical interval, pin a note and compare your revised design with the first one you submitted.'],
      ['/test/06','Try another beam problem','Retakes change the scenario and solution. A timed test still ends if you visit a different page.'],
      ['/placement','Choose a starting point','See which skills the check actually covered. The report keeps skipped questions separate from skills you never saw.'],
    ]
  },
  {
    title:'Pick up where you left off',
    changes:[
      ['/today','Plan a study session','Choose 5, 15 or 30 minutes. Compare two simulated trials, explain the result and find your note in the notebook.'],
      ['/account','Move between devices','Keep your guest work separate or copy it into an account. Use Sync now on each device before continuing an open test.'],
      ['/lesson/06-03/text','Check the rail numbers','Compare runs from the same model as the lab. Load a row, change the setup and keep your reading for later.'],
      ['/lab/08-03','Test a joint','Adjust the separating force. Follow a question into a prerequisite check and come back to your original settings.'],
      ['/projects/cooling','Check the cooling margin','Compare the specified studio conditions with warmer air before defending a fan setting.'],
      ['/index','Search across the course','Look up a technical term, a lesson number or an abbreviation such as FBD. Open the equation or its experiment.'],
    ]
  },
  {
    title:'The first workshop edition',
    changes:[
      ['/lesson/06-03','Night shoot','Try turning the rail or swapping its ends. Run the same shot again and compare the sag.'],
      ['/test/06','Beams and stability','Work through a chapter test. Flags and scratch notes stay with the questions when you leave.'],
      ['/projects','Three design projects','Choose a rail for a rover, trace a ghost print or diagnose a hot camera. Then try a revised brief.'],
    ]
  }
]
async function inventory():Promise<Inventory>{
  if(import.meta.env.DEV){
    const lessons=await Promise.all(skills.map(s=>getLesson(s.id)))
    const [{cases},{guideFor}]=await Promise.all([import('../course/faults'),import('../course/coach')])
    const coaches=await Promise.all(skills.map(s=>guideFor(s.id)))
    const manifest=await fetch('/films/manifest.json').then(r=>r.json())
    const readers=import.meta.glob('/public/films/*.read.json')
    const [{targets},{stepChecks},{contrastFor}]=await Promise.all([import('../course/targets'),import('../course/stepFeedback'),import('../bank/blueprint')])
    const [{mathTitles},{cases:changes}]=await Promise.all([import('../refresh/catalog'),import('../inspection/inspect')])
    const [{allTools},{quantities}]=await Promise.all([import('../tools/catalog'),import('../tools/conversion/catalog')])
    const {studies}=await import('../design/adjustment/cases')
    const {studies:short}=await import('../course/shortSession')
    const {courseInventory}=await import('../degree/inventory')
    const calculators=await allTools()
    const setups=calculators.flatMap(t=>t.cases)
    return {version:'local',built:'',counts:{...courseInventory(),tools:calculators.length+1,calculations:setups.length,examples:setups.reduce((n,s)=>n+s.examples.length,0),conversions:quantities.length,chapters:chapters.length,lessons:lessons.filter(l=>l.guide).length,models:lessons.length,
      shortStudies:Object.keys(short).length,shortPrompts:Object.values(short).reduce((n,s)=>n+1+Number(!!s.follow),0),
      channelChecks:Object.keys(cases).length*3*2,
      workedCases:lessons.filter(l=>l.comparison).length,refreshers:Object.keys(mathTitles).length,inspections:Object.keys(changes).length,
      contrasts:Object.values(changes).reduce((n,change)=>n+change.conditions.length,0),
      targets:Object.keys(targets).length,adjustments:Object.values(studies).flat().length,briefs:lessons.filter(l=>l.rig.challenge).length*2,
      stepChecks:skills.reduce((n,s)=>n+stepChecks(s.id).length,0),comparisons:skills.reduce((n,s)=>n+contrastFor(s.id).length,0)/2,
      faults:Object.keys(cases).length,coached:coaches.filter(Boolean).length,probes:coaches.reduce((sum,c)=>sum+(c?.probes.length??0),0),
      illustrated:lessons.filter(l=>typeof l.rig.draw==='function').length,challenges:lessons.filter(l=>l.rig.challenge).length,
      families:slots.length*lessons.length,readings:Object.keys(readers).length,chapterForms:chapters.length*2,examForms:2,
      projects:Object.keys(import.meta.glob('../projects/index.tsx')).length?3:0,films:manifest.films.length}}
  }
  const res=await fetch('/inventory.json',{cache:'no-store',signal:AbortSignal.timeout(15000)})
  if(!res.ok)throw Error()
  const result:Inventory=await res.json()
  if(!result?.version||!Number.isFinite(Date.parse(result.built))||!result.counts||
    labels.some(([k])=>!Number.isInteger(result.counts[k])||result.counts[k]<0))throw Error()
  return result
}
function Update({item,label}:{item:typeof checkpoints[number],label:string}){
  return <section className="stack head-rule">
    <Tag>{label}</Tag>
    <h2>{item.title}</h2>
    <div>{item.changes.map(([path,name,body])=><Link className="ruled-row" href={path} key={path}>
      <span className="stack-tight"><strong>{name}</strong><small>{body}</small></span>
      <ArrowUpRight size={18}/>
    </Link>)}</div>
  </section>
}

export function Status(){
  const [v,show]=useState<Inventory>()
  const [error,report]=useState(false)
  const [token,refresh]=useState(0)
  const retry=()=>refresh(n=>n+1)
  const fresh=Boolean(v&&v.version!==__BUILD__)
  useEffect(()=>{
    let active=true
    inventory().then(result=>{
      if(active){show(result);report(false)}
    }).catch(()=>{if(active)report(true)})
    return ()=>{active=false}
  },[token])
  useEffect(()=>{
    if(import.meta.env.DEV||fresh)return
    // Only this public log checks for a new release. Never reload an open
    // lesson, a review, or a timed assessment on someone’s behalf.
    const check=()=>{if(!document.hidden)retry()}
    const timer=window.setInterval(check,5*60*1000)
    document.addEventListener('visibilitychange',check)
    window.addEventListener('online',check)
    return ()=>{
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange',check)
      window.removeEventListener('online',check)
    }
  },[fresh])
  return <div className="page narrow flow">
    <Tag>Working edition / {__BUILD__}</Tag><h1>Build log</h1>
    <p className="lead">A force pointing the wrong way can change the whole calculation. Draw your answer as you go, check the directions and decide what to keep.</p>
    <div className="between">
      <p className="caption" role="status">{v?.built?(fresh?'New build available':'Built')+' · '+new Date(v.built).toLocaleString()+' local time · '+v.version:!v&&!error?'Checking the latest edition…':''}</p>
      {fresh?<button className="primary" onClick={()=>location.reload()}>Open newer edition</button>:<button className="link" onClick={retry}>Check for updates</button>}
    </div>
    {error?<p role="status">Couldn’t reach the build log. {v?'The figures below are from the last successful check.':'Check your connection and try again.'}</p>:
      fresh?<p>The counts below are for the new build. Open it to read the latest changes.</p>:
      !import.meta.env.DEV&&<small>Keep this page open to see new builds. It checks every five minutes while visible.</small>}
    <div className="actions"><Action href="/courses">Browse courses</Action><Link href="/today">See my desk</Link><Link href="/lesson/06-03">Try Night shoot</Link><Link href="#inventory">Course inventory</Link></div>
    {checkpoints.slice(0,2).map((item,i)=><Update key={item.title} item={item} label={i?'Previous update':'Latest changes'}/>)}
    <details className="fold">
      <summary>Earlier updates ({checkpoints.length-2})</summary>
      <div className="flow">
        {checkpoints.slice(2).map(item=><Update key={item.title} item={item} label="Earlier"/>)}
      </div>
    </details>
    <section className="stack head-rule" id="inventory">
      <h2>Course inventory</h2>
      {error&&!v?<button className="link" onClick={retry}>Retry inventory</button>:!v?<p>Checking this edition…</p>:<>
      {!!v.counts.weeklyUnits&&<p><Link href="/courses">Undergraduate coursework</Link> has {v.counts.weeklyUnits} weekly units in {v.counts.openSubjects} of {v.counts.plannedSubjects} subjects, with {v.counts.courseExamples} worked examples and {v.counts.courseProblems} practice problems. Each week includes one take-home assignment. The workshop is counted separately below.</p>}
      {!!v.counts.paperChecks&&<p>In {v.counts.paperChecks} lessons, you can <Link href="/courses/physics1/09#on-paper">try a calculation on paper</Link> before opening the worked steps. Each includes a way to check the result. These exercises are ungraded.</p>}
      {!!v.counts.passages&&<p>Weekly reading lists point to {v.counts.passages} passages in {v.counts.assignedBooks} textbooks. Try {v.counts.readingChecks} <Link href="/courses/calc2/01#textbook">reading questions</Link> and {v.counts.designWeeks} <Link href="/courses/capstone1#books">machine design cases</Link> based on Shigley’s. There are {v.counts.diagrams} diagrams in {v.counts.illustratedWeeks} weeks.</p>}
      {!!v.counts.formulaProblems&&<p><Link href="/courses/physics1/01#derive">Formula problems</Link> give you {v.counts.formulaProblems} derivations in {v.counts.formulaSubjects} subjects. Write a symbolic expression, check its units and compare your reasoning with a worked solution.</p>}
      {!!v.counts.studySheets&&<p><Link href="/courses/calc2/review">Study sheets</Link> offer {v.counts.studyPrompts} questions across {v.counts.studySheets} courses. Print the questions and worked notes separately.</p>}
      {!!v.counts.fieldNotes&&<p>Each course includes an ungraded field exercise. The {v.counts.fieldNotes} activities cover {v.counts.observedNotes} observations,
        {' '}{v.counts.paperNotes} <Link href="/courses/calc2/field-notes">paper models</Link> and {v.counts.simulationNotes} <Link href="/courses/physics1/field-notes">simulations</Link>.
        Each keeps the student’s readings separate from a synthetic example.</p>}
      {!!v.counts.termReviews&&<p>Each of the {v.counts.termReviews} terms ends with a <Link href="/courses/term-1/design">design review</Link>. The {v.counts.termDesignQuestions} questions include calculations and decisions. Keep your original recommendation and compare it with a second one after conditions change.</p>}
      {!!v.counts.courseConnections&&<p><Link href="/courses/thermo/from-calc2">Across courses</Link> connects {v.counts.courseConnections} pairs of subjects. Each case starts with an earlier method, then changes the problem. Check both answers to compare what carries over.</p>}
      {!!v.counts.guidedExamples&&<p><Link href="/courses/calc2/01#guide-4">Guided examples</Link> give you {v.counts.exampleDecisions} places to try a step before reading its solution. There are {v.counts.guidedExamples} examples in {v.counts.guidedSubjects} subjects.</p>}
      {!!v.counts.assignmentGuides&&<p>There are {v.counts.assignmentGuides} take-home assignments with a sample argument to critique. The review notes cover {v.counts.evidencePoints} specific checks across {v.counts.subjectsWithGuides} subjects.</p>}
      {!!v.counts.reviewQuestions&&<p><Link href="/courses/recall">Practice from memory</Link> has {v.counts.reviewQuestions} fresh questions for {v.counts.reviewWeeks} weeks in {v.counts.reviewSubjects} subjects. Your schedule uses the date of your own work.</p>}
      {!!v.counts.subjectsWithChecks&&<p><Link href="/courses/calc2/readiness">Prerequisite checks</Link> sample {v.counts.entrySkills} starting skills across {v.counts.subjectsWithChecks} subjects. Each skill has a worked refresher between two questions, with {v.counts.entryQuestions} questions in total.</p>}
      {!!v.counts.courseInvestigations&&<p><Link href="/courses#investigations">Data investigations</Link> include {v.counts.courseInvestigations} studies across {v.counts.investigationSubjects} subjects. They contain {v.counts.investigationRows} rows of synthetic observations, {v.counts.investigationTasks} analysis problems and one written report per study.</p>}
      {!!v.counts.stagedInvestigations&&<p>In {v.counts.stagedInvestigations} investigations you can make a forecast before the next trial. The {v.counts.comparisonTrials} comparisons include {v.counts.reservedReadings} withheld readings. You can also reveal the data without answering.</p>}
      {!!v.counts.extendedCases&&<p><Link href="/courses#extended">Extended problems</Link> cover {v.counts.caseSubjects} subjects. Each of the {v.counts.extendedCases} problems changes the conditions in its second part. There are {v.counts.caseTasks} questions altogether.</p>}
      {!!v.counts.examDrawings&&<p>{v.counts.illustratedPapers} midterms and finals include {v.counts.examDrawings} diagrams. Each figure stays with its question when you reopen a submitted paper.</p>}
      {!!v.counts.courseMidterms&&<p>{v.counts.fullSequences} subjects have all 14 weeks open. <Link href="/courses#exams">Course assessments</Link> include {v.counts.courseMidterms} midterm forms and {v.counts.courseFinals} final forms with {v.counts.courseExamQuestions} questions in total.</p>}
      <div>{labels.map(([k,text,n])=><div key={k} className="ruled-row"><span>{text}</span><b className="mono">{v.counts[k]} / {n}</b></div>)}</div>
      {!!v.counts.railCases&&<p>Night shoot has {v.counts.railCases} optional experiments. These all belong to lesson 06.03. The shop check covers {v.counts.railCutChecks} combinations of cut size and shot conditions.</p>}
      {!!v.counts.examples&&<p>Choose from {v.counts.examples} worked setups in the general calculators. Each lets you replace the inputs and keep a result for comparison.</p>}
      {!!v.counts.contrasts&&<p>In each lab, change one input and compare two readings. The {v.counts.contrasts} follow-up cases show what can happen under different conditions.</p>}
      {!!v.counts.matches&&<p>The calculator examples have {v.counts.matches} verified settings across {v.counts.targets} machines. {v.counts.multiple} examples admit more than one setting.</p>}
      {!!v.counts.comparisons&&<p>Practice can pair related decisions in {v.counts.comparisons} ways. The last steps in the lessons recognize {v.counts.stepChecks} intermediate results or common errors.</p>}
      {!!v.counts.probes&&<p>After an error, the coach can choose from {v.counts.probes} short follow-up questions. Each includes a result from the relevant simulation.</p>}
      {!!v.counts.setups&&<p>The question bank covers {v.counts.setups} distinct setups. Changing a number alone still counts as the same setup.</p>}
      {!!v.counts.ambiguous&&<p>In {v.counts.ambiguous} fault investigations, two different changes can produce the same first pair of readings. Choose another measurement to separate them.</p>}
      <p>All {v.counts.illustrated} workshop experiments have technical drawings. Choose Machine, Diagram or Readings only to study the same setup. The short camera demonstration runs in the browser. The <Link href="/watch/06-03">narrated rail lesson</Link> has ten chapters and four places to stop and try a setup.</p>
      <p className="caption">{v.counts.instances?'The build checker ran '+v.counts.instances.toLocaleString()+' sample questions, validated the prerequisite graph and exercised each model. ':''}The counts show what’s included. No design certification or independent expert review is implied.</p>
      </>}
    </section>
    <Link href="/settings">Where progress is stored</Link>
  </div>
}
