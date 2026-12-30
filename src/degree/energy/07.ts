import figures from '../figures/energy/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Combined cycles and heat recovery',
  question:'A stack carries enough energy to raise the requested steam flow. Why can the recovery boiler still fall short?',
  goals:['Count external fuel once in a combined-cycle balance.','Trace the gas temperature through the superheater, evaporator and economizer.','Apply local temperature constraints before accepting a recovery duty.'],
  needs:['Brayton and Rankine state ledgers.','Counterflow exchangers and the direction of heat flow.'],workshop:'11-02',
  sections:[
    s('Connect two cycles at the exhaust',
      t('A gas turbine provides power from the hottest part of the process. Its exhaust can generate steam for a second turbine. A control surface around both cycles encloses this exchange. Count the gas-turbine fuel and any supplementary firing once.'),
      t('Let ηg denote net gas-cycle efficiency and f the fraction of the remaining fuel energy recovered into the water and steam. Let ηs use that recovered heat as the denominator. For no supplementary firing and with auxiliaries assigned to each cycle,',String.raw`\eta_{\rm combined}=\eta_g+(1-\eta_g) f\eta_s`),
      t('The steam cycle processes only a fraction of the original energy input. Even perfect recovery of that remainder leaves heat rejection from the lower-temperature cycle.')),
    s('Walk along the gas path',
      t('In a simple counterflow heat recovery steam generator, hot gas first superheats vapor, then boils water and finally heats incoming feedwater in the economizer. Label water enthalpies in the opposite order, from feed inlet h₁ to economizer exit h₂, saturated vapor h₃ and final steam h₄.'),
      t('For gas heat capacity rate Cg and steam rate ṁs, a section gaining enthalpy Δh reduces gas temperature by ṁsΔh/Cg. Neglect loss and use a constant Cg. The gas temperature after superheat and evaporation is',String.raw`T_{g,e}=T_{g,i}-\frac{\dot m_s(h_4-h_2)}{C_g}`),
      t('In the idealized model use saturated liquid at the economizer outlet. The evaporator pinch is the difference between the gas there and the boiling temperature. Real designs can use a subcooled approach and must check the actual temperature profiles, including both ends and all section boundaries.')),
    s('Test each constraint in its own location',
      t('Require a minimum evaporator pinch ΔTp and a stack temperature no lower than Tmin. With no firing the two resulting upper bounds on steam rate are',String.raw`\dot m_s\le\min\!\left[\frac{C_g(T_{g,i}-T_{\rm sat}-\Delta T_p)}{h_4-h_2},\frac{C_g(T_{g,i}-T_{\min})}{h_4-h_1}\right]`),
      t('A separate hot-end requirement compares inlet gas and final steam temperatures. Check the economizer cold end against feedwater temperature too. These energy and temperature tests can rule out a demand. They cannot prove the installed area or pressure drop is satisfactory.'),
      t('When the gas turbine unloads, both gas flow and exhaust temperature can change. A design-point steam fraction should not be carried unchanged into that new condition.')),
    {title:'Can reducing steam rate fix a short hot-end approach?',steps:[
      {text:'In a steady counterflow recovery unit, gas enters at 520 °C with capacity rate 20 kW/K. Steam delivery is 2 kg/s at 500 °C. Heating through evaporation and superheat takes 2400 kJ/kg from saturated liquid at 250 °C. The economizer needs another 600 kJ/kg. Neglect losses. Require 20 K at the evaporator pinch, 160 °C minimum stack and 30 K at the hot end.'},
      {text:'Walk downstream from the gas inlet. Subtract the two high-temperature duties together, then subtract the economizer duty.',
        math:'T_{g,e}=520-2(2400)/20=280\\,^\\circ\\mathrm C,\\qquad T_{\\rm stack}=280-2(600)/20=220\\,^\\circ\\mathrm C'},
      {text:'The evaporator gap is 30 K and the stack clears its limit. At the steam outlet the local gap is only 520 − 500 = 20 K.'},
      {text:'Reducing steam flow raises the pinch and stack temperatures. With both inlet gas and final steam temperatures fixed it leaves that last 10 K shortfall intact. The hot end alone requires gas entering at 530 °C or above.'}
    ]}
  ],
  worked:[
    ex('Estimate plant efficiency','A gas cycle converts 36% of the fuel energy to net power. Recovery captures 75% of the remainder. A steam loop converts 30% of that recovered energy to net power. Assume no other fuel input. Find the combined net efficiency and account for the remaining energy.',[
      t('For each 100 MW supplied, 36 MW goes to the first generator and 64 MW remains. The steam loop takes 48 MW and delivers 14.4 MW.'),
      t('Net output is 50.4 MW, giving 50.4% combined efficiency.')],
      'Unrecovered energy of 16 MW plus steam rejection of 33.6 MW closes the plant balance.'),
    ex('Find the binding limit','Gas enters at 600 °C with Cg = 30 kW/K. Water needs 2000 kJ/kg from saturated liquid to final steam and 2500 kJ/kg overall. Boiling is at 250 °C, minimum pinch is 20 K and the minimum stack temperature is 140 °C. Considering only those two constraints, find the tighter steam-rate bound. Check the stack temperature there.',[
      t('The evaporator condition gives 30(600 − 250 − 20)/2000 = 4.95 kg/s. The stack condition gives 30(600 − 140)/2500 = 5.52 kg/s.'),
      t('The smaller ceiling is 4.95 kg/s. At that flow the predicted stack is 600 − 4.95 × 2500/30 = 187.5 °C.')],
      'A stack warmer than the minimum does not prove that more boiling duty is possible.'),
    ex('Detect double counting','A plant consumes 120 MW of primary fuel and 5 MW of supplementary fuel. It generates 62 MW gross and uses 4 MW internally. The recovery unit transfers 50 MW into steam. Find net efficiency.',[
      t('Net output is 58 MW. External fuel input is 125 MW.'),
      t('Efficiency is 58/125 = 46.4%. The internal 50 MW transfer cancels between the two subsystem balances.')],
      'If the 62 MW had been a net meter value the subtraction would be wrong.')
  ],
  practice:[
    num('Exhaust of constant heat capacity rate 30 kW/K cools from 510 to 310 °C through an insulated recovery section. Find the heat supplied in MW.','Duty','MW',6,.001,'A degree of Celsius temperature change is one kelvin.',[
      t('30 × 200 = 6000 kW = 6 MW.')],
      'The heat capacity rate already includes mass flow.'),
    num('At the evaporator exit the gas must stay 25 K above a 275 °C boiling stream. Inlet gas is at 500 °C with Cg = 20 kW/K. Superheat and evaporation together require 2000 kJ/kg. Find the steam-rate ceiling from this pinch.','Steam rate','kg/s',2,.001,'Use only the gas drop above 300 °C.',[
      t('The available 4000 kW divided by 2000 kJ/kg gives 2.00 kg/s.')],
      'The economizer gains energy farther along the gas path.',[[2.25,'The gas needs a 25 K approach above boiling temperature.']]),
    num('A gas unit exports 40% of its fuel input as electricity. The steam loop recovers 80% of the remainder as heat and converts 25% of that heat to net power. Find combined efficiency in percent.','Efficiency','%',52,.01,'Choose 100 units of fuel as a basis.',[
      t('For 100 MW of fuel input the gas unit exports 40 MW. The steam loop converts part of the remaining 60 MW, adding 60 × 0.80 × 0.25 = 12 MW. Combined efficiency is (40 + 12)/100 = 52%.')],
      'The second loop cannot use energy already exported by the first.'),
    decide('A passive recovery unit meets its stack temperature limit. Gas entering the superheater is at 480 °C. Steam must enter colder than this and leave at 490 °C. With no other heat source, what follows?',[
      ['Increasing the tube area can close the final 10 K.','Even an infinite surface cannot heat the steam above the source inlet.'],['The stack limit is the only constraint.','Meeting an overall balance does not guarantee the local driving temperature.'],['The steam target is infeasible.','The hot end would require heat flow in the wrong direction.']],2,'Pair the two temperatures at the hottest end.',[
      t('The terminal difference is 480 − 490 = −10 K. A passive counterflow superheater cannot meet this demand.')],
      'A different steam condition or an additional higher-temperature source would change the problem.')
  ],
  assignment:assignment('Check a revised steam contract','A simplified recovery plant receives gas at 550 °C with Cg = 24 kW/K. Water enters at 90 °C, boils at 230 °C and leaves at 480 °C. Use assigned enthalpy gains of 600 kJ/kg in the economizer and 2100 kJ/kg through boiling and superheat. Require 20 K minimum pinch, at least 25 K at the hot end and at least 150 °C stack temperature. A customer requests 3.5 kg/s.',
    ['Find both flow ceilings and the hot-end gap.','Show which measured temperature could appear acceptable at the requested flow while a local condition fails.','Repeat the upper-bound analysis if Cg falls 10%, holding temperatures and enthalpy gains fixed.'],
    [t('Pinch allows 24 × 300/2100 ≈ 3.429 kg/s. Stack allows 24 × 400/2700 ≈ 3.556 kg/s. The hot-end gap is 70 K.'),
     t('At 3.5 kg/s the gas loses 3.5(2100)/24 = 306.25 K before the economizer and reaches 243.75 °C. The economizer removes another 3.5(600)/24 = 87.50 K. The stack at 156.25 °C clears its floor and exceeds entering water temperature by 66.25 K. The local gap is just 13.75 K, below the specified 20 K.'),
     t('With 21.6 kW/K, the bounds become about 3.086 and 3.200 kg/s. At that lower capacity rate the evaporator still sets the tighter ceiling. At 3.5 kg/s the predicted gas after boiling would be 550 − 3.5(2100)/21.6 ≈ 209.72 °C, below the 230 °C boiling stream. This is an infeasible trial balance. Report it as an upper bound pending surface-area and flow checks.')]),
  readings:[reading("MIT Unified Engineering · 8.7 Combined Cycles for Power Production","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node67.html",'Connect the topping and bottoming cycles in a single energy ledger.'),reading("MIT Unified Engineering · 18.5 Heat Exchangers","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html",'Match the temperature gaps at the physical ends of a counterflow exchanger.'),reading("MIT Unified Engineering · 8.5 Rankine Power Cycles","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node65.html",'Locate the external heat input in the steam cycle.')]
} satisfies Week
