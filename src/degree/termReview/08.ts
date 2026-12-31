import drawings from '../figures/term/08'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 8,
  title: 'Which passage should carry the scenery panels?',
  lead: 'A mobile base carries a broad scenery panel between two exhibition halls. The short passage is exposed to a headwind. The longer one is sheltered. Route a full campaign and explain what the qualification team still has to demonstrate.',
  subjects: [
    {course:'robotics', week:'13', method:'Recover ground speed and route time from two driven wheels.'},
    {course:'aero', week:'01', method:'Resolve the air-relative speed before finding panel drag.'},
    {course:'fracture', week:'12', method:'Combine the two drive survival probabilities for a complete campaign.'},
    {course:'capstone2', week:'10', method:'Distinguish a combined-load check from separate component trials.'},
  ],
  givens: [
    'Compare two straight, level cruise segments. The exposed route is 60 m long. The bypass is 80 m long in air at rest relative to the halls. All wind speeds are measured relative to the halls. Both drive wheels roll forward without slip at 20.0 rad/s, radius 0.100 m. Ignore acceleration and turns outside the timed segment.',
    'Each loaded passage has 6.00 N total rolling resistance. Panel drag acts on the centerline. The drives share all resistance equally. Use air density 1.20 kg/m³ and a constant drag coefficient times frontal area of 0.500 m² over the stated speeds.',
    'Choose the faster route meeting every model limit. Each cruise must take at most 41.0 s and demand at most 2.60 N·m at each wheel. The probability that both drives last through 1000 loaded passages must be at least 99.00%.',
    'Use a fresh pair for each candidate campaign. No replacements occur during a campaign. Only loaded cruising accumulates drive wear. Returns use a separate carrier. Hold one wind condition for the whole campaign.',
    'Each drive independently follows the supplied Weibull survival law at constant torque. Scale η is 1600 km through 0.50 N·m, 1000 km above 0.50 through 1.50 N·m, and 500 km above 1.50 through 2.60 N·m. Both drives are essential.',
    'These are simulated planning data. You are selecting a route for a combined-load trial. Unattended service requires separate qualification.',
  ],
  model: String.raw`R_{\rm drive}(d)=\exp[-(d/\eta)^2],\qquad d=\text{loaded distance per drive}`,
  first: {
    brief: 'Air moves along the exposed passage at 6.00 m/s directly against travel. The bypass is sheltered.',
    tasks: [
      num('How long does one bypass cruise take at the commanded wheel rates?',
        'Bypass time','s',40,.01,
        'Average the forward rim speeds to obtain chassis speed. The base moves once even though both wheels turn.',[
          t('Equal wheel speeds produce zero yaw rate. The forward speed is the mean of the two ground speeds at the wheel centers.',String.raw`v=\tfrac12 r(\omega_L+\omega_R)=0.100(20.0)=2.00\ \mathrm{m/s}`),
          t('The bypass takes one second less than the allowed maximum.',String.raw`t=80.0/2.00=40.0\ \mathrm s`),
        ],'One wheel turns through 800 rad on the bypass, corresponding to 80 m of rolling travel.',[
          [20,'Adding both wheel speeds doubles the speed of the base. Each wheel follows the full route.'],
          [30,'That uses the 60 m exposed passage. The bypass adds 20 m.'],
        ]),
      num('What steady torque must each wheel supply on the exposed passage?',
        'Exposed wheel torque','N·m',1.26,.0005,
        'Combine ground speed with headwind before squaring. Share the total force only after including rolling resistance.',[
          t('The base moves at 2.00 m/s into air moving the other way at 6.00 m/s. The relative speed magnitude is 8.00 m/s.',String.raw`D=\tfrac12\rho C_DA(6+2)^2=19.2\ \mathrm N`),
          t('The centerline load gives equal wheel forces. Each force acts at a 0.100 m radius.',String.raw`T=\tfrac12(19.2+6.00)(0.100)=1.260\ \mathrm{N\,m}`),
        ],'The mechanical power from two wheels, 2Tω, equals total resistance times ground speed.',[
          [.84,'Using the wind speed alone leaves out the motion of the panel through the air.'],
          [2.52,'This is the sum of both wheel torques. Centered loading lets each drive supply half.'],
        ]),
      num('On the exposed route, what percentage probability does the model give for both drives lasting the entire campaign?',
        'Campaign survival','%',99.28258579038133,.005,
        'Each drive travels the whole route on each passage. Select the scale for a single wheel, then require both drives to survive.',[
          t('The 1.260 N·m wheel duty falls in the 1000 km band. Each drive accumulates 60 m × 1000 = 60 km.'),
          t('Multiply the two independent survival probabilities at the full distance.',String.raw`100R_{\rm pair}=100\left[e^{-(60/1000)^2}\right]^2\approx99.2826`),
        ],'The pair survival is lower than the single-drive survival because either loss ends service.',[
          [99.64064722309934,'That is one drive’s survival. The other drive is also essential.'],
          [98.57031841224429,'Doubling distance before squaring it doubles the exponent again. Combine the two separate survival probabilities.'],
        ]),
      decide('Which route should go first to a combined trial?',[
        ['The bypass, since it maximizes the probability of finishing the campaign.','Its predicted survival is higher, but once all limits pass the stated objective is shorter cruise time.'],
        ['The exposed passage, since it meets all three limits in less cruise time.','It takes 30 s and the per-wheel torque and pair survival both pass. The bypass takes 40 s.'],
        ['Neither route, since the two drive distances add before the life check.','The separate drives each see one route length per passage. Apply the life law to each before combining them.'],
      ],1,'Compare both routes with each limit before applying the objective. Sheltered air is stationary in the hall frame.',[
        t('The exposed route gives 30 s, 1.260 N·m and 99.283% pair survival. In the bypass the panel still moves through the air at 2 m/s.',String.raw`D_{\rm bypass}=0.30(2)^2=1.20\ \mathrm N,\qquad T_{\rm bypass}=0.360\ \mathrm{N\,m}`),
        t('The bypass takes 40 s. Over 80 km per drive, its survival exponent 2(80/1600)² is smaller than −ln(0.99). Both routes qualify under the model. The exposed passage saves 10 s each run.'),
      ],'The survival requirement applies to the whole campaign, while the timing requirement applies once per passage.'),
    ],
    defend: 'State the route and the evidence that would make you withdraw it. Explain why a short successful run cannot establish the campaign result.',
    review: [
      t('I would try the exposed passage. It clears the timing limit by 11 s and its predicted pair survival exceeds 99.00%. A single good passage exercises only 60 m of a 60 km duty.'),
      t('I would record both wheel torques together under the full panel and headwind. Suppose they held at 1.51 and 1.01 N·m. Their sum agrees with the prediction, yet the first drive has crossed into a different life band. The pair would fall below 99.00% survival. I would withdraw the recommendation.',String.raw`100R_{\rm pair}=100\exp\left[-(60/500)^2-(60/1000)^2\right]\approx98.22`),
    ],
  },
  revision: {
    brief: 'Before any campaign starts, the exposed passage forecast changes to a steady 10.0 m/s headwind. Air in the bypass remains still.',
    tasks: [
      num('For the revised exposed passage, find the steady torque at each wheel.',
        'Revised wheel torque','N·m',2.46,.0005,
        'Use the wheel rates to establish the panel speed in the hall frame. Recalculate drag at the new relative speed.',[
          t('Relative speed is 10.0 + 0.100 × 20.0 = 12.0 m/s. The force change is quadratic in relative speed.',String.raw`D=\tfrac12(1.20)(0.500)(12.0)^2=43.2\ \mathrm N`),
          t('Include the same rolling resistance and share the load.',String.raw`T=(43.2+6.00)(0.100)/2=2.460\ \mathrm{N\,m}`),
        ],'The steady wheel demand is still below the 2.60 N·m ceiling. The life scale requires its own check.',[
          [1.8,'This uses the 10 m/s headwind without adding the forward speed of the panel.'],
          [2.16,'That is each wheel’s contribution to drag alone. Rolling resistance still acts.'],
        ]),
      num('At the revised headwind, what percentage probability does the model give for completing the entire exposed-route campaign on one pair?',
        'Revised exposed survival','%',97.16107671891227,.005,
        'The route length stays fixed. Decide which scale now belongs under that distance in the exponent.',[
          t('At 2.460 N·m per drive the supplied scale is 500 km. The mission remains 60 km on each drive.',String.raw`R_{\rm pair}=\exp[-2(60/500)^2]`),
          t('Express the result as a percentage.',String.raw`100R_{\rm pair}\approx97.1611`),
        ],'Changing only the load band can reduce survival even when the wheel torque remains within its instantaneous limit.',[
          [99.28258579038133,'This uses the earlier 1000 km scale. The new torque crosses the 1.50 N·m boundary.'],
          [98.57031841224429,'That is a single drive at this duty. The second drive is essential for the full campaign.'],
        ]),
      num('Check the alternative independently. What percentage probability does a fresh pair have of completing all 1000 bypass passages?',
        'Bypass survival','%',99.50124791926824,.005,
        'The still-air route has a longer distance but a different load. Use the full distance on each wheel.',[
          t('At 2.00 m/s in still air, drag is 1.20 N and each wheel supplies 0.360 N·m. Use η = 1600 km.'),
          t('Each drive covers 80 km. Independence gives the product at that distance.',String.raw`100R_{\rm pair}=100\exp[-2(80/1600)^2]\approx99.5012`),
        ],'This route is slower, yet its lower demand places the drives in the longest-life band.',[
          [99.75031223974601,'This is one drive’s probability of lasting 80 km. Both are needed.'],
          [99.7191451372845,'That is the bypass scale paired with the shorter exposed distance. A bypass campaign covers 80 km.'],
        ]),
      decide('Which route and evidence plan now fit the brief?',[
        ['Trial the exposed route with the full panel, since wheel torque stays below the ceiling.','Its pair survival is 97.16% for the complete campaign. The instantaneous torque check cannot replace that condition.'],
        ['Trial the bypass empty and account for the panel from a separate drag test.','The route is viable, but the proposed test never applies the panel drag and the rolling duty at the same time.'],
        ['Trial the loaded bypass, recording both wheel torques and cruise time together.','Its 40 s time, 0.360 N·m wheel load and 99.50% pair survival pass the model. Combined measurements check the assumptions.'],
      ],2,'Treat campaign life, individual trip time and torque as separate limits. The trial must exercise the service loads together.',[
        t('For the exposed passage the torque limit still passes, yet the probability requirement fails.',String.raw`2.460<2.60,\qquad 97.161\%<99.00\%`),
        t('The bypass clears all three limits. Use a full-panel trial and keep the campaign life estimate identified as a prediction.'),
      ],'Separate tests can miss a load imbalance that appears only when the moving panel and the air load act together.'),
    ],
    defend: 'Record the reason for the route decision and one failure mechanism that would make the independence assumption unreliable.',
    review: [
      t('I would nominate the bypass for a combined trial. It leaves only 1 s of time margin, so I would measure actual loaded passage time alongside the two wheel torques. A measured cruise above 41 s would rule it out.'),
      t('Shared thermal shutdown or a common power fault could disable both drives. I would review synchronized fault logs and require separate evidence for any shared failure probability before extending the survival claim to unattended service.'),
    ],
  },
  rubric: [
    'Did I separate the ground speed used for time from the air-relative speed used for drag?',
    'Did I select a life band by per-wheel torque and require both drives to survive their individual campaign distances?',
    'Did I name a combined-load measurement and a shared failure that the independent-drive model misses?',
  ],
  extension: 'A common supply fault ends the bypass campaign whenever it occurs. Conditional on no supply fault, the given drive model still holds. Find the largest campaign probability of that common fault consistent with 99.00% overall survival.',
  extensionNotes: [
    t('Each bypass drive covers 80 km in a campaign. Given no common fault, both must last. Multiply their two conditional survival probabilities, then multiply once by the chance the common supply survives.',String.raw`(1-p)\exp[-2(80/1600)^2]\ge 0.9900`),
    t('Solving gives p ≤ 1 − 0.99 exp(0.005), about 0.50376%. This is a campaign probability. There is one supply event shared by the drives. Applying its survival factor twice would count the same exposure twice.'),
    t('With no supply fault, survival returns to the two-drive prediction. A common-fault probability of 0.50376% still meets the target. At 0.50377% the overall probability has fallen just below 99.00%. Keep the unrounded bound for the decision.'),
  ],
} satisfies DesignReview
