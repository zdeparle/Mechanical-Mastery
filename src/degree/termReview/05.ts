import drawings from '../figures/term/05'
import type { DesignReview } from './design'
import { text as t, numerical as num, decide } from '../instruction'

export default {
  drawings,
  term: 5,
  title: 'Which gear pair keeps the dye dose in range?',
  lead: 'A printing line returns some liquid through a narrow clearance. A pump that meters correctly on the shop’s reference sample may underfill with the next cover. Select one drive for every cover the inspection station accepts.',
  subjects: [
    {course:'fluids', week:'08', method:'Integrate the velocity profile through a fixed return slot.'},
    {course:'mechanisms', week:'05', method:'Turn a pair of tooth counts into pump revolutions per minute.'},
    {course:'measure', week:'03', method:'Translate indicated gap limits into a bound on actual clearance.'},
    {course:'manufacture', week:'11', method:'Set a shop inspection rule that accounts for both mating surfaces.'},
  ],
  givens: [
    'The simulation holds the motor at 1500 rpm. Two interchangeable drive modules use a 20- or 26-tooth pinion on the motor and a 30-tooth gear on the pump. Each module has its own matching center distance. Both turn the pump in the delivery direction.',
    'Each pump revolution moves 1.00 cm³ before leakage. The only return path is a straight fixed slot of width 60.0 mm, length 10.0 mm and uniform height h. The outlet pressure exceeds the inlet pressure by Δp.',
    'Treat the liquid as Newtonian with viscosity 0.0100 Pa·s and density 900 kg/m³. Assume steady developed laminar flow, no slip and negligible side effects. The model review requires a slot Reynolds number below 50, based on mean leakage speed and approximate hydraulic diameter 2h.',
    'The shop seats each cover on the pump datum and checks the assembled gap. Accept indications from 99 to 101 μm inclusive. Each reading can differ from the true gap by up to 1 μm in either direction. Allow every combination of reading and error within those bounds.',
    'Delivery to the line must lie between 0.660 and 0.740 L/min inclusive on every accepted assembly. Do not sort or adjust covers after inspection. In the slot law, y is distance across the gap and L is slot length.',
  ],
  model: String.raw`u(y)=\frac{\Delta p}{2\mu L}y(h-y),\qquad 0\le y\le h`,
  first: {
    brief: 'The press requires a pressure difference of 100 kPa. The shop wants to keep its existing inspection band.',
    tasks: [
      {...num('What is the largest true gap the shop might pass?',
        'Largest accepted gap','μm',102,0,
        'Start with the highest reading the shop will pass. Which direction of gauge error would hide a larger gap?',[
          t('Let e be indicated minus actual clearance. The largest actual clearance comes from the largest indication and the most negative error.',String.raw`h_{\max}=101-(-1)=102\ \mathrm{\mu m}`),
          t('At the other extreme an overreading can pass an actual 98 μm gap. Both ends matter because the delivery specification has two limits.'),
        ],'The gauge checks the assembled gap directly. Its one error bound already covers the complete reading.',[
          [101,'A gauge reading 1 μm low can still pass a larger gap.'],
          [103,'This assigns one error to each face. One assembled reading has one error allowance.'],
        ]),context:'length limit', unitWords:'v1', limitFeedback: {
        below:'That bound excludes some possible covers. Try pairing the highest permitted indication with a gauge that reads low.',
        above:'That gap would require the instrument to read too far below the true value. Check how the assembled gap is measured.',
      }},
      num('For the 20-tooth module, what volume per minute does the pump displace before any liquid returns?',
        'Displaced flow','L/min',1,.0001,
        'The same number of teeth passes through the mesh each minute. Use the driven speed to count displacements.',[
          t('The smaller pinion drives a larger gear, reducing speed.',String.raw`n_p=(1500)(20/30)=1000\ \mathrm{rev/min}`),
          t('There are 1000 cm³ in a litre.',String.raw`Q_d=(1000)(1.00)/1000=1.00\ \mathrm{L/min}`),
        ],'The 26-tooth module increases the driven speed while the motor setting stays fixed.',[
          [2.25,'The driven gear has more teeth. Dividing its tooth count by the pinion count reverses the speed ratio.'],
          [1.5,'This uses the motor speed on the pump shaft. The two shafts turn at different speeds.'],
        ]),
      {...num('For the 20-tooth module, what is the exact minimum delivery to the line over all accepted assemblies?',
        'Minimum delivery','L/min',.6816376,0,
        'Integrate the slot velocity over height and width. The highest return rate leaves the least for printing.',[
          t('With slot width b, the leakage is proportional to the cube of the gap.',String.raw`Q_\ell=b\int_0^h u(y)\,dy=\frac{b\Delta p\,h^3}{12\mu L}`),
          t('A reading of 101 μm can hide 102 μm. Use metres and pascals, then multiply m³/s by 60 000 for L/min.',String.raw`Q_\ell=\frac{0.060(10^5)(102\times10^{-6})^3}{12(0.010)(0.010)}=5.30604\times10^{-6}\ \mathrm{m^3/s}`),
          t('Subtract the return flow from the ideal delivery at 1000 rpm.',String.raw`Q=1.000-0.3183624=0.6816376\ \mathrm{L/min}`),
        ],'A 2% increase in gap above 100 μm raises leakage by more than 6%.',[
          [.6909097,'That is the result at 101 μm actual. A permitted underreading leaves another micrometre to include.'],
          [.7176424,'The narrowest slot returns the least dye. It gives the upper end of delivery.'],
        ]), context:'specified limit', limitFeedback: {
        below:'A flow this low would require more return flow than the inspection band permits. Check the widest possible true gap.',
        above:'Some accepted covers can deliver less than that. Use the full gauge allowance and carry the cubic leakage term without rounding.',
      }},
      decide('Which module should the shop fit at this pressure?',[
        ['Fit 26 teeth to cover the loss from the widest slot.','Even at maximum return flow that module sends about 0.982 L/min to the line, above the upper limit.'],
        ['Fit 20 teeth to meet the flow limits at both gap extremes.','The 98–102 μm interval gives 0.6816–0.7176 L/min and a maximum slot Reynolds number under 16.'],
        ['Set each cover to 100 μm before choosing a module.','Individual adjustment is unnecessary because delivery falls monotonically with true gap. Both extremes can be checked.'],
      ],1,'Compare both ends of the delivery band with the specification. Then check the largest mean leakage speed against the model screen.',[
        t('At true gaps of 98 and 102 μm, leakage is 0.28236 and 0.31836 L/min. The two displacements are 1.00 and 1.30 L/min.'),
        t('Subtracting the larger leak first gives the following ranges in L/min.',String.raw`Q_{20}\in[0.6816376,0.7176424],\qquad Q_{26}\in[0.9816376,1.0176424]`),
        t('The widest slot also maximizes Reynolds number. With b = 0.060 m the 20-tooth choice clears the flow and model checks.',String.raw`Re=\frac{\rho Q_\ell(2h)}{\mu b h}=\frac{2\rho Q_\ell}{\mu b}\le15.919`),
      ],'Leakage is fixed by pressure and geometry in this model. Increasing speed increases the displaced volume without changing the return rate.'),
    ],
    defend: 'Explain why a reference cover at exactly 100 μm cannot by itself qualify the manufacturing process. Name a check on the actual assembly.',
    review: [
      t('I would fit 20 teeth. A reference cover would deliver 0.700 L/min. A gauge that reads low can admit a wider gap, increasing the leak. Accounting for both signs of the gauge error gives 0.6816376 to 0.7176424 L/min.'),
      t('I would remeasure the gap at both ends under the assembly clamp load. A taper or bow could change the return resistance even if the middle of the slot passes inspection.'),
    ],
  },
  revision: {
    brief: 'A new print head requires 200 kPa across the pump. The shop still uses the same cover inspection.',
    tasks: [
      {...num('At the new pressure, what is the exact maximum delivery from the 26-tooth module over all accepted covers?',
        'Maximum delivery','L/min',.7352848,0,
        'Look for the assembly that loses the least flow. The new pressure acts only on the return-flow term.',[
          t('The pump runs at 1500 × 26/30 = 1300 rpm. The smallest true gap is 99 − 1 = 98 μm.',String.raw`Q_d=1.300\ \mathrm{L/min}`),
          t('Integrating the slot law gives 0.600 L/min at 100 μm and 200 kPa. Scale by the cube of the gap ratio.',String.raw`Q_{\max}=1.300-0.600(98/100)^3=0.7352848\ \mathrm{L/min}`),
        ],'This lies less than 0.005 L/min below the upper delivery limit. Retain the unrounded value for the decision.',[
          [.7178206,'Using the lower indicated limit directly misses a cover whose gauge reads high.'],
          [.6632752,'The largest gap causes maximum leakage and minimum delivery.'],
        ]), context:'specified limit', limitFeedback: {
        below:'Some accepted assemblies can deliver more. Check which true gap minimizes the return flow and keep all digits through subtraction.',
        above:'The narrowest allowed slot still sends liquid back to the inlet. Check the gap needed to reach your proposed maximum.',
      }},
      {...num('At 200 kPa, find the exact maximum slot Reynolds number under the inspection rule. Use the stated diameter model of 2h.',
        'Maximum Reynolds number','ratio',31.83624,0,
        'Use only the flow returning through the gap. The area for its mean speed is the slot width times the gap.',[
          t('The widest accepted slot is 102 μm. Its return flow follows from the velocity integral.',String.raw`Q_{\ell,\max}=\frac{b\Delta p\,h_{\max}^3}{12\mu L}=1.061208\times10^{-5}\ \mathrm{m^3/s}`),
          t('The explicit h cancels between the diameter and the area. Gap still enters through the leakage.',String.raw`Re_{\max}=\frac{2(900)(1.061208\times10^{-5})}{(0.010)(0.060)}=31.83624`),
        ],'The result is below the specified screen of 50. The separate assumption of developed flow still needs its own support.',[
          [15.91812,'That value follows from using h as the diameter at this pressure, or from retaining the old pressure with 2h.'],
          [30,'That is the nominal 100 μm slot. Apply the inspection and measurement bounds.'],
        ]), context:'specified limit', limitFeedback: {
        below:'That ceiling leaves out some accepted slots. Use the widest actual clearance and carry the leakage integral without rounding.',
        above:'That value would need a return rate above the possible maximum. Check which stream passes through the slot and the diameter in the model.',
      }},
      decide('What drive and inspection instruction should go to the line?',[
        ['Fit 20 teeth and retain the indicated gap band.','Even the narrowest permitted slot gives only 0.4353 L/min on the 20-tooth module.'],
        ['Sort to the nominal gap before fitting 26 teeth.','Nominal covers work, but both actual gap limits already clear the specification. Extra sorting would reject acceptable parts.'],
        ['Fit 26 teeth and retain the indicated gap band.','The full guarded delivery band lies inside the allowed range. The 20-tooth alternative underfills.'],
      ],2,'Screen both modules with the same pressure-dependent leakage. Check whether the current inspection already covers each extreme.',[
        t('At 200 kPa the return range is 0.5647152–0.6367248 L/min. With those covers, the predicted ranges in L/min are',String.raw`Q_{20}\in[0.3632752,0.4352848],\qquad Q_{26}\in[0.6632752,0.7352848]`),
        t('Only the 26-tooth module stays within 0.660–0.740 L/min without sorting. The maximum slot Reynolds number is about 31.84.'),
      ],'The lower delivery limit is the tighter side, with just over 0.003 L/min to spare.'),
    ],
    defend: 'Write the drive and inspection conditions together. How would you recognize that an instrument change invalidated the order?',
    review: [
      t('I would accept the 26-tooth drive with 99–101 μm indications only while the assembled reading is bounded to ±1 μm. The wider pressure difference makes the order sensitive to that assurance.'),
      t('I would check the gauge on assembled reference gaps near both ends. An error bound of ±2 μm would admit 97 and 103 μm, giving about 0.7524 and 0.6444 L/min. Both would breach the limits.'),
    ],
  },
  rubric: [
    'Did I distinguish the indicated band from the true gap interval and state which faces the gauge uses?',
    'Did I derive the cubic leakage law, convert its units and check the slot Reynolds number?',
    'Did I screen both drive choices at both gap extremes and explain the consequence of extra gauge error?',
  ],
  extension: 'The shop offers a replacement gauge with a ±2 μm error bound that includes rounding. At 200 kPa, find the widest symmetric indicated band about 100 μm that still works with the 26-tooth module. If the gauge reports only whole micrometres, which readings would you pass?',
  extensionNotes: [
    t('In L/min the delivery is 1.300 minus the leakage. Solve for the actual gap at both delivery limits. Greater clearance always reduces delivery.',String.raw`h=100\sqrt[3]{(1.300-Q)/0.600}\ \mathrm{\mu m}`),
    t('The actual gap can run from about 97.72648 to 102.17459 μm. The greatest leakage is 0.640 L/min. Using 2ρQleak/(width × viscosity) in SI gives a slot Reynolds number of 32, still below 50.'),
    t('Move each exact edge inward by 2 μm for the reading error. The upper edge is closer to the center. It fixes the greatest symmetric half-width. A half-width of 0.17459 μm works. Rounding up to 0.17460 μm admits a cover that underfills.',String.raw`d_{\max}=\left(100\sqrt[3]{\frac{1.300-0.660}{0.600}}-102\right)\,\mathrm{\mu m}\approx0.174590986\,\mathrm{\mu m}`),
    t('Only a whole-micrometre indication of 100 passes. Its possible actual values, 98 to 102 μm, fit inside both unrounded limits.'),
  ],
} satisfies DesignReview
