import figures from '../figures/materials/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Vacancies, solutes and interfaces',
  question:'A metal gets stronger after its grain size is reduced. What changed inside it if its composition stayed the same?',
  goals:['Identify point, line and interface defects and their dimensions.','Estimate an equilibrium vacancy population with a specified formation model.','Use geometry to relate grain size to interface area and explain a sampling limit.'],
  needs:['Crystal cells.','Mole fraction and the exponential function.'],
  sections:[
    s('Classify a departure from the repeating pattern',
      t('An empty site in an otherwise occupied lattice is a vacancy. A foreign atom replacing a host atom is substitutional. An atom in a space between ordinary lattice sites is interstitial. Each changes the local arrangement of neighbors. These are point defects because the disturbed region is localized in all three dimensions.'),
      t('A dislocation is a line defect. The end of an extra atomic half-plane inside a crystal provides a useful picture of an edge dislocation. It can move through a slip plane without every bond across the entire plane changing at once.'),
      t('A grain boundary separates crystals of different orientation. Grain interiors can have the same composition and structure on both sides. The interrupted registry at the boundary influences slip transmission, transport and local chemistry.')),
    s('Count vacant sites on a proper basis',
      t('Making a vacancy generally has an energy cost. Distributing vacancies among many possible sites increases the number of microscopic arrangements. In a simple equilibrium model the vacant fraction f depends exponentially on the formation free energy and absolute temperature.',String.raw`\frac{f}{1-f}=\exp\left(-\frac{\Delta G_f}{k_B T}\right)`),
      t('If z denotes the exponential term then f = z/(1 + z). For z much less than one, replacing f by z incurs a relative error z compared with the exact fraction. If formation enthalpy and entropy are nearly constant, the entropy term becomes a prefactor A. Use kB with energy per site or R with energy per mole. Keep the units in the exponent dimensionless.',String.raw`f\simeq A\exp\left(-\frac{H_f}{k_B T}\right),\qquad A=\exp(S_f/k_B)`),
      t('This estimate describes the equilibrium target. Rapid cooling can leave an excess population if diffusion to sinks becomes too slow. A value calculated from the final temperature alone need not describe a quenched material.')),
    {title:'Recover a formation energy without a given prefactor',steps:[
      {text:'For an ideal lattice, equilibrium vacancy fractions are 1/1001 at 750 K and 1/251 at 1000 K. Use the exact site ratio z = f/(1 − f). Assume constant molar formation enthalpy H and entropy over this interval, so z = A exp[−H/(RT)] with constant A.'},
      {text:'At the lower temperature there is one vacancy per 1000 occupied sites. At the higher temperature the ratio is 1/250. Divide the hot ratio by the cold one before taking the logarithm. The unknown A cancels.',
        math:'\\ln 4=\\frac{H}{R}\\left(\\frac1{750}-\\frac1{1000}\\right)\\quad\\text{with temperatures in K}'},
      {text:'The difference in reciprocal temperatures is (1/3000) K⁻¹. Using R = 8.314 J/(mol·K) gives H ≈ 34.58 kJ/mol. The positive sign agrees with increasing vacancy population on heating.'},
      {text:'At the midpoint in reciprocal temperature, about 857 K, the fitted log ratio lies halfway between the two values. Thus z = 1/500 and the predicted fraction is 1/501. A third equilibrium measurement could test the model.'},
      {text:'Using f directly would introduce the dilute approximation. Using a rapidly cooled sample could be a larger mistake because its population may still reflect an earlier temperature.'}
    ]},
    s('Estimate the interface area',
      t('Imagine an interior region tiled by identical cubic grains of edge d. Six faces per grain contribute area 6d², but each belongs to two grains. Count the interface once. The number of grains per volume is 1/d³.',String.raw`S_V=\frac{6d^2}{2d^3}=\frac3d`),
      t('Halving a characteristic grain dimension doubles this interface area per volume in the ideal geometry. Real grains vary in size and shape. A polished section intersects some grains near their edges and others near their centers. A large grain intersected near its edge can leave a small profile. Larger grains are also more likely to be intersected. A mean profile diameter therefore needs a sampling model before it can be treated as a three-dimensional grain size.'),
      t('Many boundaries obstruct slip, while some provide fast diffusion paths. A reduced grain size can raise room-temperature yield stress and still be unhelpful for a high-temperature transport-controlled mechanism. Check the governing process.'))
  ],
  worked:[
    ex('Predict an equilibrium change','Take Hf = 0.800 eV per site, kB = 8.617 × 10⁻⁵ eV/K and A = 1 in the dilute vacancy law. Compare 800 and 1000 K.',[
      t('At 800 K the exponent is about −11.605. The fraction is 9.12 × 10⁻⁶. At 1000 K it is 9.29 × 10⁻⁵.'),
      t('The ratio is about 10.2. Both fractions are still far below one, consistent with the dilute approximation.')],
      'Raising T makes the exponent less negative.'),
    ex('Translate a solute label','A substitutional model alloy has 90 g host at 60 g/mol and 10 g solute at 30 g/mol. Neglect vacancies and compute the fraction of sites occupied by solute.',[
      t('The host contributes 1.50 mol atoms and solute contributes 1/3 mol. Each atom occupies one site.'),
      t('The site fraction is (1/3)/(1.50 + 1/3) = 2/11 = 0.1818.')],
      'The lighter solute has a higher atomic fraction than its 10% mass fraction.'),
    ex('Count shared faces','A 1 mm³ representative interior volume has cubic grains of side 0.020 mm. Estimate the internal interface area using the periodic model.',[
      t('Area per volume is 3/0.020 = 150 per mm. Multiplying by 1 mm³ gives 150 mm².'),
      t('As a count check, there are 50 grains along each edge and 125,000 grains. Each contributes three unique faces of area 0.0004 mm².')],
      'An isolated cube has external faces. The periodic estimate explicitly excludes a free surface correction.')
  ],
  practice:[
    num('A region has 2.00 × 10⁸ normal lattice sites and 5000 vacancies. Report vacant sites as a fraction of all normal sites.','Vacant fraction','',2.5e-5,1e-8,'The denominator includes both empty and occupied sites.',[
      t('The site count already includes the vacancies. Divide 5000 by 2.00 × 10⁸ to obtain a vacant fraction of 0.0000250.')],
      'This corresponds to 25 parts per million.'),
    decide('Solute atoms replace some host atoms on the ordinary lattice. What kind of defect does this describe?',[
      ['A vacant lattice site','The site contains an atom.'],['A substitutional atom','The site remains occupied by a different species.'],['An interstitial atom','That would require a location between ordinary sites.']],1,'Decide whether the solute occupies an existing site.',[
      t('One solute takes the place of one host on the normal sublattice. It is substitutional.')],
      'Mass fraction alone cannot establish site occupancy.'),
    num('A dilute model has A = 1 and Hf/kB = 9000 K. Find equilibrium vacant fraction at 1000 K.','Vacant fraction','',Math.exp(-9),3e-7,'Use absolute temperature in the exponential.',[
      t('Dividing Hf/kB by the absolute temperature gives 9000/1000 = 9. With A = 1 the equilibrium fraction is exp(−9) ≈ 0.00012341.')],
      'The result must be a small positive number.'),
    num('In a periodic cubic-grain model, reduce edge length from 60 μm to 15 μm at fixed specimen volume. Find new internal area divided by initial internal area.','Area ratio','',4,.001,'Count each shared face once and compare 3/d.',[
      t('The ratio is (3/15)/(3/60) = 4.')],
      'Individual faces shrink as the number of faces grows.',[[64,'That is the ratio of grain counts. Include the face area change.']])
  ],
  assignment:assignment('Compare two thermal histories','A fictitious metal has Hf/kB = 10,000 K and A = 1. The equilibrium states of interest are 1000 K and 500 K. Consider 10¹² normal sites. Both samples begin in equilibrium at 1000 K. One cools slowly enough to stay near equilibrium throughout. The other cools so fast that its vacancy count remains approximately frozen at the hot value. Use the dilute vacancy model. Both are now at 500 K.',
    ['Estimate the equilibrium vacancy counts at both temperatures and their ratio.','Compare the two specimens immediately after cooling and after a long hold if equilibrium can be reached.','Explain why the same final thermometer reading and a polished grain image do not establish the vacancy population.'],
    [t('At 1000 K, exp(−10) × 10¹² ≈ 4.54 × 10⁷ vacant sites. At 500 K, exp(−20) × 10¹² ≈ 2061. The ratio is exp(10) ≈ 22,026.'),
     t('Immediately after cooling the slow sample has about 2061 vacancies. The fast sample still has roughly 45 million, almost all in excess of the 500 K equilibrium count. Given mobile vacancies, effective sinks and sufficient time, both approach the lower equilibrium target.'),
     t('Temperature sets a thermodynamic target but supplies no transport time. A conventional grain image resolves interfaces over much larger scales. A calibrated defect-sensitive measurement or independent kinetic evidence would be needed.')]),
  readings:[reading("MIT OpenCourseWare · 19. Point & Line Defects","https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/crystalline-materials/19-point-and-line-defects/",'Identify a vacancy and a substitutional solute in a lattice drawing.'),reading("MIT OpenCourseWare · 20. Line, Interface & Bulk Defects","https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/crystalline-materials/20-line-interface-and-bulk-defects/",'Explain the distinction between a line and a planar defect.'),reading("DoITPoMS · Solid Solutions","https://www.doitpoms.ac.uk/tlplib/solid-solutions/index.php",'Compare atomic and mass fractions for a substitutional alloy.')]
} satisfies Week
