import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '09-03-apply':({b})=>{
    const heat=b?3.12:2.83,rise=b?.96:1.29,area=b?.025:.032,stroke=b?128:175
    const volume=area*stroke/1000,work=heat-rise,pressure=work/volume
    return calc(
      `A gas in a sealed bellows takes in ${heat} kJ of heat. Its internal energy increases by ${rise} kJ as the end plate advances ${stroke} mm. The effective plate area is ${area} m². What constant total resisting pressure acted on the bellows?`,
      'kPa',pressure,[
        [heat/volume,'The incoming heat also changes the internal energy. Only part of the supplied energy leaves as work.','balance'],
        [pressure/1000,'Convert the plate travel to meters before multiplying by the area. A volume in cubic meters pairs with kilojoules to give kilopascals.','prefix'],
        [(heat+rise)/volume,'An increase in internal energy leaves less of the incoming heat available for mechanical work. Check the sign in the balance.','sign']],
      'Isolate the gas. Determine its mechanical work before using either geometric measurement.',
      'For this expansion W = Q − ΔU. Divide W by the change in volume, found from effective area times travel.',
      `The gas delivers ${heat} − ${rise} = ${fmt(work)} kJ. Its volume increases by ${area} × ${stroke/1000} = ${fmt(volume)} m³. The resisting pressure is ${fmt(work)}/${fmt(volume)} = ${fmt(pressure)} kPa because 1 kPa·m³ = 1 kJ.`,
      {label:'Resisting pressure',min:0,assumptions:'Fixed gas mass. The plate moves outward. Ignore changes in kinetic and potential energy. All work goes against the stated resistance, including ambient pressure. Effective area is constant.'})
  },
} satisfies Checks
