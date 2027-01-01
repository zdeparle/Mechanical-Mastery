import {numerical as ask,text} from '../../instruction'
import type {Application} from './types'

export default [
  {task:ask(
    'A transducer has the dimensionless response shown below. Estimate the signed slope at u = 1 from the model itself.',
    'Slope','',-1/16,.0001,
    'Write the denominator as a negative power. Which two factors have nonzero derivatives?',
    [
      text('At u = 1 the numerator has value 2 and slope 2. The reciprocal factor has value 1/16. Its slope includes the factor 3 from the inner function.',
        String.raw`\frac{d}{du}(1+3u)^{-2}=-6(1+3u)^{-3}`),
      text('Each factor contributes to the slope.',
        String.raw`p'(1)=2\cdot\frac{1}{16}+2\cdot\frac{-6}{64}=-\frac1{16}`)
    ],
    'The denominator grows faster in fractional terms at this point. The negative sign agrees with that comparison.',
    [[.125,'The reciprocal factor decreases with u. Include the effect of its slope.'],
     [-.1875,'The numerator also changes. Its slope is positive at u = 1.'],
     [.0625,'Check the factor of three from differentiating the inner function.']],
    String.raw`p(u)=\frac{1+u^2}{(1+3u)^2}`
  )},
  {task:ask(
    'A spring softens while it is being compressed. At one instant the stiffness is 720 N/m and falling at 40 N/m each second. The compression is 40 mm and growing at 5 mm/s. With stored energy U = kx²/2, at what signed rate is that energy changing?',
    'Rate of energy storage','W',.112,.0005,
    'Make a list of k, x and their time derivatives in SI units. Ask what the energy would do if you held each variable fixed in turn.',
    [
      text('Compression adds stored energy. Softening removes some even at fixed compression.',
        String.raw`\dot U=kx\dot x+\tfrac12\dot k x^2`),
      text('Use metres throughout and give the stiffness rate its negative sign.',
        String.raw`\dot U=720(0.040)(0.005)-20(0.040)^2=0.112\ \mathrm W`)
    ],
    'The loading term supplies 0.144 W. Of that, 0.032 W offsets the effect of the changing stiffness in this model.',
    [[.144,'The loading term alone would be enough if k were constant. The spring is softening.'],
     [.176,'A decrease in k reduces the stored energy at a fixed compression.'],
     [.04,'Differentiating x² produces a factor of two as well as the compression rate.']]
  )},
  {task:ask(
    'A vibration sensor reports s(t) in mm with t in seconds and phase in radians. At t = 0 the envelope A is 2 mm and the measured velocity is +5√3 mm/s. What is the signed rate of change of the envelope then?',
    'Envelope rate','mm/s',-2*Math.sqrt(3),.005,
    'Differentiate before substituting t = 0. The measured velocity includes both a changing amplitude and a rotating phase.',
    [
      text('The phase rate multiplies the cosine. The envelope rate multiplies the sine.',
        String.raw`\dot s=\dot A\sin(6t+\pi/6)+6A\cos(6t+\pi/6)`),
      text('At startup the phase contribution alone is larger than the measured velocity.',
        String.raw`5\sqrt3=\dot A(0)/2+6\sqrt3\quad\Rightarrow\quad \dot A(0)=-2\sqrt3\ \mathrm{mm/s}`)
    ],
    'A shrinking envelope can accompany a rising displacement. Here the phase is still rotating toward the peak.',
    [[-Math.sqrt(3),'The difference between the velocities is only the projected envelope rate. Divide by the sine of the phase.'],
     [8*Math.sqrt(3),'Include the phase rate when differentiating the sine.']],
    String.raw`s(t)=A(t)\,\sin(6t+\pi/6)`
  )},
  {task:ask(
    'A valve test covers the full travel 0 ≤ u ≤ 1. The lab fits a flow curve with a constant positive scale C. At what fraction of the travel does this model predict the greatest flow?',
    'Travel fraction','',.5,.001,
    'One factor rises while the other falls. Find the stationary point and check whether the flow increases or decreases on either side.',
    [
      text('Keep the common square when taking the derivative.',
        String.raw`Q'=C(1-u/2)^2\big[(1-u/2)-3u/2\big]`),
      text('The square stays positive on this interval. The remaining factor 1 − 2u changes from positive to negative at u = 1/2.')
    ],
    'At half travel the flow is 27C/128. At full travel it has fallen to C/8, and at zero travel the flow vanishes.',
    [[1,'Check the sign of the derivative near full travel. The shrinking factor may dominate.'],
     [2,'This zero lies outside the tested interval. Inspect the other factor of the derivative.']],
    String.raw`Q(u)=C\,u(1-u/2)^3`
  )}
] satisfies Application[]
