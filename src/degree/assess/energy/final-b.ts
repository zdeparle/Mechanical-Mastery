import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Energy conversion and thermal systems · Final B', minutes:160,
  description:'Read independent thermal plant records, calculate feasible services and distinguish a seasonal energy benefit from a peak-capacity claim.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A generator supplies 240 kW net electricity and 360 kW of recoverable heat from 800 kW fuel input. During a test, 150 kW of the heat meets a water demand. The remaining stream is at 65 °C and cannot meet the only other demand at 95 °C without added equipment. No storage is present. What useful first-law efficiency may the report credit?',
      correct:1,
      options:[
        {text:'75.00%',feedback:'The unused heat is available at a temperature too low for the remaining demand.'},
        {text:'48.75%',feedback:'The two useful products total 390 kW on the common 800 kW fuel basis.'},
        {text:'30.00%',feedback:'The test identifies a real 150 kW thermal service that the combined plant also supplies.'},
        {text:'56.25%',feedback:'The unserved heat is a rejected portion rather than useful delivery.'},
      ],
      hint:'Mark each output with the service actually satisfied during the test.',
      solution:[
        {text:'Only one heat demand is supplied.',math:String.raw`\dot Q_{\rm useful}=150\ \mathrm{kW},\qquad P_e=240\ \mathrm{kW}`},
        {text:'Form the first-law product fraction.',math:'\\eta=\\frac{240+150}{800}=0.4875=48.75\\%'},
      ],
      check:'This efficiency sums useful energies. It does not assign equal economic value or work potential to heat and electricity.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A vapor-compression unit has compressor inlet enthalpy 410 kJ/kg and ideal discharge enthalpy 440 kJ/kg. Compressor isentropic efficiency is 0.75 and motor efficiency is 0.90. Condenser liquid leaves at 260 kJ/kg and the expansion valve is isenthalpic. The compressor inlet is also the evaporator outlet. Assume steady flow, adiabatic compression, negligible speed and height changes, no line losses and no other electrical loads. Find the cooling COP based on electrical input.',
      label:'Cooling COP', unit:'', value:3.375, abs:0.002,
      slips:[
        {value:3.75,feedback:'This is the shaft-based COP. The motor draws more electricity than the compressor shaft input.'},
        {value:4.5,feedback:'This uses ideal compressor work. Correct for the compressor efficiency before motor losses.'},
      ],
      hint:'Determine actual compressor input per kilogram and convert it to an electrical quantity.',
      solution:[
        {text:'Actual shaft work and useful cooling effect follow from enthalpy differences.',math:String.raw`w_c=(440-410)/0.75=40,\qquad q_L=410-260=150\ \mathrm{kJ/kg}`},
        {text:'Follow the power through the motor. Supplying 40 kJ of shaft work for each kilogram requires more than 40 kJ from the electrical supply. The motor loss stays outside the refrigerant balance.',math:String.raw`w_e=w_c/\eta_m=40/0.90=44.44\ldots\ \mathrm{kJ/kg}`},
        {text:'Divide useful cooling by purchased power per unit flow.',math:String.raw`\mathrm{COP}_e=150/(40/0.90)=3.375`},
      ],
      check:'Discharge enthalpy is 450 kJ/kg. Condenser rejection of 190 kJ/kg equals cooling plus shaft work under these assumptions.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'In a four-interval day, a community center needs 40 kW of heat for 9 hours, 85 kW for 6 hours, 120 kW for 5 hours and 175 kW for 4 hours. A primary heater covers the first 100 kW in every interval without storage. Find the daily heat required from backup.',
      label:'Backup heat', unit:'kW·h', value:400, abs:0.2,
      slips:[
        {value:300,feedback:'This accounts for the highest load only. The 120 kW interval also exceeds primary capacity.'},
        {value:0,feedback:'Daily capacity exceeds total demand, but heat from low-load intervals cannot be shifted without storage.'},
      ],
      hint:'Take the positive excess above the primary limit before multiplying each interval by its hours.',
      solution:[
        {text:'Imagine a one-hour slice. Unused heater capacity at 40 kW cannot help in a later hour at 175 kW. Subtract the available rate in each slice before adding the hours.',math:String.raw`\dot Q_{b,i}=\max(0,\dot Q_i-100\ \mathrm{kW}),\qquad E_b=\sum_i\dot Q_{b,i}\,\Delta t_i`},
        {text:'The two lower bins need no backup.',math:String.raw`E_b=5\max(120-100,0)+4\max(175-100,0)`},
        {text:'Accumulate the two deficits.',math:String.raw`E_b=100+300=400\ \mathrm{kW\,h}`},
      ],
      check:'The 24-hour heat demand is 2170 kW·h, below the full-day nameplate total of 2400 kW·h. Chronological capacity still matters.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A heat-pump map and building demand are given in kW over outdoor temperatures from −15 to +10 °C. At what outdoor temperature does the heat-pump capacity exactly equal the required heating load?',
      math:String.raw`\dot Q_{\rm cap}=16+0.4T,\qquad\dot Q_{\rm load}=12-0.6T\quad (T\text{ in }^\circ\mathrm C)`,
      label:'Balance temperature', unit:'°C', value:-4, abs:0.01,
      slips:[
        {value:4,feedback:'The building needs less heat at higher outdoor temperature while the unit gains capacity. The crossing is below zero.'},
        {value:-10,feedback:'This would lower the capacity to the load value at zero. The actual demand also changes.'},
      ],
      hint:'Set both rates at the same outdoor temperature and check that the crossing belongs to the supplied range.',
      solution:[
        {text:'Collect both temperature coefficients.',math:String.raw`16+0.4T=12-0.6T\quad\Rightarrow\quad(0.4+0.6)T=-4`},
        {text:'At −4 °C both rates equal 14.4 kW. Colder conditions create a deficit.'},
      ],
      check:'At the endpoints the capacity differences have opposite signs. The linear functions have one crossing.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two moist-air streams arrive with equal total moist-air mass flow but different humidity ratios w₁ and w₂, each in kg water per kg dry air. No condensation occurs. How should their humidity ratios be weighted to obtain the outlet value?',
      correct:3,
      options:[
        {text:'Use equal weights for both moist streams.',feedback:'The ratios refer to dry-air mass. Equal moist flow does not mean equal dry flow.'},
        {text:'Use weights proportional to water vapor flow.',feedback:'This counts the water content twice in the numerator and uses the wrong basis.'},
        {text:'Use weights proportional to inlet relative humidity.',feedback:'Relative humidity depends on saturation conditions and is not a mass flow.'},
        {text:'Use weights proportional to 1/(1 + w).',feedback:'The dry-air portion of each total stream supplies the correct weight.'},
      ],
      hint:'Write each moist mass rate as dry air plus associated water vapor.',
      solution:[
        {text:'The dry-air flow follows directly from the humidity-ratio definition.',math:String.raw`\dot m_{da,i}=\dot m_{{\rm moist},i}/(1+w_i)`},
        {text:'Apply separate dry-air and vapor balances.',math:String.raw`w_o=\frac{\sum_i w_i\dot m_{da,i}}{\sum_i\dot m_{da,i}}`},
      ],
      check:'The wetter stream contains less dry air for the same total moist rate and receives slightly less weight.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'For a theoretical combustion ledger a blend contains 0.60 kmol methane and 0.40 kmol ethane. Assume complete oxidation to CO₂ and water with dry air at 21 mol% O₂. Supply 5% excess air. Find the feed quantity of dry air in kmol for this amount of blend.',
      label:'Air feed', unit:'kmol', value:13, abs:0.005,
      slips:[
        {value:2.6/.21,feedback:'This is the stoichiometric air amount. Include the specified 5% excess.'},
        {value:2.73,feedback:'This is the oxygen feed. Dry air also carries the inert portion.'},
      ],
      hint:'Compute theoretical oxygen for each fuel component, add the excess and then obtain air moles.',
      solution:[
        {text:'Methane requires 2 and ethane 3.5 moles O₂ per mole of fuel.',math:String.raw`n_{O_2,\rm th}=0.60(2)+0.40(3.5)=2.60\ \mathrm{kmol}`},
        {text:'Use the stated air composition.',math:String.raw`n_{\rm air}=1.05(2.60)/0.21=13.0\ \mathrm{kmol}`},
      ],
      check:'The incoming oxygen is 2.73 kmol, leaving 0.13 kmol unconsumed in this idealized ledger.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'An insulated water tank must deliver 240 kW·h of useful heat over one cycle. The usable temperature swing is 30 K. A discharge exchanger delivers 90% of the stored sensible heat. Assume uniform temperature, cₚ = 4.0 kJ/(kg·K) and no other losses. What minimum water mass is needed?',
      label:'Water mass', unit:'kg', value:8000, abs:0, context:'specified limit',
      limitFeedback:{
        below:"This much water falls short of the heat demand. Find the useful heat delivered by each kilogram after exchanger losses and compare in common energy units.",
        above:"The full temperature swing would deliver heat beyond the target. Divide the required useful heat by the useful heat from one kilogram."
      },
      slips:[
        {value:7200,feedback:'This assumes the full change in water energy reaches the load. Include the transfer efficiency.'},
        {value:6480,feedback:'The store needs extra internal energy to overcome losses. Divide the required useful energy by efficiency.'},
      ],
      hint:'Express the required delivery and sensible energy per kilogram in the same units.',
      solution:[
        {text:'Convert useful heat to kJ.',math:String.raw`E_u=240(3600)=864\,000\ \mathrm{kJ}`},
        {text:'Each kilogram delivers 0.9 × 4 × 30 kJ.',math:String.raw`m=864\,000/(0.90\cdot4\cdot30)=8000\ \mathrm{kg}`},
      ],
      check:'The water loses 960 000 kJ. The exchanger passes 864 000 kJ to the load.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A steady insulated turbine is reversible. The working fluid loses physical exergy between inlet and outlet while the shaft delivers work. Ignore changes of kinetic and potential energy. What is the relation between fluid exergy decrease, work and internal destruction?',
      correct:0,
      options:[
        {text:'The fluid decrease equals shaft work, with zero internal destruction.',feedback:'The reversible insulated turbine generates no entropy. Work transports the exergy away.'},
        {text:'The fluid decrease counts as destruction despite the shaft output.',feedback:'Useful work is an exergy transfer out of the control volume. A pressure decrease can occur in a reversible expansion.'},
        {text:'Reversibility makes the shaft transfer zero and conserves fluid exergy.',feedback:'A reversible steady balance includes both the material streams and shaft work.'},
        {text:'The fluid decrease covers shaft work plus positive internal destruction.',feedback:'Positive destruction requires entropy generation, which the idealized reversible case excludes.'},
      ],
      hint:'Distinguish exergy leaving through a useful transfer from exergy removed by irreversibility.',
      solution:[
        {text:'For steady adiabatic flow the exergy relation is',math:String.raw`\dot m(\psi_1-\psi_2)=\dot W_{\rm out}+T_0\dot S_{\rm gen}`},
        {text:'Reversibility sets the entropy-generation rate to zero, leaving only the work output.'},
      ],
      check:'For the corresponding real turbine, irreversible effects would make the fluid exergy drop exceed the useful work.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'Hot water flows at 3.2 kg/s through a distribution line. It leaves the source at 78 °C, arrives at the load at 74 °C, leaves the load at 49 °C and returns to the source at 46 °C. Use constant cₚ = 4.2 kJ/(kg·K) with no other heating. What percentage of the source heat rate is lost in distribution?',
      label:'Distribution loss', unit:'%', value:21.875, abs:0.01,
      slips:[
        {value:12.5,feedback:'This includes the 4 K supply drop alone. The return also cools before reaching the source.'},
        {value:28,feedback:'This uses the load heat rate as denominator. Normalize by source input.'},
      ],
      hint:'Use the source and terminal temperature spans on the same mass basis.',
      solution:[
        {text:'At the source, the water gains 32 K. At the load it gives up 25 K.',math:String.raw`\dot Q_s=\dot m c_p(78-46),\qquad\dot Q_u=\dot m c_p(74-49)`},
        {text:'Divide the difference by the source heat.',math:'\\frac{\\dot Q_s-\\dot Q_u}{\\dot Q_s}=\\frac7{32}=0.21875=21.875\\%'},
      ],
      check:'The 4 K outward and 3 K return losses account for all seven kelvins of the missing temperature change.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'Two feasible heating plants exchange rank at a modeled seasonal COP of 3.1. Existing predictions range from 2.6 to 3.6 because of uncertainty in defrost and auxiliary power. Which field study most directly resolves the decision under the same thermal service definition?',
      correct:2,
      options:[
        {text:'Record the peak compressor efficiency in one mild afternoon.',feedback:'A peak rating in a single condition cannot resolve seasonal defrost and auxiliary effects.'},
        {text:'Measure only annual input electricity at the whole building meter.',feedback:'Unrelated loads and differences in delivered heat prevent the required comparison.'},
        {text:'Log delivered heat and all electricity by duty, including defrost.',feedback:'This tests the uncertain seasonal ratio on the service boundary used in the ranking.'},
        {text:'Replace the uncertain range with its midpoint and use more decimal places.',feedback:'Rounding and averaging add no evidence about which side of the boundary applies.'},
      ],
      hint:'Find the variable that changes the preferred alternative and choose measurements spanning its numerator and denominator.',
      solution:[
        {text:'Aggregate the service and power measurements with the target bin hours.',math:String.raw`\mathrm{COP}_{\rm site}=\frac{\sum_j h_j\dot Q_{u,j}}{\sum_j h_jP_{{\rm total},j}}`},
        {text:'Retain uncertainty and compare its interval with 3.1. If the interval straddles the threshold, the measured evidence still permits both rankings.'},
      ],
      check:'A fair study includes cold starts, standby and defrost whenever those loads lie inside the stated seasonal boundary.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A pump at reference speed follows H₁(q) = 45 − 0.08q² with H in m and q in L/s. The circuit requires Hₛ(q) = 15 + 0.04q². At what percentage of reference speed does the steady flow equal 10 L/s? Use the similarity rule below and assume the resulting point is within the map.',
      math:String.raw`H_r(q)=r^2H_1(q/r)`,
      label:'Speed fraction', unit:'%', value:100*Math.sqrt(27/45), abs:0.01,
      slips:[
        {value:100*Math.sqrt(19/37),feedback:'The speed scaling also shifts the flow coordinate. Use q/r in the reference curve.'},
        {value:100*10/Math.sqrt(30/.12),feedback:'Flow need not scale directly with speed in a circuit that has static lift.'},
      ],
      hint:'Substitute the target flow into both curves while keeping the speed ratio unknown.',
      solution:[
        {text:'The reference curve must be sampled at the corresponding flow q/r. Scaling the head by the square of speed then cancels the speed factors on the quadratic term. The system curve stays fixed.',math:String.raw`r^2\left[45-0.08\left(\frac{q}{r}\right)^2\right]=45r^2-0.08q^2`},
        {text:'Apply similarity before equating the heads.',math:String.raw`H_r(10)=45r^2-8,\qquad H_s(10)=15+4=19`},
        {text:'Choose the positive speed ratio.',math:'r=\\sqrt{\\frac{27}{45}}\\approx77.46\\%'},
      ],
      check:'The resulting pump head is 27 − 8 = 19 m, composed of 15 m static lift and 4 m of flow loss.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A cogeneration module delivers 180 kW of electricity whenever it runs and has a fixed recoverable thermal rate of 240 kW. Over three successive two-hour blocks the useful heat loads are 100, 300 and 160 kW. A separate boiler covers all deficits at efficiency 0.80. No storage is available and the module runs continuously. How much boiler fuel energy is required?',
      label:'Backup fuel', unit:'kW·h', value:150, abs:0.05,
      slips:[
        {value:120,feedback:'This is the useful heat supplied by the boiler. Include its fuel conversion efficiency.'},
        {value:0,feedback:'The module produces enough total heat across six hours but cannot shift the earlier surplus to the peak.'},
      ],
      hint:'Calculate the thermal deficit independently in each block before adding anything.',
      solution:[
        {text:'The first and last loads fit inside 240 kW. Only the middle block needs backup.',math:String.raw`E_b=2(300-240)=120\ \mathrm{kW\,h}`},
        {text:'Divide useful heat by boiler efficiency.',math:String.raw`F_b=120/0.80=150\ \mathrm{kW\,h}`},
      ],
      check:'A store could change this result only if it captured the earlier surplus and met the later discharge rate.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A steady adiabatic turbine has inlet h = 1280 kJ/kg and isentropic outlet h = 760 kJ/kg at the specified discharge pressure. Isentropic efficiency is 0.85 and changes in speed and height are negligible. Which actual outlet enthalpy and interpretation are consistent?',
      correct:1,
      options:[
        {text:'668.2 kJ/kg, dividing the isentropic drop by 0.85.',feedback:'For a turbine the actual drop is smaller than the ideal drop at the same outlet pressure.'},
        {text:'838.0 kJ/kg, multiplying the isentropic drop by 0.85.',feedback:'The actual work is 0.85 × 520 = 442 kJ/kg, leaving 838 kJ/kg at discharge.'},
        {text:'646.0 kJ/kg, multiplying the isentropic outlet value by 0.85.',feedback:'Efficiency applies to differences of enthalpy and cannot depend on the chosen property datum.'},
        {text:'760.0 kJ/kg, matching the isentropic outlet value at that pressure.',feedback:'At a common pressure the actual and ideal entropies and enthalpies may differ.'},
      ],
      hint:'Apply the efficiency definition to work output rather than to an isolated property value.',
      solution:[
        {text:'The ideal specific work is the drop to the comparison state.',math:String.raw`w_s=1280-760=520\ \mathrm{kJ/kg}`},
        {text:'Recover the actual enthalpy from delivered work.',math:String.raw`h_2=1280-0.85(520)=838\ \mathrm{kJ/kg}`},
      ],
      check:'The actual turbine outlet enthalpy stays above the isentropic value, as expected for this adiabatic expansion.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'During each representative cold hour a pump spends 50 minutes delivering 12 kW heat while drawing 4 kW electrical power. For 10 minutes it defrosts, drawing 3 kW and removing 3 kW of heat from the building. The building needs 12 kW·h of heat in total over the hour. An ideal resistance heater supplies whatever the pump does not deliver. Ignore peak capacity and storage effects within the hour. Find effective heating COP including backup.',
      label:'Effective COP', unit:'', value:12/(4*50/60+3*10/60+2.5), abs:0.005,
      slips:[
        {value:3,feedback:'That is the heating-mode rating only. The defrost interval costs electricity and removes heat.'},
        {value:12/(4*50/60+3*10/60+2),feedback:'This treats defrost as zero heat delivery. It actually removes half a kW·h across the interval.'},
      ],
      hint:'Use signed thermal energy and positive electrical demand for each operating segment.',
      solution:[
        {text:'Take heat into the building as positive and count each electrical input as a draw. During defrost, the unit uses electricity and extracts heat from the building. They enter different ledgers.',math:String.raw`Q_{\rm pump}=12\left(\frac{50}{60}\right)-3\left(\frac{10}{60}\right),\qquad Q_{\rm backup}=12-Q_{\rm pump}`},
        {text:'Net heat from the heat pump is 10 − 0.5 = 9.5 kW·h. Backup supplies 2.5 kW·h.',math:String.raw`E_e=4(50/60)+3(10/60)+2.5=6.333\ \mathrm{kW\,h}`},
        {text:'Use the required heat over the entire hour.',math:String.raw`\mathrm{COP}=12/(19/3)=1.895`},
      ],
      check:'Defrost reduces useful heat while drawing power. Both effects must appear before adding backup.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'In a steady steam cycle, 25% of the flow leaves after stage 1 and mixes with returning condensate in an open feedwater heater. The stages deliver 430 and 720 kJ of shaft work, respectively, per kilogram through each stage. A condensate pump before the heater uses 4 kJ per kg of returning condensate. The boiler-feed pump after the heater uses 12 kJ per kg of main flow. Find net specific shaft work out per kg of main steam.',
      label:'Net specific work', unit:'kJ/kg', value:955, abs:0.1,
      slips:[
        {value:954,feedback:'The condensate pump handles only the fraction that went through the second turbine stage.'},
        {value:1134,feedback:'The second turbine does not receive the full main steam flow. Weight each downstream rate by its actual mass.'},
      ],
      hint:'Trace a 1 kg main-steam basis through the extraction and reunion at the heater.',
      solution:[
        {text:'The second stage and condensate pump each process 0.75 kg.',math:String.raw`w_t=430+0.75(720)=970,\qquad w_p=0.75(4)+12=15`},
        {text:'Subtract pump demand from turbine work.',math:String.raw`w_{\rm net}=970-15=955\ \mathrm{kJ/kg}`},
      ],
      check:'The two turbine stages and the two pumps have different mass bases. At zero bleed the result would be 1134 kJ/kg.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A fully charged tank has 400 kW·h of usable stored heat, a delivery rate cap of 90 kW and lossless discharge. A process needs an extra 150 kW for 90 minutes. No other loads occur and no charging is allowed during the peak. What minimum constant backup capacity is required?',
      correct:0,
      options:[
        {text:'60 kW',feedback:'The tank can contribute 90 kW throughout this interval and still retain energy.'},
        {text:'0 kW',feedback:'The energy inventory is adequate but it cannot cross the output interface quickly enough.'},
        {text:'90 kW',feedback:'This is the tank contribution. The remaining requirement is the difference from 150 kW.'},
        {text:'150 kW',feedback:'Partial discharge still reduces the power demanded from backup.'},
      ],
      hint:'Test rate and energy feasibility separately for the 1.5-hour block.',
      solution:[
        {text:'Running at the discharge cap requires only part of the inventory.',math:String.raw`E_{\rm tank}=90(1.5)=135\ \mathrm{kW\,h}<400\ \mathrm{kW\,h}`},
        {text:'The uncovered rate determines minimum backup.',math:String.raw`P_b=150-90=60\ \mathrm{kW}`},
      ],
      check:'The tank retains 265 kW·h after the block. Remaining energy cannot compensate for a rate constraint.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A steady gas turbine takes 150 MW of fuel and generates 51 MW of gross electricity. All remaining fuel energy leaves as exhaust heat. A steam cycle converts 28.0% of the exhaust heat it receives to gross electricity. Common auxiliaries draw 4.00 MW. Assume no other fuel or electrical flows. What percentage of the available exhaust heat must reach the steam cycle for a net plant export of 66.80 MW?',
      label:'Exhaust heat recovered', unit:'%', value:71.42857142857142, abs:0.005,
      slips:[
        {value:56.99855699855699, feedback:'A net export target requires the generators to supply the auxiliaries as well. Add the 4 MW to the export before finding the steam contribution.'},
        {value:47.14285714285713, feedback:'This percentage uses the full fuel input as the denominator. The heat recovery unit sees only the energy remaining in the exhaust.'},
        {value:20, feedback:'The 19.8 MW electrical shortfall equals 20% of the exhaust energy. The steam loop converts only part of the heat delivered to it.'},
      ],
      hint:'Work backward from net export to gross steam output, then to the heat the steam cycle must receive. Compare that heat with the available exhaust rate.',
      solution:[
        {text:'The plant needs 70.80 MW gross to serve the electrical auxiliaries and still meet the export. Subtract the gas turbine contribution.', math:'P_{\\rm steam}=66.80+4.00-51.00=19.80\\ \\mathrm{MW}'},
        {text:'The steam cycle needs about 70.714 MW of heat. After gas-turbine generation the exhaust has 99 MW available.', math:'\\dot Q_{\\rm steam}=19.80/0.28,\\qquad \\dot Q_{\\rm available}=150-51'},
        {text:'The required fraction compares steam heat input with available exhaust heat.', math:'\\frac{19.80}{0.28(99)}=\\frac57\\approx71.4286\\%'},
      ],
      check:'Recovering five sevenths of the 99 MW and converting 28% yields 19.80 MW gross. Adding 51 MW and subtracting 4 MW restores the 66.80 MW export.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A cold-room evaporator discharges refrigerant at 390 kJ/kg. An uninsulated suction line outside the room raises it to 400 kJ/kg at the compressor. Liquid throttles isenthalpically into the evaporator at 240 kJ/kg. The refrigerant rate is 0.20 kg/s. Which quantity describes the useful room cooling?',
      correct:3,
      options:[
        {text:'32 kW from the rise through the evaporator and suction line.',feedback:'This includes 2 kW gained from the outside suction line.'},
        {text:'2 kW from the rise across the external suction line.',feedback:'The room load is the enthalpy gain across the evaporator itself.'},
        {text:'78 kW from the enthalpy flow leaving the evaporator.',feedback:'Enthalpy has a reference datum. Thermal transfer uses an inlet-to-outlet difference.'},
        {text:'30 kW from the inlet-to-outlet rise across the evaporator.',feedback:'The evaporator gain is 150 kJ/kg at 0.20 kg/s. The subsequent warming occurs outside.'},
      ],
      hint:'Place a boundary around only the space the machine is paid to cool.',
      solution:[
        {text:'The useful temperature-control service occurs in the evaporator.',math:String.raw`\dot Q_L=0.20(390-240)=30\ \mathrm{kW}`},
        {text:'The suction line adds a separate heat source.',math:String.raw`\dot Q_{\rm line}=0.20(400-390)=2\ \mathrm{kW}`},
      ],
      check:'Both contributions enter a compressor-inlet balance, but only one removes heat from the room.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An air handler takes in 1.8 kg/s dry air at 100 kPa total pressure. The entering water-vapor partial pressure is 2.0 kPa. After cooling, humidity ratio is 0.008 kg water per kg dry air. Use the ideal-mixture relation below, collect all separated water and find the condensate rate in kg/min.',
      math:String.raw`w=0.622\,p_v/(p-p_v)`,
      label:'Condensate rate', unit:'kg/min', value:108*(.622*2/98-.008), abs:0.001,
      slips:[
        {value:108*(.622*.02-.008),feedback:'Humidity ratio divides by the dry-air partial pressure. Total pressure alone gives a different mass ratio.'},
        {value:1.8*(.622*2/98-.008),feedback:'This is in kg/s. Convert to the requested minutes or enter explicit alternative units.'},
      ],
      hint:'Use the dry-air mass rate as the same basis before and after the coil.',
      solution:[
        {text:'Convert inlet partial pressure to humidity ratio.',math:String.raw`w_i=0.622(2)/(100-2)=0.012694`},
        {text:'Balance the removed liquid mass.',math:String.raw`\dot m_l=60(1.8)(0.012694-0.008)=0.507\ \mathrm{kg/min}`},
      ],
      check:'The incoming humidity ratio exceeds the outlet value, so the water rate collected is positive.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'Two heating options deliver the same seasonal water service. The first uses 600 MW·h of boiler fuel. The second uses 180 MW·h of purchased electricity plus 120 MW·h of boiler fuel. Fixed charges are equal. For this synthetic operating-cost comparison, find the break-even ratio of electricity price per MW·h to fuel price per MW·h. Both prices are positive.',
      label:'Break-even price ratio', unit:'', value:480/180, abs:0.003,
      slips:[
        {value:600/180,feedback:'The second option retains a fuel purchase. Compare electricity with the difference in fuel.'},
        {value:180/480,feedback:'That is the reciprocal price ratio. Place electricity price in the numerator.'},
      ],
      hint:'Write the two operating costs with separate symbols for electricity and fuel prices, then set their difference to zero.',
      solution:[
        {text:'Cancel the common fixed charges and retain both fuel terms.',math:String.raw`600p_f=180p_e+120p_f`},
        {text:'Divide by the positive fuel price and electricity quantity.',math:String.raw`p_e/p_f=(600-120)/180=2.667`},
      ],
      check:'At a price ratio of two the second option costs 480 fuel-price units, below 600. A ratio of three reverses the ranking.',
    }},
  ],
} satisfies Assessment
