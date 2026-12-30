import figuresE1 from '../figures/returns/manufacture/E1'
import figuresE2 from '../figures/returns/manufacture/E2'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Carry feature limits through an assembly gap',
    repair: {
      title: 'Pair opposite tolerance endpoints for a difference',
      why: 'The dimension chains from Engineering Graphics tell you what a process must hold before you compare equipment or inspect a batch.',
      url: '/courses/graphics/04',
      steps: [
        text('A tongue spans 9.94 to 10.02 mm. Its mating slot spans 10.04 to 10.10 mm. Assume every size pairing is possible.'),
        text('The tightest gap is the smallest slot minus the largest tongue, 10.04 − 10.02 = 0.02 mm. The widest is 10.10 − 9.94 = 0.16 mm.'),
        text('The gap range spans 0.14 mm, the sum of the two individual tolerance widths.')
      ]
    },
    checks: [
      {...numerical("A pocket depth can be 8.12 to 8.20 mm. An insert thickness can be 8.05 to 8.15 mm. Every combination is possible. Define recess as depth minus thickness. Find the minimum signed recess.",
        "Minimum recess", "mm", -0.03, 0,
        "Use the shallowest pocket and the thickest insert.", [
          text("The recess decreases as the pocket gets shallower or the insert gets thicker."),
          text("At the two limiting sizes the result is 8.12 − 8.15 = −0.03 mm."),
        ],
        "A negative recess means the insert can stand 0.03 mm proud of the surface.",
        [[0.07, "Using both low endpoints gives 0.07 mm. A thicker insert reduces the recess further."], [0.15, "0.15 mm is the maximum recess."]]),context:"length limit",
        limitFeedback:{
          below:"This result is more negative than any allowed combination. Pair the shallowest pocket with the thickest insert and keep the signed order.",
          above:"The adverse endpoint pair produces a lower signed recess. Check the possibility that the insert projects above the surface.",
        }},
      decide('A stack uses two spacers, each specified as 5.00 ± 0.04 mm. Without sorting or any restrictions on size pairing, which symmetric band about 10.00 mm is the narrowest guaranteed to contain every stack?',
        [['±0.04 mm', 'Both spacers could be high at the same time.'],
         ['±0.08 mm', 'The end combinations are 4.96 + 4.96 and 5.04 + 5.04 mm.'],
         ['±0.057 mm', 'Combining widths by a root sum of squares does not cover simultaneous endpoint errors.']],
        1, 'Build one stack using both largest spacers and another using both smallest.',
        [text('The extreme stacks are 9.92 and 10.08 mm.'),text('Both extremes are permitted and differ from nominal by 0.08 mm.')],
        'A wider band would also contain the parts. Any smaller band excludes at least one permitted stack.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Convert stock volume and density to mass',
    repair: {
      title: 'Keep area, volume and density in compatible units',
      why: 'The mass estimate used for a material choice also predicts how much stock a process consumes and how much leaves as scrap.',
      url: '/courses/materials/01',
      steps: [
        text('A solid blank measures 20 × 15 × 10 mm. Its volume is 3000 mm³, or 3 cm³. At an assumed density of 8 g/cm³, its mass is 24 g.'),
        text('Removing 500 mm³ removes 0.5 cm³ or 4 g. The remaining piece has a mass of 20 g.'),
        text('At fixed density the removed mass fraction and removed volume fraction must match.')
      ]
    },
    checks: [
      decide('A solid cylindrical blank keeps the same length and material. Its diameter increases by 20%. By what percentage does its mass increase?',
        [['20%', 'The cross-sectional area contains two factors of the diameter.'],
         ['72.8%', 'This would also increase the length by 20%.'],
         ['44%', 'The diameter factor 1.2 enters twice at fixed length and density.']],
        2, 'Form the ratio of πd²L/4 for the two sizes.',
        [text('The mass ratio is 1.2² = 1.44.'),text('The increase is the excess over one, so the mass rises by 44%.')],
        'The same ratio follows from the areas of the two circular end faces.'),
      numerical('A solid plate of density 2.7 g/cm³ receives one cylindrical through hole of diameter 10 mm through a 12 mm thickness. Ignore burrs and material deformation. What mass is removed?',
        'Removed mass', 'g', 0.81*Math.PI, 0.002, 'Work in centimeters before forming the hole volume.',
        [text('The hole has radius 0.50 cm and length 1.20 cm. Its volume is π × 0.50² × 1.20 = 0.30π cm³.'),
         text('Multiplying by 2.7 g/cm³ gives 0.81π g, about 2.545 g.')],
        'The 1 cm by 1 cm square prism enclosing the hole has a mass of 3.24 g. The cylindrical removal is π/4 of that amount.',
        [[3.24*Math.PI, 'Using the diameter as the radius quadruples the mass.'], [0.30*Math.PI, '0.30π is the volume in cubic centimeters. Density supplies the mass conversion.']])
    ]
  },
  {
    skill: 'Distinguish repeated readings from independent parts',
    repair: {
      title: 'Identify the unit that entered the sample',
      why: 'Statistics distinguishes part-to-part variation from repeated observations of one part. A process trial needs the right source of variation.',
      url: '/courses/statistics/01',
      steps: [
        text('Five randomly selected pins are each measured three times. There are 15 readings but only five sampled pins.'),
        text('Compare the three readings on a pin to study repeat scatter. To give each pin equal weight in a batch mean, first form its own mean and then average the five means.'),
        text('With the same read count on every pin this equals the pooled reading mean. Unequal repeat counts break that equality in general.')
      ]
    },
    checks: [
      decide('One machined ring is removed, remounted and measured 30 times under a fixed procedure. Which question can these data directly address?',
        [['How much do repeated setups vary on this ring?', 'The trial changes the setup while keeping the part fixed.'],
         ['How much do rings vary across the lot?', 'Only one ring contributes data. Other rings may have different sizes.'],
         ['How much does tool wear shift size during the shift?', 'The repeated checks follow a single finished ring rather than parts cut at different times.']],
        0, 'Which physical item was resampled and which was held fixed?',
        [text('The operation repeated 30 times is remounting and reading a particular ring.'),text('The observed scatter includes the effects of this setup and measurement procedure for that ring.')],
        'A sample of different rings would be needed to estimate part-to-part variation.'),
      numerical('Pin A is measured once at 12.02 mm. Pin B is measured three times at 11.96, 11.98 and 12.00 mm. Find the mean diameter estimate that gives each pin equal weight.',
        'Equal-pin mean', 'mm', 12, 0.0001, 'Assign half the total weight to each physical pin.',
        [text('Pin B averages 11.98 mm. Pin A contributes 12.02 mm.'),text('Their equal-weight mean is (11.98 + 12.02)/2 = 12.00 mm.')],
        'The two pin estimates are 0.02 mm on opposite sides of 12 mm.',
        [[11.99, 'Pooling four readings gives pin B triple the weight of pin A.'], [11.98, '11.98 mm is the mean for pin B alone.']])
    ]
  }
] satisfies Entry[]
