import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  id:'06', title:'Heat, enthalpy and calorimetry',
  question:'Two temperature records show the same rise. How could one reaction have released twice the heat of the other?',
  goals:['Apply a consistent sign convention to heat and work.','Recover a molar enthalpy from a calorimeter record.','Combine reaction data using the state-function property of enthalpy.'],
  needs:['Reaction extent and limiting reactants.','Multiplying a rate by a time or integrating a changing power.'],workshop:'11-04',
  sections:[
    s('Draw the thermal boundary',
      t('Call the reacting material the system. Count heat entering it as positive, and work done on it as positive. Heat and work transfer energy. Internal energy U describes a state. A system can reach the same final state by different combinations of heat and work.',String.raw`\Delta U=q+w_{\rm on},\qquad w_{\rm on}=-\int p_{\rm ext}\,dV`),
      t('For a closed system with only pressure–volume work at constant external pressure and initial and final pressures equal to that pressure, adding pΔV to ΔU removes the work term. Define enthalpy H = U + pV. Under these conditions the heat received is ΔH.',String.raw`q_p=\Delta H,\qquad q_V=\Delta U\ \text{at fixed volume with no other work}`),
      t('During an exothermic reaction the system loses heat. A thermally isolated assembly can still show a warmer liquid and container because energy has moved across the boundary of the reacting system.')),
    s('Calibrate the surroundings',
      t('A heat capacity C has units J/K. A specific heat capacity c is heat capacity per unit mass. Over a small temperature interval with constant capacities and no phase change, add participating capacities before multiplying by the common rise.',String.raw`q_{\rm surroundings}=(m c+C_{\rm vessel})\Delta T`),
      t('For a well-insulated assembly, energy gained by the surroundings equals energy lost by the reaction after accounting for any external input. A calibration with measured electrical energy can determine the combined capacity. If that calibration includes liquid, do not add the same liquid again.'),
      t('Divide reaction heat by the extent as the equation is written. If two moles of a feed disappear per mole of reaction, the numerical enthalpy per mole of feed is half that per mole of reaction. Report the basis next to the sign.')),
    s('Build a reaction from known steps',
      t('Because enthalpy depends on state, inserting an intermediate state cannot change the sum of differences. Reverse a reaction and the sign reverses. Scale its coefficients and the associated enthalpy scales by the same factor.'),
      t('Standard formation enthalpies use a common reference for each element in its reference state. Multiply each species value by its signed coefficient. Distinguish vapor, liquid and solid entries even for the same formula.',String.raw`\Delta_r H^\circ=\sum_i \nu_i\Delta_f H_i^\circ`),
      t('Tabulated data require a stated temperature and reference conditions. If the final products are hotter, budget for sensible heating as well. A heat of reaction at one temperature alone cannot establish the final temperature.'))
  ],
  worked:[
    ex('Find the vessel contribution','A calibration supplies 840 J to a vessel and 80.0 g of liquid with c = 4.00 J/(g·K). Both warm 2.00 K. Assume no losses.',[
      t('The combined capacity is 840/2.00 = 420 J/K. The liquid contributes 80.0 × 4.00 = 320 J/K.'),
      t('The vessel therefore contributes 100 J/K. At the measured rise it receives 200 J.')],
      'Liquid and vessel take 640 + 200 = 840 J.'),
    ex('Assign the sign','At constant pressure a reaction proceeds by 0.0200 mol extent and warms surroundings of capacity 500 J/K by 3.00 K. Assume no losses and only expansion work.',[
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
      t('The surroundings lose 640 × 1.50 = 960 J. The reaction receives +960 J.')],
      'A cooling bath can supply heat to an endothermic process.',[[-960,'This is the transfer into the surroundings.']]),
    decide('A rigid, closed reaction cell has no shaft or electrical work and negligible changes of bulk motion and height. What equals its net heat input?',[
      ['Change in internal energy','The fixed volume removes boundary work.'],['Always the change in enthalpy','Pressure can change even at constant volume.'],['Zero because the cell is rigid','A rigid boundary can conduct heat.']],0,'Identify each work term in the first law.',[
      t('With no work, ΔU equals the net heat input. The change in pV may still be nonzero.')],
      'The conclusion follows from the selected boundary.'),
    num('At constant pressure with only expansion work, 0.0400 mol extent releases 2.40 kJ to the surroundings. Find signed molar reaction enthalpy.','Reaction enthalpy','kJ/mol',-60,.1,'Heat released carries a negative system sign.',[
      t('Compute −2.40/0.0400 = −60.0 kJ per mole extent.')],
      'Multiply by extent to return to −2.40 kJ.'),
    num('For A + 2B → C, standard formation enthalpies in kJ/mol are A = −10, B = −30 and C = −95. Find the reaction value.','Standard reaction enthalpy','kJ/mol',-25,.01,'Subtract the entire reactant sum.',[
      t('The reactant sum is −10 − 60 = −70. The product minus reactant difference is −95 − (−70) = −25 kJ/mol.')],
      'Including B twice is essential.')
  ],
  assignment:assignment('Audit a calibration shortcut','In a simulated constant-pressure record the filled calorimeter takes 1250 J to rise 2.50 K. With the same fill and negligible capacity change, an extent of 0.0150 mol produces a 1.80 K rise. Assume an insulated assembly and only expansion work during reaction. The vessel alone contributes 80 J/K.',
    ['Recover the total and liquid heat capacities.','Calculate the signed molar reaction enthalpy.','Quantify the bias from adding the vessel to the measured capacity again and discuss an outward heat leak during the reaction.'],
    [t('Calibration gives 1250/2.50 = 500 J/K for the filled unit and 420 J/K for the liquid.'),
     t('The surroundings gain 900 J. Divide −0.900 kJ by 0.0150 mol to get −60.0 kJ/mol.'),
     t('Counting the vessel twice gives 580 J/K, or −69.6 kJ/mol, 16% too large in magnitude. An unmeasured outward loss during the exothermic run alone would instead reduce the observed rise and underestimate the magnitude.')]),
  readings:[reading('OpenStax Chemistry 2e · Calorimetry','https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry','Identify which heat capacity a calibration actually measures.'),reading('OpenStax Chemistry 2e · Enthalpy','https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy','Check how changing the direction and scale of a reaction affects its enthalpy.')]
} satisfies Week
