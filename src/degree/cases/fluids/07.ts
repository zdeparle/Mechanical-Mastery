import drawings from '../../figures/cases/fluids/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Will the fountain stay centered?',
  weeks: ['05', '06', '07'],
  setup: 'An open tank feeds two opposing fountain jets. Which way would the nozzle housing move if it could slide freely, and what would you measure to decide?',
  main: {
    brief: 'A model fountain draws water from a wide, vented header whose surface stands 3.50 m above two horizontal atmospheric exits. A vertical feed enters the nozzle housing. A flexible connection transmits no horizontal load. The east exit has area 320 mm² and the west exit 440 mm². Head lost from surface to each exit is K times that exit’s velocity head, with K east = 0.40 and K west = 1.10. These coefficients include all path losses. Assume steady incompressible flow, negligible surface speed, uniform jets, water density 1000 kg/m³ and g = 9.81 m/s². A separate supply maintains the level. A spring mount centers the housing within tolerance when the magnitude of its horizontal load is at most 1.50 N. Take east as positive.',
    tasks: [
      num('What supply flow maintains the indicated level?',
        'Supply flow', 'L/s', .32*Math.sqrt(2*9.81*3.5/1.4)+.44*Math.sqrt(2*9.81*3.5/2.1), 0.003,
        'Apply the energy balance from the common surface to each separate free jet.', [
          t('Both ends are at atmospheric pressure. The fall pays for discharged kinetic energy and loss.', String.raw`H=(1+K_i)\frac{V_i^2}{2g},\qquad (V_E,V_W)=(7.004,5.718)\ \mathrm{m/s}`),
          t('Add the two volume rates using the actual areas.', String.raw`Q=10^{-3}(320V_E+440V_W)=4.757\ \mathrm{L/s}`),
        ], 'The larger exit passes more volume even though its jet moves more slowly.', [
          [.76*Math.sqrt(2*9.81*3.5), 'These would be lossless jets. Each path has a different loss coefficient.'],
          [.44*Math.sqrt(2*9.81*3.5/2.1)-.32*Math.sqrt(2*9.81*3.5/1.4), 'Both streams leave the tank, so their volume rates have the same sign in its balance.'],
        ]),
      num('Find the signed horizontal force the water exerts on the housing.',
        'Water force', 'N', -1.308, 0.003,
        'Use a small stationary control volume around the housing. Identify which momentum fluxes carry horizontal components.', [
          t('Outlet gauge pressures vanish. The inlet and its pressure force are vertical.', String.raw`F_{\mathrm{wall}\to\mathrm{water}}=\rho(A_EV_E^2-A_WV_W^2)=15.696-14.388\ \mathrm N`),
          t('Reverse the force to describe the load carried by the housing.', String.raw`F_{\mathrm{water}\to\mathrm{wall}}=-1.308\ \mathrm N`),
        ], 'The east jet carries the larger horizontal momentum rate despite its smaller volume rate.', [
          [1.308, 'This is the horizontal force the housing supplies to the water. Reverse the interacting bodies.'],
          [-30.084, 'The west and east outlets transport opposite horizontal momentum. Use their signed components.'],
        ]),
      decide('An optional spring can pull the housing east or west with 1.40 N. Which arrangement leaves the smallest horizontal load for the centering mount to carry while meeting its tolerance?',
        [
          ['Keep only the original centering mount.', 'Its load lies in tolerance, but an opposing spring can reduce the residual further.'],
          ['Add the 1.40 N eastward spring.', 'Its pull opposes the hydraulic load. Just 0.092 N remains for the mount.'],
          ['Reverse the spring so it pulls west.', 'A westward pull augments the reaction from the stronger east momentum stream.'],
        ], 1,
        'Combine the optional spring and water forces on the same body before comparing magnitudes.', [
          t('The three residual magnitudes correspond to no spring, eastward pull and westward pull.', String.raw`|{-1.308}|,\quad |{-1.308}+1.40|,\quad |{-1.308}-1.40|`),
          t('The eastward spring leaves the smallest magnitude and keeps the mount within the 1.50 N allowance.'),
        ], 'An apparently small change in jet balance can change the preferred spring direction.'),
    ],
    defend: 'A student compares the outlet volume rates and predicts a reaction toward the east. Resolve the disagreement with a signed sketch or two balance equations and identify the pressure terms.',
    review: [
      t('Use the whole header to calculate replenishment, then shrink the control volume to the housing to identify the horizontal fluid force. Gauge pressure at either free surface or exit is zero.'),
      t('At constant density volume and momentum balances weight the same stream differently.', String.raw`Q_i=A_iV_i,\qquad |\dot P_{x,i}|=\rho Q_iV_i`),
      t('West passes 2.516 L/s against 2.241 L/s east. Weighting each stream with its exit speed reverses their ranking. The net jet momentum points east and the housing feels 1.308 N west. An eastward trim leaves only 0.092 N.'),
    ],
  },
  transfer: {
    brief: 'A removable screen reduces the effective west jet area to 65% of its original value. Use the original exit-based K values and the same supply rate that held 3.50 m with the screen absent. Both jets respond quasi-steadily to the changing level. Model the overflow as an ideal level limiter at 4.60 m above the exits. It can discharge any surplus with no additional rise. Assume no other losses or leaks.',
    tasks: [
      num('If the tank were tall enough to prevent overflow, at what head above the exits would its level stabilize?',
        'Equilibrium head', 'm', 3.5*((.32/Math.sqrt(1.4)+.44/Math.sqrt(2.1))/(.32/Math.sqrt(1.4)+.286/Math.sqrt(2.1)))**2, 0.005,
        'Factor the common square root of head out of the two outlet rates.', [
          t('After the area reduction the jets pass 3.8766 L/s at the original level. Each rate scales with the square root of head.', String.raw`Q_{\rm jets}(H)=3.8766\sqrt{H/3.50}\ \mathrm{L/s}`),
          t('Match the unchanged incoming rate.', String.raw`H_{\rm eq}=3.50(4.7572/3.8766)^2=5.271\ \mathrm m`),
        ], 'A smaller outlet capacity requires a higher equilibrium level.', [
          [4.295, 'Flow scales as the square root of head. Square the ratio when solving for head.'],
        ]),
      decide('What steady service should the actual overflow channel provide?',
        [
          ['Zero flow, with a new equilibrium below the lip.', 'At the lip the two jets still discharge less than the supply.'],
          ['About 0.88 L/s, the missing west flow at the initial level.', 'The level rises, so both remaining jets accelerate before overflow is sustained.'],
          ['About 0.31 L/s once the level reaches the lip.', 'Use the two increased jet speeds at 4.60 m to find the remaining surplus.'],
        ], 2,
        'Evaluate the outlet capacity at the physical limit on head.', [
          t('At the lip the jets together carry about 4.444 L/s.', String.raw`Q_{\rm spill}=4.7572-3.8766\sqrt{4.60/3.50}`),
          t('The positive surplus of 0.313 L/s must leave by the overflow once storage becomes constant.'),
        ], 'Adding the steady spill to both jet rates recovers the supply.'),
    ],
    defend: 'Explain why the early rate of accumulation cannot be used directly to size the steady overflow. Give an observable that would challenge the assumed screen model.',
    review: [
      t('Before overflow the storage rate falls as jet capacity increases.', String.raw`\frac{d\mathcal V}{dt}=Q_{\rm in}-C\sqrt H`),
      t('The unconstrained equilibrium exceeds the lip. At the lip storage stops increasing and about 0.313 L/s spills. A flow-versus-head test on the screened branch can expose changes in its loss coefficient or effective area.'),
    ],
  },
  rubric: [
    'Did I label the inlet pressure force and account for its horizontal component?',
    'Did my argument explain why the larger volume flow can transport less horizontal momentum?',
    'Did I compare the equilibrium and lip heads before predicting spill and name a test of the screen model?',
  ],
} satisfies StudyCase
