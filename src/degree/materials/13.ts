import figures from '../figures/materials/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Directional stiffness of composites',
  question:'Two strips cut at right angles from the same panel have identical mass. Why can their extension under the same pull differ by a factor of ten?',
  goals:['Translate mass fractions into the volume fractions needed for stiffness.','Derive parallel and series estimates from force balance and compatibility.','Identify when a unidirectional coupon is a poor model for an assembled part.'],
  needs:['Elastic modulus and axial extension.','Mass, volume and density.'],workshop:'05-03',
  onPaper: {
    after:"Exchange the geometry for an equal-stress model",
    title:"How much does a short unreinforced strip stretch?",
    ask:"A straight 250 mm coupon has constant section. In reinforced portions, continuous fibers and matrix each occupy half the section and share axial strain. Their moduli are 65 and 5 GPa. A 10 mm length across the full section is matrix alone. At the same small tensile force the extension may exceed that of a fully reinforced coupon by at most 10%. Does this coupon pass? Find the boundary length of the matrix-only region. Neglect interface compliance and end effects.",
    steps:[
      {text:"Combine constituents side by side first. The aligned reinforced portions have modulus 35 GPa.",
        math:"E_r=0.5(65)+0.5(5)=35\\ \\mathrm{GPa}"},
      {text:"Along the length, both regions carry the same force through equal areas. Add extensions. Divide by the extension of a fully reinforced length L, writing b for matrix-only length.",
        math:"\\frac{\\delta}{\\delta_0}=\\frac{L-b}{L}+\\frac{bE_r}{LE_m}=1+6\\frac b L"},
      {text:"At b = 10 mm the extension rises 24%, so the coupon misses the requirement. The permitted side of the boundary is the shorter side.",
        math:"b\\le\\frac{0.10(250)}{6}\\ \\mathrm{mm}=\\frac{25}{6}\\ \\mathrm{mm}"},
    ],
    verify:"A coupon made entirely of matrix would stretch seven times as much. Setting b = L gives that ratio. Local load transfer where the fibers end still needs a separate check.",
  },
  sections:[
    s('Define the material axes',
      t('Mark axis 1 along continuous aligned fibers and axis 2 across them in the plane of the sheet. The matrix holds those fibers in place and transfers shear near load introduction, broken fibers and free ends. A specimen rotated 90° changes the way force passes through both constituents.'),
      t('In a two-constituent model with no voids, the volume fractions sum to one. Equal mass fractions seldom mean equal volume fractions. Divide each mass by its own density before normalizing.',String.raw`V_f=\frac{m_f/\rho_f}{m_f/\rho_f+m_m/\rho_m},\qquad \rho_c=V_f\rho_f+(1-V_f)\rho_m`),
      t('For a uniform continuous reinforcement running through the full gauge length, the fraction of a section covered by fibers also equals the fiber volume fraction. This geometric step is essential for the next force balance.')),
    s('Start with equal longitudinal strain',
      t('Imagine flat end plates pulling all the continuous fibers and the surrounding matrix through the same small extension. With perfect bonding and away from the grips, use a common axial strain. The two stresses are different because the moduli differ.'),
      t('Sum the two axial forces, divide by total area, and factor out the shared strain. For this model the slope of the resulting average stress is a volume-weighted arithmetic mean.',String.raw`\bar\sigma_1=V_f E_f\varepsilon_1+V_m E_m\varepsilon_1,\qquad E_1=V_f E_f+V_m E_m`),
      t('The fiber force is Ef ε₁ Vf A and the total force is E₁ ε₁ A for section area A. Dividing gives the load fraction Vf Ef/E₁. A modest change in alignment can matter because it alters the role of matrix shear. A stiffness estimate alone says nothing about the load at first damage.')),
    s('Exchange the geometry for an equal-stress model',
      t('Imagine alternating flat layers loaded through their thickness. Each layer transmits the same normal stress. For a total thickness h the two thicknesses are Vf h and Vm h. Adding the layer extensions gives σVf h/Ef + σVm h/Em. Dividing by h gives the mean strain.'),
      t('This series construction averages compliance. For scalar moduli the result is the weighted harmonic mean. The softer phase can dominate the extension.',String.raw`\frac{1}{E_{\rm series}}=\frac{V_f}{E_f}+\frac{V_m}{E_m}`),
      t('Real circular fibers loaded transversely leave connected paths through the matrix and produce nonuniform stress. Use the series construction as a comparison. An actual transverse prediction may require transverse fiber properties, Poisson coupling, interface behavior and measured coupon data.')),
    {title:'Can two measurements identify a void fraction?',steps:[
      {text:'Model a coupon as continuous aligned fibers, matrix and straight empty channels extending the full gauge length. All solid regions share the same axial strain. Use gross dimensions for density and modulus. Empty channels carry neither mass nor force. Ignore stress concentrations and transverse effects.'},
      {text:'Let f and m denote fiber and matrix volume fractions. Their densities are 2 and 1 g/cm³ and their moduli are 50 and 5 GPa. A hypothetical coupon gives 1.34 g/cm³ and 22.70 GPa. Divide each observation into its two contributions in those units.',
        math:'2f+m=1.34,\\qquad 50f+5m=22.70'},
      {text:'Subtract five times the first numerical equation from the second to eliminate m. Thus 40f = 16, giving f = 0.40 and m = 0.54. The empty channels occupy the remaining 6% of gross volume.'},
      {text:'If both solids had the same ratio of modulus to density, the left sides would be proportional. Even consistent data could not separate the fractions. Here they are independent, but the answer still assumes equal strain. An alignment loss could change the measured stiffness without changing density. Inspect sections before attributing a discrepancy to voids.'}
    ]}
  ],
  worked:[
    ex('Reconstruct the recipe','A void-free coupon contains 60 g of fiber at 2.4 g/cm³ and 40 g of matrix at 1.2 g/cm³. Find fiber volume fraction and composite density.',[
      t('The fiber occupies 25.0 cm³. The matrix occupies 33.33 cm³. The fiber fraction is 25/58.33 = 0.4286.'),
      t('The total mass divided by the combined volume is 1.714 g/cm³.')],
      'The denser component occupies less than its 60% mass share.'),
    ex('Partition a tensile load','At Vf = 0.60 take Ef = 70 GPa and Em = 3 GPa. Find the common-strain modulus and the two force contributions for a 4320 N pull.',[
      t('Assume continuous aligned fibers, perfect bonding and common axial strain. With no voids the matrix fraction is 0.40. The fiber and matrix terms in the modulus are 0.60(70) = 42 GPa and 0.40(3) = 1.2 GPa. Together they give E₁ = 43.2 GPa.'),
      t('The fiber load is 4320 × 42/43.2 = 4200 N. The remaining 120 N passes through the matrix.')],
      'The two forces recover the applied load. Equal strain allows a large difference in stress.'),
    ex('Replace fibers with ideal layers','For a repeated series stack with fractions 0.60 and 0.40 and scalar moduli 70 and 3 GPa, find the effective modulus normal to the layers.',[
      t('Sum the compliances as 0.60/70 + 0.40/3 = 0.14190 per GPa.'),
      t('Inversion gives 7.047 GPa. This is well below the parallel value of 43.2 GPa for the same fractions.')],
      'Both scalar estimates lie between 3 and 70 GPa.')
  ],
  practice:[
    num('An equal mass of each constituent is mixed without voids. Fiber density is 2.0 g/cm³ and matrix density is 1.0 g/cm³. Find the fiber volume fraction.','Fiber fraction','',1/3,.0005,'Choose one gram of each material.',[
      t('Take 1 g of each constituent. Dividing mass by density gives 0.50 cm³ of fiber and 1.00 cm³ of matrix. The volume fraction of fiber is 0.50/1.50 = 1/3 ≈ 0.3333.')],
      'Equal densities would give equal volumes. Here the fiber is twice as dense, so it occupies half as much volume as the matrix.',[[.5,'You have found the mass fraction. Use volumes in this model.']]),
    num('A continuous aligned composite has Vf = 0.55, Ef = 120 GPa and Em = 4 GPa. Compute E1 with the equal-strain approximation.','Longitudinal modulus','GPa',67.8,.01,'Use 0.45 for the matrix fraction.',[
      t('Multiply and sum to get 0.55 × 120 + 0.45 × 4 = 67.8 GPa.')],
      'The matrix contributes 1.8 GPa of the total.'),
    num('Equal thicknesses of two ideal layers have moduli 80 GPa and 5 GPa. Find the equal-stress modulus normal to the layers.','Series modulus','GPa',160/17,.005,'Average the two reciprocals and invert.',[
      t('The compliance is 0.5/80 + 0.5/5 = 0.10625 per GPa. Inverting gives 9.412 GPa.')],
      'Most of the extension occurs in the compliant layer.',[[42.5,'That arithmetic average comes from the parallel construction.']]),
    decide('A supplier gives a single modulus from an aligned tensile coupon. Which evidence is most relevant before using that number at a bolted hole loaded across the fibers?',[
      ['More tests and repeats along the fibers.','This improves repeatability information in the original direction.'],['A polished section and a count of the plies.','It cannot establish load transfer or bearing damage.'],['Transverse and shear data plus a bearing test.','These address direction, contact and local damage around the hole.']],2,'Trace the force around the cut fiber ends.',[
      t('The bolt introduces concentrated contact, matrix shear and stresses across the reinforcement. A coupon with the right layup and hole geometry tests those mechanisms.')],
      'Material direction belongs on the drawing and the test request.')
  ],
  assignment:assignment('Audit the fiber content from two measurements','A nominally void-free strip has density 1.85 g/cm³. Its aligned tensile modulus is 32 GPa. The specified constituents have densities 2.5 and 1.2 g/cm³ and axial moduli 74 and 4 GPa for fiber and matrix respectively. For this consistency check assume a two-constituent mixture with no voids, full alignment, equal axial strain and no grip compliance. Treat the reported numbers as exact.',
    ['Infer fiber volume fraction from density and predict longitudinal stiffness.','Infer a fraction from stiffness and compare its implied density with the measured value.','Propose a test that separates an error in fraction from an error in alignment or stiffness measurement.'],
    [t('Density gives Vf = (1.85 − 1.2)/(2.5 − 1.2) = 0.50. The common-strain prediction is 0.50 × 74 + 0.50 × 4 = 39 GPa, 7 GPa above the measurement.'),
     t('Inverting the stiffness law instead gives (32 − 4)/(74 − 4) = 0.40. This would imply 0.40(2.5) + 0.60(1.2) = 1.72 g/cm³, a deficit of 0.13 g/cm³ relative to the measured density. The ideal model cannot reproduce both observations with one fraction.'),
     t('Measure constituent area fraction and voids on representative sections, inspect orientation and repeat the axial strain measurement over the gauge length with independent instrumentation. Grip displacement can include machine compliance. An apparent deficit by itself cannot identify the cause.')]),
  readings:[reading("DoITPoMS · Mechanics of Fibre-reinforced Composites","https://www.doitpoms.ac.uk/tlplib/fibre_composites/index.php",'Compare the two ideal load paths with an actual fiber cross section.'),reading("DoITPoMS · Introduction To Anisotropy","https://www.doitpoms.ac.uk/tlplib/anisotropy/index.php",'Identify which material directions can be exchanged without changing the elastic response.')]
} satisfies Week
