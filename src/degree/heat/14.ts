import figures from '../figures/heat/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Qualify a sealed electronics enclosure',
  question:'A camera controller passes a bench test but overheats inside a cabinet. How much power can you defend when the air around the case slows down?',
  goals:['Connect a component hot spot to a case that loses heat by two paths.','Bracket a nonlinear equilibrium and check a transient limit.','Use an independent temperature record to qualify a recommendation.'],
  needs:['Contact resistance, convection and exchange with large surroundings.','Energy storage and solution of one nonlinear equation.'],workshop:'11-03',
  sections:[
    s('Find the temperature the requirement names',
      t('Trace a single source dissipating P through the package, interface pad and case. If all power follows this path and the case is nearly isothermal, its steady temperature Ts lies below the component hot spot Tj by PRjs. A sensor on the case measures only one end of that drop.'),
      t('A simple series model adds package resistance, a uniform pad of thickness t and conductivity k over actual contact area Ac, and a spreading or contact allowance. Keep the exposed outside area separate.',String.raw`R_{js}=R_{\rm package}+\frac{t}{kA_c}+R_{\rm other},\qquad T_j=T_s+P R_{js}`),
      t('A second source on the case raises Ts. Only power crossing the package path produces the full package drop. Leakage through wires, mounting rails or a separate sink changes the network.')),
    s('Close the energy balance at the case',
      t('Assume a diffuse gray surface inside a large isothermal enclosure. The room air temperature Ta can differ from the surrounding wall temperature Tw. Use kelvin, exposed area A, convection coefficient h and emissivity ε. Define F as rejection minus input.',String.raw`F(T_s)=A\!\left[h(T_s-T_a)+\varepsilon\sigma (T_s^4-T_w^4)\right]-P`),
      t('With positive h and fixed properties the slope A(h + 4εσTs³) is positive at positive temperatures. One root lies between any two temperatures that give opposite signs. Bisect this interval, keeping the sign change, until the remaining range is small compared with the temperature margin.'),
      t('The radiation flux can always be factored into hr(Ts − Tw) in this gray enclosure model. If air and walls share one temperature, convection and radiation have the same driving difference and the coefficients add directly. This coefficient depends on the unknown Ts. The secant coefficient below gives the exact steady flux at that pair of temperatures.',String.raw`h_r=\varepsilon\sigma(T_s+T_w)(T_s^2+T_w^2)`)),
    s('Reserve a test for the decision',
      t('For a case with heat capacity C, negligible package storage and the same power path, C dTs/dt = −F(Ts). Near equilibrium Te, write the disturbance as θ = Ts − Te. Because F(Te) = 0, the first-order balance is C dθ/dt ≈ −F′(Te)θ. The tangent slope of the loss curve controls this response. It generally differs from the steady secant coefficient times area.',String.raw`\tau_{\rm local}=\frac{C}{A(h+4\varepsilon\sigma T_e^3)}`),
      t('A large power step may need the nonlinear equation integrated over time. A short pulse may heat a package faster than a case sensor can respond. Use a second thermal mass if their separation changes on the time scale of interest.'),
      t('Declare the upper temperature limit, operating conditions and measurement allowance before opening the test record. Compare the prediction to independent observations and preserve the failures. A margin smaller than the stated uncertainty cannot support a confident pass.')),
    {title:'Could a junction exceed its limit between samples?',steps:[
      {text:'A large cold plate holds a case at 325 K. Its only package has heat capacity 12 J/K and a 0.50 K/W path to the case. The package starts in equilibrium at 10 W, jumps to 50 W for 6 s and returns to 10 W. Its junction must stay at or below 342 K. A logger samples that junction at 0 and 10 s.'},
      {text:'The initial junction temperature is 330 K. During the pulse the new equilibrium is 350 K and the package time constant is 6 s. The junction temperature stays continuous.',
        math:'T_j(t)=350-20e^{-t/6}\\quad(0\\le t\\le6\\ \\mathrm s)'},
      {text:'The model reaches 342 K at 6 ln(20/8) ≈ 5.50 s and peaks at 342.64 K. Use that peak as the next initial condition.',
        math:'T_j(10)=330+(342.64-330)e^{-4/6}\\approx336.49\\ \\mathrm K'},
      {text:'Both recorded samples pass. The calculated peak fails. A synchronized measurement near the end of the pulse would test this prediction directly.'}
    ]}
  ],
  worked:[
    ex('Separate a local drop from a shared case rise','A case is at 320 K. It dissipates 55 W total, of which 20 W comes through a device with a 0.70 K/W path to the case. Estimate its hot spot.',[
      t('The local drop is 20 × 0.70 = 14 K. Other heat sources have already contributed to the measured case temperature.'),
      t('Add 14 to 320 to get 334 K.')],
      'Multiplying by 55 W would send every heat source through one package.'),
    ex('Bracket a steady operating point','A 50 W case has A = 0.20 m², h = 5 W/(m²·K), ε = 0.80 and air and walls at 300 K. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and Rjs = 0.60 K/W for its only component. Bracket the steady case temperature, then infer the hot-spot temperature.',[
      t('At 323 K the case rejects 48.26 W. At 324 K it rejects 50.49 W. The required temperature lies between them.'),
      t('Bisection gives Ts ≈ 323.78 K. Convection removes 23.78 W, radiation about 26.22 W. The hot spot reaches 323.78 + 30 = 353.78 K.')],
      'The sum of the two losses returns the original 50 W.'),
    ex('Read a short trial','A first-order case starts at 300 K and approaches 340 K with τ = 180 s. A brief bench record ends at 90 s. How far does it fall short of steady state?',[
      t('The remaining fraction is exp(−90/180) ≈ 0.6065.'),
      t('The remaining rise is about 40 × 0.6065 = 24.26 K. The reading at the end of the record is only 315.74 K.')],
      'A case limit of 330 K would be missed by that trial.')
  ],
  practice:[
    num('A uniform pad is 0.50 mm thick and has conductivity 2.5 W/(m·K). It contacts a 40 mm by 50 mm face. Ignore interface drops. Find pad resistance.','Pad resistance','K/W',.1,.0001,'Convert both contact dimensions and the thickness to metres.',[
      t('Area is 0.040 × 0.050 = 0.0020 m². Divide 0.00050 by 2.5 × 0.0020 to get 0.10 K/W.')],
      'Doubling contact area at the same heat rate would halve this drop.'),
    num('A 325 K case has area 0.20 m², ε = 0.80 and h = 5 W/(m²·K). The large surrounding walls and air are at 300 K. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Find its total heat rejection.','Rejection','W',52.72984375,.02,'Add convection and net radiation from the same case surface.',[
      t('Convection removes 25 W. The radiation term is 0.20 × 0.80 × 5.67 × 10⁻⁸ × (325⁴ − 300⁴) ≈ 27.73 W. Total rejection is about 52.73 W.')],
      'The same area participates in both modes.',[[25,'The case also radiates to the surrounding walls.']]),
    num('For a linearized case with C = 200 J/K and total loss slope 2 W/K, find the time to reach 80% of a small temperature step.','Time','s',100*Math.log(5),.02,'Use the remaining fraction of the step.',[
      t('For a step that shifts the case’s equilibrium, the time constant is C divided by the loss slope, or 100 s. Reaching 80% of the final temperature change leaves 20% of the gap. Set exp(−t/100) = 0.20 to obtain 160.94 s.')],
      'The elapsed time is between one and two time constants.'),
    decide('A limit requires that the component stay at or below 355 K. A representative independent test reads 354 K with a stated absolute error bound of 2 K. The rule requires the entire allowed interval to comply. What can you conclude?',[
      ['Accept the 354 K reading as a pass.','The upper possible temperature is 356 K.'],['Record an inconclusive result.','The interval contains values on both sides of the limit.'],['Record a demonstrated overtemperature.','The interval also contains compliant temperatures.']],1,'Compare both ends of the measurement interval with the limit.',[
      t('The bounded interval is 352 to 356 K. It neither proves compliance nor proves a violation.')],
      'Narrow the uncertainty or increase the operating margin before approval.')
  ],
  assignment:assignment('Set the cabinet power limit','Use the 0.20 m² case, ε = 0.80, Rjs = 0.60 K/W and σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Air and walls remain at 300 K. In the cabinet h falls to 2.5 W/(m²·K). Consider 50, 45 and 40 W steady dissipation through one package. Require Tj ≤ 355 K and add 2 K to every predicted hot spot for the decision. For comparison, the bench has h = 5 W/(m²·K) with the other conditions unchanged. Reserve an independent synthetic hot-spot reading of 350.0 K at 40 W in the cabinet. Compare it with the unadjusted prediction using a maximum absolute discrepancy of 1.5 K.',
    ['Bracket the case equilibrium for each power and report the three hot spots.','Select the highest listed power meeting the rule and compare with the bench result.','Check the reserved reading, identify an unresolved risk and specify the next test.'],
    [t('At 50 W the rejection crosses the load between 330 and 331 K. The other brackets are 327 to 328 K and 324 to 325 K. Bisection gives case temperatures of about 330.50, 327.71 and 324.87 K.'),
     t('Add the package drops of 30, 27 and 24 K. The predicted hot spots are 360.50, 354.71 and 348.87 K. Guarded values are 362.50, 356.71 and 350.87 K. Only 40 W meets 355 K among the three candidates. This comparison does not identify the exact continuous maximum power. Even the bench estimate of 353.78 K at 50 W would miss that conservative rule.'),
     t('The 40 W observation exceeds the prediction by about 1.13 K, inside the 1.5 K discrepancy band. This checks one steady condition. Before extending the recommendation to cyclic operation, compare hot-spot and case records during the longest intended pulse at the warmest intended surroundings.')]),
  readings:[reading("MIT Unified Engineering · 17.2 Combined Conduction and Convection","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node123.html",'Recognize the series path between the source and the external surface.'),reading("MIT Unified Engineering · 19.4 Radiation Heat Transfer Between Arbitrary Surfaces","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node137.html",'Review the assumptions for a small object exchanging radiation with its enclosure.'),reading("MIT Unified Engineering · 18.4 Modeling Complex Physical Processes","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node130.html",'Decide how to simplify the package and how to test the simplification.'),reading("CU Boulder LearnChemE · Lumped capacitance","https://learncheme.com/quiz-yourself/interactive-self-study-modules/lumped-capacitance-method-for-analyzing-transient-conduction-problems/lumped-capacitance-method-for-analyzing-transient-conduction-problems-intro/",'Relate the time scale of a temperature record to the equilibrium estimate.')]
} satisfies Week
