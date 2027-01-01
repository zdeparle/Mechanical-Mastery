import {filmR} from '../relations'
import {apparatus,calc,design,fmt,slider} from '../author'
import type {Checks} from './attach'

export default {
  '11-04-exit':({b})=>{
    const start=b?42:20,bath=b?24:32,capacity=b?60:80,g=b?2:1.5,rate=b?-.4:.3
    const flow=g*(bath-start),power=capacity*rate-flow
    return calc(
      `A powered probe at ${start} °C enters a bath at ${bath} °C. Its heat capacity is ${capacity} J/K and bath conductance is ${g} W/K. At immersion its temperature changes at ${rate<0?'−':''}${Math.abs(rate)} K/s. How much electrical power is the internal heater supplying?`,
      'W',power,[
        [Math.abs(capacity*rate+flow),'Check the direction of heat through the probe surface. The fluid can either warm or cool the probe even while the heater is on.','sign'],
        [Math.abs(capacity*rate),'That is the magnitude of the energy storage rate. The probe and bath start at different temperatures. Include the energy crossing the surface.','reference']],
      'Choose heat entering the probe as positive. What signed rate does the thermometer imply for stored energy?',
      'Both the heater power and the bath conductance times bath minus probe temperature enter the storage balance.',
      `Storage changes at ${capacity} × (${rate}) = ${fmt(capacity*rate)} W. The bath contributes ${g} × (${bath} − ${start}) = ${fmt(flow)} W. The heater supplies ${fmt(capacity*rate)} − (${fmt(flow)}) = ${fmt(power)} W. ${rate<0?'The bath carries energy away faster than the heater supplies it.':'The bath and the heater both warm the probe.'}`,
      {figure:apparatus('probe',[['Initial probe (°C)',start],['Bath (°C)',bath],['Capacity (J/K)',capacity],['Conductance (W/K)',g],['Initial slope (K/s)',rate]],
        'A heater is embedded in a small probe. Its electrical leads emerge above a stirred bath. The probe temperature and the bath temperature are measured separately.'),
        label:'Heater power',min:0,assumptions:'The probe has one uniform temperature. All heater power enters the probe. Conductance and heat capacity are constant. The bath is well stirred and other thermal paths are negligible.'})
  },
} satisfies Checks

export const followups:Checks={
  '11-02-exit':({b})=>{
    const actual=b?10:6, ideal=b?16:12, base=b?.05:.06, fins=b?.16:.08
    const power=b?95.4:54.6, air=b?24:25, limit=air+20
    const area=base+fins*actual/ideal
    const threshold=power/(20*area), h=Math.ceil(threshold), nominal=Math.ceil(power/(20*(base+fins)))
    const temperature=(setting:number)=>air+power*filmR(setting,area)
    return design(
      `In a calibration run the fins alone carried ${actual} W. At the same h they would have carried ${ideal} W if hot all the way to the tips. The cooler has ${base} m² of exposed base and ${fins} m² of fins. Now it must reject ${power} W to ${air} °C air. Find the lowest whole h that keeps the base at or below ${limit} °C.`,
      'film',[power,air,limit,area,base,fins],[slider('Air coefficient','W/(m²·K)',1,36,1,4)],[h],[
        [[nominal],'That setting gives the fins full credit for their area. Use the measured fraction of the ideal fin heat rate.','fin-credit'],
        [[h-1],`This setting would put the base at ${fmt(temperature(h-1))} °C. Check the temperature before accepting an integer setting.`,'film-limit'],
        [[36],'The base is within its limit. A lower setting can still carry the required heat.','film-minimum']],
      'Use the calibration to find the fraction of the fin area that would be equally effective at base temperature.',
      `Multiply fin area by ${actual}/${ideal} before adding the bare base. Check the available 20 K temperature rise.`,
      `The effective area is ${base} + ${fins} × ${actual}/${ideal} = ${fmt(area)} m². Thus h must reach ${fmt(threshold)} W/(m²·K). At ${h-1} the base reaches ${fmt(temperature(h-1))} °C. At ${h} it reaches ${fmt(temperature(h))} °C, so ${h} W/(m²·K) is the first passing setting.`,
      {assumptions:'Steady convection only. The ideal fin test uses the same base and air temperatures as the measured test. Treat fin efficiency as constant, with uniform base temperature and one average h. Both meters report heat rates at the new base temperature limit. The fin meter gives the ideal rate.'})
  }
}
