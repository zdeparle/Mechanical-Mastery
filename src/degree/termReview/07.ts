import drawings from '../figures/term/07'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 7,
  title: 'Should the hall add a heat-recovery shutter?',
  lead: 'A rehearsal hall can recover exhaust heat when the stage is occupied. A partition limits how far the shutter may travel. Decide whether the proposed retrofit merits an independent trial and what evidence would justify buying it.',
  subjects: [
    {course:'fea', week:'02', method:'Assemble two axial elements and check the restrained reaction.'},
    {course:'mechatronics', week:'05', method:'Convert the age of the last position sample into unobserved travel.'},
    {course:'energy', week:'10', method:'Value useful heat by the electricity it displaces at the operating COP.'},
    {course:'practice', week:'03', method:'Compare a present outlay with year-end operating savings.'},
    {course:'capstone1', week:'13', method:'Specify an independent measurement and a decision rule before procurement.'},
  ],
  givens: [
    'The simulated frame has axial nodes 0, 1 and 2 in a line. Node 0 is fixed. Elements 0–1 and 1–2 have stiffnesses 300 and 600 N/mm. A 60 N load at node 2 points toward the partition. Node 1 has no external load. Use linear axial elements.',
    'Use an unobstructed test fixture with a reference plane at the partition location. At the stop reference the unloaded shutter edge is 1.000 mm from the plane. Add frame deflection, travel at 40.0 mm/s during the full age of the position sample and 0.150 mm after the brake command. All act toward the plane. Total closure must be at most 1.000 mm. Reaching the plane uses up the allowance. Crossing it fails the test.',
    'At the required airflow the exchanger effectiveness is 0.750. The smaller air-stream heat capacity rate is 0.400 kW/K and the inlet temperature difference is 16.0 K. Count only sensible heat. The full recovery displaces useful heat from a heat pump at heating COP 3.00.',
    'For 1800 h each year the streams and heating demand coincide. Include 0.100 kW extra fan electricity during these hours. Ignore all other operating changes. Electricity costs 0.150 USD/kWh.',
    'Installed cost is 1500 USD now. Use five equal year-end savings, a 5.00% effective annual rate, no taxes or residual value. Retaining the existing system has zero incremental present worth.',
    'Advance a design to independent verification only if predicted closure meets the limit and incremental present worth is positive. Purchase also requires an independent closure result whose upper error bound meets the limit.',
  ],
  first: {
    brief: 'At the proposed controller setting the maximum sample age when the brake command arrives is 10.0 ms.',
    tasks: [
      num('Find the loaded displacement of node 2 toward the partition.',
        'Frame deflection','mm',.300,.0001,
        'Write equilibrium for the free nodes. The element shared by nodes 1 and 2 contributes a negative off-diagonal term.',[
          t('Hold u₀ at zero. With N and mm the free equations are',String.raw`\begin{bmatrix}900&-600\\-600&600\end{bmatrix}\begin{bmatrix}u_1\\u_2\end{bmatrix}=\begin{bmatrix}0\\60\end{bmatrix}`),
          t('Adding the rows gives 300u₁ = 60. The second row then gives 600(u₂ − u₁) = 60.',String.raw`u_1=0.200\ \mathrm{mm},\qquad u_2=0.300\ \mathrm{mm}`),
        ],'The restrained reaction is −300u₁ = −60 N. Both elements carry the full 60 N.',[
          [.1,'This is the elongation of element 1–2. Its upstream node moves as well.'],
          [60/900,'Adding the two stiffnesses as parallel supports would require a common displacement across the elements.'],
        ]),
      {...num('At the oldest permitted sample, exactly how much clearance remains after braking? Give a negative value for overtravel.',
        'Remaining clearance','mm',.150,0,
        'Use the time from observation to command for the unobserved motion. Braking distance starts at the command.',[
          t('The frame uses 60/300 + 60/600 = 0.300 mm. During 10.0 ms the actuator moves a further 0.400 mm.',String.raw`d_{\rm age}=40(0.0100)=0.400\ \mathrm{mm}`),
          t('Reserve another 0.150 mm for stopping after the command.',String.raw`1.000-(0.300+0.400+0.150)=0.150\ \mathrm{mm}`),
        ],'At this speed every additional millisecond would consume 0.040 mm.',[
          [.3,'That is the gap at the instant of the brake command. The shutter still travels while stopping.'],
          [.45,'That is the remaining clearance on a rigid frame. Include the loaded deflection.'],
        ]), context:'length limit', limitFeedback: {
        below:'This leaves too little clearance for the stated motion. Check whether the sample age and the braking travel were each counted once.',
        above:'This much extra motion would cross the reference plane. Include the frame displacement, travel before the command and travel during braking.',
      }},
      {...num('How much net electrical input does the retrofit save during a coincident hour? Report the reduction in power.',
        'Electric power saved','kW',1.5,.0005,
        'Apply effectiveness to the maximum useful heat rate. Then compare heat-pump input before and after recovery.',[
          t('The smaller capacity rate limits the sensible heat exchange.',String.raw`\dot Q=0.750(0.400)(16.0)=4.80\ \mathrm{kW}`),
          t('The heat pump would draw 1.60 kW to supply that heat. The new fan partially offsets this saving.',String.raw`\Delta P_{\rm net}=4.80/3.00-0.100=1.50\ \mathrm{kW}`),
        ],'Multiplying by the common operating hours gives 2700 kWh of avoided electricity per year.',[
          [4.7,'This subtracts fan electricity directly from recovered heat. Use the heating COP to put both on the electrical side.'],
          [1.6,'That is the avoided compressor input. Include the extra fan draw.'],
        ]), unitWords:'v1'},
      num('Find the incremental present worth of the proposed installation, positive for a gain over retaining the current system.',
        'Net present worth','USD',253.43805160548322,.02,
        'Each year saves the value of the net electricity avoided. Discount each payment from its own year-end and count installation once.',[
          t('The exchanger offsets 4.80 kW of useful heat. Convert to input power and charge for fan operation.',String.raw`A=(4.80/3-0.100)(1800)(0.150)=405\ \mathrm{USD/yr}`),
          t('The present value of the five savings is 1753.44 USD. Subtract the outlay at time zero.',String.raw`PW=-1500+405\frac{1-1.05^{-5}}{0.05}=253.44\ \mathrm{USD}`),
        ],'Without discounting the apparent gain would be larger. The first saving arrives one year after purchase.',[
          [525,'This sums five undiscounted savings. Bring each saving back to the date of purchase.'],
          [1753.4380516054832,'That is the value of future savings alone. Include the installation cost today.'],
        ]),
      decide('What should the hall authorize on the evidence available?',[
        ['Purchase the retrofit, using the predicted clearance as acceptance evidence.','The model supports a trial. Purchase also needs a separate closure result with its error bound.'],
        ['Advance to an independent loaded trial before deciding whether to purchase.','The model predicts 0.850 mm closure and a 253.44 USD gain. The independent test is still outstanding.'],
        ['Keep the original system because five years of savings fall short of cost.','The discounted savings total 1753.44 USD. Compare that sum with the present installation cost.'],
      ],1,'Separate authorization to test from authorization to purchase. Which condition requires new evidence?',[
        t('Predicted closure meets the motion condition and the incremental present worth is positive.',String.raw`0.850<1.000\quad(\mathrm{mm}),\qquad PW>0`),
        t('Plan a loaded trial at the oldest permitted sample. Record actual closure using a reference independent of the controller.'),
      ],'Reference the shutter edge to the partition so the measurement includes movement of the frame itself.'),
    ],
    defend: 'Check the reaction at the restrained node. Then describe the independent trial. What would you measure, which conditions would you combine and how would you decide whether to buy?',
    review: [
      t('I would test the proposed shutter under the 60 N load, 40 mm/s motion and 10 ms sample age together. I would measure shutter travel relative to the fixed partition reference and use a separate clock to establish sample age.'),
      t('The prediction leaves 0.150 mm. I would require the measured maximum plus its bounded error to stay at or below 1.000 mm. A larger value would stop procurement despite the predicted 253.44 USD gain.'),
    ],
  },
  revision: {
    brief: 'A shared data link increases the maximum sample age to 20.0 ms. The only offered fix restores the 10.0 ms bound for another 300 USD paid at installation. An independent trial on a loan unit with that fix at maximum load, speed and age records 0.985 mm closure with bounded error ±0.020 mm.',
    tasks: [
      {...num('At the specified speed, what is the largest sample age the closure model permits? Give the exact boundary in milliseconds.',
        'Permitted age','ms',13.75,0,
        'Reserve room for the loaded frame and braking before converting the remaining distance to time.',[
          t('Frame deflection uses 0.300 mm and braking uses 0.150 mm. The age term may use at most the balance.',String.raw`40t_{\rm age}\le1.000-0.300-0.150=0.550\ \mathrm{mm}`),
          t('Here t is in seconds. Equality is permitted.',String.raw`t_{\rm age}\le0.550/40=0.01375\ \mathrm s=13.75\ \mathrm{ms}`),
        ],'Every millisecond above this boundary predicts another 0.040 mm of excess closure.',[
          [17.5,'This allows the whole remaining gap up to the command. Braking still requires 0.150 mm.'],
          [21.25,'That time assumes no frame movement under the specified load.'],
        ]), context:'specified limit', unitWords:'v1', limitFeedback: {
        below:'That age would leave unused travel. Find the age that spends the entire allowance after reserving the frame and braking terms.',
        above:'That sample is too old to stop within the allowance. Recheck the distance traveled during the full age before braking starts.',
      }},
      decide('What can the independent loan-unit reading establish about compliance with the closure limit?',[
        ['Compliance is established because the measured peak is below the limit.','The measured peak is 0.015 mm below the limit, less than the allowed measurement error.'],
        ['A violation is established because the largest possible closure exceeds the limit.','A possible violation blocks acceptance. The lower end of the measurement interval is still within the limit.'],
        ['Compliance remains open because the measurement interval spans the limit.','The bounded interval includes closures on both sides of 1.000 mm. It cannot establish a violation or support purchase.'],
      ],2,'Form both endpoints of the admissible closure interval. Compare each with the same upper limit.',[
        t('Apply the independent error bound once in each direction.',String.raw`d\in[0.985-0.020,0.985+0.020]=[0.965,1.005]\ \mathrm{mm}`),
        t('The upper bound prevents acceptance. The interval also excludes the fixed model prediction of 0.850 mm, so investigate the discrepancy.'),
      ],'Precision and model accuracy are separate concerns. A more precise measurement could still disagree with the model.'),
      num('If the data-link fix is included, what is the retrofit’s net present worth relative to retaining the original system?',
        'Revised net present worth','USD',-46.561948394516776,.02,
        'The added cost occurs now. Timing hardware does not change the stated heating hours or energy recovery.',[
          t('Net operating savings still equal 405 USD per year. Both installation costs occur at time zero.',String.raw`I=1500+300=1800\ \mathrm{USD}`),
          t('Subtract the complete revised outlay.',String.raw`PW=405\frac{1-1.05^{-5}}{0.05}-1800=-46.56\ \mathrm{USD}`),
        ],'A one-time addition of 300 USD reduces the original net present worth by exactly 300 USD.',[
          [253.43805160548322,'The energy calculation survives the interface change. The installed cost changes.'],
          [-32.2762341088025,'This discounts the timing fix as if paid at the first year-end. It is due at installation.'],
        ]),
      decide('Which recommendation follows for the hall now?',[
        ['Retain the original plant and investigate the model discrepancy separately.','The unmodified retrofit exceeds the travel budget. The fix has negative present worth and lacks a passing trial.'],
        ['Buy the base retrofit and rely on the usual sample age during service.','The design requirement uses maximum age. The 20 ms case predicts 1.250 mm of closure.'],
        ['Buy the timing fix and use the loan-unit reading as final acceptance.','Its bounded measurement does not demonstrate compliance. Even a passing result would leave a negative present worth.'],
      ],0,'Evaluate the base retrofit and the added hardware separately against every condition for purchase.',[
        t('The base retrofit at 20 ms fails the closure model.',String.raw`0.300+40(0.020)+0.150=1.250\ \mathrm{mm}`),
        t('The fix restores the predicted timing margin, but the trial cannot confirm the limit. The revised economics also fail. Retaining the existing system is the only qualifying decision.'),
      ],'The insufficient evidence and the unfavorable economics are independent objections. Resolving just one would leave the other.'),
    ],
    defend: 'Separate the case against each proposal. What result would you seek before considering a lower price for the fix?',
    review: [
      t('I would keep the present plant. The base retrofit exceeds the travel budget by 0.250 mm. The added controller costs more than the discounted surplus and the measured upper bound is 1.005 mm.'),
      t('I would repeat the partition-referenced measurement with simultaneous load and trigger timestamps. The entire observed interval lies above the predicted 0.850 mm. A lower price could not explain that difference or close the verification gap.'),
    ],
  },
  rubric: [
    'Did I recover the restrained reaction and account separately for frame motion, observation age and braking?',
    'Did I value displaced electricity after the fan load and put both capital costs at time zero?',
    'Did I distinguish a failed acceptance rule from proof of a violation and identify the unexplained measurement discrepancy?',
  ],
  extension: 'Assume a redesign restores the predicted closure margin with the timing fix, with no further cost or change in hourly savings. Find the break-even number of coincident hours per year. Which side of that boundary gives strictly positive worth?',
  extensionNotes: [
    t('The timing fix raises the initial outlay to 1800 USD. Each coincident hour saves 1.50 kWh net, worth 0.225 USD. Count the same number H of hours each year.'),
    t('Set the present value of five equal year-end savings equal to the outlay.',String.raw`H_*=\frac{1800}{0.225\,(1-1.05^{-5})/0.05}\approx1847.7984\ \mathrm{h/yr}`),
    t('The slope of worth against hours is positive. Exactly at the boundary the project breaks even. It needs more than that, or at least 1848 whole hours per year, to show positive worth. The revised clearance still needs its own verification.'),
  ],
} satisfies DesignReview
