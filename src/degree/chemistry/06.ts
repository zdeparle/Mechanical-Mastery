import figures from '../figures/chemistry/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Heat, enthalpy and calorimetry',
  question:'Two temperature records show the same rise. How could one reaction have released twice the heat of the other?',
  goals:['Apply a consistent sign convention to heat and work.','Recover a molar enthalpy from a calorimeter record.','Combine reaction data using the state-function property of enthalpy.'],
  needs:['Reaction extent and limiting reactants.','Multiplying a rate by a time or integrating a changing power.'],workshop:'11-04',
  onPaper: {
    after:"Build a reaction from known steps",
    title:"How much heat reaches the sink when the product boils?",
    ask:"At constant pressure, converting A at 300 K to liquid B at 300 K releases 65.0 kJ per mole of B. A closed batch starts with A at 300 K and ends with 0.250 mol of B as vapor at 400 K. At this pressure B boils at 350 K with molar vaporization enthalpy 25.0 kJ/mol. Use constant molar heat capacities of 80.0 J/(mol·K) for liquid and 40.0 for vapor. With only expansion work, can a 9.00 kJ heat sink absorb the net release?",
    steps:[
      {text:"Use a convenient path between the stated endpoints. First make liquid B at 300 K. This step contributes −65.0 kJ/mol to the change of the contents."},
      {text:"The product must absorb energy to warm, boil and warm again. Use the capacity for the phase present in each interval.",
        math:"\\Delta h_B=\\frac{80(50)+40(50)}{1000}+25=31.0\\ \\mathrm{kJ/mol}"},
      {text:"Combine the steps before multiplying by the batch amount. At constant pressure the net heat entering the contents equals the enthalpy change.",
        math:"q_p=0.250(-65.0+31.0)=-8.50\\ \\mathrm{kJ}"},
      {text:"The sink receives 8.50 kJ, leaving 0.50 kJ of spare capacity. A heat removal rate would require timing data."},
    ],
    verify:"The original reaction releases 16.25 kJ for this batch. The hot vapor carries 7.75 kJ above the liquid reference. Together that increase and the sink load account for the release.",
  },
  sections:[
    s('Draw the thermal boundary',
      t('Take a closed system with negligible changes in bulk kinetic and gravitational energy. Count heat entering it and work done on it as positive. The work integral below applies when pressure–volume work is the only work mode. Include other contributions separately if present. Heat and work transfer energy. Internal energy U describes a state. A system can reach the same final state by different combinations of heat and work.',String.raw`\Delta U=q+w_{\rm on},\qquad w_{\rm on}=-\int p_{\rm ext}\,dV`),
      t('For a constant external pressure, the integral is pressure times the signed change in volume. An expansion of 0.40 L against 90 kPa transfers 36 J out as work, so the work on the gas is −36 J. Reversing the volume change at the same pressure reverses that sign. Use 1 kPa·L = 1 J.'),
      t('For a closed system with only pressure–volume work at constant external pressure and initial and final pressures equal to that pressure, adding pΔV to ΔU removes the work term. Define enthalpy H = U + pV. Under these conditions the heat received is ΔH.',String.raw`q_p=\Delta H,\qquad q_V=\Delta U\ \text{at fixed volume with no other work}`),
      t('A negative reaction enthalpy describes an exothermic change at specified states. At constant pressure an isothermal reacting sample with only expansion work releases heat. An insulated assembly can warm while transferring no heat across its outer boundary. In a calorimeter balance, separate the reaction contribution from the sensible warming of the contents and vessel.')),
    s('Calibrate the surroundings',
      t('A heat capacity C has units J/K. A specific heat capacity c is heat capacity per unit mass. Over a small temperature interval with constant capacities and no phase change, add participating capacities before multiplying by the common rise.',String.raw`q_{\rm surroundings}=(m c+C_{\rm vessel})\Delta T`),
      t('For a well-insulated assembly, energy gained by the surroundings equals energy lost by the reaction after accounting for any external input. A calibration with measured electrical energy can determine the combined capacity. If that calibration includes liquid, do not add the same liquid again.'),
      t('Parts starting at different temperatures need separate signed changes. In an insulated mixing model with no reaction, phase change or work, take each heat capacity Cⱼ constant along the stated path. Energy gained by the cooler parts balances energy lost by the warmer ones.',String.raw`\sum_j C_j(T_f-T_j)=0,\qquad T_f=\frac{\sum_j C_j T_j}{\sum_j C_j}`),
      t('For capacities 40 and 60 J/K starting at 310 and 290 K respectively, the shared final temperature is 298 K. The warm part loses 480 J and the cool part gains 480 J. With separate electrical work entering, the signed sum would instead equal that input.'),
      t('At constant pressure, if the reaction enthalpy is effectively constant over the run, divide the signed reaction heat by the extent as the equation is written. For a rigid cell with no other work, the analogous calculation gives an internal-energy change per mole of extent. If two moles of a feed disappear per mole of reaction, the numerical enthalpy per mole of feed is half that per mole of reaction. Report the basis next to the sign.')),
    s('Build a reaction from known steps',
      t('Because enthalpy depends on state, inserting an intermediate state cannot change the sum of differences. Reverse a reaction and the sign reverses. Scale its coefficients and the associated enthalpy scales by the same factor.'),
      t('Standard formation enthalpies use a common reference for each element in its reference state. Multiply each species value by its signed coefficient. Distinguish vapor, liquid and solid entries even for the same formula.',String.raw`\Delta_r H^\circ=\sum_i \nu_i\Delta_f H_i^\circ`),
      t('Tabulated data require a stated temperature and reference conditions. If the final products are hotter, budget for sensible heating as well. A heat of reaction at one temperature alone cannot establish the final temperature.'))
  ],
  worked:[
    ex('Find the vessel contribution','A calibration supplies 840 J to a vessel and 80.0 g of liquid with c = 4.00 J/(g·K). Both warm 2.00 K. Assume no losses. Find the vessel heat capacity and the energy absorbed by the vessel.',[
      t('The combined capacity is 840/2.00 = 420 J/K. The liquid contributes 80.0 × 4.00 = 320 J/K.'),
      t('The vessel therefore contributes 100 J/K. At the measured rise it receives 200 J.')],
      'Liquid and vessel take 640 + 200 = 840 J.'),
    ex('Assign the sign','At constant pressure a reaction proceeds by 0.0200 mol extent and warms surroundings of capacity 500 J/K by 3.00 K. Assume no losses and only expansion work. What is the reaction enthalpy per mole of extent, including its sign?',[
      t('The surroundings gain 1500 J, so the reaction heat is −1500 J.'),
      t('Divide −1.50 kJ by 0.0200 mol extent. The molar reaction enthalpy is −75.0 kJ/mol.')],
      'Doubling the surroundings capacity at the same extent would halve the rise.'),
    ex('Eliminate an intermediate','At the same conditions A → B has enthalpy +30 kJ/mol and A → C has −45 kJ/mol. Find the enthalpy of B → C.',[
      t('Reverse the first reaction, making B → A worth −30 kJ/mol. Add A → C.'),
      t('A cancels. The total for B → C is −75 kJ/mol.')],
      'Following A → B → C gives +30 − 75 = −45 kJ/mol.')
  ],
  practice:[
    num('An isolated assembly has a combined surroundings capacity of 640 J/K. A reaction lowers the surroundings temperature by 1.50 K. Find the signed heat received by the reaction.','Reaction heat','J',960,1,'Find the surroundings heat before reversing the sign.',[
      t('With the bath and vessel included in the stated heat capacity, the surroundings exchange 640 × (−1.50) = −960 J. Isolation gives the reaction the opposite heat, +960 J.')],
      'A cooling bath can supply heat to an endothermic process.',[[-960,'This is the transfer into the surroundings.']]),
    decide('A rigid, closed reaction cell has no work mode other than possible pressure–volume work. Changes in bulk kinetic and gravitational energy are negligible. What equals its net heat input?',[
      ['Change in internal energy','The fixed volume removes boundary work.'],['Change in enthalpy','Pressure can change even at constant volume.'],['Zero regardless of the reaction','A rigid boundary can conduct heat.']],0,'Identify each work term in the first law.',[
      t('With no work, ΔU equals the net heat input. The change in pV may still be nonzero.')],
      'The conclusion follows from the selected boundary.'),
    num('A reaction at constant pressure advances by 0.0400 mol of extent and releases 2.60 kJ to its surroundings. With only pressure–volume work, find the signed molar reaction enthalpy for this interval.','Reaction enthalpy','kJ/mol',-65,.1,'Identify which way heat crosses the boundary of the reacting system.',[
      t('At constant pressure with only pressure–volume work, the enthalpy change equals the heat entering the system. Heat leaves, so the change is −2.60 kJ.'),
      t('Divide by the positive extent. The mean reaction enthalpy is −2.60/0.0400 = −65.0 kJ/mol.')],
      'Multiplying by the extent gives −2.60 kJ for the system, consistent with +2.60 kJ received by the surroundings.',[[65,'A positive sign would describe heat entering the reacting system. Here the surroundings gain heat.']]),
    num('For A + 2B → C, standard formation enthalpies in kJ/mol are A = −10, B = −30 and C = −95. Find the reaction value.','Standard reaction enthalpy','kJ/mol',-25,.01,'Subtract the entire reactant sum.',[
      t('The reactant sum is −10 − 60 = −70. The product minus reactant difference is −95 − (−70) = −25 kJ/mol.')],
      'Including B twice is essential.')
  ],
  assignment:assignment('Audit a calibration shortcut','In a simulated constant-pressure record the filled calorimeter takes 1250 J to rise 2.50 K. With the same fill and negligible capacity change, an extent of 0.0150 mol produces a 1.80 K rise. Assume an insulated assembly, no external energy input during the reaction run, only expansion work in that run and a reaction enthalpy effectively constant over the measured temperature interval. The vessel alone contributes 80 J/K.',
    ['Recover the total and liquid heat capacities.','Calculate the signed molar reaction enthalpy.','Quantify the bias from adding the vessel to the measured capacity again and discuss an outward heat leak during the reaction.'],
    [t('Calibration gives 1250/2.50 = 500 J/K for the filled unit and 420 J/K for the liquid.'),
     t('The surroundings gain 900 J. Divide −0.900 kJ by 0.0150 mol to get −60.0 kJ/mol.'),
     t('Counting the vessel twice gives 580 J/K, or −69.6 kJ/mol, 16% too large in magnitude. Now relax the insulation assumption for the reaction run alone. If L joules escape, the reaction has supplied the measured 900 J plus L. Its inferred heat is −(900 + L) J. Ignoring that loss makes the reported enthalpy less negative than it should be. For example, L = 90 J would imply −66.0 kJ/mol.')]),
  readings:[reading('OpenStax Chemistry 2e · Calorimetry','https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry','Identify which heat capacity a calibration actually measures.'),reading('OpenStax Chemistry 2e · Enthalpy','https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy','Check how changing the direction and scale of a reaction affects its enthalpy.')]
} satisfies Week
