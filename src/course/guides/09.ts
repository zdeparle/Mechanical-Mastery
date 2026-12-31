import {decide as d,type Guides} from '../teaching'

export default [
{
  id:'09-01',
  objective:'Use a system boundary to decide whether gas inventory or pressure stays fixed during a piston stroke.',
  encounter:'The piston travels outward while a jacket holds the gas at 300 K. A valve on the cylinder head can admit or vent the ideal gas through a regulator. The pressure gauge has a zero mark at room pressure.',
  prediction:d('The pressure reading stays steady as volume doubles at 300 K. Outside pressure stays fixed. Over the stroke, what happens at the valve?','A net flow of gas into the cylinder.','The valve shut on the original charge.','Holding both pressure and temperature fixed requires the same number of molecules in every liter. Twice the space needs twice the gas.','Picture the original liter of gas beside a second liter in the same state. Where did the extra molecules come from?'),
  investigate:'Select Sealed charge. At the end of a 2.40 L, 300 K stroke, record Gas inventory, Absolute pressure and Gauge pressure. Change only the boundary to Pressure regulator. Then raise Outside pressure from 100 to 110 kPa. Which reading changes?',
  explain:[
    'A system boundary is the line you choose for keeping track of mass and energy. Around a sealed charge it follows the piston. The space changes while the same molecules remain inside.',
    'With the valve open, the volume inside the cylinder is a control volume. Mass can cross the valve. Pressure regulation specifies a pressure target, leaving the number of moles free to change.',
    'Double the volume sampled in uniform, still gas. The sample now contains twice the mass. Density m/V, specific volume V/m, pressure and temperature stay the same. These intensive properties describe the local state regardless of sample size.',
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
    check:'Pressure scales by (375/300) × (1.20/1.80) = 5/6. The result is about 86.61 kPa. Drop the room pressure to that value with the piston locked. The gauge should read zero.'
  },
  finish:{prompt:'An ideal gas starts at 0.050 mol, 1.20 L and 300 K. A regulator holds absolute pressure fixed while volume increases to 1.80 L and temperature rises to 375 K. Find the net number of moles added.',unit:'mol',answer:.01,tolerance:.00002,hint:'At fixed pressure the amount is proportional to V/T. Scale the initial inventory by the volume ratio and the inverse temperature ratio.',solution:'Final inventory is 0.050 × (1.80/1.20) × (300/375) = 0.060 mol. The net gain is 0.010 mol. These endpoints alone would miss any gas that entered and left again.'},
  setup:d('A regulator holds absolute pressure during heating of an ideal gas in a rigid tank. Which relationship predicts the inventory change?','Keep p and V fixed, then evaluate n = pV/(RT) at each temperature.','Keep n and V fixed, then let p rise with T.','The regulator can vent gas. The hotter state needs fewer moles to maintain the same pressure and volume.','Does the boundary allow mass to leave?'),
  reflect:'What extra information would you need to calculate the heat input when gas enters through that valve?',
  takeaway:'Mark every place mass can cross before deciding which gas properties stay fixed.',
  glossary:[['Closed system','A chosen quantity of matter with no mass crossing its boundary.'],['Control volume','A selected region that may exchange mass with its surroundings.'],['Absolute pressure','Pressure referenced to vacuum.'],['Gauge pressure','Pressure relative to a specified reference, usually the surrounding atmosphere.']]
},
{
  id:'09-02',
  objective:'Distinguish isothermal, constant-pressure and reversible adiabatic strokes by the pressure path and energy change.',
  encounter:'Three sealed piston runs start with identical ideal gas charges. Each ends against the same volume stop. The jacket can hold temperature constant, vary heat to hold pressure, or insulate the cylinder.',
  prediction:d('During outward travel, which gas should finish colder than it started?','The one expanding reversibly in the insulated cylinder.','The one kept at constant pressure.','The insulated gas does work without receiving replacement heat. Its internal energy falls. At constant pressure, a larger volume requires a higher absolute temperature for the same gas charge.','As the piston lifts a load, what energy supply could replace the work leaving the gas?'),
  investigate:'Set the volume ratio to 2. Compare the final gas temperature and “Work by gas” for all three paths. Choose “Insulated compression” and check the sign of work. In Explain, follow the pressure and volume samples in order.',
  explain:[
    'For a sealed ideal gas at fixed temperature, pressure varies as one over volume. As the piston moves slowly against a load, the gas does work and takes in heat to hold its internal energy steady. A free expansion into a vacuum would do no piston work.',
    'At constant pressure the force on a piston of fixed area stays constant. The pressure–volume area is a rectangle. Expansion also raises the temperature, so heat must supply both work and a rise in stored energy.',
    'Adiabatic means no heat crosses the boundary. For this ideal gas with constant heat capacities, reversible adiabatic motion keeps pVᵞ fixed, with γ = Cₚ/Cᵥ. An insulated release into an empty chamber can violate this relation because it is irreversible.'
  ],
  reason:d('The insulated cylinder is compressed slowly. Its thermometer rises. Has heat necessarily leaked in?','No. Work on the gas can raise its internal energy.','Yes. A rising temperature requires positive heat input.','During compression, work by the gas is negative. With zero heat the change in stored energy is consequently positive.','Use the gas as the system and decide which way the piston transfers work.'),
  example:{
    brief:'Compress a sealed ideal gas reversibly from 1.20 L to 0.90 L in an insulated cylinder. Start with 0.050 mol at 300 K. Find final temperature and work by the gas.',
    estimate:'A quarter of the starting volume disappears. The exponent linking temperature to volume is only 0.4, so expect a temperature rise of a few tens of kelvins and negative work by the gas.',
    model:'Use γ = 1.40, constant molar heat capacity Cᵥ = 2.5R and R = 8.31446 J/(mol·K). Neglect motion and elevation of the gas as a whole. Count piston work by the gas as positive.',
    steps:[
      'The volume ratio is 0.90 / 1.20 = 0.75. The reversible adiabatic relation gives T₂/T₁ = 0.75^(−0.40).',
      'The final absolute temperature is 300 × 0.75^(−0.40) ≈ 336.59 K.',
      'The gas heat capacity is 0.050 × 2.5 × 8.31446 ≈ 1.03931 J/K.',
      'Stored energy increases by 1.03931 × 36.5865 ≈ 38.025 J. With Q = 0, work by the gas is −38.025 J.'
    ],
    result:'The piston supplies about 38.0 J to the gas. The temperature rises despite the insulation.',
    check:'Pressure rises from 103.93 to 155.47 kPa. Multiply each by the 0.30 L stroke. The work magnitude lies between 31.18 and 46.64 J. At volume ratio 1 the stroke and work both vanish.'
  },
  finish:{prompt:'A sealed, insulated gas loses 16.8 J of internal energy. Only piston work crosses the boundary. Neglect changes in bulk motion and elevation. Give the signed work, positive when done by the gas.',unit:'J',answer:16.8,tolerance:.01,hint:'Write −16.8 J on the left of ΔU = Q − W. The insulation sets Q to zero.',solution:'−16.8 J = 0 − W, so the gas does +16.8 J of work.'},
  setup:d('A sealed ideal gas expands at constant temperature under a frictionless piston in near-equilibrium. Which pressure belongs inside the work integral?','Use the changing pressure nRT/V.','Use the initial pressure throughout the stroke.','At fixed temperature the gas pressure falls as the piston moves out. A rectangle at starting pressure would overestimate the work.','Consider the force on the piston just before it reaches twice the starting volume.'),
  reflect:'Which extra observation would let you reject a constant-pressure calculation for a stroke with known start and end volumes?',
  takeaway:'The pressure along the stroke determines its work. The volume stop alone leaves that work undetermined.',
  glossary:[['Isothermal','Held at one temperature.'],['Isobaric','Held at one pressure.'],['Adiabatic','With no heat transfer across the chosen boundary.'],['Reversible process','An ideal limiting process that can be reversed without leaving a net change in the system and surroundings.']]
},
{
  id:'09-03',
  objective:'Reconcile work, heat and stored energy for two paths ending in the same gas state.',
  encounter:'Two sealed cylinders hold equal amounts of the same gas at the same starting temperature and volume. One operator warms the gas at fixed volume and then expands it at fixed temperature. The other reverses that order. Both logs show the same final temperature and volume.',
  prediction:d('If the gas is ideal, which quantity must agree between the completed runs?','The change in internal energy.','The heat transferred during the run.','The initial temperatures match and so do the final temperatures. With the same amount of ideal gas, that fixes the internal energy change. The piston can still deliver different amounts of work.','Compare the two initial thermometer readings, then the two final ones. Which change follows from those readings?'),
  investigate:'Set the final temperature to 450 K and the volume ratio to 1.50. Choose Temperature first. At 50% and 100%, record Work by gas. Repeat with Volume first. Compare heat, work and change in energy at the two endpoints.',
  explain:[
    'On the vertical part of a pressure–volume path the piston stays still. The gas can exert a large force there while doing zero boundary work.',
    'During the isothermal expansion the heater still supplies energy. The sealed ideal gas keeps the same temperature and internal energy while delivering work. Here the piston is the only work path, so each joule of work needs one joule of heat.',
    'Changing volume at a higher fixed temperature places the expansion curve higher on the pressure axis. Each small outward step delivers more work to the surroundings.',
    'The first law balances transfers with storage. For two runs with the same stored energy change, every extra joule of work by the gas must be accompanied by one extra joule of heat into it.'
  ],
  reason:d('A closed ideal gas does positive piston work at fixed temperature. Neglect changes in bulk motion and height. What is the sign of the heat into the gas?','Positive. Heat replaces the work that leaves.','Zero. A level thermometer means there was no heat transfer.','Here a level thermometer fixes the stored energy. Equal incoming heat and outgoing work leave that energy unchanged.','Which quantity does temperature determine for this sealed ideal charge?'),
  example:{
    brief:'A 0.050 mol charge begins at 300 K and 1.20 L and ends at 420 K and 2.16 L. Compare heating at fixed volume before expansion with heating after expansion.',
    estimate:'The hot expansion occurs at 420/300 = 1.4 times the cold expansion pressure at every shared volume. Work should therefore rise by 40%.',
    model:'Each sealed ideal gas follows one quasi-static isothermal expansion and one constant-volume heating step. Take Cᵥ = 2.5R, R = 8.31446 J/(mol·K) and only piston work. Heat in and work out are positive.',
    steps:[
      'Both runs store 0.050 × 2.5 × 8.31446 × (420 − 300) ≈ 124.717 J.',
      'Volume ratio is 1.8. Only the piston stroke contributes work. Integrate p = nRT/V over volume at fixed T to get nRT ln(1.8).',
      'At 420 K the expansion gives 102.630 J. At 300 K it gives 73.307 J.',
      'Add work to the common energy change. Warming at fixed volume first requires 227.347 J of heat in total. Warming last requires 198.024 J in total.'
    ],
    result:'The extra 29.323 J supplied by the first operator leaves as additional piston work. Both runs finish at the same state.',
    check:'Subtract work from heat. Both 227.347 − 102.630 and 198.024 − 73.307 leave 124.717 J. Set both temperatures to 300 K and the paths coincide. Their work difference drops to zero.'
  },
  finish:{prompt:'A sealed gas receives 64 J of work during compression. Total stored energy rises by 49 J. With heat and work as the only transfers, find the net heat, positive into the gas.',unit:'J',answer:-15,tolerance:.01,hint:'The work by the gas is −64 J. Use Q = ΔU + W.',solution:'Q = 49 J + (−64 J) = −15 J. The gas rejects 15 J during compression.'},
  setup:d('A sealed, insulated vessel has a locked piston and a motor-driven paddle inside. Which energy terms remain if the shaft crosses the system boundary?','Include shaft work and stored energy change.','Set all work to zero because the piston is locked.','The piston contributes no pressure work, but the rotating shaft still carries energy into the vessel.','Trace every moving object that crosses the gas boundary.'),
  reflect:'If an energy balance misses exactly twice the reported piston work, which sign would you inspect first?',
  takeaway:'The change in internal energy follows from the two gas states. Piston work also depends on when the gas expands.',
  glossary:[['Internal energy','Energy stored microscopically in the system, separate from bulk motion and elevation.'],['Boundary work','Energy transferred by pressure acting through a moving boundary.'],['State function','A quantity whose change is determined by its two endpoint states.']]
},
{
  id:'09-04',
  objective:'Audit an engine cycle by closing the energy balance and checking the entropy change of both reservoirs.',
  encounter:'A transparent engine contains a regenerator. Hot gas warms this internal store during cooling, and cold gas recovers part of that energy on the next pass. The operator wants to cut the external heat bill while keeping the piston stops unchanged.',
  prediction:d('Suppose both reservoir temperatures and all four gas paths stay fixed. What does better heat recovery do to the net work per cycle?','It leaves the work unchanged.','It increases the work in proportion to the heat recovered.','The pressure–volume loop sets the work. Recovery changes which heat comes from outside the engine while the specified loop stays put.','Which sections of the loop move the piston?'),
  investigate:'Start at zero recovery, 600 K hot, 300 K cold and volume ratio 2. Compare heat in and heat rejected. Load Partial recovery and then Perfect recovery. At each setting read net work, efficiency and entropy generated.',
  explain:[
    'The gas first warms in a fixed volume, expands while hot, cools in a fixed volume, then compresses while cold. Its pressure during expansion exceeds its pressure during compression at the same volume. That difference gives positive net work.',
    'The regenerator is a thermal store inside the engine boundary. In a repeating cycle it gives back as much energy as it receives. Better recovery reduces both the outside heat demand and the rejected heat by equal amounts.',
    'The gas and store return to their starting states, so their net entropy changes are zero. Count Qₕ and Q꜀ as positive amounts of heat. The hot reservoir loses Qₕ/Tₕ of entropy. The cold one gains Q꜀/T꜀. The difference is the entropy generated per cycle.'
  ],
  reason:d('An audit finds a positive entropy change for the two reservoirs together. Can the engine still have returned to its starting state?','Yes. The working gas can cycle while the surroundings gain entropy.','No. Any repeated cycle forces the total entropy change everywhere to vanish.','Repeating a state constrains the gas and its cyclic store. Irreversible exchanges can leave the reservoirs with a net increase in entropy.','Draw one boundary around the engine and a larger one around both reservoirs too.'),
  example:{
    brief:'A Stirling engine cycles 0.050 mol of ideal gas between reservoirs at 575 K and 325 K with volume ratio 2.20 and 85% heat recovery. Find net work, thermal efficiency and entropy generated per cycle.',
    estimate:'Even a reversible cycle is limited to 1 − 325/575 ≈ 43.48% efficiency. Some heat still crosses a finite temperature gap, so expect a lower value.',
    model:'Use reversible isothermal strokes joined by constant-volume heating and cooling. Take Cᵥ = 2.5R. Keep R = 8.31446262 J/(mol·K) through the calculation so you can reproduce the last millijoule. The store returns 85% of the constant-volume heat.',
    steps:[
      'The hot leg delivers nRTₕ ln(2.20) ≈ 188.473 J. The cold leg consumes nRT꜀ ln(2.20) ≈ 106.528 J. Their difference is 81.945 J.',
      'The gas has zero internal energy change on each isotherm, so expansion requires 188.473 J of heat. Warming at fixed volume needs another nCᵥ(575 − 325) ≈ 259.827 J. The hot reservoir supplies only 15% of that, about 38.974 J.',
      'Add the hot stroke and the unrecovered warming load before rounding. With two extra decimal places the sum is 188.47348 + 38.97404 = 227.44752 J, or 227.448 J. Divide 81.945 by 227.448 to obtain 36.03%.',
      'The cold side receives 227.448 − 81.945 ≈ 145.503 J. Its entropy gain minus the hot-side loss is 145.503/325 − 227.448/575 ≈ 0.05214 J/K.'
    ],
    result:'The cycle delivers 81.945 J at about 36.03% efficiency. Its positive entropy generation is consistent with the incomplete recovery.',
    check:'Perfect recovery removes the extra 38.974 J from both external heat flows. The same work divided by 188.473 J then gives the 43.48% ceiling.'
  },
  finish:{prompt:'An engine takes 240 J per cycle from a 600 K source and rejects 126 J to a 300 K sink. These are the only heat exchanges. Gas and store both return to their initial states. Find the entropy generated per cycle.',unit:'J/K',answer:.02,tolerance:.0001,hint:'The sink gains entropy and the source loses it. Divide each heat magnitude by its own absolute temperature.',solution:'126/300 − 240/600 = 0.420 − 0.400 = 0.020 J/K per cycle.'},
  setup:d('A heat engine claims 52% thermal efficiency using only reservoirs at 580 K and 310 K. Which test can reject the claim before you inspect its moving parts?','Compare 0.52 with 1 − 310/580.','Compare 0.52 with 310/580.','For a two-reservoir heat engine the greatest possible efficiency is 1 − T꜀/Tₕ. Here it is about 46.55%, below the claim.','If the reservoirs had equal temperatures, a valid efficiency ceiling would be zero.'),
  reflect:'What would you measure during repeated operation to tell whether the regenerator actually returns the assumed fraction of heat?',
  takeaway:'Net work is the loop area. External heat and the two reservoir temperatures determine how close the engine comes to its efficiency ceiling.',
  glossary:[['Regenerator','An internal thermal store that returns previously recovered heat.'],['Thermal efficiency','Net cycle work divided by heat supplied from outside.'],['Entropy generation','The net increase in entropy of the cyclic engine and its surroundings due to irreversible processes.'],['Carnot ceiling','The highest possible heat-engine efficiency between two specified reservoir temperatures.']]
}
] satisfies Guides
