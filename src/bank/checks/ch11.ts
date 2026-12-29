import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '11-04-exit':({b})=>{
    const start=b?50:20,bath=b?8:76,capacity=b?95:125,g=b?2.2:1.75
    const rate=g*(bath-start)/capacity
    return calc(
      `A bead at ${start} °C enters a well-stirred bath at ${bath} °C. The bead has heat capacity ${capacity} J/K and conductance ${g} W/K to the bath. Find the signed slope of its temperature immediately after immersion.`,
      'K/s',rate,[
        [-rate,'The sign of the slope must move the bead toward the bath temperature. Check which side supplies heat.','sign'],
        [Math.sign(rate)*g/capacity,'Conductance divided by heat capacity gives a rate constant. Include the actual temperature difference for a temperature slope.','reference']],
      'Determine the direction of heat transfer before writing a signed rate.',
      'Subtract the bead temperature from the bath temperature. Multiply by conductance to get the heat rate into the bead, then divide by heat capacity.',
      `The initial heat rate into the bead is ${g}(${bath} − ${start}) = ${fmt(g*(bath-start))} W. Dividing by ${capacity} J/K gives ${fmt(rate)} K/s. The bead initially ${rate>0?'warms':'cools'}.`,
      {label:'Temperature slope',assumptions:'One uniform bead temperature, no internal heating, constant bath temperature and conductance. Ignore other thermal paths.'})
  },
} satisfies Checks
