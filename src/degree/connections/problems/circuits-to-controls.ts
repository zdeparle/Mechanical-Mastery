import drawings from '../../figures/connections/circuits-to-controls'
import type {Pair} from '../types'

export default {
  drawings,
  from:'circuits', before:'09', to:'controls', after:'07',
  title:'A pottery wheel filters its speed signal',
  setup:'The speed sensor drives a series resistor and a grounded 8.0 μF capacitor through an ideal voltage source. An ideal buffer reads the capacitor voltage. Use sinusoidal steady state and phases measured relative to the input.',
  compare:'How is the phase of the sensor voltage related to the loop’s phase margin?',
  reason:'The filter adds phase lag at crossover. That leaves less phase margin for the rest of the loop.',
  recall:{
    kind:'number',
    prompt:'With a 2.50 kΩ resistor, what is the signed output phase in degrees at an input angular frequency of 30 rad/s? Give the principal value between −180° and +180°.',
    label:'Output phase', unit:'°', value:-30.96375653207352, abs:0.05,
    slips:[
      {value:30.96375653207352, feedback:'The angle of the denominator is positive. Taking its reciprocal reverses that angle.'},
      {value:59.03624346792648, feedback:'This is the phase of the voltage across the resistor. The buffer measures the capacitor voltage, which lags the input.'},
    ],
    hint:'Use the capacitor impedance as the numerator in the complex voltage divider.',
    solution:[
      {text:'Divide the capacitor impedance by the total series impedance. The RC time is 0.0200 s.', math:'H(j\\omega)=\\frac{1}{1+j\\omega RC}=\\frac1{1+j0.600}'},
      {text:'The denominator puts the output behind the input.', math:'\\arg H=-\\tan^{-1}(0.600)\\simeq-30.96^\\circ'},
    ],
    check:'The operating frequency is below the 50 rad/s corner, so the lag should be less than 45°.',
  },
  apply:{
    kind:'choice',
    prompt:'A negative-feedback design has the loop transfer function below. For each available resistor R, the positive gain K is retuned to give unity loop magnitude at 75 rad/s. Choose the largest listed R that keeps at least 45° phase margin. Assume no further dynamics or delay.',
    math:'L(s)=\\frac{K}{s(1+sRC)}',
    options:[
      {text:'1.40 kΩ', feedback:'The margin exceeds 45°, but a larger listed resistance also meets it.'},
      {text:'1.60 kΩ', feedback:'The filter lag at crossover stays just under 45°. The next larger resistor would exceed that allowance.'},
      {text:'1.80 kΩ', feedback:'The filter argument 75RC reaches 1.08. Its lag exceeds the 45° left after the integrator.'},
      {text:'2.50 kΩ', feedback:'Retuning gain restores the crossover frequency. It leaves the phase contribution of the filter in place.'},
    ],
    correct:1,
    hint:'Allow for the integrator’s phase before allocating the rest of the lag to the sensor.',
    solution:[
      {text:'At the specified crossover the integrator contributes −90°. The allowable filter lag follows from the phase margin.', math:'180^\\circ-90^\\circ-\\tan^{-1}(75RC)\\ge45^\\circ'},
      {text:'The tangent increases on this range. Use the fixed capacitance to convert the phase bound to resistance.', math:'75RC\\le1,\\quad R\\le\\frac1{75(8.0\\times10^{-6})}\\simeq1.667\\ \\mathrm{k\\Omega}'},
    ],
    check:'The 1.60 and 1.80 kΩ choices put 75RC on opposite sides of one.',
  },
} satisfies Pair
