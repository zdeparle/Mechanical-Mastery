import figures from '../figures/thermo/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Entropy, irreversibility and lost work',
  question:'An insulated valve conserves enthalpy. Why does installing it upstream of a turbine reduce the work the plant could deliver?',
  goals:['Separate entropy carried with heat and mass from entropy generated inside a boundary.','Evaluate an ideal-gas entropy change between two measured states.','Relate lost work to a specified environment.'],
  needs:['Natural logarithms, absolute temperatures and ideal-gas properties.','Control-volume balances and reversible cycles.'],workshop:'09-04',
  onPaper: {
    after:"Use a reversible route to evaluate a property change",
    title:"How much work can an engine extract between two finite blocks?",
    ask:"Two rigid blocks start at 450 K and 288 K. Each has constant heat capacity 5.00 kJ/K. A cyclic engine may exchange heat only with these blocks, which finish at the same temperature. Shaft work is the only transfer across the outer boundary. Find the largest possible work output. Compare the final temperature with direct contact. For a block use dS = C dT/T.",
    steps:[
      {text:"The engine returns to its initial state. At common final temperature T, the combined entropy change of the blocks must be nonnegative. Integrate using absolute temperatures.",
        math:"C\\ln(T/450)+C\\ln(T/288)\\ge0"},
      {text:"A lower final temperature leaves less energy stored and more work outside. The reversible limit has zero generation, so it gives the lowest possible T.",
        math:"T_{\\min}=\\sqrt{450(288)}=360\\ \\mathrm K"},
      {text:"The hot block gives up 450 kJ while the cool block gains 360 kJ. The engine can deliver at most 90 kJ.",
        math:"W_{\\max}=5[(450-360)-(360-288)]=90\\ \\mathrm{kJ}"},
      {text:"Direct contact produces no work. Equal heat capacities then give the arithmetic mean, 369 K."},
    ],
    verify:"Direct contact stores 9 K more in each block than the reversible endpoint. Those two increments account for 2 × 5 × 9 = 90 kJ. If the starting temperatures coincide, the two means coincide and no work is available.",
  },
  sections:[
    s('Account for the direction of a process',
      t('Energy conservation permits heat to flow either way between two objects. Direction follows from the entropy balance. For a closed system, sum heat transfers divided by the absolute temperatures where they cross the boundary. Include a generation term for irreversibility inside.',String.raw`\Delta S=\sum_j\int\frac{\delta Q_j}{T_{b,j}}+S_{\rm gen},\qquad S_{\rm gen}\geq0`),
      t('Use positive heat entering. For a constant boundary temperature the integral reduces to Q/Tb. In a reversible process the generation term vanishes. In a real process the actual heat integral alone generally does not give the entropy change.'),
      t('A system can lose entropy by cooling. Negative entropy generation for a complete accounting is impossible. Expand the boundary to include a hot and cold reservoir and the contact between them to see where their unequal entropy changes appear.')),
    s('Use a reversible route to evaluate a property change',
      t('Specific entropy s is a state property. For a simple compressible substance of fixed composition the equilibrium identity T ds = dh − v dp allows a calculation from enthalpy and pressure. For an ideal gas use dh = cp dT and v = RT/p.'),
      t('Dividing by T gives ds = cp dT/T − R dp/p. Integration with constant cp gives the two logarithmic terms. To write the result in terms of specific volume, substitute p₂/p₁ = (T₂/T₁)(v₁/v₂) and use cp − R = cv. Use absolute temperatures and pressures, with like units in every ratio.',String.raw`s_2-s_1=c_p\ln\frac{T_2}{T_1}-R\ln\frac{p_2}{p_1}=c_v\ln\frac{T_2}{T_1}+R\ln\frac{v_2}{v_1}`),
      t('The identity does not constrain the real transition to be reversible. For a two-phase equilibrium state use saturated entropy values and quality. For a real single phase compare entropy entries from the same table and reference convention.')),
    s('Find the loss inside the chosen boundary',
      t('At steady state with one inlet and one outlet, the outgoing entropy rate minus the incoming rate equals entropy added by heat plus entropy generated. Work carries energy without a direct entropy transfer.',String.raw`\dot S_{\rm gen}=\dot m(s_2-s_1)-\sum_j\frac{\dot Q_j}{T_{b,j}}`),
      t('For a specified uniform environment at T₀ the exergy destruction rate is T₀ times the entropy generation rate. Exergy measures work potential relative to that environment. The lost opportunity appears even though the energy balance still closes.'),
      t('Be explicit about the boundary. A throttle can destroy work potential inside the valve, and an exhaust stream can carry remaining work potential out of the plant. Counting the entire outgoing exergy as internal destruction would hide where a redesign might help.')),
    {title:'How cold could the exhaust be?',steps:[
      {text:'An ideal gas passes steadily through an expander from 800 K and 1600 kPa absolute to 100 kPa absolute. Each kilogram rejects 15 kJ through a 300 K boundary. Use constant cₚ = 1.00 and R = 0.25 kJ/(kg·K). There is one stream and no other heat transfer. Could the gas leave at 375 K?'},
      {text:'Use a one-kilogram basis and absolute temperatures. Heat leaves the gas, so subtracting the signed entropy transfer adds 0.050 kJ/(kg·K) to the stream entropy change.',
        math:'s_{\\rm gen}=\\ln(T_2/800)-0.25\\ln(100/1600)+0.050'},
      {text:'Combine the logarithms. The log is increasing, so exponentiating preserves the direction of the bound.',
        math:'\\ln(T_2/400)\\ge-0.050,\\qquad T_2\\ge400e^{-0.050}\\approx380.49\\ \\mathrm K'},
      {text:'At 375 K the inferred generation is −0.01454 kJ/(kg·K). Recheck the heat loss, pressure readings and gas model before accepting the exhaust temperature.'}
    ]}
  ],
  worked:[
    ex('Connect two reservoirs','A hot reservoir at 500 K transfers 120 kJ directly to a 300 K reservoir. Find the entropy changes and the generation for the insulated combination.',[
      t('The hot reservoir loses 120/500 = 0.240 kJ/K. The cold reservoir gains 120/300 = 0.400 kJ/K.'),
      t('No entropy arrives from outside the combination, so the sum +0.160 kJ/K is generated internally.')],
      'Reversing this heat flow as the only effect would give a negative sum.'),
    ex('Evaluate an ideal-gas valve','An ideal gas passes steadily through an insulated throttle from 400 to 200 kPa absolute with no significant changes in speed or elevation. Take R = 0.287 kJ/(kg·K). Find specific entropy generation.',[
      t('The enthalpy stays constant. The ideal gas therefore leaves at the inlet temperature.'),
      t('The temperature term vanishes even for varying cp because its integration limits coincide. The entropy change is −0.287 ln(200/400) = 0.1989 kJ/(kg·K), all generated in this insulated model.')],
      'The pressure decrease makes the result positive.'),
    ex('Separate exit entropy from generation','A steady stream gains entropy at 0.90 kW/K. It receives 300 kW of heat through a boundary at 400 K. With no other heat transfer, find entropy generation and exergy destruction for T₀ = 300 K.',[
      t('Heat accounts for 300/400 = 0.75 kW/K of the stream gain. The remainder is 0.15 kW/K generated inside.'),
      t('Multiplying by 300 K gives 45 kW destroyed as work potential.')],
      'The energy transferred as heat remains 300 kW.')
  ],
  practice:[
    num('A 450 K reservoir supplies 90 kJ directly to a 300 K reservoir. The pair is isolated from everything else. Find entropy generation.','Entropy generated','kJ/K',.1,.0005,'Add the signed reservoir entropy changes.',[
      t('The colder body gains 0.300 kJ/K while the hotter one loses 0.200 kJ/K. The difference is +0.100 kJ/K.')],
      'The isolated combination can only increase its entropy or remain unchanged.',[[.3,'That counts the receiving reservoir alone.']]),
    num('An ideal gas changes from 300 K and 100 kPa absolute to 400 K and 200 kPa absolute. Use cp = 1.005 and R = 0.287 kJ/(kg·K). Compute Δs.','Specific entropy change','kJ/(kg·K)',1.005*Math.log(400/300)-.287*Math.log(2),.0002,'Subtract the pressure logarithm from the thermal term.',[
      t('Use 1.005 ln(400/300) − 0.287 ln(200/100) = 0.09019 kJ/(kg·K).')],
      'To isolate generation for a closed sample, find the heat transfers and the absolute boundary temperatures at which they occur. Net heat alone may be insufficient.'),
    decide('A closed body cools with an entropy change of −2 J/K. Which statement is justified?',[
      ['The process violates the second law.','The object may export entropy by heat transfer.'],['Internal generation is exactly 2 J/K.','The heat and boundary temperatures have yet to be accounted for.'],['The entropy transfer is needed to find generation.','A negative change of the object alone is compatible with positive generation.']],2,'Is the object an isolated system?',[
      t('For the object, subtract entropy transferred with heat from its entropy change to obtain generation. For an isolated combination, include the receiving surroundings.')],
      'Entropy change and entropy generation have different sign restrictions.'),
    num('An insulated steady device generates 0.120 kW/K of entropy. At reference environment 295 K, find the exergy destruction rate.','Exergy destruction','kW',35.4,.01,'Multiply by the reference temperature in kelvins.',[
      t('The destruction rate is 295 × 0.120 = 35.4 kW.')],
      'The result has units of power.')
  ],
  assignment:assignment('Find the missing entropy transfer','An instrumented steady device admits 2.0 kg/s of a fluid and discharges the same mass flow. The measured increase in specific entropy is 0.15 kJ/(kg·K). It receives 150 kW of heat at a uniform boundary temperature of 400 K. The report lists no other heat interaction. Treat readings as exact and take T₀ = 300 K.',
    ['Evaluate the reported generation rate and interpret its sign.','Suppose a second boundary rejects heat at 300 K. Find the minimum outward heat rate that restores nonnegative generation.','An independent measurement gives 36 kW outward there. Calculate the corrected exergy destruction rate and identify a remaining energy check.'],
    [t('The stream gains 2.0 × 0.15 = 0.300 kW/K. Heat supplies 150/400 = 0.375 kW/K. The inferred −0.075 kW/K generation signals an incomplete or inconsistent record.'),
     t('An outward rate L contributes +L/300 to the inferred generation. At L = 0.075 × 300 = 22.5 kW the inferred generation is exactly zero. This is the lower bound from the entropy inequality. A real device with internal irreversibility would require more heat rejection for those same records.'),
     t('At 36 kW outward the generation is −0.075 + 0.120 = 0.045 kW/K. The associated destruction is 13.5 kW. Verify the net 114 kW heat input against shaft work and stream energy changes to close the first law separately.')]),
  readings:[reading("Engineering thermodynamics · 6.6 The second law of thermodynamics for closed systems","https://pressbooks.bccampus.ca/thermo1/chapter/6-6-the-second-law-entropy-balance-equation-for-closed-systems/",'Separate the entropy change of a closed system from its entropy production.'),reading("Engineering thermodynamics · 6.9 The second law of thermodynamics for open systems","https://pressbooks.bccampus.ca/thermo1/chapter/6-9-the-second-law-of-thermodynamics-for-open-systems/",'Find the signs of entropy flows at open ports.'),reading("MIT 2.813 · Introduction to available work","https://web.mit.edu/2.813/www/ClassSlides2014/Exergy2014.pdf",'Compare destruction inside a device with work potential carried away.')]
} satisfies Week
