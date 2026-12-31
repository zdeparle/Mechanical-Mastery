/** The section target stays with the actual lesson, including its original
 * fragment after a reorder. Each timetable exercise has an available reading. */
export type Referral={course:string,week:string,focus:string,later?:boolean,anchor?:string,label?:string}
export const referrals:Record<string,Referral[]>={
  '01-01':[
    {"course":"physics1","week":"01","focus":"Sketch the cart’s speed from rest. Which area represents its travel?","anchor":"idea-2","label":"Reconstruct a run from rates"},
    {"course":"computing","week":"01","focus":"Carry the units through the script’s product of speed and sample duration."},
  ],
  '01-02':[
    {"course":"computing","week":"02","focus":"Mark the first and last exposures. How many sample intervals connect them?"},
  ],
  '01-03':[
    {"course":"computing","week":"01","focus":"Sketch the area used by the program beside the tie’s actual cross section.","anchor":"idea-3","label":"Choose the arithmetic deliberately"},
  ],
  '01-04':[
    {"course":"physics1","week":"01","focus":"Which event ends the braking interval when you integrate the carriage velocity?","anchor":"idea-2","label":"Reconstruct a run from rates"},
    {"course":"graphics","week":"04","focus":"At which end of the travel tolerance should you test whether every carriage can stop?"},
  ],
  '01-05':[
    {"course":"calc2","week":"05","focus":"Set the time bounds for the energy the brake still dissipates after logging ends.","anchor":"idea-1","label":"Replace the endpoint with a variable"},
  ],
  '01-06':[
    {"course":"calc2","week":"06","focus":"Express the solid shaft’s volume in terms of diameter. What cancels in a mass ratio?","anchor":"idea-2","label":"Perpendicular slices become disks or washers"},
  ],
  '01-07':[
    {"course":"computing","week":"07","focus":"How can the force limits bound impulse without assuming a pulse shape?","anchor":"idea-3","label":"Report what the data support"},
  ],
  '01-08':[
    {"course":"calc2","week":"08","focus":"What must a rest test verify about the crank pin’s coordinate rates at the same instant?"},
  ],
  '01-09':[
    {"course":"physics1","week":"08","focus":"How does a thin ring at the bore contribute to mass and to inertia about the flywheel axis?","anchor":"idea-3","label":"Build inertia from the mass distribution"},
  ],
  '01-10':[
    {"course":"computing","week":"10","focus":"Separate the endpoint test for a spring balance from the argument that it is unique.","anchor":"idea-1","label":"Write the difference you want to drive to zero"},
  ],
  '01-11':[
    {"course":"physics1","week":"11","focus":"What change in gravitational potential energy remains beyond the radial cutoff?","anchor":"idea-1","label":"Distance from the center matters"},
  ],
  '01-12':[
    {"course":"computing","week":"12","focus":"How much of the sampling interval has elapsed when the assumed trace crosses the threshold?","anchor":"idea-2","label":"Look between the rows"},
  ],
  '01-13':[
    {"course":"physics1","week":"13","focus":"How would you recognize the same feature at the second sensor if identical crests kept arriving?","anchor":"idea-1","label":"Follow a crest, then follow one particle"},
  ],
  '01-14':[
    {"course":"physics1","week":"14","focus":"Relate the fundamental wavelength to the distance between the string clamps.","anchor":"idea-1","label":"Find the places that never move"},
    {"course":"calc2","week":"14","focus":"Where should you center the frequency approximation, and how could you check its error?","anchor":"idea-1","label":"Build a local model from derivative data"},
  ],
  '02-01':[
    {"course":"calc3","week":"01","focus":"How do the brace coordinates define the axis for a signed force reading?","anchor":"idea-3","label":"Separate an axial reading from a vector"},
  ],
  '02-02':[
    {"course":"statics","week":"02","focus":"At the ring, which terms can the cable tensions contribute to each component balance?","anchor":"idea-1","label":"Shrink a joint only when its size is irrelevant"},
  ],
  '02-03':[
    {"course":"statics","week":"03","focus":"Draw the position vector from the moment center to the point of application.","anchor":"idea-1","label":"A point moment and an axis moment answer different questions"},
    {"course":"physics1","week":"05","focus":"Whose velocity enters the power delivered by a force on the moving handle tip?","anchor":"idea-3","label":"How fast must the motor deliver energy?"},
  ],
  '02-04':[
    {"course":"statics","week":"04","focus":"Which reaction can you isolate with a moment balance about the support that stays put?","anchor":"idea-2","label":"Count independent restraints"},
    {"course":"calc3","week":"04","focus":"Identify what stays fixed when you differentiate the reaction with respect to spacing.","anchor":"idea-3","label":"Measure one sensitivity at a time"},
  ],
  '02-05':[
    {"course":"calc3","week":"05","focus":"Which state variables can still change together when the pressure trace is flat?","anchor":"idea-3","label":"Follow all routes from an input to an output"},
  ],
  '02-06':[
    {"course":"statics","week":"06","focus":"What must a replacement point load preserve if you move your moment reference to the hanger?","anchor":"idea-2","label":"Replace the load for a particular calculation"},
  ],
  '02-07':[
    {"course":"linear","week":"07","focus":"How does the triangle formed by the bars sit inside the shape measured by their determinant?","anchor":"idea-1","label":"Signed area fixes the two-dimensional rule"},
    {"course":"statics","week":"07","focus":"Which assumption about the member directions lets the joint balance an arbitrary force in its plane?","anchor":"idea-2","label":"Isolate a joint"},
  ],
  '02-08':[
    {"course":"calc3","week":"08","focus":"How much liquid shares the concentration in a thin slice at a chosen height?","anchor":"idea-1","label":"Project the solid before choosing limits"},
  ],
  '02-09':[
    {"course":"computing","week":"11","focus":"Use the readings flanking the middle station. What units should a shear slope carry?","anchor":"idea-1","label":"Put the estimate on the right clock"},
    {"course":"statics","week":"10","focus":"How does the sign chosen for downward loading affect the slope of the shear record?","later":true,"anchor":"idea-1","label":"Read the signs from a small element"},
  ],
  '02-10':[
    {"course":"statics","week":"10","focus":"How can the shear on either side of a candidate section confirm that its moment is a maximum?","anchor":"idea-3","label":"Search for the true maximum"},
  ],
  '02-11':[
    {"course":"calc3","week":"11","focus":"What would a potential depending only on position predict for work over the full return trip?","anchor":"idea-3","label":"When the endpoints suffice"},
  ],
  '02-12':[
    {"course":"physics1","week":"08","focus":"Relate the distance traveled by your hand on the wrench to the screw’s rotation.","anchor":"idea-4","label":"Torque through an angle"},
    {"course":"calc3","week":"12","focus":"Which force component enters the line integral as your hand follows the circle?","anchor":"idea-1","label":"Motion along an edge or across it?"},
  ],
  '02-13':[
    {"course":"calc3","week":"13","focus":"How does a surface integral turn current density into current through the plate face?","anchor":"idea-2","label":"Choose a side before computing flux"},
    {"course":"chemistry","week":"13","focus":"Track the units as you accumulate plate current over the observation time.","anchor":"idea-3","label":"Integrate the current before inferring damage"},
  ],
  '02-14':[
    {"course":"statics","week":"14","focus":"After testing virtual work, what would nearby configurations tell you about stability?","anchor":"idea-3","label":"Equilibrium and stability require different tests"},
  ],
  '03-01':[
    {"course":"diffeq","week":"01","focus":"When can the starting force slope describe the full ramp exactly?","anchor":"idea-3","label":"Make one step with the information available"},
    {"course":"solids","week":"01","focus":"Which force and section area belong together when you report the coupon’s final nominal stress?","anchor":"idea-1","label":"From a section resultant to a stress field"},
  ],
  '03-02':[
    {"course":"materials","week":"02","focus":"Which spacing defines the reference for a strain measured along the plane normal?","anchor":"idea-3","label":"Translate the diffraction instrument’s reading"},
    {"course":"diffeq","week":"02","focus":"Use the initial strain to form a dimensionless ratio in the separated relaxation equation.","anchor":"idea-1","label":"Check for stationary states before dividing"},
  ],
  '03-03':[
    {"course":"solids","week":"03","focus":"Which temperature rise belongs in the free extension at the observation time?"},
  ],
  '03-04':[
    {"course":"physics2","week":"04","focus":"Which geometric quantity changes in this sensor, and which factors cancel in a capacitance ratio?","anchor":"idea-1","label":"A geometric relation between charge and voltage"},
    {"course":"diffeq","week":"04","focus":"Which plate displacement belongs with the applied load when finding support stiffness?","anchor":"idea-1","label":"Measure from the correct equilibrium"},
  ],
  '03-05':[
    {"course":"physics2","week":"05","focus":"Check which electrical quantity the source holds fixed as shaft resistance changes."},
  ],
  '03-06':[
    {"course":"physics2","week":"06","focus":"Which quantity decays exponentially even as the sensor voltage rises?","anchor":"idea-3","label":"Distinguish a final-value error from a settling error"},
  ],
  '03-07':[
    {"course":"physics2","week":"07","focus":"What sets the force on the straight conductor while each current pulse is on?","anchor":"idea-2","label":"Forces on conductors and moments on coils"},
    {"course":"diffeq","week":"07","focus":"What features of a rectangular force history determine its impulse and its peak?","anchor":"idea-1","label":"Replace a narrow load by its area"},
  ],
  '03-08':[
    {"course":"solids","week":"08","focus":"Where does each starting condition enter when you reconstruct the beam’s slope and deflection?","anchor":"idea-1","label":"Turn a moment diagram into a shape"},
  ],
  '03-09':[
    {"course":"physics2","week":"09","focus":"Trace the induced current and its force as the magnet slows to rest.","anchor":"idea-3","label":"Use the same coupling in each energy direction"},
  ],
  '03-10':[
    {"course":"materials","week":"10","focus":"What constitutes a complete cycle in the block and in the fatigue life estimate?","anchor":"idea-2","label":"Budget cycles with a stated rule"},
  ],
  '03-11':[
    {"course":"materials","week":"11","focus":"Which reading can change as the insert relaxes, and how would you time a fractional drop?","anchor":"idea-3","label":"Resolve the simplest relaxation model"},
  ],
  '03-12':[
    {"course":"solids","week":"12","focus":"On a lengthwise cut, identify the areas carrying pressure and hoop force.","anchor":"idea-2","label":"Cut through the pressure boundary in two directions"},
    {"course":"diffeq","week":"12","focus":"Track the steady and oscillating pressure terms separately through the stress law.","anchor":"idea-1","label":"Project one full period"},
  ],
  '03-13':[
    {"course":"diffeq","week":"13","focus":"With fixed face temperatures, where does slab thickness enter a thermal mode’s decay time?","anchor":"idea-2","label":"Reduce the endpoint data before separating variables"},
  ],
  '03-14':[
    {"course":"solids","week":"14","focus":"Which length enters the critical load when the column retains its end supports?"},
    {"course":"diffeq","week":"14","focus":"Relate string length to the fundamental mode while keeping the wave speed fixed.","anchor":"idea-3","label":"Recover the same motion as standing modes"},
  ],
  '04-01':[
    {"course":"circuits","week":"01","focus":"Which transfers would you count at the drive terminals and which would you count at the drawbar?","anchor":"idea-2","label":"Use the passive sign convention"},
    {"course":"physics1","week":"05","focus":"How do you determine the power of the pull at the moving carriage?","anchor":"idea-3","label":"How fast must the motor deliver energy?"},
  ],
  '04-02':[
    {"course":"physics2","week":"06","focus":"Does the speed calibration use the voltage with the meter connected or with its leads lifted?","anchor":"idea-2","label":"Model the instrument as another branch"},
    {"course":"dynamics","week":"02","focus":"Why does the speed enter the normal acceleration more than once?","anchor":"idea-1","label":"Use distance measured along the path"},
  ],
  '04-03':[
    {"course":"thermo","week":"03","focus":"Which absolute readings should you compare for a sealed tank of constant volume?","anchor":"idea-4","label":"Which temperature is consistent with the energy record?"},
  ],
  '04-04':[
    {"course":"thermo","week":"04","focus":"With both rotor and resistor inside the boundary, which energy transfers cross it?","anchor":"idea-3","label":"Keep the transfers separate from storage"},
    {"course":"physics2","week":"05","focus":"How do current, resistance and elapsed time set the energy deposited in the brake?","anchor":"idea-3","label":"Account for the electrical work"},
  ],
  '04-05':[
    {"course":"dynamics","week":"05","focus":"Whose momentum changes during the stop, and which horizontal forces give that impulse?","anchor":"idea-1","label":"Choose a system before integrating"},
  ],
  '04-06':[
    {"course":"circuits","week":"06","focus":"How much of the gap between the initial and final readings remains at the sampling instant?","anchor":"idea-2","label":"Reuse the same response in different physical systems"},
    {"course":"physics1","week":"08","focus":"How would you turn an indicated angular speed into a speed at the rim?","anchor":"idea-1","label":"One angular motion, many linear speeds"},
  ],
  '04-07':[
    {"course":"numerical","week":"07","focus":"Which quantity is assumed to vary linearly with mass flow between compressor tests?","anchor":"idea-1","label":"Choose the interval before computing the value"},
  ],
  '04-08':[
    {"course":"numerical","week":"08","focus":"Which speed readings bracket the torque measurement, and how far apart are the samples?","anchor":"idea-1","label":"Choose the stencil and its location"},
    {"course":"physics1","week":"08","focus":"What connects a net moment about the flywheel axis to the slope of the speed record?","anchor":"idea-2","label":"Only the moment about the shaft drives its spin"},
  ],
  '04-09':[
    {"course":"physics1","week":"08","focus":"What belongs on each axis if an area is to represent shaft work over the cycle?","anchor":"idea-4","label":"Torque through an angle"},
    {"course":"thermo","week":"09","focus":"Which heat transfer provides the reference for reporting the engine’s efficiency?","anchor":"idea-1","label":"Label the useful output"},
  ],
  '04-10':[
    {"course":"circuits","week":"10","focus":"How long is the conducting branch of the clamp model valid during release?","anchor":"idea-3","label":"Follow the current into the clamp"},
  ],
  '04-11':[
    {"course":"circuits","week":"11","focus":"Where would the predicted voltage first exceed what the amplifier can deliver?","anchor":"idea-3","label":"Translate the data sheet into a measurement error"},
  ],
  '04-12':[
    {"course":"statistics","week":"12","focus":"How could you vary speed and temperature so that each contributes independent information?","anchor":"idea-2","label":"Distinguish interaction from duplicated information"},
  ],
  '04-13':[
    {"course":"circuits","week":"13","focus":"If you keep the compressor speed fixed and change only the clock, which spectral lines should move?","anchor":"idea-3","label":"Ask what can produce the same sequence"},
  ],
  '04-14':[
    {"course":"circuits","week":"14","focus":"Which loads could test the bearing decision independently of the points used to fit the channel?","anchor":"idea-3","label":"Close the loop with independent force data"},
  ],
  '05-01':[
    {"course":"fluids","week":"01","focus":"When the measured drag is fixed, how does the entered gap affect the viscosity inferred from it?","anchor":"idea-3","label":"Turn the gradient into a force measurement"},
  ],
  '05-02':[
    {"course":"fluids","week":"02","focus":"When you walk the water column from port to gauge, what sign belongs on the elevation correction?","anchor":"idea-2","label":"Balance a horizontal slice"},
  ],
  '05-03':[
    {"course":"fluids","week":"03","focus":"Where does the depth of a pressure strip enter the hinge moment?","anchor":"idea-1","label":"Replace a distributed pressure by force and moment"},
  ],
  '05-04':[
    {"course":"measure","week":"04","focus":"How does the gauge respond to the cam fundamental compared with a slow displacement?","anchor":"idea-2","label":"Choose a band from an error requirement"},
  ],
  '05-05':[
    {"course":"fluids","week":"05","focus":"For the chip stream, which mass transfers are measured and which inventories remain unknown?","anchor":"idea-1","label":"Decide which mass you are observing"},
  ],
  '05-06':[
    {"course":"manufacture","week":"06","focus":"How would the count of cutting edges passing a tool station translate to teeth passing a gear contact?","anchor":"idea-2","label":"Count active cutting edges"},
    {"course":"measure","week":"06","focus":"At the sensor’s sampling instants, which lower-frequency tone could match the tooth passages?","anchor":"idea-1","label":"Find what survives sampling"},
  ],
  '05-07':[
    {"course":"fluids","week":"07","focus":"Where does pump efficiency enter when you allocate the available shaft power between the loads?","anchor":"idea-3","label":"Include machines and irreversible losses"},
  ],
  '05-08':[
    {"course":"fluids","week":"01","focus":"When you move the oil film from a flat annulus to a cylindrical surface, which moment arm applies?","anchor":"idea-4","label":"How much torque passes through a layered oil film?"},
  ],
  '05-09':[
    {"course":"fluids","week":"09","focus":"At unchanged speed, how do you compare the effects of a shorter model and a warmer liquid?","anchor":"idea-2","label":"Read the groups as competing mechanisms"},
  ],
  '05-10':[
    {"course":"fluids","week":"10","focus":"What local near-wall evidence would you need alongside the total force record?","anchor":"idea-3","label":"Check for pressure drag"},
  ],
  '05-11':[
    {"course":"fluids","week":"11","focus":"Where does bore size enter the friction loss once you express speed in terms of the fixed flow rate?","anchor":"idea-1","label":"Relate a pressure gradient to wall stress"},
  ],
  '05-12':[
    {"course":"manufacture","week":"12","focus":"What could be hidden if you pool the runs taken on either side of the valve adjustment?","anchor":"idea-1","label":"Use time order before pooling a distribution"},
  ],
  '05-13':[
    {"course":"fluids","week":"13","focus":"With throat area fixed, which reservoir conditions affect flow through a choked nozzle?","anchor":"idea-3","label":"Find the mass-flow ceiling"},
    {"course":"statistics","week":"14","focus":"How could the test days play the role of material lots in a comparison of nozzle finishes?","anchor":"idea-1","label":"Design the comparison before selecting settings"},
  ],
  '05-14':[
    {"course":"fluids","week":"14","focus":"Where does the flowmeter sit relative to the sections where the housing requirements apply?","anchor":"idea-1","label":"Define useful delivery at the load"},
  ],
  '06-01':[
    {"course":"physics1","week":"05","focus":"Which rates of energy transfer can you check separately while the camera stays still?","anchor":"idea-3","label":"How fast must the motor deliver energy?"},
  ],
  '06-02':[
    {"course":"heat","week":"02","focus":"Which side of the clamped joint stays at a fixed temperature as the contact resistance changes?","anchor":"idea-1","label":"Connect temperatures to heat rates"},
  ],
  '06-03':[
    {"course":"vibrations","week":"01","focus":"How far does each spring extend for a given stage movement with the probe attached?","anchor":"idea-2","label":"Refer every term to the same motion"},
    {"course":"physics1","week":"12","focus":"With the moving mass known, which stiffness does the test frequency identify?","anchor":"idea-1","label":"Start at the equilibrium position"},
  ],
  '06-04':[
    {"course":"vibrations","week":"04","focus":"At the motor’s forcing frequency, how do the spring and inertia terms compare after the fins are added?","anchor":"idea-1","label":"Separate steady motion from the initial transient"},
  ],
  '06-05':[
    {"course":"measure","week":"04","focus":"Which input changed in the thermometer test, and what output approached a new equilibrium?","anchor":"idea-1","label":"Identify the response from a controlled change"},
    {"course":"vibrations","week":"05","focus":"Which motions of the floor and payload would you record to judge mechanical settling?","anchor":"idea-1","label":"Decide which two points define travel"},
  ],
  '06-06':[
    {"course":"vibrations","week":"06","focus":"Which part of the rotor model sets the alternating force and which part predicts the displacement?"},
    {"course":"controls","week":"01","focus":"Where does the rotor disturbance enter the loop, and what effort could the controller supply in response?","anchor":"idea-2","label":"Solve the coupled equilibrium"},
  ],
  '06-07':[
    {"course":"heat","week":"07","focus":"At fixed area and temperatures, how does the average coefficient enter the fan’s cooling duty?","anchor":"idea-3","label":"Select the appropriate flat-plate result"},
    {"course":"vibrations","week":"06","focus":"At fixed eccentricity, how does the fan’s rotation rate enter the acceleration of the offset mass?","anchor":"idea-1","label":"Express eccentricity as a rotating first moment"},
  ],
  '06-08':[
    {"course":"heat","week":"08","focus":"How would you replace the wall flux and heated area in the bulk temperature balance with a mean duty?","anchor":"idea-3","label":"Integrate the moving energy balance"},
    {"course":"measure","week":"06","focus":"What range of frequencies should a pressure record cover to test for pump pulses?","anchor":"idea-1","label":"Find what survives sampling"},
  ],
  '06-09':[
    {"course":"machine","week":"09","focus":"In a repeating cycle, how much can stored energy change from one clutch engagement to the next?","anchor":"idea-4","label":"What changes if the heating lasts ten seconds?"},
  ],
  '06-10':[
    {"course":"vibrations","week":"10","focus":"How does the mode shape at the encoder location affect what shows up in the signal?","anchor":"idea-3","label":"Include the observation in the prediction"},
    {"course":"circuits","week":"01","focus":"Which form of the resistor power law lets you compare winding losses from the holding currents alone?","anchor":"idea-3","label":"Choose an element law"},
  ],
  '06-11':[
    {"course":"thermo","week":"02","focus":"In the saturation table, which entries vary as the vapor fraction changes at fixed pressure?","anchor":"idea-1","label":"Locate the state before reading an entry"},
    {"course":"controls","week":"11","focus":"What measurement history would let the observer distinguish the proposed equilibrium states?","anchor":"idea-1","label":"Decide what the sensor can reveal"},
  ],
  '06-12':[
    {"course":"controls","week":"12","focus":"How does each model update the gap to the final temperature over a sampling interval?","anchor":"idea-1","label":"Separate the sample clock from the physical dynamics"},
  ],
  '06-13':[
    {"course":"numerical","week":"08","focus":"If the readings are masses, which combination of weighing errors could most exaggerate the apparent loss?","anchor":"idea-2","label":"Balance truncation and sample uncertainty"},
  ],
  '06-14':[
    {"course":"heat","week":"14","focus":"Where is temperature specified, where is it measured and which way does heat flow?","anchor":"idea-1","label":"Find the temperature the requirement names"},
  ],
  '07-01':[
    {"course":"energy","week":"01","focus":"How much of the shuttle’s shift allowance remains for the hours it spends on standby?","anchor":"idea-3","label":"Combine part-load points consistently"},
  ],
  '07-02':[
    {"course":"statics","week":"04","focus":"How does the load’s location between the pads affect the force seen by the left sensor?","anchor":"idea-3","label":"Turn a balance into a position limit"},
    {"course":"mechatronics","week":"02","focus":"How many low readings can the logger capture if the dwell starts just after a sample?","anchor":"idea-3","label":"Qualify a sampled switch"},
  ],
  '07-03':[
    {"course":"fea","week":"01","focus":"What elongation would the tie alone contribute to the measured travel?","anchor":"idea-2","label":"Set a quantitative reference"},
    {"course":"mechatronics","week":"03","focus":"What range of travel can the encoder readings support once you account for both endpoints?","anchor":"idea-3","label":"Estimate rate without inventing resolution"},
  ],
  '07-04':[
    {"course":"solids","week":"03","focus":"How far can the warm arm’s free end move before any converter error enters the reading?","anchor":"idea-3","label":"Let contact decide when stress begins"},
    {"course":"mechatronics","week":"01","focus":"What shift would the probe indicate at each extreme of the converter error?","anchor":"idea-3","label":"Spend the allowed error explicitly"},
  ],
  '07-05':[
    {"course":"energy","week":"01","focus":"How should the hours at each operating point enter the recuperator’s annual fuel bill?","anchor":"idea-2","label":"Reorder a year without losing its energy"},
  ],
  '07-06':[
    {"course":"physics1","week":"05","focus":"How does lift speed enter the motor input required to sustain the line force?","anchor":"idea-3","label":"How fast must the motor deliver energy?"},
    {"course":"solids","week":"08","focus":"Which inputs to the tip deflection calculation could change when the lift slows?","anchor":"example-1","label":"Recover a cantilever tip displacement"},
  ],
  '07-07':[
    {"course":"mechatronics","week":"07","focus":"How much of the braking energy reaches the capacitor while the other load remains on?","anchor":"idea-3","label":"Ask where braking energy goes"},
  ],
  '07-08':[
    {"course":"fea","week":"08","focus":"What can the mesh test establish about the assembly before you consider lost motion?","anchor":"idea-3","label":"Challenge the assembly with a patch"},
    {"course":"solids","week":"02","focus":"How much of the carriage travel comes from strain along the gauge line?","anchor":"idea-1","label":"Compare changes over a known gauge length"},
  ],
  '07-09':[
    {"course":"practice","week":"09","focus":"Which transmission decision can the team defer until it receives the test result?","anchor":"idea-2","label":"Separate what is known before the choice"},
  ],
  '07-10':[
    {"course":"energy","week":"10","focus":"Which part of the library’s heating demand can you convert to electrical input using the stated COP?","anchor":"idea-2","label":"Read two values at each operating point"},
  ],
  '07-11':[
    {"course":"heat","week":"01","focus":"Which temperature difference drives the sensible heat flow into the plate?","anchor":"idea-2","label":"Choose a transport law for each path"},
    {"course":"heat","week":"11","focus":"How much heat reaches the plate as water vapor condenses on it?","anchor":"idea-1","label":"Follow enthalpy through the phase change"},
  ],
  '07-12':[
    {"course":"practice","week":"12","focus":"Which completion time controls the start of the homing trial after the drawing changes?","anchor":"idea-1","label":"Calculate the precedence-only schedule"},
  ],
  '07-13':[
    {"course":"fea","week":"13","focus":"Which part of the measured approach compresses the stop after contact?","anchor":"idea-2","label":"Enforce a contact that can only push"},
    {"course":"mechatronics","week":"13","focus":"What range of approach is consistent with the possible force sampling times?","anchor":"idea-1","label":"Build a residual from independent evidence"},
  ],
  '07-14':[
    {"course":"practice","week":"03","focus":"At what date should the lug’s stream of savings be compared with the extra purchase cost?","anchor":"idea-2","label":"Place the annuity one period before its first payment"},
    {"course":"practice","week":"14","focus":"What must the lug demonstrate at the required load before its price can influence the recommendation?","anchor":"idea-1","label":"Decide which options qualify for each action"},
  ],
  '08-01':[
    {"course":"robotics","week":"01","focus":"Where does the fixed point lie relative to the probe’s reachable region at each base location?","anchor":"idea-3","label":"Check reach before planning motion"},
    {"course":"statics","week":"03","focus":"How does shifting the base change the perpendicular distance to the load’s line of action?","anchor":"idea-1","label":"A point moment and an axis moment answer different questions"},
  ],
  '08-02':[
    {"course":"robotics","week":"02","focus":"How would you draw the camera’s positive axes in the drawing frame?","anchor":"idea-1","label":"Read the frame names in order"},
    {"course":"capstone2","week":"02","focus":"Which tap locations remain possible once you carry the error bound into the drawing frame?","anchor":"idea-3","label":"Give each item a disposition"},
  ],
  '08-03':[
    {"course":"machine","week":"02","focus":"Which moment units belong with the panel root’s section modulus when finding nominal stress?","anchor":"example-1","label":"Screen a two-state tension member"},
    {"course":"fracture","week":"03","focus":"What would you still need to describe a crack at the rounded notch?","anchor":"idea-2","label":"Match the geometry factor and stress convention"},
  ],
  '08-04':[
    {"course":"robotics","week":"04","focus":"What distance from joint to tip sets the vertical sensitivity to each possible encoder bias?","anchor":"idea-1","label":"Compose the physical chain"},
  ],
  '08-05':[
    {"course":"fracture","week":"05","focus":"How does the ratio of the branches’ stress amplitudes translate into a ratio of cycles to initiation?","anchor":"idea-2","label":"Fit the part of the curve you can defend"},
  ],
  '08-06':[
    {"course":"robotics","week":"06","focus":"How does the singular value in the commanded direction relate the joint-rate limit to tip speed?","anchor":"idea-3","label":"Compare geometric and actuator limits"},
  ],
  '08-07':[
    {"course":"aero","week":"07","focus":"What change in peak lift is consistent with the measured change in induced drag?","anchor":"idea-1","label":"Continue the vortices into the wake"},
    {"course":"fracture","week":"07","focus":"At the same crack length, how does the growth rate respond to the new stress intensity range?","anchor":"idea-2","label":"Invert rate to count cycles"},
  ],
  '08-08':[
    {"course":"capstone2","week":"08","focus":"How does edge bias affect the longest indication still consistent with the scan readings?","anchor":"idea-1","label":"Keep the location attached to the residual"},
  ],
  '08-09':[
    {"course":"mechatronics","week":"06","focus":"What torque is available to accelerate the rotary axis before and after wear?","anchor":"idea-2","label":"Place the requested torque inside the envelope"},
  ],
  '08-10':[
    {"course":"aero","week":"10","focus":"Which mass flow carries the speed deficit that sets the opposing load on the slide?","anchor":"idea-1","label":"Match the entering and leaving mass"},
  ],
  '08-11':[
    {"course":"robotics","week":"11","focus":"How much of the planned clearance could pose error and the replacement cable consume together?","anchor":"idea-1","label":"Move the obstacle into configuration space"},
  ],
  '08-12':[
    {"course":"fracture","week":"12","focus":"Under what condition can the gripper’s sensor failures be treated as independent?","anchor":"idea-2","label":"Condition on the shared cause once"},
    {"course":"mechatronics","week":"13","focus":"What observation would distinguish a sensor failure from a lost supply during the gripper trial?","anchor":"idea-3","label":"Ask what each monitor can miss"},
  ],
  '08-13':[
    {"course":"robotics","week":"13","focus":"How does the replacement wheel change the signed travel difference used to infer heading?","anchor":"idea-2","label":"Integrate a measured wheel interval"},
  ],
  '08-14':[
    {"course":"aero","week":"01","focus":"Which contribution to the joint moment follows the speed dependence of the vane drag?","anchor":"idea-2","label":"Give every coefficient a reference"},
    {"course":"capstone2","week":"14","focus":"What separate evidence would the review need to resolve the mark on the drive link?","anchor":"idea-3","label":"Write the strongest objection yourself"},
  ],
}
