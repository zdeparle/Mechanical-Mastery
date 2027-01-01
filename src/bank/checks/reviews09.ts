import {apparatus,calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '09-01-apply':({b})=>{
    const incoming=b?6:12,outgoing=b?10:9,dt=b?5:4,change=(incoming-outgoing)*dt
    return one(
      'A rigid gas receiver has a feed of '+incoming+' g/s and a withdrawal of '+outgoing+' g/s for '+dt+' s. The boundary is fixed at the inner wall and cuts across both ports. Which account of the receiver contents fits?',
      'An open system with a mass '+(b?'loss of ':'gain of ')+Math.abs(change)+' g.',[
        ['An open system with steady stored mass because both meter readings are steady.','Steady individual rates need not be equal. Their difference measures the rate at which stored mass changes.','storage'],
        ['An isolated system because the vessel has rigid walls.','The boundary cuts the open ports. Rigidity prevents a change in shell volume but cannot stop those mass flows.','isolation'],
        ['An open system with a mass '+(b?'gain of ':'loss of ')+Math.abs(change)+' g.','Choose inward flow as positive for the stored mass. Compare the feed with the withdrawal.','boundary']],
      'Imagine labeling every gram crossing each port in one second.',
      'Use the incoming mass during the interval minus the outgoing mass during the same interval.',
      'Storage changes at '+(incoming-outgoing)+' g/s. Over '+dt+' s the receiver '+(b?'loses ':'gains ')+Math.abs(change)+' g. This is an open, unsteady control volume.',
      {assumptions:'The two mass flow rates remain constant throughout the interval. The receiver contains enough gas for the withdrawal. There is no leakage.'})
  },
  '09-01-concept':({b})=>one(
    'A gas cell has a flexible, leak-tight diaphragm. A bath '+(b?'cools the gas and the diaphragm retracts.':'heats the gas and the diaphragm moves outward.')+' Which description fits the gas?',
    b?'Mass stays fixed, heat leaves and the volume shrinks.':'Mass stays fixed, heat enters and the volume grows.',[
      ['It is isolated because its wall blocks gas flow.','The wall stops gas molecules from crossing. Its thermal contact with the bath still permits heat transfer.','heat'],
      ['Its volume stays fixed because the gas mass is fixed.','The diaphragm moves. A fixed amount of gas can occupy different volumes.','state'],
      [b?'Gas must leave as the cell contracts.':'Gas must enter as the cell expands.','A change in the space enclosed by the moving diaphragm requires no mass transfer through it.','boundary']],
    'Follow the same gas molecules throughout the motion.',
    'Check which interactions the wall blocks and which changes the moving diaphragm allows.',
    b?'The bath receives heat from a fixed amount of gas. The inward stroke reduces the occupied volume. The gas is a closed system.':'The bath supplies heat to a fixed amount of gas. The outward stroke increases the occupied volume. The gas is a closed system.',
    {assumptions:'The boundary follows the gas surface. The bath exchanges heat with the gas through a conducting wall.'}),
  '09-01-exit':({b})=>{
    const input=b?90:60,loss=b?15:12,heater=b?20:15,cell=b?8:6,shaft=input-loss
    return one(
      `An external motor takes in ${input} J of electricity, loses ${loss} J to the room and turns a paddle inside a rigid, insulated tank. A separate pair of leads delivers ${heater} J to a heater inside. A sealed sensor inside the tank draws ${cell} J from its own cell. For the tank and its contents, what enters through the wall?`,
      `${shaft} J of shaft work and ${heater} J of electrical work.`,
      [[`${shaft} J of shaft work and ${heater+cell} J of electrical work.`, 'The sensor and its cell are both inside. Their electrical exchange crosses no part of the tank wall.','boundary'],
       [`Only ${heater} J of electrical work because the tank is rigid.`, 'A rotating shaft can transmit work through a stationary wall. A rigid tank rules out volume change.','work'],
       [`${shaft} J of shaft work and ${heater} J of heat.`, 'Trace the heater leads across the wall. Electrical energy becomes thermal energy on the inside.','heat'],
       [`Only ${shaft} J of shaft work because the tank is insulated.`, 'Insulation limits heat transfer. It leaves the electrical connection intact.','heat'],
       [`${input} J of shaft work and ${heater} J of electrical work.`, 'The motor sits outside. Only the portion remaining after its losses reaches the shaft at the wall.','balance']],
      'Trace each connection where it crosses the wall. Keep the motor losses on the room side.',
      'Remove the loss from the motor input to get the shaft work. Classify the energy on the heater leads at the wall.',
      `The motor delivers ${input} − ${loss} = ${shaft} J through the shaft. The leads carry another ${heater} J of electrical work. In total ${shaft+heater} J enters as work. The sensor draws from an internal cell. That exchange and the heat from the element to the fluid stay inside the tank.`,
      {figure:apparatus('mixer',[['Motor input (J)',input],['Loss to room (J)',loss],['Lead input (J)',heater],['Internal cell output (J)',cell]],
        'The system encloses a paddle, a heating element and a self-powered sensor. A shaft enters from the external motor. Separate electrical leads cross the wall to the heating element.'),
        assumptions:'The motor finishes at the same stored energy as it began. Ignore shaft and lead losses. The stated shaft and leads are the only connections. No mass crosses the wall.'})
  },
  '09-01-mixed':({b})=>one(
    'Two thermometers in a gas vessel report the listed readings. Which statement belongs in the record?',
    b?'The probes agree at each sample. Both read higher at the second sample.':'The probes differ by 12 K at both samples. Each probe gives the same reading at both sample times.',
    [['The average of all four readings gives a steady equilibrium temperature.','A mean can hide differences in space or time. Compare each row and each column first.','equilibrium'],
     ['Use only the first inlet reading to describe every location and time.','One reading cannot replace another recorded temperature that differs from it.','reference'],
     ['The two readings prove that no energy crosses the vessel wall.','The probes sample local temperatures. They do not measure all heat and work transfers at the boundary.','boundary'],
     [b?'The outlet stays 12 K hotter than the inlet.':'Each probe warms by 12 K between samples.','Compare across columns for spatial differences and down a column for changes over time.','axis'],
     ['The first two temperatures suffice to recover the absolute gas pressure.','Inferring pressure also needs property data, such as the amount of gas and its volume under an ideal-gas model.','reference']],
    'First compare the two places at a single time.',
    'Now compare successive readings on the same probe. Keep these two differences separate.',
    b?'Both probes give 304 K and later 316 K. The sampled points agree at each instant, but the shared reading changes. Other positions and intermediate times remain unmeasured.':'At each time the outlet reads 316 K and the inlet 304 K. The persistent spatial difference rules out a uniform equilibrium temperature at those instants.',
    {assumptions:'Calibrated probes with negligible lag and reading error for this test. Station names identify positions near closed ports. No other measurements are available.',
     figure:table(['Time (s)','Inlet (K)','Outlet (K)'],b?[[2,304,304],[7,316,316]]:[[2,304,316],[7,304,316]],'Temperature record at two locations and two times.')}),
  '09-02-apply':({b})=>{
    const load=b?90:160,A=b?.015:.02,air=b?99:102,p=air+load/(1000*A)
    return one(
      'Gas sealed beneath a free piston is slowly '+(b?'cooled':'heated')+'. The piston and weights exert '+load+' N downward in addition to outside air at '+air+' kPa absolute. Piston area is '+A+' m². Which model fits the gas throughout the stroke?',
      'Pressure stays near '+p+' kPa absolute while volume '+(b?'decreases.':'increases.'),[
        ['Volume stays constant because the gas cannot escape.','The piston can move. The seal fixes the amount of gas while permitting a change in volume.','mass-volume'],
        ['Pressure stays near '+air+' kPa absolute because the piston slides freely.','The gas must also support the downward load. Divide that load by the piston area to find the pressure above ambient.','force'],
        ['Temperature stays constant because the piston moves slowly.','A slow stroke permits force balance at each step. It does not impose a constant gas temperature.','rate'],
        ['Pressure stays near '+(air-load/(1000*A))+' kPa absolute.','Pressure below ambient would leave both the piston weight and the pressure difference acting downward. Check the sign of the external load.','equilibrium']],
      'Isolate the piston and its weights, then balance the upward gas force against both downward forces.',
      'Pressure above ambient is the applied weight divided by area. Use consistent pressure units.',
      'The load adds '+fmt(load/A/1000)+' kPa to the air pressure. The gas remains near '+p+' kPa absolute. At fixed pressure, volume follows absolute temperature and therefore '+(b?'falls.':'rises.'),
      {assumptions:'Ideal gas, constant outside pressure, constant weight, free frictionless piston, no stops and negligible piston acceleration.'})
  },
  '09-02-concept':({b})=>{
    const from=b?76.85:26.85,to=b?6.85:56.85,Ti=from+273.15,Tf=to+273.15
    return one(
      'A sealed rigid sensor cavity contains ideal gas. Its temperature changes from '+from+' °C to '+to+' °C. Which multiplier converts the initial absolute pressure to the final absolute pressure?',
      fmt(Tf/Ti)+' times the initial pressure',[
        [fmt((Tf-Ti)/Ti)+' times the initial pressure','This is the fractional change. The multiplier for the final pressure includes the starting value as well.','reference'],
        [fmt(to/from)+' times the initial pressure','Celsius readings have an offset from absolute zero. Convert both temperatures before taking a ratio.','absolute'],
        [fmt(Ti/Tf)+' times the initial pressure','To multiply the first pressure into the second, divide the final absolute temperature by the initial one.','inversion']],
      'Write the ideal-gas law for the same cavity before and after the temperature change.',
      'The ratio p/T is constant here when T is in kelvins. Add 273.15 to each Celsius reading.',
      'The gas goes from '+fmt(Ti)+' to '+fmt(Tf)+' K. The final pressure is '+fmt(Tf/Ti)+' times its initial value. Its fractional change alone is '+fmt((Tf-Ti)/Ti)+'.',
      {assumptions:'The amount of gas and cavity volume are constant. Compare two equilibrium states.'})
  },
  '09-02-mixed':({b})=>one(
    'Gas at 180 kPa absolute fills a 2 L bulb. A valve suddenly opens into an evacuated '+(b?'4':'1')+' L bulb. The final uniform temperature matches the initial one. Which report follows from the gas law?',
    b?'Final pressure 60 kPa. The moving front needs a separate model.':'Final pressure 120 kPa. The moving front needs a separate model.',
    [['Treat pressure as uniform in both bulbs throughout the rapid filling.','The initial pressures differ. A settled-state law alone cannot resolve the spreading front.','equilibrium'],
     ['Final pressure is zero because the second bulb started empty.','The gas redistributes into the combined volume. The initial vacuum supplies no final pressure constraint.','reference'],
     ['Final pressure remains 180 kPa because the outer walls are rigid.','The walls stay fixed but the space accessible to the gas increases when the valve opens.','boundary']],
    'Mark the volume actually occupied by the gas at each uniform endpoint.',
    'The amount and endpoint temperatures match. Compare the products of absolute pressure and volume at those two instants only.',
    'The initial product is 180 × 2 = 360 kPa·L. The combined volume is '+(b?'6 L, so the final pressure is 60 kPa.':'3 L, so the final pressure is 120 kPa.')+' Neither endpoint gives the pressure field during filling.',
    {assumptions:'Ideal gas, rigid bulbs, negligible valve volume, no leakage. Only the endpoints are uniform equilibrium states.'}),
  '09-03-debug':({b})=>{
    const start=b?0.7:1.1,sweep=b?1.4:.8,out=b?140:280,back=b?270:95,W=(out-back)*sweep
    return calc(
      'A recorder declares zero net work because a bellows returns to its starting volume. It expands from '+start+' to '+fmt(start+sweep)+' L at '+out+' kPa and contracts over the same interval at '+back+' kPa. Pressure changes at fixed volume close the loop. What signed work did the gas do in one cycle?',
      'J',W,[
        [0,'The two strokes cover the same volume at different pressures. Compute a separate pressure–volume product on each stroke.','path'],
        [-W,'Expansion gives positive work by the gas. Assign the negative contribution to the return stroke.','sign']],
      'Fixed-volume steps have no swept volume. Focus on the two moving strokes.',
      'Use W = (expansion pressure − return pressure) × ΔV with a positive swept volume. A kilopascal times a liter is a joule.',
      'The swept volume is '+sweep+' L. Expansion contributes '+fmt(out*sweep)+' J and contraction contributes −'+fmt(back*sweep)+' J. The net work by the gas is '+fmt(W)+' J.',
      {label:'Net work by gas',source:'https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy',assumptions:'Use quasistatic boundary work only. The two pressure readings are absolute. Work by the gas is positive.'})
  },
  '09-04-apply':({b})=>{
    const cold=b?312:294.4,Q=b?800:500,W=b?200:180,eta=W/Q
    return calc(
      'A proposed cyclic engine must deliver '+W+' J for every '+Q+' J absorbed. It rejects heat to a reservoir at '+cold+' K. Find the minimum hot reservoir temperature consistent with these figures.',
      'K',cold/(1-eta),[
        [cold*(1+eta),'The efficiency limit divides the difference in temperatures by the hot temperature. The cold temperature is the given one.','inversion'],
        [cold/eta,'The temperature ratio equals the fraction of heat rejected at the reversible limit. Subtract the work fraction from one.','reference']],
      'Convert the required work and heat into an efficiency.',
      'At the lowest possible hot temperature, the reversible limit is met exactly. Solve Tcold/Thot = 1 − W/Q.',
      'The requested efficiency is '+fmt(100*eta)+'%. The reversible ratio Tcold/Thot must be '+fmt(1-eta)+'. Dividing '+cold+' K by that ratio gives '+fmt(cold/(1-eta))+' K. Irreversibility raises the required source temperature.',
      {label:'Lowest source temperature',min:0,source:'https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle',assumptions:'There are two constant-temperature reservoirs. Use the reversible bound without losses outside the engine.'})
  },
  '09-04-concept':({b})=>one(
    'A thermal link carries '+(b?'360 J from 600 K to 300 K.':'240 J from 480 K to 300 K.')+' Which report gives the receiving reservoir’s entropy change and the combined change of both reservoirs?',
    b?'Receiver +1.2 J/K, combined +0.6 J/K.':'Receiver +0.8 J/K, combined +0.3 J/K.',
    [['The combined change is zero because the energies cancel.','Each reservoir divides its own heat transfer by its own temperature. Equal energies need not transfer equal entropy.','entropy'],
     ['The combined change depends on how many seconds the transfer took.','The total transfer is specified. Duration matters for an entropy rate, while the requested change uses the amount.','rate'],
     ['The receiver gains no entropy because its temperature stays constant.','A reservoir can absorb heat at fixed temperature. Its entropy increase is Q/T.','temperature'],
     [b?'The receiver gains 360 J/K.':'The receiver gains 240 J/K.','That number measures heat in joules. Divide by the receiving temperature in kelvins.','dimension']],
    'Apply heat into a reservoir as positive and heat out as negative.',
    'Calculate both changes as signed heat divided by that reservoir’s absolute temperature, then add.',
    b?'The receiver gains 360/300 = 1.2 J/K. The source loses 360/600 = 0.6 J/K, leaving a combined increase of 0.6 J/K.':'The receiver gains 240/300 = 0.8 J/K. The source loses 240/480 = 0.5 J/K. Their sum is +0.3 J/K.',
    {assumptions:'Two very large reservoirs at constant absolute temperatures. No heat is stored in the link and no work is exchanged.'}),
  '09-04-debug':({b})=>one(
    'An engine takes 900 J per cycle at 600 K, rejects '+(b?'540 J and delivers 360 J':'360 J and delivers 540 J')+' of work. The sink is at 300 K. Which conclusion applies?',
    b?'The figures conserve energy and imply positive entropy generation.':'Total reservoir entropy would fall. The cycle is impossible.',
    [['Energy balances, so the cycle must be reversible.','Reversibility also requires zero entropy generation. Add the changes of both reservoirs.','entropy'],
     ['Some energy is missing from the cycle.','Add the heat rejected to the work delivered. Compare the sum with the heat drawn from the source.','energy'],
     [b?'The efficiency exceeds the reversible limit.':'The efficiency is below the reversible limit.','The limiting efficiency is 1 − 300/600 = 0.50. Compare work divided by heat input with that value.','limit']],
    'Check the heat and work totals before examining entropy.',
    'The working fluid returns to its initial state. The source loses 900/600 J/K, while the sink gains rejected heat divided by 300 K.',
    b?'The 540 J rejected and 360 J of work account for 900 J. The reservoir sum is −1.5 + 1.8 = +0.3 J/K. Efficiency is 40%, below 50%.':'Work plus rejection is 540 + 360 = 900 J, but the reservoir sum is −1.5 + 1.2 = −0.3 J/K. The claimed 60% efficiency exceeds 50%.',
    {assumptions:'A cyclic device with heat exchange only at two fixed-temperature reservoirs. All stated transfers are magnitudes per cycle.'}),
  '09-04-exit':({b})=>{
    const hot=b?700:800,cold=b?350:320,Q=b?1560:1200,out=b?1040:730,min=Q*cold/hot
    return calc(
      'A cyclic engine takes '+Q+' J from a reservoir at '+hot+' K and rejects '+out+' J to one at '+cold+' K per cycle. At fixed heat input and reservoir temperatures, what part of that rejection could ideally become additional work?',
      'J',out-min,[
        [out,'Even a reversible engine must reject heat. Its cold reservoir accepts the entropy carried in from the hot side.','entropy'],
        [Q-min,'That is the entire reversible output. Subtract the work the measured cycle already supplies.','reference']],
      'Compare the measured rejection with the smallest rejection allowed at these temperatures.',
      'Entropy balance for the reversible cycle gives Qout,min/Tcold = Qin/Thot.',
      'The cold side must receive at least '+fmt(min)+' J to carry away the incoming entropy. Only '+out+' − '+fmt(min)+' = '+fmt(out-min)+' J of measured rejection could become extra work.',
      {label:'Possible additional work',min:0,assumptions:'Only two reservoirs exchange heat with the engine. Thermal and mechanical losses outside the engine are excluded.'})
  },
} satisfies Checks
