import figures from '../figures/vibrations/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Identify inertia, stiffness and damping',
  question:'An excellent exponential fit describes the measured decay. Which mechanical properties have actually been identified?',
  goals:['Recover damped frequency and decay rate from a measured high point and a later matching high point.','Determine which parameter combinations remain indistinguishable without a calibrated input.','Use a static test and an independent impulse measurement to challenge the inferred model.'],
  needs:['Exponential decay and natural logarithm','Underdamped free response','Impulse and momentum'],
  workshop:'07-03',
  onPaper: {
    after:"Use matching points of the motion",
    title:"Read a decay through a drifting probe zero",
    ask:"An independent trigger marks consecutive positive turning points of one underdamped viscous mode every 0.20 s. A probe with unit gain records 9.0, 5.2, 3.4 and 2.6 mm at those triggers. Assume exact readings and an unknown additive offset drifting at a constant rate. Recover the amplitude ratio per cycle and decay rate. Predict the next raw reading. Why does the separate trigger matter?",
    steps:[
      {text:"Start the cycle index at zero. The physical turning amplitude falls by a constant factor q each cycle. Write the additive error as an intercept b and a change d per cycle.",
        math:"y_j=b+dj+Aq^j,\\qquad 0<q<1"},
      {text:"One difference removes the intercept. A second removes the constant change. The two second differences are 2.0 and 1.0 mm, giving q = 0.50.",
        math:"y_{j+2}-2y_{j+1}+y_j=A(1-q)^2q^j"},
      {text:"The initial second difference is A/4, giving A = 8 mm. The initial reading then gives b = 1 mm, and the next gives d = 0.20 mm per cycle. The decay constant is about 3.47 per second.",
        math:"a=-\\ln(q)/T_d=\\ln(2)/(0.20\\ \\mathrm s)"},
      {text:"At cycle 4 the physical peak is 0.50 mm and the drifting offset is 1.80 mm. The predicted reading is 2.30 mm. A trigger based on the raw probe’s own maxima could shift the sample times because drift adds to its measured velocity."},
    ],
    verify:"Using 2.30 mm for the fifth reading gives another second difference of 0.50 mm, half the preceding one. With measured noise, second differences can be poorly resolved. More cycles would let you test the assumed drift law.",
  },
  sections:[
    {title:'Use matching points of the motion',steps:[
        {text:'Measure displacement from the final equilibrium. Choose two positive maxima or two negative minima separated by N complete cycles of the same mode. Use their absolute amplitudes A₁ and A₂ and the elapsed time Δt. Consecutive extrema of opposite sign are only half a cycle apart.'},
        {text:'The two same-sign peaks selected N full cycles apart have the same phase. The oscillatory factor therefore cancels from the ratio even though a peak of displacement need not coincide with a maximum of the underlying cosine. For a single viscously damped mode,',math:String.raw`T_d=\frac{\Delta t}{N},\qquad \omega_d=\frac{2\pi N}{\Delta t},\qquad a=\frac{\ln(A_1/A_2)}{\Delta t}`},
        {text:'The logarithmic decrement δ is the log amplitude ratio per cycle. Recover the undamped angular frequency and the damping ratio without approximating the damped frequency by the natural one.',math:String.raw`\delta=aT_d,\qquad\omega_n=\sqrt{\omega_d^2+a^2},\qquad\zeta=\frac a{\omega_n}=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}`},
        {text:'Use several well-resolved peaks to test whether log amplitude falls linearly with time. Near the sensor noise floor, a small absolute error can dominate the logarithm. A constant sensor gain cancels from ratios. A constant additive bias generally does not.'},
      ]},
    {title:'Find the missing scale',steps:[
        {text:'Divide the free equation by mass. An underdamped, measurable single-mode decay identifies c/m and k/m from frequency and decay rate. In a nonoscillatory record, check that both independent solution terms are observable. One pure exponential supplies just one equation for the two ratios. Multiplying all three coefficients by the same positive factor leaves that entire free-motion equation unchanged.',math:String.raw`\frac{c}{m}=2a,\qquad\frac{k}{m}=\omega_n^2`},
        {text:'A static force increment ΔF producing an equilibrium shift Δx in the same coordinate supplies an independent stiffness k = ΔF/Δx. This assumes the spring slope is valid over the oscillation range and that fixtures do not contribute a separate displacement.'},
        {text:'A second decay with known added inertia can also supply the scale. A turntable on the same torsion spring has inferred undamped rates of 30 and 10 rad/s before and after adding 0.040 kg·m² at the same axis. Suppose the table remains rigid and its stiffness K is unchanged. Subtract the two inverse squared rates.',math:String.raw`\frac{1}{10^2}-\frac{1}{30^2}=\frac{J+0.040}{K}-\frac{J}{K}=\frac{0.040}{K}`},
        {text:'This gives K = 4.5 N·m/rad and original inertia J = 0.005 kg·m². Both rates must refer to the same mode. Correct any damped rates for decay before forming the difference.'},
        {text:'Alternatively an ideal short impulse J produces a velocity jump J/m when other force impulses can be neglected. A calibrated impulse and independent velocity measurement set the mass scale. Finite pulse duration, an off-center hit or another active mode can spoil that inference.'},
      ]},
    {title:'Test a prediction that was not used in the fit',steps:[
        {text:'Use the free record and one independent calibration to predict the other. Agreement is stronger evidence than checking a calculated frequency against the very peaks that supplied it. Compare discrepancies against the actual timing, force and displacement uncertainty.'},
        {text:'Dry sliding friction can produce a roughly constant loss of peak amplitude per cycle before sticking. Multiple nearby modes can produce beats. Both can distort the apparent decrement. A trend in the fitted decay rate is evidence to investigate the model before accepting a single constant estimate.'},
        {text:'For bounded positive peak intervals, the smallest ratio uses the smallest numerator and largest denominator if their errors vary independently. A shared baseline error must instead be represented by one common variable in both amplitudes. For raw peaks of 12 and 5 mm and baseline b between 1 and 2 mm, the ratio (12 − b)/(5 − b) equals 1 + 7/(5 − b). It increases with b, from 11/4 to 10/3. Using 11/3 would require two different baselines.'},
      ]},
  ],
  worked:[
    {title:'Recover a decay rate from three cycles',prompt:'An instrument has a 2.00 mm zero offset measured after the transient. Its readings at two positive maxima are 10.00 and 3.00 mm separated by three full cycles over 0.60 s. Determine damped frequency and decay rate.',
      steps:[
        {text:'Subtract the measured baseline from both peaks. The physical amplitudes are 8.00 and 1.00 mm. The ratio is eight.'},
        {text:'The damped period is 0.20 s and the cyclic frequency is 5.0 Hz. The decay rate is ln(8)/0.60 = 3.466 s⁻¹.'},
        {text:'The per-cycle decrement is ln(8)/3 = ln(2), giving ζ ≈ 0.1097. Dividing raw readings would instead use a ratio of 10/3 and understate the loss.'},
      ],check:'Each full cycle halves the corrected amplitude. Three halvings take 8 mm to 1 mm.'},
    {title:'Test two candidate parameter sets',prompt:'A separate decay test gives a = 2 s⁻¹ and ωₙ = 20 rad/s. Candidate A has m = 1.5 kg, c = 6 N·s/m and k = 600 N/m. Candidate B has 2 kg, 8 N·s/m and 800 N/m. A calibrated additional 4 N produces 5.0 mm of static movement. Which model survives both checks, and what velocity jump does it predict for an ideal 0.20 N·s impulse?',
      steps:[
        {text:'Both satisfy c/(2m) = 2 s⁻¹ and k/m = 400 s⁻². Either predicts the measured free response for a common initial state.'},
        {text:'The measured incremental stiffness is 4/0.005 = 800 N/m. Only B matches this second test.'},
        {text:'Under an ideal 0.20 N·s impulse, B predicts a velocity jump of 0.10 m/s. Candidate A would give 0.1333 m/s.'},
      ],check:'The force measurement adds independent scale information. A longer noise-free trace of the original free motion would leave the same ambiguity.'},
    {
      title:"Can an added dashpot explain both decay records?",
      prompt:"A guided platform has a single linear mode. Its fitted poles are (−2 ± i√96) s⁻¹. A second test adds a known 6.00 N·s/m of viscous damping in parallel and yields (−3.50 ± 9.10i) s⁻¹. Assume exact ideal records, unchanged mass and no other damping change. Can stiffness also be unchanged? Infer what stiffness each record implies.",
      steps:[
        {text:"For poles −a ± ib, the linear and constant coefficients of the monic characteristic polynomial identify c/m and k/m.",math:"(s+a)^2+b^2=s^2+\\frac{c}{m}s+\\frac{k}{m}"},
        {text:"The change in decay rate supplies a dimensional scale. Because the mass stays fixed, the known damping increment determines it.",math:"m=\\frac{\\Delta c}{2(a_2-a_1)}=\\frac{6.00}{2(3.50-2)}=2.00\\ \\mathrm{kg}"},
        {text:"The first test implies 2(4 + 96) = 200 N/m. The second gives 2(3.50² + 9.10²) = 190.12 N/m. A pure damping addition cannot explain both records under the assumptions."},
      ],
      check:"Keeping the first stiffness would predict a damped angular frequency of √(100 − 3.50²) ≈ 9.37 rad/s in the second test. On a real platform, inspect the attachment compliance and fit uncertainty before attributing a stiffness change to a component.",
    },
  ],
  practice:[
    {kind:'number',unitWords:'v1',label:'Damped cyclic frequency',unit:'Hz',value:8,abs:0.005,slips:[
        {value:10,feedback:'Five peak samples including both endpoints contain four intervals.'},
      ],prompt:'Two positive displacement peaks are separated by four complete cycles in 0.500 s. Find the damped frequency in cycles per second.',hint:'Use the number of periods between the selected peaks and divide by elapsed time.',
      solution:[
        {text:'The period is 0.500/4 = 0.125 s.'},
        {text:'Its reciprocal is 8.00 Hz.'},
      ],check:'The corresponding angular frequency is about 50.27 rad/s.'},
    {kind:'number',label:'Logarithmic decrement',unit:'',value:0.3465736,abs:0.0005,slips:[
        {value:1.386294,feedback:'That logarithm covers all four cycles. Report the decrement for one cycle.'},
      ],prompt:'Two equilibrium-corrected positive peaks are 12.0 mm and 3.0 mm, separated by four complete cycles. Compute the logarithmic decrement per cycle.',hint:'Use the natural logarithm of the amplitude ratio and divide by the number of periods.',
      solution:[
        {text:'The total amplitude ratio is 12/3 = 4.'},
        {text:'Dividing ln(4) by four gives 0.34657.'},
      ],check:'Over two cycles the predicted amplitude factor is exp(−2δ) = 0.50.'},
    {kind:'choice',correct:0,options:[
        {text:'Record static deflection under a known force.',feedback:'Doubling stiffness halves this incremental static motion.'},
        {text:'Record another ten cycles at the same release condition.',feedback:'The normalized motion equation is unchanged for every time.'},
        {text:'Release both from twice the original initial displacement.',feedback:'In the same linear model both responses scale up by the same factor.'},
      ],prompt:'Two linear spring–mass–damper models fit the same free decay from rest at a known offset. One doubles mass, stiffness and damping together relative to the other. Which test can distinguish them?',hint:'Find a measurement that has an independent force or inertia scale.',
      solution:[
        {text:'Dividing the free equation by mass leaves identical coefficients in both candidates.'},
        {text:'The known static force is absent from that homogeneous equation. Its extension measurement identifies stiffness separately.'},
      ],check:'Changing amplitude can test linearity, but cannot distinguish two exactly scaled linear models by itself.'},
    {kind:'number',label:'Viscous coefficient',unit:'N·s/m',value:12,abs:0.01,slips:[
        {value:6,feedback:'This uses ma. The amplitude decay rate contains the factor two in the denominator.'},
      ],prompt:'A calibrated static test gives k = 900 N/m. A free decay gives ωₙ = 15 rad/s and amplitude decay rate a = 1.5 s⁻¹. Find the viscous coefficient c.',hint:'Use undamped frequency to determine m. Then use the decay rate c/(2m).',
      solution:[
        {text:'Mass is 900/15² = 4.0 kg.'},
        {text:'The coefficient is 2(4.0)(1.5) = 12 N·s/m.'},
      ],check:'The inferred damping ratio is 1.5/15 = 0.100.'},
  ],
  assignment:{title:'Check a sensor carriage against an independent impact',brief:'A displacement gauge settles at 1.500 mm after a free decay. A positive peak reads 9.500 mm. Three full cycles later at 0.94723 s elapsed it reads 2.7032 mm. A separate static force increment of 2.40 N moves the same coordinate by 3.00 mm. An independent short impulse of 0.200 N·s from rest produces a measured velocity jump between 0.096 and 0.104 m/s. Treat listed values as rounded.',
    deliverables:['Recover the corrected amplitudes, decay rate, damped frequency and damping ratio. State the family of models consistent with decay alone.','Use the static calibration to estimate k, m and c. Predict the impulse result and compare with the recorded interval.','If one common baseline error of ±0.050 mm affects the corrected amplitudes, bound the decay rate with times and raw peaks fixed. Explain what the two tests cannot rule out.'],
    review:[
        {text:'Corrected amplitudes are 8.000 and 1.2032 mm. The inferred decay rate is about 2.000 s⁻¹ and damped angular frequency 19.900 rad/s. Thus ωₙ ≈ 20.00 rad/s and ζ ≈ 0.100. The decay alone permits any positive mass with k/m ≈ 400 s⁻² and c/m ≈ 4 s⁻¹.'},
        {text:'The static calibration gives 800 N/m, so the fitted mass is about 2.00 kg and c ≈ 8.00 N·s/m. Predicted velocity change is 0.100 m/s, inside the independent interval.'},
        {text:'For a baseline shift b use ln[(8 − b)/(1.2032 − b)] divided by 0.94723, with b in mm. The estimate increases with b because the smaller peak is more sensitive in fractional terms. The resulting range is about 1.964 to 2.038 s⁻¹.'},
        {text:'The agreement supports this model over the test range. Other modes outside the measurement band, nonlinear behavior at larger displacement and shared instrument errors remain possible.'},
      ]},
  readings:[
    {title:'MIT 2.003SC, mechanical vibration and logarithmic decrement',url:'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/pages/mechanical-vibration/',lookFor:'Compare successive peak timing with the logarithmic decrement procedure.'},
    {title:'Duke CEE 541, linear oscillators',url:'https://people.duke.edu/~hpgavin/StructuralDynamics/SimpleOscillators.pdf',lookFor:'Locate the decay constant among the roots of the free-motion equation.'},
    {title:'Michigan State ME 451, vibration experiment',url:'https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2014/lab3prelab.pdf',lookFor:'Distinguish model parameters from quantities measured by a vibration experiment.'},
  ],
} satisfies Week
