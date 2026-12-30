import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Energy conversion and thermal systems · Midterm A', minutes:100,
  description:'Interpret a generator duty record and check fuel, work potential, component efficiencies and heat recovery against independent balances.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A generator is rated at 400 kW net. During a ten-hour record, gross generation is 390 kW for three hours and 180 kW for five hours. The generator is off for two hours. On-site auxiliaries consume 20 kW during each running hour and draw 4 kW from the grid in each off hour. Find net exported energy as a percentage of rated net energy over the whole record.',
      label:'Net energy fraction', unit:'%', value:47.55, abs:0.005,
      slips:[
        {value:47.75,feedback:'This omits the imported energy used during the off interval. The boundary counts net exchange over all ten hours.'},
        {value:51.75,feedback:'Gross generator output does not include the auxiliary draws on either side of shutdown.'},
      ],
      hint:'Account for exported and imported energy on the same side of the meter.',
      solution:[
        {text:'Combine the three signed intervals.',math:String.raw`E=(390-20)3+(180-20)5-4(2)=1902\ \mathrm{kW\,h}`},
        {text:'Normalize by the complete rated interval.',math:'\\frac{E}{P_{\\rm rated}\\,\\Delta t}=\\frac{1902}{400(10)}=0.4755=47.55\\%'},
      ],
      check:'The signed mean export is 190.2 kW, slightly below half the net rating.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A paper combustion ledger assumes complete oxidation of ethane with dry air containing 3.76 mol N₂ per mol O₂. Dry products contain 2 mol CO₂ and 0.70 mol O₂ per mol ethane. Ignore other products except water and inert nitrogen. Find the dry exhaust oxygen percentage by moles.',
      label:'Dry oxygen content', unit:'%', value:100*.7/(2+.7+4.2*3.76), abs:0.005,
      slips:[
        {value:100*.7/(2+.7+4.2*3.76+3),feedback:'This includes the three moles of water. The analyzer is specified on a dry basis.'},
        {value:20,feedback:'This ratio compares excess oxygen with stoichiometric demand. The exhaust fraction uses total dry products.'},
      ],
      hint:'Use hydrogen balance to find water, then oxygen balance to determine the nitrogen carried with the air.',
      solution:[
        {text:'Balance a mole of ethane on the wet basis first. Its six hydrogen atoms require three water molecules per fuel molecule. Those three oxygen atoms join four more in the carbon dioxide.',math:String.raw`\mathrm{C_2H_6}+\tfrac72\mathrm{O_2}\longrightarrow2\mathrm{CO_2}+3\mathrm{H_2O}`},
        {text:'One mole of ethane forms two CO₂ and three H₂O, consuming 3.5 mol O₂.',math:String.raw`n_{O_2,\rm in}=3.5+0.70=4.20,\qquad n_{N_2}=3.76(4.20)=15.792`},
        {text:'Exclude water from the product total.',math:'y_{O_2,\\rm dry}=\\frac{0.70}{2+0.70+15.792}\\approx3.785\\%'},
      ],
      check:'The remaining dry components are carbon dioxide and nitrogen. Their mole counts sum with oxygen to 18.492 mol.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A hot liquid at constant heat capacity cools from 500 K to 350 K in an environment at 300 K. An analyst estimates recoverable work by multiplying all released heat by the Carnot factor evaluated at 500 K. Ignore pressure changes and kinetic and potential energy. How should that estimate be interpreted?',
      correct:3,
      options:[
        {text:'Exact. The inlet state sets the work fraction throughout a reversible process.',feedback:'Even reversible recovery draws later heat from a colder source with smaller work fraction.'},
        {text:'An underestimate. The temperature gap increases as the source cools.',feedback:'The source approaches the environment, so its temperature difference decreases.'},
        {text:'Exact. Constant heat capacity keeps the recoverable work fraction fixed.',feedback:'Constant heat capacity fixes the heat per degree, while the work fraction still varies.'},
        {text:'An overestimate. The recoverable work fraction falls as the source cools.',feedback:'Integrating the varying Carnot factor gives a smaller reversible work than using the inlet value everywhere.'},
      ],
      hint:'Compare the available work per joule at the hot and cold ends.',
      solution:[
        {text:'Use the local factor for an incremental heat transfer.',math:String.raw`W_{\max}=mc_p\int_{350}^{500}(1-300/T)\,dT`},
        {text:'The integrand is strictly below its 500 K value throughout the interior. The inlet-factor rectangle exceeds the integral.'},
      ],
      check:'Bounding the integral with the two end factors provides a quick check before evaluating the logarithm.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'At steady flow a turbine rotor takes in 5 kg/s at radius 0.16 m with absolute swirl +95 m/s. The stream exits at radius 0.10 m with absolute swirl −15 m/s. Neglect other torques on the fluid. Positive swirl is in the shaft rotation direction. Find the signed torque the fluid exerts on the rotor.',
      label:'Shaft torque', unit:'N·m', value:83.5, abs:0.02,
      slips:[
        {value:-83.5,feedback:'This is the torque exerted on the fluid. The rotor receives the opposite action.'},
        {value:68.5,feedback:'The outflow swirl is negative relative to the selected shaft direction. Retain that sign.'},
      ],
      hint:'Compute angular momentum leaving minus entering for the fluid first.',
      solution:[
        {text:'Use the shaft axis for moments. A kilogram crossing the rotor carries angular momentum r times its absolute tangential speed, with the swirl sign retained. For a steady fluid control volume the applied torque equals outgoing flux minus incoming flux.',math:String.raw`\tau_{\rm on\ fluid}=\dot m\big[(rV_\theta)_{\rm out}-(rV_\theta)_{\rm in}\big]`},
        {text:'Apply the steady angular momentum equation.',math:String.raw`\tau_{\rm fluid}=5[0.10(-15)-0.16(95)]=-83.5\ \mathrm{N\,m}`},
        {text:'Reverse the interaction for the shaft.',math:String.raw`\tau_{\rm rotor}=+83.5\ \mathrm{N\,m}`},
      ],
      check:'The outflow has crossed through zero swirl. Extracted angular momentum exceeds the positive inlet flux alone.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A simple gas turbine has compressor inlet 310 K and ideal compressor outlet 550 K. Compressor isentropic efficiency is 0.80. Turbine inlet is 1250 K and its ideal outlet is 790 K with turbine efficiency 0.90. Use the same mass through both machines, constant cₚ = 1.05 kJ/(kg·K), steady adiabatic compression and expansion, negligible speed and elevation changes, and no other shaft loads. Find net specific shaft work out.',
      label:'Net shaft work', unit:'kJ/kg', value:119.7, abs:0.05,
      slips:[
        {value:182.7,feedback:'The compressor requires a larger rise than the ideal one. Account for compressor inefficiency.'},
        {value:168,feedback:'This uses the full ideal turbine temperature drop with actual compressor work. The turbine delivers a smaller drop.'},
      ],
      hint:'Use one efficiency as ideal input over actual input, and the other as actual output over ideal output.',
      solution:[
        {text:'Use positive temperature rises for compressor demand and positive drops for turbine output. Irreversibility increases the required input and reduces the available output. That puts the ideal quantity on opposite sides of the two ratios.',math:String.raw`\eta_c=\frac{\Delta T_{c,s}}{\Delta T_c},\qquad \eta_t=\frac{\Delta T_t}{\Delta T_{t,s}}`},
        {text:'Compute the two actual temperature changes.',math:String.raw`\Delta T_c=(550-310)/0.8=300\ \mathrm K,\quad \Delta T_t=0.9(1250-790)=414\ \mathrm K`},
        {text:'Deduct compressor demand from turbine output.',math:String.raw`w_{\rm net}=1.05(414-300)=119.7\ \mathrm{kJ/kg}`},
      ],
      check:'The compressor outlet is 610 K and turbine outlet is 836 K. The heat-addition and rejection difference gives the same net work in this simple cycle.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'In a steady reheat cycle, all steam leaving the first turbine passes through an externally heated reheater before the second turbine. The reheater exchanges no shaft work and changes in speed and elevation are negligible. An analyst credits both turbine outputs but divides net work by boiler heat alone. Which correction gives cycle thermal efficiency?',
      correct:1,
      options:[
        {text:'Deduct the reheater input from the second turbine work.',feedback:'Heat supplied to the cycle belongs in the total heat-input balance. It is not a shaft load.'},
        {text:'Include the reheater enthalpy rise as additional supplied heat.',feedback:'Both external heat additions support the reported net cycle work.'},
        {text:'Ignore the reheater if its outlet temperature equals the main steam temperature.',feedback:'A temperature restored after expansion still requires an enthalpy increase.'},
        {text:'Add the condenser heat rejection to boiler input.',feedback:'The rejected energy crosses the boundary outward. It is an independent check on the balance.'},
      ],
      hint:'Trace every heat transfer into the working fluid before writing the ratio.',
      solution:[
        {text:'On the common mass basis there are two external heat inputs.',math:String.raw`q_{\rm in}=(h_{\rm main}-h_{\rm feed})+(h_{\rm reheat,out}-h_{\rm reheat,in})`},
        {text:'Use the output of both stages minus pump work in the numerator.',math:String.raw`\eta=(w_{t1}+w_{t2}-w_p)/q_{\rm in}`},
      ],
      check:'The independent first-law check is that total heat added minus heat rejected equals net work.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A counterflow recovery unit receives gas at 480 °C with heat capacity rate 20 kW/K. The hot section through superheating and evaporation adds 1900 kJ/kg of steam. A downstream economizer adds 700 kJ/kg. The minimum gas temperature leaving the hot section is 235 °C and the minimum stack temperature is 175 °C. Other approaches have been checked. Find the maximum steam rate allowed by both limits, neglecting losses.',
      label:'Steam rate', unit:'kg/s', value:20*(480-175)/2600, abs:0.002,
      slips:[
        {value:20*(480-235)/1900,feedback:'This respects the hot-section constraint but leaves insufficient gas temperature after the economizer.'},
        {value:20*(480-175)/1900,feedback:'The full gas cooling interval must supply the economizer as well as the hot section.'},
      ],
      hint:'Write a separate heat balance to each gas-temperature checkpoint.',
      solution:[
        {text:'Follow the gas from its inlet to each temperature limit. The first stretch supplies 1900 kJ per kilogram of steam. The full path supplies 2600 kJ to that same kilogram. Each path has a different heat budget.',math:String.raw`\dot m\ \Delta h_{\rm path}\ \le\ \dot C_g(T_{\rm in}-T_{\min,\rm path})`},
        {text:'Evaluate both upper bounds using consistent gas paths.',math:String.raw`\dot m_h\le20(480-235)/1900=2.579,\quad \dot m_s\le20(480-175)/2600=2.346`},
        {text:'The stack bound is tighter. At 2.346 kg/s the gas leaves the hot section at about 257.1 °C, still above its minimum.'},
      ],
      check:'The economizer then extracts about 1642 kW, reducing the gas temperature by about 82.1 K to 175 °C.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two days have identical sorted hourly heating demands. A thermal store begins each day empty and can be charged only during four specified low-price hours. What conclusion is justified from the load-duration curves alone?',
      correct:0,
      options:[
        {text:'Equal peaks and totals permit different amounts of storage shifting.',feedback:'Sorting preserves the hourly values while discarding their sequence relative to charge opportunities.'},
        {text:'The same storage schedule is feasible on both days.',feedback:'A peak before the first charging opportunity may be impossible to cover from an empty store.'},
        {text:'Equal duration curves imply equal demand in each low-price hour.',feedback:'Clock labels have been lost in the sorting operation.'},
        {text:'Higher first-hour demand implies greater daily demand.',feedback:'Reordering the same multiset changes early demand without changing the sum.'},
      ],
      hint:'List the information discarded when values are sorted from highest to lowest.',
      solution:[
        {text:'Summing all hourly values and taking their maximum do not depend on sequence.'},
        {text:'The state of a store depends on preceding charge and discharge. Recover the chronological profile before claiming a feasible dispatch.'},
      ],
      check:'With unrestricted external supply and a constant per-unit energy price, duration data can suffice for some energy-only comparisons.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A boiler delivers 4.2 MW of useful heat while consuming 0.10 kg/s of fuel. The supplied lower and higher heating values are 46 and 51 MJ/kg respectively. Report the efficiency on the higher-heating-value basis as a percentage.',
      label:'HHV efficiency', unit:'%', value:420/5.1, abs:0.01,
      slips:[
        {value:420/4.6,feedback:'This is the efficiency on the lower-heating-value basis.'},
        {value:100*5.1/4.2,feedback:'The input-to-output ratio is the reciprocal of the efficiency definition.'},
      ],
      hint:'Express the stated fuel rate as a power using the selected heating value.',
      solution:[
        {text:'Compute the input with the higher value.',math:String.raw`\dot Q_{\rm HHV}=0.10(51)=5.1\ \mathrm{MW}`},
        {text:'Divide useful output by fuel input.',math:'\\eta_{\\rm HHV}=\\frac{4.2}{5.1}\\approx82.35\\%'},
      ],
      check:'Using the lower denominator gives about 91.30% for exactly the same plant. State the heating-value basis with the number.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A steady insulated mixer combines two streams. The entering entropy flow rates are 1.8 and 2.6 kW/K. The exiting entropy flow is 4.56 kW/K. Find the rate of exergy destruction for a 295 K reference environment. There are no other flows.',
      label:'Destroyed work potential', unit:'kW', value:47.2, abs:0.01,
      slips:[
        {value:0.16,feedback:'This is entropy generation in kW/K. Convert it to destroyed work potential with the environmental temperature.'},
        {value:-47.2,feedback:'Entropy generation is the outlet excess over inlet for an insulated steady control volume. Destruction is nonnegative.'},
      ],
      hint:'First close the steady entropy ledger. Then convert the generated entropy into lost work potential.',
      solution:[
        {text:'No entropy is transferred by heat in this insulated mixer.',math:String.raw`\dot S_{\rm gen}=4.56-1.8-2.6=0.16\ \mathrm{kW/K}`},
        {text:'Use the reference temperature.',math:String.raw`\dot X_d=T_0\dot S_{\rm gen}=295(0.16)=47.2\ \mathrm{kW}`},
      ],
      check:'The unit is power. Energy remains conserved even while available work decreases.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An ideal simple Brayton cycle has constant specific heats, isentropic compression and expansion, equal compressor and turbine pressure ratios and no pressure losses. Hold the compressor and turbine inlet temperatures at 400 and 900 K. Increase the compressor temperature ratio x = T₂/T₁ from 1.50 to 1.80. What happens to ideal net specific work and ideal thermal efficiency?',
      correct:2,
      options:[
        {text:'Net work and thermal efficiency both increase.',feedback:'Turbine output increases, but the extra compressor work exceeds the extra turbine output.'},
        {text:'Net work increases and thermal efficiency decreases.',feedback:'The higher compression ratio cuts the heat supplied per kilogram by a larger fraction than the fall in net work.'},
        {text:'Net work decreases and thermal efficiency increases.',feedback:'Net work divided by specific heat falls from 100 to 80 K. The required heat input on the same basis falls from 300 to 180 K.'},
        {text:'Net work and thermal efficiency both decrease.',feedback:'Net work does fall. Its denominator in the efficiency ratio falls proportionally more, so efficiency rises.'},
      ],
      hint:'Find both outlet temperatures at each ratio. Compare the turbine drop minus the compressor rise, then divide this difference by the heating rise.',
      solution:[
        {text:'At equal pressure ratios the two isentropic temperature ratios are reciprocal in the flow direction. At x = 1.50 the outlet temperatures are 600 and 600 K. At x = 1.80 they are 720 and 500 K.',math:String.raw`T_2=400x,\qquad T_4=900/x`},
        {text:'Subtract the compressor work and compare the net result with heat input.',math:String.raw`\frac{w_{\rm net}}{c_p}=(900-T_4)-(T_2-400),\qquad\eta=\frac{w_{\rm net}/c_p}{900-T_2}`},
        {text:'Net work per unit specific heat falls from 100 to 80 K. Efficiency rises from 100/300 to 80/180, or about 33.3% to 44.4%.'},
      ],
      check:'The ideal identity η = 1 − 1/x gives the same efficiencies. Actual work at these settings would require component performance data.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An open feedwater heater mixes pumped condensate at 260 kJ/kg with turbine bleed steam at 2810 kJ/kg. A meter on the condensate inlet alone reads 6.50 kg/s. The mixed outlet leaves at 860 kJ/kg. No other streams enter or leave. Assume steady adiabatic mixing with no shaft work and negligible changes of kinetic and potential energy. How much steam is extracted from the turbine each second?',
      label:'Bleed steam flow', unit:'kg/s', value:2, abs:0.005,
      slips:[
        {value:1.5294117647058822, feedback:'This applies the bleed fraction to the condensate meter reading. That fraction belongs to the combined outlet rate.'},
        {value:1.387900355871886, feedback:'The extracted flow also leaves at 860 kJ/kg. Only its enthalpy drop to the outlet is available to heat the condensate.'},
        {value:8.5, feedback:'That is the total outlet rate. Subtract the measured condensate contribution to isolate the extracted steam.'},
      ],
      hint:'Write the outlet mass rate as the measured rate plus the unknown extraction. The two incoming streams depart with the same outlet enthalpy.',
      solution:[
        {text:'Call the bleed flow b in kg/s. The total leaving the heater is 6.50 + b. Multiply each stream rate by its specific enthalpy for a balance in kilowatts.', math:'6.50(260)+2810b=(6.50+b)860'},
        {text:'Collect the terms containing b. Each kilogram of steam supplies 1950 kJ as it comes down to the mixed outlet enthalpy.', math:'b=\\frac{6.50(860-260)}{2810-860}=2.00\\ \\mathrm{kg/s}'},
      ],
      check:'The combined outflow is 8.50 kg/s at 860 kJ/kg, carrying 7310 kW. The two inlets carry 1690 and 5620 kW, which sum to the same rate.',
    }},
  ],
} satisfies Assessment
