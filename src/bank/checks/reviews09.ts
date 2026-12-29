import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '09-01-exit':({b})=>one(
    'Two rigid, insulated enclosures contain air and a resistor. In '+(b?'B':'A')+' the battery is outside and the leads cross the wall. The other battery is inside. Each resistor receives '+(b?'45':'30')+' J. What energy enters each complete enclosure through its wall?',
    b?'A receives zero. B receives 45 J of electrical work.':'A receives 30 J of electrical work. B receives zero.',
    [['Both receive electrical work through their walls.','One battery lies inside its system. That battery’s delivery to the resistor is an internal transfer.','boundary'],
     ['Both receive mechanical work because the air pressure rises.','Changing pressure cannot move either rigid wall. There is no moving-boundary work.','work'],
     ['Both receive heat through their walls from the resistors.','The resistors are inside both enclosures. Their heating of nearby air stays inside the selected boundaries.','heat'],
     ['Neither receives energy because both walls are insulated.','Insulation excludes heat crossing the walls. It still allows electrical work through the leads.','heat']],
    'Draw each wall as the complete system boundary. Place the battery on the correct side.',
    'Locate the electrical leads that enter from outside. A resistor can heat air without heat crossing the enclosure.',
    'Only enclosure '+(b?'B receives 45 J':'A receives 30 J')+' from outside. In the other system chemical energy decreases while internal thermal energy increases. The net energy entering that entire enclosure is zero.',
    {assumptions:'Closed systems, stationary rigid insulated walls, negligible lead losses and no other energy inputs or outputs.'}),
  '09-01-mixed':({b})=>one(
    'Two thermometers in a gas vessel report the listed readings. Which statement belongs in the record?',
    b?'At each sample the two probes agree, but both indicate warming over time.':'The probes differ by 12 K at both samples. Neither probe changes over time.',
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
    b?'The figures conserve energy and imply positive entropy generation.':'Energy balances but the two reservoirs would lose entropy in total. The figures are impossible.',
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
