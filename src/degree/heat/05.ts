import figures from '../figures/heat/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Lumped capacitance and transient response',
  question:'A temperature probe reaches the new reading slowly. Is it following a gradual change in the fluid or measuring its own warmup?',
  goals:['Compare internal conduction and external convection with the Biot number.','Derive an exponential response from a stored-energy balance.','Include a constant heat source and solve for a time limit.'],
  needs:['Thermal resistance and the heat capacity of a body.','A first-order ordinary differential equation with constant input.'],workshop:'11-04',
  sections:[
    s('Decide whether one temperature can describe the body',
      t('A lumped model uses one temperature for a body that can exchange energy with its environment. It works best when heat spreads through the body much more readily than it crosses the surface.'),
      t('For an initial screening calculation choose Lc = V/As, the material volume divided by the area through which convection occurs. Estimate the conduction resistance by Lc/(ks As) and the convection resistance by 1/(hAs). Their ratio is the Biot number below. This choice of Lc is one third of the radius for a fully exposed sphere and half the thickness for a plate cooled only on its two broad faces.',String.raw`Bi=\frac{h L_c}{k_s},\qquad L_c=\frac{V}{A_s}`),
      t('A value below about 0.1 often supports a lumped approximation for simple shapes and moderate accuracy. Use the solid conductivity ks. This guideline is a first check. Localized heating, poor contacts, abrupt boundary changes and a stringent peak-temperature limit can still demand a spatial model.')),
    s('Balance a change in stored energy',
      t('A uniform-temperature solid with heat capacity C = ρVc exchanges heat with a fixed ambient T∞ through a constant conductance H = hAs. Only convection acts. The rate of change is proportional to the remaining temperature difference.',String.raw`C\frac{dT}{dt}=-H(T-T_\infty),\qquad \tau=\frac{C}{H}`),
      t('For a nonzero initial gap, divide by T − T∞ and integrate from Ti. The logarithm of the remaining gap divided by the initial gap equals −t/τ, with a positive gap ratio for both heating and cooling. After each time constant, the remaining gap is multiplied by 1/e. The same equation describes heating or cooling.',String.raw`T(t)=T_\infty+(T_i-T_\infty)e^{-t/\tau}`),
      t('For a step response, solve for the fraction of the original gap that remains. Reaching 90% of the total change means 10% remains, so t = τ ln 10. The ideal model approaches its final temperature asymptotically.')),
    s('Add internal power and a trip temperature',
      t('With constant input power P and the same linear losses, use C dT/dt = P − H(T − T∞). The equilibrium shifts to Teq = T∞ + P/H. Subtract that equilibrium to recover the same homogeneous equation.'),
      t('Before solving for a threshold, check that it lies strictly between the initial and equilibrium values. Otherwise a finite positive crossing may not exist.',String.raw`t_{\rm limit}=-\tau\ln\left(\frac{T_{\rm limit}-T_{\rm eq}}{T_i-T_{\rm eq}}\right)`),
      t('Two different time constants inferred from early and late data can signal changing convection, radiation, internal gradients or extra thermal masses. A good fit to the first second alone does not validate a long-duration trip estimate.')),
    {title:'How can one switch event identify two thermal properties?',steps:[
      {text:'A lumped test block cools in 25 °C air. At 45 °C its slope is −0.20 K/s. Switching on a 60 W heater changes the slope immediately to +0.10 K/s. Assume negligible sensor lag, a well-mixed block and the same linear loss coefficient G on both sides of the switch.'},
      {text:'The block temperature is continuous. Subtract the two instantaneous balances. The unknown heat loss cancels because it depends only on the unchanged temperature gap.',
        math:'C[0.10-(-0.20)]=60,\\qquad C=200\\ \\mathrm{J/K}'},
      {text:'Before switching, the block loses 40 W across a 20 K gap. Thus G = 2 W/K, giving a 100 s time constant. The powered equilibrium is 55 °C.',
        math:'T(t)=55-10e^{-t/100}\\quad (^\\circ\\mathrm C,\\ t\\ \\mathrm{in\\ s})'},
      {text:'Reserve a later reading for validation. The predicted crossing of 50 °C is at 100 ln 2 ≈ 69.3 s. A steady mismatch would challenge the assumed heater power or loss model.'}
    ]}
  ],
  worked:[
    ex('Screen a probe bead','A spherical sensor bead has radius 1.5 mm, conductivity 10 W/(m·K) and h = 500 W/(m²·K). Its whole surface is exposed. Estimate Bi.',[
      t('For a sphere V/As = R/3 = 0.00050 m.'),
      t('The ratio hLc/ks is 500 × 0.00050/10 = 0.025. This is small enough to consider a single temperature.')],
      'Support wires or internal layers might add a path omitted by the sphere model.'),
    ex('Read the thermometer clock','An initially uniform probe at 20 °C enters a stream at 80 °C. It reads 65 °C after 4 s. Assume an ideal first-order response. Infer τ.',[
      t('The gap to the final value has fallen from 60 K to 15 K, a factor of four.'),
      t('Thus exp(−4/τ) = 1/4 and τ = 4/ln 4 ≈ 2.885 s.')],
      'After another four seconds the model predicts a remaining gap of 3.75 K.'),
    ex('Check whether an alarm can trip','A uniform package has C = 240 J/K and H = 4 W/K in air at 25 °C. It starts at 25 °C and generates 80 W. Find the time to 40 °C.',[
      t('Equilibrium is 25 + 80/4 = 45 °C and τ = 60 s. The target lies between start and equilibrium.'),
      t('The remaining gap at the target is 5/20 of the starting gap. Time is 60 ln 4 ≈ 83.18 s.')],
      'A 50 °C threshold would never be reached under these constant conditions.')
  ],
  practice:[
    num('A body has V/As = 4 mm, solid conductivity 20 W/(m·K) and h = 100 W/(m²·K). Find the Biot number.','Biot number','',.02,.0001,'Use the solid conductivity and convert millimetres to metres.',[
      t('The ratio is 100 × 0.004/20 = 0.020.')],
      'Small Bi indicates relatively easy internal heat spreading.',[[20,'The specified characteristic length is in millimetres.']]),
    num('A lumped body has mass 0.50 kg, specific heat 800 J/(kg·K) and total surface conductance 8 W/K. Find the thermal time constant.','Time constant','s',50,.01,'Divide the heat capacity by the conductance.',[
      t('Heat capacity is 400 J/K. Dividing by 8 W/K gives 50 s.')],
      'Joules divided by watts gives seconds.'),
    num('A first-order sensor has a 20 s time constant. How much time is required to record 75% of a temperature step?','Time','s',20*Math.log(4),.01,'Identify the fraction of the gap that remains.',[
      t('The remaining fraction is 0.25. The time is −20 ln(0.25) = 27.73 s.')],
      'Reaching 75% takes longer than one time constant.',[[-20*Math.log(.75),'That time leaves 75% of the original gap.']]),
    decide('A single-temperature body initially at 25 °C generates 30 W in 25 °C air. Its constant loss conductance is 3 W/K. When will it reach 40 °C?',[
      ['At one time constant.','That is only about 63% of the rise to equilibrium.'],['At no time in this model.','Its equilibrium is 35 °C and the solution approaches it from below.'],['After many time constants.','At 40 °C the modeled loss would exceed the supplied power.']],1,'Check equilibrium first.',[
      t('At steady state P = H(Teq − T∞). The maximum limiting temperature is 25 + 30/3 = 35 °C.')],
      'A higher measured temperature would challenge at least one assumption.')
  ],
  assignment:assignment('Test a single-temperature fit','A small sensor cools in a constant 20 °C bath from 100 °C. At 10, 20 and 30 s the recorded temperatures are 60, 40 and 34 °C. Treat these as supplied teaching records. Reading tolerance is ±0.5 K. Fit only the 0 and 10 s points and reserve both later points for validation.',
    ['Determine the time constant. Predict both reserved temperatures and report observed-minus-predicted residuals.','Estimate a second time constant using the last two observations.','Suggest an additional observation that would distinguish internal lag from a bath disturbance.'],
    [t('The initial 80 K gap halves in 10 s, so τ = 10/ln 2 ≈ 14.43 s. Expected temperatures at 20 and 30 s are 40 and 30 °C. Residuals are 0 and +4 K. The last residual exceeds the reading tolerance. As a sensitivity check with the bath held exactly at 20 °C, the largest 30 s forecast allowed by ±0.5 K at the first two readings is 20 + 40.5³/79.5² ≈ 30.51 °C. Even the lowest compatible final reading is 33.5 °C.'),
     t('The final gap ratio is 14/20, giving τ = −10/ln(0.70) ≈ 28.04 s. The late response is slower than the early fit.'),
     t('Measure bath temperature independently next to the sensor and compare the surface and internal temperatures on another run. A local bath change and a sustained internal gradient imply different model revisions. Include uncertainty in the fit if making a formal acceptance decision.')]),
  readings:[reading("MIT Unified Engineering · 18.3 Transient Heat Transfer (Convective Cooling or Heating)","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node129.html",'Connect the transient energy balance to an exponential response.'),reading("CU Boulder LearnChemE · Lumped capacitance","https://learncheme.com/quiz-yourself/interactive-self-study-modules/lumped-capacitance-method-for-analyzing-transient-conduction-problems/lumped-capacitance-method-for-analyzing-transient-conduction-problems-intro/",'Decide when a lumped model represents an entire solid.'),reading("MIT Unified Engineering · 18.4 Modeling Complex Physical Processes","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node130.html",'Check which parameters can be treated as constant over a transient.')]
} satisfies Week
