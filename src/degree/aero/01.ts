import figures from '../figures/aero/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Forces, moments and reference quantities',
  question:'How can two groups measure the same wing, agree on the lift and disagree by a factor of two on the lift coefficient?',
  goals:['Resolve a balance reading into wind-axis lift and drag.','Nondimensionalize forces and pitching moment using stated references.','Move a pitching moment to a new point without changing the physical loading.'],
  needs:['Force components, moments and equilibrium in a plane.','Density, speed and pressure in SI units.'],workshop:'10-03',
  sections:[
    s('Decide which force the balance reports',
      t('A wind tunnel holds the wing fixed. Air approaches horizontally from the left. Let drag D on the wing point downstream and lift L point upward. The support force on the wing balances its aerodynamic force after accounting for weight. Record the sign convention of the instrument and subtract the no-flow tare at the same orientation.'),
      t('Let the chord run from leading to trailing edge, descending at positive angle α to the horizontal. Define an axial force A positive along this chord and a normal force N positive toward the upper side. In downstream and upward coordinates the chord unit vector is (cos α, −sin α). Rotating it a quarter turn counterclockwise gives the upper normal (sin α, cos α). Multiply those directions by A and N and add their components.',String.raw`D=A\cos\alpha+N\sin\alpha,\qquad L=N\cos\alpha-A\sin\alpha`),
      t('At zero incidence these formulas give D = A and L = N. At small angles the normal projection into drag can be comparable to the entire drag reading. Rounding the angle or dropping that term can give a plausible lift and a poor drag estimate.')),
    {title:'Why does the drag change when the support sign is corrected?',steps:[
      {text:'A tunnel balance reports the support force on a model. The chord descends 4° downstream. Read axial force positive aft along the chord and normal force positive toward the upper surface. The two readings are (−0.40, 5.60) N without flow and (1.40, −30.40) N with flow. Assume unchanged weight and negligible support interference.'},
      {text:'Subtract equilibrium without flow from equilibrium with flow. Weight cancels. The aerodynamic force balances the change in support force.',
        math:'(A,N)=-[(1.40,-30.40)-(-0.40,5.60)]=(-1.80,36.0)\\ \\mathrm N'},
      {text:'Rotate to wind axes. Drag is a small difference of two larger terms.',
        math:'D=-1.80\\cos4^\\circ+36\\sin4^\\circ\\approx0.716\\ \\mathrm N'},
      {text:'Repeating the reduction at 4.2° gives 0.841 N. Why so sensitive? Differentiating the drag projection with respect to angle in radians gives the lift, about 36 N here. Even a small angle error mixes a large load into drag.'}
    ]},
    s('Give every coefficient a reference',
      t('Use the undisturbed air density and speed to form dynamic pressure q. Multiplying pressure by a reference area gives a force. Multiplying by a further reference length gives a moment.',String.raw`q_\infty=\frac12\rho U^2,\qquad C_L=\frac{L}{q_\infty S},\quad C_D=\frac{D}{q_\infty S},\quad C_m=\frac{M}{q_\infty S c_{\rm ref}}`),
      t('For a rectangular wing of span b and chord c, use planform S = bc and reference length c. Doubling the area by counting both wetted faces halves each force coefficient for the same measured force. A two-dimensional section uses force per unit span and denominator qc.'),
      t('Use the same area for lift and drag if quoting their coefficient ratio as L/D. A coefficient can change with incidence, Reynolds number, surface condition and Mach number even when all reference choices stay fixed.')),
    s('Report the moment center',
      t('Use nose-up pitching moment as positive. Measure x aft along the chord. A positive normal force acting behind a reference point tends to raise the tail and lower the nose. Its contribution there is negative.'),
      t('Move the reporting point from x₁ to x₂ along the chord. The lever arm of the normal force shortens by the same amount. A force along the chord has zero moment about either point. For the normal component use Cₙ = N/(q∞S), even when the wind-axis lift differs appreciably from N.',String.raw`M_2=M_1+(x_2-x_1)N,\qquad C_{m,2}=C_{m,1}+\frac{x_2-x_1}{c_{\rm ref}}C_N`),
      t('The center of pressure is the point where this moment vanishes, provided the normal force is nonzero. When N approaches zero the inferred location is very sensitive to balance offsets. Retain a moment about a fixed reference for comparing a series of tests.'))
  ],
  worked:[
    ex('Rotate the balance reading','The aerodynamic force resolved on chord axes has N = 30 N and A = −2 N at 6° positive incidence. Find wind-axis forces.',[
      t('Drag is −2 cos 6° + 30 sin 6° ≈ 1.147 N. The negative axial component partly cancels the normal projection.'),
      t('Lift is 30 cos 6° + 2 sin 6° ≈ 30.045 N.')],
      'A rotation preserves the squared magnitude. Both component pairs give 904 N² before rounding. Using the normal projection alone would predict about 3.136 N of drag, nearly three times the true result in this example.'),
    ex('Recover the reference area','A rectangular wing spans 1.20 m with 0.25 m chord. Dynamic pressure is 300 Pa. The lift reading is 54 N. One report lists CL = 0.30.',[
      t('Planform area is 0.300 m². Lift on that convention gives CL = 54/90 = 0.60.'),
      t('The reported value implies S = 54/(300 × 0.30) = 0.60 m². Ask whether both faces were counted.')],
      'A change of reference can explain the factor of two without changing the balance reading.'),
    ex('Locate a resultant','A rectangular section has leading-edge moment coefficient −0.20 and normal force coefficient 0.60. Use its chord for moment scaling. Find the quarter-chord value and center of pressure.',[
      t('At one quarter chord, add 0.25 × 0.60 to get −0.05.'),
      t('Solving 0 = −0.20 + 0.60 x/c gives x/c = 1/3.')],
      'The resultant lies aft of quarter chord, consistent with the negative quarter-chord moment.')
  ],
  practice:[
    num('A tunnel runs at 20 m/s in air of density 1.20 kg/m³. Find the undisturbed dynamic pressure.','Dynamic pressure','Pa',240,.01,'Use one half of the density times the square of speed.',[
      t('Dynamic pressure is 0.5 × 1.20 × 20² = 240 Pa.')],
      'Doubling speed at fixed density would quadruple this pressure.',[[480,'Include the one-half factor in dynamic pressure.']]),
    num('In a second run, the tunnel holds dynamic pressure at 160 Pa. The wing has a planform area of 0.30 m² and a lift coefficient of 0.75 on that area. How much lift does it produce?','Lift','N',36,.001,'The reference force is dynamic pressure times planform area.',[
      t('The reference force is 160 × 0.30 = 48 N. Lift is 0.75 × 48 = 36 N.')],
      'A coefficient below one gives less lift than the reference force.'),
    decide('A team doubles the common reference area for lift and drag. Both measured forces and dynamic pressure are positive and unchanged. Which reported value stays fixed?',[
      ['The lift coefficient.','Its denominator doubles.'],['The lift-to-drag ratio.','The same area factor cancels in the ratio.'],['The drag coefficient.','Its denominator also doubles.']],1,'Write out the two coefficient definitions before taking their ratio.',[
      t('Both force coefficients halve. The ratio still equals L/D because the same q and S were used in each.')],
      'Compare drag coefficients only after checking the reference convention.'),
    num('Nose-up moment is positive. Leading-edge Cm = −0.24 and CN = 0.80. Move the moment reference aft by one quarter of the reference chord along that chord. Find the new Cm.','Moment coefficient','',-.04,.0001,'The nose-down contribution of positive normal force becomes smaller as the reference moves aft.',[
      t('Add 0.25 × 0.80 to −0.24. The result is −0.04.')],
      'The sign remains nose-down because the resultant is at 0.30 chord.',[[-.44,'Check the sign for moving the reference aft.']])
  ],
  assignment:assignment('Repair a balance reduction','At zero incidence a rectangular wing of span 1.00 m and chord 0.20 m runs at 25 m/s in air of density 1.20 kg/m³. The balance already reports loads on the wing. Lift channel readings are 8 N without flow and 53 N with flow. Drag readings are 0.4 and 3.4 N. Nose-up moment readings about the leading edge are +0.10 and −2.90 N·m. Assume additive tares only.',
    ['Reduce the three channels and report CL, CD and leading-edge Cm.','Find the quarter-chord moment and the center of pressure.','Explain what an empty-support run at speed would test that a no-flow tare cannot.'],
    [t('Subtract the wind-off readings. Lift is 45 N, drag 3 N and leading-edge moment −3.00 N·m. Dynamic pressure is 375 Pa. Force and moment references are 75 N and 15 N·m. Coefficients are 0.60, 0.040 and −0.20.'),
     t('Moving 0.050 m aft adds 2.25 N·m. The new moment is −0.75 N·m or Cm = −0.050. At zero incidence N = L. The center of pressure is 3/45 ≈ 0.0667 m aft of the leading edge. Measured from the quarter chord, its arm is 0.0167 m and its moment is again about −0.75 N·m.'),
     t('A wind-on support run can estimate aerodynamic load on exposed hardware. Flow interaction between the wing and support may change that loading, so subtraction would still need an interference check.')]),
  readings:[reading("NASA Glenn · Dynamic pressure","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/dynamic-pressure/",'Trace the pressure scale back to the speed of the undisturbed flow.'),reading("NASA Glenn · Drag coefficient","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-coefficient/",'Compare area choices for the same dimensional drag.'),reading("Embry-Riddle · Wind tunnel testing","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/wind-tunnel-testing/",'Review how a tunnel balance separates model forces and moments.')]
} satisfies Week
