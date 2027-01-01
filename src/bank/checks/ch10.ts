import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '10-01-apply':({b})=>{
    const upper=b?30:18,lower=b?39.4176:22.1202,depth=b?800:400
    const specific=(lower-upper)*1e6/depth,rho=specific/9.81
    return calc(
      `Two pressure taps share a tank of stationary liquid. The upper tap reads ${upper} kPa gauge. A second tap ${depth} mm below it reads ${lower} kPa gauge. What density do these readings imply? Use g = 9.81 m/s².`,
      'kg/m³',rho,[
        [specific,'Pressure change per meter is a weight per volume. Density is mass per volume. Account for gravity.','weight'],
        [rho/1000,'A pressure in kilopascals with distance in meters will lose a factor of a thousand. Check both SI conversions.','scale']],
      'Subtract the pressure readings so the common gauge reference cancels.',
      'Use Δp = ρgΔh with the larger pressure at the deeper tap. Convert to pascals and meters.',
      `The pressure rise is ${fmt(1000*(lower-upper),7)} Pa over ${depth/1000} m, giving ${fmt(specific,7)} N/m³. Dividing by 9.81 m/s² gives ${fmt(rho)} kg/m³.`,
      {label:'Liquid density',min:0,assumptions:'Uniform liquid density over the measured depth. The taps share a gauge reference and are free of trapped gas.'})
  },
  '10-03-apply':({b})=>{
    const rho=b?870:1150,head=b?19:14.5,rate=b?155:86,eta=b?.81:.72
    const hydraulic=rho*9.81*head*rate/60000,input=hydraulic/eta
    return calc(
      `A process pump raises the total head of a liquid by ${head} m while delivering ${rate} L/min. Density is ${rho} kg/m³. The measured efficiency from electric input to liquid power is ${eta*100}%. How much electrical power does the pump draw?`,
      'W',input,[
        [hydraulic,'This is the rate of energy supplied to the liquid. Electrical input also has to cover the measured losses.','efficiency'],
        [hydraulic*eta,'Multiplying by efficiency takes an input to its useful output. Here the known head and flow describe the output.','inversion'],
        [60*input,'A volume per minute needs a time conversion before it contributes to joules per second.','time'],
        [1000*input,'A liter occupies one thousandth of a cubic meter. Convert the volume before using density in kilograms per cubic meter.','volume']],
      'Find the rate of useful work on the liquid. Compare the required input with that result.',
      'The useful power is ρgQH with Q in m³/s. Divide by the overall efficiency expressed as a fraction.',
      `The volume rate is ${rate}/60000 = ${fmt(rate/60000)} m³/s. Liquid power is ${fmt(hydraulic)} W. At ${eta*100}% efficiency the input must be ${fmt(hydraulic)}/${eta} ≈ ${fmt(input)} W.`,
      {label:'Input power',min:0,assumptions:'Steady incompressible flow. Use g = 9.81 m/s². The quoted head is the net mechanical energy rise per unit weight of the liquid.',
        source:'https://engineering.purdue.edu/~wassgren/teaching/ME30800/NotesAndReading/Pumps_OperatingPoint_Reading.pdf#page=22'})
  },
} satisfies Checks

export const followups:Checks={
  '10-04-apply':({b})=>{
    const target=b?15:12, test=b?10:8, head=b?16:13, loss=b?1.6:2.4
    const rise=loss*(target/test)**2
    return calc(
      `A wash pump delivers ${target} L/min at ${head} m head. An added screen loses ${loss} m in a separate test at ${test} L/min. The pump curve H = S − aQ² can shift vertically with a unchanged. How much must the shutoff head S rise to retain the original flow?`,
      'm',rise,[
        [head+rise,'That is the required operating head. The question asks how far to shift the entire curve.','reference'],
        [loss,'That loss was measured at the screen’s test flow. Evaluate the screen at the required wash flow instead.','constraint']],
      'First scale the screen loss to the wash flow. It is the only change to the circuit.',
      'At the same target flow, both pump curves have the same aQ² term. Relate their vertical spacing to the extra loss.',
      `At ${target} L/min the screen costs ${loss} × (${target}/${test})² = ${fmt(rise)} m. Operating head must reach ${fmt(head+rise)} m. Since a and Q are unchanged, S must increase by ${fmt(rise)} m.`,
      {label:'Increase in shutoff head',min:0,assumptions:'Steady incompressible flow. The screen loss is proportional to flow squared. The rest of the circuit is unchanged.'})
  }
}
