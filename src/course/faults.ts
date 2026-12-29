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
    'A kilometer on a short conveyor?',
    'The reference run moves less than two meters of belt. The drive counts millimeters, but the panel claims the belt traveled farther than a kilometer.',
    ['x','display'],[['speed',.8],['seconds',4],['sensor',1]],
    'A meter label on a millimeter count multiplies the reported length by 1,000. Changing either speed or time changes the actual travel. You need the timer or a speed measurement to separate two runs with the same travel.'
  ],
  '01-02':[
    'The diagonal pass',
    'A parcel crosses a transfer deck. The overhead camera saves its eastward velocity and its northward displacement. A negative north offset means the parcel moved south.',
    ['vx','y'],[['angle',-30],['seconds',3],['speed',.8]],
    'Reflect the belt heading across the east–west line. The eastward velocity stays the same, while the north offset changes sign. Running longer at a fixed heading changes the offset alone.'
  ],
  '01-03':[
    'Two meters from the gate',
    'The tray starts at the gate, runs forward and reverses. On the reference run it ends two meters from the gate. A counter records the whole path. A locator gives the final displacement.',
    ['x','distance'],[['reverse',2],['back',1],['out',1.2]],
    'On the return leg, signed travel and path length move in opposite directions. Half the sum of final position and path length gives the outbound distance for this single reversal.'
  ],
  '01-04':[
    'At the tray plane',
    'A parcel drops toward a reversing tray. A light gate records when the bottom of the parcel first reaches the height of the tray. Read the tray sensor at that instant.',
    ['arrival','reading'],[['height',.7848],['release',2.8],['sensor',1]],
    'The gate time includes the wait for release and the fall time, which grows with the square root of the drop height. After reversal, the path counter keeps adding distance while the tray moves back. Switching sensors leaves the gate time unchanged.'
  ],
  '02-01':[
    'The shifted trace',
    'The cart leaves the same dock on each run. Its starting mark is the coordinate assigned to the dock. The log pairs the average velocity over a chosen time window with the coordinate at the end of that window.',
    ['average','last'],[['origin',1],['window',2],['duration',6]],
    'A new dock coordinate shifts both window endpoints equally. A longer program stretches the same velocity trace in time. Both can add a meter to the last mark without changing the average velocity. Check the starting mark or the clock.'
  ],
  '02-02':[
    'The shutter audit',
    'A camera rides on a moving carriage. Compare its velocity when the shutter fires with the average velocity from the preceding frame to that instant.',
    ['local','before'],[['interval',100],['v1',.6],['shutter',50]],
    'The local value belongs to one instant. A one-sided average includes earlier velocities. A shorter interval moves that average toward the local value on a rising ramp.'
  ],
  '02-03':[
    'The return stroke',
    'On the reference move, a wheel counter records more travel than the change in position. Compare the signed area under the velocity trace with the full path length.',
    ['displacement','distance'],[['v3',0],['v1',1.2],['duration',6]],
    'Returning cancels some signed area but adds to distance. Raising an early speed and removing the return can produce the same final position. Subtract displacement from distance to expose twice the negative area magnitude.'
  ],
  '02-04':[
    'How far can the cart go and still stop?',
    'The controller integrates the requested velocities even when the command exceeds a limit. A second calculation finds the farthest stop any four-interval command can reach within both limits.',
    ['stop','capacity'],[['v2',.4],['limit',1],['duration',5]],
    'A speed limit changes the farthest feasible stop but leaves the requested area alone. A longer move stretches the area and gives the cart more time to accelerate and brake. Falling inside the reach limit alone does not make a particular command feasible.'
  ],
  '03-01':[
    'The scale under the sled',
    'The loaded sled stays on a level track. The tow cable pulls at an angle. A load cell records the track reaction while the logger sums horizontal forces.',
    ['normal','sumX'],[['drag',14],['angle',-30],['mass',16]],
    'A downward cable component increases the track reaction. It leaves the horizontal component unchanged at the same absolute angle. Extra drag acts along the track.'
  ],
  '03-02':[
    'Inside the brake zone',
    'A sled enters a constant-force brake. The test stand reports the magnitude of deceleration while braking and the distance required to stop.',
    ['decel','stroke'],[['mass',18],['brake',48],['speed',3]],
    'The brake force divided by mass sets the deceleration. At a fixed deceleration, the required stroke scales with the square of entry speed. A stopped sled has zero current acceleration here.'
  ],
  '03-03':[
    'Where the heat went',
    'A brake absorbs all the kinetic energy of a sled. The log gives the energy absorbed and the largest rate of absorption, both positive.',
    ['absorbed','peak'],[['stroke',1.2],['mass',18],['speed',2.5]],
    'More stroke spreads the same work over a greater distance. With constant braking force, peak power occurs at entry. Changing speed affects both the energy and the rate at which it must be removed.'
  ],
  '03-04':[
    'The missing pulse shape',
    'The recorder kept the signed impulse and peak force magnitude but lost the shape of the stopping pulse. The sled comes to rest.',
    ['impulse','peak'],[['profile',0],['duration',.75],['mass',18]],
    'The area under the force trace fixes the change in momentum. A triangle reaches twice the peak of a rectangle with equal area and duration. Extra time lowers the peak at fixed impulse and shape.'
  ],
  '04-01':[
    'The wrench at the pivot',
    'The stage rigger logs the total turning moment and the perpendicular distance from the pivot to the pull line. There may also be a separate applied couple.',
    ['arm','M'],[['length',.4],['force',120],['couple',-5]],
    'The lever arm belongs to the line of action. A couple adds a moment directly. It does not move the line of action of the original pull.'
  ],
  '04-02':[
    'Two load cells under a beam',
    'One downward point load rests between a pin and a roller. A load cell at each support records its vertical reaction. Ignore the weight of the beam.',
    ['left','right'],[['position',2],['load',800],['span',6]],
    'Add the reactions to recover the load. Divide the roller reaction by that sum to locate the load as a fraction of the support spacing. Two different spans can put a lamp halfway between the supports. Check either distance on the beam.'
  ],
  '04-03':[
    'The truss on tour',
    'A symmetric, pin-jointed triangular truss supports one weight at its peak. The crew saved one support reaction and the force in the bottom chord.',
    ['support','chord'],[['height',1.5],['span',3],['load',800]],
    'Symmetry splits the weight equally. At fixed load, the tie force scales with the span divided by the height. Other combinations with the same slope would be indistinguishable without the three proposed edits.'
  ],
  '04-04':[
    'Before the first movement',
    'A 100 N sideways push leaves both feet of a lighting stand in place. The designer reports the calculated pushes needed to start sliding or to lift the left foot, each considered separately.',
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
    'The shaft on the test stand',
    'A test stand measures the twist between the ends of a shaft. The operator also records the mass of that length of shaft.',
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
    'A slender rectangular mast was checked for elastic instability in both directions. The report lists its effective length and the lower of its two ideal Euler loads.',
    ['effective','critical'],[['ends',1],['length',3],['height',20]],
    'The end conditions set the effective length multiplier. Doubling effective length divides critical load by four. Changing section depth at fixed area changes the bending stiffness instead.'
  ],
  '07-01':[
    'The belt encoder',
    'A motor turns a pulley without belt slip. The drive holds angular acceleration constant, possibly at zero. The controller logs final angular velocity and total belt travel.',
    ['omega','travel'],[['radius',15],['rate',0],['duration',.5]],
    'The radius converts angular displacement to belt travel. The angular speed history belongs to the shaft, so changing the radius alone cannot change the commanded angular speed.'
  ],
  '07-02':[
    'The acceleration shortfall',
    'A printer motor drives a carriage through a pulley. Compare the total inertia referred to the motor shaft and the linear acceleration of the carriage.',
    ['total','a'],[['mass',.3],['rotor',30],['drag',.03]],
    'At a 10 mm radius, adding 0.10 kg to the carriage adds 10 kg·mm² to the inertia at the shaft. That matches the proposed change in rotor inertia. With equal net torque and equal total inertia the acceleration also ties. Weigh the carriage or check the rotor separately.'
  ],
  '07-03':[
    'A new note from the print head',
    'A carriage is released from rest. The fit report gives the undamped natural frequency and the exponential decay rate of the oscillation envelope.',
    ['frequency','decay'],[['mass',.4],['stiffness',100],['damping',.08]],
    'Natural frequency depends on the stiffness to mass ratio. Multiplying the angular natural frequency by the damping ratio gives the exponential decay rate. A damping adjustment can change that rate while leaving the undamped frequency fixed.'
  ],
  '07-04':[
    'A faint second edge',
    'Two tests use the same command filter. A sinusoidal force gives the steady oscillation amplitude. A separate step gives a bound on free vibration after the last part of the command.',
    ['steady','residual'],[['profile',1],['frequency',130],['damping',.08]],
    'The split command can partly cancel the vibration from the first step with the second. The delay also filters the periodic drive. Changing only the drive frequency leaves the step response alone. Damping affects both tests.'
  ],
  '08-01':[
    'The gearbox on the bench',
    'The gearbox log preserves signed output speed and delivered torque magnitude. The efficiency setting applies separately at each mesh.',
    ['speed','torque'],[['idler',1],['driver',24],['efficiency',.9]],
    'An extra external mesh reverses the output again and adds another loss. The idler tooth count cancels from the speed ratio. Changing the driver alters that ratio. Changing efficiency alone alters torque but leaves speed unchanged.'
  ],
  '08-02':[
    'The bolt installation sheet',
    'The installer recorded a nominal preload and a nominal elastic extension. Compare both against the reference bolt using the central nut factor on each setup card.',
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
    'The report covers a batch of joints with a range of nut factors, each under a full load cycle. Minimum clamp and highest tensile stress may come from different joints.',
    ['clamp','peak'],[['torque',24],['scatter',10],['fraction',.4]],
    'Low preload puts clamp at risk. Once the faces part, remaining clamp stays at zero. High preload can govern peak stress. A tighter nut factor range draws these extremes together. Passing both checks would still leave fatigue to assess.'
  ],
  '09-01':[
    'The charge sheet',
    'A piston reaches the end of a slow stroke. The operator kept the gauge pressure and the final amount of gas. Check the boundary before interpreting the pressure.',
    ['gauge','n'],[['valve',1],['temperature',400],['surroundings',90]],
    'A sealed charge fixes the amount of gas. A regulator can exchange gas with the cylinder. Gauge pressure also depends on the surrounding pressure, so record the reference used by the instrument.'
  ],
  '09-02':[
    'Three ways to expand',
    'Each piston run starts with the same sealed charge at the same temperature, pressure and volume. The gas delivers positive work as it drives the piston outward.',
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
    'Heat recovery returns energy that the burner would otherwise supply during heating at fixed volume. It leaves the pressure–volume loop and net work unchanged. A hotter reservoir or a larger volume ratio increases the work.'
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
    'A pump quote lists the head required to lift and transport the coolant. A separate column gives just the loss in straight pipe. Compare the revised calculation with the quote.',
    ['head','major'],[['lift',1],['length',9],['fittings',6]],
    'A longer pipe increases distributed loss at fixed flow and diameter. A fitting adds local loss. A rise in elevation requires head even in a lossless calculation.'
  ],
  '10-04':[
    'Where does the coolant go?',
    'The pump feeds two useful branches and a bypass. You have the total flow through the pump and the flow reaching branch A at the operating point.',
    ['flow','A'],[['bypass',60],['speed',80],['lossA',.24]],
    'An open bypass adds a parallel path. The pump can deliver more total flow while less reaches cooler A. Reducing pump speed cuts both readings in the same proportion. Extra resistance in A also cuts both, but changes the fraction reaching A.'
  ],
  '11-01':[
    'The interface pad',
    'A camera board sends heat through a pad and a contact to a sink. The log keeps the source temperature and the temperature drop due to contact.',
    ['source','joint'],[['contact',1],['thickness',4],['sink',40]],
    'At steady power the interface drop equals power times contact resistance. A warmer sink and a thicker pad can produce the same source temperature. A sink thermometer separates those explanations.'
  ],
  '11-02':[
    'The finned enclosure',
    'An enclosure sends a steady heat load to the air. The report pairs the temperature at the fin base with the effective area available for convection.',
    ['source','effective'],[['h',30],['efficiency',.6],['ambient',35]],
    'Multiply added fin area by fin efficiency before adding the exposed base. Air temperature shifts the base temperature without changing effective area. A change in the convection coefficient also leaves area fixed, but changes the temperature rise above ambient.'
  ],
  '11-03':[
    'The camera inside the enclosure',
    'A camera body radiates to a much larger enclosure. The report lists the power the case emits and the net power it loses after absorbing radiation from the walls.',
    ['emit','net'],[['emissivity',.45],['area',100],['surroundings',50]],
    'The product of emissivity and area scales both powers. Equal products cannot be separated with these readings. Check the area or characterize the surface independently. A warmer enclosure changes the incoming radiation.'
  ],
  '11-04':[
    'The cooling record',
    'A warm enclosure cools in room air. A technician logs the time constant for convection alone and the temperature at the end of the observation. Some electronics may still draw power.',
    ['tau','T'],[['h',30],['duration',120],['power',10]],
    'A change in the convection coefficient changes the time constant. A longer observation samples the same curve later. Continued heating raises the eventual temperature above room temperature without changing the time constant here.'
  ],
  '12-01':[
    'The tight end of the fit',
    'The drawing office reports both the nominal gap and the tightest allowed gap for a sliding carriage. A negative gap denotes possible interference.',
    ['nominal','min'],[['width',39.9],['tolerance',.11],['slotTol',.05]],
    'At the reference temperature, both tolerance half-widths subtract from the tightest gap. Only their sum is visible in that bound. Inspect each drawing to assign the added variation.'
  ],
  '12-02':[
    'A gauge near the limit',
    'An inspector copied a gauge indication and two calibration values. The saved report shows the corrected gap and its conservative lower bound.',
    ['corrected','lower'],[['reading',.14],['bias',-.01],['uncertainty',.04]],
    'Subtract the signed bias from the indication. A larger indication and a smaller bias can raise the corrected gap by the same amount. The residual error bound sets how far below that estimate the lower limit falls. Check the raw reading or the calibration record.'
  ],
  '12-03':[
    'Two walls around a pocket',
    'A printer needs room for continuous material paths on both sides of a pocket. The record shows the least available wall and the wall required by the chosen process.',
    ['wall','required'],[['paths',3],['bead',.4],['pocket',36.6]],
    'The pocket consumes available wall. Pitch times the number of paths sets the required width in this model. Check the difference on each side before changing the outside fit.'
  ],
  '12-04':[
    'The model at room temperature',
    'Can a good fit at 20 °C conceal a bad expansion model? Compare the largest absolute error on a fixed test fixture with the minimum predicted gap on a separate production part over its service range.',
    ['error','min'],[['model',1],['cad',39.85],['tolerance',.12]],
    'Only a change in the thermal model can improve agreement with this fixed fixture. Changing the production width or its tolerance shifts the service gap alone. Check the fixture residual against 0.005 mm before relying on a clearance prediction.'
  ]
}

// Only add information needed to reproduce a recorder reading which the
// general lab legend leaves implicit. The trials still use the shared model.
const pin={
  detail:'Balance moments about the right roller. The pin at the left is a full span L from the roller. The load is at distance a from the pin.',
  formula:String.raw`R_A=\frac{P(L-a)}{L}`
}
const gas='To reproduce the last digits, use R = 8.314462618 J/(mol·K).'
export const recorderGuide:Partial<Record<string,{detail:string,formula?:string}>>={
  '01-04':{
    detail:'Multiply the outbound speed by the time to reversal. Then add the return travel for the path counter or subtract it for the signed encoder.'
  },
  '02-04':{
    detail:'To bound the farthest stop, start from rest at both ends of the trace. At each interior mark, count the intervals to the nearer end. Multiply that count by the acceleration limit and h, then apply the speed limit.'
  },
  '05-04':{
    detail:'For the mass, multiply the density by the length and the metal area π(D² − d²)/4. Convert the twist from radians to degrees.'
  },
  '06-01':pin,
  '06-03':pin,
  '06-04':{
    detail:'Recover width from area divided by height. For the weaker axis, I is the area times the square of the smaller dimension divided by 12.'
  },
  '07-03':{
    detail:'The report gives the undamped frequency ωₙ/(2π). The exponential decay rate is ζωₙ in inverse seconds.'
  },
  '07-04':{
    detail:'For a single step set d = 0 and the two weights to 1 and 0. For an equal split use the stated delay in seconds and two half weights. B is the residual bound in mm just after the last step. The bars give the magnitude of the sum, with i² = −1.',
    formula:String.raw`\begin{aligned}\omega_n&=\sqrt{k/m},\quad\omega_d=\omega_n\sqrt{1-\zeta^2}\\B&=0.40\,\frac{\omega_n}{\omega_d}\left|w_1 e^{(-\zeta\omega_n+i\omega_d)d}+w_2\right|\end{aligned}`
  },
  '08-04':{
    detail:'For both limits of nut factor K, find preload from torque T in N·m and bolt diameter d = 0.010 m. At maximum pull F, find the bolt tension in newtons. Subtract the pull for clamp or divide the tension by 58 mm² for stress in MPa. C is the bolt load fraction.',
    formula:String.raw`F_i=\frac{T}{Kd},\qquad F_b=\max(F,F_i+CF)`
  },
  '09-01':{detail:gas},
  '09-02':{detail:gas},
  '09-03':{detail:gas+' Only the isothermal leg does work. Use the temperature during that leg and r = final volume divided by initial volume.',formula:String.raw`W=nRT\ln r`},
  '09-04':{detail:gas+' Heat in includes isothermal expansion work and the unrecovered share of heating at fixed volume. Enter recovery as a fraction f.',formula:String.raw`Q_h=nRT_h\ln r+(1-f)nC_v(T_h-T_c)`},
  '10-03':{
    detail:'Flow, bore and roughness stay fixed. The Colebrook equation gives the same Darcy factor f = 0.02812091424 throughout these runs.'
  },
  '10-04':{
    detail:'In the flow sum, multiply the open bypass contribution by the conductance setting as a fraction. A closed bypass contributes zero.'
  },
  '11-03':{
    detail:'For emitted power alone, use just the term with the case temperature. The second term accounts for radiation absorbed from the wall.'
  },
  '11-04':{
    detail:'Here emissivity is zero. With power on, the exponential approaches air temperature plus P/(h Aₑff). Use that temperature in place of air temperature in both terms of the cooling solution.'
  },
  '12-04':{
    detail:'At 30, 40, 50 and 60 °C the simulated fixture gap changes from 20 °C were −0.023, −0.046, −0.069 and −0.091 mm. For the separate production gap, pair the narrowest slot with the widest tongue. Test both ends of the temperature range with the highest allowed tongue expansion rate.'
  }
}

// A manual link always opens the same investigation on a fresh device.
// Include every two-reading ambiguity and vary the changed entry across
// lessons. Keep this mapping stable and give saved issues priority.
export const firstIssue:Record<string,0|1|2>={
  '01-01':0, '01-02':1, '01-03':2, '01-04':2,
  '02-01':2, '02-02':0, '02-03':1, '02-04':2,
  '03-01':1, '03-02':2, '03-03':0, '03-04':1,
  '04-01':2, '04-02':0, '04-03':0, '04-04':1,
  '05-01':2, '05-02':0, '05-03':1, '05-04':0,
  '06-01':1, '06-02':0, '06-03':0, '06-04':2,
  '07-01':1, '07-02':1, '07-03':2, '07-04':0,
  '08-01':1, '08-02':2, '08-03':0, '08-04':1,
  '09-01':2, '09-02':1, '09-03':2, '09-04':0,
  '10-01':0, '10-02':2, '10-03':0, '10-04':1,
  '11-01':2, '11-02':2, '11-03':0, '11-04':1,
  '12-01':1, '12-02':1, '12-03':0, '12-04':2,
}
