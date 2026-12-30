import figures from '../figures/chemistry/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Rate laws and temperature',
  question:'A coolant additive has lost a quarter of its concentration. Can you use the initial rate to predict when the next quarter will disappear?',
  goals:['Extract empirical orders and units from initial-rate data.','Integrate a first-order decay and test an alternative model.','Use temperature dependence with explicit assumptions about the mechanism.'],
  needs:['Ratios, natural logarithms and the slope of a concentration record.','Molarity and reaction coefficients.'],workshop:'02-02',
  sections:[
    s('Measure a slope with a sign and a basis',
      t('In a constant-volume experiment the disappearance rate of A is the negative concentration slope. A positive disappearance rate can coexist with a falling concentration. If two moles of A vanish per mole of reaction, the extent rate per volume is half that disappearance rate.'),
      t('For this lesson define the empirical law on disappearance itself. Compare initial data at the same temperature while changing one concentration at a time. The order is a ratio of logarithms when all other factors stay fixed.',String.raw`r_A=-\frac{dc_A}{dt}=k c_A^m c_B^n,\qquad m=\frac{\ln(r_2/r_1)}{\ln(c_{A,2}/c_{A,1})}`),
      t('With B held fixed, the coefficient observed for A is k times the concentration of B raised to n. To separate k from that factor, use another pair of measurements with A fixed and B varied. The logarithm rule requires positive rates and concentrations, and the selected concentration must actually change.'),
      t('An overall balanced equation does not generally give the empirical orders. A sequence of elementary steps can produce fractional orders or a law that changes across regimes. For concentrations in mol/L and time in seconds, divide mol/(L·s) by (mol/L) raised to the combined order m + n. A first-order law gives k in s⁻¹. A second-order law gives L/(mol·s).')),
    s('Integrate the law you measured',
      t('For first-order loss at constant k, divide by concentration and integrate between the initial state and the state at time t. A log ratio keeps the logarithm dimensionless. The fractional loss per equal time interval stays constant.',String.raw`\ln\frac{c_A}{c_{A,0}}=-kt,\qquad t_{1/2}=\frac{\ln 2}{k}`),
      t('The clock can start at any reading. Over a span h > 0, suppose a positive concentration falls by a constant first-order law to a fraction f of its value at the start. For positive k that stays constant across intervals, divide their log equations to predict a different span s.',String.raw`\ln f=-kh,\qquad\frac{c(t+s)}{c(t)}=e^{-ks}=f^{s/h}`),
      t('If 0.64 remains after eight minutes, the fraction retained in four minutes is 0.80. Two successive four-minute factors must multiply to 0.64. This comparison needs neither the original concentration nor the age of the sample.'),
      t('For second-order loss with rate kc², the derivative of 1/c is −(dc/dt)/c² = k. Hence reciprocal concentration grows linearly. At c = c₀/2 the change in 1/c is 1/c₀, giving a half-life 1/(kc₀). Equal absolute changes per interval would instead suggest zero order over that range.',String.raw`\frac{1}{c_A}-\frac{1}{c_{A,0}}=kt\quad (r_A=kc_A^2)`),
      t('Use several times and compare predicted concentrations to the original data. Two endpoints determine a line on almost any transformed plot. Residuals and repeat runs are stronger tests than a line through two points.')),
    s('Ask what stayed fixed as temperature changed',
      t('In a temperature interval with a common mechanism and approximately constant prefactor and activation energy, the Arrhenius model gives a convenient rate-constant ratio.',String.raw`\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)`),
      t('Use kelvin and match the energy units of Ea and R. For positive activation energy a warmer second condition increases k. A temperature difference in degrees cannot substitute for the difference of reciprocals.'),
      t('An accelerated aging prediction assumes the same controlling process. A phase transition, a supply limit or another pathway can change the slope. Use intermediate temperatures and an independent holdout record before extrapolating service life.'))
  ],
  worked:[
    ex('Extract an order','At fixed other conditions, A concentrations of 0.10 and 0.20 mol/L give disappearance rates 0.003 and 0.012 mol/(L·s). Assume a power law with only A varying. Find its order and rate coefficient, including units.',[
      t('Doubling concentration multiplies the rate by four. The order is ln 4/ln 2 = 2.'),
      t('The coefficient is 0.003/(0.10)² = 0.300 L/(mol·s).')],'The second experiment gives the same coefficient.'),
    ex('How much is left?','A first-order tracer falls to 75% of its original concentration in 10 min. Find the fraction after 20 min and the time to half.',[
      t('The second interval retains 75% of what was left. The remaining fraction is 0.75² = 0.5625.'),
      t('Use k = −ln(0.75)/10 = 0.02877 per minute. The half-life is ln 2/k = 24.1 min.')],
      'A linear extrapolation would predict only 50% remaining at 20 min.'),
    ex('Estimate temperature sensitivity','Take Ea/R = 6000 K. Estimate k at 320 K relative to its value at 300 K.',[
      t('For the same Arrhenius prefactor and activation energy, division cancels the prefactor. The natural log of k(320 K)/k(300 K) is 6000(1/300 − 1/320) = 1.25.'),
      t('Exponentiate to obtain 3.49. The first-order half-life would fall to 0.287 of its previous value.')],
      'A positive barrier and a higher temperature give a ratio above one.')
  ],
  practice:[
    num('For first-order loss with k = 0.0200 s⁻¹, find the half-life.','Half-life','s',Math.log(2)/.02,.05,'Set the remaining fraction to 0.5.',[
      t('First-order loss multiplies the starting concentration by exp(−kt). For one half remaining, −kt = ln(1/2). Thus t = ln 2/(0.0200 s⁻¹) ≈ 34.66 s.')],
      'The time constant 1/k is longer.',[[50,'One time constant leaves about 36.8%.']]),
    num('Second-order disappearance at 0.250 mol/L proceeds at 0.0250 mol/(L·s). Find k for r = kc².','Rate coefficient','L/(mol·s)',.4,.001,'Square concentration before dividing.',[
      t('Divide 0.0250 by 0.250² to get 0.400 L/(mol·s).')],
      'The coefficient needs one inverse concentration as well as inverse time.'),
    decide('A concentration goes 80, 40, 20 and 10 mmol/L at equal intervals under otherwise constant conditions. Which simple loss model fits?',[
      ['Zero order','Equal absolute losses would be required.'],['First order','Successive ratios are all one half.'],['Second order in that species','The reciprocal increments would have to be constant.']],1,'Compare differences, ratios and reciprocal differences.',[
      t('Each new concentration is half the preceding one, so the log of their ratio stays constant. Absolute losses of 40, 20 and 10 mmol/L rule out constant zero-order loss. The reciprocals double, so their successive differences also change. This rules out the simple second-order law.')],
      'The pattern supports a model in the observed range.'),
    num('Use Ea/R = 4800 K with fixed prefactor. Find the ratio k(320 K)/k(300 K).','Rate ratio','',Math.E,.004,'Evaluate the log ratio, then undo the log.',[
      t('4800(1/300 − 1/320) = 1. The ratio is exp(1) = 2.718.')],
      'A value of one would imply no temperature effect.',[[1,'You found the logarithm of the ratio.']])
  ],
  assignment:assignment('Challenge an accelerated-life model','A tracer record at 300 K reads 100, 80, 64 and 51.2 mmol/L at 0, 10, 20 and 30 minutes. At 320 K its fitted first-order coefficient is 0.0600 per minute. Assume constant volume. Fit a common Arrhenius model to the two stated coefficients, then identify what independent evidence would test it.',
    ['Estimate k at 300 K from the first interval and predict the next two readings.','Infer Ea/R from the two temperatures and predict the coefficient at 310 K.','Estimate the time to 25% remaining at 320 K and propose one test of the extrapolation.'],
    [t('The first coefficient is −ln(0.8)/10 = 0.022314 per minute. Multiplying by 0.8 again and again predicts 64 and 51.2 mmol/L. Constant absolute losses of 20 would predict 60 and 40.'),
     t('The reciprocal-temperature difference is 1/4800 per kelvin. Multiply ln(0.0600/0.022314) by 4800 to get about 4750 K.'),
     t('At 320 K, ln 4/0.0600 gives 23.1 min. At 310 K use k₃₀₀ exp[(Eₐ/R)(1/300 − 1/310)] ≈ 0.0372 per minute. This is interpolation. To check extrapolation, compare an independent 330 K record with the predicted 0.0941 per minute. The slope of ln(c/c₀) against time should be −k. A systematic discrepancy would challenge the common model.')]),
  readings:[reading('OpenStax Chemistry 2e · Rate laws','https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws','Compare rate orders and the corresponding dimensions of the coefficient.'),reading('OpenStax Chemistry 2e · Integrated rate laws','https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws','Derive the reciprocal concentration relation.'),reading('OpenStax Chemistry 2e · Collision theory','https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory','Find the assumptions behind an Arrhenius plot.')]
} satisfies Week
