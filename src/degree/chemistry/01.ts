import figures from '../figures/chemistry/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Moles, formulas and dimensional reasoning',
  question:'A filter catches 5.00 g of scale. How much calcium left the water, and which part of that answer depends on identifying the scale?',
  goals:['Distinguish mass, amount and number of entities.','Use a formula to convert between compound and element inventories.','Carry composition and purity through a mass balance.'],
  needs:['Ratios, scientific notation and conversions between grams and kilograms.'],workshop:'01-01',
  sections:[
    s('Name the thing you count',
      t('Start with a balance reading. It gives the mass of the deposit after you subtract the mass of the empty filter. The same mass could be a few large grains or thousands of small ones. A chemical inventory asks a different question. How many atoms, molecules or formula units do those grains contain?'),
      t('An amount n of one mole contains exactly 6.02214076 × 10²³ specified entities. Write the entity after mol in your working. One mole of oxygen molecules contains two moles of oxygen atoms. A crystal of an ionic salt extends through many ions, so count formula units in the lattice.',String.raw`N=nN_A,\qquad N_A=6.02214076\times10^{23}\ \mathrm{mol}^{-1}`),
      t('Molar mass M links these counts to a balance. A result in grams divided by grams per mole has units of moles. Use the atomic masses supplied with a problem and keep guard digits until you report the answer.',String.raw`n=\frac{m}{M},\qquad m=nM`)),
    s('Read the subscripts before reaching for a calculator',
      t('In calcium carbonate, CaCO₃, one calcium goes with one carbon and three oxygens. Using 40.08, 12.01 and 16.00 g/mol respectively gives 100.09 g per mole of formula units. Oxygen contributes 48.00 of those grams. Counting atoms alone would give oxygen three fifths of the total, a different fraction.'),
      t('A subscript after parentheses multiplies every element inside. For Mg(OH)₂ each mole of formula units contributes two moles each of O and H. An external coefficient multiplies the whole formula. You may change the amount in a balance without changing the composition of a particular compound. A molecular formula counts atoms in a molecule. An empirical formula gives their simplest whole-number ratio. For a pure molecular species, dividing its molar mass by the mass per mole of empirical units gives the integer multiplier, within measurement precision.',String.raw`M=\sum_i \nu_i M_i,\qquad w_i=\frac{\nu_i M_i}{M}`),
      t('The element mass fractions w sum to one because their numerators partition the formula mass. If they sum to 1.4, look for a group counted twice or a percentage entered as a fraction.')),
    s('Audit the sample boundary',
      t('The solids retained on a filter form a cake. A wet cake includes retained water, and dissolved material can remain with the solids after drying. A dried deposit can still include other solids. Report whether a composition is a fraction of the wet mass, dry mass or identified compound. Multiply successive fractions only when the denominator of each matches the numerator from the previous step.'),
      t('If f is the mass fraction of a particular compound, only f times the sample mass enters its mole calculation. If another compound contains the same element, add its contribution separately. For element i in compound j let νᵢⱼ count atoms per formula unit, fⱼ be the fraction of sample mass and Mⱼ the compound molar mass. The sum below yields moles of element i.',String.raw`n_i=m_{\rm sample}\sum_j\frac{f_j\nu_{ij}}{M_j}`),
      t('For a blend of just two dry solids, suppose A contains 30% X by mass and B contains 10%. The blend is 18% X. Let f be the fraction of the blend mass supplied by A. B must supply the remaining fraction 1 − f. The two contributions to the mass fraction of X add.',String.raw`0.30f+0.10(1-f)=0.18,\qquad f=\frac{0.18-0.10}{0.30-0.10}=0.40`),
      t('Check a 100 g basis. A supplies 0.30 × 40 = 12 g of X and B supplies 0.10 × 60 = 6 g. A reported mass fraction above 30% X would rule out this two-solid model. If both solids had the same X fraction, this measurement could never distinguish their proportions.'),
      t('Pure CaCO₃ would put 40.08/100.09 of the filter gain into calcium. Without identification this is a conditional estimate. A composition measurement or independent elemental analysis can test it. Changing how many decimal places you write cannot resolve that uncertainty.'))
  ],
  worked:[
    ex('An inventory of scale','Treat the entire 5.00 g gain as CaCO₃. Use M = 100.09 g/mol and M of calcium = 40.08 g/mol. Find the amount and calcium mass.',[
      t('Divide by the formula molar mass. This gives 5.00/100.09 ≈ 0.049955 mol of CaCO₃. Multiplying by the Avogadro constant would give about 3.01 × 10²² formula units. Each unit supplies one calcium.'),
      t('Multiply by 40.08 g/mol to find 2.0022 g. Report 0.0500 mol of CaCO₃ and 2.00 g of Ca.')],
      'About three fifths of the gain is carbon and oxygen together.'),
    ex('Recover an empirical formula','An oxide contains only 5.40 g Al and 4.80 g O. Use 27.0 and 16.0 g/mol. Find the simplest atomic ratio.',[
      t('The atom amounts are 0.200 mol Al and 0.300 mol O. Divide both by 0.200 to get 1 to 1.5.'),
      t('Multiply both by two for whole numbers. The empirical formula is Al₂O₃. The sample represents 0.100 mol of these units.')],
      'A molar mass of 102 g/mol gives 10.2 g back. The empirical ratio alone need not establish a molecular size.'),
    ex('Read a hydrate label','A crystal is written as AB·2H₂O. Assume the dry AB part contributes 144 g/mol and water 18 g/mol. How much dry AB is present in 9.00 g of pure crystals?',[
      t('Each mole carries 36 g of water and 144 g of AB for 180 g total. The AB mass fraction is 0.800.'),
      t('The crystals contain 7.20 g AB and 1.80 g of bound water on this formula basis.')],
      'Using the dry molar mass for the original crystals would overcount AB by 25%.')
  ],
  practice:[
    num('A 3.60 g sample of pure H₂O has M = 18.0 g/mol. Find the amount of hydrogen atoms.','Hydrogen atoms','mol',.4,.0005,'How many H atoms are in each molecule?',[
      t('Divide 3.60 by 18.0 for 0.200 mol water. Multiply by two to count H atoms, giving 0.400 mol.')],
      'The oxygen atom amount is half the hydrogen atom amount.',[[.2,'That counts water molecules. Each has two H atoms.']]),
    decide('Two clean solids have equal mass. A has twice the molar mass of B. How do their formula unit counts compare?',[
      ['A has twice as many.','A heavier formula unit uses up more of the fixed mass.'],['They have equal counts.','Equal masses would need equal molar masses for this.'],['A has half as many.','The common mass divided by twice the molar mass halves the count.']],2,'Compare m/M for the two samples.',[
      t('The ratio of counts is (m/M_A)/(m/M_B) = M_B/M_A = 1/2. The common Avogadro factor cancels.')],
      'In a fixed mass, larger units mean fewer units.'),
    num('Find M of Mg(OH)₂ using Mg = 24.3, O = 16.0 and H = 1.0 in g/mol.','Molar mass','g/mol',58.3,.05,'Distribute the 2 over OH.',[
      t('Add one Mg contribution and two OH contributions. The total is 24.3 + 2(16.0 + 1.0) = 58.3 g/mol.')],
      'Two oxygen atoms alone contribute 32.0 g/mol.',[[41.3,'This accounts for only one hydroxide group.']]),
    num('A 50.0 g dry solid contains 80.0% CaCO₃ by mass. The rest has no calcium. Use M = 100 g/mol for CaCO₃ and 40.0 g/mol for calcium. Find the calcium mass.','Calcium','g',16,.02,'First isolate the compound mass.',[
      t('The deposit contains 40.0 g CaCO₃. Its calcium fraction is 40.0/100, so 16.0 g is Ca.')],
      'The overall calcium fraction is 0.32.',[[20,'Account for the other solids before converting to calcium.']])
  ],
  assignment:assignment('Reconcile two filter records','A filter weighs 18.00 g empty, 26.00 g wet after use and 24.00 g after drying. The dry gain is 75.0% CaCO₃ by mass. The rest is calcium-free. Use 100.0 and 40.0 g/mol for CaCO₃ and Ca. Assume the filter itself keeps its original dry mass. Drying removes all retained water and no other material. No solids are lost during handling.',
    ['Report the mass of retained water, dry gain and carbonate compound.','Find the calcium mass and its fraction of the wet gain.','A second record claims 2.40 g Ca. Identify a calculation that could explain the disagreement and a measurement that could settle it.'],
    [t('The wet gain is 8.00 g and the dry gain 6.00 g, leaving 2.00 g of water. Three quarters of 6.00 is 4.50 g CaCO₃.'),
     t('The amount of calcium is 0.0450 mol. Its mass is 1.80 g, or 22.5% of the wet gain. The dry residue also contains 2.70 g carbon and oxygen from the carbonate, plus 1.50 g other solids.'),
     t('Treating all 6.00 g as carbonate gives 2.40 g Ca. Applying the 75.0% dry-basis fraction directly to the 8.00 g wet gain also gives 8.00(0.750)(40.0/100.0) = 2.40 g. The duplicate result makes the numerical answer alone inconclusive. An independent calcium assay tests the mass, while the worksheet is needed to tell which error occurred.')]),
  readings:[reading('OpenStax Chemistry 2e · Chemical formulas','https://openstax.org/books/chemistry-2e/pages/2-4-chemical-formulas','Compare molecular and empirical formulas. Identify the meaning of a subscript outside parentheses.'),reading('OpenStax Chemistry 2e · Formula mass and the mole concept','https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept','Write the entity beside each conversion in a mass-to-count example.')]
} satisfies Week
