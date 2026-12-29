/** Two channels from an ideal replay and three possible log changes.
 * Every hypothesis replaces exactly one control in the documented setup.
 * Keep settings explicit. The rig supplies the readings and display units. */
type Change=[control:string,value:number]
export type CaseSpec=[
  title:string,brief:string,channels:[string,string],
  changes:[Change,Change,Change],interpretation:string
]
export const cases:Record<string,CaseSpec>={
  '01-01':[
    'A thousand meters of belt',
    'On the reference run, the drive log and the display disagree about the length of a short conveyor run. A counter reports millimeters. One entry changed between runs.',
    ['x','display'],[['speed',.8],['seconds',4],['sensor',1]],
    'A meter label on a millimeter count multiplies the reported length by 1,000. Changing either speed or time changes the actual travel. You need the timer or a speed measurement to separate two runs with the same travel.'
  ],
  '01-02':[
    'The diagonal pass',
    'A parcel crosses a moving transfer deck. The overhead camera saves only the signed horizontal speed and the vertical travel.',
    ['vx','y'],[['angle',-30],['seconds',3],['speed',.8]],
    'A reflection across the horizontal axis preserves the horizontal component but reverses vertical travel. Running longer changes the travel without changing either component of velocity.'
  ],
  '01-03':[
    'Two meters from the gate',
    'The belt runs forward, then reverses. A counter adds every turn. A locator reports the final position relative to the gate.',
    ['x','distance'],[['reverse',2],['back',1],['out',1.2]],
    'On the return leg, signed travel and path length move in opposite directions. Half the sum of final position and path length gives the outbound distance for this single reversal.'
  ],
  '01-04':[
    'A late drop',
    'A parcel falls onto a reversing belt. The release switch stamps the event and a second switch records contact. The controller also logs what its position sensor says at contact.',
    ['arrival','reading'],[['height',.7848],['release',2.8],['sensor',1]],
    'A sensor can change the displayed location without changing the time of impact. Fall time follows the square root of height. Arrival also includes the wait before release.'
  ],
  '02-01':[
    'The shifted trace',
    'The camera cart leaves the same dock. You have the average velocity over the selected window and its final coordinate in the controller frame.',
    ['average','last'],[['origin',1],['window',2],['duration',6]],
    'Moving the coordinate origin shifts the reported endpoints together. Stretching this whole program keeps the velocity heights and changes their area. A timer distinguishes a shifted origin from a longer move when both records agree.'
  ],
  '02-02':[
    'The shutter audit',
    'A shutter fires during a programmed move. Compare the velocity at release with the speed inferred from the displacement just before it.',
    ['local','before'],[['interval',100],['v1',.6],['shutter',50]],
    'The local value belongs to one instant. A one-sided average includes earlier velocities. A shorter interval moves that average toward the local value on a rising ramp.'
  ],
  '02-03':[
    'The return stroke',
    'A camera operator asks why the counter reads farther than the final position. Inspect the signed distance integral and the accumulated path length.',
    ['displacement','distance'],[['v3',0],['v1',1.2],['duration',6]],
    'Returning cancels some signed area but adds to distance. Raising an early speed and removing the return can produce the same final position. Subtract displacement from distance to expose twice the negative area magnitude.'
  ],
  '02-04':[
    'The move that stopped short',
    'A controller stores the programmed endpoint and a separate theoretical reach for the allowed duration, speed and acceleration.',
    ['stop','capacity'],[['v2',.4],['limit',1],['duration',5]],
    'Changing a limit changes what is feasible, even when the recorded velocity command stays the same. A longer command changes both its area and the interval available to accelerate and brake.'
  ],
  '03-01':[
    'The scale under the sled',
    'The loaded sled stays on a level track. The tow cable pulls at an angle. A load cell records the track reaction while the logger sums horizontal forces.',
    ['normal','sumX'],[['drag',14],['angle',-30],['mass',16]],
    'A downward cable component increases the track reaction. It leaves the horizontal component unchanged at the same absolute angle. Extra drag acts along the track.'
  ],
  '03-02':[
    'A longer skid',
    'A sled enters a constant-force brake. The test stand reports the magnitude of deceleration while braking and the distance required to stop.',
    ['decel','stroke'],[['mass',18],['brake',48],['speed',3]],
    'The brake force divided by mass sets the deceleration. At a fixed deceleration, the required stroke scales with the square of entry speed. A stopped sled has zero current acceleration here.'
  ],
  '03-03':[
    'Where the heat went',
    'A brake absorbs all the sled’s kinetic energy. Its final log lists total energy absorbed and the largest instantaneous power.',
    ['absorbed','peak'],[['stroke',1.2],['mass',18],['speed',2.5]],
    'More stroke spreads the same work over a greater distance. With constant braking force, peak power occurs at entry. Changing speed affects both the energy and the rate at which it must be removed.'
  ],
  '03-04':[
    'The clipped impact trace',
    'The recorder kept the signed impulse and peak force magnitude but lost the shape of the stopping pulse. The sled comes to rest.',
    ['impulse','peak'],[['profile',0],['duration',.75],['mass',18]],
    'The area under the force trace fixes the change in momentum. A triangle reaches twice the peak of a rectangle with equal area and duration. Extra time lowers the peak at fixed impulse and shape.'
  ],
  '04-01':[
    'The handle that felt longer',
    'The stage rigger logs the total turning moment and the perpendicular distance from the pivot to the pull line. There may also be a separate applied couple.',
    ['arm','M'],[['length',.4],['force',120],['couple',-5]],
    'The lever arm belongs to the line of action. A couple adds a moment directly. It does not move the line of action of the original pull.'
  ],
  '04-02':[
    'Two load cells under a beam',
    'One point load rests between a pin and a roller. The two vertical load cells record the entire support force. Beam weight is excluded.',
    ['left','right'],[['position',2],['load',800],['span',6]],
    'The two readings sum to the load. Their split depends on the load position divided by the span. You need a known span to recover an absolute position from that ratio.'
  ],
  '04-03':[
    'The truss on tour',
    'A symmetric, pin-jointed triangular truss supports one weight at its peak. The crew saved one support reaction and the force in the bottom chord.',
    ['support','chord'],[['height',1.5],['span',3],['load',800]],
    'Symmetry splits the weight equally. At fixed load, the tie force scales with the span divided by the height. Other combinations with the same slope would be indistinguishable without the three proposed edits.'
  ],
  '04-04':[
    'Before the first movement',
    'A lighting stand is slowly pushed sideways. The report lists two calculated onset loads, one for sliding and one for lift of the left foot.',
    ['slide','tip'],[['mu',.6],['height',2.5],['load',800]],
    'The friction limit uses total normal force. The lifting threshold comes from a moment balance about the other foot. The smaller threshold determines the first event for a steadily increasing push.'
  ],
  '05-01':[
    'The specimen card',
    'Two technicians reduced the same kind of tensile test to engineering stress and engineering strain. One field on the second specimen card differs from the reference.',
    ['stress','microstrain'],[['gauge',150],['area',100],['force',9]],
    'Stress uses original area. Strain uses original gauge length and measured extension. These are reductions of recorded data. They do not require the two specimens to have the same elastic modulus.'
  ],
  '05-02':[
    'The mark that stayed',
    'A test coupon has been unloaded. The record gives the peak stress from the test and the change in length left after the grips return to zero force.',
    ['peak','set'],[['peak',.35],['yield',300],['length',150]],
    'After yield in this ideal model, more peak strain leaves more permanent strain at the same peak stress. Permanent extension also scales with the original gauge length, even when the strain history stays fixed.'
  ],
  '05-03':[
    'The late hanger',
    'Two parallel hangers share a load after the second one takes up its slack. The log gives the load at first contact and the force in hanger B at the end.',
    ['threshold','B'],[['slack',.1],['areaB',80],['load',8]],
    'Only hanger A stretches before B engages. Its stiffness and the slack set the threshold. Once B is taut, each additional increment splits according to the two stiffnesses.'
  ],
  '05-04':[
    'A shaft in the wrong bin',
    'A repeat torsion calculation has different results. The saved fields are the mass of the working length and its angle of twist.',
    ['mass','twist'],[['length',1],['bore',50],['torque',125]],
    'An increase in torque or length can produce the same extra twist. Only length also increases the mass. A bore removes mass and reduces the polar second moment.'
  ],
  '06-01':[
    'The section mark',
    'A point load sits between two supports. A reviewer copied the left support reaction and the signed internal shear at a marked cut.',
    ['left','V'],[['cut',.25],['position',.25],['load',150]],
    'Moving a cut across a point load changes the internal shear by the load magnitude and leaves support reactions alone. Moving the load changes the reaction split.'
  ],
  '06-02':[
    'The extrusion die',
    'A replacement T-section came with a certificate giving the centroid above the foot and the area of the top flange.',
    ['Af','y'],[['flange',64],['thickness',8],['web',6]],
    'An equal increase in flange area can come from width or thickness. Thickness also moves the flange’s own centroid upward. The overall centroid weights each part by area.'
  ],
  '06-03':[
    'The second take',
    'A 100 N camera rides on a steel rail. The operator logged the sag beneath the camera and the vertical force at the pin on the left.',
    ['sag','left'],[['position',.25],['position',.75],['edge',1]],
    'Quarter-span and three-quarter-span give equal drop by symmetry. The nearer support carries more of the load. Turning the same rectangle on edge at midspan preserves both reactions and cuts the sag by a factor of sixteen.'
  ],
  '06-04':[
    'The mast ticket',
    'A slender mast was checked for elastic instability. The surviving numbers are its effective length and ideal Euler critical load.',
    ['effective','critical'],[['ends',1],['length',3],['height',20]],
    'The end conditions set the effective length multiplier. Doubling effective length divides critical load by four. Changing section depth at fixed area changes the bending stiffness instead.'
  ],
  '07-01':[
    'The belt encoder',
    'A pulley accelerates without slip. Its controller records angular speed at the end of the ramp and total belt travel during the ramp.',
    ['omega','travel'],[['radius',15],['rate',0],['duration',.5]],
    'The radius converts angular displacement to belt travel. The angular speed history belongs to the shaft, so changing the radius alone cannot change the commanded angular speed.'
  ],
  '07-02':[
    'The acceleration shortfall',
    'A printer motor drives a carriage through a pulley. Compare the total inertia referred to the motor shaft and the linear acceleration of the carriage.',
    ['total','a'],[['mass',.3],['rotor',30],['drag',.03]],
    'A change in reflected mass can imitate a change in rotor inertia. If the total inertia and net torque both agree, acceleration cannot tell those two causes apart. Use an independent measurement of the load.'
  ],
  '07-03':[
    'A new note from the print head',
    'A carriage is released from rest. The fit report gives the undamped natural frequency and the exponential decay rate of the oscillation envelope.',
    ['frequency','decay'],[['mass',.4],['stiffness',100],['damping',.08]],
    'Natural frequency depends on the stiffness to mass ratio. Multiplying the angular natural frequency by the damping ratio gives the exponential decay rate. A damping adjustment can change that rate while leaving the undamped frequency fixed.'
  ],
  '07-04':[
    'A faint second edge',
    'The toolhead was tested with both a sinusoidal force and a positioning command. The report pairs steady oscillation amplitude with residual motion after the move.',
    ['steady','residual'],[['profile',1],['frequency',130],['damping',.08]],
    'Splitting the positioning command changes how its two transients combine. The same delay also filters a sinusoidal input. Changing only the test frequency changes the steady response while leaving the positioning command alone.'
  ],
  '08-01':[
    'The reversed output',
    'The gearbox log preserves signed output speed and delivered torque magnitude. The efficiency setting applies separately at each mesh.',
    ['speed','torque'],[['idler',1],['driver',24],['efficiency',.9]],
    'An extra external mesh reverses direction once more and introduces another loss. The idler tooth count cancels from the magnitude of the speed ratio.'
  ],
  '08-02':[
    'The grip length mix-up',
    'A bolt installation sheet contains a nominal preload and a nominal elastic extension. A second record came from a different line on the setup card.',
    ['nominal','extension'],[['length',60],['factor',.25],['torque',30]],
    'Torque and nut factor enter the preload estimate as a ratio. At fixed preload, a longer effective stretch length gives a greater extension. Check the length before inferring preload from stretch.'
  ],
  '08-03':[
    'The load left in the joint',
    'An instrumented flange remains in contact during the pull. The logger records tension in the bolt and compression remaining across the clamped faces.',
    ['bolt','clamp'],[['preload',14],['fraction',.5],['load',12]],
    'Bolt tension minus remaining clamp gives the external pull. At a fixed pull, either preload or the stiffness fraction can change the two readings in step. An unloaded preload check can separate those causes.'
  ],
  '08-04':[
    'The acceptance envelope',
    'A joint is checked across a range of nut factors and a full load cycle. The archived summary gives the minimum clamp and the greatest tensile stress.',
    ['clamp','peak'],[['torque',24],['scatter',10],['fraction',.4]],
    'The lowest preload puts clamping at risk. The highest preload can govern peak tensile stress. A narrower spread moves these two extremes toward one another. Check the fatigue index separately before accepting the design.'
  ],
  '09-01':[
    'The charge sheet',
    'A piston reaches the end of a slow stroke. The operator kept the gauge pressure and the final amount of gas. Check the boundary before interpreting the pressure.',
    ['gauge','n'],[['valve',1],['temperature',400],['surroundings',90]],
    'A sealed charge fixes the amount of gas. A regulator can exchange gas with the cylinder. Gauge pressure also depends on the surrounding pressure, so record the reference used by the instrument.'
  ],
  '09-02':[
    'Three ways to expand',
    'The same ideal gas starts three possible piston moves from the same state. Work is positive when the gas drives the piston outward.',
    ['work','temperature'],[['process',1],['process',2],['ratio',1.5]],
    'At fixed temperature an ideal gas expands with falling pressure. Holding pressure fixed instead requires warming. A reversible adiabatic expansion cools the gas as it delivers work.'
  ],
  '09-03':[
    'The missing page of the log',
    'The test record keeps the change in stored energy and the work delivered by the gas. Recover which part of a two-step path might have changed.',
    ['stored','work'],[['order',1],['temperature',500],['ratio',2]],
    'For this ideal gas the temperature change fixes the change in stored energy. Expanding at a higher temperature increases the work for a given volume ratio. The required heat accounts for both terms.'
  ],
  '09-04':[
    'The burner invoice',
    'A closed piston cycle finishes where it started. The operator saved the work per cycle and the external heat supplied on the hot side.',
    ['cycle','heatIn'],[['recovery',80],['hot',650],['ratio',2.5]],
    'Internal heat recovery returns energy that the burner would otherwise supply. In this ideal cycle, it leaves the pressure–volume loop and its net work unchanged.'
  ],
  '10-01':[
    'The covered tank',
    'Two channels report local gauge pressure and the equivalent pressure head in the liquid. The free surface can sit above or below atmospheric pressure.',
    ['gauge','head'],[['cover',10],['density',800],['depth',3]],
    'A cover pressure adds an offset. The liquid contribution is density times gravitational acceleration times depth. Dividing by the specific weight converts pressure to a height of that liquid.'
  ],
  '10-02':[
    'The branch with the faster jet',
    'The same liquid passes through a splitter. Only the mean speeds at the two outlets survive in the log.',
    ['a','b'],[['boreA',12],['share',75],['flow',18]],
    'Changing the split redistributes a fixed flow. Changing total flow at fixed split scales both speeds together. A bore adjustment changes one speed at a prescribed branch flow.'
  ],
  '10-03':[
    'The pump quote',
    'A technician calculated the head required to raise and transport coolant and the part of that head spent in straight pipe. The two values no longer match the quote.',
    ['head','major'],[['lift',1],['length',9],['fittings',6]],
    'A longer pipe increases distributed loss at fixed flow and diameter. A fitting adds local loss. A rise in elevation requires head even in a lossless calculation.'
  ],
  '10-04':[
    'Plenty of flow, too little cooling',
    'The pump feeds two useful branches and a bypass. You have the total flow through the pump and the flow reaching branch A at the operating point.',
    ['flow','A'],[['bypass',60],['speed',80],['lossA',.24]],
    'Opening the bypass gives the pump an easier path. Total flow can increase while less reaches a useful branch. Check the branch demand at the new operating point.'
  ],
  '11-01':[
    'The interface pad',
    'A camera board sends heat through a pad and a contact to a sink. The log keeps the source temperature and the temperature drop due to contact.',
    ['source','joint'],[['contact',1],['thickness',4],['sink',40]],
    'At steady power the interface drop equals power times contact resistance. A warmer sink and a thicker pad can produce the same source temperature. A sink thermometer separates those explanations.'
  ],
  '11-02':[
    'A box of replacement fins',
    'A steady electronics enclosure is checked with a fixed heat load. The saved report pairs source temperature with effective convecting area.',
    ['source','effective'],[['h',30],['efficiency',.6],['ambient',35]],
    'Only the portion of fin area weighted by its efficiency contributes fully to this simple model. A change in air temperature shifts the source temperature without changing the area or conductance.'
  ],
  '11-03':[
    'The warm wall behind the camera',
    'The radiation calculation records total emitted power and net power radiated to a large enclosure.',
    ['emit','net'],[['emissivity',.45],['area',100],['surroundings',50]],
    'The product of emissivity and area scales both powers. Equal products cannot be separated with these readings. Check the area or characterize the surface independently. A warmer enclosure changes the incoming radiation.'
  ],
  '11-04':[
    'A minute after shutdown',
    'A cooling log gives the air-only thermal time constant and the enclosure temperature at the end of a timed observation.',
    ['tau','T'],[['h',30],['duration',120],['power',10]],
    'Changing the airflow changes the time constant. Waiting longer changes where you sample the cooling curve. Continuing to dissipate power shifts the eventual temperature.'
  ],
  '12-01':[
    'The tight end of the fit',
    'The drawing office reports both the nominal gap and the tightest allowed gap for a sliding carriage. A negative gap denotes possible interference.',
    ['nominal','min'],[['width',39.9],['tolerance',.11],['slotTol',.05]],
    'At the reference temperature, both tolerance half-widths subtract from the tightest gap. Only their sum is visible in that bound. Inspect each drawing to assign the added variation.'
  ],
  '12-02':[
    'A gauge near the limit',
    'The inspector kept a bias-corrected gap and its conservative lower bound. A line on the original calibration sheet may have been copied incorrectly.',
    ['corrected','lower'],[['reading',.14],['bias',-.01],['uncertainty',.04]],
    'The corrected result subtracts the stated bias from the indication. Equal corrections can come from a larger reading or a smaller bias. The interval width tells you about uncertainty, not which entry was transcribed.'
  ],
  '12-03':[
    'Four paths beside the pocket',
    'A printer needs room for continuous material paths on both sides of a pocket. The record shows the least available wall and the wall required by the chosen process.',
    ['wall','required'],[['paths',3],['bead',.4],['pocket',36.6]],
    'The pocket consumes available wall. Pitch times the number of paths sets the required width in this model. Check the difference on each side before changing the outside fit.'
  ],
  '12-04':[
    'The model that passed at room temperature',
    'An analyst saved the largest discrepancy against a comparison fixture and the tightest predicted service gap. These answer different questions.',
    ['error','min'],[['model',1],['cad',39.85],['tolerance',.12]],
    'The comparison fixture tests the thermal model. A wider nominal gap can relieve interference without fixing a wrong expansion assumption. Check agreement and the service limits separately.'
  ]
}
