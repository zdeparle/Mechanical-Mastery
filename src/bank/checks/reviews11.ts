import {calc,fmt,one} from '../author'
import type {Checks} from './attach'

export default {
  '11-01-apply':({b})=>{
    const T=b?22:14,P=b?12:18,r=b?.9:.4,delta=P*(r+.6+.5)
    return calc(
      'A heater sends '+P+' W through a coating, a spacer and a bond, in that order, to a bath at '+T+' °C. Their thermal resistances are '+r+', 0.6 and 0.5 K/W in series. What is the heater face temperature?',
      '°C',T+delta,[
        [T-delta,'A face cooler than the bath would receive heat. The heater sends heat toward the bath.','sign'],
        [delta,'The resistance calculation gives a temperature difference. The bath supplies the reference reading.','reference']],
      'The same heat rate crosses each layer. Add the temperature drops.',
      'Trace the path backward from the bath toward the heater. At each step, the temperature goes up by the heat rate times the resistance.',
      'The path has resistance '+fmt(r+1.1)+' K/W. The heater face must be '+fmt(delta)+' K warmer than the bath, so its temperature is '+T+' + '+fmt(delta)+' = '+fmt(T+delta)+' °C.',
      {label:'Heater temperature'})
  },
  '11-01-concept':({b})=>one(
    'A wall connects two fixed-temperature plates. Design L '+(b?'halves':'triples')+' the wall thickness only. Design A '+(b?'triples':'halves')+' the area only. What are the two total heat rates relative to the original?',
    b?'L doubles, A triples.':'L falls to one third, A halves.',
    [[b?'L halves, A triples.':'L triples, A halves.','Increasing length weakens the temperature gradient at fixed surface temperatures. Check how the depth enters the rate.','gradient'],
     ['L is unchanged because the surface temperatures are fixed.','The same difference acts over a different distance. That changes the gradient.','gradient'],
     [b?'A falls to one third.':'A doubles.','The change of resistance is opposite to the change of area. The rate varies inversely with resistance.','resistance'],
     ['A is unchanged because the heat flux is unchanged.','Each square meter carries the original heat flux. The number of square meters has changed.','flux'],
     [b?'A grows ninefold.':'A falls to one quarter.','The specified change already refers to area. It enters the heat rate once.','area']],
    'Consider each design separately at the same temperature difference.',
    'The heat rate is kAΔT/L. Keep conductivity fixed and change just the quantity named.',
    b?'Halving the conduction length doubles the rate. The other design triples the area at unchanged flux and carries three times the total heat rate.':'A threefold thickness gives one third the original gradient. Halving the area in the second design halves the total rate at unchanged flux.'),
  '11-01-exit':({b})=>{
    const P=b?15:16,r=b?.35:.5,total=36/P
    return calc(
      'A driver dissipates '+P+' W through a flexible strap to a base at 19 °C. Its case may reach 55 °C. The two end connections together contribute '+r+' K/W in series. Find the greatest thermal resistance the strap itself may have.',
      'K/W',total-r,[
        [total+r,'The connections already consume part of the temperature drop. Their resistance reduces what remains for the strap.','sign'],
        [total,'This allowance belongs to the strap and both connections together. Remove the contribution from the connections.','budget']],
      'Use the limiting temperature difference between case and base.',
      'Divide the available kelvins by the heat rate for the full path, then account for the two connections once.',
      'The drop limit is 55 − 19 = 36 K. At '+P+' W the full path may have '+fmt(total)+' K/W. Subtracting the connections leaves '+fmt(total-r)+' K/W for the strap.',
      {label:'Strap resistance',min:0,assumptions:'Steady one-dimensional heat flow. All power leaves through the strap and its two end connections.'})
  },
  '11-02-mixed':({b})=>one(
    'Equal-area plates face air at 20 °C. A is at 50 °C with h = 10 W/(m²·K). B is at '+(b?'26 °C with h = 40':'40 °C with h = 20')+' W/(m²·K). How does the heat leaving B compare with that leaving A?',
    b?'B rejects 0.8 times A’s rate.':'B rejects 4/3 of A’s rate.',
    [[b?'B rejects four times A’s rate.':'B rejects twice A’s rate.','This uses the coefficient ratio alone. B also has a smaller temperature rise above the air.','coefficient'],
     [b?'B rejects one fifth of A’s rate.':'B rejects two thirds of A’s rate.','That compares temperature differences alone. Include the different convection coefficients.','coefficient'],
     ['The numerical plate area is needed.','The same area multiplies both rates. In the ratio it cancels.','inversion'],
     ['Their heat rates are equal.','Opposing changes in coefficient and temperature difference cancel exactly only for reciprocal ratios.','ratio'],
     ['B absorbs heat because its coefficient is higher.','The coefficient is positive. Both plates are above the air temperature and send heat into it.','coefficient']],
    'Subtract the air temperature from each surface temperature.',
    'Compute heat flux h(Tsurface − Tair) before comparing the equal-area plates.',
    'A gives 10 × 30 = 300 W/m². B gives '+(b?'40 × 6 = 240 W/m². The heat rate ratio is 240/300 = 0.8.':'20 × 20 = 400 W/m². The heat rate ratio is 400/300 = 4/3.')+' Both fluxes point into the air.'),
} satisfies Checks
