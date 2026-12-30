import figures from '../figures/chemistry/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Acids, bases and solubility',
  question:'A deposit appears after two clear streams mix. Can the final pH alone explain what formed?',
  goals:['Convert between pH and hydronium activity.','Use a mass balance and equilibrium constant for a weak acid or buffer.','Compare an ion product with a solubility product after mixing.'],
  needs:['Equilibrium constants and feasible concentrations.','Base-ten logarithms.'],
  sections:[
    s('Make the logarithm dimensionless',
      t('A Brønsted acid donates a proton and a base accepts one. When HA gives a proton to water, it forms hydronium and the conjugate base A⁻. Chemical activity measures how a species participates in equilibrium relative to a reference state.'),
      t('pH is the negative base-ten logarithm of hydrogen ion activity. Use hydronium as its aqueous representation. For the dilute problems here, approximate activity by molar concentration divided by 1 mol/L. A drop of one pH unit means a tenfold rise in this activity.',String.raw`\mathrm{pH}=-\log_{10}a_{\mathrm{H_3O^+}},\qquad K_w=a_{\mathrm{H_3O^+}}a_{\mathrm{OH^-}}`),
      t('At 25 °C take Kw = 10⁻¹⁴. Equal hydronium and hydroxide activities then give neutral pH 7. The water equilibrium constant varies with temperature. At very low added acid levels, water itself supplies a significant share of the ions.')),
    s('Distinguish amount from strength',
      t('For a weak monoprotic acid with initial concentration C and no added conjugate base, a dissociation x leaves C − x undissociated. Neglect water ionization when the acid contribution dominates. With numerical concentrations referenced to 1 mol/L, solve the quadratic or check a small-x estimate.',String.raw`K_a=\frac{x^2}{C-x},\qquad x=\frac{-K_a+\sqrt{K_a^2+4K_a C}}{2}`),
      t('A solution containing appreciable amounts of both HA and A⁻ resists a small acid or base input. Write Kₐ as the product of hydronium and A⁻ activities divided by the HA activity. Solving for hydronium and taking the negative base-ten logarithm gives the ratio formula, where pKₐ = −log₁₀ Kₐ. If a strong acid is added, first account for the amount of conjugate base consumed. Check that both components remain.',String.raw`\mathrm{pH}=\mathrm{p}K_a+\log_{10}\frac{a_{\mathrm{A^-}}}{a_{\mathrm{HA}}}`),
      t('Doubling both buffer components can leave pH nearly unchanged while increasing the amount of added acid needed for a given shift. At fixed composition ratio a larger inventory gives more capacity. For example, begin with 10 mmol each of HA and A⁻ in a common volume. If 1 mmol of strong acid converts 1 mmol of A⁻ into HA, the ratio falls to 9/11 and pH falls by about 0.087 in the dilute approximation. Starting with 20 mmol of each would give 19/21 and a smaller drop of about 0.043.')),
    s('Account for saturation',
      t('For an idealized salt MX₂ dissolving into one M²⁺ and two X⁻, the ion product includes the square of the anion activity. Compute the activities after mixing and dilution before deciding whether precipitation is favored.',String.raw`Q_{\rm sp}=a_{\mathrm{M^{2+}}}\,a_{\mathrm{X^-}}^2`),
      t('Above Ksp the solution is supersaturated. Precipitation is thermodynamically favored, but nucleation may take time. Below Ksp a present solid can dissolve. If it disappears, the solution need not reach saturation.'),
      t('For a supersaturated MX₂ solution at fixed volume, let u and v be the initial free concentrations of M²⁺ and X⁻ after mixing. If x moles of MX₂ precipitate per litre, the solid removes two moles of X⁻ for each mole of M²⁺. Assume ideal dilute behavior and no other reactions. Use the standard concentration c° = 1 mol/L.',String.raw`Q_{\rm sp}(x)=\frac{u-x}{c^\circ}\left(\frac{v-2x}{c^\circ}\right)^2,\qquad 0\le x\le\min(u,v/2)`),
      t('Each factor decreases until a free ion runs out. For a positive Ksp below the starting product, only one point in this interval can give Qsp = Ksp. A polynomial root outside the interval would require a negative inventory. Convert mmol/L to mol/L before using a numerical standard of one.'),
      t('Acid–base reactions can change how much of a measured total is actually present as the reacting ion. Carbonate and bicarbonate are different species. Predicting a scale deposit from total carbon alone ignores that partition and any complexation with metals.'))
  ],
  worked:[
    ex('Compare two readings','A calibrated probe reads pH 6.8 before a change and 5.3 afterward. By what factor has hydronium activity changed?',[
      t('The lower pH means higher hydronium activity. Put the later activity in the numerator.',String.raw`\frac{a_2}{a_1}=\frac{10^{-5.3}}{10^{-6.8}}`),
      t('Subtract the exponents to obtain 10 raised to 1.5, about 31.6.')],
      'This change lies between tenfold and a hundredfold.'),
    ex('Check a weak-acid approximation','A monoprotic acid starts at 0.100 mol/L with no added conjugate base and Kₐ = 1.00 × 10⁻⁵. Use ideal activities and neglect water autoionization. Compare the pH from the small-dissociation approximation with the positive quadratic root.',[
      t('Use concentrations as numerical values in mol/L. Dissociation produces x of each ion and leaves C − x of acid, so x² = Kₐ(C − x). Replacing C − x by C gives x ≈ √(KₐC) = 0.00100, or 1.00% of C.'),
      t('Keeping C − x gives x = (√(Kₐ² + 4KₐC) − Kₐ)/2 ≈ 0.0009950. The other root is negative and cannot represent a concentration. Taking −log₁₀ x gives pH 3.002, close to 3.000 from the approximation.')],
      'The approximation overstates dissociation slightly. It therefore puts the pH a little too low, as the two results show.'),
    ex('Account for unequal ion counts','For MX₂ with Ksp = 4.00 × 10⁻¹², find its molar solubility in pure water. Assume excess solid and no other reactions.',[
      t('Assume ideal dilute behavior. Write s for the numerical solubility in mol/L relative to a 1 mol/L standard state. Each formula unit releases one metal ion and two counterions, giving Ksp = s(2s)² = 4s³.'),
      t('Divide by four and take the cube root. The solubility is 1.00 × 10⁻⁴ mol/L.')],
      'At this solubility, the two ion concentrations are 0.000100 and 0.000200 mol/L. The product of the first and the square of the second, each relative to 1 mol/L, is 4.00 × 10⁻¹².')
  ],
  practice:[
    num('A dilute aqueous solution has hydronium activity 2.50 × 10⁻⁴. Find pH.','pH','pH',-Math.log10(2.5e-4),.003,'Use a base-ten logarithm.',[
      t('The negative logarithm gives 4 − log₁₀(2.5) = 3.602.')],
      'An activity between 10⁻⁴ and 10⁻³ corresponds to pH between 3 and 4.'),
    num('A buffer has pKa = 5.00 and equilibrium conjugate-base to acid activity ratio 4.00. Find pH.','pH','pH',5+Math.log10(4),.003,'Add the log of the ratio to pKa.',[
      t('The ratio contributes log₁₀4 = 0.602, giving pH 5.602.')],
      'A base-rich buffer has pH above pKa in this model.'),
    decide('Immediately after mixing, a salt has Qsp greater than Ksp. Use a closed ideal solution at fixed temperature and volume, with no competing reactions. Which conclusion is warranted?',[
      ['Visible crystals appear as soon as mixing ends.','The time to nucleate is a kinetic matter.'],['The solution lies below saturation.','Compare the ion product with its saturation value again.'],['Precipitation is thermodynamically favored.','The ion product exceeds its equilibrium value. Precipitation can reduce it toward Ksp, but the inequality gives no onset time.']],2,'Distinguish favorability from rate.',[
      t('In a closed mixture with no competing reactions, forming solid consumes free ions and lowers their activity product toward Ksp. Supersaturation makes this direction favorable. Ksp alone supplies no timescale.')],
      'Observed induction times can differ between surfaces.'),
    num('A 1-to-1 salt MX has Ksp = 9.00 × 10⁻¹⁰. Excess solid equilibrates with pure water. Assume ideal behavior and no other reactions. Find molar solubility.','Solubility','mol/L',3e-5,2e-8,'The two ion concentrations are equal.',[
      t('Each mole of MX releases a mole of each ion. For ideal solutions both activities equal s divided by 1 mol/L. Taking the positive square root of 9.00 × 10⁻¹⁰ gives s = 0.0000300 mol/L.')],
      'Both ions are released in equal amounts.')
  ],
  assignment:assignment('Screen a mixing junction','Two equal-volume streams contain 0.600 mmol/L M⁺ in one and 0.400 mmol/L X⁻ in the other, with nonreacting counterions. Their 1-to-1 salt has Ksp = 2.00 × 10⁻⁸. Take additive volumes and ideal activities. Assume no other reactions and sufficient time for equilibrium.',
    ['Compute the ion product immediately after mixing.','Find the amount precipitated per litre and final free concentrations.','Identify one limitation of applying the calculation to a field deposit.'],
    [t('Mixing halves the concentrations to 0.300 and 0.200 mmol/L. The product is 6.00 × 10⁻⁸, three times Ksp.'),
     t('Let x be the precipitated amount in mmol/L of mixture. Each numerical mmol/L concentration contributes a factor 10⁻³ when divided by the 1 mol/L standard. Hence 10⁻⁶(0.300 − x)(0.200 − x) = 2.00 × 10⁻⁸. Divide by 10⁻⁶ to obtain (0.300 − x)(0.200 − x) = 0.0200. The roots are 0.100 and 0.400 mmol/L. At most 0.200 mmol/L can precipitate because each formula unit consumes one X⁻. Only 0.100 mmol/L is feasible.'),
     t('Free M⁺ and X⁻ are 0.200 and 0.100 mmol/L. Their product in molar units is 2.00 × 10⁻⁸. A field prediction also needs free-ion speciation and a residence time long enough for precipitation.')]),
  readings:[reading('OpenStax Chemistry 2e · pH and pOH','https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh','Trace how the neutral point depends on Kw.'),reading('OpenStax Chemistry 2e · Acid and base strength','https://openstax.org/books/chemistry-2e/pages/14-3-relative-strengths-of-acids-and-bases','Check a small-dissociation assumption against the starting inventory.'),reading('OpenStax Chemistry 2e · Precipitation and dissolution','https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution','Identify where stoichiometric powers appear in the solubility product.')]
} satisfies Week
