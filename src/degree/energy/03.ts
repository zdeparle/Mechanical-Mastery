import figures from '../figures/energy/03'
import {withWords} from '../unitWords'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Exergy and the cost of irreversibility',
  question:'A plant discards equal rates of heat through a warm water pipe and a hot exhaust stack. Which stream offers more opportunity to recover work?',
  goals:['Define a reference environment and calculate physical flow exergy.','Locate destroyed work potential from entropy generation.','Distinguish heat from a reservoir from heat recovered as a stream cools.'],
  needs:['Entropy balance for a steady control volume.','Absolute temperature, specific heat and enthalpy.'],workshop:'09-04',
  onPaper: {
    after:"Follow the source temperature as it falls",
    title:"Does the evaporator have to follow the falling temperature?",
    ask:"A steady refrigerator cools a liquid stream from 300 K to 250 K at ambient pressure. Its heat capacity rate is 2.00 kW/K. The surroundings at 300 K receive all rejected heat. Could 15.0 kW of shaft power suffice in principle? Compare ideal stages tracking the liquid temperature with a single evaporator held at 250 K. Neglect speed and height changes. Use limiting reversible cycles and no phase change of the liquid.",
    steps:[
      {text:"The liquid loses 100 kW of enthalpy. With evaporator temperatures following the stream, heat can cross at an arbitrarily small temperature difference. In that limit the minimum work equals the stream’s exergy increase.",
        math:"\\dot W_{\\min}=2[(250-300)-300\\ln(250/300)]\\approx9.39\\ \\mathrm{kW}"},
      {text:"A single 250 K evaporator receives the full 100 kW there. To expel at least the same entropy at 300 K the cycle must reject at least 300/250 times that heat rate. The difference comes from the shaft.",
        math:"\\dot W_{\\rm fixed}\\ge100(300/250-1)=20.0\\ \\mathrm{kW}"},
      {text:"The 15.0 kW budget permits ideal staging and rules out the fixed evaporator. Heat transfer across the temperature gap between the stream and the fixed evaporator destroys work potential."},
    ],
    verify:"The fixed evaporator receives 100/250 = 0.400 kW/K of entropy while the liquid loses about 0.36464 kW/K. Multiplying the difference by 300 K gives 10.61 kW of destruction, the gap between the two limits.",
  },
  sections:[
    s('Choose a reference environment',
      t('A tank of water at room temperature contains internal energy. Its temperature alone gives no way to drive a heat engine rejecting to that same room. Exergy measures the maximum useful work as a system reaches equilibrium with a specified environment through ideal reversible processes.'),
      t('Consider a steady stream brought to environmental pressure p₀ and temperature T₀ without a change of chemical composition. The thermal and mechanical part of its specific flow exergy combines an enthalpy difference with the entropy carried to the environment.',String.raw`b=(h-h_0)-T_0(s-s_0)+\frac{V^2}{2}+gz`),
      t('Use consistent specific energy units for every term and define a reference height. A complete fuel calculation would also need chemical exergy. A heating value is an energy measure and cannot automatically replace that input.')),
    s('Keep losses and destruction distinct',
      t('Consider steady operation, one environmental reference and heat entering through fixed boundary temperatures Tk. Count shaft work positive outward. The first law combined with T₀ times the entropy balance gives the exergy balance.',String.raw`\sum_{\rm in}\dot m b+\sum_k\left(1-\frac{T_0}{T_k}\right)\dot Q_k=\sum_{\rm out}\dot m b+\dot W+\dot B_{\rm dest}`),
      t('Irreversibility destroys work potential at a rate proportional to generated entropy. This term cannot be negative. Heat dumped to an environment at T₀ carries no exergy across that boundary. A warm stream leaving a device can still carry exergy away.',String.raw`\dot B_{\rm dest}=T_0\dot S_{\rm gen}\geq 0`),
      t('Moving the control surface to include final cooling may turn an outgoing stream term into additional destruction. Name the boundary before ranking the sources of lost work.')),
    {title:'What is destroyed when two streams mix?',steps:[
      {text:'An insulated steady mixer combines the same incompressible oil at 480 and 300 K. Heat capacity rates are 1.5 and 3.0 kW/K respectively. Use constant properties, equal pressures at the environmental pressure, no work and negligible speed and height changes. The environment is at 300 K.'},
      {text:'The energy balance gives a common outlet of 360 K. Treat the outlet as the sum of both heat capacity rates at that temperature to compute the entropy change.',
        math:'\\dot S_{\\rm gen}=1.5\\ln(360/480)+3.0\\ln(360/300)\\approx0.11544\\ \\mathrm{kW/K}'},
      {text:'This destroys 34.63 kW of work potential. Check by evaluating the thermal exergy rate of each stream with heat capacity rate C.',
        math:'\\dot B=C[(T-300)-300\\ln(T/300)]'},
      {text:'The inlets bring 58.50 kW combined. The outlet still carries 23.87 kW. The difference matches the destruction. A downstream recovery proposal can target the remaining work potential only.'}
    ]},
    s('Follow the source temperature as it falls',
      t('A reservoir can supply heat at fixed temperature. A finite stream generally cannot. For an incompressible liquid with constant cp, negligible pressure change and no speed or elevation change, integrate dh = cp dT and ds = cp dT/T.'),
      t('Between inlet temperature T₁ and lower outlet temperature T₂, both above T₀, the decrease in flow exergy is the most work that ideal recovery with the environment could yield.',String.raw`\dot B_1-\dot B_2=\dot m c_p\left[(T_1-T_2)-T_0\ln(T_1/T_2)\right]`),
      t('Using the entire energy change at the inlet temperature overstates this limit. The last kilojoule comes from the coolest part of the stream.'))
  ],
  worked:[
    ex('Compare two heat supplies','Two ideal reservoirs each supply 200 kW. One is at 360 K and one at 600 K. The environment is 300 K. Compare exergy rates.',[
      t('For the lower source use 200(1 − 300/360) = 33.33 kW.'),
      t('For the higher source use 200(1 − 300/600) = 100 kW. The second offers three times the ideal work potential.')],
      'Both sources still transfer the same energy per second.'),
    ex('Audit an industrial heater','A steady electric heater receives 12 kW as work and transfers 12 kW through a 400 K surface. All other surfaces are insulated. At T₀ = 300 K, find exergy destruction and check it independently from entropy generation.',[
      t('Work enters with its full 12 kW of exergy. The useful heat carries out 12(1 − 300/400) = 3 kW of exergy.'),
      t('Destruction is 9 kW. Independently the entropy balance gives 12/400 = 0.030 kW/K generated. Multiply by 300 K to recover 9 kW.')],
      'Complete conversion of input energy into useful heat can coexist with large destruction of work potential.'),
    ex('Cool a finite liquid stream','A liquid stream with heat capacity rate 2 kW/K cools from 450 to 350 K. Assume constant pressure and heat capacity, with negligible kinetic and potential energy changes. At T₀ = 300 K, compare the heat released with the maximum recoverable work rate.',[
      t('Thermal energy removed is 2 × 100 = 200 kW. The entropy carried by the liquid decreases at 2 ln(450/350) ≈ 0.50263 kW/K. Reversible recovery must reject 300(0.50263) ≈ 150.79 kW to the environment to carry that entropy away.'),
      t('The exergy decrease is 200 − 300 × 0.50263 ≈ 49.21 kW.')],
      'Treating all heat as available at 450 K would give 66.67 kW.')
  ],
  practice:[
    num('A source at 450 K supplies 150 kW across a boundary at that temperature. With T₀ = 300 K find the exergy supplied by heat.','Exergy rate','kW',50,.01,'Multiply by the reversible work fraction.',[
      t('The work fraction is 1 − 300/450 = 1/3. The supplied exergy rate is 50 kW.')],
      'The other 100 kW would be rejected in the ideal heat engine.',[[150,'Heat at finite temperature carries less exergy than its energy content.']]),
    withWords(num('A component generates entropy at 60 W/K with surroundings at 300 K. Find the destroyed exergy rate in kilowatts.','Destruction','kW',18,.002,'Use the environmental temperature.',[
      t('300 K × 60 W/K is 18,000 W = 18 kW.')],
      'Both entropy generation and exergy destruction must be nonnegative.')),
    num('Relative to the same-composition environmental state, a flow has h − h₀ = 210 kJ/kg and s − s₀ = 0.50 kJ/(kg·K). Neglect speed and elevation and take T₀ = 300 K. Find the specific physical exergy.','Specific exergy','kJ/kg',60,.01,'Subtract T₀ times the entropy difference.',[
      t('The entropy term is 150 kJ/kg. The remainder is 60 kJ/kg.')],
      'At 1 kg/s this would carry 60 kW of physical exergy.'),
    decide('Exhaust leaves an adiabatic turbine above ambient with a physical exergy flow rate of 35 kW. How does this 35 kW enter the turbine balance?',[
      ['35 kW of exergy destruction.','An outgoing stream can be used in a downstream process.'],['A 35 kW outgoing stream term.','The destruction term must be inferred separately from imbalance or entropy generation.'],['No exhaust exergy term.','Mass crosses the control volume with its own work potential.']],1,'Trace what actually passes the chosen boundary.',[
      t('For one steady adiabatic stream, destruction equals the inlet exergy rate less outgoing exergy and net shaft power.')],
      'A heat recovery unit downstream could make use of part of that 35 kW.')
  ],
  assignment:assignment('Locate the avoidable loss','Two streams exchange heat in an insulated unit with no work. A hot liquid of capacity rate 3 kW/K cools from 460 to 380 K. A cold liquid of capacity rate 4 kW/K warms from 300 to 360 K. Both have constant specific heat and negligible pressure loss. T₀ = 300 K.',
    ['Close the energy balance. Compute total entropy generation and exergy destruction.','Calculate both stream exergy changes and check their sum independently.','Specify a change that could reduce destruction and explain whether increasing area alone could do it with every end state fixed.'],
    [t('Both sides account for 240 kW. Generated entropy is 3 ln(380/460) + 4 ln(360/300) ≈ 0.1561 kW/K. At 300 K this destroys about 46.84 kW.'),
     t('Hot-side exergy release is 240 − 900 ln(460/380) ≈ 68.05 kW. The cold side gains 240 − 1200 ln(360/300) ≈ 21.21 kW. The difference agrees to rounding.'),
     t('The hot stream loses 68.05 kW of work potential, of which the cold stream gains only 21.21 kW. The remaining 46.84 kW is destroyed inside the insulated unit. With no other boundary exchange, the two stream entropy changes fix that destruction. Changing area alone with those quantities fixed cannot alter the balance. Revisit the temperature levels, match streams more closely or investigate work recovery with changed boundary interactions.')]),
  readings:[reading("MIT Unified Engineering · 6.5 Irreversibility, Entropy Changes, and Lost Work","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node48.html",'Connect entropy generation with lost work relative to the environment.'),reading("MIT Unified Engineering · 6.7 Examples of Lost Work in Engineering Processes","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node50.html",'Compare control surfaces when separating exported exergy from destruction.'),reading("MIT Unified Engineering · 5.4 Entropy Changes in an Ideal Gas","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node40.html",'Check the entropy change of a gas when both temperature and pressure vary.')]
} satisfies Week
