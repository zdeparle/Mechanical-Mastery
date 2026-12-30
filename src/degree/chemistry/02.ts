import figures from '../figures/chemistry/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Atomic structure and periodic trends',
  question:'A spectrometer sees two sharp lines from a trace metal. What does the spacing say about the atoms, and can either line tell us how much metal is present?',
  goals:['Count protons, neutrons and electrons in atoms and ions.','Connect photon wavelength to an energy difference.','Explain recurring chemical behavior with electron configurations and shielding.'],
  needs:['Moles and powers of ten.','The relation between frequency, wavelength and wave speed is developed below.'],
  sections:[
    s('Two changes to one atom',
      t('An element is identified by its proton count Z. Neutrons also contribute to the mass number A. Different isotopes of one element have the same proton count and different neutron counts. A neutral atom also contains Z electrons. Losing an electron makes the atom positive.'),
      t('Write the charge as z in units of the positive elementary charge. A negative value of z increases the electron count. The tabulated average atomic mass generally lies between isotope masses and can vary with isotope composition.',String.raw`N_n=A-Z,\qquad N_e=Z-z,\qquad \bar m=\sum_i x_i m_i`),
      t('The fractions x here refer to numbers of atoms. For two isotope masses m₁ < m₂, a fraction x of the heavier atoms gives a mean m₁ + x(m₂ − m₁). Subtract the lighter mass and divide by the mass difference to recover x. The answer must lie between zero and one. If a report gives mass fractions, divide by the isotope masses and normalize the resulting counts before forming the weighted average.')),
    s('Read energy from light',
      t('A bound electron can occupy only certain stationary states. A transition from higher energy to lower can emit a photon carrying the difference. With vacuum wavelength λ, wave speed c and frequency ν, one period moves the wave one wavelength.',String.raw`c=\lambda\nu,\qquad E_{\rm high}-E_{\rm low}=h\nu=\frac{hc}{\lambda}`),
      t('Use c ≈ 3.00 × 10⁸ m/s and h ≈ 6.626 × 10⁻³⁴ J·s. A shorter wavelength means a larger jump. A pair of lines can share an upper state, a lower state or neither. A diagram of the transitions is needed before assigning level spacings.'),
      t('Sketch the states as horizontal lines before combining measurements. For two arrows ending on the same level, subtract photon energies to find the upper-level separation. For successive downward steps that share an intermediate level, add the photon energies to find the full drop. With two emitted wavelengths λ₁ and λ₂, the wavelength for an allowed direct jump follows by canceling hc.',String.raw`\frac{1}{\lambda_{\rm direct}}=\frac{1}{\lambda_1}+\frac{1}{\lambda_2}`),
      t('For a collection of emitters, first multiply the photon energy in each line by the number of photons in that line. If all emitters return to their initial states and there is no other energy input, any absorbed energy missing from the complete light record must have left through another channel.'),
      t('Line position is evidence for a transition. Line intensity also depends on how many emitters occupy the upper state, the path through the sample and the instrument response. Estimating concentration requires a calibrated measurement and attention to overlapping lines.')),
    s('Build back up to the periodic table',
      t('An orbital specifies a spatial state and holds at most two electrons of opposite spin. An s subshell has one orbital, a p subshell three and a d subshell five. Fill lower energy states first. In degenerate orbitals the ground state favors separate occupancy with parallel spins before pairing.'),
      t('Read 3s² as two electrons in the s subshell of the third shell. The superscripts give occupancies. For neutral magnesium, Z = 12, the configuration is 1s² 2s² 2p⁶ 3s². Removing the two outer electrons leaves a closed shell. Neutral oxygen, 1s² 2s² 2p⁴, has two vacancies in its outer p subshell. In an ionic description, Mg²⁺ has lost two electrons and O²⁻ has gained two. Their charges cancel in a one-to-one ratio, giving MgO. The configurations help explain the common ion charges. Charge balance then fixes the formula.'),
      t('Across a main-group period the outer electrons usually see increasing nuclear attraction because other electrons in the same shell shield imperfectly. Atomic radii generally contract. Down a group, additional shells usually enlarge the atom. Subshell energies and electron pairing create exceptions in ionization energies. The first ionization energy is the energy needed to remove an electron from a neutral, isolated gas-phase atom in its ground state. An outer electron in a higher shell, shielded by more inner electrons, is generally easier to remove within a main-group family. Treat a trend as a basis for comparison, then check data.'))
  ],
  worked:[
    ex('Account for an ion','Iron has Z = 26. For the mass-56 ion with charge 3+, report all three particle counts.',[
      t('The element fixes 26 protons. Subtract 26 from 56 to get 30 neutrons.'),
      t('Three more positive charges than negative charges require 23 electrons. Changing the ion charge leaves the isotope unchanged.')],
      'The net charge in elementary units is 26 − 23 = 3.'),
    ex('A green line','A line has vacuum wavelength 500 nm. Find the energy carried by each photon and the energy of one mole of these photons.',[
      t('Convert λ to 5.00 × 10⁻⁷ m. Using c ≈ 3.00 × 10⁸ m/s gives ν = c/λ ≈ 6.00 × 10¹⁴ Hz. Multiply by h ≈ 6.626 × 10⁻³⁴ J·s to get 3.9756 × 10⁻¹⁹ J before rounding, or about 3.98 × 10⁻¹⁹ J per photon.'),
      t('Multiply by 6.022 × 10²³ photons/mol and divide by 1000 J/kJ to obtain about 239 kJ/mol.')],
      'Expressing the same physics in kJ per mole changes the counting basis.'),
    ex('Rank a set with ten electrons','Rank the expected ionic radii of O²⁻, Na⁺ and Mg²⁺ under the isoelectronic model, which compares ions with the same number of electrons. Use a common ionic-radius convention and comparable coordination in crystals. Their nuclear charges are 8, 11 and 12.',[
      t('All three electron counts equal ten. The occupied shells therefore match.'),
      t('With the same number of electrons, the greatest nuclear charge draws the cloud in most strongly. Expect Mg²⁺ smallest, then Na⁺, then O²⁻ largest.')],
      'These are ion sizes. Neutral atoms of the same elements have different electron counts, so the fixed-electron argument would no longer apply.')
  ],
  practice:[
    num('A hypothetical sample has atom fractions 0.25 at 62.0 and 0.75 at 64.0 g/mol. Find its mean molar mass.','Molar mass','g/mol',63.5,.01,'Weight each isotope by its number fraction.',[
      t('Use 0.25 × 62.0 + 0.75 × 64.0 = 63.5 g/mol.')],
      'The result should be closer to 64.0.',[[63,'The two isotopes have unequal populations.']]),
    num('A light source emits at a vacuum wavelength of 530 nm. Use c = 3.00 × 10⁸ m/s and h = 6.626 × 10⁻³⁴ J·s. Find the energy of one photon.','Photon energy','J',6.626e-34*3e8/530e-9,5e-22,'Use metres for wavelength and scientific notation such as 2e-19 for the answer.',[
      t('One cycle takes the time light needs to travel 5.30 × 10⁻⁷ m. The frequency c/λ is about 5.6604 × 10¹⁴ Hz.'),
      t('Planck’s constant converts cycles per second to joules per photon. Multiplying h by c/λ gives about 3.75 × 10⁻¹⁹ J, written 3.75e-19 J in decimal scientific notation.')],
      'Twice the wavelength would halve both the frequency and the photon energy.',[[6.626e-34*3e8/530,'The numerical wavelength is in nanometres. Convert it to metres for use with the stated speed.']]),
    decide('Which neutral atom has the greater expected radius, lithium (1s² 2s¹) or sodium (1s² 2s² 2p⁶ 3s¹)?',[
      ['Lithium, because its nucleus is less positive.','Also compare principal shells and shielding.'],['Sodium, because the outer electron occupies a higher shell.','Core electrons screen the nucleus and the outer orbital extends farther.'],['They must have equal radii because both have one outer electron.','The shared valence count explains similar chemistry, but the shells differ.']],1,'Locate the outer electron in each configuration.',[
      t('The sodium 3s electron occupies a more extended shell outside a larger core than the lithium 2s electron.')],
      'This comparison runs down one group.'),
    num('Two emissions share the same lower state and have frequencies 650 THz and 500 THz. Use h = 6.626 × 10⁻³⁴ J·s. Find the positive energy separation of the upper states.','Level spacing','J',9.939e-20,5e-23,'Subtract the frequencies first. One THz is 10¹² Hz.',[
      t('Both transitions end at the same lower state. Subtracting their energies cancels that term. The remaining frequency difference is 150 THz, so the separation is h times 1.50 × 10¹⁴ Hz, or 9.939e-20 J.')],
      'The spacing is less than the energy of either photon here.')
  ],
  assignment:assignment('Read a line pair','A detector records peaks at vacuum wavelengths 400 and 600 nm with integrated counts 1800 and 900. A reference identifies two transitions to the same ground state. Use h = 6.626 × 10⁻³⁴ J·s and c = 3.00 × 10⁸ m/s.',
    ['Draw a three-level energy diagram with both downward transitions.','Find both photon energies and the upper-level separation.','Evaluate a claim that the count ratio proves a two-to-one ratio of atomic populations. Propose a calibration check.'],
    [t('Place the ground state at zero. Use ν = c/λ after multiplying each numerical wavelength in nm by 10⁻⁹ m/nm. The 400 nm transition has frequency 7.50 × 10¹⁴ Hz and upper energy 4.9695 × 10⁻¹⁹ J. At 600 nm the corresponding values are 5.00 × 10¹⁴ Hz and 3.313 × 10⁻¹⁹ J. Draw both arrows to zero.'),
     t('Subtract the two upper energies to get 1.6565 × 10⁻¹⁹ J. Adding this gap to the smaller energy recovers the larger.'),
     t('The count ratio is 2. Even equal upper-state populations could give this ratio if the combined emission and detection factor at 400 nm were twice that at 600 nm. Transition probabilities and wavelength-dependent sensitivity both enter that factor. Check the instrument with a source of known spectral output. Inferring populations also requires transition data and an optical model.')]),
  readings:[reading('OpenStax Chemistry 2e · Development of quantum theory','https://openstax.org/books/chemistry-2e/pages/6-3-development-of-quantum-theory','Connect permitted states to the origin of discrete spectra.'),reading('OpenStax Chemistry 2e · Electron configurations','https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations','Sketch the three p orbitals and apply the occupancy rules.'),reading('OpenStax Chemistry 2e · Periodic variations','https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties','Find one exception to the general ionization energy trend and explain it.')]
} satisfies Week
