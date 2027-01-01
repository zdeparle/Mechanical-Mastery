import {apparatus,calc,fmt,one,table} from '../author'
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
  '11-01-debug':({b})=>{
    const r=b?.75:1,p=b?1.5:2,q=b?3:2
    const parallel=(a:number,c:number)=>a*c/(a+c)
    const webs=parallel(p,q),total=r+webs
    return one(
      'Heat crosses one ceramic layer of resistance '+r+' K/W, then splits between two webs of '+p+' and '+q+' K/W leading to a common cold plate. Which model and total resistance fit?',
      'Add the common layer to the parallel webs, giving '+fmt(total)+' K/W.',[
        ['Put a full ceramic layer in each web path, giving '+fmt(parallel(r+p,r+q))+' K/W.','Both webs share one upstream layer. That layer carries all the heat before the flow divides.','shared-path'],
        ['Put the two webs in series with the ceramic, giving '+fmt(r+p+q)+' K/W.','The heat entering one web does not have to cross the other. Both webs span the same two temperatures.','series'],
        ['Put all three resistances in parallel, giving '+fmt(parallel(r,webs))+' K/W.','The upstream layer sees a different pair of endpoint temperatures. All heat must cross it.','parallel'],
        ['Add the ceramic resistance to the mean web resistance, giving '+fmt(r+(p+q)/2)+' K/W.','The two web heat rates add for the same temperature drop. Add their conductances before converting back to resistance.','parallel-branch']],
      'Trace the path from the hot surface to the junction where the flow splits.',
      'Add the web conductances, 1/R₁ and 1/R₂. Take the reciprocal to find their equivalent resistance.',
      'The webs in parallel give '+fmt(webs)+' K/W. The common layer carries the full heat rate and contributes another '+r+' K/W. The total is '+fmt(total)+' K/W.',
      {assumptions:'Steady conduction. The junction at the split is isothermal. Neglect other resistances and heat leaks.'})
  },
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
  '11-02-mixed':({b})=>{
    const t=b?26:40,h=b?40:20,flux=h*(t-20),area=120/flux
    return one(
      `A housing rejects 180 W to air at 20 °C. Panel A has area 0.20 m², surface temperature 50 °C and h = 10 W/(m²·K). Panel B runs at ${t} °C with h = ${h} W/(m²·K). What exposed area must B have to carry the remaining load?`,
      `${fmt(area)} m², rejecting heat to the air.`,
      [[`${fmt(120/(h*t))} m², rejecting heat to the air.`, 'This treats the Celsius reading on B as a temperature difference. Subtract the air temperature before multiplying by the coefficient.','coefficient'],
       [`${fmt(120/(10*(t-20)))} m², rejecting heat to the air.`, 'The air temperature is shared. The two local convection coefficients differ.','coefficient'],
       ['0.20 m² because both panels face the same air.','Exposure to the same air does not make the two required areas equal. Check the heat carried by each panel.','inversion'],
       [`${fmt(90/flux)} m², with each panel rejecting 90 W.`, 'A shared air stream does not split the load evenly. Calculate the rate at A from its area, coefficient and temperature difference.','ratio'],
       ['Panel B absorbs heat from the air.','Compare the surface and air temperatures at B. The coefficient affects the rate, while the temperatures determine direction.','coefficient'],
       [`${fmt(180/flux)} m², rejecting heat to the air.`, 'That area would remove the whole load at B. First account for the heat carried by panel A.','balance']],
      'Calculate what A already removes before sizing B.',
      'Subtract the heat leaving through A from the total. Divide that remainder by the heat flux from B.',
      `A rejects 10 × 0.20 × (50 − 20) = 60 W. The remaining 120 W leaves through B at ${h} × (${t} − 20) = ${flux} W/m². Its area is 120/${flux} = ${fmt(area)} m². Both surfaces are warmer than the air.`,
      {figure:apparatus('plates',[['Heat load (W)',180],['Air (°C)',20],['A area (m²)',.20],['A surface (°C)',50],['A coefficient (W/m² K)',10],['B surface (°C)',t],['B coefficient (W/m² K)',h]],
        'The housing has two separate exposed surfaces in the same air. Panel A has a measured area. The drawing leaves the area of panel B unspecified.'),
        assumptions:'Steady state. The two exposed faces cool by convection alone. Each panel has a uniform surface temperature and convection coefficient.'})
  },
  '11-03-apply':({b})=>{
    const temps=b?[[290,320],[410,440]]:[[420,440],[310,330]]
    const higher=b?'South':'North',lower=b?'North':'South'
    const gaps=temps.map(([surface,wall])=>wall**4-surface**4)
    const ratio=Math.max(...gaps)/Math.min(...gaps)
    const sums=temps.map(([surface,wall])=>wall+surface)
    const linear=Math.max(...sums)/Math.min(...sums)
    return one(
      'Two identical tiles face separate black enclosures. Which tile gains heat faster by radiation, and by what approximate factor?',
      higher+' gains '+fmt(ratio,3)+' times as much as '+lower+'.',[
        [lower+' gains '+fmt(ratio,3)+' times as much as '+higher+'.','For the same temperature difference the fourth powers are farther apart at higher absolute temperatures. Check which tile occupies the warmer chamber.','magnitude'],
        ['Both gain heat at the same rate.','The differences in kelvins match. The exact expression depends on both absolute temperatures as well.','linearization'],
        ['Both tiles lose heat to their walls.','Each enclosure is warmer than its tile. Incident radiation exceeds the tile’s emission.','sign'],
        [higher+' gains '+fmt(linear,3)+' times as much as '+lower+'.','This compares the sums of the temperatures. The fourth-power gap also includes a factor of the sum of their squares.','temperature-power']],
      'Compare each wall with its tile. Form one net heat gain for each chamber before taking the ratio.',
      'The shared factors cancel in the ratio. Use Tw⁴ − Ts⁴ for each chamber, with wall temperature Tw and surface temperature Ts.',
      'Both walls are '+(temps[0][1]-temps[0][0])+' K warmer than their tiles. The fourth-power gaps are '+fmt(gaps[0])+' K⁴ for North and '+fmt(gaps[1])+' K⁴ for South. The larger divided by the smaller gives '+fmt(ratio,3)+'. '+higher+' gains heat faster.',
      {figure:table(['Chamber','Tile (K)','Wall (K)'],[['North',...temps[0]],['South',...temps[1]]],'Two independent steady radiation readings.'),assumptions:'Equal exposed areas and the same positive, constant gray emissivity. Each tile sees only its own isothermal black enclosure. Compare radiation alone.'})
  },
  '11-03-concept':({b})=>{
    const temp=b?-35:48,room=b?5:23
    return one(
      'A surface sensor reads '+temp+' °C in a room at '+room+' °C. A radiation model asks for the surface temperature in kelvins before taking the fourth power. Which input should it receive?',
      fmt(temp+273.15)+' K',[
        [fmt(273.15-temp)+' K','Water freezes near 273.15 K. The signed Celsius reading tells how far above or below that mark the surface lies.','offset'],
        [temp+' K','The number on a Celsius display is referenced to freezing. An absolute temperature starts at absolute zero.','absolute-temperature'],
        [Math.abs(temp-room)+' K','This is the magnitude of the temperature difference. The fourth-power terms use the two absolute readings separately.','temperature-power']],
      'Locate the surface temperature relative to zero degrees Celsius.',
      'Add the signed Celsius reading to 273.15 to obtain kelvins.',
      'The surface is '+Math.abs(temp)+' K '+(temp>0?'above':'below')+' the Celsius zero point. Its absolute temperature is '+fmt(temp+273.15)+' K. The room has its own separate fourth-power term.',
      {assumptions:'The sensor reports thermodynamic surface temperature on the Celsius scale. Use the ordinary absolute temperature conversion.'})
  },
  '11-04-concept':({b})=>{
    const start=b?6:65,bath=b?36:15
    return one(
      'An unpowered probe at '+start+' °C is immersed in a stirred bath held at '+bath+' °C. What reading does it approach after a very long time?',
      bath+' °C',[
        [start+' °C','The sensor stores thermal energy initially. Its temperature can change while it exchanges heat with the bath.','steady'],
        [(start-bath)+' °C','That number is the initial probe-to-bath difference. This offset tends to zero while the bath stays at its set temperature.','reference'],
        [(start+bath)/2+' °C','The bath is held at a fixed temperature. There are no two freely changing bodies with equal heat capacities here.','boundary']],
      'Consider the sign of the heat rate while the probe is warmer or cooler than the bath.',
      'At the final steady reading, the probe exchanges no net heat with the bath.',
      'The probe '+(start>bath?'cools':'warms')+' until its temperature matches the bath. Its initial offset decays, leaving a reading of '+bath+' °C.',
      {assumptions:'Positive thermal conductance to a large, constant-temperature bath. Ignore all other thermal paths and internal heat generation.'})
  },
} satisfies Checks
