import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 3, after: 1,
    start: {
      prompt: 'Before using the sample mass, what does the 2 in the crystal formula count?',
      options: [
        {text: 'Two grams of water per gram of dry AB', feedback: 'The coefficient gives a count in the chemical formula. Converting to a mass ratio requires molar masses.'},
        {text: 'Two moles of water per mole of AB', feedback: 'Each formula unit contributes one AB unit and two water molecules.'},
        {text: 'Two moles of AB per mole of water', feedback: 'This reverses which species carries the multiplier.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'How much dry AB accompanies each gram of water in this hydrate?',
      options: [
        {text: '4 g', feedback: 'A mole of crystals contains 144 g of AB per 36 g of water.'},
        {text: '0.8 g', feedback: 'The mass fraction 0.800 uses total crystal mass in the denominator.'},
        {text: '8 g', feedback: 'The water contribution is twice 18 g per mole of crystals.'},
      ],
      correct: 0,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'Which calculation checks that the oxide ion belongs in this comparison?',
      options: [
        {text: '8 − 2 gives 6 electrons', feedback: 'A negative ion has gained electrons relative to its neutral atom.'},
        {text: '8 gives 8 electrons', feedback: 'Eight is the proton count. The ion carries two extra units of negative charge.'},
        {text: '8 + 2 gives 10 electrons', feedback: 'Ten negative electron charges against eight positive proton charges leave the indicated charge of −2.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'What still changes from one ion to the next even after matching the electron counts?',
      options: [
        {text: 'The number of occupied principal shells', feedback: 'These ions share the same closed-shell electron configuration in this comparison.'},
        {text: 'The nuclear attraction on an electron at a common distance', feedback: 'More protons increase that attraction, giving a reason to expect contraction in this set.'},
        {text: 'The number of electron pairs in the outer shell', feedback: 'The occupied outer shell has four pairs in all three ions.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 3, after: 1,
    start: {
      prompt: 'Take the dipoles to point symmetrically from the central atom toward the two outer atoms, with μ positive. Which axis can carry a nonzero sum?',
      options: [
        {text: 'The internal angle bisector', feedback: 'Reflecting across this line swaps the equal vectors while preserving their sum.'},
        {text: 'The line perpendicular to the bisector in the molecular plane', feedback: 'Reflection reverses any component on this line, forcing those contributions to cancel.'},
        {text: 'The normal to the molecular plane', feedback: 'Neither bond contributes any component in that direction.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'What happens to the magnitude if the bonds open out to 180° at the same μ?',
      options: [
        {text: 'It reaches 2μ', feedback: 'That is the aligned, same-direction limit.'},
        {text: 'It remains μ', feedback: 'The projections change as the angle opens. Each shrinks toward zero.'},
        {text: 'It vanishes', feedback: 'The two equal vectors point directly opposite each other in that limit.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 3, after: 1,
    start: {
      prompt: 'The separator loses 10%. Which mass is the base for that percentage?',
      options: [
        {text: 'The theoretical maximum product mass', feedback: 'The separator only encounters the material that actually formed.'},
        {text: 'The product entering the separator', feedback: 'Conversion determines what reaches this stage. Capture is a fraction of that inlet product.'},
        {text: 'The recovered product mass', feedback: 'Recovered product is the output after the loss has occurred.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'At the same conversion, a redesign captures all formed product. What gain in isolated yield is possible?',
      options: [
        {text: '10 percentage points', feedback: 'The 10 percentage points recovered at the separator apply only to the reacted share.'},
        {text: '20 percentage points', feedback: 'The 20% unreacted feed still cannot contribute product in this scenario.'},
        {text: '8 percentage points', feedback: 'The extra 2 g counts against a 25 g theoretical maximum.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'In the ideal-gas mixture, which pressure corresponds to the mole count used as the denominator of the stated 21.0%?',
      options: [
        {text: '100 kPa', feedback: 'That includes water molecules, which are excluded from the dry basis.'},
        {text: '4.0 kPa', feedback: 'That counts just the excluded water vapor.'},
        {text: '96.0 kPa', feedback: 'The sum of all nonwater partial pressures represents the dry-gas total.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Suppose you add water vapor at fixed temperature and volume without changing any dry-gas mole counts. Assume no condensation. What happens to oxygen?',
      options: [
        {text: 'Its partial pressure stays fixed and its wet fraction falls', feedback: 'Oxygen still contributes the same nRT/V. Extra vapor raises the denominator of the wet fraction.'},
        {text: 'Its partial pressure falls and its wet fraction stays fixed', feedback: 'A falling pressure would require a change to oxygen amount, temperature or volume.'},
        {text: 'Both its partial pressure and its wet fraction stay fixed', feedback: 'The dry oxygen fraction stays fixed. The wet fraction includes the added water.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 3, after: 1,
    start: {
      prompt: 'Use A as the zero of molar enthalpy. Which relative placement of B and C is consistent with both data?',
      options: [
        {text: 'B lies above A and C below A', feedback: 'The quoted changes both start at A, so their signs locate the endpoints relative to that common reference.'},
        {text: 'Both lie below A', feedback: 'The positive change to B places it above the reference.'},
        {text: 'C lies above B because 45 exceeds 30', feedback: 'The sign of the change to C is negative. Comparing magnitudes alone loses the direction.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A revised pathway takes the same B and C states through an extra intermediate. What must its step enthalpies satisfy?',
      options: [
        {text: 'Each individual step must release heat', feedback: 'A net decrease can include an uphill step.'},
        {text: 'Their signed sum must equal the change along B → A → C', feedback: 'Enthalpy is a state function. In a consistent sum, the extra intermediate cancels.'},
        {text: 'Their magnitudes must sum to the magnitude of the original change', feedback: 'Opposite-signed contributions can cancel, making the sum of magnitudes larger.'},
      ],
      correct: 1,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'Why would dividing all 30.0 kJ by the latent heat overstate the liquid mass?',
      options: [
        {text: 'The latent heat is given per kilogram of the entire sample', feedback: 'Each kilogram actually melted consumes the stated latent heat.'},
        {text: 'A solid cannot absorb heat before melting', feedback: 'The solid has a finite heat capacity, so warming it requires energy.'},
        {text: 'Part of the input first raises the solid’s temperature', feedback: 'Only heat remaining once the melting point is reached can drive the phase change here.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'After this input, how much more net heat would just finish melting the sample?',
      options: [
        {text: '20 kJ', feedback: 'That amount melted the first 0.200 kg. More than that mass remains solid.'},
        {text: '30 kJ', feedback: 'There is still 0.300 kg of solid at the transition, requiring 100 kJ per kilogram.'},
        {text: '50 kJ', feedback: 'That would melt the whole starting mass from the melting point and counts the first liquid portion twice.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 2, after: 1,
    start: {
      prompt: 'Which observation would distinguish the two loss mechanisms without another volume measurement?',
      options: [
        {text: 'The concentration of the original fill', feedback: 'Both scenarios begin with the same inventory and concentration.'},
        {text: 'The amount of solute left in the loop', feedback: 'Loss of water alone preserves the solute inventory. A mixed leak carries solute away.'},
        {text: 'The change in liquid level alone', feedback: 'Both scenarios end with the same volume at the same temperature.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A final sample instead measures 0.0225 mol/L. What can the two idealized single-mechanism models explain?',
      options: [
        {text: 'Neither alone, since the loop lost some solute but less than a wholly mixed leak predicts', feedback: 'The remaining 0.180 mol lies between the outcomes. Mixed mechanisms could account for it.'},
        {text: 'Water loss alone, since the concentration rose', feedback: 'Water loss alone would leave all 0.200 mol, more than the sample implies.'},
        {text: 'A mixed leak alone, since the solute count fell', feedback: 'A well-mixed leak would keep the original molarity throughout.'},
      ],
      correct: 0,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'Assume the same Arrhenius prefactor at both temperatures. Which comparison will remove it?',
      options: [
        {text: 'Form the ratio of the two rate constants', feedback: 'Both constants carry the same multiplicative factor.'},
        {text: 'Subtract the two rate constants', feedback: 'The common prefactor still multiplies the difference of exponentials.'},
        {text: 'Divide each rate constant by its temperature', feedback: 'The prefactor would remain in each scaled rate.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A process lasts one first-order half-life at 300 K. At 320 K, how should the time for that same fractional change scale?',
      options: [
        {text: 'Multiply by 1.25', feedback: 'The number 1.25 is a log ratio. It does not directly scale a time.'},
        {text: 'Multiply by exp(1.25)', feedback: 'That is the rate multiplier. A larger first-order rate shortens the time.'},
        {text: 'Multiply by exp(−1.25)', feedback: 'For a fixed remaining fraction the product kt is fixed, so time scales inversely with k.'},
      ],
      correct: 2,
    },
  },
  {
    week: '10', example: 1, after: 1,
    start: {
      prompt: 'If A falls by 0.2 mol/L during this reaction at fixed volume, what happens to the total concentration of A, B and C?',
      options: [
        {text: 'It remains unchanged', feedback: 'The balanced reaction conserves atoms. Its number of molecules changes.'},
        {text: 'It falls by 0.2 mol/L', feedback: 'This counts the disappearance of A while omitting both products.'},
        {text: 'It rises by 0.2 mol/L', feedback: 'Each unit of A makes one unit of each product, for a net gain of one.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the vessel volume doubles at fixed temperature just after equilibrium, what is the quotient before any further reaction?',
      options: [
        {text: 'It remains K', feedback: 'The concentration factors do not cancel completely. Two appear above the line and one below.'},
        {text: 'It falls to K/2', feedback: 'Halving every concentration reduces the numerator by four and the denominator by two.'},
        {text: 'It rises to 2K', feedback: 'This scaling would apply to the reverse quotient under the same expansion.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 2, after: 1,
    start: {
      prompt: 'With x the dissociated amount per liter, where does the small-dissociation approximation enter?',
      options: [
        {text: 'Replace the concentration of conjugate base by the starting acid concentration', feedback: 'No conjugate base was added. Its concentration here is x.'},
        {text: 'Replace the remaining acid concentration C − x by C', feedback: 'The neglected change is small only relative to the initial acid concentration.'},
        {text: 'Set the hydrogen-ion concentration to zero', feedback: 'The hydrogen ions generated by dissociation are the very quantity needed for pH.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'In the exact relation x² = Kₐ(C − x), which way should the hydrogen-ion estimate move?',
      options: [
        {text: 'Up, because the remaining acid concentration is smaller', feedback: 'A smaller right side requires a smaller positive root for x.'},
        {text: 'It stays exactly at the approximation', feedback: 'Even a 1% dissociation removes some acid from the denominator.'},
        {text: 'Down, because the right side is smaller than KₐC', feedback: 'The positive x is slightly below the approximate value, so pH rises slightly.'},
      ],
      correct: 2,
    },
  },
  {
    week: '12', example: 3, after: 1,
    start: {
      prompt: 'A proposed expression uses RT ln Q for the current reaction Gibbs energy. Which check exposes the missing reference term?',
      options: [
        {text: 'Evaluate it at Q = K', feedback: 'The driving force must vanish at equilibrium. Here RT ln 20 would still be positive.'},
        {text: 'Check whether RT has energy-per-mole units', feedback: 'Those units are already correct. Dimensional analysis alone misses the reference term.'},
        {text: 'Check whether Q is dimensionless', feedback: 'The given quotient is dimensionless. That permits the logarithm but does not set its zero.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'At fixed temperature, what happens if Q doubles from 2 to 4?',
      options: [
        {text: 'The reaction Gibbs energy doubles', feedback: 'A doubled quotient adds a logarithmic increment instead of multiplying the energy.'},
        {text: 'It increases by RT ln 2 and remains negative', feedback: 'The ratio to K rises, yet stays below one.'},
        {text: 'It decreases by RT ln 2', feedback: 'Increasing Q at fixed K increases the logarithm of Q/K.'},
      ],
      correct: 1,
    },
  },
  {
    week: '13', example: 3, after: 1,
    start: {
      prompt: 'What would using charge divided by F count before accounting for the ionic charge?',
      options: [
        {text: 'Moles of neutral metal lost', feedback: 'Each atom supplies two electrons. The two mole counts differ by that factor.'},
        {text: 'The number of individual electrons', feedback: 'F relates charge to a mole of electrons. Counting individual electrons needs another conversion.'},
        {text: 'Moles of electrons transferred', feedback: 'The measured charge is in coulombs and F is in coulombs per mole of electrons.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If only 75% of the same measured charge came from this dissolution, how would the inferred mass change?',
      options: [
        {text: 'It would fall to 75%', feedback: 'Only the charge attributed to the metal enters the mole balance.'},
        {text: 'It would rise by a factor of 1/0.75', feedback: 'That inversion would estimate the total charge needed for a prescribed dissolution, a different question.'},
        {text: 'It would stay fixed because the measured current is unchanged', feedback: 'Unchanged total current no longer fixes this particular reaction’s current.'},
      ],
      correct: 0,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'At steady state with no side losses, what quantity must be the same across the plate and across the contact?',
      options: [
        {text: 'The temperature drop', feedback: 'Different resistances can sustain different drops at the same heat rate.'},
        {text: 'The heat rate', feedback: 'No energy accumulates between the two resistances along this one path.'},
        {text: 'The thermal resistance', feedback: 'The contact has its own resistance even when the plate geometry stays fixed.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'With the same contact and heat rate, what would an ideal plate of unbounded conductivity approach?',
      options: [
        {text: 'A zero total temperature drop', feedback: 'Only the bulk term vanishes. The contact still carries the full heat rate.'},
        {text: 'A 0.4 K total temperature drop', feedback: 'That is the current plate contribution, the very term being removed.'},
        {text: 'A 2.0 K total temperature drop', feedback: 'The remaining drop is set by 100 W through 0.020 K/W.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
