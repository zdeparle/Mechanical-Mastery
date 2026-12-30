import figures from '../figures/chemistry/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Gases and partial pressures',
  question:'A damp gas sample has the expected total pressure. Is there enough dry gas in the chamber to meet the inventory target?',
  goals:['Use absolute temperature and absolute pressure in the gas law.','Compute partial pressures and dry composition.','Recognize when condensation or a real-gas correction matters.'],
  needs:['Moles and mole fractions.','Conversion between Celsius and kelvin.'],workshop:'09-01',
  sections:[
    s('Choose a consistent gas constant',
      t('In a dilute gas the molecules occupy little of the container and interact weakly except during collisions. At fixed volume and temperature, doubling their number doubles the ideal pressure. At fixed amount and volume, pressure scales with absolute temperature.',String.raw`pV=nRT,\qquad T/\mathrm{K}=t/{}^\circ\mathrm{C}+273.15`),
      t('Use R = 8.314 J/(mol·K). One pascal times one cubic metre is one joule. A kilopascal times one litre is also one joule. Swapping just one member of either pair introduces a factor of a thousand.'),
      t('A vented gauge measures gas pressure minus local atmospheric pressure. Add the signed reading to the recorded ambient pressure to recover absolute pressure. A negative gauge reading means the gas is below ambient pressure. A gauge reading of zero describes gas at ambient pressure.')),
    s('Share a volume',
      t('Ideal components in a mixture each occupy the full volume. Define a partial pressure by asking what pressure that component alone would exert there at the same temperature. Summing those pressures gives the total. For one component with fixed amount, pᵢV/T stays constant. When an inert component enters, check which boundary is fixed. A movable wall at fixed pressure and temperature must admit a larger gas volume. A rigid wall cannot.',String.raw`p_i=\frac{n_iRT}{V}=y_i p,\qquad y_i=\frac{n_i}{\sum_jn_j},\qquad \sum_i p_i=p`),
      t('An ideal gas sample’s density can reveal its composition. Write ρ = m/V and define the mixture molar mass as total mass divided by total moles. Substitute the gas law for n/V. The weights on the pure molar masses are mole fractions.',String.raw`\overline M=\frac{m}{n}=\frac{\rho RT}{p}=\sum_i y_i M_i`),
      t('For example, take gas density 1.20 g/L at 300 K and 99.768 kPa absolute. With R = 8.314 kPa·L/(mol·K) the gas occupies 25.0 L per mole. Its mean molar mass is 30.0 g/mol. It can be a mixture of gases at 28 and 36 g/mol, but it cannot consist only of gases lighter than 30.0 g/mol.'),
      t('If a gas is saturated over pure liquid water at equilibrium, use the water vapor pressure at that temperature as its water contribution under the ideal approximation. For an unsaturated sample, use a measured partial pressure or multiply the saturation pressure at the sample temperature by relative humidity expressed as a fraction. For example, 60% relative humidity with a saturation pressure of 4.0 kPa gives 2.4 kPa of water vapor.'),
      t('A dry analysis removes water from the denominator. If a sensor reports 20% oxygen on a dry basis, apply that fraction to the dry partial pressure. The oxygen pressure is smaller than 20% of the wet total when water is present.')),
    s('Know what changes with temperature',
      t('For fixed volume and fixed gas amounts, every ideal partial pressure scales with absolute temperature. If cooling takes the calculated vapor pressure above the saturation pressure at the new temperature, some water condenses. Recalculate the vapor inventory using the saturation limit.'),
      t('For a homogeneous real gas, tabulated compressibility Z gives a useful correction. At the same measured absolute pressure, gas volume and temperature, divide the ideal amount by Z. If an ideal calculation gives 0.520 mol while the supplied Z is 1.04, the corrected estimate is 0.500 mol. The correction can go the other way when Z is below one.',String.raw`Z=\frac{pV}{nRT},\qquad n=\frac{pV}{ZRT}`),
      t('The appropriate Z depends on state and composition. A single value for a vapor cannot describe the mass stored in a separate liquid phase. State the phase and data source with any corrected estimate.'))
  ],
  worked:[
    ex('Account for a pressure reference','A simulated record gives 35 kPa gauge, 98 kPa ambient, 5.00 L gas volume and 300 K. Find ideal amount.',[
      t('Add pressures to get 133 kPa absolute. Use the kPa·L form of R.'),
      t('The amount is 133 × 5.00/(8.314 × 300) = 0.2666 mol.')],
      'A calculation based only on 35 kPa misses even the gas that would be present at ambient pressure.'),
    ex('Correct a wet reading','A mixture at 100 kPa absolute contains water vapor at 4.0 kPa. Oxygen is 21.0 mol% of the dry gas. Find its wet partial pressure and wet fraction.',[
      t('Dry gas contributes 96.0 kPa. Oxygen contributes 0.210 × 96.0 = 20.16 kPa.'),
      t('Divide by the wet total to get 0.2016 or 20.16% on a wet basis.')],
      'The dry fraction must exceed the wet fraction when the amount of oxygen stays fixed.'),
    ex('Check a cooling calculation','Water vapor is initially the only water in a sealed, rigid ideal-gas chamber. It contributes 5.0 kPa at 320 K. At 280 K its saturation limit is supplied as 1.0 kPa. Assume equilibrium and negligible liquid volume. Does all water stay in the gas?',[
      t('At unchanged vapor amount the new partial pressure would be 5.0 × 280/320 = 4.375 kPa. This exceeds the limit.'),
      t('At the new temperature and volume only 1.0/4.375 = 22.9% of the initial vapor can remain. The balance condenses.')],
      'The comparison uses two pressures evaluated at the same final temperature.')
  ],
  practice:[
    num('An ideal gas occupies 12.471 L at 300 K and 100 kPa absolute. Take R = 8.314 J/(mol·K). Find n.','Amount','mol',.5,.0005,'Pair litres with kilopascals.',[
      t('Use 1 kPa·L = 1000 Pa × 0.001 m³ = 1 J. Hence pV = 1247.1 J. Divide by RT = 2494.2 J/mol to obtain 0.500 mol.')],
      'The implied molar volume is about 25 L/mol.'),
    num('A gauge reads −15 kPa relative to a local atmosphere of 96 kPa. Find absolute pressure.','Absolute pressure','kPa',81,.05,'Add the signed difference to the reference.',[
      t('The absolute pressure is 96 + (−15) = 81 kPa. Taking the magnitude of the gauge reading first would erase the direction of the pressure difference.')],
      'It is positive and below ambient.',[[111,'The gauge reading is negative.']]),
    decide('A rigid, sealed ideal gas mixture is warmed without reaction or phase change. What stays constant?',[
      ['Each partial pressure','The absolute temperature changed at fixed volume.'],['Each mole fraction','All component amounts are fixed.'],['The total pressure','The component pressures increase together.']],1,'Write each mole fraction as a ratio of amounts.',[
      t('The numerator and denominator in each mole fraction remain fixed. Partial pressures increase in proportion to T.')],
      'Their pressure ratios are unchanged.'),
    num('An ideal gas mixture at 105 kPa absolute has water partial pressure 5 kPa. A tracer is 8.0 mol% of the dry gas. Find the tracer pressure.','Tracer pressure','kPa',8,.01,'Remove the water contribution first.',[
      t('Dry gas pressure is 100 kPa. Multiply by the dry fraction 0.08 to obtain 8.0 kPa.')],
      'The wet mole fraction is 8/105.',[[8.4,'The given fraction applies only to dry gas.']])
  ],
  assignment:assignment('Close a two-temperature inventory','A model rigid cell holds 10.0 L of ideal gas at 300 K and 103 kPa absolute. Water contributes 3.0 kPa. All water starts in the gas. The sealed cell cools to equilibrium at 270 K, where the supplied water-vapor limit over the condensed phase is 0.50 kPa. Neglect condensed volume, leaks and dissolution of the dry gas. Use R = 8.314 J/(mol·K).',
    ['Find the initial amount of dry gas and of water vapor.','Predict both final partial pressures and the amount of water removed from the gas phase.','Compare the final total to the prediction that keeps every molecule in the gas.'],
    [t('Dry gas accounts for 100 kPa. Its amount is 1000/2494.2 = 0.4009 mol. Water starts at 30.0/2494.2 = 0.01203 mol.'),
     t('Dry pressure falls to 90.0 kPa. Water would reach 2.70 kPa if all stayed gaseous, so the limit of 0.50 kPa applies. Water left in the gas is 5/(8.314 × 270) = 0.00223 mol. Subtract the final vapor amount from the initial one to find 0.00980 mol in the condensed phase. This water remains inside the cell.'),
     t('The total is 90.5 kPa. Scaling the entire initial pressure by 0.9 would give 92.7 kPa. The 2.2 kPa difference is exactly the excess water contribution.')]),
  readings:[reading('OpenStax Chemistry 2e · Ideal gas law','https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law','Check how pressure and volume units determine the choice of R.'),reading('OpenStax Chemistry 2e · Mixtures and reactions','https://openstax.org/books/chemistry-2e/pages/9-3-stoichiometry-of-gaseous-substances-mixtures-and-reactions','Follow the water correction in a gas collected over liquid.')]
} satisfies Week
