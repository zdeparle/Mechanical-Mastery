import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '01-02-exit':({b})=>{
    const vertical=b?156:128,angle=b?28:32
    const reference=b?'vertical':'horizontal'
    const rad=angle*Math.PI/180,ratio=b?Math.cos(rad):Math.sin(rad)
    const tension=vertical/ratio
    return calc(
      `One leg of a lifting sling pulls up and to the right. Its vertical component must be ${vertical} N. The leg makes an angle of ${angle}° with the ${reference}. What reading should an inline tension gauge show?`,
      'N',tension,[
        [vertical*ratio,'The reading along the sling must be larger than its vertical component. Start from the component equation and solve for the gauge reading.','inversion'],
        [vertical/(b?Math.sin(rad):Math.cos(rad)),`The angle is measured from the ${reference}. The vertical leg of the force triangle is ${b?'adjacent to':'opposite'} this angle.`,'angle']],
      'Locate the gauge on the inclined side of the force triangle.',
      `The upward component is the tension multiplied by ${b?'cos':'sin'}(${angle}°).`,
      `With tension T, the vertical component is T ${b?'cos':'sin'}(${angle}°). Dividing ${vertical} N by ${fmt(ratio)} gives ${fmt(tension)} N along the sling. The vertical reading is smaller, as expected.`,
      {label:'Sling tension',min:0})
  },
  '01-03-apply':({b})=>{
    const start=b?-6.5:-4.2,end=b?12.1:9.3,right=b?2.4:1.2,left=b?-.5:-.6
    const distance=end-start,time=distance/(right-left)
    return calc(
      `Two scan heads run on parallel tracks with a common position scale. At the trigger the first is at ${start} m and moves at +${right} m/s. The second is at ${end} m and moves at ${left} m/s. How long after the trigger will they be side by side?`,
      's',time,[
        [distance/right,'That time holds the second scan head at its trigger position. It continues to move while the first approaches.','reference'],
        [distance/(right+left),'Both heads approach the crossing. A negative velocity on the right means that the gap closes faster.','sign']],
      'Write the position of each head using the same clock and origin.',
      'Set the two positions equal, or find the rate at which their separation decreases.',
      `The initial gap is ${fmt(distance)} m. It shrinks by ${right} − (${left}) = ${fmt(right-left)} m each second, so the heads align after ${fmt(time)} s. Both position equations then give x = ${fmt(start+right*time)} m.`,
      {label:'Elapsed time',min:0})
  },
} satisfies Checks
