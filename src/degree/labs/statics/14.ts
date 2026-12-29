import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  title:'Which positions can a frictional lift hold without drive force?',
  question:'A translating cam carries a vertical weight. Its measured drive force depends on sweep direction. Does that difference mean the underlying equilibrium moved?',
  predict:'Near the lowest point of a smooth cam, predict how the weight’s contribution to required drive force changes sign. Compare it with a force that always opposes sliding.',
  context:[
      t('Use one horizontal input coordinate x, positive to the right. Its follower rises by y under a constant 100 N downward weight. Assume y is a single quadratic function of x over the tabulated range. Ideal guides do no work. Inertia is negligible.'),
      t('The reversible drive demand G follows from virtual work. Add a constant sliding resistance f at the input in the direction of required travel. Both drive columns give signed force along positive x. At x equal to zero the two readings are sliding limits.',String.raw`G=W\frac{dy}{dx},\qquad F_{\rightarrow}=G+f,\qquad F_{\leftarrow}=G-f`),
      t('The ideal gravitational equilibrium occurs where G is zero. An independently specified static resistance of up to 5 N can also hold positions where the magnitude of G is at most 5 N.'),
    ],
  record:{
    title:'Forward and reverse force sweeps',
    method:'Synthetic geometry uses a quadratic lift law. Signed forces include a fixed magnitude of resistance opposing motion. Treat all supplied values as exact. Fit using the five interior stations and retain both endpoints as checks.',
    columns:['x (mm)', 'Lift (mm)', 'Right (N)', 'Left (N)'],
    rows:[
      [-12,2.88,-43,-53],
      [-8,1.28,-27,-37],
      [-4,0.32,-11,-21],
      [0,0,5,-5],
      [4,0.32,21,11],
      [8,1.28,37,27],
      [12,2.88,53,43],
    ]
  },
  tasks:[
    num('Use the two neighboring height readings to find the ideal signed drive force at x of +4 mm by a centered difference.',
      'Reversible drive force','N',16,0.01,
      'The input and output are both in millimeters. Their derivative is dimensionless.',[
      t('At zero and 8 mm, the rises are 0 and 1.28 mm. The centered slope is 1.28 divided by 8, or 0.16.'),
      t('The quadratic makes this derivative exact at 4 mm. Multiplying by 100 N gives positive 16 N.'),
    ],'The mean of the two signed drive readings there is also 16 N.',[
      [21,'That measured rightward force includes sliding resistance.'],
      [32,'The centered pair spans 8 mm in x, twice one station interval.']
    ]),
    num('Estimate f by averaging the half differences of the two drive readings at the five interior stations.',
      'Sliding resistance magnitude','N',5,0.01,
      'The difference between opposing sweeps contains the friction term twice.',[
      t('At −4 mm, for example, the readings differ by positive 10 N even though both drive forces are negative.'),
      t('All five differences equal 10 N. Halving the mean gives a sliding resistance magnitude of 5 N.'),
    ],'Equality with the supplied static bound is a separate exercise assumption. A sliding test alone would not establish the maximum static resistance.',[
      [10,'Each sweep carries an equal and opposite friction contribution.']
    ]),
    num('Find the full width in x over which the cam can remain at rest with zero drive and the given static resistance.',
      'Total passive holding width','mm',2.5,0.005,
      'Infer the slope of G from signed means on opposite sides of the center.',[
      t('The reversible demand rises from −16 N at −4 mm to +16 N at +4 mm. It is linear with slope 4 N per millimeter and passes through zero.'),
      t('Requiring its magnitude to be at most 5 N gives −1.25 through +1.25 mm. The total width is 2.50 mm.'),
    ],'Each held-out endpoint requires a reversible drive magnitude of 48 N and cannot remain supported by only 5 N of friction at the input.',[
      [1.25,'That is the largest displacement on one side of the central equilibrium.']
    ]),
    decide('A designer expects the unloaded drive to return the cam to exactly x equal to zero after any small displacement. What do the records and static bound support?',[
      ['The ideal minimum is stable, but a displaced position inside the holding interval can remain at rest.','Positive curvature gives restoring force while static friction can oppose that force over a finite range.'],
      ['Every point in the holding range is a minimum of gravitational potential.','Only the central point has zero lift slope in the fitted quadratic.'],
      ['The reversal of measured drive sign makes the center unstable.','The drive balances a restoring load. The load acts oppositely to the reversible drive force.']
    ],0,
      'Separate a potential-energy minimum from positions sustainable by friction.',[
      t('Positive slope of the reversible drive force implies positive curvature of potential energy.'),
      t('Static resistance can balance a small nonzero restoring force without motion. Exact passive recentering is therefore not assured.'),
    ],'An initial displacement of 1 mm requires only 4 N of holding resistance, inside the specified bound.'),
  ],
  report:assignment('Audit the drive work near the low point',
    'For a rightward movement from x equal to zero to +12 mm followed by a return, use both signed force sweeps. Check the work against the lift and the path length.',
    ['Predict the two endpoint force pairs from the interior fit.', 'Calculate external work in each direction and over the entire cycle.', 'Set a static-resistance requirement for passive holding offsets no larger than 0.50 mm.'],[
      t('At −12 mm the predicted pair is −43 and −53 N. At +12 mm it is 53 and 43 N. All four match the held-out readings.'),
      t('The weight gains 100 times 0.00288, or 0.288 J. Friction costs 0.060 J per leg. The drive supplies 0.348 J going right and receives 0.228 J returning.'),
      t('Net drive work is 0.120 J, equal to resistance times 24 mm of total sliding. The signed reverse displacement is essential.'),
      t('A 0.50 mm maximum static offset requires static resistance no greater than 2 N under this model. Check that lower resistance independently and assess dynamic settling before promising a return time.'),
    ]),
  readings:[
    reading('University of Illinois, TAM 210/211, virtual work','https://courses.physics.illinois.edu/tam210/sp2018/Lectures/Lect40_post.pdf','Relate compatible virtual displacements to the generalized force required for equilibrium.'),
    reading('OpenStax University Physics I, 8.4, Potential Energy Diagrams and Stability','https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability','Compare a potential minimum with a position held by an additional nonconservative force.'),
  ]
} satisfies Investigation
