import figures from '../figures/chemistry/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Electrochemistry and corrosion',
  question:'A meter records a small steady corrosion current. Can it tell you how deep the worst pit is?',
  goals:['Balance electrons between oxidation and reduction.','Calculate reversible cell voltage from reduction potentials and activities.','Convert a current history to a conditional metal loss and explain its spatial limits.'],
  needs:['Balanced reactions and Gibbs energy.','Read the area of a rectangle or trapezoid from a graph.'],
  onPaper: {
    after:"Use one convention for electrode data",
    title:"Can dilution reverse the cell polarity?",
    ask:"A reversible test cell pairs M²⁺/M at −0.200 V and X³⁺/X at −0.170 V, both standard reduction potentials. Write the forward direction with M oxidizing. The solids are pure, the M²⁺ activity is 1 and the X³⁺ activity is 0.0100. Take RT/F = 0.0257 V. Which way is favored? Find the X³⁺ activity at which the voltage changes sign, with all else fixed.",
    steps:[
      {text:"Three M atoms supply the six electrons consumed by two X ions. Subtract the two reduction potentials once, giving +0.030 V for the standard cell.",
        math:"3\\mathrm M+2\\mathrm X^{3+}\\to3\\mathrm M^{2+}+2\\mathrm X"},
      {text:"The coefficient of X³⁺ becomes its exponent in the denominator. With x its activity, Q = 1/x². Use six electrons for the whole reaction.",
        math:"E=0.030+\\frac{0.0257}{3}\\ln x"},
      {text:"At x = 0.0100 the voltage is about −9.45 mV. The reverse direction is favored. Setting E to zero gives the crossover.",
        math:"x_* = \\exp[-3(0.030)/0.0257]\\approx0.0301"},
    ],
    verify:"Above the crossover the written direction is favored. At x = 1 the logarithm vanishes and the voltage returns to +30 mV. Predicting current under load also requires kinetic and resistance data.",
  },
  sections:[
    s('Trace two conducting paths',
      t('Oxidation releases electrons at an anode. Reduction accepts them at a cathode. Electrons can travel through connected metal while ions carry charge through a conducting solution. Both processes can occur on different regions of a single wetted metal surface.'),
      t('For a simplified divalent metal dissolution, write the two electrons explicitly. In an oxygenated neutral solution one possible cathodic process consumes four electrons per O₂ and forms hydroxide. Double the anodic equation before adding them.',String.raw`\mathrm{M}\rightarrow\mathrm{M}^{2+}+2e^-,\qquad \mathrm{O_2}+2\mathrm{H_2O}+4e^-\rightarrow4\mathrm{OH}^-`),
      t('Doubling the metal reaction cancels four electrons. The net reaction is 2M + O₂ + 2H₂O → 2M²⁺ + 4OH⁻. Both sides have zero net charge. Four moles of electrons transfer per mole of this reaction as written, or two per mole of metal. Equal total anodic and cathodic current magnitudes can coexist with very different local current densities. A small exposed anode coupled to a much larger cathodic region may lose material rapidly over that small area.')),
    s('Use one convention for electrode data',
      t('Tables normally list reduction potentials. For a chosen forward cell reaction, subtract the anode reduction potential from the cathode reduction potential. Multiplying a half-reaction to balance electrons changes charge and energy together, leaving its potential unchanged.',String.raw`E^\circ_{\rm cell}=E^\circ_{\rm red,cathode}-E^\circ_{\rm red,anode},\qquad \Delta_r G^\circ=-z F E^\circ_{\rm cell}`),
      t('Here z is the number of moles of electrons per mole of reaction as written and F ≈ 96,485 C/mol. At the current composition use ΔᵣG = −zFE. Substitute this and the standard-state relation into ΔᵣG = ΔᵣG° + RT ln Q, then divide by −zF. The negative sign puts the logarithmic correction below the standard voltage when Q exceeds one.',String.raw`E=E^\circ-\frac{RT}{zF}\ln Q`),
      t('A positive reversible voltage favors the written reaction under the stated conditions. Current under load additionally depends on reaction kinetics, electrical resistance, surface films and transport. A voltage ranking cannot establish a corrosion rate.')),
    s('Integrate the current before inferring damage',
      t('One ampere is one coulomb per second. Charge passed over an interval is the area under the current record. A constant interval contributes current times duration. For a linear change use the mean of the two end currents times the duration. For instance a linear fall from 9 to 3 mA over 40 s contributes 6 mA × 40 s = 240 mC, or 0.240 C.'),
      t('Take I(t) as the nonnegative anodic current and q as its time integral. Let η be the fraction of this total charge due to dissolution. For the mass calculation use z electrons per metal atom. For example, the divalent reaction above uses z = 2 here even though four electrons transfer in the combined equation. Dividing ηq by zF gives moles of metal.',String.raw`q=\int I(t)\,dt,\qquad m=\frac{\eta M q}{zF}`),
      t('Mass divided by density gives volume. If that loss is uniform over a known area, divide volume by area to estimate mean thickness lost. A localized pit can be substantially deeper. A mass estimate has no information about the distribution without a geometry assumption.'),
      t('The algebra needs the partial current for dissolution or a justified efficiency. If efficiency changes from interval to interval, multiply each interval’s charge by its own efficiency before summing. An elapsed-time average of efficiencies can miscount the charge when the current also changes. A terminal current of zero can hide simultaneous oxidation and reduction on the same part. A field assessment needs surface observations and relevant environmental data.'))
  ],
  worked:[
    ex('Combine tabulated values','A model cell has cathode and anode reduction potentials +0.34 V and −0.76 V under standard conditions. Two electrons transfer per reaction. Use F = 96,485 C/mol. Find the standard cell voltage and molar reaction Gibbs energy for the stated direction.',[
      t('The cell voltage is 0.34 − (−0.76) = 1.10 V.'),
      t('The standard molar Gibbs energy is −2 × 96,485 × 1.10 = −212,267 J/mol, about −212 kJ/mol.')],
      'The volt is a joule per coulomb. Multiplying voltage by charge gives energy.'),
    ex('Move away from reference conditions','For a cell with z = 2, E° = 0.500 V and RT/F = 0.0257 V, find E when Q = 100.',[
      t('The correction is (0.0257/2) ln 100 ≈ 0.0592 V.'),
      t('Subtract it to obtain 0.441 V. Product-rich conditions reduce the forward driving force.')],
      'At Q = 1 the correction vanishes.'),
    ex('Count lost atoms from current','A hypothetical metal dissolves to M²⁺ with M = 56.0 g/mol. A measured anodic current of 2.00 mA persists for one hour. Assign all current to this step and use F = 96,485 C/mol. How much metal dissolves, in moles and in milligrams?',[
      t('The charge is 0.00200 × 3600 = 7.20 C. Divide by 2F to get 3.731 × 10⁻⁵ mol of metal.'),
      t('Multiply by 56.0 g/mol to get 0.00209 g or 2.09 mg.')],
      'If only half the charge represented dissolution, this estimate would halve.')
  ],
  practice:[
    num('A constant 5.00 mA anodic current runs for 40.0 min. Find the charge magnitude.','Charge','coulomb',12,.01,'Use amperes times seconds.',[
      t('Multiply 0.00500 A by 2400 s to obtain 12.0 C.')],
      'A milliampere is one thousandth of an ampere.'),
    num('Standard reduction potentials are −0.20 V at the cathode and −0.65 V at the anode. Find the standard cell voltage for that direction.','Cell voltage','V',.45,.001,'Subtract the second reduction potential from the first.',[
      t('The difference is −0.20 − (−0.65) = +0.45 V.')],
      'The more positive reduction potential belongs to the chosen cathode.'),
    decide('Two equally dense coupons each lose 10 mg over the same nominal area. What can be concluded about their deepest pits?',[
      ['Their deepest pits reach the same depth.','The integral loss does not determine its distribution.'],['The thicker coupon has the deeper pit.','Thickness alone gives no spatial record.'],['A depth comparison needs local measurements.','Equal mass loss and density determine volume.']],2,'Imagine spreading one lost volume evenly and concentrating the other in a small patch.',[
      t('Volume is the surface integral of lost depth for a flat reference area. Many depth profiles give that same integral.')],
      'A mapped profile provides information that weighing lacks.'),
    num('A metal forms M²⁺ with M = 60.0 g/mol. A measured 192.97 C is entirely due to dissolution. Use F = 96,485 C/mol. Find mass lost.','Metal loss','mg',60,.05,'The ion charge requires two electrons per atom.',[
      t('192.97 C corresponds to 0.00200 mol electrons and 0.00100 mol metal. At 60.0 g/mol this is 60.0 mg.')],
      'Using one electron would double the mass.',[[120,'The electronic amount must be divided by two.']])
  ],
  assignment:assignment('Set a bound on a thickness claim','A simulated coupon loses metal as M²⁺ with M = 56.0 g/mol and density 8.00 g/cm³. The measured dissolution current is 10.0 mA for 1930 s and then 5.00 mA for 3860 s. Use F = 96,500 C/mol. Assume all measured charge belongs to metal loss. All loss occurs on one initially flat face of area 14.0 cm². Model material removed there by a nonnegative, single-valued depth at each location. Assume uniform metal density and no redeposition.',
    ['Integrate the two intervals and recover the lost mass and volume.','Compare uniform depth over the entire face with uniform depth over just 1% of it.','Explain what bound on peak depth the whole-face mean provides and identify missing evidence.'],
    [t('Each interval contributes 19.3 C. The total is 38.6 C, equivalent to 0.000200 mol metal, 0.0112 g or 0.00140 cm³.'),
     t('Over 14.0 cm² the mean depth is 0.000100 cm = 1.00 μm. Over just 0.140 cm² the local uniform depth would be 100 μm.'),
     t('If every depth were below 1.00 μm, the integrated loss would be too small. Thus the whole-face mean is a lower bound on the maximum. Concentrating the same volume into progressively smaller patches can increase the modeled depth beyond 100 μm. An upper bound needs additional geometry or local data. Spatial measurements and a reference surface are needed.')]),
  readings:[reading('OpenStax Chemistry 2e · Galvanic cells','https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells','Trace electron motion separately from ion motion.'),reading('OpenStax Chemistry 2e · Electrode and cell potentials','https://openstax.org/books/chemistry-2e/pages/17-3-electrode-and-cell-potentials','Check why multiplying a half-reaction leaves its potential unchanged.'),reading('OpenStax Chemistry 2e · Corrosion','https://openstax.org/books/chemistry-2e/pages/17-6-corrosion','Locate anodic and cathodic regions on one exposed surface.')]
} satisfies Week
