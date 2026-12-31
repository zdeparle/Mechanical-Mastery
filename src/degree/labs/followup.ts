// The table opens first. Its visible cells exclude all later stage.cells.
// Task numbers are one-based. Context, step, option and data coordinates start at zero.
// Replacement fields apply to the public record. Append stage.text once the learner opens that stage.
// Interim feedback replaces text only. Retain any attached math or program.
type Trial = {
  id:string
  label:string
  prompt:string
  text:string
  defer:number[]
  report:boolean
  affected?:number[]
  cells?:[number,number][]
}
type PublicFields = {
  title?:string
  question?:string
  predict?:string
  method?:string
  context?:Record<number,string>
  taskPrompts?:Record<number,string>
  optionText?:Record<number,Record<number,string>>
  reportBrief?:string
  first?:{label:string,prompt:string}
  stages?:Trial[]
}
type BeforeRelease = {check?:string,solution?:Record<number,string>}

export const followup:Record<string,PublicFields>={
  'chemistry/05':{
    reportBrief:"For this check, question the reported temperature instead of the gas amount. If check 6 contains the calibration amount, what uniform temperature would explain its pressure at the fitted total volume? Compare the pressure discrepancy at the reported temperature with the rounding bound.",
  },
  'computing/06':{
    predict:"Flow increases with position on both branches. At every interior calibration position the closing branch gives more flow. If a map averages the two curves, what sign do you expect for predicted minus observed flow on each branch? Which branch needs the smaller position for an intermediate target flow?",
  },
  'energy/03':{
    reportBrief:"Each group mixes separately. Before withdrawal, some liquid from the lower group leaks into the upper group and equilibrates there. How much can enter before the upper group falls below 345 K? Check a 25 kg leak.",
  },
  'fluids/09':{
    method:"Each synthetic run holds Froude number and relative roughness fixed. Forces are rounded to 0.00001 N. Treat the other inputs as exact. Establish the trend on runs 1 through 5. Reserve runs 6 and 7, with a more viscous liquid, to test the interpretation.",
  },
  'machine/09':{
    predict:"Imagine the clutch is fully locked and both shafts turn at the same positive speed while transmitting torque. Predict the signs of input power, power delivered to the output and ideal frictional heating. Which changes if the input runs faster?",
  },
  'materials/13':{
    reportBrief:"Suppose a later calibration assigns an additive bound of ±2 GPa to each fitted coupon modulus. Keep the original predictions fixed. Test the full observed intervals against the lower limits and the 5% discrepancy rule.",
  },
  'mechatronics/05':{
    reportBrief:"Allow each controller synchronization mark to be off by ±0.03 ms. Keep sensor times exact and the mapping affine. The actual use delay may be 0.01 ms longer. Receipt and selection use the same exact controller clock. Does the source timestamp policy meet the motion allowance under these conditions?",
  },
  'vibrations/06':{
    reportBrief:"Calculate both quadratures under the proposed model. Compare the coupled solution with a correction using only the diagonal influence on the cosine components. Keep the decision on using the model separate from these calculations.",
  },
  'controls/13':{
    reportBrief:"In trial 6, does reducing either source on its own always reduce motion? Record all three candidate peaks for that trial and name a check on the phase reference.",
  },
  'calc2/09':{
    predict:"Each coarse interval gains a midpoint reading. Under linear interpolation, how would an upward change at a midpoint affect area? How would a downward change affect it? Could the mean radius settle the question?",
    taskPrompts:{
      3:"Recompute area from every interval and subtract the coarse estimate. Give the signed change in mm² to two decimals.",
    },
  },
  'physics1/08':{
    title:"Does the rotor energy balance close in each sector?",
    question:"A drive moves through a series of angular sectors. Could it reach the predicted final speed even if the modeled work misses an energy transfer inside the move?",
    predict:"Define residual as the observed change in kinetic energy minus modeled net work. Suppose an unmodeled spring stores energy in one sector and returns it in the next. What signs would the two residuals have?",
    taskPrompts:{
      4:"Does the record support an absolute energy residual of at most 0.050 J in every test sector, and how much can the final speed alone establish?",
    },
  },
  'graphics/06':{
    taskPrompts:{
      4:"After analyzing the assignments, what do the inspection results establish about service replacement?",
    },
    reportBrief:"Evaluate the proposed replacement for bore five under the same error bounds. Record the original matched pin IDs in bore order.",
    stages:[
      {
        id:"pin",
        label:"Replacement pin indication",
        prompt:"Find the full interval of pin indications in μm above nominal that would guarantee clearance in bore five. Include the uncertainty of both readings.",
        text:"The replacement pin indicates 25 μm above nominal. Its independent reading bound is ±1.5 μm, as for the original pins.",
        defer:[],
        report:true,
      },
    ],
  },
  'calc3/12':{
    title:"Does the boundary survey get both circulation and flux right?",
    question:"A velocity survey covers the boundary of a rectangular window. Can the corner observations predict both outward flux and circulation when additional sensors are included?",
  },
  'linear/10':{
    method:"The synthetic percentages are exact case means. Shift 0 is normal and shift 1 uses alternate staffing. Fit the normal transfer matrix with the first two rows only. Test the unchanged matrix on every mixed start, keeping the two shift labels separate.",
    optionText:{
      4:{
        2:"The next pool must have the stationary ready fraction.",
      },
    },
  },
  'linear/14':{
    method:"The synthetic energies are exact outputs of axial models. Fit stiffness magnitudes on the four single-axis motions. Use the first combined motion to choose an anchor orientation, then test it on the final motion.",
    taskPrompts:{
      4:"Does the final energy comparison demonstrate that a free in-plane mechanism remains in the braced frame?",
    },
    stages:[
      {
        id:"last",
        label:"Braced energy for the final motion",
        prompt:"Use the first combined trial to select an anchor orientation. Record the full braced energy in mJ you predict for the other combined motion.",
        text:"",
        cells:[[5,5]],
        defer:[4],
        affected:[3],
        report:true,
      },
    ],
    first:{
      label:"First combined motion",
      prompt:"Use the single-axis tests to predict the added energy in mJ for each possible anchor orientation under the first combined motion.",
    },
  },
  'chemistry/09':{
    method:"Synthetic signals include a known optical blank. Times are exact and voltages are rounded to 0.001 mV. Fit and check the models on the first run. Use the next run’s initial reading only to set its starting concentration. Reserve its later signals for transfer.",
  },
  'chemistry/13':{
    question:"A concentration cell compares a process stream with a reference. Can the two signed readings support the proposed narrow conformity band?",
    method:"Each reversed pair uses the same electrode states and a common meter offset. The standard ratios are exact. The synthetic voltages are printed to 0.001 mV. Use the first three standards for calibration, then check the fourth. The zero in the last ratio cell denotes an unknown sample.",
    reportBrief:"Keep the corrected center voltage obtained from the sample and the fitted slope fixed. Determine the largest symmetric error allowance that can fit the ratio band. Distinguish this allowance from the number of digits on the display.",
    stages:[
      {
        id:"sample",
        label:"Unknown sample voltages",
        prompt:"After checking the standard, convert both activity limits to mV. How wide is the allowed voltage interval compared with the full uncertainty range?",
        text:"",
        cells:[[4,2],[4,3]],
        defer:[2,3,4],
        report:true,
      },
    ],
    first:{
      label:"Reversed standard check",
      prompt:"Use the three calibration standards to predict both signed voltages in mV for the remaining standard. How will you check the meter offset?",
    },
    optionText:{
      4:{
        0:"Conforming because the central estimate lies within the required band.",
        1:"Confirmed outside because the upper ratio bound exceeds the specification.",
      },
    },
  },
  'statics/06':{
    method:"The synthetic station loads define an exact piecewise-linear profile on unequal intervals. Integrate each interval to compute the exact first moment. Compare the roller reaction from that result with the spreadsheet and then with an independent value.",
    stages:[
      {
        id:"roller",
        label:"Independent roller reaction",
        prompt:"Record the two roller reactions in N, one from the exact first moment and one from the spreadsheet. Which result should a separate support check match?",
        text:"The independent roller benchmark is 24.25 N upward.",
        defer:[4],
        affected:[2,3],
        report:true,
      },
    ],
    title:"Can a spreadsheet recover both support reactions?",
  },
  'statics/10':{
    question:"A bending survey and a load inventory describe the same beam. Which applied forces and couples can you recover from the survey alone?",
    method:"These synthetic moments come from concentrated loads on a straight span. Use the printed values as exact. A side code of −1 or +1 denotes the limit just left or right of a station. Zero denotes a continuous reading. Reconstruct the loading before consulting the inventory.",
    taskPrompts:{
      4:"Compare the recovered loads with the inventory. If the inventory alone were applied while retaining the inferred reactions, how would equilibrium change?",
    },
    stages:[
      {
        id:"inventory",
        label:"Independent point-load inventory",
        prompt:"From the moment record, list each applied force in N and couple in N·m with its station and sign. Calculate both support reactions.",
        text:"The inventory lists downward forces of 100 N at 1 m and 20 N at 2 m. It lists no applied couples.",
        defer:[4],
        affected:[1],
        report:true,
      },
    ],
    title:"Which loads can a bending survey recover?",
  },
  'diffeq/13':{
    title:"Does the insulated-bar model conserve the inferred mean temperature?",
    question:"Three probes track temperatures in a bar intended to be insulated. Can one diffusion model explain both the changing profile and the energy stored along its length?",
  },
  'physics2/02':{
    method:"The two synthetic probes report signed fields on opposite faces to the nearest 10 V/m. Use the first four pairs to estimate the contribution from the film. Hold out stations 5 and 6 after the electrode shift.",
  },
  'physics2/09':{
    title:"Does the flux return to its starting value?",
  },
  'physics2/13':{
    taskPrompts:{
      4:"Which follow-up would best distinguish an analyzer discrepancy from a change in illumination or background?",
    },
  },
  'solids/05':{
    method:"These synthetic angles in mrad combine support motion, span twist and coupling rotation. Side codes −1 and +1 identify the near and far coupling faces. Use the exact 20 and 40 N·m readings for fitting. In the 60 N·m test use only the measured support angle as a boundary condition before predicting the other angles.",
    title:"How much twist comes from the coupling?",
  },
  'dynamics/05':{
    method:"These synthetic load readings combine a piecewise-linear contact pulse with a constant electrical zero. Estimate that zero from the first and last samples. Use the displayed values as exact. Allow an absolute error of 0.010 m/s against a separate velocity track.",
    stages:[
      {
        id:"velocity",
        label:"Independent exit velocity",
        prompt:"Use the corrected contact impulse and gravity to predict the signed exit velocity in m/s. Record the interval of track readings that would pass.",
        text:"The independent synthetic motion track reports an exit velocity of +0.742 m/s.",
        defer:[3,4],
        report:true,
      },
    ],
    question:"A falling puck rebounds from a horizontal pad. Can the contact force record predict the rebound speed seen on a separate motion track?",
  },
  'thermo/02':{
    method:"The synthetic fluid passes through a rising and falling quality history. Specific volume is rounded to 0.0001 m³/kg and enthalpy to 0.1 kJ/kg. Use the record through 8 s for diagnosis. Use the measured volumes as the time reference for predicting the four later enthalpies.",
    question:"A simulator logs specific volume and enthalpy during evaporation and condensation. Can a constant sensor offset or a sample delay account for the apparent difference in vapor quality?",
  },
  'thermo/05':{
    question:"A piston simulation logs pressure without its absolute reference. Can one branch identify the missing reference and another branch test it independently?",
  },
  'thermo/08':{
    method:"Each synthetic charge supplies a mass increment and an inlet temperature. Gas temperatures are rounded to 0.001 K. Treat all other readings as exact. Fit the wall capacity from the first four charges. Use the final wall temperature, mass and inlet reading to test whether insulation still accounts for the gas temperature.",
  },
  'thermo/13':{
    method:"The synthetic enthalpies describe a steady illustrative cycle. Use the suction side of the insulated exchanger to predict the liquid-side outlet and the downstream throttle state. Check both values before using all six stations in each alternative. Treat the values and rates as exact exercise inputs.",
    context:{
      1:"In the baseline the stream bypasses the internal exchanger. In the proposed cycle the liquid gives up heat from 4 to 5 and the suction vapor absorbs it from 1 to 2. Treat the exchanger as externally insulated. The compressor and throttle are adiabatic. The throttle exchanges no shaft work. Neglect kinetic and potential energy changes throughout.",
    },
  },
  'numerical/01':{
    question:"A logger converts large counter readings before subtracting the starting value. Will its exported intervals and total elapsed time both agree with the original counter?",
    taskPrompts:{
      3:"Using the stated tie rule, predict the exported interval from event 6 to 7 in ns. Use the unrounded counter offsets for this forecast.",
    },
  },
  'numerical/05':{
    optionText:{
      4:{
        1:"Send the five-decimal flow from the continuous solve.",
      },
    },
  },
  'numerical/12':{
    title:"Which wall derivative meets the heat rate tolerance?",
    question:"A manufactured solution supplies exact nodal temperatures. Which derivative formula meets the wall heat rate tolerance with the fewest intervals?",
    method:"Use exact synthetic values from the prescribed cubic field. The boundary temperature is 20 °C on every grid. Estimate convergence from the first three grids and reserve all new node values on the last two. A shared node retains its original temperature.",
  },
  'circuits/06':{
    question:"An RC input follows a square wave from a discharged state. Will each high and low endpoint meet the logic thresholds as the waveform approaches its periodic cycle?",
  },
  'circuits/08':{
    question:"A fixture has a high-load mode and an idle mode. Can one capacitor setting improve power factor in both modes without producing leading current?",
  },
  'statistics/08':{
    reportBrief:"For a new independent screen, calculate the mean trigger and verify the detection probabilities for nine parts, your proposed minimum and one fewer than that minimum. Use the standard normal cumulative distribution or check your work against the program in the review. Document what could invalidate the calculation.",
    question:"A grinding team specifies one nine-part inspection to detect an increase in bore diameter. If a second sample becomes available later, which decision still carries the original false alarm rate?",
  },
  'fluids/03':{
    optionText:{
      4:{
        2:"Report the unexplained GM loss as an equal rise in payload.",
      },
    },
  },
  'fluids/06':{
    context:{
      0:"Take a stationary control volume containing only the water. Cut the jet at the inlet, follow the wetted face of the plate and cut the outward sheet at the exit. Positive x points from nozzle to plate. Water density is 1000 kg/m³. Treat the inlet velocity as axial and uniform within each concentric ring. Use meters for the radii.",
      1:"The free jet and departing sheet are at atmospheric pressure. All water exits with zero x velocity. Assume steady flow and neglect every other axial force on the water. The plate removes axial momentum from the water. The water exerts the opposite force Fₓ on the plate, along positive x.",
    },
    method:"Use the full synthetic traverse of the 20 mm jet. The radii are exact and speeds are rounded to 0.1 m/s. Assume uniform velocity within each annulus. Compare each nominal plate force with a separate scale using an absolute tolerance of 0.20 N.",
    taskPrompts:{
      4:"Which nominal plate force estimate agrees with the independent scale within the specified tolerance?",
    },
    stages:[
      {
        id:"scale",
        label:"Independent splash plate force",
        prompt:"Compute the plate force in N from the annuli and again from the mean speed. State the acceptable scale interval for each estimate.",
        text:"The independent synthetic scale reads 10.88 N in the positive x direction. Treat it as exact for this comparison.",
        defer:[4],
        report:true,
      },
    ],
    question:"A horizontal water jet reaches a plate that turns the flow sideways. Does a uniform-speed model or a ring-by-ring momentum balance better account for the observed force?",
  },
  'mechanisms/03':{
    reportBrief:"Treat your fitted crank radius as exact. A different measurement method could change the inferred d by up to 0.10 mm. Evaluate the range of possible L and the effect on the symmetry test.",
    method:"These synthetic readings have exact angles and positions rounded to 0.001 mm. Fit the rigid linkage over 0° through 180°. Use the last three positions to test return symmetry without adjusting the fit.",
  },
  'mechanisms/06':{
    reportBrief:"Keep the 24-tooth sun and fitted ring. Hold the ring fixed and predict the logged carrier speeds for sun speeds of +480 and −480 rpm. Compare the constant-bias model with a second model that also adds the final test residual (logged minus predicted) whenever the true carrier speed is negative.",
    optionText:{
      4:{
        0:"The speed error shows gear efficiency fell.",
      },
    },
  },
  'measure/07':{
    question:"A periodic acceleration record has a prominent interior frequency. How should a one-sided spectrum be combined to reproduce a digital vibration meter?",
    context:{
      2:"Require the 200 Hz line to have RMS at most 3.60 m/s² and the total after mean removal to have RMS at most 3.65 m/s². Compare the latter with the independent meter using an absolute tolerance of 0.01 m/s².",
    },
    stages:[
      {
        id:"meter",
        label:"Independent vibration meter",
        prompt:"Record the line RMS and the total RMS after removing the mean, both in m/s². Which interval of meter readings would agree with your total?",
        text:"The independent meter reports a mean-removed RMS of 3.67 m/s².",
        defer:[4],
        report:true,
      },
    ],
  },
  'measure/12':{
    taskPrompts:{
      3:"Find the earliest session outside the span limits. What fractional change in scale across the standards does that session imply in parts per million?",
    },
  },
  'manufacture/02':{
    stages:[
      {
        id:"finish",
        label:"Clock readings on the second finish",
        prompt:"After the same-finish check, retain the original fit. Predict the three clock readings in s if only geometry changes. How would a common trigger error appear?",
        text:"",
        cells:[[4,3],[5,3],[6,3]],
        defer:[3,4],
        report:true,
      },
    ],
    first:{
      label:"Check on the original finish",
      prompt:"Fit the clock delay, exponent and coefficient on the first three regions. Predict the fourth clock reading in s without refitting.",
    },
  },
  'manufacture/05':{
    context:{
      2:"Divide numerical specific energy in N/mm² by 1,000 to obtain J/mm³. Remove the sensor offset for cutting power. The independent power check uses a speed of 1.5 m/s and allows a 2% discrepancy relative to the power reading.",
    },
    reportBrief:"Compare the predicted and independent net cutting powers at 1.5 m/s. Allow 2% absolute discrepancy relative to the independent reading.",
    stages:[
      {
        id:"power",
        label:"Independent cutting power",
        prompt:"Check the reserved cut against the force fit. Predict net power in kW at the stated speed and explain which part of the force reading belongs outside that calculation.",
        text:"The independent synthetic net cutting-power reading at 1.5 m/s is 1.18 kW.",
        defer:[],
        report:true,
      },
    ],
  },
  'manufacture/08':{
    reportBrief:"Treat the sixth gauge reading as the patch mean. Challenge one assumption at a time. How much would the mapped area or the assigned starting volume have to change to reconcile the measurements?",
    method:"Use the exact synthetic edge components in mm and a total gauge error bound of ±0.01 mm including rounding. Check the first five gauges against the mapped patch areas. Use the corner geometry to predict its thickness before checking that gauge.",
  },
  'manufacture/12':{
    title:"Would a pooled pitch chart detect changes in both cavities?",
    method:"The synthetic record gives exact subgroup means for two cavities observed over the same runs. Use the supplied historical baseline throughout. Check the first four runs, freeze the chart limits and test each later run in order.",
  },
  'heat/06':{
    optionText:{
      4:{
        1:"At the modeled crossing between recorded times.",
      },
    },
  },
  'heat/10':{
    stages:[
      {
        id:"open",
        label:"Final open-shutter radiosity",
        prompt:"Use the matching wall temperatures to identify the panel view factor. With temperature and view factor fixed, predict the last open reading in W/m².",
        text:"",
        cells:[[6,2]],
        defer:[4],
        report:true,
      },
    ],
    first:{
      label:"Closed-shutter checks",
      prompt:"Fit emissivity and temperature using the closed endpoints. Predict the two missing closed readings in W/m² before testing the open-shutter model.",
    },
  },
  'vibrations/13':{
    reportBrief:"Make a copy of the command log. At any interior sample that fails the rounding check, substitute the inferred force rounded to the nearest newton. Starting with the two initial zero positions, advance the recurrence through 200 ms without rounding intermediate results. Then halve the time step in the error analysis only.",
    title:"Does the command log explain the displacement history?",
    method:"The stated update generated the synthetic motion from rest. Times and logged command values are exact. Positions are rounded to 0.01 mm with an absolute error bound of 0.005 mm. Compare inferred and logged forces from 20 through 100 ms before testing the remaining interior samples.",
  },
  'controls/07':{
    optionText:{
      4:{
        1:"k = 2 for the highest crossover.",
      },
    },
  },
  'fea/03':{
    question:"An axial solver exports nodal displacements. Do the loads inferred from those displacements match the independent list at every free node, and what can the global sum establish?",
  },
  'fea/08':{
    title:"Which shear convention does this element export use?",
    taskPrompts:{
      4:"Compare the independent export with the two reconstructed triangles. Which interpretation of the reported pair is consistent with the material law?",
    },
    stages:[
      {
        id:"export",
        label:"Shear and stress in the export",
        prompt:"Record the shear stress in MPa and both the engineering and tensor shear components in με. Which pairs would describe the same strain field?",
        text:"The separate solver export lists shear strain of 1,000 με and shear stress of 160 MPa. Its strain heading omits the convention.",
        defer:[4],
        affected:[1,3],
        report:true,
      },
    ],
    question:"A constant-strain triangle export reports a shear strain and a shear stress. Can both describe the affine displacement field reconstructed from the nodal record?",
  },
  'fea/10':{
    reportBrief:"Treat the three finest exported readings as independently rounded within the stated bounds. Keep the middle value consistent in both differences. If the leading error law fitted to the first four exports held exactly, would the last correction stay within 0.002 μm?",
    question:"The reporting panel displays a precision much coarser than the solver export. How much can the two records tell us about convergence at a fixed physical point?",
    taskPrompts:{
      3:"Keep the order supported by the first four exports fixed. Apply it to the last two fine exports. What limiting displacement does the formula give? Report the arithmetic result to five decimal places in μm.",
      4:"Can the change in apparent order between the coarsest and finest triples establish a loss of the element’s expected order?",
    },
    optionText:{
      4:{
        2:"No, because rounding can explain that change.",
      },
    },
  },
  'mechatronics/03':{
    reportBrief:"Use only the stated timestamp rounding to bound the corrected speed over the first interval of pass 2. For this comparison, treat the pitch divided by the displayed full period of pass 2 as a fixed reference. Does your entire speed interval lie within 2 percent of that reference?",
    method:"Synthetic edge times record two steady traverses. Each timestamp is rounded to the nearest 0.1 µs. Use the first complete cycle in pass 1 for calibration, the second for repeatability and pass 2 for transfer.",
    stages:[
      {
        id:"transfer",
        label:"Second pass phase timings",
        prompt:"Check the repeat cycle before transferring your calibration. Use the new full period to predict all three interior timestamps in μs for the second pass.",
        text:"",
        cells:[[10,1],[11,1],[12,1]],
        defer:[3,4],
        report:true,
      },
    ],
    first:{
      label:"Repeat cycle in the first pass",
      prompt:"Estimate the speed and phase distances from the first cycle. At the same speed, when in μs should the next four transitions occur?",
    },
  },
  'energy/07':{
    reportBrief:"Compare runs 4 and 6 under the 20 K rule. The topping cycle takes 12000 kW of external fuel energy and generates 4500 kW net before recovery. The bottoming system delivers 24 percent of recovered heat as electric power before extra auxiliaries of 28 kW in run 4 or 42 kW in run 6.",
    stages:[
      {
        id:"allocation",
        label:"Temperature check at the constrained split",
        prompt:"The valve allows 1.05 through 1.35 kg/s in A. Both approaches must reach 20 K. Compare your unconstrained optimum with that range. Keeping the fitted capacities, predict the limiting bank and its approach in K for run 6.",
        text:"",
        cells:[[5,3],[5,4],[5,5]],
        defer:[4],
        report:true,
      },
    ],
    first:{
      label:"Intermediate evaporator settings",
      prompt:"Fit each bank’s gas capacity rate. Forecast both outlet temperatures and the mixed stack temperature in °C for the intermediate settings.",
    },
    optionText:{
      4:{
        1:"Use the split that equalizes the two gaps.",
      },
    },
  },
  'practice/05':{
    context:{
      2:"Choose the greatest nonnegative present worth among these mutually exclusive options. Check the ranking using the added investment from compact A to twin B. Complete this analysis with the original disposal amounts before evaluating the buyer’s revised quote.",
    },
    taskPrompts:{
      4:"Using the revised disposal receipt for B, how should the buyer update the recommendation?",
    },
    stages:[
      {
        id:"quote",
        label:"Revised disposal quote",
        prompt:"Record your choice at the original quotes. Find the smallest net sale receipt for B in USD that preserves a tie or advantage over A.",
        text:"The new quote offers a net disposal receipt of 500 USD for B at the end of year four. Every other cash flow stays fixed.",
        defer:[4],
        report:true,
      },
    ],
  },
  'practice/10':{
    context:{
      2:"Require positive public net value, no negative net value for either rider group after fees, and operator net outlay no greater than 230 USD per day. Check the base proposal on its own before comparing it with a staffing revision.",
    },
    stages:[
      {
        id:"staffing",
        label:"Staffed counter revision",
        prompt:"For base automation, calculate each group’s net benefit, total public value and the operator’s net outlay in USD per day. Which requirement constrains the choice?",
        text:"The revision restores each counter wait to its original value and waives counter fees. Staffing adds 50 USD per day in real costs. Mobile service stays as proposed. Keep all other costs and trip counts unchanged.",
        defer:[3,4],
        report:true,
      },
    ],
  },
  'practice/13':{
    question:"A release memo claims fewer than 5% of production latches will fail an eight-closure sequence. Can the reviewer substantiate that claim from these inspection records?",
    context:{
      2:"The release claim requires this upper bound to be at most 5%. The reviewer helped develop the latch and was promised a bonus for meeting the delivery date. Internal policy requires disclosure and independent review of such incentives. Compute the bound under the contract before reading the draft calculation.",
    },
    taskPrompts:{
      3:"Reproduce the percentage upper bound obtained with the draft denominator. Use the same zero-failure expression so the effect of the denominator is clear.",
    },
    stages:[
      {
        id:"draft",
        label:"Denominator in the draft memo",
        prompt:"Under the contract, define one independent trial. Record the number of trials, the number of failures and the one-sided upper bound in percent.",
        text:"The draft counts each recorded closure as an independent trial. It uses the total number of closures as n in the same zero-failure expression.",
        defer:[3,4],
        report:true,
      },
    ],
    predict:"What population does the memo describe? Decide which events in a sequence share the same physical latch and which observations come from different units.",
  },
  'capstone1/04':{
    optionText:{
      4:{
        0:"Extra slots in total prevent losses for any order of grants.",
      },
    },
  },
  'robotics/02':{
    method:"These synthetic settled residuals are rounded independently to 0.01 mm per component. Fit the translation model on the first four rows. Predict the last three vectors without refitting, keeping both approach directions distinct.",
  },
  'robotics/06':{
    question:"The tool moves quickly when one joint turns at a time. Does this local motion map provide enough speed for a sideways command at the same pose?",
    taskPrompts:{
      4:"Which response to the 18 mm/s lateral request is justified at this pose under the fitted model?",
    },
  },
  'robotics/09':{
    method:"The synthetic log gives the two indicated joint torques to the nearest 0.001 N·m. Accelerations are exact inputs to a coupled rigid-body model. Identify the model from rows 1 through 4. Use rows 5 and 6 to test the fit.",
    context:{
      2:"Use opposite accelerations to remove c. A reciprocal fit must also predict the mixed tests. For an independent calibration of channel 2, the reference applies exact torques of −3 and +3 N·m. Indications are rounded to 0.01 N·m. Retain the pure gain only if both absolute residuals are at most 0.01 N·m.",
    },
    reportBrief:"Use the independent channel 2 check to test the gain-only model. Treat the reference torques as exact and allow at most 0.01 N·m of absolute error in each indicated reading.",
    stages:[
      {
        id:"reference",
        label:"Independent channel 2 readings",
        prompt:"Use the gain inferred from the arm trials to predict the signed indication in N·m at each reference torque. What should the average of the two indications be?",
        text:"The synthetic channel check indicates −2.37 N·m under the negative reference torque and +2.43 N·m under the positive torque.",
        defer:[],
        report:true,
      },
    ],
  },
  'robotics/13':{
    method:"Treat the encoder distances as exact. The synthetic tracker records signed distance and yaw to 0.0001 m and 0.0001 rad. Fit wheel scales and width on the first four rows. Check both remaining turns without changing those parameters.",
  },
  'aero/02':{
    optionText:{
      4:{
        1:"The low pair is unresolved, the middle passes and the high fails.",
      },
    },
  },
  'aero/08':{
    title:"How far along the plate does the laminar law fit?",
    method:"These synthetic forces integrate shear over each strip. Treat every reading as having a total bound of ±0.03 mN including rounding. Check the laminar model against run A and the first three B strips. Retain the last three B readings for the downstream comparison.",
    taskPrompts:{
      3:"Calculate the signed percentage change in total drag on one face from run A to run B, using the displayed forces and A as the reference.",
    },
  },
  'aero/13':{
    method:"The synthetic balance records a normal force and two moments at each angle. Use the printed coefficients as exact. Fit the normal and quarter-chord moment slopes at 0° and 6° only. Check the other angles and every moment at h = 0.27 without adjusting those slopes.",
  },
  'fracture/03':{
    question:"A crack-tip stress export covers several distances along the same ray. How can you distinguish a large local stress from a consistent estimate of mode-I intensity?",
    method:"Use the synthetic normal stresses rounded to 1 MPa and the printed radii as exact. Fit only the four stations from 0.20 through 1.60 mm inclusive. Compare with the other stations and the independent geometry estimate afterward.",
    taskPrompts:{
      1:"Average the four apparent intensities from 0.20 through 1.60 mm inclusive using the displayed stresses.",
    },
  },
  'fracture/07':{
    method:"The synthetic advances are rounded independently to the nearest micrometer in each block. Counts and intensity ranges are exact exercise inputs. Fit the first three coupons. Retain all advances on coupons 4 and 5 for the comparison with and without a prior peak.",
  },
}

export const deferred:Record<string,number[]>={
  'calc2/01':[3,4],
  'calc2/05':[4],
  'calc2/09':[1,3,4],
  'physics1/02':[4],
  'physics1/05':[2,3,4],
  'physics1/08':[2,3,4],
  'physics1/13':[4],
  'computing/02':[4],
  'computing/06':[2,3,4],
  'computing/08':[3,4],
  'computing/13':[3,4],
  'graphics/02':[3,4],
  'calc3/02':[],
  'calc3/06':[4],
  'calc3/09':[3,4],
  'calc3/12':[2,3,4],
  'linear/03':[3,4],
  'linear/06':[3,4],
  'linear/10':[4],
  'linear/14':[3],
  'chemistry/01':[4],
  'chemistry/05':[3,4],
  'chemistry/09':[3,4],
  'chemistry/13':[],
  'statics/14':[],
  'diffeq/02':[4],
  'diffeq/06':[],
  'diffeq/09':[4],
  'diffeq/13':[3,4],
  'physics2/02':[3,4],
  'physics2/06':[4],
  'physics2/09':[3,4],
  'physics2/13':[3,4],
  'solids/02':[3,4],
  'solids/05':[3,4],
  'solids/08':[],
  'solids/11':[3,4],
  'materials/03':[3,4],
  'materials/05':[4],
  'materials/08':[3,4],
  'materials/13':[3,4],
  'dynamics/02':[1,2,3,4],
  'dynamics/09':[3,4],
  'dynamics/12':[3,4],
  'thermo/02':[3,4],
  'thermo/05':[4],
  'thermo/08':[3,4],
  'thermo/13':[1,2,3,4],
  'numerical/01':[4],
  'numerical/05':[4],
  'numerical/09':[2,3,4],
  'numerical/12':[3,4],
  'circuits/03':[3,4],
  'circuits/06':[4],
  'circuits/08':[4],
  'circuits/13':[4],
  'statistics/02':[4],
  'statistics/05':[4],
  'statistics/08':[4],
  'statistics/13':[],
  'fluids/03':[],
  'fluids/09':[2,4],
  'fluids/11':[3,4],
  'mechanisms/03':[3,4],
  'mechanisms/06':[3,4],
  'measure/09':[4],
  'measure/12':[3,4],
  'manufacture/02':[],
  'manufacture/05':[],
  'manufacture/08':[3,4],
  'manufacture/12':[2,3,4],
  'heat/02':[4],
  'heat/06':[4],
  'heat/10':[],
  'heat/12':[4],
  'vibrations/03':[3,4],
  'vibrations/06':[3,4],
  'vibrations/10':[3,4],
  'vibrations/13':[2,4],
  'controls/02':[3,4],
  'controls/07':[],
  'controls/09':[3,4],
  'controls/13':[3,4],
  'machine/03':[2,3,4],
  'machine/06':[3,4],
  'fea/03':[2,3,4],
  'fea/08':[3],
  'fea/10':[2,3,4],
  'mechatronics/03':[1,2],
  'mechatronics/05':[2,3,4],
  'mechatronics/08':[4],
  'mechatronics/12':[2,3,4],
  'energy/07':[2],
  'practice/01':[3,4],
  'capstone1/04':[],
  'capstone1/06':[],
  'capstone1/10':[],
  'capstone1/13':[],
  'robotics/02':[3,4],
  'robotics/06':[3,4],
  'robotics/09':[4],
  'robotics/13':[3,4],
  'aero/02':[2,3,4],
  'aero/04':[3,4],
  'aero/08':[2,3,4],
  'aero/13':[3,4],
  'fracture/03':[3,4],
  'fracture/07':[3,4],
  'capstone2/02':[],
  'capstone2/05':[],
  'capstone2/08':[],
  'capstone2/12':[],
}

export const affected:Record<string,number[]>={
  'calc2/01':[],
  'calc2/05':[],
  'calc2/09':[],
  'physics1/02':[3],
  'physics1/05':[],
  'physics1/08':[],
  'physics1/13':[],
  'computing/02':[],
  'computing/06':[],
  'computing/08':[],
  'computing/13':[],
  'graphics/02':[],
  'calc3/02':[2],
  'calc3/06':[],
  'calc3/09':[],
  'calc3/12':[],
  'linear/03':[2],
  'linear/06':[],
  'linear/10':[],
  'linear/14':[],
  'chemistry/01':[],
  'chemistry/05':[],
  'chemistry/09':[],
  'chemistry/13':[],
  'statics/14':[],
  'diffeq/02':[],
  'diffeq/06':[],
  'diffeq/09':[],
  'diffeq/13':[],
  'physics2/02':[],
  'physics2/06':[],
  'physics2/09':[],
  'physics2/13':[],
  'solids/02':[],
  'solids/05':[],
  'solids/08':[1],
  'solids/11':[],
  'materials/03':[],
  'materials/05':[3],
  'materials/08':[2],
  'materials/13':[],
  'dynamics/02':[],
  'dynamics/09':[],
  'dynamics/12':[],
  'thermo/02':[],
  'thermo/05':[3],
  'thermo/08':[],
  'thermo/13':[],
  'numerical/01':[3],
  'numerical/05':[],
  'numerical/09':[],
  'numerical/12':[],
  'circuits/03':[],
  'circuits/06':[2],
  'circuits/08':[2],
  'circuits/13':[],
  'statistics/02':[],
  'statistics/05':[],
  'statistics/08':[],
  'statistics/13':[],
  'fluids/03':[],
  'fluids/09':[],
  'fluids/11':[],
  'mechanisms/03':[],
  'mechanisms/06':[],
  'measure/09':[],
  'measure/12':[],
  'manufacture/02':[],
  'manufacture/05':[],
  'manufacture/08':[],
  'manufacture/12':[],
  'heat/02':[3],
  'heat/06':[],
  'heat/10':[],
  'heat/12':[],
  'vibrations/03':[],
  'vibrations/06':[],
  'vibrations/10':[],
  'vibrations/13':[],
  'controls/02':[],
  'controls/07':[],
  'controls/09':[],
  'controls/13':[],
  'machine/03':[],
  'machine/06':[2],
  'fea/03':[],
  'fea/08':[],
  'fea/10':[],
  'mechatronics/03':[],
  'mechatronics/05':[],
  'mechatronics/08':[],
  'mechatronics/12':[],
  'energy/07':[],
  'practice/01':[],
  'capstone1/04':[],
  'capstone1/06':[],
  'capstone1/10':[],
  'capstone1/13':[],
  'robotics/02':[],
  'robotics/06':[],
  'robotics/09':[3],
  'robotics/13':[],
  'aero/02':[],
  'aero/04':[],
  'aero/08':[],
  'aero/13':[2],
  'fracture/03':[],
  'fracture/07':[],
  'capstone2/02':[],
  'capstone2/05':[],
  'capstone2/08':[],
  'capstone2/12':[],
}

export const interimFeedback:Record<string,Record<number,BeforeRelease>>={
  'physics1/02':{
    3:{
      check:"The return time to the launch height is twice the initial vertical velocity divided by g. Your prediction should place the bead below that height at the final time.",
    },
  },
  'calc3/02':{
    2:{
      check:"Substitute both stations into the fitted lines. The connecting vector should give a zero dot product with each direction, and both stations must lie within their calibrated intervals.",
    },
  },
  'linear/03':{
    2:{
      check:"Reverse both load components in the fitted equation. The two predicted indications should average to the original unloaded indication on each channel.",
    },
  },
  'linear/14':{
    3:{
      solution:{
        1:"The model therefore predicts just the bare energy, 50(3² + 4²) = 1,250 mJ.",
      },
      check:"The predicted braced energy cannot fall below the bare value because the added term is a positive stiffness times a squared extension divided by two.",
    },
  },
  'chemistry/13':{
    1:{
      check:"The second standard should lie halfway between the other calibration standards on the corrected voltage scale. Half-sums check the common offset separately.",
    },
  },
  'statics/10':{
    3:{
      check:"The last shear segment is constant. At the free end of the moment diagram its negative slope must be canceled by an upward reaction.",
    },
  },
  'statics/14':{
    3:{
      check:"At either boundary the reversible force magnitude equals the limiting static resistance. A point halfway to the center needs only half that resistance.",
    },
  },
  'diffeq/06':{
    2:{
      check:"The predicted crossing should occur inside the reverse pulse. Just before that crossing both drag and the commanded force oppose the initial motion.",
    },
  },
  'diffeq/09':{
    2:{
      check:"The off-diagonal entries have opposite signs. Their product adds one to the product of the diagonal entries when forming the determinant.",
    },
  },
  'diffeq/13':{
    2:{
      check:"In two first-mode half-lives the second mode experiences eight of its own. Dividing its initial amplitude by two eight times gives the same prediction.",
    },
  },
  'physics2/06':{
    2:{
      solution:{
        1:"Multiplying the equivalent 9 kΩ by 2 μF gives 18 ms. This sets the rate of approach to the loaded plateau.",
      },
    },
    3:{
      solution:{
        1:"The model crossing occurs at 18 ln(50) = 70.42 ms. A sampled slot must also meet the criterion on its own measured output.",
      },
    },
  },
  'solids/08':{
    1:{
      check:"The right support sits lower than the left, so the slope of the chord must be negative under the upward-positive convention.",
    },
    2:{
      check:"Convert the relative sag to metres before solving for EI. At fixed load and span, twice the rigidity would halve the sag relative to the chord.",
    },
    3:{
      check:"The fitted chord slopes down to the right. The symmetric part of the profile has zero slope at midspan, so the absolute minimum must lie to its right.",
    },
  },
  'materials/08':{
    2:{
      check:"At zero force the machine compliance contributes no travel. The remaining predicted extension divided by the original gauge length gives the residual strain.",
    },
  },
  'dynamics/12':{
    1:{
      check:"Each direction occurs twice. A contribution that changes sign with just one direction sums to zero, as does a term proportional to the product of the signs.",
    },
  },
  'thermo/02':{
    2:{
      check:"Within the calibration window, a fixed sensor offset would give the same signed gap at each time. Compare that prediction with the sequence of early gaps.",
    },
  },
  'numerical/01':{
    3:{
      solution:{
        1:"The predicted interval is 16 − 12 = 4 ns. Each endpoint rounds away from the other, while the exact counter interval is only 2 ns.",
      },
      check:"Two independent endpoint rounding errors of opposite signs can change a difference by one full spacing between representable times.",
    },
  },
  'circuits/06':{
    2:{
      solution:{
        1:"Apply the same remaining fraction on the next charging step. The predicted high endpoint is 4 + (1.25 − 4)/2 = 2.625 V.",
      },
      check:"Each full cycle halves the remaining difference twice. Successive changes in the predicted high endpoints should shrink by a factor of four.",
    },
  },
  'circuits/08':{
    2:{
      solution:{
        1:"Adding the imaginary components gives −0.15 + 0.354372 = +0.204372 A. This prediction uses the branch phasors and the nominal capacitor.",
      },
    },
  },
  'fluids/03':{
    1:{
      check:"Reverse the order of subtraction for both the plumb difference and the shift. Their ratio, and therefore the inferred height, must remain positive.",
    },
    2:{
      solution:{
        0:"The outer indications differ by 38 − (−42) = 80 mm across a 0.80 m shift. The second scale zero cancels from this difference.",
      },
      check:"The shift is unchanged and the tangent change is larger. The ratio of the new metacentric height to the original should be 64/80.",
    },
  },
  'manufacture/02':{
    2:{
      check:"Subtract the fitted lag from the first three clocks. Doubling the geometric modulus should multiply each corrected time by the same factor.",
    },
  },
  'manufacture/05':{
    4:{
      solution:{
        1:"An area term would assign the same force to both cuts. A shared zero cannot create a difference. The extra 2 mm of engaged edge at 20 N/mm explains the observed 40 N.",
      },
    },
  },
  'heat/02':{
    2:{
      check:"The slopes of the two lines match. Their separation in K/W should therefore equal the intercept difference at any common thickness.",
    },
    3:{
      check:"The fitted bulk resistance contributes 4.80 K and the two contacts together contribute 3.20 K. Their sum equals the predicted drop.",
    },
  },
  'heat/10':{
    2:{
      check:"Use the fitted temperature and emissivity to reconstruct the closed reading at the matched wall temperature. Compare the discrepancy with the 0.01 W/m² recording increment.",
    },
  },
  'vibrations/13':{
    3:{
      check:"A common displacement offset disappears from the second difference. Independent rounding can instead push both neighbors one way and the center the other.",
    },
  },
  'controls/07':{
    3:{
      solution:{
        1:"Divide 0.5 by the square root of 0.383975 to obtain a nominal closed amplitude ratio of approximately 0.8069.",
      },
    },
  },
  'controls/09':{
    2:{
      solution:{
        1:"Multiplying −0.60 mm by 0.20/0.020 gives −6 N. This result concerns requested force. Clipping acts separately on each requested value.",
      },
    },
  },
  'machine/06':{
    2:{
      solution:{
        1:"The calculated compressive force reaches zero at 16 kN. Beyond that point the closed-joint law would require tensile contact, so the bolt must carry the axial demand alone.",
      },
    },
  },
  'mechatronics/08':{
    3:{
      check:"The periodic peak for schedule 2 follows one cooling interval and one heating interval. The decay fraction lies between zero and one, so 1 + f exceeds 1 + f² and the peak drops.",
    },
  },
  'robotics/09':{
    3:{
      solution:{
        1:"Using the two mixed acceleration pairs gives physical joint 2 torque predictions of 1.360 and 1.475 N·m. The latter has the larger magnitude.",
      },
      check:"Use the positive gain on the complete physical torque, including the offset c₂, before comparing with an instrument log.",
    },
  },
  'aero/04':{
    2:{
      check:"The two calibration ratios should give the same value of r² times the ratio. This product has units of area and equals a².",
    },
  },
  'aero/13':{
    2:{
      check:"At the original trim load the aft shift adds a positive moment. With a negative moment slope, a larger normal coefficient is needed to regain zero moment.",
    },
  },
  'fracture/07':{
    2:{
      check:"At the calibration range used in all three blocks the model rate is constant, so predicting once for the sum of the cycle counts must give the same total.",
    },
  },
  'capstone2/05':{
    4:{
      check:"The relative speed bound also scales with the initial peak. For a smaller peak the lower bound on forward speed increases.",
    },
  },
}
