import figuresE1 from '../figures/returns/robotics/E1'
import figuresE2 from '../figures/returns/robotics/E2'
import {discrete} from '../discrete'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Resolve a fixed link into Cartesian coordinates',
    repair: {
      title: 'Measure each direction from the declared reference',
      why: 'The coordinate constraints from Dynamics describe a point on a rotating link. A robot’s joint angles may be relative even when its endpoint is specified in a fixed frame.',
      url: '/courses/dynamics/01',
      steps: [
        text('A 200 mm link starts at (30, 10) mm. Its direction is 60° counterclockwise from positive x. The endpoint increment is (200 cos 60°, 200 sin 60°) mm.'),
        text('Adding the start gives approximately (130, 183.21) mm. The 30 and 10 mm offsets affect position but leave the link length unchanged.'),
        text('Subtract the start before checking length. The increment has magnitude 200 mm.')
      ]
    },
    checks: [
      decide('The first link of a planar arm points 40° counterclockwise from positive x. The second turns 70° clockwise relative to the forward direction of the first. Where does the second link point in fixed axes?',
        [['Up and right at +30°', 'The clockwise turn is larger than the initial counterclockwise angle.'],
         ['Down and right at −30°', 'Add the signed relative turn to the first absolute direction.'],
         ['Up and left at +110°', 'This would require both turns to be counterclockwise.']],
        1, 'Use positive angles for counterclockwise motion at both joints.',
        [text('The fixed direction of the second link is 40° − 70° = −30°.'),text('Its x increment is positive and its y increment is negative.')],
        'Turning the second link 30° counterclockwise from this pose would align it with positive x.'),
      numerical('A planar arm starts at the origin. A 120 mm first link points at +60° and an 80 mm second link at +180°, both measured from fixed positive x. Find the tip x coordinate.',
        'Tip x', 'mm', -20, 0.001, 'The two angles are already absolute. Project the two lengths separately.',
        [text('The first link adds 120 cos 60° = 60 mm in x.'),text('The second adds 80 cos 180° = −80 mm. The total is −20 mm.')],
        'The second link reaches 20 mm farther left than the first link reaches right.',
        [[20, 'A positive 20 mm would follow from treating 180° as a relative turn from 60°.'], [140, 'Adding both horizontal lengths as positive misses the leftward direction of the second link.']])
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Relate joint rate to endpoint velocity',
    repair: {
      title: 'Turn a radius through a quarter turn',
      why: 'The planar velocity equation from Dynamics gives the contribution of one moving joint to a robot tool’s Cartesian velocity.',
      url: '/courses/dynamics/06',
      steps: [
        text('A point is at (0.3, 0.4) m from a fixed pivot. For positive counterclockwise rate ω, rotating the radius by 90° gives (−0.4, 0.3) m.'),
        text('At 2 rad/s the velocity is (−0.8, 0.6) m/s. It has length 1 m/s, equal to rate times the 0.5 m radius.'),
        text('The dot product of velocity and radius is zero because this motion preserves distance to the pivot.')
      ]
    },
    checks: [
      numerical('A rigid arm turns clockwise at 3 rad/s about a fixed pivot. A marker is at (0.20, 0.15) m relative to the pivot in rightward x and upward y axes. Find the signed x velocity of the marker.',
        'Horizontal velocity', 'm/s', 0.45, 0.0001, 'A positive counterclockwise rate gives vₓ = −ωy. Insert a signed rate.',
        [text('Clockwise rotation makes ω = −3 rad/s.'),text('The horizontal component is −(−3)(0.15) = +0.45 m/s.')],
        'The y component is −0.60 m/s. Together the components give speed 0.75 m/s at radius 0.25 m.',
        [[-0.45, 'A counterclockwise rate would give a negative x component at this height.'], [0.75, '0.75 m/s is the full speed along the circular path.']]),
      decide('A rigid bar lies along positive x with its left end fixed. Which nonzero velocity is possible for the right end at that instant?',
        [['Purely rightward', 'An outward component would increase the bar length.'],
         ['Downward and leftward', 'A leftward component would shorten the bar at first order.'],
         ['Purely upward', 'A positive angular rate gives an upward tangent velocity here.']],
        2, 'Differentiate the fixed squared distance from the pivot.',
        [text('The velocity dot the radius must vanish. A horizontal nonzero radius therefore requires zero horizontal velocity.'),
         text('An upward velocity meets that constraint and corresponds to counterclockwise rotation.')],
        'A downward velocity would also be possible for reverse rotation. It would still have zero horizontal component.')
    ]
  },
  {
    skill: 'Resolve a wrapped encoder increment',
    repair: {
      title: 'Use a motion bound to select a signed count change',
      why: 'Mechatronics shows how a counter can wrap through zero. A robot’s estimated joint displacement can otherwise jump by a full turn between readings.',
      url: '/courses/mechatronics/03',
      steps: [
        text('A repeating counter runs from 0 through 99. A change from 97 to 4 has raw difference −93. Adding 100 gives another possible increment, +7.'),
        text('If the joint can move at most 20 counts in either direction between reads, only +7 survives.'),
        text('A bound allowing both −93 and +7 would leave the direction unresolved. The displayed count alone cannot select a history.')
      ]
    },
    checks: [
      decide('A position counter repeats every 256 counts. Two readings are 30 and 158. The joint may move up to 128 counts in either direction between them, inclusive. What signed increment is justified?',
        [['Either +128 or −128', 'The two increments differ by exactly one counter cycle and both meet the inclusive bound.'],
         ['Only +128', 'The raw difference is positive, but subtracting 256 gives another allowed increment.'],
         ['Only −128', 'A software convention that selects −128 does not exclude the other physical motion.']],
        0, 'Add or subtract a full cycle from the raw difference and check the bound at equality.',
        [text('The direct difference is 128 and the wrapped alternative is 128 − 256 = −128.'),text('Both lead to the same displayed count. More information is needed to determine the direction.')],
        'The next alternatives ±384 violate the motion bound. Exactly two increments remain.'),
      discrete(numerical('An encoder repeats from 0 through 1023 and then returns to 0. Two readings are 9 and 1017. Increasing count is positive. If the motion magnitude is below 40 counts between samples, find the signed count increment.',
        'Increment', 'counts', -16, 0, 'Test the direct difference and the difference after subtracting one full counter period.',
        [text('The direct difference is 1008 counts. The counter period is 1024 counts.'),text('Subtracting a period gives −16 counts, the only allowed increment.')],
        'Moving 9 counts backward reaches zero. Seven more backward counts reach 1017.',
        [[1008, 'The displayed difference exceeds the permitted motion.'], [16, 'The shortest path decreases through zero. A positive 16 would end at 25.']]),{count:['count','counts','tick','ticks','encoder count','encoder counts']})
    ]
  }
] satisfies Entry[]
