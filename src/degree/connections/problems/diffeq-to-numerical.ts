import type {Pair} from '../types'

export default {
  from:'diffeq', before:'04', to:'numerical', after:'11',
  title:'A balance pointer advances one time step',
  setup:'A mechanical balance pointer returns freely after a tap. Its nonzero displacement response satisfies x″ + 8x′ + 100x = 0, with time in seconds and primes denoting time derivatives.',
  compare:'How do the two step rules change the amplitude over one time step compared with the physical pointer?',
  reason:'Both physical mode amplitudes shrink by the factor exp(−4h) each step. Forward Euler uses 1 + hλ, whose magnitude is √1.20 here. Repeated steps amplify the oscillation. Backward Euler gives magnitude 1/√2.80 and damps it.',
  recall:{
    kind:'number',
    prompt:'How long does the exponential envelope of the oscillation take to fall to one third of its initial value?',
    label:'Envelope decay time', unit:'s', value:0.2746530721670274, abs:0.0004,
    slips:[
      {value:0.1373265360835137, feedback:'The first-derivative coefficient is twice the decay rate for this monic second-order equation.'},
      {value:0.10986122886681096, feedback:'The undamped natural rate controls the stiffness scale. Use the real part of the characteristic roots for envelope decay.'},
    ],
    hint:'Complete the square in the characteristic polynomial. Which part of either root sets the envelope?',
    solution:[
      {text:'The roots share the same negative real part.', math:'(\\lambda+4)^2+84=0,\\qquad\\lambda=-4\\pm i\\sqrt{84}'},
      {text:'Both harmonic terms carry the factor exp(−4t).', math:'e^{-4t}=1/3\\quad\\Rightarrow\\quad t=\\ln(3)/4\\simeq0.2747\\ \\mathrm s'},
    ],
    check:'An individual reading can reach one third sooner as the pointer crosses zero. The envelope follows the exponential alone.',
  },
  apply:{
    kind:'choice',
    prompt:'Write the pointer equation as a first-order system in displacement and velocity. Compare forward Euler and backward Euler to the full system at h = 0.100 s. What happens to the magnitudes of the two numerical modes under repeated steps?',
    options:[
      {text:'Both schemes give decay.', feedback:'A negative continuous real part does not ensure decay with a finite forward step. Check the imaginary part too.'},
      {text:'Forward grows. Backward decays.', feedback:'The forward multiplier lies outside the unit circle. The backward multiplier lies inside.'},
      {text:'Forward decays. Backward grows.', feedback:'The implicit scheme divides by 1 − hλ. Its magnitude test uses the reciprocal.'},
      {text:'Both schemes give growth.', feedback:'The backward denominator has real part greater than one and an additional imaginary part, so its reciprocal shrinks.'},
    ],
    correct:1,
    hint:'For each eigenvalue compare the full complex magnitudes of 1 + hλ and 1/(1 − hλ) with one.',
    solution:[
      {text:'Set v = x′. The two rates are x′ = v and v′ = −100x − 8v. The state matrix has trace −8 and determinant 100. For the conjugate roots, λ + λ̄ = −8 and λλ̄ = 100.', math:'|1+h\\lambda|^2=1-8h+100h^2=1.20'},
      {text:'The implicit multiplier has the reciprocal of a different squared magnitude.', math:'|1/(1-h\\lambda)|^2=\\frac1{1+8h+100h^2}=\\frac1{2.80}'},
    ],
    check:'The exact motion decays. The growing forward result is numerical, and decay alone cannot guarantee the phase accuracy of the backward result.',
  },
} satisfies Pair
