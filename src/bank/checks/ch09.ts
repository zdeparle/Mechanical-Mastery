import {apparatus,calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '09-03-apply':({b})=>{
    const rise=b?1.14:.72,plate=b?.04:.025,stroke=b?125:160,ambient=b?98:100,peak=b?2:3
    const air=ambient*plate*stroke/1000,spring=peak*.5*stroke/1000,work=air+spring,heat=rise+work
    return calc(
      `A sealed bellows gains ${rise} kJ of internal energy. Its ${plate} m² plate moves out ${stroke} mm against a ${ambient} kPa atmosphere and a spring whose opposing force rises linearly from zero to ${peak} kN. How much heat enters the gas?`,
      'kJ',heat,[
        [rise,'The gas expands against two loads. The heat supply also pays for the work delivered to them.','balance'],
        [rise+work*1000,'Pair kilonewtons with meters to get kilojoules. Check the unit on the plate travel.','prefix'],
        [rise-work,'For this expansion both loads receive work from the gas. Check the sign of work in the gas energy balance.','sign']],
      'Mark the boundary around the gas. Sketch each resisting force against plate travel.',
      'The atmosphere contributes a rectangular area on that sketch and the spring contributes a triangle. Add both work terms to the energy stored.',
      `Atmospheric work is ${ambient} × ${plate} × ${stroke/1000} = ${fmt(air)} kJ. The spring stores ½ × ${peak} × ${stroke/1000} = ${fmt(spring)} kJ. Heat in is ${rise} + ${fmt(air)} + ${fmt(spring)} = ${fmt(heat)} kJ.`,
      {figure:apparatus('bellows',[['Stored energy rise (kJ)',rise],['Plate area (m²)',plate],['Travel (mm)',stroke],['Atmosphere (kPa)',ambient],['Final spring force (kN)',peak]],
        'The moving plate separates sealed gas on the left from the atmosphere on the right. A spring between the plate and the fixed wall compresses as the gas expands.'),
        label:'Heat supplied',min:0,assumptions:'The gas is a closed system. The plate moves slowly without friction. Neglect changes in kinetic and potential energy. No shaft or electrical work crosses the boundary.'})
  },
} satisfies Checks
