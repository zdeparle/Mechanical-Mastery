import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Energy conversion and thermal systems · Midterm B', minutes:100,
  description:'Reconstruct gas and steam cycle performance under stated operating constraints. Use only the assigned properties and map limits.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'Two chillers claim the same cooling capacity. One catalog coefficient of performance uses compressor power only. The other includes its condenser fan and coolant pump. What comparison would establish which installation needs less purchased electricity for a specified day of cooling?',
      correct:3,
      options:[
        {text:'Compare the two published coefficients at their rated conditions.',feedback:'The denominators include different electrical loads.'},
        {text:'Treat matched cooling capacities as evidence of equal daily energy.',feedback:'Capacity is a rate limit. It does not describe how efficient the machine is at the imposed loads.'},
        {text:'Divide peak cooling demand by the mean of the catalog coefficients.',feedback:'A shared coefficient cannot distinguish the alternatives and a peak hour does not specify a day.'},
        {text:'Compare total electrical energy under the same daily cooling schedule.',feedback:'The delivered service is held fixed and each complete electrical total can then be compared.'},
      ],
      hint:'Mark the service point and the purchase meter on a sketch of each installation.',
      solution:[
        {text:'Integrate all power crossing the same electrical boundary.',math:String.raw`E_{\rm bought}=\sum_j(P_{\rm comp}+P_{\rm aux}+P_{\rm idle})_j\,\Delta t_j`},
        {text:'Confirm that each solution meets the useful cooling demand in every interval before ranking those totals.'},
      ],
      check:'A package with a lower compressor-only rating may still require less total energy if it avoids large auxiliary loads.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An idealized dry exhaust analysis reports an oxygen-to-carbon-dioxide mole ratio of 0.25 after complete combustion of propane. Feed is dry propane and air only. Products are CO₂, water vapor, excess O₂ and inert nitrogen. Find the percentage of excess air relative to the stoichiometric amount.',
      label:'Excess air', unit:'%', value:15, abs:0.02,
      slips:[
        {value:25,feedback:'This is the observed ratio as a percentage. The denominator for excess air is the theoretical oxygen demand.'},
        {value:115,feedback:'This is actual air as a percentage of theoretical air. Report the excess alone.'},
      ],
      hint:'Balance the stoichiometric reaction on a one-mole fuel basis, then use the product ratio.',
      solution:[
        {text:'One mole of propane requires five moles of oxygen.',math:String.raw`\mathrm{C_3H_8}+5\mathrm{O_2}\rightarrow3\mathrm{CO_2}+4\mathrm{H_2O}`},
        {text:'Excess oxygen equals the measured ratio times the three moles of CO₂.',math:'\\frac{(0.25)(3)}{5}=0.15=15\\%'},
      ],
      check:'The fuel uses 5 mol O₂ and leaves 0.75 mol unchanged. The corresponding air ratio is 1.15.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A steady stream of liquid cools reversibly from 420 to 330 K while an ideal recovery device rejects heat to a 300 K environment. The liquid heat-capacity rate is 8 kW/K. Neglect pressure effects. Find the greatest shaft power obtainable from this temperature change.',
      label:'Maximum power', unit:'kW', value:8*(90-300*Math.log(420/330)), abs:0.1,
      slips:[
        {value:720,feedback:'That is the full heat release. Part must be rejected to the environment even for a reversible device.'},
        {value:720*(1-300/420),feedback:'This treats the entire liquid as an isothermal source at its inlet temperature.'},
      ],
      hint:'Use the entropy drop of the stream to determine the minimum heat rejection.',
      solution:[
        {text:'A kelvin of cooling at 420 K supplies the same heat as a kelvin near 330 K. The colder step carries more entropy per joule. Integrate heat divided by the local absolute temperature to find the entropy the environment must receive.',math:String.raw`-\Delta\dot S_{\rm liquid}=\int_{330}^{420}\frac{8}{T}\,dT=8\ln(420/330)\ \mathrm{kW/K}`},
        {text:'The ideal device rejects heat at 300 K to balance the stream entropy change.',math:String.raw`\dot Q_0=300(8)\ln(420/330)`},
        {text:'Subtract reversible rejection from the source cooling.',math:String.raw`\dot W_{\max}=8[90-300\ln(420/330)]\approx141.2\ \mathrm{kW}`},
      ],
      check:'The result lies between the bounds obtained by multiplying 720 kW by the Carnot factors at 330 and 420 K.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A compressor map gives efficiency versus corrected flow from 2.0 to 4.0 kg/s on one corrected speed line. A proposed operating point on that line needs 1.8 kg/s. The fitted polynomial returns 78% there, but no stability boundary or other low-flow data are supplied. What follows?',
      correct:1,
      options:[
        {text:'Report stable operation at the fitted efficiency of 78%.',feedback:'A smooth fitted value is not independent low-flow evidence.'},
        {text:'Leave both efficiency and stability open at the requested flow.',feedback:'Both efficiency and operation at the point are unconfirmed by the specified data.'},
        {text:'Report instability below the end of the measured speed line.',feedback:'Missing data alone do not establish where instability begins.'},
        {text:'Transfer the measured efficiency at 2.0 kg/s to the requested flow.',feedback:'Efficiency can vary along a speed line. Clamping the coordinate hides the extrapolation.'},
      ],
      hint:'Distinguish an available equation from the interval over which it was tested.',
      solution:[
        {text:'The required flow is 0.2 kg/s below the smallest observed flow. A value computed there is an extrapolation.'},
        {text:'Check a tested map or obtain an appropriate performance record including the stability limit and relevant uncertainty.'},
      ],
      check:'Even an accurate efficiency estimate would not by itself establish stable operation.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'At a hot-day operating point a turbine delivers 485 kJ/kg of shaft work and its compressor absorbs 310 kJ/kg on the same working-fluid basis. Flow is 26 kg/s. Mechanical losses take 150 kW before a generator of efficiency 0.95. Electrical auxiliaries use a further 180 kW. Find the net electrical output.',
      label:'Net electrical output', unit:'MW', value:4, abs:0.001,
      slips:[
        {value:4.18,feedback:'This is the generator output before the separate electrical auxiliaries.'},
        {value:(4550-150-180)*.95/1000,feedback:'The 180 kW load is electrical and belongs downstream of conversion.'},
      ],
      hint:'Separate specific work, shaft power and delivered electrical power.',
      solution:[
        {text:'Find the shaft rate entering the generator.',math:String.raw`P_s=26(485-310)-150=4400\ \mathrm{kW}`},
        {text:'Convert to electricity and deduct the bus load.',math:String.raw`P_{\rm net}=0.95(4400)-180=4000\ \mathrm{kW}`},
      ],
      check:'Of the 4.55 MW gross work difference, 0.15 MW is mechanical loss, 0.22 MW generator loss and 0.18 MW electrical auxiliary demand.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'In a reheat steam cycle each kilogram enters the first turbine at h = 3420 kJ/kg and leaves at 2850. Reheat raises h to 3500, then expansion ends at 2420. Condenser outlet h is 160 and pump work input is 20 kJ/kg. Ignore other losses and use the same mass through all stages. Find thermal efficiency as a percentage.',
      label:'Cycle efficiency', unit:'%', value:100*1630/3890, abs:0.01,
      slips:[
        {value:100*1630/3240,feedback:'The heat supplied during reheat is missing from the denominator.'},
        {value:100*1650/3890,feedback:'Both turbine stages deliver shaft work. The pump removes 20 kJ/kg from the net output.'},
      ],
      hint:'Write the pump outlet enthalpy and list the two heat additions and two work outputs.',
      solution:[
        {text:'Net work is the sum of the stage drops less pump input.',math:String.raw`w=(3420-2850)+(3500-2420)-20=1630\ \mathrm{kJ/kg}`},
        {text:'Trace where heat enters the working fluid. The pump has already supplied 20 kJ/kg by shaft work when the fluid reaches the boiler. The second heat input starts at the first turbine exit.',math:String.raw`q_{\rm in}=\underbrace{3420-(160+20)}_{\rm boiler}+\underbrace{3500-2850}_{\rm reheat}=3890\ \mathrm{kJ/kg}`},
        {text:'Boiler feed h is 180 kJ/kg. Include reheat.',math:'\\eta=\\frac{1630}{3890}\\approx41.90\\%'},
      ],
      check:'The condenser rejects 2260 kJ/kg. The difference between 3890 supplied and 2260 rejected equals the net 1630 kJ/kg.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A combined plant burns fuel in a gas turbine. An unfired heat recovery unit transfers exhaust heat to a steam loop that produces additional shaft work. Both cycles and the recovery unit lie inside the efficiency boundary. Which input belongs in the denominator of overall fuel-to-net-electric efficiency?',
      correct:2,
      options:[
        {text:'Fuel energy rate plus heat transfer rate to steam',feedback:'Heat passed between the two included cycles is already part of the fuel energy ledger.'},
        {text:'Heat transfer rate from exhaust to the steam loop',feedback:'This would measure a different subsystem and omit gas-turbine fuel.'},
        {text:'External fuel mass rate times the stated heating value',feedback:'Exhaust-to-steam transfer is internal to the defined boundary.'},
        {text:'Combined generator power plus recovered steam enthalpy flow',feedback:'These are products or internal transfers, not the external fuel supplied.'},
      ],
      hint:'Draw one boundary around both cycles and identify the incoming fuel crossing.',
      solution:[
        {text:'The exchanger removes heat from one internal stream and passes it to another. Those terms cancel when component ledgers are added.'},
        {text:'Use the external fuel rate times its stated heating value, with net delivered electricity in the numerator.'},
      ],
      check:'Supplemental firing would add external fuel, which must be counted on the same basis.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A heated chamber receives 90 kW from a 600 K reservoir and delivers all 90 kW to a 450 K reservoir, with no shaft work, mass exchange or storage. For T₀ = 300 K find the destroyed exergy rate across the transfer.',
      label:'Destroyed exergy', unit:'kW', value:15, abs:0.02,
      slips:[
        {value:45,feedback:'This is the work potential entering with heat at 600 K. Some work potential leaves with the delivered heat.'},
        {value:30,feedback:'This is the work potential delivered to the cooler reservoir. Subtract it from the incoming value.'},
      ],
      hint:'Track the entropy taken from the hot reservoir and supplied to the cool one.',
      solution:[
        {text:'The two heat rates are equal but the entropy rates differ.',math:String.raw`\dot S_{\rm gen}=90(1/450-1/600)=0.05\ \mathrm{kW/K}`},
        {text:'Multiply by the environmental temperature.',math:String.raw`\dot X_d=300(0.05)=15\ \mathrm{kW}`},
      ],
      check:'The hot-side exergy transfer is 45 kW and the cool side receives 30 kW. Their difference closes the balance.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Corrected mass flow is defined below using inlet stagnation values. A map permits a maximum corrected flow of 12 kg/s at the operating corrected speed. At inlet temperature 363 K and absolute inlet pressure 88 kPa, find the largest actual flow on that part of the map. Reference values are 300 K and 100 kPa.',
      math:String.raw`\dot m_c=\dot m\,\frac{\sqrt{T/T_r}}{p/p_r}`,
      label:'Actual flow', unit:'kg/s', value:9.6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Your corrected flow falls below the map ceiling. Apply the inlet correction to your actual flow and check how much more flow the map allows.",
        above:"Your flow would place the corrected point beyond the map ceiling. Starting at the corrected limit, undo both the pressure and temperature factors."
      },
      slips:[
        {value:15,feedback:'The correction maps actual flow to the reference axis. Invert it to obtain actual flow from the map.'},
        {value:10.56,feedback:'The pressure ratio alone is insufficient at the warmer inlet temperature.'},
      ],
      hint:'Isolate the actual flow symbolically before applying the map value.',
      solution:[
        {text:'Compute the two normalized factors.',math:String.raw`\sqrt{363/300}=1.10,\qquad 88/100=0.88`},
        {text:'Invert the correction.',math:String.raw`\dot m=12(0.88)/1.10=9.60\ \mathrm{kg/s}`},
      ],
      check:'Reapplying the map correction gives 9.6 × 1.10/0.88 = 12 kg/s.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A counterflow recuperator receives turbine exhaust at 760 K and compressor air at 600 K. Constant heat capacity rates are 3 kW/K for the exhaust and 2 kW/K for the air. The steady exchanger has no heat loss or work transfer. The hot stream must exceed the cold by at least 20 K at each terminal. Which proposed pair of outlet temperatures meets both the energy balance and the approach requirement?',
      correct:0,
      options:[
        {text:'Exhaust 680 K and air 720 K.',feedback:'Both streams transfer 240 kW. The two terminal differences are 40 and 80 K, each large enough.'},
        {text:'Exhaust 660 K and air 750 K.',feedback:'The rates balance at 300 kW, but the 760 K inlet and 750 K outlet are only 10 K apart.'},
        {text:'Exhaust 680 K and air 700 K.',feedback:'The terminal differences are adequate. The exhaust gives up 240 kW while the air receives only 200 kW.'},
        {text:'Exhaust 640 K and air 780 K.',feedback:'The energy rates agree at 360 kW, but the air would leave hotter than the incoming exhaust.'},
      ],
      hint:'At one end the exhaust enters and the air leaves. At the other end the air enters and the exhaust leaves. Check the heat rates and both local temperature differences.',
      solution:[
        {text:'For exhaust exit H and air exit C in kelvins the two energy rates must be equal. Counterflow pairs each inlet with the other stream’s outlet.',math:String.raw`3(760-H)=2(C-600),\qquad760-C\ge20,\quad H-600\ge20`},
        {text:'The pair (680, 720) gives 240 kW on both sides. Its outlet temperatures cross when compared with each other, but they occur at opposite ends. The local gaps are 40 and 80 K.'},
      ],
      check:'The cold outlet can reach at most 740 K by the terminal rule. Its capacity rate therefore limits duty to at most 280 kW, consistent with the selected 240 kW.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A steam turbine must discharge with equilibrium vapor mass fraction at least 0.90. At the fixed outlet pressure use h_f = 180 kJ/kg and h_fg = 2350 kJ/kg. Inlet enthalpy is 3300 kJ/kg. Find the largest adiabatic specific work out permitted by this quality constraint alone. Ignore kinetic and potential effects.',
      label:'Work bound', unit:'kJ/kg', value:1005, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The outlet would retain more enthalpy than the moisture limit requires. Find the enthalpy at the minimum vapor fraction and use the entire permitted drop.",
        above:"That much work would leave too little outlet enthalpy. Compare inlet enthalpy minus work with the liquid enthalpy plus the required share of latent heat."
      },
      slips:[
        {value:1185,feedback:'The liquid reference enthalpy must be added to the latent contribution when finding mixture enthalpy.'},
        {value:2295,feedback:'That is the minimum permissible outlet enthalpy. Turbine work is the inlet-to-outlet drop.'},
      ],
      hint:'At a fixed pressure the mixture enthalpy increases with vapor mass fraction.',
      solution:[
        {text:'Find the lowest allowed outlet state.',math:String.raw`h_{2,\min}=180+0.90(2350)=2295\ \mathrm{kJ/kg}`},
        {text:'Convert the maximum permitted drop to work.',math:String.raw`w\le3300-2295=1005\ \mathrm{kJ/kg}`},
      ],
      check:'An entropy or efficiency constraint could further restrict the achievable outlet state. This is a bound from moisture alone.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A combined plant consumes 120 MW of external fuel in the gas turbine and 10 MW of external fuel in a supplementary burner on the same heating-value basis. Its two gross electric outputs are 41 and 21 MW. Common electrical loads consume 3.5 MW. The recovered exhaust transfer is 48 MW before supplementary firing. Find net electrical efficiency as a percentage.',
      label:'Overall efficiency', unit:'%', value:45, abs:0.01,
      slips:[
        {value:100*58.5/120,feedback:'The supplementary burner is an external fuel input to the overall plant.'},
        {value:100*58.5/178,feedback:'Recovered exhaust crosses an internal exchanger. Including it adds the same energy to the denominator twice.'},
      ],
      hint:'Use a single plant boundary and count only external fuel and net electricity.',
      solution:[
        {text:'Total purchased fuel input is 130 MW.',math:String.raw`P_{\rm net}=41+21-3.5=58.5\ \mathrm{MW}`},
        {text:'Divide net output by total fuel rate.',math:'\\eta=\\frac{58.5}{130}=0.450=45.0\\%'},
      ],
      check:'The 48 MW exhaust transfer affects the internal cycle performance and cancels from the overall input ledger.',
    }},
  ],
} satisfies Assessment
