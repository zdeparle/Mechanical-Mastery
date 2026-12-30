import figures from '../figures/graphics/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Shaft and hole fits',
  question:'The pin enters the fixture at the start of a shift and jams after warm-up. How far can the diameter limits explain what happened?',
  goals:['Classify a fit using extreme hole and shaft sizes.','Distinguish diametral clearance from radial gap and allowable center displacement.','Estimate the influence of unequal temperatures and identify effects a size-only calculation leaves open.'],
  needs:['Bilateral and unilateral limits','Thermal expansion supplied in the problem'],workshop:'12-01',
  sections:[
    s('Subtract the material that occupies the hole',
      t('Consider a cylindrical pin of diameter Dₛ inside a cylindrical bore of diameter Dₕ. Assume geometrically ideal, straight, round features of uniform size at a common reference temperature. Define diametral clearance C as hole diameter minus pin diameter. A negative value represents diametral interference.'),
      t('For independent limits, the tightest combination is the smallest hole with the largest shaft. The loosest combination is the largest hole with the smallest shaft.',String.raw`C_{\min}=D_{h,\min}-D_{s,\max},\qquad C_{\max}=D_{h,\max}-D_{s,\min}`),
      t('A strictly positive interval guarantees size clearance. A strictly negative interval guarantees size interference. An interval spanning both signs describes a transition fit. If an endpoint is zero, state explicitly that a line-to-line combination is allowed. This avoids promising free motion when the margin vanishes.')),
    s('Watch the factor of two',
      t('When the axes coincide, the radial gap on one side is C/2. If a parallel pin axis shifts sideways by e, the gap on the near side becomes C/2 − e and the far side opens to C/2 + e. The limiting offset before contact in this ideal geometry is C/2.',String.raw`g_{\rm near}=\frac{D_h-D_s}{2}-e`),
      t('Draw the maximum and minimum material cases with the scale exaggerated. For a hole, more material means a smaller opening. For a shaft, more material means a larger diameter. Limits on size alone may leave taper, surface texture, straightness, alignment and mating feature location to be checked separately.'),
      t('A design table can specify a named fit under a declared standard. Use the actual diameter band and governing edition to obtain limits. Here every exercise provides explicit limits so the arithmetic can be checked independently of a particular table.')),
    s('Move both limits to operating temperature',
      t('An unconstrained, uniformly heated ring with a uniform isotropic expansion coefficient expands its bore as well as its outside. With small thermal strain, multiply each reference diameter by one plus its own thermal strain. Use the temperature change of each member.',String.raw`C(T)\simeq D_{h0}(1+\alpha_h\Delta T_h)-D_{s0}(1+\alpha_s\Delta T_s)`),
      t('During warm-up, a steel shaft can be much hotter than its surrounding housing. A cold clearance that disappears in this model warrants a closer look at temperature measurements and constraints. A press fit also develops elastic pressure. Predicting that pressure takes more than the diameter difference.')),
    {title:'Can a larger hole lose operating clearance?',steps:[
      {text:'Two alternatives take the same straight pin. At the operating temperature the largest possible pin diameter is 12.008 mm. Alternative A guarantees a bore diameter of at least 12.040 mm with center offset at most 0.009 mm. Alternative B raises those figures to 12.060 and 0.024 mm. Treat the axes as parallel and allow the worst cases to coincide.'},
      {text:'Sketch the smaller circle displaced toward the nearest wall. The diameter difference supplies room on both sides. The offset spends room on one side only.',
        math:'g_{\\min}=\\frac{D_{\\min}-d_{\\max}}2-e_{\\max}'},
      {text:'A guarantees 0.007 mm at the closest wall. B guarantees only 0.002 mm. The larger bore gains 10 µm of radial room but allows another 15 µm of misalignment. For a 5 µm near-wall requirement, only A has enough guaranteed clearance.'}
    ]}
  ],
  worked:[
    ex('A guaranteed gap','A hole spans 18.000 to 18.018 mm. A shaft spans 17.971 to 17.982 mm. Find the fit interval.',[
      t('The smallest clearance is 18.000 − 17.982 = 0.018 mm. The largest is 18.018 − 17.971 = 0.047 mm.'),
      t('The diametral clearance is 18 to 47 μm. At the tight limit the centered radial gap is only 9 μm.')],
      'The clearance range width of 29 μm equals the sum of the two size tolerance widths.'),
    ex('Pairing a bore and a pin','A bore can be 25.000 to 25.021 mm and a pin 25.010 to 25.023 mm. What should an assembler expect from size alone?',[
      t('The smallest signed clearance is −0.023 mm. The largest is +0.011 mm.'),
      t('Both interference and clearance are allowed. The endpoints alone say nothing about what fraction of parts will press together.')],
      'A transition fit is compatible with several different manufacturing distributions.'),
    ex('A shaft runs hot','A 20.000 mm shaft runs 50 K hotter than its reference state. The bore remains at 20.010 mm. Use a shaft coefficient of 12 × 10⁻⁶ per K and free expansion.',[
      t('The shaft grows 20.000 × 12 × 10⁻⁶ × 50 = 0.012 mm. Its free diameter would become 20.012 mm.'),
      t('The calculated clearance changes from +0.010 to −0.002 mm. Interference is possible if contact does not change the temperatures or geometry first.')],
      'The free expansion comparison flags contact. It cannot predict seizure or the contact pressure.')
  ],
  practice:[
    num('A bore ranges from 30.010 to 30.030 mm. A pin ranges from 29.995 to 30.005 mm. Find the minimum diametral clearance.','Minimum clearance','μm',5,.001,'Pair the smallest hole with the largest pin.',[t('The difference 30.010 − 30.005 = 0.005 mm is 5 μm.')],'The maximum diametral clearance is 35 μm.'),
    decide('A fit permits diametral clearances from −8 μm to +14 μm. Which conclusion is supported by these limits?',[
      ['Clearance is assured for the mating sizes.','Some pairs have negative free clearance.'],['Half the size pairs will have interference.','Limits do not specify probability.'],['Either interference or clearance can occur.','Both signs occur in the interval.']],2,'Separate allowed combinations from their likelihood.',[t('This is a transition fit in the ideal size model.')],'Sampling and process information are needed for a yield prediction.'),
    num('A parallel circular pin has 38 μm diametral clearance. Its center shifts 7 μm toward one wall from the concentric position. Find the remaining gap on the near side.','Near gap','μm',12,.001,'Halve diametral clearance before subtracting the offset.',[t('The initial centered gap is 19 μm. The offset reduces it to 12 μm.')],'The far gap is 26 μm. Both gaps add to 38 μm.',[[31,'The stated 38 μm covers both sides of the pin.']]),
    num('A shaft of initial diameter 40 mm expands freely and uniformly with linear expansion coefficient 11 × 10⁻⁶ per K. The bore stays fixed. Estimate the temperature increase that consumes a 22 μm diametral gap.','Temperature increase','ΔK',50,.001,'Convert the original diameter to μm and equate growth to the gap.',[t('Growth is 40000 × 11 × 10⁻⁶ = 0.44 μm per K. Divide 22 by 0.44 to obtain 50 K.')],'This is the line-to-line limit in the ideal model.')
  ],
  assignment:assignment('Screen a warm locating pin','A fixture bore has limits [16.000, 16.016] mm. A removable pin has limits [15.970, 15.984] mm. The housing and pin are free to expand. Use coefficients of 23 and 12 μm/(m·K) respectively. The housing warms by 10 K and the pin by 50 K from the reference temperature. Assume ideal cylinders with parallel axes.',[
    'Calculate the cold and warm diametral clearance limits using the actual limiting sizes. Include a cross section with the near and far gaps identified.',
    'The pin center can be displaced 6 μm from the bore axis. Check for a positive near-side gap in the worst cold and warm cases.',
    'Find the largest offset that would retain a 1 μm minimum wall gap when warm. Name a geometric assumption that would need checking before predicting actual insertion.'
  ],[
    t('Cold clearances range from 16 to 46 μm. When warm, the limiting pairs give 16.000 × 1.00023 − 15.984 × 1.00060 and 16.016 × 1.00023 − 15.970 × 1.00060 mm, or about 10.090 and 40.102 μm.'),
    t('Along the line of centers the two free radial gaps are half the diametral clearance minus and plus the offset. At 6 μm offset the cold limiting pair gives 8 − 6 = 2 μm near and 8 + 6 = 14 μm far. The warm minimum diametral clearance before rounding is 10.0896 μm. At 6 μm offset the free near-side gap becomes 10.0896/2 − 6 = −0.9552 μm. This predicts overlap of the unconstrained geometries. It cannot determine the contact pressure.'),
    t('The allowable offset is at most 10.0896/2 − 1 = 4.0448 μm. If reporting in 0.001 μm increments, use at most 4.044 μm to guarantee the gap under this model. Check relative tilt along the engagement length and actual surface form before treating it as an insertion guarantee.')
  ]),
  readings:[reading('Mechanical assembly · Limits and fits','https://www.tce.edu/sites/default/files/PDF/Mech-Assembly-Engineering.pdf#page=24','Compare the relative locations of the hole and shaft limit intervals.'),reading('Engineering LibreTexts · Dimensioning and tolerancing','https://eng.libretexts.org/Courses/Western_Technical_College/Inventor_Parametric_Design%3A_Level_1_%28Bahl%29/01%3A_Technical_Drawings/1.01%3A_Understanding_Technical_Drawings/1.1.06%3A_Dimensioning_and_Tolerancing','Check which limits are imposed by the product definition and which dimensions describe assembly behavior.')]
} satisfies Week
