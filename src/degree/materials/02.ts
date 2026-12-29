import figures from '../figures/materials/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Crystal directions, planes and diffraction',
  question:'An X-ray peak moves to a smaller angle after processing. Did the spacing between planes increase, and is that enough to establish a tensile stress?',
  goals:['Distinguish a lattice direction from a family of parallel planes.','Compute cubic interplanar spacings and interpret a diffraction angle.','Separate a change in measured spacing from a conclusion about its cause.'],
  needs:['Cubic cells and lattice parameters.','Three-dimensional vectors and trigonometry.'],workshop:'01-02',
  onPaper: {
    after:"Translate the diffraction instrument’s reading",
    title:"How much did the plane spacing change?",
    ask:"An initially calibrated diffractometer reports a first-order specimen line at 2θ = 60.00° and a stable reference line at 80.00°. After loading the specimen, the same lines read 59.80° and 80.20°. Assume constant wavelength and a single additive zero shift in reported 2θ, common to both lines. Did the specimen spacing increase by more than 0.50%? Would ignoring the reference change the decision?",
    steps:[
      {text:"The reference reveals a +0.20° instrument shift. Subtract that shift from the final specimen observation before halving. The corrected angles θ are 30.00° initially and 29.80° under load."},
      {text:"Divide the two Bragg relations to remove the unknown wavelength. The smaller angle requires larger spacing along the plane normal.",
        math:"\\frac{d_1-d_0}{d_0}=\\frac{\\sin30.00^\\circ}{\\sin29.80^\\circ}-1\\approx0.006089"},
      {text:"The spacing increases about 0.609%, above the limit. Ignoring the reference would use half the raw 59.80° and incorrectly put the increase below the limit.",
        math:"\\frac{\\sin30.00^\\circ}{\\sin29.90^\\circ}-1\\approx0.003034"},
    ],
    verify:"The corrected specimen line moved −0.40° on the instrument scale. Restoring the +0.20° drift reproduces the observed −0.20°. A change in the reference spacing itself would invalidate that correction.",
  },
  sections:[
    s('Describe a repeatable direction',
      t('Draw a cubic unit cell with mutually perpendicular edges of length a. Write endpoints as fractions of the cell edges. Subtract the starting coordinates from the ending coordinates and reduce to the smallest proportional integers. Square brackets denote the direction.'),
      t('For a line from (0, 1, 0) to (1, 0, 1), the increments are 1, −1, 1. A bar over the second index denotes the negative sign. The segment length depends on the actual increments before reduction. A direction label alone cannot specify that length.',String.raw`[1\bar{1} 1],\qquad \ell=a\sqrt{1^2+(-1)^2+1^2}=a\sqrt3`),
      t('A set of symmetry-related directions forms a family. For example, the cube axes belong to the same family in a cubic crystal. In a textured sheet, many grains may present similar directions to an applied load. An isotropic average may then miss a systematic effect.')),
    s('Label the plane by its intercepts',
      t('Express the intercepts along the crystal axes in cell units and take reciprocals. For an orientation, multiply by a common denominator and reduce to the smallest integer triple. When a diffraction peak is labeled with specific indices, keep them in the spacing calculation. For example, (200) and (100) are parallel but have different spacings. A parallel axis has an infinite intercept and contributes zero. For a plane through the origin, use a parallel member away from it.'),
      t('A plane intersecting x at a and y at a and parallel to z has indices (110). In cubic axes its normal is the direction [110]. The same shortcut for a plane normal generally fails in noncubic systems.'),
      t('For cubic cells a plane family can be represented by hx + ky + lz = na with coordinates in length units. Increasing the integer n by one changes the right-hand side by a. Divide by the length of the normal coefficient vector for the spacing.',String.raw`d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}`)),
    {title:'Which part of a direction lies in the crystal plane?',steps:[
      {text:'In a cubic crystal, a displacement points along [1, 0, 1]. Find its direction projected into the plane with indices (1, −1, 0). The plane may be translated through the origin for this direction calculation.'},
      {text:'Use d = (1, 0, 1) and normal n = (1, −1, 0). Both lengths are √2, so the cosine of the angle to the normal is 1/2. The direction makes 60° with the normal and just 30° with the plane.'},
      {text:'Subtract the perpendicular part. Since n has not yet been normalized, divide by its squared length.',
        math:'d_{\\parallel}=d-\\frac{d\\cdot n}{n\\cdot n}n=(\\tfrac12,\\tfrac12,1)'},
      {text:'Clearing fractions gives the projected direction [1, 1, 2]. Dotting with the normal gives zero. The projected length is √3/2 of the original length. Writing the direction as integers preserves its orientation while changing the numerical length.'},
      {text:'This tests geometry only. A direction lying in the plane still needs a material-specific slip mechanism before treating it as a physical slip direction.'}
    ]},
    s('Translate the diffraction instrument’s reading',
      t('Parallel rays scattered from adjacent planes have a path difference of 2d sin θ. Constructive interference occurs at an integer multiple of the wavelength. The scattering angle reported by many instruments is 2θ, twice the angle to the planes.',String.raw`n\lambda=2d\sin\theta`),
      t('Use the assigned reflection order and indices. The geometry describes peak positions. A crystal basis can eliminate a geometrically possible peak by cancellation. Do not infer which peaks must appear from spacing alone.'),
      t('With a stress-free spacing d₀ for the same reflection and material condition, the lattice strain along the plane normal is (d − d₀)/d₀. Composition, temperature, calibration and indexing also shift peak locations. Inferring a stress state requires reference data, elastic response and enough independent directions.'))
  ],
  worked:[
    ex('Index an oblique plane','A cubic plane crosses x at a, y at 2a and runs parallel to z. Identify its orientation and the spacing for the reduced integer indices.',[
      t('The reciprocals are 1, 1/2 and 0. Clear the denominator to obtain (210).'),
      t('The spacing of the (210) planes is a/√5. The originally drawn plane satisfies 2x + y = 2a, the second parallel member from the origin.')],
      'A direction [1, −2, 0] lies in the plane because its dot product with the normal is zero.'),
    ex('Predict a first-order peak','A cubic material has a = 0.405 nm. For an allowed (111) reflection, predict 2θ using λ = 0.154 nm and first order.',[
      t('The spacing is 0.405/√3 = 0.23383 nm. Then sin θ = 0.154/(2 × 0.23383) = 0.3293.'),
      t('Taking the inverse sine gives θ ≈ 19.2265°. Doubling before rounding gives an instrument reading of 2θ ≈ 38.45°.')],
      'The sine argument is dimensionless and smaller than one.'),
    ex('Interpret a small shift','A spacing inferred from the same indexed peak changes from 0.21000 nm to 0.21105 nm. Find the fractional increase.',[
      t('Subtract and divide by the original spacing. The ratio is 0.00105/0.21000 = 0.00500.'),
      t('This is 0.500%, or 5000 microstrain if the first spacing is a valid stress-free reference under comparable conditions.')],
      'The new peak should move toward smaller angle at fixed wavelength.')
  ],
  practice:[
    num('In a cubic cell of side 0.400 nm, find the length of a face diagonal between opposite corners.','Length','nm',.4*Math.SQRT2,.0005,'The two edges are perpendicular.',[
      t('The diagonal is 0.400√2 = 0.5657 nm.')],
      'A body diagonal would involve three edge contributions.'),
    decide('A plane is parallel to the x and z axes and crosses the y axis at one cell edge. Which indices give its orientation?',[
      ['(101)','This plane is parallel to y.'],['(010)','Only the y intercept is finite.'],['(111)','All three intercepts would be finite.']],1,'Use a reciprocal of zero for an infinite intercept.',[
      t('The intercepts in cell units are infinity, one and infinity. Their reciprocals are zero, one and zero.')],
      'In this cubic example [010] points normal to the plane.'),
    num('A cubic crystal has a = 0.480 nm. Find the (220) spacing.','Plane spacing','nm',.480/Math.sqrt(8),.0002,'Use the actual indices specified for diffraction.',[
      t('Divide 0.480 by √(4 + 4 + 0) to get 0.16971 nm.')],
      'The (220) spacing is half the (110) value.'),
    num('A first-order peak occurs at an instrument reading 2θ = 44.0°. Use λ = 0.154 nm to infer d.','Spacing','nm',.154/(2*Math.sin(22*Math.PI/180)),.0003,'Halve the instrument angle.',[
      t('Compute 0.154/(2 sin 22°) = 0.20555 nm.')],
      'Doubling the recovered d times sin 22° must give the incident wavelength.')
  ],
  assignment:assignment('Audit two diffraction records','A cubic material has an allowed (200) peak at 2θ = 60.0° before processing and 2θ = 59.6° after. Both scans use λ = 0.154 nm, first order. Assume temporarily that the change is a uniform change of cubic lattice parameter.',
    ['Recover d and a in each state.','Calculate the fractional spacing change and its sign.','A report calls this proof of uniaxial tension. Explain what else would have to be established and propose a reference measurement.'],
    [t('The initial θ is 30.0° and d is 0.1540 nm. For (200) the cell edge is twice d, giving 0.3080 nm. After processing θ is 29.8°, d is about 0.15494 nm and a about 0.30988 nm.'),
     t('The ratio sin 30°/sin 29.8° minus one is about +0.00609, an increase of about 0.61%.'),
     t('Check the angular calibration and compare with a stress-relieved sample of the same composition and thermal history at the same temperature. Measure several orientations and specify the elastic model. One measured spacing shift gives a single strain projection. Even uniform thermal expansion could produce that shift. Uniaxial tension generally gives different longitudinal and transverse strains, so test both directions before treating uniform scaling of the cell as a stress model.')]),
  readings:[reading("DoITPoMS · Lattice Planes and Miller Indices","https://www.doitpoms.ac.uk/tlplib/miller_indices/index.php",'Draw the intercepts for a plane with one zero and one negative index.'),reading("MIT OpenCourseWare · 16. Crystallographic Notation & X-Rays","https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/crystalline-materials/16-crystallographic-notation-x-rays/",'Relate the angle of a diffraction peak to the plane spacing.'),reading("DoITPoMS · Crystallography","https://www.doitpoms.ac.uk/tlplib/crystallography3/index.php",'Compare direction conventions in cubic and noncubic crystals.')]
} satisfies Week
