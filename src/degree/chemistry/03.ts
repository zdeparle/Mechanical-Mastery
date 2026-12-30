import figures from '../figures/chemistry/03'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Bonding, geometry and polarity',
  question:'Two molecules both contain strongly polar bonds. Why might just one of them turn to align with an electric field?',
  goals:['Count valence electrons and test a Lewis structure by formal charge.','Infer molecular shape from electron domains.','Sum bond dipoles as vectors and distinguish a molecular dipole from an induced one.'],
  needs:['Electron configurations.','Components of a vector and angles in degrees.'],workshop:'01-02',
  onPaper: {
    after:"Add the arrows",
    title:"Do equal pairs cancel in a tetrahedral molecule?",
    ask:"Four physical bond dipoles point outward along the directions of a regular tetrahedron. Two A bonds have magnitude 1.60 each and two B bonds have magnitude 1.00 each, all in the same dipole unit. The cosine of any angle between distinct bonds is −1/3. In this model, does the molecule have a permanent dipole? Find its magnitude and its angle to either A bond. Ignore other contributions.",
    steps:[
      {text:"Imagine reducing each A bond to 1.00. Four equal vectors from the center toward the corners sum to zero. Only the excess 0.60 along each A direction remains. Call the unit vectors along those directions a and b.",
        math:"\\boldsymbol p=0.60(\\boldsymbol a+\\boldsymbol b)"},
      {text:"The two excess vectors meet at an obtuse angle. They do not oppose one another along a straight line. Use their dot product to compute the squared magnitude.",
        math:"|\\boldsymbol p|^2=0.60^2[2+2(-1/3)]=0.48"},
      {text:"The permanent dipole has magnitude about 0.693 and points along the bisector toward the A pair. Its angle to either A bond is half the angle between the two.",
        math:"\\phi=\\tfrac12\\cos^{-1}(-1/3)\\approx54.74^\\circ"},
    ],
    verify:"Each excess contributes 0.60 cos φ along the bisector and the transverse parts cancel. Swapping the two bond magnitudes reverses the net direction while preserving its length.",
  },
  sections:[
    s('Place the electrons',
      t('When two atoms approach each other, attractive interactions compete with repulsion. A minimum in potential energy identifies a stable separation for a bound pair. Ionic models emphasize charged species in a lattice. A covalent picture emphasizes electron pairs shared by neighboring atoms. Many bonds have features of both.'),
      t('For the small main-group molecules here, start with the outer-shell electrons of each neutral atom. For example, the 2s² 2p⁴ outer shell of oxygen contributes six valence electrons. Sum these counts over the atoms in the formula. Add one per negative charge and subtract one per positive charge. Connect a skeleton with single bonds, complete terminal shells and put remaining pairs on the center. Hydrogen has room for two electrons. Period-two C, N and O usually seek eight in this bookkeeping.'),
      t('If the center falls short, try sharing a terminal lone pair as an additional bond. For each atom let V be its neutral valence count, N its nonbonding electron count and B the total number of electrons in bonds touching that atom. Assign it all of N and half of B. A double bond contributes four electrons to B at each end. The sum of formal charges must match the net charge. Formal charge describes a drawing and need not equal the physical partial charge. You can apply the counting rule to any proposed drawing. Even a correct charge sum does not show that a particular central atom can support the number of assigned bonds. Check the shell count separately.',String.raw`q_{\rm formal}=V-N-\frac{B}{2}`)),
    s('Separate the shape from the electron arrangement',
      t('For a first prediction count regions of electron density at the center. A single, double or triple bond each points toward one neighbor and counts as one domain. A lone pair occupies a domain too.'),
      t('Two domains favor opposite directions. Three favor a plane with roughly 120° between directions. Four favor tetrahedral directions with angles near 109.5°. Name the molecular shape from atom positions after you account for the lone pairs. Water has four domains at O but only two O–H bonds. It is bent.'),
      t('With four domains but only three bonded neighbors, the three neighbors form the base of a trigonal pyramid. The central atom sits off their plane. To test cancellation in an ideal tetrahedron, draw four equal arrows from the center to its corners. They sum to zero by symmetry. Removing one arrow leaves a resultant opposite the missing arrow.'),
      t('A double bond can sometimes be drawn in several equivalent places with the atoms fixed. These resonance contributors describe one electron distribution. If the sites are equivalent, labeling a particular site as permanently single-bonded because of one drawing breaks that symmetry.'),
      t('These are qualitative predictions. Lone pairs and multiple bonds can shift angles. A measured angle from a spectrum or structure determination supersedes the idealized one. Resonance can also help explain why several measured bond lengths match even when one drawing labels them differently.')),
    s('Add the arrows',
      t('An unequal sharing of charge creates a bond dipole. Use one arrow convention consistently. Electronegativity describes how strongly an atom in a bond attracts shared electrons. A chemical bond arrow may point toward the electron-rich end. The physical dipole vector used for torque points toward the positive end. Reversing every arrow together preserves the resultant magnitude. For a drawing with two equal bond contributions μ at angle θ, their components transverse to the bisector cancel. The two bisector components add.',String.raw`|\boldsymbol\mu_{\rm net}|=2\mu\cos(\theta/2)`),
      t('For unequal magnitudes u and v, use the first arrow as the x direction. The second contributes v cos θ along x and v sin θ along y. Add components before taking the length. Two perpendicular contributions of 3 and 4 in the same dipole unit give 5 in that unit.',String.raw`|\boldsymbol\mu_{\rm net}|^2=(u+v\cos\theta)^2+(v\sin\theta)^2=u^2+2uv\cos\theta+v^2`),
      t('Equal and opposite contributions in linear CO₂ give zero. With the same magnitudes at a bent angle they would leave a resultant. Real electron density can include contributions beyond this simple bond model.'),
      t('For a permanent dipole p directed from negative toward positive charge, the torque in a uniform field E is p × E. Its magnitude is greatest when the dipole is perpendicular to the field and zero along the field. A molecule with no permanent dipole can still polarize as the field redistributes its charge. Separating those responses matters when interpreting a dielectric measurement.'))
  ],
  worked:[
    ex('Resolve a carbon dioxide drawing','C contributes four valence electrons and each O six. Construct the neutral structure and count domains at C.',[
      t('There are 16 electrons. Two single bonds and three lone pairs on each oxygen would use all 16 and leave only four electrons around C.'),
      t('Share a lone pair from each O with C. Two double bonds and two lone pairs per O now give octets. Carbon has formal charge 4 − 8/2 = 0 and each oxygen 6 − 4 − 4/2 = 0.')],
      'Two domains at C imply a linear molecule. The double bonds do not create four directions.'),
    ex('Find a charge on nitrogen','Ammonium NH₄⁺ contains a nitrogen with five valence electrons in the neutral atom and four hydrogen atoms contributing one each. Does a lone pair remain?',[
      t('The count is 5 + 4 − 1 = 8. Four single bonds use all eight electrons.'),
      t('Nitrogen has formal charge 5 − 0 − 8/2 = +1. Each hydrogen has 1 − 2/2 = 0. The four bond directions form a tetrahedron.')],
      'The charges sum to +1. Adding a lone pair would violate the count.'),
    ex('A bent triatomic model','Use equal dipole magnitudes μ and a 120° bond angle. Report the net magnitude as a multiple of μ.',[
      t('Take both dipoles to point outward along their respective bonds. Each then makes 60° with the bisector, contributing μ/2 along it. Their perpendicular components cancel.'),
      t('The ratio is 2 cos 60° = 1. Reducing the angle would increase the ratio.')],
      'Adding the magnitudes alone gives an upper bound of two.')
  ],
  practice:[
    discrete(num('Count all valence electrons in CO₃²⁻. Neutral C supplies 4 and each O supplies 6. Enter the whole number.','Valence electron count','count',24,0,'The negative charge means additional electrons.',[
      t('One C and three O atoms supply 22 electrons. Add two to obtain 24.')],
      'One resonance drawing has two single bonds and one double bond. These use four shared pairs. With eight lone pairs the total is 12 pairs, or 24 electrons.',[[22,'Include the two electrons associated with the ion charge.']]),{count:['electron','electrons','valence electron','valence electrons']}),
    decide('A center has three single bonds to identical atoms and one lone pair. What shape does the domain model predict?',[
      ['Trigonal planar','This would leave out the lone pair.'],['Tetrahedral molecular shape','Four domains surround the center but one position has no atom.'],['Trigonal pyramidal','The lone pair occupies the fourth domain.']],2,'Draw four domains, then mark just the atom positions.',[
      t('Three bonded atoms take three corners of the approximate tetrahedron. The central atom sits out of their plane.')],
      'Ammonia is a familiar example.'),
    discrete(num('An oxygen in one carbonate drawing has three lone pairs and one single bond. Neutral O has V = 6. Give its signed formal charge in elementary-charge units as a number.','Formal charge number','',-1,0,'Assign one electron from the bond and six from the lone pairs.',[
      t('The oxygen is assigned seven electrons. Its formal charge is 6 − 7 = −1.')],
      'Two singly bonded oxygens can carry the total −2 in this drawing.'),{count:['e','elementary charge','elementary charges']}),
    num('Two equal bond dipoles enclose 90°. Report the magnitude of their resultant divided by the magnitude of one.','Magnitude ratio','',Math.SQRT2,.002,'A right triangle also gives the answer.',[
      t('The two perpendicular components each have magnitude μ. The resultant is √2 μ, so the ratio is 1.414.')],
      'The result falls between one and two.',[[2,'The arrows would have to be parallel for their full magnitudes to add.']])
  ],
  assignment:assignment('Audit a proposed dielectric explanation','A memo describes two isolated neutral model molecules AX₂ and BX₂. In each model the two terminal X atoms are equivalent. AX₂ has two central bonds and no central lone pairs. BX₂ has two central bonds and two central lone pairs. Model each bond by a dipole of magnitude μ pointing from the central atom toward X. Neglect any other contributions for this vector estimate. Use the measured 104° angle for BX₂.',
    ['Sketch both arrangements, marking central lone pairs and dipole arrows.','Compute both net dipoles in multiples of μ.','Assess the claim that a liquid of AX₂ could never respond to an applied field.'],
    [t('AX₂ has opposing directions. Its equal arrows cancel. The four domains of BX₂ leave a bent molecule, with transverse components still canceling.'),
     t('The BX₂ arrows lie 52° from the bisector, giving 2 cos 52° = 1.231 times μ. The value would go to zero at 180°.'),
     t('The inference about the liquid overreaches. An applied field can induce dipoles in AX₂, and neighbors can change the response. Compare measured permittivity at specified temperature and frequency before making a materials decision.')]),
  readings:[reading('OpenStax Chemistry 2e · Covalent bonding','https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding','Explain the stable separation on a pair potential curve.'),reading('OpenStax Chemistry 2e · Molecular structure and polarity','https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity','Compare the domain geometry and atom positions for water and carbon dioxide.')]
} satisfies Week
