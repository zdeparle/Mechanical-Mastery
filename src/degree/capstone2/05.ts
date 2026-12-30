import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case19'

export default withDrive({
  id:'05', title:'Identify the assembled system',
  question:'A position trace looks steady at the start and end of a move. How would you detect a bridge that rings between those observations?',
  goals:['Estimate damped frequency and decay rate from comparable peaks.','Translate a fitted envelope into a settling delay.','Challenge a one-mode description with independent observations.'],
  needs:['Underdamped free vibration.','Natural logarithms and sampling frequency.'],workshop:'07-04',
  sections:[
    s('Use the coordinate that affects the image',
      t('The B2 drive reports carriage position near the guide. The lens sits on a flexible bracket. Compare a simulated optical reference trace with the rigid trajectory to obtain a residual at the point of use. Subtract the equilibrium offset before evaluating oscillatory amplitudes.'),
      t('For a first model represent the residual after a disturbance by one damped mode with an envelope amplitude A, decay rate σ, damped angular frequency ωd and phase φ.',String.raw`e(t)=A e^{-\sigma t}\cos(\omega_d t+\phi),\qquad \omega_n^2=\omega_d^2+\sigma^2`),
      t('A free response needs an interval with no appreciable continuing drive excitation. A repeating belt force can sustain motion. In that case a ratio of two peaks can reflect forcing as well as damping.')),
    s('Choose peaks at the same phase',
      t('Take two positive maxima n full cycles apart at times ti and tj. A maximum of the damped trace satisfies tan(ωd t + φ) = −σ/ωd, obtained by setting its derivative to zero. Positive maxima repeat one full period apart. Their cosine factors agree even though each is slightly below one. Dividing cancels the unknown phase factor and taking a logarithm isolates the decay.',String.raw`f_d=\frac{n}{t_j-t_i},\qquad \sigma=\frac{\ln(e_i/e_j)}{t_j-t_i},\qquad \zeta=\frac{\sigma}{\sqrt{(2\pi f_d)^2+\sigma^2}}`),
      t('Two adjacent extrema of opposite sign are a half-cycle apart. If using magnitudes, account for that interval explicitly. A baseline error matters increasingly as amplitude approaches the noise floor.'),
      t('Compare estimates from several windows. Alternating peak ratios or a late revival may indicate multiple modes, excitation or a changing sensor reference. Save a later window to challenge the identified model.')),
    s('Use an envelope to bound the wait',
      t('For a confirmed upper envelope A exp(−σt), find a time after which the magnitude stays under a positive limit b. A single zero crossing gives no such guarantee.',String.raw`t_s=\max\left(0,\frac{\ln(A/b)}{\sigma}\right),\quad A>0,\quad \sigma>0`),
      t('For a decay bound maintained over the whole interval, require A exp(−σt) ≤ b. Taking logs gives σt ≥ ln(A/b). If the initial amplitude is uncertain, use the largest supported amplitude and smallest supported decay rate. A sampled maximum may underestimate the continuous envelope. Include phase and measurement bandwidth in the argument.'),
      t('Insert any settling delay into the actual motion timeline. A longer wait can reduce ringdown yet leave insufficient time for file completion. Confirm whether the disturbance occurs before or after the part of the image that matters.')),
    {title:'Find the equilibrium that the peak ratios require',steps:[
      {text:'Three equally spaced, successive positive peaks read 90, 62 and 48 µm on a probe whose zero is unknown. Suppose the signal is a single decaying mode plus a fixed equilibrium c. Each successive excursion above c keeps the same fraction r.'},
      {text:'Subtract neighbors so the equilibrium drops out. The second drop is half the first. Use that ratio to recover the equilibrium from the first two readings.',
        math:'r=\\frac{62-48}{90-62}=0.5,\\qquad c=\\frac{62-90r}{1-r}=34\\ \\mathrm{\\mu m}'},
      {text:'The excursions are 56, 28 and 14 µm. Predict a fourth reading of 41 µm before viewing it. If the two drops were both close to the probe resolution, their ratio would be unreliable. Request a longer trace or a separate equilibrium reading.'}
    ]}
  ],
  worked:[
    ex('Identify one mode','Two positive peaks two cycles apart are 100 and 50 µm separated by 0.100 s. Estimate damped frequency and decay rate.',[
      t('Two cycles in 0.100 s gives 20 Hz. The logarithmic amplitude ratio is ln 2.'),
      t('The decay rate is 6.931 s⁻¹. With ωd = 125.66 rad/s, damping ratio is about 0.0551.')],
      'The ratio is dimensionless. The decay rate carries inverse seconds.'),
    ex('Budget a delay','A validated model envelope begins at 60 µm and decays at 8 s⁻¹. The residual allowance is 10 µm. How long must elapse?',[
      t('Solve 60 exp(−8t) ≤ 10. The minimum is ln(6)/8 = 0.2240 s approximately.'),
      t('A 0.20 s wait leaves an envelope near 12.11 µm, still above the allowance.')],
      'With 10 ms ticks, 0.22 s leaves about 10.32 µm. The first qualifying delay is 0.23 s, giving about 9.53 µm.'),
    ex('Expose aliasing','A 25 Hz oscillation is read at 25 evenly spaced samples per second, beginning at a zero crossing. Assume exact timing.',[
      t('Successive samples are separated by one full period, so every sample occurs at the same phase.'),
      t('All samples can be zero while the continuous oscillation reaches large values between them.')],
      'A changed sampling schedule or independent higher-bandwidth reference can expose the missing motion.')
  ],
  practice:[
    num('Three complete cycles of the residual take 0.150 s. What is the damped cyclic frequency?','Damped frequency','Hz',20,.001,'Divide cycles by elapsed time.',[
      t('Each cycle lasts 0.150/3 = 0.050 s. The damped cyclic frequency is 1/0.050 = 20 Hz.')],'Multiplying by 2π would give angular frequency.'),
    num('Positive maxima two complete cycles apart fall from 80 to 20 µm. Find the natural logarithm of the amplitude ratio per complete cycle.','Logarithmic decrement','',.69314718056,.0001,'Divide the total log ratio by two.',[
      t('ln(80/20)/2 = ln 2 ≈ 0.69315.')],'The peak amplitude halves each cycle under this model.'),
    decide('A fitted single-mode decay predicts three successively smaller peak magnitudes. An independent trace falls, rises, then falls by amounts well above the noise. What follows?',[
      ['The mounting has permanently lost damping.','Beating and continuing excitation could also produce this pattern.'],['Question the single-mode interpretation.','The reserved observation challenges the assumed envelope interpretation.'],['Exclude the rising peak from the record.','No instrument evidence supports deleting it.']],1,'Name mechanisms that can produce a local revival.',[
      t('Inspect a spectrum or independent trace and compare estimates across windows before relying on a settling guarantee.')],'Keep the discrepant window in the evidence record.'),
    num('A confirmed 100 µm initial envelope decays with σ = 5 s⁻¹. Find the time when the envelope first reaches 10 µm.','Settling delay','s',.4605170186,.0001,'Take the logarithm of the ratio before dividing by the decay rate.',[
      t('ln(100/10)/5 = 0.46052 s approximately.')],'Substitute to recover one tenth of the initial envelope.')
  ],
  assignment:assignment('Challenge the ringdown fit','Positive peaks at 0.00, 0.05 and 0.10 s are 96, 72 and 54 µm above equilibrium. They are successive positive maxima. A reserved peak at 0.20 s is 43 µm with ±2 µm measurement error. Treat the fitting readings as exact for this exercise.',
    ['Estimate damped frequency, decay and damping ratio.','Predict the reserved peak, then compare with its interval.','Assess a claim of staying within 12 µm from 0.40 s onward. Specify a discriminating follow-up.'],[
      t('Frequency is 20 Hz. Decay is ln(96/54)/0.10 = 5.754 s⁻¹ and damping ratio about 0.0457.'),
      t('The peak ratio per period is 0.75, predicting 96 × 0.75⁴ = 30.375 µm at 0.20 s. The observed interval 41–45 µm excludes that prediction.'),
      t('A positive peak at zero sets tan φ = −σ/ωd by the zero slope condition. The fitted envelope starts at A = 96√(1 + (σ/ωd)²) ≈ 96.10 µm and reaches 12 µm near 0.362 s. The fitted envelope would be about 9.62 µm at 0.40 s. The reserved peak is at least 10.625 µm above its prediction at 0.20 s, so that extrapolation cannot certify the later interval. The discrepancy alone does not prove that the 0.40 s requirement fails. Compare the optical trace with the drive command, vary excitation in the replay and check for a second mode or shifting reference.')]),
  readings:[reading("MIT · Precision machine design","https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/",'Connect structural dynamics to performance at the working point.'),reading("NIST · Controlling measurement processes","https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc21.htm",'Consider how to tell a changing measurement process from changing hardware.')]
} satisfies Week,study)
