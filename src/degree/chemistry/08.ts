import figures from '../figures/chemistry/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Solutions and concentration',
  question:'A cooling loop loses water but keeps its dissolved salt. How does the reported concentration change, and what would you need to estimate the freezing point?',
  goals:['Distinguish solution volume, solution mass and solvent mass as denominators.','Close a dissolved-species balance across dilution or withdrawal.','Estimate ideal freezing-point depression and identify its limits.'],
  needs:['Moles, mass fractions and density.','Absolute temperature versus temperature change.'],workshop:'10-02',
  sections:[
    s('Pick a denominator',
      t('A concentration report needs a numerator, a denominator and a species name. Molarity c counts solute moles per litre of final solution. Molality b counts solute moles per kilogram of solvent. The solute mass fraction w uses total solution mass.',String.raw`c=\frac{n_s}{V_{\rm solution}},\qquad b=\frac{n_s}{m_{\rm solvent}},\qquad w=\frac{m_s}{m_{\rm solution}}`),
      t('Volumes change with temperature and can depart from additivity on mixing. For a single liquid phase with fixed solute and solvent masses, thermal expansion can lower molarity while molality stays fixed. A closed vessel with a vapor space still needs a phase check because some solvent can leave the liquid. Converting mass fraction to molarity needs the solution density at the stated temperature.'),
      t('Take a basis of one litre. Its mass is density times that volume. Multiply by w and divide by molar mass. With density in g/L and M in g/mol, the result is in mol/L.',String.raw`c=\frac{w\rho_{\rm solution}}{M_s}`)),
    s('Follow the solute',
      t('Dilution with pure solvent keeps the solute amount fixed if it neither reacts nor escapes. The amount before and after is cV. Use the final solution volume, measured or supplied, in the second product.',String.raw`c_iV_i=c_fV_f`),
      t('Evaporation of pure solvent raises molarity if the solution volume falls while all solute stays dissolved. Withdrawing a sample from a well-mixed vessel removes both solvent and solute in the same proportion. Concentration immediately after such a withdrawal stays unchanged. Replacing the withdrawal with pure solvent then lowers it.'),
      t('Take a well-mixed tank at fixed temperature. Replace a fraction f of the liquid with the same volume of a feed at concentration cᵢₙ. Assume additive volumes, unchanged total volume after replacement, no reaction and no other loss. The departing liquid has the concentration just before that withdrawal. Remix before repeating.',String.raw`c_{\rm next}=(1-f)c+fc_{\rm in},\qquad c_{\rm next}-c_{\rm in}=(1-f)(c-c_{\rm in})`),
      t('Each exchange reduces the difference from the feed concentration by the same fraction. If the tank and the feed start at the same concentration, no number of exchanges can change that concentration.'),
      t('A deposit changes the inventory again. Track dissolved solute, precipitate and discharge separately. Conductivity can help monitor a trend but needs calibration for the mixture and temperature.')),
    s('Count dissolved particles',
      t('At the equilibrium freezing point, transferring a little solvent between liquid and solid has no preferred direction. This balance is expressed by equal solvent chemical potentials in the two phases. Chemical potential measures the change in Gibbs energy per mole added at fixed temperature, pressure and amounts of the other species. Week 12 develops the energy argument. In an ideal dilute solution, mixing lowers this quantity for the liquid solvent. If the solid is pure solvent, the balance is restored at a lower temperature. For a dilute solution with pure solid solvent forming, a first estimate of the positive freezing-point depression uses the solvent constant Kf and an effective particle factor i.',String.raw`T_{\rm pure}-T_{\rm solution}\simeq i K_f b`),
      t('For a solute that neither ionizes nor clusters into larger particles, i is near one in the dilute limit. An ideal salt giving two independent ions per formula unit approaches two. Ion interactions and incomplete dissociation can reduce the observed value.'),
      t('Concentrated coolants require measured phase behavior. A linear dilute estimate says little about viscosity, corrosion or the fraction that freezes as temperature falls. Keep those design criteria separate.'))
  ],
  worked:[
    ex('Translate a mass label','A model binary solution is 5.00% solute by mass with density 1.04 g/mL. Solute M = 52.0 g/mol. Find c and b.',[
      t('One litre weighs 1040 g and contains 52.0 g solute or 1.00 mol. Its molarity is 1.00 mol/L.'),
      t('Solvent mass is 1040 − 52.0 = 988 g. Divide by 0.988 kg to get 1.012 mol/kg.')],
      'The two numerical values are close because the solvent mass per litre happens to be close to a kilogram.'),
    ex('Distinguish two losses','A loop of aqueous solution starts at 10.0 L and 0.020 mol/L and ends at 8.00 L, with both volumes measured at the same temperature. Compare the final molarity after pure water loss with that after a well-mixed liquid leak. Assume no reaction or deposition.',[
      t('The initial inventory is 0.200 mol. Pure water loss leaves all of it, so the new concentration is 0.0250 mol/L.'),
      t('A mixed leak removes 2.00 × 0.020 = 0.040 mol. The remaining 0.160 mol in 8.00 L is still 0.0200 mol/L.')],
      'A level reading alone cannot distinguish these losses.'),
    ex('Interpret a measured shift','At b = 0.100 mol/kg, a solution lowers the freezing point by 0.335 K. Use Kf = 1.86 K·kg/mol. Infer the effective factor.',[
      t('The ideal one-particle shift is 1.86 × 0.100 = 0.186 K.'),
      t('The effective factor is 0.335/0.186 = 1.80. A fully independent pair would give 0.372 K.')],
      'The measured shift alone cannot identify the cause of the departure.')
  ],
  practice:[
    num('A final solution volume of 250 mL contains 15.0 mmol solute. Find molarity.','Molarity','mol/L',.06,.0001,'Convert both milli-prefixed quantities together.',[
      t('Divide 0.0150 mol by 0.250 L for 0.0600 mol/L.')],
      'The same concentration is 60.0 mmol/L.'),
    num('A binary solution contains 0.400 mol solute of molar mass 50 g/mol. Total solution mass is 520 g. Find molality.','Molality','mol/kg',.8,.001,'Subtract solute mass from solution mass.',[
      t('Solute mass is 20 g. Divide 0.400 mol by 0.500 kg solvent to obtain 0.800 mol/kg.')],
      'Using the total 0.520 kg would give too small a value.'),
    decide('A well-mixed 12 L tank loses 3 L as a representative liquid sample. No replacement occurs. What happens to the remaining molarity?',[
      ['It stays the same.','The solute and volume fractions removed match.'],['It increases by one third.','That would require pure solvent loss.'],['It falls by one quarter.','The solute amount falls by a quarter, as does the volume.']],0,'Compare the fraction of moles left with the fraction of volume left.',[
      t('Both factors equal 9/12. They cancel in the concentration ratio.')],
      'Total inventory and concentration respond differently.'),
    num('Use the dilute model with i = 1.5, Kf = 1.86 K·kg/mol and b = 0.200 mol/kg. Find the positive freezing-point depression.','Temperature drop','ΔK',.558,.001,'Multiply the three factors.',[
      t('The shift is 1.5 × 1.86 × 0.200 = 0.558 K.')],
      'Subtract this positive drop from the pure solvent freezing temperature.')
  ],
  assignment:assignment('Diagnose a loss from two readings','A loop starts with 20.0 L at 0.100 mol/L and finishes at 16.0 L and 0.1125 mol/L. Assume a well-mixed leak occurred first and then pure solvent evaporated. There was no reaction, replenishment or precipitation. Treat volume losses as additive at one reference temperature, and assume each withdrawal is representative of the whole solution at that instant.',
    ['Find the moles lost and infer each volume loss.','Predict concentration after restoring the initial volume with pure solvent.','Test whether reversing the sequence could explain the same readings.'],
    [t('Initial and final inventories are 2.00 and 1.80 mol. Losing 0.200 mol at 0.100 mol/L takes a 2.00 L leak. The remaining 2.00 L volume loss is evaporation.'),
     t('After pure solvent restores 20.0 L, the 1.80 mol gives 0.0900 mol/L.'),
     t('If evaporation came first, the liquid at the leak would have the final concentration. The leak would be 0.200/0.1125 = 1.778 L and evaporation 2.222 L. Immediately after the first loss the two histories predict different readings. With leakage first, the intermediate concentration stays 0.100 mol/L. With evaporation first, it rises to 0.1125 mol/L before any leakage. An intermediate sample could distinguish the histories, while the two endpoint readings alone cannot.')]),
  readings:[reading('OpenStax Chemistry 2e · Molarity','https://openstax.org/books/chemistry-2e/pages/3-3-molarity','Track the conserved amount through a dilution calculation.'),reading('OpenStax Chemistry 2e · Colligative properties','https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties','Identify where the mass of solvent and effective particle count enter a prediction.')]
} satisfies Week
