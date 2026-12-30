import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Energy conversion and thermal systems · Final A', minutes:160,
  description:'Test a campus heat and power plan against temperatures, simultaneous demands and auxiliary loads. Check the refrigeration, storage and distribution balances.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A campus generator consumes 1000 kW of fuel and delivers 320 kW of net electricity plus 430 kW of recoverable hot water. Only 270 kW of that heat can be used during this hour. For comparison, separate production delivers the same services with 40% fuel-to-electric efficiency and 90% boiler efficiency. Ignore distribution losses. Find the fuel saving rate of combined production relative to separate production.',
      label:'Fuel saving', unit:'kW', value:100, abs:0.1,
      slips:[
        {value:320/.4+430/.9-1000,feedback:'This credits all recoverable heat. The comparison covers actual coincident demand only.'},
        {value:-100,feedback:'The requested saving is separate fuel input minus combined fuel input.'},
      ],
      hint:'Compute the two separate fuel demands before subtracting the actual plant input.',
      solution:[
        {text:'Match the services delivered in this hour. A separate boiler would supply only 270 kW, so the other 160 kW of hot water displaces no fuel. Divide each delivered rate by its own conversion efficiency.',math:String.raw`\dot F_{\rm electric}=\frac{320}{0.40}=800\ \mathrm{kW},\qquad\dot F_{\rm heat}=\frac{270}{0.90}=300\ \mathrm{kW}`},
        {text:'Use only the useful service quantities.',math:String.raw`\dot F_{\rm sep}=320/0.40+270/0.90=1100\ \mathrm{kW}`},
        {text:'Compare against the actual common fuel input.',math:String.raw`\Delta\dot F=1100-1000=100\ \mathrm{kW}`},
      ],
      check:'The unused 160 kW of heat cannot displace boiler fuel in this hour without another demand or a store.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'Refrigerant flows steadily into an insulated expansion valve at 245 kJ/kg. There is no shaft work and changes in speed and height are negligible. At the downstream pressure the saturated liquid and vapor enthalpies are 190 and 410 kJ/kg. Which equilibrium outlet state is consistent?',
      correct:3,
      options:[
        {text:'Saturated liquid at 190 kJ/kg.',feedback:'That state would require an additional 55 kJ/kg to leave through heat or work.'},
        {text:'A mixture of quality 0.75 at 245 kJ/kg.',feedback:'The fraction 0.75 is the liquid fraction. Quality counts the vapor mass.'},
        {text:'Dry saturated vapor at 410 kJ/kg.',feedback:'The throttle has no source for the enthalpy increase needed to reach this state.'},
        {text:'A mixture of quality 0.25 at 245 kJ/kg.',feedback:'Enthalpy is unchanged and the outlet lies one quarter of the way across the two-phase interval.'},
      ],
      hint:'Use the valve energy balance first and the downstream property interval second.',
      solution:[
        {text:'The throttle passes the inlet enthalpy through.',math:String.raw`h_{\rm out}=h_{\rm in}=245\ \mathrm{kJ/kg}`},
        {text:'At the outlet pressure, 245 kJ/kg lies between the two saturation values. For each kilogram, x kilograms are vapor and the remaining 1 − x are liquid.',math:String.raw`245=(1-x)190+x(410)`},
        {text:'Find the vapor fraction at the new pressure.',math:String.raw`x=(245-190)/(410-190)=0.25`},
      ],
      check:'Recombine the phase enthalpies. Three quarters liquid and one quarter vapor give 0.75(190) + 0.25(410) = 245 kJ/kg. The inlet phase split is unspecified.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A heat pump supplies all 9 kW of heating during 300 mild hours at COP 3.6. During 150 colder hours the load is 18 kW, heat pump capacity is 12 kW and its COP is 2.4. An ideal resistance heater supplies any deficit. These COP values include all pump auxiliaries. Find the overall seasonal heating COP including resistance use.',
      label:'Seasonal COP', unit:'', value:2.25, abs:0.002,
      slips:[
        {value:3,feedback:'Averaging the two operating COP values omits backup electricity and the delivered-energy weights.'},
        {value:3.6,feedback:'This divides all heat by compressor-system electricity alone. Include the resistance heater in the denominator.'},
      ],
      hint:'Make separate heat and electricity totals for each interval.',
      solution:[
        {text:'The total delivered heating is 5400 kW·h.',math:String.raw`E_{\rm mild}=300(9/3.6)=750,\quad E_{\rm cold}=150(12/2.4+6)=1650\ \mathrm{kW\,h}`},
        {text:'Divide useful heat by all site electricity.',math:String.raw`\mathrm{COP}_{\rm season}=5400/(750+1650)=2.25`},
      ],
      check:'At the cold point the effective COP is 18/11, below the heat pump COP because of backup heat.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A cooling coil processes 2.0 kg/s of dry air. Moist-air enthalpy falls from 63 to 39 kJ per kg dry air and humidity ratio falls from 0.014 to 0.009 kg water per kg dry air. Liquid leaves the drain at 50 kJ/kg on the same enthalpy reference. Neglect work and other heat exchange. Find the positive cooling rate removed through the coil surface.',
      label:'Cooling rate', unit:'kW', value:47.5, abs:0.02,
      slips:[
        {value:48,feedback:'The air-side drop includes energy leaving with drained water. Subtract its enthalpy rate from the surface load.'},
        {value:48.5,feedback:'The liquid stream leaves the control volume carrying energy. It reduces the cooling required through the surface.'},
      ],
      hint:'Balance water mass first and then include the drain as a separate energy outlet.',
      solution:[
        {text:'Condensate leaves at the difference in water flow.',math:String.raw`\dot m_l=2(0.014-0.009)=0.010\ \mathrm{kg/s}`},
        {text:'Draw the boundary around the air and the drain. Heat removed through the coil and enthalpy carried away by liquid both leave that boundary. The dry-air flow already multiplies moist-air enthalpy, which includes the vapor.',math:String.raw`\dot m_{da}h_i=\dot m_{da}h_o+\dot m_l h_l+\dot Q_{\rm out}`},
        {text:'Use dry-air enthalpy rates for the two air streams.',math:String.raw`\dot Q_{\rm out}=2(63-39)-0.010(50)=47.5\ \mathrm{kW}`},
      ],
      check:'The coil takes 47.5 kW and the drain carries 0.5 kW, together matching the 48 kW air enthalpy drop.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An electric heating peak and a process cooling peak each last one hour. Only separate load-duration curves are available. A proposal sizes simultaneous heat recovery from those peak values. Which additional information matters most before accepting the credit?',
      correct:1,
      options:[
        {text:'The sum of the two peak durations from the sorted records',feedback:'The durations are already known. They do not show whether the peaks occur in the same hour.'},
        {text:'Paired duty and temperature histories with storage limits',feedback:'Recovery needs overlap or feasible storage, plus a temperature path that can serve the load.'},
        {text:'The mean of the two peak duties over their peak intervals',feedback:'The average does not describe coincidence or which temperature level is available.'},
        {text:'Separate duration curves with finer resolution in each high-load region',feedback:'Additional sorted values still lose the pairing between loads at a given instant.'},
      ],
      hint:'Check what must be true in one operating interval for recovered energy to change a purchase.',
      solution:[
        {text:'A heat source and useful sink must be available together unless storage carries energy across time. The heat must also reach the required temperature.'},
        {text:'Restore the paired time data, count usable transfer in each interval and propagate any store state explicitly.'},
      ],
      check:'Equal peak magnitudes can give zero useful transfer if they occur at different times with no storage.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A store starts empty. Charging takes 100 kW of thermal input for two hours at 90% charge efficiency. A 150 kW·h stored-energy limit clips excess input. During a subsequent idle interval it retains 96% of stored energy. Discharge efficiency is 80% with no rate limit. What is the maximum useful heat available after that interval?',
      label:'Useful discharged energy', unit:'kW·h', value:115.2, abs:0, context:'specified limit',
      limitFeedback:{
        below:"More heat is available after the hold. First check whether charging fills the store. Apply the retention and discharge factors once each to the stored amount.",
        above:"The store cannot deliver that much heat. Undo the discharge and idle losses in reverse order, then compare the inventory you need with the tank capacity."
      },
      slips:[
        {value:138.24,feedback:'This ignores the storage capacity that clips the charging result.'},
        {value:144,feedback:'This is the stored energy after holding. Include the loss between the store and service.'},
      ],
      hint:'Apply each constraint in the order it acts on the stored state.',
      solution:[
        {text:'The stored energy rises by 90 kW·h per hour until the tank fills. Compare that fill time with the two hours available. The last twenty minutes cannot add to the inventory.',math:String.raw`t_{\rm full}=\frac{150\ \mathrm{kW\,h}}{0.90(100\ \mathrm{kW})}=\frac53\ \mathrm h`},
        {text:'Determine the state at the end of charging.',math:String.raw`S_1=\min(150,0.90(100)(2))=150\ \mathrm{kW\,h}`},
        {text:'Apply the retention and delivery fractions.',math:String.raw`E_{\rm use}=150(0.96)(0.80)=115.2\ \mathrm{kW\,h}`},
      ],
      check:'The unclipped charging calculation would reach 180 kW·h. Capacity excludes the last 30 kW·h of potential stored energy.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A fuel ledger shows 24 MW on a lower-heating-value basis. The supplied heating values are 48 MJ/kg lower and 52 MJ/kg higher. A second fuel stream is already metered at 10 MW on the higher basis. Find the total input on the higher basis.',
      label:'Total HHV input', unit:'MW', value:36, abs:0.02,
      slips:[
        {value:34,feedback:'This adds two heat rates on different reference bases. Convert the first stream.'},
        {value:24*48/52+10,feedback:'At the same mass flow, using the larger heating value increases the first reported input.'},
      ],
      hint:'Recover the physical mass rate for the first stream before changing its energy basis.',
      solution:[
        {text:'The first fuel mass flow is fixed by its original meter.',math:String.raw`\dot m_1=24/48=0.50\ \mathrm{kg/s}`},
        {text:'Use the higher value for that mass and add the already compatible rate.',math:String.raw`\dot E_{\rm HHV}=0.50(52)+10=36\ \mathrm{MW}`},
      ],
      check:'The first rate increases by 2 MW with no change in actual fuel consumption.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A water loop must maintain 60 kPa across its remote terminal. Other pressure losses scale as flow squared and equal 120 kPa at nominal flow. Assume constant wire-to-water efficiency. At half nominal flow, what fraction of the original pump electrical power is required?',
      correct:2,
      options:[
        {text:'One eighth',feedback:'Only the flow-dependent pressure component obeys this cubic power scaling.'},
        {text:'One half',feedback:'The terminal contribution stays fixed in pressure, but the pipe losses fall with flow.'},
        {text:'One quarter',feedback:'The fixed terminal term and reduced pipe losses give a pressure ratio of one half.'},
        {text:'Three quarters',feedback:'Power depends on both pressure and volume flow. They change together.'},
      ],
      hint:'Reconstruct the required pressure at the reduced flow before comparing power.',
      solution:[
        {text:'Keep the fixed and quadratic terms separate.',math:String.raw`\Delta p_2=60+120(0.5)^2=90\ \mathrm{kPa}`},
        {text:'At constant efficiency use the pressure-flow product.',math:String.raw`P_2/P_1=0.5(90/180)=0.25`},
      ],
      check:'The lower flow requires more than the one-eighth prediction for a purely quadratic circuit.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An ideal resistance heater takes 70 kW of electrical work and delivers 70 kW of heat to an isothermal process at 350 K. At a reference environment of 300 K, find its exergy efficiency as a percentage, defined as useful heat exergy divided by electrical input exergy.',
      label:'Exergy efficiency', unit:'%', value:100/7, abs:0.01,
      slips:[
        {value:100,feedback:'Energy conversion is complete, but heat near ambient has limited work potential.'},
        {value:600/7,feedback:'This is the destroyed fraction of the work potential. The useful fraction complements it.'},
      ],
      hint:'Work input carries its full value as exergy. Apply the appropriate reservoir factor to the delivered heat.',
      solution:[
        {text:'The useful heat transfer has only 10 kW of work potential.',math:String.raw`\dot X_Q=70(1-300/350)=10\ \mathrm{kW}`},
        {text:'Compare with the supplied work.',math:'\\eta_X=\\frac{10}{70}=\\frac17\\approx14.286\\%'},
      ],
      check:'The other 60 kW of exergy is destroyed while the 70 kW energy transfer remains intact.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A campus design report says a proposed heat pump can meet the total annual heat demand. Its outlet limit is 58 °C. Space heating requires 50 °C, while a separate laboratory water circuit must receive 70 °C. No booster, mixing with a hotter stream or upgraded laboratory equipment is included. What is the strongest supported conclusion?',
      correct:0,
      options:[
        {text:'The laboratory circuit remains above the available supply temperature.',feedback:'An annual energy match cannot supply a temperature above the available outlet bound.'},
        {text:'Running longer can cover both services at the stated supply limit.',feedback:'Longer operation moves more energy at the available temperature but does not raise the stated outlet ceiling.'},
        {text:'Increasing laboratory flow can deliver water at the required 70 °C.',feedback:'Increasing flow changes a rate or temperature difference, without creating a hotter source.'},
        {text:'The supply ceiling also rules out the 50 °C space-heating service.',feedback:'The space-heating temperature is potentially available. Capacity and distribution still need independent checks.'},
      ],
      hint:'Test each service separately against the source’s available temperature before using annual energy totals.',
      solution:[
        {text:'The laboratory temperature requirement exceeds the maximum outlet by 12 K. No stated mechanism bridges the gap.'},
        {text:'Check the lower-temperature service separately under simultaneous demand and include any retained source in the annual comparison.'},
      ],
      check:'A different process temperature requirement would change the problem and would need explicit evidence.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An educational water rig has pump and required head curves as given, with q in L/s and H in m. At the resulting operating point use pump efficiency 0.75, motor efficiency 0.80, water density 1000 kg/m³ and g = 9.81 m/s². Find electrical input power. Both curves are valid between 5 and 14 L/s.',
      math:String.raw`H_p=36-0.12q^2,\qquad H_s=14+0.10q^2`,
      label:'Electrical input', unit:'kW', value:3.924, abs:0.002,
      slips:[
        {value:2.3544,feedback:'This is the useful hydraulic power. The motor and pump each require a larger input.'},
        {value:3.1392,feedback:'This is the pump shaft input. The motor also dissipates energy.'},
      ],
      hint:'Intersect the two curves, convert flow units and work upstream from delivered hydraulic power.',
      solution:[
        {text:'Head equality fixes the flow and head.',math:String.raw`q^2=22/0.22=100,\quad q=10\ \mathrm{L/s},\quad H=24\ \mathrm m`},
        {text:'Divide by both conversion efficiencies.',math:String.raw`P=1000(9.81)(0.010)(24)/(0.75\cdot0.80)=3924\ \mathrm W`},
      ],
      check:'The positive root lies within the supplied map. The hydraulic power is 60% of electrical input.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Extracting steam increases useful process heat by 300 kW while decreasing net generator output by 60 kW. Fuel input at the combined plant stays fixed. The alternative boiler delivers heat at 0.85 efficiency. Replacement electricity is generated at 0.40 fuel efficiency. All displaced services have matched demand. How does total fuel use change with extraction?',
      correct:2,
      options:[
        {text:'An increase of about 150 kW of fuel input',feedback:'This counts only replacement electricity and misses boiler fuel avoided.'},
        {text:'A decrease of about 353 kW of fuel input',feedback:'The replacement electricity consumes additional fuel under the stated comparison.'},
        {text:'A decrease of about 203 kW of fuel input',feedback:'The boiler fuel saving is about 353 kW and the electricity penalty is 150 kW of fuel.'},
        {text:'A decrease of about 240 kW of fuel input',feedback:'Useful heat and electricity have different reference conversion efficiencies. Compare their fuel consequences.'},
      ],
      hint:'Keep heat and electricity services fixed by assigning each change to its external substitute.',
      solution:[
        {text:'Calculate the two effects on external fuel.',math:String.raw`\dot F_{\rm avoided}=300/0.85,\qquad\dot F_{\rm added}=60/0.40`},
        {text:'Subtract the extra requirement from the avoided demand.',math:String.raw`\dot F_{\rm saved}=352.94-150=202.94\ \mathrm{kW}`},
      ],
      check:'If the added heat had no useful demand, the electricity penalty would remain and the conclusion would reverse.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'At fixed inlet volumetric flow and absolute pressure, a gas turbine draws 30 kg/s of ideal gas at 288 K. At 320 K its measured specific net shaft work is 145 kJ/kg. Assume the same inlet volumetric flow and pressure, a generator efficiency of 0.96 and 80 kW electrical auxiliary demand. Find net electrical delivery at 320 K.',
      label:'Net delivery', unit:'kW', value:3678.4, abs:0.2,
      slips:[
        {value:4096,feedback:'This uses the original mass flow at the warmer inlet. Density falls at fixed absolute pressure.'},
        {value:3758.4,feedback:'This is generated electricity before auxiliary demand.'},
      ],
      hint:'Update the mass flow using the inlet density ratio, then apply the hot-day work value.',
      solution:[
        {text:'At fixed inlet pressure and volume flow, mass flow is inversely proportional to absolute temperature.',math:String.raw`\dot m_2=30(288/320)=27\ \mathrm{kg/s}`},
        {text:'Convert shaft work and remove electrical auxiliaries.',math:String.raw`P_{\rm net}=0.96(27)(145)-80=3678.4\ \mathrm{kW}`},
      ],
      check:'The shaft output is 3915 kW. Both the generator loss and electrical auxiliary load reduce availability.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A refrigeration machine supplies a fixed 160 kW evaporator duty. Initially the evaporator exit and valve inlet enthalpies are 400 and 240 kJ/kg. Subcooling reduces valve inlet enthalpy to 220 kJ/kg. The valve remains isenthalpic, exit vapor state is unchanged and compressor work remains 45 kJ/kg. Neglect subcooler input for this comparison. How much compressor power is saved?',
      label:'Compressor saving', unit:'kW', value:5, abs:0.01,
      slips:[
        {value:20,feedback:'The liquid enthalpy reduction is in kJ/kg. Find the change in mass rate needed to deliver the same cooling.'},
        {value:40,feedback:'This is the new compressor power. Subtract it from the original power.'},
      ],
      hint:'Compute the required refrigerant rate for each evaporator enthalpy rise.',
      solution:[
        {text:'Use the same cooling duty in both cases.',math:String.raw`\dot m_1=160/(400-240)=1,\quad \dot m_2=160/(400-220)=8/9\ \mathrm{kg/s}`},
        {text:'Compare compressor work rates.',math:String.raw`\Delta P=45(1-8/9)=5\ \mathrm{kW}`},
      ],
      check:'The initial compressor power is 45 kW and the revised power is 40 kW. A powered subcooler would affect whole-system savings.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A regenerative cycle sends fraction y of the full boiler flow to an open feedwater heater between two turbine stages. The remaining flow expands to the condenser. Each turbine stage has a quoted enthalpy drop per kilogram passing through that stage. How should the turbine work per kilogram entering the first stage be evaluated?',
      correct:1,
      options:[
        {text:'Weight both drops by the remaining fraction 1 − y.',feedback:'The extracted mass still passes through the entire first stage.'},
        {text:'Weight the first drop by 1 and the second by 1 − y.',feedback:'Only the remaining fraction receives the low-pressure expansion.'},
        {text:'Weight the first drop by 1 and the second by y.',feedback:'Here y is the flow removed before the second stage.'},
        {text:'Weight both drops by the full inlet fraction 1.',feedback:'Return of mixed water downstream cannot restore the missed expansion work for bleed steam.'},
      ],
      hint:'Account for mass crossing each turbine stage separately.',
      solution:[
        {text:'Use one kilogram at the main inlet.',math:String.raw`m_1=1,\qquad m_2=1-y`},
        {text:'Weight the drops by the mass that traverses them.',math:String.raw`w_t=\Delta h_1+(1-y)\Delta h_2`},
      ],
      check:'At y = 0 the expression recovers both full drops. As y approaches one, the second contribution disappears.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'At the cold design point a heat pump can deliver 24 kW at COP 2.4, including its fan. It runs at full capacity. A resistance heater of unit efficiency supplies any additional heat. A shared electrical limit of 18 kW includes 3 kW of unrelated concurrent demand. Find the maximum total heating rate this arrangement can deliver at that point.',
      label:'Heating rate', unit:'kW', value:29, abs:0, context:'specified limit',
      limitFeedback:{
        below:"More heat is available. Subtract other demand and pump input from the electrical limit, then use all remaining power for resistance heating.",
        above:"The proposed heating rate needs too much backup power. Add the pump’s electrical input and other demand to the heater draw, then check the shared limit."
      },
      slips:[
        {value:32,feedback:'The full 18 kW service is not available to heating. Subtract the concurrent load.'},
        {value:36,feedback:'This treats all available electricity as if the heat pump had unlimited capacity at COP 2.4.'},
      ],
      hint:'Reserve electrical power for the unrelated load and the operating heat pump before assigning resistance backup.',
      solution:[
        {text:'The heat pump consumes 10 kW.',math:String.raw`P_b=18-3-24/2.4=5\ \mathrm{kW}`},
        {text:'Backup converts the remaining electricity to heat one for one.',math:String.raw`\dot Q_{\max}=24+5=29\ \mathrm{kW}`},
      ],
      check:'At this operating point 10 + 5 + 3 = 18 kW. The circuit has no remaining capacity for additional demand.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A steam recovery unit takes gas at 540 °C with heat capacity rate 15 kW/K. Each kilogram of steam requires 1800 kJ in the high-temperature section before the gas reaches the evaporator exit. Steam boils at 235 °C and the required gas-to-boiling approach at that exit is at least 20 K. At a requested 2.5 kg/s, find the signed margin above the minimum approach. Neglect losses.',
      label:'Approach margin', unit:'ΔK', value:-15, abs:0.02,
      slips:[
        {value:5,feedback:'That is the calculated temperature approach. Subtract the 20 K requirement to report margin.'},
        {value:15,feedback:'The actual approach is smaller than the requirement. Margin under this convention is negative.'},
      ],
      hint:'Start with the gas temperature drop in the high-temperature section alone.',
      solution:[
        {text:'At the proposed steam rate the hot section draws 4500 kW.',math:String.raw`T_g=540-2.5(1800)/15=240\,^\circ\mathrm C`},
        {text:'Compare gas exit with boiling and then apply the specified minimum.',math:String.raw`m=(240-235)-20=-15\ \mathrm K`},
      ],
      check:'The approach is positive but too small. A stack-only heat balance would miss this constraint.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two unsaturated moist-air streams mix adiabatically at fixed pressure with negligible work and kinetic changes. The mixture stays above freezing. An initial calculation with all water in the vapor phase gives a supersaturated result. How should the equilibrium outlet be found?',
      correct:3,
      options:[
        {text:'Keep the trial temperature and clip vapor to saturation at that temperature.',feedback:'Condensation changes the enthalpy balance and produces a liquid stream.'},
        {text:'Average the inlet relative humidities at the calculated mixed enthalpy.',feedback:'Relative humidity is a nonlinear property rather than a conserved water mass ratio.'},
        {text:'Use the lower inlet humidity ratio for a single gaseous outlet.',feedback:'The outlet water ledger must account for all incoming water as vapor or liquid.'},
        {text:'Solve dry-air, water and energy balances for saturated air plus liquid.',feedback:'An equilibrium state with excess water allows liquid, which carries mass and enthalpy.'},
      ],
      hint:'Ask which phase was excluded by the first calculation.',
      solution:[
        {text:'With dry-air basis and liquid outflow, water balance becomes',math:String.raw`\sum\dot m_{da,i}w_i=\dot m_{da,o}w_s(T_o)+\dot m_l`},
        {text:'Retain the condensate enthalpy in energy balance and solve for outlet temperature and liquid rate together. Verify that the liquid amount is nonnegative.'},
      ],
      check:'A mixing calculation that falls below saturation can instead use a single gaseous outlet if no other liquid enters.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A closed water network must deliver 760 kW at the terminals. An additional 40 kW is lost between source and terminals. The source supply and return temperatures differ by 16 K. Use cₚ = 4.0 kJ/(kg·K), water density 1000 kg/m³, total operating pressure rise 180 kPa and wire-to-water efficiency 0.75. Ignore pump heat in the thermal balance. Find the electrical input power required by the pump.',
      label:'Pump input', unit:'kW', value:3, abs:0.002,
      slips:[
        {value:2.85,feedback:'Using terminal heat alone understates the flow for the specified source temperature difference.'},
        {value:2.25,feedback:'That is hydraulic power. Include the specified conversion loss.'},
      ],
      hint:'Use heat at the source to establish mass flow before converting to volume flow.',
      solution:[
        {text:'Account for both terminal delivery and pipe heat loss.',math:String.raw`\dot m=(760+40)/(4\cdot16)=12.5\ \mathrm{kg/s}`},
        {text:'The thermal balance gave kilograms per second. Pressure work uses cubic metres per second. Convert using density, then multiply the pressure rise by that volume rate.',math:String.raw`\dot V=\dot m/\rho=0.0125\ \mathrm{m^3/s},\qquad P_{\rm water}=\Delta p\,\dot V=2.25\ \mathrm{kW}`},
        {text:'Combine volume flow, pressure and efficiency.',math:String.raw`P_e=180(12.5/1000)/0.75=3.0\ \mathrm{kW}`},
      ],
      check:'The units kPa·m³/s are kW. The required hydraulic rate is 2.25 kW.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A district retrofit supplies 400 MW·h of annual useful heating. A heat pump supplies 300 MW·h at seasonal COP 3.0. The rest comes from a boiler at 80% fuel efficiency. An all-boiler reference provides all 400 MW·h at the same efficiency. In this classroom comparison purchased electricity is produced at an assigned fuel efficiency of 40%. Ignore other loads. Find the annual reduction in total source fuel.',
      label:'Source fuel saving', unit:'MW·h', value:125, abs:0.1,
      slips:[
        {value:275,feedback:'This mixes purchased electricity and upstream fuel. Convert the 100 MW·h of electricity to its assigned fuel equivalent.'},
        {value:250,feedback:'This omits fuel needed by the retained boiler to supply the final 100 MW·h.'},
      ],
      hint:'Trace each delivered heat quantity back to the same source-fuel boundary.',
      solution:[
        {text:'The boiler still supplies the same 100 MW·h of useful heat in both comparisons. Only the remaining 300 MW·h changes source. Producing that service with a heat pump takes 100 MW·h of electricity, which also has an upstream fuel cost.',math:String.raw`F_{\rm pump}=\frac{300\ \mathrm{MW\,h}}{3.0}\frac{1}{0.40}=250\ \mathrm{MW\,h}`},
        {text:'Reference fuel is 400/0.8 = 500 MW·h. The new sources both require fuel.',math:String.raw`F_{\rm new}=300/(3\cdot0.4)+100/0.8=375\ \mathrm{MW\,h}`},
        {text:'Subtract on the common boundary.',math:String.raw`F_{\rm saved}=500-375=125\ \mathrm{MW\,h}`},
      ],
      check:'Under these assigned conversion factors the reduction is 25%. A different electricity source would change this comparison.',
    }},
  ],
} satisfies Assessment
