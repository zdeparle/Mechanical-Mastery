import figuresE2 from '../figures/returns/calc3/E2'
import figuresE3 from '../figures/returns/calc3/E3'
import {withWords} from '../unitWords'
import {reported} from '../discrete'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Separate path slope from travel speed',
    repair: {
      title: 'Keep both coordinate derivatives until the end',
      why: 'A space curve has a tangent direction and a rate of travel. Calculus II already separates those quantities for a plane curve.',
      url: '/courses/calc2/08',
      steps: [
        text('A probe moves at x = 3t and y = t² in meters with t in seconds. At 2 s its component rates are 3 and 4 m/s.'),
        text('The tangent slope is dy/dx = 4/3, while speed is √(3² + 4²) = 5 m/s.'),
        text('Run the same path twice as fast. At this point both rates double. The ratio stays 4/3 and the speed rises to 10 m/s.')
      ]
    },
    checks: [
      reported(numerical('A cutter follows x = t² + 1 and y = 12 − 3t in millimeters with t in seconds. Find the signed tangent slope dy/dx at t = 2 s.',
        'Tangent slope', 'mm/mm', -0.75, 0.001, 'Find both coordinate rates with respect to the same parameter.',
        [text('At 2 s the coordinate rates are dx/dt = 2t = 4 mm/s and dy/dt = −3 mm/s.'),
         text('The horizontal rate is nonzero. Dividing gives dy/dx = −3/4 = −0.75.')],
        'Moving a short distance to the right lowers y. The ratio has no units because both coordinates are lengths.',
        [[-3, '−3 is the vertical rate in mm/s. A slope compares that rate with the horizontal one.'], [-4/3, 'Reversing the order of the rates gives dx/dy.']]),'length ratio'),
      decide('A point follows x = u² and y = 2u as u increases through zero. What happens at u = 0?',
        [['The tangent is vertical.', 'Only the vertical derivative is nonzero.'],
         ['The tangent is horizontal.', 'A horizontal tangent here would require the vertical derivative to vanish.'],
         ['Both coordinate rates vanish.', 'The derivative of 2u stays equal to 2.']],
        0, 'Inspect the derivative pair before trying to form a ratio.',
        [text('At zero the derivative pair is (2u, 2) = (0, 2). The point passes upward through the origin.'),
         text('The usual ratio dy/dx has a zero denominator, but the tangent direction is well defined.')],
        'Eliminating u gives x = y²/4. Its derivative with respect to y is zero at the origin.')
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Use polar angles and sector area',
    repair: {
      title: 'Build a thin wedge from a fraction of a disk',
      why: 'The radial factor in a double integral comes from the growing area of a wedge as its radius increases. Calculus II starts with the same sector.',
      url: '/courses/calc2/09',
      steps: [
        text('A slice with radius 6 cm and angle π/3 occupies one sixth of a disk. Its area is 6π cm².'),
        text('For a general radius r and radian angle α, multiply πr² by α/(2π) to get αr²/2.'),
        text('Increasing the radius to 7 cm adds (49 − 36)π/6 cm². Subtract the two sectors before dividing by the radial change.')
      ]
    },
    checks: [
      decide('A polar scanner measures angle counterclockwise from positive x and uses a positive radius. A point lies at (−4, 4) mm. Which angle between 0 and 2π describes it?',
        [['π/4', 'Both coordinates would be positive at this angle.'],
         ['7π/4', 'The tangent has the right sign, but this ray points down and right.'],
         ['3π/4', 'The reference angle is π/4 and the ray points up and left.']],
        2, 'Use both coordinate signs before choosing a branch of inverse tangent.',
        [text('Equal absolute coordinate values place the ray 45° from a horizontal axis.'),
         text('Negative x and positive y put the point in quadrant II, at π − π/4 = 3π/4.')],
        'Multiplying (cos θ, sin θ) by the radius 4√2 mm gives (−4, 4) mm.'),
      numerical('An annular cutout spans radii 4 to 10 cm and an angle of 60°. Find the area removed.',
        'Area removed', 'cm²', 14*Math.PI, 0.01, 'Take the same fraction of both concentric disks.',
        [text('A 60° cut covers one sixth of an annulus. Its full area before taking that fraction is π(100 − 16) cm².'),
         text('The removed area is 14π cm², about 43.98 cm².')],
        'The arc at the mean radius is 7π/3 cm long. Multiplying by the 6 cm radial width gives the same sector area.',
        [[6*Math.PI, 'Squaring the radial width would treat the opening as a disk sector starting at the center.'], [100*Math.PI/6, 'The outer sector alone includes the empty inner region.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Weight position by distributed mass',
    repair: {
      title: 'Keep the first moment and the total mass separate',
      why: 'Calculus III uses double and triple integrals to locate a balance point. A single strip of variable density exposes the same choice of weights.',
      url: '/courses/calc2/07',
      steps: [
        text('A 2 m bar has line density (1 + x) kg/m with x measured in meters from the left. Its mass is the integral of 1 + x from 0 to 2, or 4 kg.'),
        text('Weight each increment by its position.', String.raw`M=\int_0^2 x(1+x)\,dx\,\mathrm{kg\,m}=\tfrac{14}{3}\,\mathrm{kg\,m}`),
        text('Dividing by 4 kg puts the center at 7/6 m from the left. The denser end pulls it beyond the midpoint.')
      ]
    },
    checks: [
      withWords(numerical('A strip occupies 0 ≤ x ≤ 6 cm. Its linear mass density is (2 + x) g/cm with x in centimeters. How far from x = 0 is its center of mass?',
        'Center location', 'cm', 3.6, 0.001, 'The numerator weights each small mass by its coordinate.',
        [text('The mass is the integral of 2 + x over the strip, giving 12 + 18 = 30 g.'),
         text('The first moment is the integral of 2x + x², giving 36 + 72 = 108 g·cm. Divide by 30 g to get 3.6 cm.')],
        'The uniform 12 g contribution balances at 3 cm. The rising 18 g contribution balances at 4 cm. Their weighted mean lies between those points.',
        [[3, 'The midpoint would fit a uniform strip. Mass per unit length rises to the right.'], [4, 'The rising part alone balances at 4 cm. Include the uniform component.']])),
      decide('A uniform plate has a mass of 8 kg and its center at x = 5 cm. A 2 kg piece centered at x = 8 cm is removed. Which expression gives the remaining center coordinate in centimeters?',
        [['(8 × 5 − 2 × 8)/8', 'The numerator changes correctly, but 8 kg includes the removed piece.'],
         ['(8 × 5 − 2 × 8)/6', 'Subtract both the removed first moment and the removed mass.'],
         ['(8 × 5 + 2 × 8)/10', 'This adds material to the right instead of cutting it out.']],
        1, 'Imagine putting the removed piece back. The original mass and first moment must both be recovered.',
        [text('The remaining mass is 6 kg. Its first moment is 40 − 16 = 24 kg·cm.'),
         text('The balance point moves to 24/6 = 4 cm, away from the cutout.')],
        'Restoring the piece gives (6 × 4 + 2 × 8)/8 = 5 cm as required.')
    ]
  }
] satisfies Entry[]
