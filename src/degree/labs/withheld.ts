// Coordinates refer to record.rows in source order. The display row number is separate.
export const withheld:Record<string,{prompt:string,cells:[number,number][],label:string}>={
  'calc2/01':{
    label:"Final energy counts",
    prompt:"Use the fitted pulse to predict cumulative energy in J at the final three times. Record the acceptable range for each counter reading.",
    cells:[[4,2],[5,2],[6,2]]
  },
  'calc2/05':{
    label:"Cumulative contact force",
    prompt:"Integrate the pressure law fitted at the first three stations. Predict cumulative force in N at every station and mark the values used for acceptance.",
    cells:[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2]]
  },
  'calc2/09':{
    label:"Intermediate radii",
    prompt:"Interpolate the four missing radii in mm from the coarse scan. Record how far each new reading may stray from its prediction.",
    cells:[[1,1],[3,1],[5,1],[7,1]]
  },
  'physics1/02':{
    label:"Final two camera frames",
    prompt:"Assume constant horizontal velocity and gravity alone. Predict both ground coordinates in m at each remaining time. How will the stripe help check them?",
    cells:[[5,1],[5,2],[5,3],[6,1],[6,2],[6,3]]
  },
  'physics1/05':{
    label:"Return stroke",
    prompt:"Assume a reversible spring whose force depends only on compression. Predict the external holding force in N at each return position, using the table’s positive direction. How much energy in J would the mechanism recover?",
    cells:[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2]]
  },
  'physics1/08':{
    label:"Test-sector speeds",
    prompt:"Fit inertia from the first two sectors. Starting at their final speed, predict the angular speed in rad/s at each remaining sector end.",
    cells:[[2,4],[3,3],[3,4],[4,3],[4,4],[5,3],[5,4]]
  },
  'physics1/13':{
    label:"Last detector times",
    prompt:"Fit a travel law to each line. Predict both arrival times in ms at the last station, including the trigger offset.",
    cells:[[4,1],[4,2]]
  },
  'computing/02':{
    label:"Final counter word",
    prompt:"Use the last time gap to bound the signed increment in counts. Could the gap alone guarantee unique decoding for every possible next code?",
    cells:[[7,1]]
  },
  'computing/06':{
    label:"Opening and closing checks",
    prompt:"Predict the opening and closing flows in L/min at each check position. Compare those forecasts with the averaged map.",
    cells:[[3,1],[3,2],[4,1],[4,2]]
  },
  'computing/08':{
    label:"Final logger B readings",
    prompt:"Keep the fitted clock offset fixed. For each remaining A time, predict the B timestamp and acceptable interval in ns.",
    cells:[[8,2],[9,2],[10,2],[11,2]]
  },
  'computing/13':{
    label:"Verification batch times",
    prompt:"For each flagged run, predict elapsed time in s with the pooled fit and with the fit for its own start condition.",
    cells:[[6,2],[7,2]]
  },
  'graphics/02':{
    label:"Last two side views",
    prompt:"Fit the side view using the first four features. Predict both side coordinates in mm for each remaining feature without changing the template.",
    cells:[[4,4],[4,5],[5,4],[5,5]]
  },
  'calc3/02':{
    label:"Closest stations and coordinates",
    prompt:"From the fitted shaft lines, predict both closest stations and their coordinates in mm. How will you check the connector?",
    cells:[[6,1],[6,2],[6,3],[6,4],[7,1],[7,2],[7,3],[7,4]]
  },
  'calc3/06':{
    label:"Verification losses",
    prompt:"Fit the coupled loss model to the calibration rows. Predict loss in W at each flagged pair of flows.",
    cells:[[4,2],[5,2],[6,2]]
  },
  'calc3/09':{
    label:"Cumulative scale readings",
    prompt:"Use the geometry and density model to predict cumulative mass in mg at the last three stations. Set an acceptance interval before checking the scale.",
    cells:[[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4]]
  },
  'calc3/12':{
    label:"Edge midpoint velocities",
    prompt:"Predict both velocity components in m/s at each flagged midpoint using the corner model. Record the circulation and outward flux it implies.",
    cells:[[1,2],[1,3],[3,2],[3,3],[5,2],[5,3],[7,2],[7,3]]
  },
  'linear/03':{
    label:"Check displacements",
    prompt:"Use the original zero and fitted response to predict both raw indications in μm at each check load. How large a residual would you accept?",
    cells:[[3,2],[3,3],[4,2],[4,3],[5,2],[5,3],[6,2],[6,3]]
  },
  'linear/06':{
    label:"Laboratory motions and work",
    prompt:"Predict laboratory displacement in mm and work in mJ for each remaining slide move. How would the two force transformations differ?",
    cells:[[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[5,2],[5,3],[5,4]]
  },
  'linear/10':{
    label:"Mixed-start outcomes",
    prompt:"Apply the normal matrix to each mixed start. Record both expected percentages and your test for transfer to the alternate shift.",
    cells:[[2,3],[2,4],[3,3],[3,4],[4,3],[4,4],[5,3],[5,4],[6,3],[6,4]]
  },
  'linear/14':{
    label:"Combined-motion brace energies",
    prompt:"Predict the braced energies in mJ under both anchor orientations for each combined motion. Which check can distinguish the orientations?",
    cells:[[4,5],[5,5]]
  },
  'chemistry/01':{
    label:"Last two dry masses",
    prompt:"Turn the allowed formula-unit fractions into a range of gross dry mass in grams for each reserved portion. Use each portion’s own tare and starting mass.",
    cells:[[4,3],[5,3]]
  },
  'chemistry/05':{
    label:"Warm pressure checks",
    prompt:"From the fitted connector and gas amount, predict absolute pressure in kPa for each warm check. How far could it move within the inventory allowance?",
    cells:[[4,3],[5,3]]
  },
  'chemistry/09':{
    label:"Later signals in run 2",
    prompt:"Use the second run’s initial signal and the two fixed rate constants. Predict each later signal in millivolts under both laws.",
    cells:[[5,2],[6,2],[7,2]]
  },
  'chemistry/13':{
    label:"Reversed standard and unknown readings",
    prompt:"Predict both signed voltages in mV for the check standard. Could any corrected voltage establish conformity given the stated error bound?",
    cells:[[3,2],[3,3],[4,2],[4,3]]
  },
  'statics/14':{
    label:"Endpoint lift and drive forces",
    prompt:"Fit lift and resistance at the interior stations. Predict height in millimetres and both signed drive forces in newtons at each endpoint.",
    cells:[[0,1],[0,2],[0,3],[6,1],[6,2],[6,3]]
  },
  'diffeq/02':{
    label:"Final roll radii",
    prompt:"Using only the calibration rows, predict the radius in millimetres at each check time. Describe the residual pattern you expect if the area law holds.",
    cells:[[5,1],[6,1],[7,1]]
  },
  'diffeq/06':{
    label:"Reverse and coast velocities",
    prompt:"Starting from the last calibration state, predict the signed velocities in m/s after the reverse command and during the coast. Mark the expected zero crossing.",
    cells:[[3,2],[4,2],[5,2],[6,2],[7,2]]
  },
  'diffeq/09':{
    label:"Rate checks at the current setting",
    prompt:"Predict both signed rates at every check state with the fitted coefficients. What would distinguish an equilibrium from a turning point?",
    cells:[[3,2],[3,3],[4,2],[4,3],[5,2],[5,3],[6,2],[6,3],[7,2],[7,3]]
  },
  'diffeq/13':{
    label:"Later bar temperatures",
    prompt:"From the two calibration times predict all three probe temperatures in °C at each later time. State which spatial average should stay fixed.",
    cells:[[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[5,1],[5,2],[5,3]]
  },
  'physics2/02':{
    label:"Fields after the electrode shift",
    prompt:"Use the first four pairs to forecast the signed field jump in V/m at each remaining station. Which part of the two probe readings can shift together?",
    cells:[[4,1],[4,2],[5,1],[5,2]]
  },
  'physics2/06':{
    label:"Sampler validation voltages",
    prompt:"From the two calibration plateaus, predict the loaded plateau and the output in volts at each test time. Choose the first slot you expect to pass.",
    cells:[[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]]
  },
  'physics2/09':{
    label:"Return voltages",
    prompt:"Subtract the dwell offset and integrate the outward stroke. What signed return area in mV·ms would restore the starting flux?",
    cells:[[5,1],[6,1],[7,1]]
  },
  'physics2/13':{
    label:"Analyzer test powers",
    prompt:"Fit the four calibration angles. Give the predicted power in mW and an acceptance interval at each unused angle.",
    cells:[[4,1],[5,1],[6,1],[7,1]]
  },
  'solids/02':{
    label:"Strains after reseating",
    prompt:"Keep the original zeros. Predict the mean axial strain and the transverse strain in με at each load after reseating.",
    cells:[[5,2],[5,3],[5,4],[6,2],[6,3],[6,4]]
  },
  'solids/05':{
    label:"High torque shaft survey",
    prompt:"Use the low torque surveys and the measured support rotation. Predict the coupling jump and the absolute free end rotation in mrad for the final load.",
    cells:[[1,4],[2,4],[3,4],[4,4],[5,4]]
  },
  'solids/08':{
    label:"Rail heights and slopes",
    prompt:"Fit the support chord and bending stiffness. Predict the signed height in mm and slope in mrad at the two stations nearest the center, one on each side.",
    cells:[[0,2],[1,1],[1,2],[2,1],[2,2],[3,2],[4,1],[4,2],[5,1],[5,2],[6,2]]
  },
  'solids/11':{
    label:"High load rosette readings",
    prompt:"Extrapolate each grid in με to both higher loads. How large could the difference between perpendicular sums be from reading error alone?",
    cells:[[5,1],[5,2],[5,3],[5,4],[6,1],[6,2],[6,3],[6,4]]
  },
  'materials/03':{
    label:"Grain counts in the third block",
    prompt:"Compare the first two blocks. For block 3, what range of 10 μm to 40 μm count ratios would give less boundary area per volume than block 2? Explain how the 20 μm grains enter this comparison.",
    cells:[[4,2],[5,2],[6,2]]
  },
  'materials/05':{
    label:"Interface concentration in the thinner barrier",
    prompt:"Use the original profile to infer the second diffusivity. Forecast the revised flux in μmol/(m²·s) and the interface concentration in mol/m³.",
    cells:[[8,2]]
  },
  'materials/08':{
    label:"Unloading travel",
    prompt:"From the elastic slope and peak reading, predict the return travel in mm at each force and the residual gauge strain in percent at zero load.",
    cells:[[6,2],[7,2],[8,2],[9,2]]
  },
  'materials/13':{
    label:"Cross-ply stress readings",
    prompt:"Use the reference slopes to choose a ply count. For that stack, predict the stress in MPa at each test strain along both axes.",
    cells:[[4,3],[5,3],[6,3],[7,3],[8,3],[9,3],[10,3],[11,3],[12,3],[13,3],[14,3],[15,3]]
  },
  'dynamics/02':{
    label:"Speeds through the braking sections",
    prompt:"Use the entry speed and signed curvature of segment four. What lower bound in N can you put on its peak resultant before you know the braking rate?",
    cells:[[3,3],[4,2],[4,3],[5,2],[5,3]]
  },
  'dynamics/09':{
    label:"Second sensor transverse accelerations",
    prompt:"Find the common offset from the calibration passes. Use each remaining A reading to predict the signed y acceleration at B in m/s².",
    cells:[[4,4],[5,4]]
  },
  'dynamics/12':{
    label:"Second reversal block moments",
    prompt:"Use the fitted inertia and new rates to predict the moment in N·m that survives averaging with the product of the two direction signs.",
    cells:[[4,2],[5,2],[6,2],[7,2]]
  },
  'thermo/02':{
    label:"Confirmation enthalpies",
    prompt:"Compare the two timing explanations on the early data. Predict the remaining enthalpies in kJ/kg from the visible volumes using your preferred timing rule.",
    cells:[[5,2],[6,2],[7,2],[8,2]]
  },
  'thermo/05':{
    label:"Heat ledger on the return",
    prompt:"Fit the pressure reference on expansion. Predict the cumulative heat in J at each return state and mark a branch whose heat would change with that reference.",
    cells:[[4,3],[5,3],[6,3],[7,3],[8,3]]
  },
  'thermo/08':{
    label:"Gas temperature after the final charge",
    prompt:"Infer wall heat capacity from the insulated charges. Use the final wall temperature and inlet data to predict the gas temperature in K if insulation still holds.",
    cells:[[4,3]]
  },
  'thermo/13':{
    label:"Proposed throttle enthalpies",
    prompt:"Use the suction side of the insulated exchanger to predict the proposed throttle inlet and outlet enthalpies in kJ/kg. Which component balance links each pair?",
    cells:[[4,2],[5,2]]
  },
  'numerical/01':{
    label:"Exported offsets for the last pulses",
    prompt:"Use the rounding rule to predict the final three exported offsets in ns. Check the adjacent intervals starting from the last visible export.",
    cells:[[5,2],[6,2],[7,2]]
  },
  'numerical/05':{
    label:"Drive check pressures",
    prompt:"Complete the safeguarded search and choose a rounded command. Predict its pressure drop in kPa and give the range of readings that would pass.",
    cells:[[5,1],[6,1],[7,1]]
  },
  'numerical/09':{
    label:"Force pairs on the finest grid",
    prompt:"Using only even positions, estimate the loss in mJ at both coarse spacings. Predict how the Simpson error should change on the finer grid.",
    cells:[[1,1],[1,2],[3,1],[3,2],[5,1],[5,2],[7,1],[7,2]]
  },
  'numerical/12':{
    label:"New wall samples on finer grids",
    prompt:"Use the first three grids to estimate the error trend for each wall formula. Predict which finer grid will meet the heat rate tolerance first.",
    cells:[[3,1],[4,1],[4,2]]
  },
  'circuits/03':{
    label:"Recorder test currents at B",
    prompt:"Fit the bridge and recorder shunt. Predict the signed B injection in mA for both remaining trials under each recorder model.",
    cells:[[5,4],[6,4]]
  },
  'circuits/06':{
    label:"Later capacitor voltages",
    prompt:"Fit the decay factor from the first cycle. Predict the next three high and low endpoint pairs in volts and mark the first cycle you expect to qualify.",
    cells:[[3,1],[4,1],[5,1],[6,1],[7,1],[8,1]]
  },
  'circuits/08':{
    label:"Corrected bus currents",
    prompt:"Sum the branch phasors and add the capacitor current in each mode. Record both predicted current components in A and the sign of the phase shift.",
    cells:[[4,3],[4,4],[5,3],[5,4]]
  },
  'circuits/13':{
    label:"Reference voltages",
    prompt:"Start with the indicator off. Use only the codes to mark the transition samples and the voltage range in mV implied by each transition code.",
    cells:[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[10,2],[11,2],[12,2],[13,2]]
  },
  'statistics/02':{
    label:"Trial completions by line and class",
    prompt:"Use the historical class rates to forecast each line’s on-time percentage at the trial mix. Choose a line and set its acceptable trial range.",
    cells:[[8,4],[9,4],[10,4],[11,4]]
  },
  'statistics/05':{
    label:"Reactions at the last placements",
    prompt:"From the calibration pairs, estimate the standard deviation of the total in N. What interval of totals would pass the separate placement check?",
    cells:[[6,1],[6,2],[7,1],[7,2]]
  },
  'statistics/08':{
    label:"Independent bore sample B",
    prompt:"Record sample A’s mean in μm, its standardized statistic and your original trigger decision. What role can the independent sample play afterward?",
    cells:[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2]]
  },
  'statistics/13':{
    label:"Coating thicknesses in the reserved batches",
    prompt:"Estimate both variance components in μm² and choose a plan. With batch variance fixed, how large could residual variance be before the plan fails?",
    cells:[[6,1],[6,2],[6,3],[7,1],[7,2],[7,3]]
  },
  'fluids/03':{
    label:"Inner and centered plumb readings",
    prompt:"Fit a separate slope and zero to each outer pair. Predict the signed readings in mm at the center and both inner positions in each condition.",
    cells:[[1,2],[2,2],[3,2],[6,2],[7,2],[8,2]]
  },
  'fluids/09':{
    label:"Drag in the more viscous liquid",
    prompt:"Find a standard run matching both similarity numbers for each remaining test. Transfer its resistance coefficient to predict the test force in N.",
    cells:[[5,4],[6,4]]
  },
  'fluids/11':{
    label:"Pressures at the higher flow speed",
    prompt:"Keep both fitted coefficients fixed. At 3 m/s predict the straight-pipe loss, fitting loss and total corrected loss in kPa between −3 m and +3 m.",
    cells:[[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]]
  },
  'mechanisms/03':{
    label:"Return stroke positions",
    prompt:"Fit the readings from 0° through 180°. For each return angle, identify its matching angle in the first half-turn and predict the slider reading in mm.",
    cells:[[5,1],[6,1],[7,1]]
  },
  'mechanisms/06':{
    label:"Carrier log in the test states",
    prompt:"Fit the tooth ratio and signed carrier bias. Predict the logged speed in rpm at each unused sun and ring combination, including the bias.",
    cells:[[4,2],[5,2],[6,2]]
  },
  'measure/09':{
    label:"Voltage pairs at the test currents",
    prompt:"Fit offset and heating from the calibration pairs. Predict each test resistance in Ω after reversal. Which current magnitudes should meet the temperature limit?",
    cells:[[4,1],[5,1],[6,1],[7,1]]
  },
  'measure/12':{
    label:"Later standard checks",
    prompt:"Form the span errors from the baseline sessions. Freeze the center and both chart limits in μm and state which future values would trigger a flag.",
    cells:[[6,1],[6,2],[6,3],[6,4],[7,1],[7,2],[7,3],[7,4],[8,1],[8,2],[8,3],[8,4]]
  },
  'manufacture/02':{
    label:"Clock readings on the remaining regions",
    prompt:"Apply the first finish’s law to predict clock readings in s for every test region. What residual pattern would a trigger shift alone produce?",
    cells:[[3,3],[4,3],[5,3],[6,3]]
  },
  'manufacture/05':{
    label:"Force readout at the remaining width",
    prompt:"Fit the material, edge and offset terms. Predict the last readout in N and the net cutting force after removing the sensor zero.",
    cells:[[6,2]]
  },
  'manufacture/08':{
    label:"Corner gauge reading",
    prompt:"Check the earlier patches against volume conservation. Use the corner vectors to predict its thickness in mm and set a compatible gauge interval.",
    cells:[[5,5]]
  },
  'manufacture/12':{
    label:"Later cavity means",
    prompt:"Set the fixed limits in μm for the pooled mean and cavity difference. Test them on the early runs. Which chart should respond to equal and opposite shifts?",
    cells:[[4,1],[4,2],[5,1],[5,2],[6,1],[6,2],[7,1],[7,2]]
  },
  'heat/02':{
    label:"Temperature drops in the test pads",
    prompt:"Fit a resistance line at each clamp setting. Use the net heat through each remaining pad to predict its temperature drop in K.",
    cells:[[1,4],[4,4],[6,4]]
  },
  'heat/06':{
    label:"Probe temperatures between and after calibration times",
    prompt:"Use the calibrated modes to forecast both temperatures in °C at each remaining time. Where should the first mode alone give the largest error?",
    cells:[[1,1],[1,2],[2,1],[2,2],[3,1],[3,2],[4,1],[4,2],[6,1],[6,2],[7,1],[7,2]]
  },
  'heat/10':{
    label:"Radiosity at the unused wall settings",
    prompt:"Fit the closed endpoints and use the matched open and closed pair to infer the view factor. Predict the remaining radiosities in W/m².",
    cells:[[1,2],[3,2],[6,2]]
  },
  'heat/12':{
    label:"Outlet temperatures with the bypass closed",
    prompt:"From the first two settings, predict the isolated core conductance in kW/K if the core is unchanged. Which two outlet readings should coincide?",
    cells:[[5,2],[5,4],[5,5]]
  },
  'vibrations/03':{
    label:"Later carriage extrema",
    prompt:"Measure from the calibrated zero. Use the early extrema to predict the final amplitude in mm under each law of decay.",
    cells:[[3,1],[3,2],[4,1],[4,2],[5,1],[5,2],[6,1],[6,2],[7,1],[7,2]]
  },
  'vibrations/06':{
    label:"Final two-plane trial",
    prompt:"Fit the influence matrix, then check it on the fourth row. Predict both cosine and sine components in μm at each probe for the last trial.",
    cells:[[4,2],[4,3],[4,4],[4,5]]
  },
  'vibrations/10':{
    label:"Final center sensor readings",
    prompt:"Reconstruct the modes on the earlier samples. Use the two end readings alone to predict the signed center displacement in mm at each remaining sample.",
    cells:[[7,2],[8,2]]
  },
  'vibrations/13':{
    label:"Command log at later interior times",
    prompt:"Check the early position triples. Infer the signed force in N at each later interior time and set a rounding allowance before comparing with the log.",
    cells:[[6,2],[7,2],[8,2],[9,2]]
  },
  'controls/02':{
    label:"Drag readings at the range limits",
    prompt:"Fit the tangent at the operating speed. Forecast the drag in N·m at the four test speeds and use the quadratic remainder to choose a range.",
    cells:[[5,1],[6,1],[7,1],[8,1]]
  },
  'controls/07':{
    label:"Closed-loop validation sweep",
    prompt:"Use the nominal open-loop ratios and phases to predict the closed-loop amplitude ratio at each test frequency. Which response voltages in V would pass?",
    cells:[[5,3],[5,4],[6,3],[6,4],[7,3],[7,4],[8,3],[8,4]]
  },
  'controls/09':{
    label:"Encoder trace through the second edge",
    prompt:"At the reversal, what signed force difference in N should E request relative to M before clipping? Use what you learned on the first step.",
    cells:[[5,2],[6,2],[7,2],[8,2]]
  },
  'controls/13':{
    label:"Operating vibration phasors",
    prompt:"Use the separate path trials to check the model. If both disturbances halve, what is the largest original peak motion in μm that could meet the limit afterward?",
    cells:[[4,1],[4,2],[4,3],[4,4],[5,1],[5,2],[5,3],[5,4]]
  },
  'machine/03':{
    label:"Spring loads beyond the fit",
    prompt:"Retain the installed preload and initial spring rate. Predict the last three loads in N if the active turn count stays fixed.",
    cells:[[5,1],[6,1],[7,1]]
  },
  'machine/06':{
    label:"Bolt tension through opening",
    prompt:"Fit the closed joint. At each later axial load predict bolt tension in kN and the available friction force, accounting for loss of contact.",
    cells:[[3,1],[4,1],[5,1],[6,1]]
  },
  'fea/03':{
    label:"Independent loads at the free nodes",
    prompt:"Use the displacements and element rigidities to recover the signed loads in kN each free node would need for equilibrium.",
    cells:[[1,3],[2,3],[3,3],[4,3],[5,3]]
  },
  'fea/08':{
    label:"Displacements on the verification triangle",
    prompt:"Recover both affine displacement fields from the first triangle. Use the remaining node coordinates to predict u and v in μm.",
    cells:[[3,3],[3,4],[4,3],[4,4],[5,3],[5,4]]
  },
  'fea/10':{
    label:"Panel and export on the finest meshes",
    prompt:"Estimate the order from the early exports. Predict the next two displacement values in μm and how each should look at both display precisions.",
    cells:[[4,1],[4,2],[5,1],[5,2]]
  },
  'mechatronics/03':{
    label:"Encoder transition times for repeat and transfer",
    prompt:"Fit phase distances on the first cycle. Predict the next cycle’s timestamps and the interior times in μs of the other pass using its full duration.",
    cells:[[5,1],[6,1],[7,1],[8,1],[10,1],[11,1],[12,1]]
  },
  'mechatronics/05':{
    label:"Packet receipt times",
    prompt:"Derive the clock conversion and maximum usable age. Before considering packet arrivals, find the lower limit on sensor timestamp S in ms at each decision. Include the time from selection to use.",
    cells:[[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2]]
  },
  'mechatronics/08':{
    label:"Winding rises outside the cooling fit",
    prompt:"Fit the decay time from the first unpowered stretch. Start each schedule at ambient and predict the remaining first-cycle rises in K.",
    cells:[[0,3],[4,3],[5,3],[6,3],[7,3]]
  },
  'mechatronics/12':{
    label:"High speed edge and confirmation positions",
    prompt:"Estimate the two directional edge means in mm. At the test speeds, predict the range of signed travel from an edge to confirmation allowed by sampling phase.",
    cells:[[6,2],[6,3],[7,2],[7,3]]
  },
  'energy/07':{
    label:"Gas outlets and mixed stack temperatures",
    prompt:"Fit both gas capacity rates. Predict the bank outlets and mixed stack temperature in °C for the last run. What should stay fixed across the other splits?",
    cells:[[1,3],[1,4],[1,5],[2,3],[2,4],[2,5],[3,3],[3,4],[3,5],[5,3],[5,4],[5,5]]
  },
  'practice/01':{
    label:"Optional release quantities",
    prompt:"For the confirmed releases, record the booked shifts and the cost difference in USD. Choose a route before considering any additional orders.",
    cells:[[6,1],[7,1]]
  },
  'capstone1/04':{
    label:"Writer grants in the challenge interval",
    prompt:"Replay the initial grants. Record the peak queue size in complete lines, the required bytes and the lines still waiting after the last visible grant.",
    cells:[[8,2],[9,2],[10,2],[11,2]]
  },
  'capstone1/06':{
    label:"Path results with the storage delay",
    prompt:"Using only the first two states, record which paths qualify, each maximum regret in points and your provisional selection. Keep the same rule for the new state.",
    cells:[[6,2],[6,3],[6,4],[7,2],[7,3],[7,4],[8,2],[8,3],[8,4]]
  },
  'capstone1/10':{
    label:"Second pass temperature peaks",
    prompt:"Fit both cooling histories. Predict the local peaks in K just after the second pulse at the listed interval. Keep the modeling allowance separate.",
    cells:[[5,2],[5,3]]
  },
  'capstone1/13':{
    label:"Registration errors with injected delay",
    prompt:"Use the ordinary cruise passes to predict the signed error change in μm from the added delay. Set an interval for each observed change using both reading bounds.",
    cells:[[6,3],[7,3],[8,3]]
  },
  'robotics/02':{
    label:"Settled errors at the test yaws",
    prompt:"Separate the fixed and rotating offsets from the first four rows. Forecast x and y error in mm for the three remaining approaches using yaw alone.",
    cells:[[4,2],[4,3],[5,2],[5,3],[6,2],[6,3]]
  },
  'robotics/06':{
    label:"Combined joint velocity logs",
    prompt:"Use the reversal pairs to estimate the bias and both columns of the local map. Predict the logged x and y speeds in mm/s for each combined command.",
    cells:[[4,2],[4,3],[5,2],[5,3]]
  },
  'robotics/09':{
    label:"Torque logs under mixed acceleration",
    prompt:"Fit the coupling and gain. For each mixed input predict the two logged torques in N·m and the physical torque at the second joint.",
    cells:[[4,2],[4,3],[5,2],[5,3]]
  },
  'robotics/13':{
    label:"Tracker readings on the two turns",
    prompt:"Use the initial four trials to identify wheel scales and track width. Predict the signed path in m and yaw in rad for both remaining turns.",
    cells:[[4,3],[4,4],[5,3],[5,4]]
  },
  'aero/02':{
    label:"Gross force on the larger housing",
    prompt:"Pair the runs by Reynolds number. If each smaller housing’s drag coefficient carried over, what gross force in mN would its larger partner show?",
    cells:[[1,3],[3,3],[5,3]]
  },
  'aero/04':{
    label:"Remaining traverse velocities",
    prompt:"Fit the two calibration radii. Forecast the x velocity in m/s on each traverse at the remaining radii and on the rear axis at the calibration radii.",
    cells:[[0,1],[0,2],[0,3],[1,3],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[5,1],[5,2],[5,3]]
  },
  'aero/08':{
    label:"Downstream forces in run B",
    prompt:"Check the laminar law on the reference strips. Predict the final three forces in mN if run B follows that law throughout.",
    cells:[[3,3],[4,3],[5,3]]
  },
  'aero/13':{
    label:"Glider validation coefficients",
    prompt:"Fit the quarter-chord data. For the second reference, predict the trim angle in degrees, its normal coefficient and the measured angles bracketing trim.",
    cells:[[0,1],[0,2],[0,3],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[4,3],[5,1],[5,2],[5,3],[6,1],[6,2],[6,3]]
  },
  'fracture/03':{
    label:"Stresses beyond the fitted field region",
    prompt:"Fit the stated radial interval. If the same leading field extended farther, what opening stress in MPa would it predict at the nearest and farthest stations?",
    cells:[[0,1],[1,1],[2,1],[7,1]]
  },
  'fracture/07':{
    label:"Crack growth after calibration",
    prompt:"Fit the rate law on the calibration coupons. Forecast each remaining advance in μm and the total for the coupon with an earlier peak.",
    cells:[[3,4],[4,4],[5,4],[6,4]]
  },
  'capstone2/02':{
    label:"Spare mount and cassette readings",
    prompt:"Commit to a pairing for the original four sets. Record its worst guarded gap error in μm and the largest indicated deviation each spare component could pass.",
    cells:[[4,1],[4,2],[5,1],[5,2]]
  },
  'capstone2/05':{
    label:"Peaks after reducing the excitation",
    prompt:"Fit the first revision. If frequency and decay stay fixed, how large can the initial identification peak in μm be while protecting every first-exposure phase?",
    cells:[[5,2],[6,2],[7,2],[8,2]]
  },
  'capstone2/08':{
    label:"Center track errors on both passes",
    prompt:"Predict the center error in μm for every X and pass from the paired outer readings. How large a discrepancy could the reading errors explain?",
    cells:[[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4]]
  },
  'capstone2/12':{
    label:"Audit and timing results for difficult jobs",
    prompt:"Record pooled seconds per usable file for each routine method. Choose one to advance and state what would rule it out in the challenge blocks.",
    cells:[[8,2],[8,3],[8,4],[8,5],[9,2],[9,3],[9,4],[9,5],[10,2],[10,3],[10,4],[10,5],[11,2],[11,3],[11,4],[11,5]]
  },
}
