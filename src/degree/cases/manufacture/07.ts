import drawings from '../../figures/cases/manufacture/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Can a token fit the press cycle?',
  weeks: ['01', '03', '04'],
  setup: 'A token starts as a disk cut from sheet and then spreads between flat dies. Draw the two loading histories you expect. Which measurements would tell you whether either machine is too small?',
  main: {
    brief: 'In a virtual process review, a blanking press cuts four separate circular disks simultaneously from a 2.40 mm sheet. Each disk is 36.0 mm in diameter. Use effective shear strength 245 MPa and a 270 kN blanking limit. A separate press compresses one disk at a time to 1.50 mm. Treat each as an incompressible uniform cylinder with constant volume V, no flash, no springback and no edge damage. Positive compression strain starts at zero in each new disk. Use the supplied hardening law throughout the reduction. Multiply instantaneous forming force by 1.12 to include losses. The forming press supplies up to 685 kN throughout its travel and up to 218 J per stroke. Count only these three machine limits.',
    math: String.raw`\varepsilon=\ln(h_0/h),\qquad \sigma_f=420\varepsilon^{0.18}\ \mathrm{MPa},\qquad F=1.12\sigma_f V/h`,
    tasks: [
      num('Estimate the peak load on the blanking press.',
        'Blanking load', 'kN', 4*Math.PI*36*2.4*245/1000, 0.08,
        'Construct the area sheared around the edge of every simultaneously cut blank.', [
          t('One disk shears through the sheet along a complete circumference.', String.raw`A_s=4\pi(36)(2.40)=1085.73\ \mathrm{mm^2}`),
          t('Use MPa as N/mm².', String.raw`F_b=245A_s/1000=266.00\ \mathrm{kN}`),
        ], 'A single cutting edge carries one quarter of the predicted peak.', [
          [66.50123, 'All four cutting perimeters engage together.'],
          [997.518, 'This uses the face area of four disks. Shearing takes place along the edge through the sheet thickness.'],
        ]),
      num('What peak force is needed to form one disk to its final height?',
        'Forming peak', 'kN', 668.744767070459, 0.15,
        'Follow both the current area and flow stress as height falls.', [
          t('The expanding area increases with strain. Hardening also increases the flow stress, so the final height controls.', String.raw`V=\pi(18)^2(2.40),\qquad A_f=V/1.50=1628.60\ \mathrm{mm^2}`),
          t('At ε = ln(1.6) the flow stress is 366.63 MPa.', String.raw`F_{\max}=1.12(366.63)(1628.60)/1000=668.74\ \mathrm{kN}`),
        ], 'The final area is 1.6 times the initial area.', [
          [597.094, 'The instantaneous load still needs the 1.12 loss multiplier.'],
          [417.965, 'Flow stress acts over the enlarged face at the end of the stroke.'],
        ]),
      num('What work must the forming press deliver over one continuous reduction?',
        'Forming work', 'J', 399.5497469011141, 0.1,
        'In the positive work integral use −dh/h = dε. Keep the loss multiplier inside the force model.', [
          t('Write the current area as V/h. The factor 1/h combines with the positive compression increment −dh to give dε.', String.raw`W=\int_{h_f}^{h_0}1.12\,\sigma_f V\,\frac{dh}{h}=1.12V\int_0^{\varepsilon_f}420\varepsilon^{0.18}d\varepsilon`),
          t('Convert N·mm to joules after integrating.', String.raw`W=\frac{1.12V(420)}{1000(1.18)}[\ln(1.6)]^{1.18}=399.55\ \mathrm J`),
        ], 'The result lies below the 601.87 J rectangle using peak force throughout.', [
          [601.87029, 'Peak force times travel would hold the final load over the entire stroke.'],
          [356.74085, 'The same load multiplier that raises the peak increases the integral of force.'],
        ]),
      decide('Which change warrants study before approving this modeled route?',
        [
          ['Stagger only the four cuts to reduce the highest blanking load.', 'The blanking press already has enough peak load capacity. The separate forming operation would still need review.'],
          ['Investigate separate reductions with energy replenishment between strokes.', 'Both force limits are met. The work demanded in one forming stroke exceeds its energy allowance.'],
          ['Approve one reduction on the basis of peak force alone.', 'The energy consumed in a single stroke is limited independently of peak force.'],
        ], 1,
        'Compare each machine against its own requirements. Keep force and work in separate columns.', [
          t('The blanking force leaves about 4 kN of reserve. The forming peak leaves about 16 kN.'),
          t('The forming work exceeds the stroke allowance by about 182 J. Dividing the work between independently replenished strokes could address that limitation.'),
        ], 'Changing the order of blanking operations cannot supply energy to another machine.'),
    ],
    defend: 'Explain why adding the two peak forces or multiplying the forming peak by the full stroke would misrepresent this route. Specify the relevant capacity for each comparison.',
    review: [
      t('The cutting press acts on four perimeters at once. The forming press contacts one expanding face at a time. The two machine histories have different loads.'),
      t('Compression hardens the material while increasing the loaded face. The final force controls the force screen. The integral over the path controls energy.'),
      t('The respective peaks of 266.0 and 668.7 kN fit. Delivering 399.55 J in one forming stroke does not. Preserve this distinction when evaluating a staged route.'),
    ],
  },
  transfer: {
    brief: 'The forming press can recharge completely between two strokes. The first stops at height h₁ and the second reaches 1.50 mm. Retain all plastic strain between strokes. Assume no elastic work or other restart cost. The available intermediate stops are 1.80, 1.85 and 1.90 mm.',
    tasks: [
      num('What continuously adjustable intermediate height would equalize the two stroke energies?',
        'Equal-work height', 'mm', 2.4/Math.exp(Math.log(1.6)*.5**(1/1.18)), 0.0004,
        'Find the accumulated strain at which half of the total work has been delivered. Then convert it to height.', [
          t('Accumulated work scales as strain raised to 1.18.', String.raw`\varepsilon_1=\varepsilon_f(1/2)^{1/1.18}`),
          t('Recover the physical stop height.', String.raw`h_1=2.40e^{-\varepsilon_1}=1.84828\ \mathrm{mm}`),
        ], 'An equal-work split occurs after more than half the total height reduction because force rises.', [
          [1.95, 'Equal height increments carry different work when load rises with displacement.'],
          [Math.sqrt(2.40*1.50), 'Equal true strain increments still consume unequal energy under hardening.'],
        ]),
      decide('Which available stop meets both per-stroke energy limits and the forming-force limit?',
        [
          ['1.90 mm', 'The second stroke still consumes about 224.4 J.'],
          ['1.80 mm', 'The first stroke consumes about 223.9 J.'],
          ['1.85 mm', 'The strokes consume about 198.9 J and 200.6 J, and the final force stays within the original limit.'],
        ], 2,
        'Calculate cumulative work to each proposed stop. The second stroke consumes the remaining work.', [
          t('Use one strain history, even across the interruption.', String.raw`W_1=W_f\left[\ln(2.4/h_1)/\ln(1.6)\right]^{1.18},\qquad W_2=W_f-W_1`),
          t('Only 1.85 mm keeps both strokes under 218 J. The same maximum strain still governs peak force.'),
        ], 'The two stroke energies must sum to the original full work under the stated loss model.'),
    ],
    defend: 'Explain why the second stroke begins with a different flow stress from the first. State one assumption that would have to change for the total forming work to differ.',
    review: [
      t('The press replenishes its own stored energy during the interruption. The disk retains the first stroke’s plastic strain and enters the second stroke hardened.'),
      t('A 1.85 mm stop splits the work within both allowances. A change in temperature, lubrication or material state could alter the force law and require a new integral.'),
    ],
  },
  rubric: [
    'Did I identify which areas carry shear and which carry compression?',
    'Did my work calculation follow the changing force and use consistent energy units?',
    'Did I test each candidate stop with the retained strain and a separate energy limit for each stroke?',
  ],
} satisfies StudyCase
