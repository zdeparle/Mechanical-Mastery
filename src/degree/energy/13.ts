import figures from '../figures/energy/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Network losses, pumping and plant optimization',
  question:'If the plant supplies the same heat with half the water flow, when will electrical pumping demand fall to one eighth?',
  goals:['Relate the required circulation rate to the useful supply and return temperatures.','Find pump power at an operating point and examine the cubic scaling assumption.','Select an operating condition after counting pipe losses and heat-source performance.'],
  needs:['Continuity and mechanical energy balance for incompressible flow.','Heat exchanger duties and coefficients of performance.'],workshop:'10-04',
  sections:[
    s('Follow the heat to the customer',
      t('At a steady heating station, water flows in at Ts and returns at Tr. If variations in specific heat, pressure effects and motion energies are small, the enthalpy decrease sets the heat delivery. Use the temperatures measured at the customer.',String.raw`\dot Q_u=\dot m c_p(T_s-T_r),\qquad \dot V=\dot m/\rho`),
      t('A small temperature drop calls for more flow at fixed useful load. Before changing a pump, inspect bypasses and terminal exchangers. A bypass can send hot supply water straight into the return without delivering much heat.'),
      t('Heat lost en route raises the required source duty. For a line with roughly uniform surroundings, an overall conductance times a representative water-to-ambient difference gives a first estimate. Sum supply and return losses. State whether any pump heat is recovered.')),
    {title:'Where did the extra return flow come from?',steps:[
      {text:'Water enters a terminal at 70 °C and leaves at 45 °C while delivering 300 kW. A bypass sends some 70 °C supply directly into the return, which reaches the plant at 55 °C. Use density 1 kg/L and constant specific heat 4 kJ/(kg·K). Neglect heat loss along the lines and pump heating.'},
      {text:'The same useful heat appears in two balances. The terminal has a larger temperature drop than the whole loop. Using each drop with its own flow exposes the bypass.',
        math:'\\dot m_t=\\frac{300}{4(70-45)}=3,\\qquad \\dot m_{\\rm total}=\\frac{300}{4(70-55)}=5\\quad(\\mathrm{kg/s})'},
      {text:'Mixing 3 kg/s at 45 °C with 2 kg/s at 70 °C returns exactly 55 °C. Suppose pressure demand in kPa is 50 + 2q² at q L/s and wire-to-water efficiency is 0.625.',
        math:'P_e=\\frac{(50+2q^2)(q/1000)}{0.625}\\quad(\\mathrm{kW})'},
      {text:'If the terminal keeps its original flow and the pump can slow, closing the bypass lowers modeled input from 0.80 to 0.326 kW. Check minimum equipment flow before crediting the saving.'}
    ]},
    s('Separate fixed pressure from flow resistance',
      t('For one hydraulic path, approximate dynamic losses by K times volume flow squared over a limited turbulent range. A controller may also maintain a fixed pressure differential at a remote valve. In a fully flooded, constant-density closed loop, elevation gain on one leg cancels the descent on the other.'),
      t('Multiply total pressure rise in Pa by flow in m³/s for hydraulic watts. Divide by combined pump, motor and drive efficiency to obtain electrical input.',String.raw`P_e=\frac{\Delta p\,\dot V}{\eta},\qquad \Delta p=\Delta p_0+K\dot V^2`),
      t('If Δp₀ is negligible, K stays fixed and efficiency is unchanged, input scales as the cube of flow. A fixed differential, a valve movement or a shift away from best efficiency changes the exponent. A fixed-speed pump can move to a very different point than a variable-speed unit.')),
    s('Choose the lowest total input that meets the load',
      t('A hotter supply may increase the useful temperature drop and reduce pumping. It can also increase line losses and reduce heat pump COP by requiring a higher delivery temperature. Compare feasible options at the same customer duty.',String.raw`P_{\rm site}=\frac{\dot Q_u+\dot Q_{\rm loss}}{{\rm COP}_H}+P_e+P_{\rm other}`),
      t('This expression ignores the useful contribution of pump dissipation to the heating loop. If it is significant, credit the recoverable portion once when computing the required source output.'),
      t('A temperature program must satisfy every station. Check terminal approach, available branch pressure, minimum stable source flow and equipment operating limits before ranking energy use. Recalculate at part load with the actual control rule.'))
  ],
  worked:[
    ex('Explain a large meter reading','A customer needs 420 kW. Use cp = 4.2 kJ/(kg K) and density 1000 kg/m³. Compare required flow for 10 K and 5 K water temperature drops. If resistance is purely quadratic and efficiency is unchanged, how does pump input change?',[
      t('For 10 K, mass flow is 420/(4.2 × 10) = 10 kg/s. Volume flow is 0.010 m³/s or 10 L/s.'),
      t('At 5 K the required volume flow is 20 L/s. A purely quadratic resistance now requires four times the pressure difference.')],
      'The thermal duty stays fixed. At half the temperature drop, double the flow and four times the pressure difference require eight times the pump input at fixed efficiency.'),
    ex('Retain the terminal differential','At 20 L/s a circuit needs 120 kPa for friction plus a fixed 40 kPa across its terminal. Assume line friction scales with flow squared. Reduce flow to 10 L/s at unchanged efficiency 0.70. Compare pump input at the two flows.',[
      t('Friction drops to 120/4 = 30 kPa. Total pressure decreases from 160 to 70 kPa.'),
      t('Inputs are 160 × 0.020/0.70 ≈ 4.57 kW and 70 × 0.010/0.70 = 1.00 kW.')],
      'The ratio is 0.21875, higher than the pure friction prediction of 0.125.'),
    ex('Find a misleading pump optimum','A building needs 500 kW. Scheme A loses 20 kW and has COP 4.0 with 12 kW pumping. B loses 40 kW with COP 3.6 and needs 4 kW pumping. Neglect pump heat.',[
      t('A uses (500 + 20)/4 + 12 = 142 kW. B uses (500 + 40)/3.6 + 4 = 154 kW.'),
      t('B saves 8 kW of pumping but adds 20 kW of heat-source input. A saves 12 kW overall.')],
      'Equal useful heat is the common basis. Comparing only the pump meters reverses the decision.')
  ],
  practice:[
    num('A heating station delivers 630 kW at a 10 K water temperature drop. Use cp = 4.2 kJ/(kg K). Find mass flow.','Water flow','kg/s',15,.001,'Divide thermal power by the enthalpy change per kilogram.',[
      t('Each kilogram gives up 42 kJ. Delivering 630 kJ/s requires 15 kg/s.')],
      'The computed rate gives 630 kW when multiplied by the temperature drop and specific heat.'),
    num('A pump drives 20 L/s against 175 kPa at combined efficiency 0.70. Find electrical input.','Electrical power','kW',5,.001,'Convert the flow to cubic meters per second before using kPa.',[
      t('Hydraulic output is 175 × 0.020 = 3.5 kW. Electrical demand is 3.5/0.70 = 5 kW.')],
      'Motor input must exceed hydraulic output at this efficiency.',[[3.5,'The water receives only the hydraulic part of motor input.']]),
    num('A variable-speed pump serves a purely quadratic network with constant combined efficiency. What percentage of input power is saved by halving flow?','Power saved','%',87.5,.01,'Find the fraction remaining before calculating savings.',[
      t('Power scales with flow cubed. The remaining fraction is 1/8. The fraction saved is 1 − 1/8 = 0.875, or 87.5%.')],
      'This estimate requires no fixed differential.',[[12.5,'This is the percentage still used.']]),
    decide('A tall building has a filled closed water circuit of nearly constant density. A report adds the entire elevation gain to the pump head for every circuit traversal. How should this term be reviewed?',[
      ['Add elevation gain twice for the two risers.','One leg descends.'],['Evaluate local pressure despite zero net elevation.','The water returns to its starting elevation while local pressures can vary greatly.'],['Ignore all pressure changes in both vertical legs.','Friction and local static pressure differences remain.']],1,'Trace a complete path back to its starting point.',[
      t('Potential energy is unchanged over a complete circuit. Include friction, equipment drops and required valve differentials. Verify local pressures separately.')],
      'The result would differ for transfer between open reservoirs at different elevations.')
  ],
  assignment:assignment('Review a proposed supply reset','A district customer needs 840 kW. Scheme A achieves 10 K at the customer and loses 24 kW in the lines. B achieves 15 K and loses 48 kW. Use cp = 4.2 kJ/(kg K), density 1000 kg/m³, and combined pump efficiency 0.75. Line friction is 180 kPa at 20 L/s and scales quadratically. Maintain 45 kPa across the terminal. Heating COP is 4.0 for A and 3.8 for B. Neglect pump heat.',
    ['Find both flows, head requirements in pressure units and pump inputs.','Choose a scheme by site electricity and find the COP needed for B to break even.','Name a field measurement that challenges the assumed temperature program.'],
    [t('Flows are 20 and 13.333 L/s. A requires 225 kPa. B requires 45 + 180(2/3)² = 125 kPa. Pump inputs are 6.000 and about 2.222 kW.'),
     t('Total A input is 864/4 + 6 = 222 kW. B uses 888/3.8 + 2.222 ≈ 235.91 kW. Choose A. At fixed flow and losses B must satisfy 888/COP + 2.222… = 222 kW. The tie is at COP ≈ 4.040445. At 4.04 the rounded setting still draws about 222.024 kW.'),
     t('Measure both terminal temperatures and branch flow simultaneously at the required load. If the exchanger cannot sustain the proposed 15 K drop, B must be recalculated even before the electrical comparison.')]),
  readings:[reading("US Department of Energy · Improving pumping system performance","https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf",'Look for restrictions on applying affinity laws to a complete pump system.'),reading("MIT Unified Engineering · 18.5 Heat Exchangers","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html",'Check heat transfer and approach temperatures at a terminal.'),reading("MIT Unified Engineering · 2.5 Control volume form of the conservation laws","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node19.html",'Identify which heat transfers belong to a loop balance.')]
} satisfies Week
