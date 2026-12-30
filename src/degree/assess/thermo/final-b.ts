import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Thermodynamics · Final B', minutes:160,
  description:'Choose a common boundary for coupled components. Use the stated idealizations, absolute pressures unless otherwise specified, positive heat into the system and positive work out. State tables here are illustrative.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A rigid insulated tank initially contains gas at rest. An inlet opens to a high-pressure line, then closes, with no outflow. The gas settles again. Inlet specific enthalpy stays constant. Neglect kinetic and gravitational terms, wall storage and nonflow work. What follows?',
      correct:2,
      options:[
        {text:'Final specific internal energy equals the inlet enthalpy per unit mass.',feedback:'This simplification omits the initial energy and mass. It is valid for an initially evacuated tank under the stated conditions.'},
        {text:'Total enthalpy rises by inlet specific internal energy times added mass.',feedback:'The stationary tank stores internal energy. Flow work belongs to the entering stream.'},
        {text:'Total internal energy rises by inlet specific enthalpy times added mass.',feedback:'Time integration of the inlet enthalpy flux gives the added energy. No boundary work occurs at a rigid receiver wall.'},
        {text:'The insulation keeps final specific internal energy at its initial value.',feedback:'The incoming mass transfers energy even though heat transfer vanishes.'},
      ],
      hint:'Identify the property stored in a rigid receiver and the additional work term associated with mass crossing the inlet.',
      solution:[
        {text:'At the port, pressure work combines with the stream internal energy.',math:String.raw`h_{\rm in}=u_{\rm in}+p_{\rm in}v_{\rm in}`},
        {text:'Integrate the energy balance with constant inlet enthalpy and no exit.',math:String.raw`m_2u_2-m_1u_1=(m_2-m_1)h_{\rm in}`},
      ],
      check:'Taking initial mass to zero yields final specific internal energy equal to inlet enthalpy. A nonzero initial inventory changes that relation.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A heat pump draws 8.0 kW of work and supplies 40.0 kW to a reservoir at 330 K. It draws heat from just one colder reservoir and operates cyclically. From the reversible limit, find the lowest cold-reservoir temperature consistent with these transfers.',
      label:'Lowest temperature', unit:'K', value:264, abs:0, context:'specified limit',
      limitFeedback:{
        below:"This source is too cold. The entropy it would lose exceeds the entropy gained by the hot reservoir. Recheck the cold-side heat rate using the work input.",
        above:"The source must be colder than the delivery reservoir. Within that range, lower the source temperature until the two reservoir entropy changes cancel."
      },
      slips:[
        {value:66,feedback:'This is the largest allowed temperature lift. Subtract it from the hot-side temperature.'},
        {value:275,feedback:'This treats 40 kW as heat absorbed on the cold side. It is the delivered heat.'},
      ],
      hint:'Use heating COP with the hot-side service in the numerator. Determine which direction of the bound gives the coldest possible source.',
      solution:[
        {text:'The observed heating COP is five. It cannot exceed the reversible heating COP.',math:String.raw`5=40/8\le\frac{330}{330-T_L}`},
        {text:'The largest allowed lift is 66 K. Equality requires reversibility.',math:String.raw`T_L\ge330-330/5=264\ \mathrm K`},
      ],
      check:'At the limiting temperature the 32 kW cold input removes 32/264 kW/K from the source, exactly the 40/330 kW/K delivered to the sink.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A fixed mass of ideal gas goes from 300 K and specific volume 0.70 m³/kg to 450 K and 0.35 m³/kg. Use constant cv = 0.720 and gas constant R = 0.288 kJ/(kg·K). Calculate the signed change in specific entropy.',
      label:'Specific entropy change', unit:'kJ/(kg·K)', value:.72*Math.log(1.5)+.288*Math.log(.5), abs:0.00018,
      slips:[
        {value:.72*Math.log(1.5),feedback:'That neglects the reduction in specific volume.'},
        {value:.72*Math.log(1.5)-.288*Math.log(.5),feedback:'The volume logarithm enters with a plus sign. Compression offsets part of the thermal contribution.'},
      ],
      hint:'Use the entropy relation with temperature and specific volume as its independent variables. Compare the signs of the two contributions.',
      solution:[
        {text:'The temperature rise contributes positively. The volume reduction contributes negatively.',math:String.raw`\Delta s=c_v\ln(T_2/T_1)+R\ln(v_2/v_1)`},
        {text:'Both ratios are dimensionless.',math:String.raw`\Delta s=0.720\ln1.5+0.288\ln0.5=0.09231\ \mathrm{kJ/(kg\,K)}`},
      ],
      check:'Pressure triples by the ideal-gas relation. The equivalent formula with cp = 1.008 and pressure ratio three gives the same entropy change.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A rigid vessel holds 1.8 kg of gas in a 0.60 m³ compartment and 0.20 kg of the same gas in a 0.40 m³ compartment. The divider is removed without mass loss or volume change. What is the specific volume of the final uniform state?',
      label:'Specific volume', unit:'m³/kg', value:0.5, abs:0.0008,
      slips:[
        {value:2,feedback:'That is density in kg/m³. Specific volume is its reciprocal.'},
        {value:(.60/1.8+.40/.20)/2,feedback:'A simple average gives each compartment equal mass weight. The masses differ.'},
      ],
      hint:'Add the extensive quantities before forming the final intensive property.',
      solution:[
        {text:'Mass and occupied volume add across the former divider.',math:String.raw`m=1.8+0.20=2.00\ \mathrm{kg},\qquad V=0.60+0.40=1.00\ \mathrm{m^3}`},
        {text:'Form total volume per unit total mass.',math:String.raw`v=V/m=0.500\ \mathrm{m^3/kg}`},
      ],
      check:'The result lies between the initial specific volumes of 0.333 and 2.00 m³/kg. It lies nearer the value of the heavier portion.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'At steady state an adiabatic turbine drives a compressor through a transmission that passes on 94% of the turbine shaft power. The turbine receives 0.80 kg/s, has an isentropic enthalpy drop of 300 kJ/kg and efficiency 0.85. The adiabatic compressor has isentropic enthalpy rise 120 kJ/kg and efficiency 0.75. All references use the actual exit pressures. Neglect port kinetic and elevation changes. What compressor mass rate balances the available power?',
      label:'Compressor flow', unit:'kg/s', value:.8*300*.85*.94*.75/120, abs:0.0015,
      slips:[
        {value:1.275,feedback:'This gives all turbine shaft power directly to the compressor. Account for transmission loss.'},
        {value:.8*300*.85*.94/(120*.75),feedback:'The actual compressor work exceeds its isentropic minimum. Divide the reference rise by compressor efficiency.'},
      ],
      hint:'Convert the turbine drop to available shaft power and the compressor rise to actual work required per unit mass.',
      solution:[
        {text:'Use positive magnitudes for work output and demand. The turbine delivers less work than the reversible reference, while the compressor needs more. Apply the transmission factor only after finding the actual turbine output.',math:String.raw`w_t=\eta_t w_{t,s}=255\ \mathrm{kJ/kg},\qquad w_c=w_{c,s}/\eta_c=160\ \mathrm{kJ/kg}`},
        {text:'The transmission delivers a fraction of the actual turbine power.',math:String.raw`\dot W_c=0.80(300)(0.85)(0.94)=191.76\ \mathrm{kW}`},
        {text:'The actual compressor input per kilogram is 160 kJ/kg.',math:String.raw`\dot m_c=\frac{191.76}{120/0.75}=1.1985\ \mathrm{kg/s}`},
      ],
      check:'The turbine makes 204 kW. The transmission loses 12.24 kW. Multiplying the predicted flow by 160 kJ/kg recovers the 191.76 kW compressor input.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'At a fixed pressure, a pure fluid has saturation temperature 150 °C and saturated enthalpies 630 and 2750 kJ/kg. A compressed-liquid table gives 586 kJ/kg at 140 °C and a superheated table gives 2775 kJ/kg at 160 °C. A sample at this pressure has h = 1800 kJ/kg. Which procedure is valid?',
      correct:3,
      options:[
        {text:'Interpolate temperature between the entries at 140 and 160 °C.',feedback:'That interval crosses the two-phase region. A single linear temperature interpolation cannot model the latent enthalpy change.'},
        {text:'Extend the liquid table from 140 °C until enthalpy reaches 1800 kJ/kg.',feedback:'The target exceeds the saturated-liquid enthalpy at the given pressure. The liquid table ends at the boundary.'},
        {text:'Extend the vapor table from 160 °C back to 1800 kJ/kg.',feedback:'The target lies below the saturated-vapor endpoint. It does not describe a superheated vapor at this pressure.'},
        {text:'At 150 °C interpolate quality using 630 and 2750 kJ/kg as endpoints.',feedback:'The target lies inside the two-phase interval at the given pressure. Heat addition there changes quality at fixed saturation temperature.'},
      ],
      hint:'At fixed pressure, compare the target enthalpy with the two saturated endpoint enthalpies before interpolating.',
      solution:[
        {text:'The target lies between the liquid and vapor endpoints, so both phases are present.',math:String.raw`630<1800<2750\ \mathrm{kJ/kg}`},
        {text:'Temperature equals the saturation value. Quality follows from the enthalpy lever rule.',math:String.raw`T=150^\circ\mathrm C,\qquad x=(1800-630)/(2750-630)=0.552`},
      ],
      check:'Quality lies strictly between zero and one. The tabulated points outside the phase-change interval serve to identify the neighboring regions.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'In an ideal air-standard Diesel cycle the initial temperature is 300 K. Isentropic compression raises it to 900 K. Heat addition of 450 kJ/kg follows at constant pressure. Take cₚ = 1.00 kJ/(kg·K) and k = 1.40 throughout. Expansion is isentropic back to the initial volume. Find the temperature just before constant-volume heat rejection.',
      label:'Temperature after expansion', unit:'K', value:529.2355601361031, abs:0.6,
      slips:[
        {value:450, feedback:'That result uses the full compression ratio for expansion. Heat addition at constant pressure also increased volume.'},
        {value:1350, feedback:'This is the temperature just after heat addition. Follow the working gas through expansion.'},
        {value:300, feedback:'The gas returns to its initial volume at this point. It still has heat to reject before returning to its initial temperature.'},
      ],
      hint:'Use the temperature rise at constant pressure to recover the ratio of volumes across heat addition. Express the expansion ratio using that ratio and the compression ratio.',
      solution:[
        {text:'The constant-pressure leg ends at 1,350 K. The ideal gas volume ratio on that leg is 1.50.', math:'T_3=900+450/1.00,\\qquad r_c=T_3/T_2=1.50'},
        {text:'Let r be the compression ratio. Then r to the power k − 1 is 900/300 = 3. The expansion volume ratio is r divided by the cutoff ratio.', math:'T_4=T_3(r_c/r)^{k-1}=\\frac{1350}{3}(1.50)^{0.40}\\approx529.2\\ \\mathrm K'},
      ],
      check:'At equal volume the final-to-initial pressure ratio equals T₄/T₁. Here it is about 1.764, so heat still needs to leave the gas.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Two records describe the same fixed mass m of an ideal gas heated from 310 to 430 K. Use its specific gas constant R. One process is rigid and the other is quasistatic at constant pressure. Both have only boundary work and negligible bulk mechanical-energy changes. How do the heat inputs differ?',
      correct:1,
      options:[
        {text:'They match because internal energy is a function of temperature.',feedback:'The internal energy changes match. The constant-pressure path also delivers work.'},
        {text:'Constant pressure needs mRΔT more heat because the gas expands.',feedback:'Expansion work at constant pressure adds to the same internal energy increase.'},
        {text:'Rigid heating needs more energy by the change in enthalpy.',feedback:'The rigid system performs no displacement work. The expanding system is the one with additional energy demand.'},
        {text:'The difference cannot be determined without individual heat capacity curves.',feedback:'Both share the same internal energy change. Their difference follows from boundary work and the ideal gas law.'},
      ],
      hint:'Subtract the first laws for the two paths. Look for a property change that cancels even when heat capacity varies.',
      solution:[
        {text:'The temperature endpoints give the same internal energy increase.',math:String.raw`Q_V=\Delta U,\qquad Q_p=\Delta U+p(V_2-V_1)`},
        {text:'At constant pressure the ideal equation converts swept-volume work into a temperature difference.',math:String.raw`Q_p-Q_V=mR(430-310)>0`},
      ],
      check:'The reasoning survives variable ideal-gas heat capacities because the difference in internal energy depends only on the two temperatures.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A vapor-compression heat pump has steady refrigerant enthalpies of 410 kJ/kg at compressor inlet, 460 kJ/kg at compressor outlet and 250 kJ/kg at condenser outlet. The compressor is adiabatic. Its motor delivers 90% of its electric input to the shaft. Motor losses occur outside the heated space. Neglect line losses, kinetic and elevation terms. Find the heating COP based on electricity consumed.',
      label:'Electric heating COP', unit:'', value:3.78, abs:0.005,
      slips:[
        {value:4.2,feedback:'This is based on shaft work. Electric input is larger because of motor losses.'},
        {value:2.88,feedback:'This uses evaporator cooling as the service. Here useful heat is supplied at the condenser.'},
      ],
      hint:'Use the enthalpy decrease across the condenser as useful heating per kilogram. Convert the compressor enthalpy rise to electric input.',
      solution:[
        {text:'The condenser supplies 210 kJ/kg. The compressor receives 50 kJ/kg at its shaft.',math:String.raw`q_H=460-250=210,\quad w_c=460-410=50\quad(\mathrm{kJ/kg})`},
        {text:'The motor requires 50/0.90 kJ/kg electrically.',math:String.raw`\mathrm{COP}_{HP,e}=210/(50/0.90)=3.78`},
      ],
      check:'An isenthalpic expansion would give 160 kJ/kg of evaporator heat. Adding the 50 kJ/kg shaft work recovers the 210 kJ/kg delivered at the condenser.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Gas in a piston cylinder expands quasistatically from 5.0 to 13.0 L. The gauge pressure at the moving face increases linearly with volume from 40 to 120 kPa. Atmospheric pressure stays at 96 kPa. The piston starts and ends at rest. Find total moving-boundary work by the gas, including atmospheric displacement.',
      label:'Boundary work', unit:'kJ', value:1.408, abs:0.002,
      slips:[
        {value:0.64,feedback:'This integrates gauge pressure alone. Include work displacing the atmosphere.'},
        {value:0.768,feedback:'This counts only atmospheric work. The gauge-pressure load also receives work.'},
      ],
      hint:'Convert both endpoints to absolute pressure before taking the area under the straight segment.',
      solution:[
        {text:'Each litre swept displaces atmosphere and works against the gauge pressure. The atmospheric contribution is constant while the gauge contribution follows the stated line. Integrating those two parts separately gives the total work by the gas.',math:String.raw`W_b=p_{\rm atm}\Delta V+\int_{V_1}^{V_2}p_g(V)\,dV`},
        {text:'The absolute endpoint pressures are 136 and 216 kPa.',math:String.raw`\bar p=(136+216)/2=176\ \mathrm{kPa}`},
        {text:'The swept volume is 0.0080 m³. Each kPa·m³ is a kJ.',math:String.raw`W_b=176(0.0080)=1.408\ \mathrm{kJ}`},
      ],
      check:'Atmospheric displacement contributes 0.768 kJ and the added load receives 0.640 kJ. Both contributions are positive for expansion.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A steady cogeneration plant receives 1000 kW of heat and supplies 300 kW of net electricity. At first 450 kW of process heat is useful. Demand then falls to 250 kW. The unused 200 kW is dumped to ambient while the heat input and electrical output stay fixed. How do electric yield and the fraction of input delivered as useful services change?',
      correct:0,
      options:[
        {text:'Electric yield is 30% and the useful fraction is 55%.',feedback:'Only heat that satisfies demand counts as useful. Rejecting the excess leaves the electrical service unchanged.'},
        {text:'Electric yield is 50% and the useful fraction is 75%.',feedback:'No extra heat is converted into electricity. It is dumped to ambient.'},
        {text:'Electric yield is 30% and the useful fraction is 75%.',feedback:'The thermal stream leaving the plant may be unchanged, but only 250 kW now serves a load.'},
        {text:'Electric yield is 10% and the useful fraction is 35%.',feedback:'The reduction applies to process demand alone. Subtracting it from electrical output would count the loss twice.'},
      ],
      hint:'Define useful services at the point of delivery. Keep the external input unchanged for both ratios.',
      solution:[
        {text:'The unchanged net output and input fix electric yield.',math:String.raw`\eta_e=300/1000=0.30`},
        {text:'Include only useful thermal delivery in the second numerator.',math:String.raw`f_{\rm before}=(300+450)/1000=0.75,\quad f_{\rm after}=(300+250)/1000=0.55`},
      ],
      check:'Initially 250 kW is rejected. The new rejection rate is 450 kW, balancing the 200 kW decline in service.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A closed piston assembly heats an ideal gas quasistatically at constant pressure from 320 to 410 K. The mass is 0.60 kg and cp is 1.05 kJ/(kg·K). An electrical connection supplies 18 kJ of work through the system boundary to an internal resistance element of negligible storage. Apart from this input and piston work, there is only heat transfer. Neglect changes of kinetic and gravitational energy. Find the signed heat input.',
      label:'Heat input', unit:'kJ', value:38.7, abs:0.04,
      slips:[
        {value:56.7,feedback:'This is the enthalpy rise. The electrical connection already supplies some of that energy.'},
        {value:74.7,feedback:'Electrical work adds energy to the system, reducing the heat needed for the stated rise.'},
      ],
      hint:'Combine internal energy increase and constant-pressure boundary work. Keep the electrical transfer as a separate work term.',
      solution:[
        {text:'The enthalpy rise includes displacement work at constant pressure.',math:String.raw`\Delta H=\Delta U+p\Delta V=m c_p\Delta T=0.60(1.05)(90)=56.7\ \mathrm{kJ}`},
        {text:'The two incoming transfers supply this rise together.',math:String.raw`Q+W_{\rm elec,in}=\Delta H,\qquad Q=56.7-18=38.7\ \mathrm{kJ}`},
      ],
      check:'The equality Q = ΔH would require no other work. The positive electrical contribution explains the smaller heat input here.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A steady water-blending chamber receives 0.60 kg/s at 80 °C and a second stream at 20 °C. The target outlet is 44 °C. The casing loses heat at 3.36 kW. Use a common constant cp of 4.20 kJ/(kg·K). Neglect pressure effects, shaft work, kinetic and gravitational differences. Find the required cold mass flow rate.',
      label:'Cold flow', unit:'kg/s', value:(.60*4.2*36-3.36)/(4.2*24), abs:0.001,
      slips:[
        {value:0.9,feedback:'This is the insulated mixing result. Heat lost through the wall reduces the required cold flow.'},
        {value:(.60*4.2*36+3.36)/(4.2*24),feedback:'The casing releases heat. That reduces the heat the cold stream must absorb.'},
      ],
      hint:'Use 44 °C as your enthalpy datum for both incoming streams. Only their temperature differences then enter.',
      solution:[
        {text:'Cooling the hot stream to the target releases 90.72 kW.',math:String.raw`\dot m_h c_p(80-44)=0.60(4.20)(36)=90.72\ \mathrm{kW}`},
        {text:'The casing receives 3.36 kW of that release. The rest warms the cold stream.',math:String.raw`\dot m_c=(90.72-3.36)/[4.20(44-20)]=0.86667\ \mathrm{kg/s}`},
      ],
      check:'With the predicted rate, the cold stream gains 87.36 kW. The two outlet contributions balance the hot-side release.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A steady-flow report includes the enthalpy flow at both ports of a pump and also adds pressure times volume rate at the inlet and subtracts it at the outlet. It lists shaft input separately. The port enthalpy data use h = u + pv. Which repair preserves the correct pressure-work accounting?',
      correct:1,
      options:[
        {text:'Keep enthalpy and both port terms. Drop shaft input.',feedback:'Pressure work at ports is separate from the torque transmitted through the shaft. Removing shaft input would lose a physical transfer.'},
        {text:'Keep enthalpy and shaft input. Drop both added port terms.',feedback:'Enthalpy already includes the pressure work per unit mass at each port.'},
        {text:'Use internal energy and shaft input. Drop both port terms.',feedback:'This would drop the pressure work entirely. The internal-energy form needs explicit port work.'},
        {text:'Keep enthalpy and shaft input. Add the inlet pressure work.',feedback:'Both inlet and outlet enthalpies combine internal energy with pressure work. Either extra term double counts.'},
      ],
      hint:'Expand each enthalpy into internal energy plus pressure times specific volume. Identify repeated products.',
      solution:[
        {text:'At a uniform port the mass rate times specific volume is the volume rate.',math:String.raw`\dot m h=\dot m u+p\dot m v=\dot m u+p\dot V`},
        {text:'Use either enthalpy flow or internal energy flow plus explicit pressure work at each port. Keep the pump shaft transfer independently in both forms.'},
      ],
      check:'At equal mass rates the two pressure products need not cancel. Their difference can be a major part of pump duty.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A steady device receives 2.00 kg/s with an outlet-minus-inlet specific entropy change of 0.080 kJ/(kg·K). It gains 30 kW of heat through a 500 K boundary and loses 12 kW through a 300 K boundary. These are its only heat transfers. With one inlet and one outlet, determine the entropy generation rate.',
      label:'Generation rate', unit:'kW/K', value:0.14, abs:0.00025,
      slips:[
        {value:0.16,feedback:'This is the entropy increase of the stream alone. Correct for entropy carried with heat.'},
        {value:0.06,feedback:'The 12 kW loss carries entropy out. Its signed heat input is negative.'},
      ],
      hint:'Use each boundary temperature with its own signed heat rate. The net heat rate alone is insufficient.',
      solution:[
        {text:'The outgoing stream carries 0.16 kW/K more entropy than the incoming stream.',math:String.raw`\dot m(s_o-s_i)=2.00(0.080)=0.160\ \mathrm{kW/K}`},
        {text:'Net entropy transfer into the device by heat is 0.060 − 0.040 kW/K.',math:String.raw`\dot S_{\rm gen}=0.160-[30/500-12/300]=0.140\ \mathrm{kW/K}`},
      ],
      check:'Entropy input by heat plus generation equals the stream increase. The positive generation is consistent with an irreversible device.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'At steady state, an insulated pressure-reducing valve feeds an insulated separator. A single 2.50 kg/s stream enters the valve at 700 kJ/kg. The separator discharges saturated liquid and saturated vapor separately at the valve outlet pressure. Their specific enthalpies are 280 and 2380 kJ/kg, respectively. Neglect kinetic and elevation effects and shaft work. Find the vapor outlet mass flow rate.',
      label:'Vapor flow', unit:'kg/s', value:0.5, abs:0.001,
      slips:[
        {value:0.2,feedback:'That is the dimensionless vapor quality. Multiply by the total mass rate.'},
        {value:2,feedback:'This is the saturated-liquid flow. The vapor carries the complementary mass.'},
      ],
      hint:'Combine valve and separator in one boundary. One inlet supplies two saturated outlet streams.',
      solution:[
        {text:'Let x be the vapor mass fraction. The steady enthalpy balance across the complete device gives both outlet shares.',math:String.raw`700=(1-x)280+x(2380),\qquad x=0.20`},
        {text:'Convert the vapor fraction into its own mass rate.',math:String.raw`\dot m_g=0.20(2.50)=0.500\ \mathrm{kg/s}`},
      ],
      check:'The two discharge enthalpy rates add to 0.50(2380) + 2.00(280) = 1750 kW. This equals the entering enthalpy rate.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two steady adiabatic turbines have the same inlet state and different back pressures. Neglect speed and height changes. A report favors the run with the larger enthalpy drop. Which check can test that isentropic efficiency ranking?',
      correct:0,
      options:[
        {text:'Divide each drop by its own isentropic drop.',feedback:'The pressure targets differ. Each run has its own ideal work opportunity.'},
        {text:'Divide both drops by the common inlet enthalpy.',feedback:'The enthalpy reference is arbitrary and the pressure target is absent from this normalization.'},
        {text:'Rank by outlet temperature at the shared inlet state.',feedback:'A lower outlet temperature can result from expansion to a lower pressure even at lower efficiency.'},
        {text:'Divide both drops by the larger of the measured drops.',feedback:'This ranks actual work per kilogram again. It supplies no ideal reference for either run.'},
      ],
      hint:'Locate the isentropic outlet on a property chart for each run. Check which pressure and entropy specify that point.',
      solution:[
        {text:'Inlet entropy is common. The two outlet pressures can yield different isentropic enthalpies.',math:String.raw`h_{2s,j}=h(p_{2,j},s_1)`},
        {text:'Divide each actual enthalpy drop by its matching reference drop.',math:String.raw`\eta_{t,j}=(h_1-h_{2,j})/(h_1-h_{2s,j})`},
      ],
      check:'A drop of 80 from an ideal 100 is more efficient than a drop of 90 from an ideal 150. More work per unit mass alone cannot rank the two efficiencies.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'An ideal Otto cycle has compression ratio 9.0 and constant k = 1.40. Heat added is 800 kJ/kg per cycle. The engine model processes 0.0020 kg each cycle, with 25 cycles per second. Ignoring mechanical losses, what is net power?',
      label:'Net power', unit:'kW', value:40*(1-1/9**.4), abs:0.035,
      slips:[
        {value:40,feedback:'This is the heat addition rate. Subtract the cycle heat rejection.'},
        {value:40/9**.4,feedback:'This is the rejection rate. The net rate is the difference between heat addition and rejection.'},
      ],
      hint:'Use the volume compression ratio to find ideal efficiency, then multiply net work per cycle by cycle frequency.',
      solution:[
        {text:'For the Otto cycle both constant-volume heat intervals are related by equal isentropic volume ratios.',math:String.raw`\eta=1-\frac1{9^{0.40}}=0.58476`},
        {text:'Convert the heat per unit mass into heat per unit time.',math:String.raw`\dot W_{\rm net}=800(0.0020)(25)\eta=23.390\ \mathrm{kW}`},
      ],
      check:'The heat input is 40 kW and rejection is about 16.61 kW. The result is an air-standard estimate before losses.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A candidate Rankine cycle has higher predicted net thermal efficiency than the baseline. The turbine outlet enthalpy is 2180 kJ/kg at a pressure with saturated-liquid and saturated-vapor enthalpies 200 and 2600 kJ/kg. The comparison requires outlet vapor quality of at least 0.88. How should this candidate be treated?',
      correct:2,
      options:[
        {text:'Accept on net efficiency because the calculation includes pump work.',feedback:'The quality criterion is independent of whether the efficiency calculation includes pump work.'},
        {text:'Accept since 2180 kJ/kg exceeds the liquid value of 200 kJ/kg.',feedback:'That only establishes a nonzero vapor fraction. It does not enforce the specified lower bound.'},
        {text:'Exclude since the exit quality of 0.825 falls short of 0.88.',feedback:'The outlet lies inside the saturation interval, below the required vapor mass fraction.'},
        {text:'Defer until exit entropy can confirm compliance with the 0.88 limit.',feedback:'At known pressure any valid two-phase specific property with distinct saturated endpoints can establish the mass fraction.'},
      ],
      hint:'Locate the outlet between the two saturation enthalpies. Apply the constraint before comparing efficiency among feasible cycles.',
      solution:[
        {text:'The mixture relation gives the vapor mass fraction.',math:String.raw`x=(2180-200)/(2600-200)=0.825`},
        {text:'The criterion at this pressure requires a larger outlet enthalpy.',math:String.raw`h_{\min}=200+0.88(2600-200)=2312\ \mathrm{kJ/kg}`},
      ],
      check:'The predicted liquid fraction is 17.5%, above the permitted 12%. The efficiency ranking cannot override that condition.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A cyclic heat-driven plant receives 1800 kW from a 900 K source and supplies 510 kW of net electrical power. It delivers 720 kW of process heat at 450 K. All remaining energy is rejected to the 300 K environment. Include the thermal interfaces inside the balance. What rate of work potential is destroyed, relative to this environment?',
      label:'Destroyed work potential', unit:'kW', value:450, abs:0.5,
      slips:[
        {value:570,feedback:'This is the heat rejected to ambient. Destruction of work potential depends on all entropy transfers.'},
        {value:1200,feedback:'This is the available work in the source heat. Subtract electrical and thermal service work values.'},
      ],
      hint:'Find the ambient rejection by energy conservation. Sum reservoir entropy changes and multiply by environmental temperature.',
      solution:[
        {text:'Energy balance fixes the ambient heat rate.',math:String.raw`\dot Q_0=1800-510-720=570\ \mathrm{kW}`},
        {text:'The reservoir-facing interfaces lie inside the selected boundary. Use the absolute temperatures where heat crosses it. The cycle stores no net entropy, and the electrical output carries energy without carrying entropy.',math:String.raw`\dot S_{\rm gen}=\sum_{\rm out}\frac{\dot Q_{\rm out}}T-\sum_{\rm in}\frac{\dot Q_{\rm in}}T,\qquad\dot B_{\rm dest}=T_0\dot S_{\rm gen}`},
        {text:'Reservoir entropy rates add for the plant with its interfaces. The source loses entropy.',math:String.raw`\dot S_{\rm gen}=720/450+570/300-1800/900=1.50\ \mathrm{kW/K},\quad \dot B_{\rm dest}=300(1.50)=450\ \mathrm{kW}`},
      ],
      check:'The source supplies 1200 kW of work potential. The delivered services carry 510 + 720(1 − 300/450) = 750 kW, leaving 450 kW destroyed.',
    }},
  ],
} satisfies Assessment
