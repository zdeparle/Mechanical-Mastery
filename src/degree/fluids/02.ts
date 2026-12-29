import figures from '../figures/fluids/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Pressure fields and manometers',
  question:'Two pressure taps are at different elevations. How much of their difference comes from the liquid between them?',
  goals:['Derive a pressure gradient from the equilibrium of a small fluid element.','Keep absolute, gauge and differential readings distinct.','Traverse a connected set of static fluid columns with a consistent sign convention.'],
  needs:['Force balance in one direction.','Density, specific weight and a vertical coordinate.'],workshop:'10-01',
  sections:[
    s('Choose the pressure datum',
      t('Absolute pressure uses vacuum as its zero. Here gauge pressure uses the local atmosphere as its zero. If an instrument uses a different datum, use its actual reference pressure in place of atmospheric pressure below. A differential instrument measures pressure at its high port minus pressure at its low port. Record that connection with the reading.',String.raw`p_{\rm abs}=p_{\rm gauge}+p_{\rm atm},\qquad \Delta p=p_H-p_L`),
      t('A suction gauge can read a negative value while the absolute pressure remains positive. Vapor pressure, ideal gas relations and compressibility checks use an absolute scale. A net force on a wall exposed to the atmosphere on its opposite side can often use gauge pressure directly.'),
      t('A pressure difference can be expressed as an equivalent column height Δp/(ρg). The height depends on the reference fluid. A metre of oil and a metre of water usually represent different pressures.')),
    s('Balance a horizontal slice',
      t('Take z positive upward. A thin stationary slice with area A and thickness dz feels upward pressure pA below, downward pressure (p + dp)A above and weight ρgA dz. With uniform gravity and no other body force, equilibrium determines the gradient.',String.raw`pA-(p+dp)A-\rho gA\,dz=0,\qquad \frac{dp}{dz}=-\rho g`),
      t('Integrate between two points in one fluid of uniform density. Pressure increases when the path descends. Only the change of elevation matters, even in a bent or sloping pipe.',String.raw`p_B-p_A=\rho g(z_A-z_B)`),
      t('For a density that varies with elevation, integrate ρ(z)g over the vertical interval. A single density is an approximation whose quality depends on that variation. The hydrostatic result also presumes negligible acceleration.')),
    s('Walk the instrument one segment at a time',
      t('Start at a point of known pressure. For each segment add ρg times the distance descended or subtract it for a rise. Change density at an interface and carry the pressure across it, neglecting capillary jumps.'),
      t('For a U-tube with equal-elevation taps in the same line liquid, let h be the height of the right interface above the left. The lower U contains a denser immiscible liquid. Descend from the left tap a distance d to the low interface, rise h through the heavy fluid and rise d − h to the right tap. The two line-fluid contributions sum to +ρline gh. The heavy fluid contributes −ρheavy gh to pR − pL. Rearranging gives the signed difference below.',String.raw`p_L-p_R=(\rho_{\rm heavy}-\rho_{\rm line})gh`),
      t('The denser liquid is depressed on the higher-pressure side. If tap elevations differ, return to the segment walk. Check for trapped gas or a different fill fluid before assigning a line pressure from a remote gauge.')),
    {title:'Can a lower manometer interface face the lower tap pressure?',steps:[
      {text:'A differential U-tube connects water taps A on the left and B on the right. The taps are 1.20 and 2.00 m above the floor. The water interfaces with a denser liquid at heights 0.40 and 0.20 m respectively. Both lines are full and static. Use densities 1000 and 1500 kg/m³, g = 9.81 m/s² and negligible capillarity.'},
      {text:'A to B takes two descents and one rise. The last rise is 1.80 m in water. Start and finish at the tap elevations.',
        math:'p_B-p_A=9.81[1000(0.80)+1500(0.20)-1000(1.80)]=-6867\\ \\mathrm{Pa}'},
      {text:'So B has lower pressure even though the right interface is lower. Compare both pressures at A’s elevation by descending 0.80 m from B through water.',
        math:'(p_B+7848)-p_A=981\\ \\mathrm{Pa}'},
      {text:'At equal elevations the corrected difference matches the 0.20 m head of the density difference. The interface ordering makes sense once the tap heights agree.'}
    ]}
  ],
  worked:[
    ex('Recover an absolute suction pressure','A gauge reads −32 kPa in a room at 98 kPa absolute. The liquid vapor pressure is 3 kPa absolute. Find the local difference above vapor pressure.',[
      t('The tap pressure is 98 − 32 = 66 kPa absolute.'),
      t('The local difference is 66 − 3 = 63 kPa.')],
      'Pressure elsewhere in a moving system can be lower than the value at the tap.'),
    ex('Follow a layered tank','A tank open to air contains 0.40 m of oil of density 800 kg/m³ above 1.20 m of water of density 1000 kg/m³. Use g = 9.81 m/s². Find bottom gauge pressure.',[
      t('The oil contributes 800 × 9.81 × 0.40 = 3139.2 Pa at the interface.'),
      t('Add the water contribution of 11,772 Pa. The bottom gauge pressure is 14.911 kPa.')],
      'The result is slightly below a 1.60 m water column.'),
    ex('Move a transmitter','An instrument 2.0 m below a tap reads 140 kPa gauge through a static oil-filled line of density 850 kg/m³. Find gauge pressure at the tap. Use g = 9.81 m/s².',[
      t('Walk upward from the instrument to the tap. Pressure decreases by 850 × 9.81 × 2 = 16,677 Pa.'),
      t('The tap pressure is 140 − 16.677 = 123.323 kPa gauge.')],
      'The line’s horizontal run contributes no hydrostatic correction.')
  ],
  practice:[
    num('Local atmospheric pressure is 99.3 kPa absolute and a pressure gauge reads −18.0 kPa. Find absolute pressure at the gauge.','Absolute pressure','kPa',81.3,.01,'Add the signed gauge reading to the local reference.',[
      t('The absolute pressure is 99.3 + (−18.0) = 81.3 kPa.')],
      'The gauge reading is below the atmospheric reference.',[[117.3,'The negative gauge reading describes suction.']]),
    num('Find the gauge pressure 3.00 m below the free surface of a still open water tank. Use density 1000 kg/m³ and g = 9.81 m/s².','Gauge pressure','kPa',29.43,.005,'The free surface has zero gauge pressure.',[
      t('The increase is 1000 × 9.81 × 3 = 29,430 Pa = 29.43 kPa.')],
      'The pressure depends on depth even when tank width changes.'),
    decide('Two points have equal elevation in an interconnected vessel. Which additional conditions justify setting their pressures equal by hydrostatics?',[
      ['The points lie in separate sealed gas chambers.','Independent gas pressures can differ.'],['Both points are on the centerline of a fast contracting pipe.','The fluid is accelerating through the contraction.'],['One connected uniform liquid is at rest under gravity alone.','Pressure varies only with elevation in this model.']],2,'Identify the forces and acceleration assumed in the gradient equation.',[
      t('With gravity acting vertically and the fluid at rest, a horizontal pressure gradient would leave a horizontal force unbalanced.')],
      'Connecting two points through different fluids can require extra column corrections.'),
    num('Equal-elevation taps contain a liquid of density 1000 kg/m³ over a denser U-tube fill of 3500 kg/m³. The right interface is 0.20 m above the left. Find left pressure minus right pressure. Use g = 9.81 m/s².','Difference','kPa',4.905,.001,'Include the line liquid displaced by the heavy column.',[
      t('The difference is (3500 − 1000) × 9.81 × 0.20 = 4905 Pa, positive on the left.')],
      'The higher pressure depresses the interface on the left.',[[6.867,'The heavy column replaces some of the line liquid. Subtract that contribution.']])
  ],
  assignment:assignment('Correct a remote measurement','A still water column has taps A and B respectively 4.0 m and 1.0 m above the floor. Each tap runs to a separate gauge at floor level through a static, isolated impulse line filled with oil of density 800 kg/m³. The separating diaphragms introduce no pressure offset. Floor readings are 126.392 kPa and 132.278 kPa gauge. Use water density 1000 kg/m³ and g = 9.81 m/s².',
    ['Recover both tap pressures with a signed elevation sketch.','Check the difference against static water over the given height.','Explain the effect of incorrectly treating both impulse lines as water-filled.'],
    [t('Move upward through oil from each gauge. Tap A is 126.392 − 31.392 = 95.000 kPa. Tap B is 132.278 − 7.848 = 124.430 kPa.'),
     t('The lower tap exceeds the higher tap by 29.430 kPa. The floor gauges differ by only 5.886 kPa because the longer oil column adds 23.544 kPa more pressure on the high-tap side. A 3 m water column gives exactly this difference in the stated model.'),
     t('Using water in the corrections gives 87.152 and 122.468 kPa. The inferred 35.316 kPa difference is 5.886 kPa too large. Identical fill material in both lines does not cancel unequal heights.')]),
  readings:[reading("Purdue ME 309 · The Hydrostatic Pressure Distribution","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/HydrostaticPressureDistribution_Reading.pdf",'Follow the pressure balance with an upward vertical coordinate.'),reading("Purdue ME 309 · Barometry and Manometry","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/BarometryAndManometry_Reading.pdf",'Traverse the interfaces in a multi-liquid instrument.'),reading("Purdue ME 309 · Density and Pressure","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/DensityAndPressure_Reading.pdf",'Distinguish reference pressure from the pressure acting on one face.')]
} satisfies Week
