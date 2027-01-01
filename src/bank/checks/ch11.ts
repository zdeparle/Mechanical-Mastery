import {apparatus,calc,fmt} from '../author'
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
