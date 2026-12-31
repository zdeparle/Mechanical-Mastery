import drawings from '../../figures/cases/mechanisms/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Can the labeler run faster?',
  weeks: ['04', '05', '06', '07'],
  setup: 'An external gear pair drives a label applicator cam. Before choosing a faster motor setting, sketch where the follower might lift off and where the teeth might carry their largest load.',
  main: {
    brief: 'A 20-tooth spur pinion at 720 rpm drives a 60-tooth gear fixed to a disk cam. Module is 2.00 mm. From a dwell the centered translating follower rises 24 mm over 120° at constant cam speed. Let θ increase in the cam’s direction of rotation, β denote the rise angle and u = θ/β. The follower has mass 2.00 kg, moves horizontally and has a constant 76 N inward return force. Ignore friction, gear losses and all other loads. A positive axial push F from the cam acts outward. During the entire rise require F ≥ 8 N. At u = 0.25 separately require pinion root stress ≤ 10.5 MPa, using tangential tooth force, load factor 1.40, face width 8 mm and root factor Y = 0.31. Only these two screens are in scope.',
    math: String.raw`s=h\left(u-\frac{\sin(2\pi u)}{2\pi}\right),\qquad \sigma_F=\frac{1.40 F_t}{b m_g Y}`,
    tasks: [
      num('What axial force must the cam supply at one quarter of the rise?',
        'Outward force', 'N', 76+2*.024*2*Math.PI*12**2, 0.03,
        'The gear ratio sets the cam period. Express the rise time in seconds before differentiating displacement twice.', [
          t('The driven member turns at 240 rpm. Its rise takes one third of a revolution.', String.raw`\dot u=\frac{4}{1/3}=12\ \mathrm{s^{-1}},\qquad \ddot s=h\,2\pi\dot u^2\sin(2\pi u)`),
          t('At the quarter point the acceleration is outward.', String.raw`F=76+2(0.024)(2\pi)12^2=119.43\ \mathrm N`),
        ], 'The oppositely signed acceleration at three quarters of the rise should reduce this contact force.', [
          [43.42938, 'This is the net accelerating force. The cam must also overcome the inward return force.'],
          [76+2*.024*2*Math.PI*36**2, 'The pinion rotates three times faster than the cam. Use the driven speed in both time derivatives.'],
        ]),
      num('Find the screened pinion root stress at u = 0.25.',
        'Root stress', 'MPa', 6.4381175673333075, 0.005,
        'Use virtual work at the cam to find the driven gear torque. Divide by that gear’s pitch radius to get the mesh force.', [
          t('At this point the follower travels h/β per radian. Its axial force and motion give the torque directly.', String.raw`T=F\frac{ds}{d\theta}=119.43\frac{0.024}{2\pi/3}=1.369\ \mathrm{N\,m}`),
          t('The driven pitch radius is 60 mm. Both gears experience the same tangential mesh force.', String.raw`F_t=T/0.060=22.81\ \mathrm N,\qquad \sigma_F=\frac{1.40(22.81)}{8(2)(0.31)}=6.438\ \mathrm{MPa}`),
        ], 'The driving torque is one third of the cam torque. Dividing it by the pinion radius gives the same tangential force.', [
          [19.31435, 'Using the cam torque at the smaller pinion radius adds an extra factor of three.'],
          [4.59866, 'Apply the specified root load factor once to the mesh force.'],
        ]),
      decide('Which test conclusion can the design group record at 720 rpm?',
        [
          ['Both checks pass without establishing the peak root stress.', 'The minimum push exceeds its bound and the single required stress point passes.'],
          ['The follower separates because acceleration becomes negative.', 'A negative acceleration can result from a positive push smaller than the inward force.'],
          ['The root stress passes everywhere because the tested instant has peak positive acceleration.', 'The load also depends on follower travel per radian, whose peak occurs elsewhere.'],
        ], 0,
        'Find the minimum of the axial push over the entire rise, then look at what the root test actually covers.', [
          t('Minimum push occurs when the acceleration sine reaches −1.', String.raw`F_{\min}=76-43.429=32.571\ \mathrm N`),
          t('The minimum exceeds 8 N. Root stress is below 10.5 MPa at the specified instant. A whole-rise root test would need the torque history.'),
        ], 'At mid-rise the acceleration vanishes while travel per radian is twice its quarter-rise value.'),
    ],
    defend: 'Show why the pinion and gear transmit the same tangential force despite carrying different torques. Explain why the maximum follower acceleration need not locate the maximum tooth load.',
    review: [
      t('For each radian of driven rotation the pinion turns through three radians in the opposite direction. At the pitch point the contact pair exchanges equal and opposite tangential forces.'),
      t('For frictionless contact the guide reaction does no work. The tooth load depends on a product.', String.raw`|F_t|=\frac{|(P+m\ddot s)s'(\theta)|}{r_{\rm gear}}`),
      t('At mid-rise the axial push is 76 N but the slope doubles. The resulting torque exceeds 1.369 N·m. Using only the peak acceleration misses this effect even though both requested checks pass.'),
    ],
  },
  transfer: {
    brief: 'The pinion now runs at 1080 rpm. A constant-force return unit can be adjusted to any positive inward force P. Keep the lift law, geometry and both acceptance screens. Determine whether adjusting the return force alone can meet the revised duty.',
    tasks: [
      num('What is the least return force that satisfies the axial push requirement throughout the faster rise?',
        'Minimum return force', 'N', 8+2*.024*2*Math.PI*18**2, 0.025,
        'At the worst negative acceleration, the inward force must supply the deceleration while the cam still pushes outward.', [
          t('The new normalized rate is 18 per second. The inertial force amplitude grows with its square.', String.raw`A=2(0.024)(2\pi)18^2=97.716\ \mathrm N`),
          t('Impose the minimum allowed push at u = 0.75.', String.raw`P-A\ge8\ \mathrm N,\qquad P_{\min}=105.716\ \mathrm N`),
        ], 'A return force equal to the inertial amplitude would allow zero push. If specifying hundredths of a newton, round the minimum upward to 105.72 N to retain the full 8 N reserve.', [
          [97.7161, 'A zero contact force is below the stated 8 N reserve.'],
        ]),
      decide('What should be recommended for the 1080 rpm request?',
        [
          ['Keep the original return force because the rise geometry is unchanged.', 'The faster time history multiplies acceleration by 2.25.'],
          ['Increase return force until both contact and root margins grow.', 'Higher inward force increases the driven torque at the stress-check instant.'],
          ['Revise the design because no return force meets both checks.', 'Even the lowest setting allowed by contact exceeds the root stress limit.'],
        ], 2,
        'Check the quarter-rise stress at the least admissible return force. Determine how that stress changes as P increases.', [
          t('At the contact-limited setting the quarter-rise push is P plus the inertial amplitude.', String.raw`\sigma_F=\frac{1.40(P+97.716)(24/\beta)}{60(8)(2)(0.31)}=10.966\ \mathrm{MPa}`),
          t('This exceeds the 10.5 MPa screen. Further preload increases the stress at the test point.'),
        ], 'The root screen alone allows P up to about 97.1 N, below the contact minimum.'),
    ],
    defend: 'State the two incompatible bounds on P. Name one design change that could reopen the feasible interval and what you would retest.',
    review: [
      t('Contact needs at least 105.72 N while the quarter-rise root screen permits at most 97.06 N. The shortfall comes from opposite sensitivities to preload.'),
      t('Widening the effective face could lower the modeled root stress. Check alignment, the full-cycle mesh load and follower contact after any redesign.'),
    ],
  },
  rubric: [
    'Did I convert the driven rise interval to seconds before calculating acceleration?',
    'Did I keep the torque and pitch radius on the same shaft?',
    'Did I establish whether the full allowed intervals overlap at the second speed?',
  ],
} satisfies StudyCase
