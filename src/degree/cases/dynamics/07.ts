import drawings from '../../figures/cases/dynamics/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'Will the marker stay on the arc?',
  weeks:['02','03','04','05'],
  setup:'A marker climbs the inside of a vertical circular guide that can only push. Which two conditions would have to hold for a calculation along the guide to remain valid all the way to the crest?',
  main:{
    brief:'Model the marker as a 0.440 kg particle moving without friction along the inside of a vertical circular arc. Its centre follows radius 0.650 m while in contact. It starts at the bottom moving right at 4.60 m/s. The arc curves upward to the right and then toward the top. Measure angle θ from the downward radius in the direction of travel. Use g = 9.81 m/s² downward. The only other force is a normal reaction N directed inward, which must be nonnegative. There is no latch, no drag and no drive after launch. The guide specification calls for contact to the top and N no greater than 19.0 N anywhere on the climb. Stop the circular model when contact is lost.',
    tasks:[
      num('What normal force acts at the bottom immediately after launch?','Bottom reaction','N',18.640092307692306,.015,
        'At the bottom, take upward as inward. Which two vertical forces combine to give the required inward net force?',
        [t('The reaction supplies both the inward acceleration and the balance against weight.',String.raw`N_0=m(g+v_0^2/R)=0.440(9.81+4.60^2/0.650)=18.6401\ \mathrm{N}`)],
        'In the limit of zero launch speed the bottom reaction should approach the weight.',
        [[.44*4.6**2/.65,'This is the net inward force. Include weight to recover the force exerted by the guide.']]),
      num('At what angle does the normal reaction first reach zero? Give the angle in degrees.','First loss of contact','°',116.07059889952308,.04,
        'Use height R(1 − cos θ) in the energy equation. Resolve gravity toward the centre and eliminate the speed squared.',
        [t('The reaction does no work. The inward component of gravity is −mg cos θ. Combining energy with the radial equation gives a single expression for N.',String.raw`v^2=v_0^2-2gR(1-\cos\theta),\qquad \frac{N}{m}=\frac{v_0^2}{R}-2g+3g\cos\theta`),
         t('The first zero occurs at cos θ = −0.43948, or 116.071°. Speed is still 1.674 m/s there.')],
        'The reaction is positive at the side and decreases throughout the climb. Its first zero should lie above the side.',
        [[Math.acos(1-4.6**2/(2*9.81*.65))*180/Math.PI,'This solves for zero speed on an assumed circular path. Check the required support force earlier.']]),
      decide('Which model belongs immediately after the first zero of N?',[
        ['Free flight from the current tangent velocity','The constrained continuation demands an outward pull. The guide cannot supply it, so only gravity acts until another contact.'],
        ['Continued circular motion with negative N','Negative reaction would require a retainer on the opposite side of the marker.'],
        ['Rest at the zero-reaction point','A radial force condition does not set the tangential velocity to zero.']
      ],0,'Continue the constrained expression by a small positive angle as a diagnostic. Is its force physically available?',
        [t('At loss of contact the tangent points up and left. The subsequent acceleration is vertically downward. Set the initial velocity by the last admissible circular state.')],
        'Gravity alone momentarily supplies exactly the required inward acceleration at separation. It cannot enforce the path beyond that instant.')
    ],
    defend:'How can the original launch satisfy the peak force cap but still fail the climb? Explain what energy conservation alone can and cannot establish here.',
    review:[
      t('Height fixes the speed on the assumed path. The side speed is 2.8995 m/s, leaving real kinetic energy for further ascent.'),
      t('The reaction decreases with angle. Its largest value is the initial 18.64 N. The lower limit becomes active first at 116.07°.'),
      t('Energy at a point does not supply a missing force. A calculation that follows the circle until all kinetic energy is exhausted continues past the first physically impossible reaction.')
    ]
  },
  transfer:{
    brief:'Keep the launch unchanged but permit one ideal upward tangential impulse at the rightmost point, θ = 90°. It changes speed instantly without changing position. The impulse has no radial component. Apply the same 19.0 N normal-force cap on each side of the event. A zero reaction exactly at the crest is acceptable. Take the arc to end there.',
    tasks:[
      num('What minimum positive tangential impulse allows contact through the crest?','Required impulse','N·s',.6486680966230958,.0015,
        'Work backward from a limiting top reaction. Account for the remaining vertical climb before using the momentum jump at the side.',
        [t('At the top, v² must be at least gR. Gaining height R from the side requires another 2gR of speed squared. The incoming side speed follows from the bottom launch.',String.raw`J=m\left(\sqrt{3gR}-\sqrt{v_0^2-2gR}\right)=0.64867\ \mathrm{N\,s}`)],
        'The minimum outgoing side speed is 4.374 m/s. A positive impulse must bridge its difference from the incoming speed.',
        [[.29552668689,'This reaches the top with zero speed under an assumed constraint. Gravity would already have pulled the marker off the arc.']]),
      decide('Compare the side impulse with raising the bottom launch speed just enough to reach the crest in contact. Which satisfies both force requirements?',[
        ['Both methods','Equal crest speeds can conceal very different reaction forces before the side.'],
        ['The side impulse alone','Its largest new reaction is immediately after the impulse. The faster bottom launch violates the cap before it starts climbing.'],
        ['The faster launch alone','A tangential impulse does not act as a radial force. Check the new speed against the side reaction limit.']
      ],1,'At the bottom, a faster launch must pay for twice the height gain from the side. Compare the largest reaction on each smooth arc.',
        [t('The minimum side impulse gives N = 3mg = 12.95 N immediately afterward. The original bottom peak remains 18.64 N. A launch-only solution needs v₀² = 5gR and hence N₀ = 6mg = 25.90 N.')],
        'Above the side, both successful contact trajectories would have the same speed at each height.')
    ],
    defend:'What additional information would be needed to judge a finite-duration actuator against a total contact-force limit?',
    review:[
      t('The impulse supplies an area under a force history. Its duration and shape determine peak tangential force. A normal-force ceiling alone leaves that peak unconstrained.'),
      t('For a finite stroke the tangent and speed change during loading. Recompute both force components over the stroke before combining them into a resultant.')
    ]
  },
  rubric:[
    'Did I use a signed radial force balance and stop the constrained solution at loss of contact?',
    'Did I derive a nonzero minimum crest speed before computing the side impulse?',
    'Did I check both sides of the impulse and distinguish the guide reaction from actuator force?'
  ]
} satisfies StudyCase
