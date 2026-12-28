import {decide as d,type Guides} from '../teaching'

export default [
{
  id:'09-01',
  objective:'Use a system boundary to decide whether gas inventory or pressure stays fixed during a piston stroke.',
  encounter:'The piston travels outward while a jacket holds the gas at 300 K. A valve on the cylinder head can connect to a regulated gas supply. The pressure gauge has a zero mark at room pressure.',
  prediction:d('The gauge stays level as volume doubles at 300 K. Outside pressure stays fixed. What would you expect to find at the valve?','Gas entering the cylinder.','The valve shut on the original charge.','Holding both pressure and temperature fixed requires the same number of molecules in every liter. Twice the space needs twice the gas.','Picture the original liter of gas beside a second liter in the same state. Where did the extra molecules come from?'),
  investigate:'Start with “Sealed charge” at 2.40 L and 300 K. Record the moles and absolute pressure. Change only the boundary to “Pressure regulator”. Then vary outside pressure and see which instrument follows it.',
  explain:[
    'A system boundary is the line you choose for keeping track of mass and energy. Around a sealed charge it follows the piston. The space changes while the same molecules remain inside.',
    'With the valve open, the volume inside the cylinder is a control volume. Mass can cross the valve. Pressure regulation specifies a pressure target, leaving the number of moles free to change.',
    'The ideal gas law needs temperature counted from absolute zero and pressure counted from vacuum. A gauge that reads below zero may simply be reporting a pressure lower than the room’s.'
  ],
  reason:d('The piston is locked. You change the pressure outside a sealed cylinder while holding its gas temperature fixed. Which reading changes?','Gauge pressure changes. Absolute gas pressure stays fixed.','Both pressure readings follow the new room pressure.','The gas has the same amount, temperature and volume. The lock carries the changed external load. The gauge subtracts a different reference pressure.','Ask which of the three specified gas properties has changed.'),
  example:{
    brief:'Start with 0.050 mol at 300 K in 1.20 L. A locked valve keeps that charge inside as the piston moves to 1.80 L and the gas warms to 375 K. Find absolute and gauge pressure in a 100 kPa room.',
    estimate:'The volume increases by half and the absolute temperature by a quarter. Expect a net pressure decrease from the initial value of roughly 104 kPa.',
    model:'Uniform ideal gas at both endpoints. The actuator holds the final volume. Use R = 8.31446 J/(mol·K) and the fact that one kPa·L is one joule.',
    steps:[
      'The sealed boundary fixes the final amount at 0.050 mol.',
      'Compute nRT = 0.050 × 8.31446 × 375 ≈ 155.90 J.',
      'Divide by 1.80 L. The result is 86.609 kPa absolute.',
      'Subtract 100 kPa from that reading to get −13.391 kPa gauge.'
    ],
    result:'The cylinder is 13.39 kPa below the room. Its internal gas still exerts positive pressure on the piston.',
    check:'Use ratios to audit the result. Initial absolute pressure times (375/300) × (1.20/1.80) gives five sixths of the original pressure, about 86.61 kPa.'
  },
  finish:{prompt:'Repeat those endpoints with the regulator holding the initial absolute pressure. The final amount equals 0.050 mol × (1.80/1.20) × (300/375). How many moles entered?',unit:'mol',answer:.01,tolerance:.00002,hint:'The product gives the final inventory. Compare it with the starting charge.',solution:'The final charge is 0.060 mol. Subtract the starting 0.050 mol to obtain 0.010 mol entering.'},
  setup:d('A regulator holds pressure during heating in a rigid tank. Which relationship predicts the inventory change?','Keep p and V fixed, then evaluate n = pV/(RT) at each temperature.','Keep n and V fixed, then let p rise with T.','The regulator can vent gas. The hotter state needs fewer moles to maintain the same pressure and volume.','Does the boundary allow mass to leave?'),
  reflect:'What extra information would you need to calculate the heat input when gas enters through that valve?',
  takeaway:'Mark every place mass can cross before deciding which gas properties stay fixed.',
  glossary:[['Closed system','A chosen quantity of matter with no mass crossing its boundary.'],['Control volume','A selected region that may exchange mass with its surroundings.'],['Absolute pressure','Pressure referenced to vacuum.'],['Gauge pressure','Pressure relative to a specified reference, usually the surrounding atmosphere.']]
},
{
  id:'09-02',
  objective:'Distinguish isothermal, constant-pressure and reversible adiabatic strokes by the pressure path and energy change.',
  encounter:'Three piston runs begin with the same gas charge. Each ends against the same volume stop. The jacket can hold temperature constant, vary heat to hold pressure, or insulate the cylinder.',
  prediction:d('During outward travel, which gas should finish colder than it started?','The one expanding reversibly in the insulated cylinder.','The one kept at constant pressure.','The insulated gas does work without receiving replacement heat. Its internal energy falls. At constant pressure, a larger volume requires a higher absolute temperature for the same gas charge.','As the piston lifts a load, what energy supply could replace the work leaving the gas?'),
  investigate:'Set the volume ratio to 2. Compare the final gas temperature and “Work by gas” for all three paths. Choose “Insulated compression” and check the sign of work. In Explain, follow the pressure and volume samples in order.',
  explain:[
    'At fixed temperature the pressure falls as one over volume. The gas gives up work during expansion, and heat enters to hold its internal energy steady.',
    'At constant pressure the force on a piston of fixed area stays constant. The pressure–volume area is a rectangle. Expansion also raises the temperature, so heat must supply both work and a rise in stored energy.',
    'Adiabatic means no heat crosses the boundary. If the motion is also reversible, the pressure times volume to the power γ stays fixed. An irreversible release into an empty chamber need not follow that rule.'
  ],
  reason:d('The insulated cylinder is compressed slowly. Its thermometer rises. Has heat necessarily leaked in?','No. Work on the gas can raise its internal energy.','Yes. A rising temperature requires positive heat input.','During compression, work by the gas is negative. With zero heat the change in stored energy is consequently positive.','Use the gas as the system and decide which way the piston transfers work.'),
  example:{
    brief:'Compress the laboratory charge from 1.20 L to 0.90 L with insulation and reversible motion. Start with 0.050 mol at 300 K. Find final temperature and work by the gas.',
    estimate:'A quarter of the starting volume disappears. The exponent linking temperature to volume is only 0.4, so expect a temperature rise of a few tens of kelvins and negative work by the gas.',
    model:'Use γ = 1.40, constant molar heat capacity Cᵥ = 2.5R and R = 8.31446 J/(mol·K). Only the moving piston transfers work.',
    steps:[
      'The volume ratio is 0.90 / 1.20 = 0.75. The reversible adiabatic relation gives T₂/T₁ = 0.75^(−0.40).',
      'The final absolute temperature is 300 × 0.75^(−0.40) ≈ 336.59 K.',
      'The gas heat capacity is 0.050 × 2.5 × 8.31446 ≈ 1.03931 J/K.',
      'Stored energy increases by 1.03931 × 36.5865 ≈ 38.025 J. With Q = 0, work by the gas is −38.025 J.'
    ],
    result:'The piston supplies about 38.0 J to the gas. The temperature rises despite the insulation.',
    check:'Pressure rises from 103.93 to 155.47 kPa. Multiplying those endpoint pressures by the 0.30 L stroke brackets work magnitude between 31.18 and 46.64 J. The calculated value lies inside.'
  },
  finish:{prompt:'A different insulated stroke ends with 16.8 J less stored energy. With only piston work crossing the boundary, give the signed work done by the gas.',unit:'J',answer:16.8,tolerance:.01,hint:'Write −16.8 J on the left of ΔU = Q − W. The insulation sets Q to zero.',solution:'−16.8 J = 0 − W, so the gas does +16.8 J of work.'},
  setup:d('A sealed cylinder expands slowly while its temperature stays fixed. Which pressure belongs inside the work integral?','Use the changing pressure nRT/V.','Use the initial pressure throughout the stroke.','At fixed temperature the gas pressure falls as the piston moves out. A rectangle at starting pressure would overestimate the work.','Consider the force on the piston just before it reaches twice the starting volume.'),
  reflect:'Which extra observation would let you reject a constant-pressure calculation for a stroke with known start and end volumes?',
  takeaway:'The pressure along the stroke determines its work. The volume stop alone leaves that work undetermined.',
  glossary:[['Isothermal','Held at one temperature.'],['Isobaric','Held at one pressure.'],['Adiabatic','With no heat transfer across the chosen boundary.'],['Reversible process','An ideal limiting process that can be reversed without leaving a net change in the system and surroundings.']]
},
{
  id:'09-03',
  objective:'Reconcile work, heat and stored energy for two paths ending in the same gas state.',
  encounter:'Two operators deliver an identical sealed gas charge to the same final temperature and volume. One warms the gas before extending the piston. The other extends it first. Their heater totals disagree.',
  prediction:d('If the gas is ideal, which quantity must agree between the completed runs?','The change in internal energy.','The heat transferred during the run.','For a fixed ideal gas charge the internal energy depends on temperature. Each operator may have delivered a different amount of work along the way.','Inspect the final thermometer before considering how the piston got there.'),
  investigate:'Choose “Temperature first”. Pause halfway and note the work so far. Run to the end. Switch to “Volume first”, keeping the final temperature and ratio unchanged. Compare heat, work and stored energy at the two endpoints.',
  explain:[
    'On the vertical part of a pressure–volume path the piston stays still. The gas can exert a large force there while doing zero boundary work.',
    'Changing volume at a higher fixed temperature places the expansion curve higher on the pressure axis. Each small outward step delivers more work to the surroundings.',
    'The first law balances transfers with storage. For two runs with the same stored energy change, every extra joule of work by the gas must be accompanied by one extra joule of heat into it.'
  ],
  reason:d('An isothermal expansion of an ideal gas does positive work while its temperature stays level. What is the sign of heat into the gas?','Positive. Heat replaces the work that leaves.','Zero. A level thermometer means there was no heat transfer.','Here a level thermometer fixes the stored energy. Equal incoming heat and outgoing work leave that energy unchanged.','Which quantity does temperature determine for this sealed ideal charge?'),
  example:{
    brief:'A 0.050 mol charge begins at 300 K and 1.20 L and ends at 420 K and 2.16 L. Compare heating at fixed volume before expansion with heating after expansion.',
    estimate:'The hot expansion occurs at 420/300 = 1.4 times the cold expansion pressure at every shared volume. Work should therefore rise by 40%.',
    model:'Each run has one isothermal leg and one constant-volume leg. Take Cᵥ = 2.5R, R = 8.31446 J/(mol·K) and no other work modes.',
    steps:[
      'Both runs store 0.050 × 2.5 × 8.31446 × (420 − 300) ≈ 124.717 J.',
      'The volume ratio is 1.8. The constant-volume leg contributes no work. The other leg contributes nRT ln(1.8).',
      'At 420 K the expansion gives 102.630 J. At 300 K it gives 73.307 J.',
      'Add work to the common energy change. Heating first requires 227.347 J of heat. Heating last requires 198.024 J.'
    ],
    result:'The extra 29.323 J supplied by the first operator leaves as additional piston work. Both runs finish at the same state.',
    check:'Subtract work from heat separately. 227.347 − 102.630 and 198.024 − 73.307 both leave 124.717 J.'
  },
  finish:{prompt:'During a sealed-gas compression the actuator supplies 64 J of work to the gas. Its stored energy rises by 49 J. Give the net heat into the gas with its sign.',unit:'J',answer:-15,tolerance:.01,hint:'The work by the gas is −64 J. Use Q = ΔU + W.',solution:'Q = 49 J + (−64 J) = −15 J. The gas rejects 15 J during compression.'},
  setup:d('An insulated vessel has a locked piston and a motor-driven paddle inside. Which energy terms remain if the shaft crosses the system boundary?','Include shaft work and stored energy change.','Set all work to zero because the piston is locked.','The piston contributes no pressure work, but the rotating shaft still carries energy into the vessel.','Trace every moving object that crosses the gas boundary.'),
  reflect:'If an energy balance misses exactly twice the reported piston work, which sign would you inspect first?',
  takeaway:'A state fixes stored energy. The route to that state determines the heat and work exchanged.',
  glossary:[['Internal energy','Energy stored microscopically in the system, separate from bulk motion and elevation.'],['Boundary work','Energy transferred by pressure acting through a moving boundary.'],['State function','A quantity whose change is determined by its two endpoint states.']]
},
{
  id:'09-04',
  objective:'Audit an engine cycle by closing the energy balance and checking the entropy change of both reservoirs.',
  encounter:'The transparent engine has a heat store. Hot gas can leave heat there during cooling, and cold gas can take it back on the next pass. The operator wants to cut the external heat bill while keeping the piston stops unchanged.',
  prediction:d('Suppose both reservoir temperatures and all four gas paths stay fixed. What does better heat recovery do to the net work per cycle?','It leaves the work unchanged.','It increases the work in proportion to the heat recovered.','The pressure–volume loop sets the work. Recovery changes which heat comes from outside the engine while the specified loop stays put.','Which sections of the loop move the piston?'),
  investigate:'Play the full cycle with zero recovery. Compare heat in and heat rejected. Try “Partial recovery” and then “Perfect recovery”. At each setting read net work, efficiency and entropy generated.',
  explain:[
    'The gas first warms in a fixed volume, expands while hot, cools in a fixed volume, then compresses while cold. Its pressure during expansion exceeds its pressure during compression at the same volume. That difference gives positive net work.',
    'The regenerator is a thermal store inside the engine boundary. In a repeating cycle it gives back as much energy as it receives. Better recovery reduces both the outside heat demand and the rejected heat by equal amounts.',
    'The gas and store return to their starting states, so their net entropy changes are zero. The hot reservoir loses Qₕ/Tₕ. The cold reservoir gains Q꜀/T꜀. The excess of the gain over the loss is entropy generated by the cycle.'
  ],
  reason:d('An audit finds a positive entropy change for the two reservoirs together. Can the engine still have returned to its starting state?','Yes. The working gas can cycle while the surroundings gain entropy.','No. Any repeated cycle forces the total entropy change everywhere to vanish.','Repeating a state constrains the gas and its cyclic store. Irreversible exchanges can leave the reservoirs with a net increase in entropy.','Draw one boundary around the engine and a larger one around both reservoirs too.'),
  example:{
    brief:'Run 0.050 mol between 575 K and 325 K with volume ratio 2.20 and 85% recovery. Find net work, thermal efficiency and entropy generated per cycle.',
    estimate:'Even a reversible cycle is limited to 1 − 325/575 ≈ 43.48% efficiency. Some heat still crosses a finite temperature gap, so expect a lower value.',
    model:'Use ideal isothermal expansion and compression, Cᵥ = 2.5R, R = 8.31446 J/(mol·K), and a store that returns the stated fraction of constant-volume heat.',
    steps:[
      'The hot leg delivers nRTₕ ln(2.20) ≈ 188.473 J. The cold leg consumes nRT꜀ ln(2.20) ≈ 106.528 J. Their difference is 81.945 J.',
      'Warming at fixed volume needs nCᵥ(575 − 325) ≈ 259.827 J. The hot reservoir supplies only 15% of that, about 38.974 J.',
      'External heat in is 188.473 + 38.974 ≈ 227.448 J using the unrounded terms. Divide 81.945 by 227.448 to obtain 36.03%.',
      'The cold side receives 227.448 − 81.945 ≈ 145.503 J. Its entropy gain minus the hot-side loss is 145.503/325 − 227.448/575 ≈ 0.05214 J/K.'
    ],
    result:'The cycle delivers 81.945 J at about 36.03% efficiency. Its positive entropy generation is consistent with the incomplete recovery.',
    check:'Perfect recovery removes the extra 38.974 J from both external heat flows. The same work divided by 188.473 J then gives the 43.48% ceiling.'
  },
  finish:{prompt:'A proposed cycle takes 240 J from a 600 K source and rejects 126 J to a 300 K sink. The gas and store both cycle. Calculate total entropy generated per cycle.',unit:'J/K',answer:.02,tolerance:.0001,hint:'The sink gains entropy and the source loses it. Divide each heat magnitude by its own absolute temperature.',solution:'126/300 − 240/600 = 0.420 − 0.400 = 0.020 J/K per cycle.'},
  setup:d('A model claims 52% efficiency between 580 K and 310 K. Which test can reject the claim before you inspect its moving parts?','Compare 0.52 with 1 − 310/580.','Compare 0.52 with 310/580.','For a two-reservoir heat engine the greatest possible efficiency is 1 − T꜀/Tₕ. Here it is about 46.55%, below the claim.','If the reservoirs had equal temperatures, a valid efficiency ceiling would be zero.'),
  reflect:'What would you measure during repeated operation to tell whether the regenerator actually returns the assumed fraction of heat?',
  takeaway:'Net work is the loop area. External heat and the two reservoir temperatures determine how close the engine comes to its efficiency ceiling.',
  glossary:[['Regenerator','An internal thermal store that returns previously recovered heat.'],['Thermal efficiency','Net cycle work divided by heat supplied from outside.'],['Entropy generation','The net increase in entropy of the cyclic engine and its surroundings due to irreversible processes.'],['Carnot ceiling','The highest possible heat-engine efficiency between two specified reservoir temperatures.']]
}
] satisfies Guides
