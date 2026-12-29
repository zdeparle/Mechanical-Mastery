import figures from '../figures/aero/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Drag polars, power and glide',
  question:'Why does the speed for the longest glide differ from the speed for the longest time aloft?',
  goals:['Fit a parabolic drag model from measurements on a restricted range.','Derive separate minimum-drag and minimum-power conditions.','Check whether a mathematical optimum lies inside the observed lift range.'],
  needs:['Induced drag, aspect ratio and lift coefficients.','Differentiation of powers and equilibrium along an inclined path.'],workshop:'03-03',
  sections:[
    s('Use one convention for all the measurements',
      t('A polar relates drag coefficient to lift coefficient at specified conditions. For this lesson use a symmetric quadratic model with positive coefficients. Match reference area, configuration, Reynolds range and surface condition before fitting.',String.raw`C_D=C_{D0}+kC_L^2`),
      t('A plot of CD against CL² should be nearly straight where the model holds. With two distinct squared lift values the slope and intercept are determined exactly. Set aside another measurement to assess whether the relationship is useful.'),
      t('Here k describes all drag that the fit associates with CL². Profile drag can change with lift too. A cambered section may have its minimum drag at nonzero lift. Repeated signed residuals across the interval can reveal a missing linear term.')),
    s('Minimize the quantity the mission actually spends',
      t('For steady level motion with thrust along the velocity, lift equals weight W. Substitute CL = W/(qS) and q = ρV²/2. At fixed weight, density, area and model coefficients the two parts of drag move in opposite directions as speed changes.',String.raw`D=AV^2+\frac{B}{V^2},\qquad A=\frac{\rho S C_{D0}}{2},\quad B=\frac{2kW^2}{\rho S}`),
      t('Setting dD/dV = 2AV − 2B/V³ to zero gives equal drag terms. For the mechanical power DV, dP/dV = 3AV² − B/V². At its zero the inverse-square drag term is three times the speed-squared term. Each derivative goes from negative to positive as speed crosses its root.',String.raw`V_D^4=\frac{B}{A},\qquad P=AV^3+\frac{B}{V},\qquad V_P^4=\frac{B}{3A}`),
      t('The corresponding lift coefficients are √(CD0/k) and √(3CD0/k). Minimum power occurs at higher lift coefficient and lower speed. A propulsion system that varies in efficiency with operating point requires another step to infer electrical or fuel demand.')),
    {title:'What if neither stationary speed was tested?',steps:[
      {text:'A classroom model has steady level-motion drag D = 0.040V² + 2500/V² in newtons with V in m/s. Test evidence covers 13 to 15 m/s, including both endpoints. Assume the fit holds throughout that interval. Compare drag and mechanical power there.'},
      {text:'Solve the unrestricted derivative equations first. One root lies above the evidence and the other below it.',
        math:'V_D=(2500/0.040)^{1/4}\\approx15.81,\\qquad V_P=V_D/3^{1/4}\\approx12.01\\quad(\\mathrm{m/s})'},
      {text:'For positive speed, multiplying each derivative by a positive power of speed preserves its sign. Drag decreases across the interval while power rises.',
        math:'V^3 D\'=0.080V^4-5000,\\qquad V^2 P\'=0.120V^4-2500'},
      {text:'Minimum supported drag is 20.11 N at 15 m/s. Minimum supported power is 280.19 W at 13 m/s. A new measurement beyond the present range is needed to test either unrestricted prediction.'}
    ]},
    s('Resolve weight on a steady glide',
      t('For a still-air, straight, steady glide descending at angle γ below the horizontal, project weight parallel and perpendicular to the path. The lift-to-drag ratio determines the horizontal distance per unit altitude lost.',String.raw`D=W\sin\gamma,\quad L=W\cos\gamma,\qquad \frac{\Delta x}{-\Delta h}=\cot\gamma=\frac{L}{D}`),
      t('The loss of gravitational potential energy supplies the drag power. Thus vertical sink speed is DV/W. For a shallow glide, approximating L by W connects minimum sink with the minimum-power calculation above.'),
      t('A strong wind changes the relation between airspeed and ground distance. A candidate optimum outside the tested range also needs new evidence. A smooth equation continued through separation can produce a minimum with no corresponding steady state.'))
  ],
  worked:[
    ex('Fit and challenge a polar','At CL = 0.40 and 0.80 the measured CD values are 0.028 and 0.052. At CL = 1.00 an independent test gives 0.078. Find the prediction error at the last point.',[
      t('The fitted slope is (0.052 − 0.028)/(0.64 − 0.16) = 0.050. Intercept is 0.028 − 0.05 × 0.16 = 0.020.'),
      t('Prediction is 0.070. Observed minus predicted is +0.008.')],
      'The third point lies outside the fitted lift range. Two measurements determine two parameters exactly, so zero residuals at those points cannot test the quadratic assumption. Check whether the departure exceeds measurement uncertainty.'),
    ex('Compare two optimum speeds','A teaching model gives A = 0.10 and B = 16,000 in consistent SI units for D in N and V in m/s. Find both stationary speeds.',[
      t('Minimum drag occurs at the fourth root of 160,000, or 20 m/s. Drag there is 40 + 40 = 80 N.'),
      t('Minimum power occurs at 20 divided by the fourth root of three, about 15.20 m/s. Drag there is about 92.38 N, but power is only about 1,404 W compared with 1,600 W at minimum drag.')],
      'At minimum power the inverse-square term of drag is three times the speed-squared term.'),
    ex('Translate a polar to a glide estimate','A small unpowered model in still air has L/D = 12 and steady path speed 10 m/s. How much horizontal distance corresponds to 15 m altitude loss? What is the vertical speed magnitude?',[
      t('Horizontal distance is 12 × 15 = 180 m.'),
      t('The glide triangle has length ratio √145 for path distance to height. Vertical speed is 10/√145 ≈ 0.830 m/s.')],
      'The exact result uses the path speed. The shallow approximation 10/12 is slightly higher.')
  ],
  practice:[
    num('For CD0 = 0.020 and k = 0.050, find drag coefficient at CL = 0.80.','Drag coefficient','',.052,.00001,'Apply the slope to lift coefficient squared.',[
      t('Add 0.05 × 0.64 to 0.020 to obtain 0.052.')],
      'Both terms are positive.',[[.06,'The model uses the square of lift coefficient.']]),
    num('A level-motion model has B/A = 65,536 in (m/s)⁴. Find the positive minimum-drag speed assuming the root is feasible.','Speed','m/s',16,.001,'Use the fourth root.',[
      t('The first square root gives 256. The second gives 16 m/s.')],
      'Raising 16 to power four gives the supplied ratio.',[[256,'That is speed squared.']]),
    decide('A fitted polar gives minimum-power CL = 1.28. The data cover 0.20 to 1.00. What can the fit support?',[
      ['An established physical optimum at 1.28.','A stationary point of an extrapolated expression lacks validation here.'],['An established physical optimum at 1.00.','The endpoint is a boundary of the tested interval.'],['An extrapolated candidate at 1.28 for further tests.','The fitted trend can motivate more experiments without certifying a state outside the data.']],2,'Locate both the data and stationary point on the same axis.',[
      t('Evaluate the feasible endpoints and any interior stationary points. Additional measurements near high lift are required for a wider conclusion.')],
      'The interval of a model is part of the result.'),
    num('A small model in a straight steady glide through still air covers 96 m horizontally while losing 12 m altitude. Find L/D.','Glide ratio','',8,.001,'Use the force and glide triangles.',[
      t('The ratio equals the horizontal distance divided by height lost, 96/12 = 8.')],
      'The path length would give a different ratio.')
  ],
  assignment:assignment('Defend a design comparison at matched weight','A hypothetical model weighs 120 N, with S = 1.50 m² in air of density 1.20 kg/m³. The polar CD = 0.018 + 0.050 CL² is supported only for 0.30 ≤ CL ≤ 0.90. Use the level-motion equations. Ignore propulsion losses. A proposed report quotes an unrestricted minimum-power point.',
    ['Calculate the unconstrained lift coefficients and speeds for minimum drag and minimum power.','Find the supported minimum-power point and compare its power with that at minimum drag.','Use the best supported L/D to estimate still-air horizontal travel per 10 m of height lost under a steady glide.'],
    [t('Minimum drag uses CL = 0.60 and V = √[240/(1.20 × 1.50 × 0.60)] ≈ 14.91 m/s. Minimum power formally needs CL = √1.08 ≈ 1.0392 and V ≈ 11.33 m/s, beyond the tested lift range.'),
     t('The permitted speeds run from about 12.17 to 21.08 m/s. Every one lies above the unrestricted minimum-power speed, so dP/dV is positive throughout. The lower speed boundary therefore minimizes supported power. At CL = 0.90, V ≈ 12.17 m/s, CD = 0.0585, D = 120 × 0.0585/0.90 = 7.80 N and P ≈ 94.94 W. At CL = 0.60 drag is 7.20 N and power is about 107.33 W.'),
     t('The best supported L/D is 0.60/0.036 ≈ 16.67. The corresponding still-air distance is about 166.7 m for 10 m lost if that polar applies in glide. A claim at CL = 1.0392 needs a wider test envelope.')]),
  readings:[reading("Embry-Riddle · Steady level flight","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/steady-level-flight-performance/",'Derive required power by multiplying drag and path speed.'),reading("Virginia Tech · Aerodynamics and aircraft performance","https://vtechworks.lib.vt.edu/items/a9bd021c-4dfa-45c7-b3cd-33722b87265d",'Compare drag and power optima with glide performance.'),reading("Embry-Riddle · Aerodynamics of finite wings","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/finite-wing-characteristics/",'Check where the induced term enters a finite-wing polar.')]
} satisfies Week
