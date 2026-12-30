import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Thermodynamics · Final A', minutes:160,
  description:'From a filling experiment to a heat recovery plant, compare what a balance permits with what a performance model predicts. Use the supplied state data and take all reservoir temperatures on the absolute scale.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'An initially evacuated rigid receiver is filled from a line carrying an ideal gas at constant 340 K, with no outflow. During filling it loses 42 kJ as heat. An internal mixer takes 8.0 kJ of shaft work from outside. The final settled gas mass is 2.00 kg. Use constant cp = 1.00 and cv = 0.72 kJ/(kg·K) with a common energy datum. Neglect vessel heat capacity, kinetic and gravitational effects. Find the final gas temperature.',
      label:'Final temperature', unit:'K', value:(680-42+8)/1.44, abs:0.3,
      slips:[
        {value:(680-42-8)/1.44,feedback:'Energy enters through the mixer shaft. Add this input to the energy delivered by the flowing gas.'},
        {value:(2*.72*340-42+8)/1.44,feedback:'Mass crossing the inlet transports enthalpy. Use internal energy only for the final stored gas.'},
      ],
      hint:'Include inlet flow work in the incoming energy, then use the property appropriate for stationary gas in a fixed tank.',
      solution:[
        {text:'The line pushes gas into the receiver. That inlet flow work travels with the gas as part of its enthalpy. Once contained, the gas stores internal energy. The rigid tank contributes no moving-wall work.',math:String.raw`U_2-U_1=\int h_i\,dm_i+W_{\rm mixer,in}-Q_{\rm loss},\qquad U_1=0`},
        {text:'The incoming enthalpy and shaft input raise the stored energy. Heat loss reduces it.',math:String.raw`U_2=m c_p T_{\rm in}+W_{\rm in}-Q_{\rm loss}=680+8-42=646\ \mathrm{kJ}`},
        {text:'No mass was initially present. The final storage is internal energy.',math:String.raw`T_2=646/(2.00\times0.72)=448.61\ \mathrm K`},
      ],
      check:'Adiabatic filling without shaft work would give 472.22 K. The net 34 kJ external loss lowers this by 23.61 K while the final temperature remains above the inlet temperature.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An equilibrium sample of a fixed-composition ideal gas has known mass. The instrument list provides temperature and specific internal energy, with a calibrated ideal-gas property relation between them. Which statement about reconstructing its pressure is correct?',
      correct:1,
      options:[
        {text:'Temperature and internal energy provide two independent intensive state coordinates.',feedback:'For this ideal gas specific internal energy depends only on temperature. The readings are redundant for state determination.'},
        {text:'A further independent property such as total volume is required.',feedback:'Mass and volume would fix specific volume. The ideal equation could then determine pressure.'},
        {text:'Pressure is determined by multiplying the specific energy by mass.',feedback:'That product has units of energy. A pressure additionally requires a volume scale and the appropriate property relation.'},
        {text:'The specific heat ratio alone supplies the missing mechanical coordinate.',feedback:'A ratio of heat capacities describes the gas. It does not prescribe density at this temperature.'},
      ],
      hint:'Can the same mass have different volumes at the measured temperature without changing its specific internal energy?',
      solution:[
        {text:'An ideal gas satisfies a one-variable caloric relation.',math:String.raw`u=u(T),\qquad pV=mRT`},
        {text:'At fixed mass and temperature, doubling the volume halves pressure without changing the supplied readings. Volume or another independent coordinate is needed.'},
      ],
      check:'Two precise but dependent readings can test the caloric relation. They still cannot supply both pressure and volume.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A reversible engine operates between 750 and 300 K and draws 60 kW from the hot reservoir. Its entire shaft output drives a reversible refrigerator between 250 and 300 K. Assume no coupling losses and no other interactions. How much total heat per second enters the common 300 K reservoir?',
      label:'Heat rate to common reservoir', unit:'kW', value:240, abs:0.25,
      slips:[
        {value:216,feedback:'This is the refrigerator discharge alone. The engine also rejects heat into the common reservoir.'},
        {value:180,feedback:'This is heat removed from the 250 K reservoir. The 300 K reservoir receives both machines’ rejected heat.'},
      ],
      hint:'Compute the engine work first. Use the cooling COP at the refrigerator and then draw one boundary around both machines.',
      solution:[
        {text:'The engine delivers 36 kW, entirely consumed by the refrigerator. The refrigerator removes 180 kW from the cold space.',math:String.raw`\dot W=60(1-300/750)=36,\quad \dot Q_L=36\frac{250}{300-250}=180\quad(\mathrm{kW})`},
        {text:'Track the two heat rates arriving at 300 K separately. The engine rejects the part of its input that remains after producing work. The refrigerator rejects both the heat removed from the cold space and its shaft input.',math:String.raw`\dot Q_{\rm eng,out}=60-36=24,\qquad\dot Q_{\rm ref,out}=180+36=216\quad\text{in kW}`},
        {text:'The shared shaft is internal to the combined boundary. Both external heat inputs ultimately reach 300 K.',math:String.raw`\dot Q_{300}=60+180=240\ \mathrm{kW}`},
      ],
      check:'The reservoir entropy changes sum to 240/300 − 60/750 − 180/250 = 0 kW/K, as required for the reversible pair.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A closed system completes one cycle. It absorbs 900 kJ at a 600 K boundary and rejects 550 kJ at a 300 K boundary. There are no other heat interactions. For an environment at 285 K, determine the lost work per cycle due to entropy generation inside this boundary.',
      label:'Lost work', unit:'kJ', value:95, abs:0.12,
      slips:[
        {value:350,feedback:'This is actual net work from the first law. Lost work measures the effect of entropy generation.'},
        {value:100,feedback:'This uses the rejection boundary temperature instead of the specified environmental temperature.'},
      ],
      hint:'The cyclic system has zero entropy change over the period. Infer generation from the entropy carried with heat.',
      solution:[
        {text:'Take heat into the system as positive. Entropy can cross with heat and can be generated inside. A cycle restores the system entropy, so the generated amount must offset the net entropy leaving with heat.',math:String.raw`0=\Delta S_{\rm sys}=\frac{900}{600}-\frac{550}{300}+S_{\rm gen}`},
        {text:'Sum signed entropy transfers, then use zero cycle storage.',math:String.raw`S_{\rm gen}=550/300-900/600=1/3\ \mathrm{kJ/K}`},
        {text:'Multiply by the specified environmental temperature.',math:String.raw`W_{\rm lost}=T_0 S_{\rm gen}=285(1/3)=95\ \mathrm{kJ}`},
      ],
      check:'The engine delivers 350 kJ. The net work potential in the two heat transfers is 900(1 − 285/600) − 550(1 − 285/300) = 445 kJ. The difference is 95 kJ.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A saturated mixture at 400 kPa absolute has measured internal energy 1030 kJ/kg. Its liquid and vapor endpoint data are given below, with enthalpies in kJ/kg and specific volumes in m³/kg. Determine vapor quality as a percentage of mass.',
      math:String.raw`h_f=610,\ v_f=0.0011,\qquad h_g=2750,\ v_g=0.46`,
      label:'Vapor quality', unit:'%', value:100*(1030-(610-400*.0011))/((2750-400*.46)-(610-400*.0011)), abs:0.025,
      slips:[
        {value:100*(1030-610)/(2750-610),feedback:'The measured property is internal energy. First put both saturation endpoints on that basis.'},
        {value:100*(2566-1030)/(2566-609.56),feedback:'That gives the liquid mass percentage. Vapor mass grows from zero at the lower internal-energy endpoint.'},
      ],
      hint:'Recover each endpoint internal energy from its own enthalpy and specific volume. Interpolate only after matching the property basis.',
      solution:[
        {text:'Subtract flow work at the common saturation pressure.',math:String.raw`u_f=610-400(0.0011)=609.56,\quad u_g=2750-400(0.46)=2566\quad(\mathrm{kJ/kg})`},
        {text:'The measured value lies between the endpoints. Its interval fraction is vapor mass fraction.',math:'x=\\frac{1030-609.56}{2566-609.56}\\approx21.490\\%'},
      ],
      check:'The vapor quality is below one quarter. Substituting this fraction into the mixture enthalpy and subtracting pressure times the mixture volume recovers 1030 kJ/kg.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A steady adiabatic compressor and turbine each have isentropic efficiency 0.80 relative to their own inlet state and outlet pressure. Neglect changes in kinetic and gravitational energy. How do actual outlet enthalpies compare with their isentropic references?',
      correct:2,
      options:[
        {text:'Lower for the compressor and lower for the turbine.',feedback:'A turbine with a smaller enthalpy drop leaves more enthalpy at its exhaust. A compressor needs a larger rise.'},
        {text:'Lower for the compressor and higher for the turbine.',feedback:'A lower compressor outlet would imply less input than the isentropic minimum.'},
        {text:'Higher for the compressor and higher for the turbine.',feedback:'The turbine supplies less work and the compressor consumes more. Both effects raise the actual outlet enthalpy above its reference.'},
        {text:'Higher for the compressor and lower for the turbine.',feedback:'A lower turbine outlet implies a larger extracted enthalpy drop than the ideal reference permits.'},
      ],
      hint:'Distinguish the work-producing and work-consuming efficiency ratios. Compare outlet levels after computing drops and rises.',
      solution:[
        {text:'The turbine delivers 80% of the ideal enthalpy drop.',math:String.raw`h_{2,t}=h_{1,t}-0.80(h_{1,t}-h_{2s,t})>h_{2s,t}`},
        {text:'The compressor must supply 125% of the ideal enthalpy rise.',math:String.raw`h_{2,c}=h_{1,c}+(h_{2s,c}-h_{1,c})/0.80>h_{2s,c}`},
      ],
      check:'At efficiency one both actual exits would coincide with the isentropic references at their respective pressures.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A fixed mass of gas in a rigid sealed vessel changes from 5.00 MPa absolute at 350 K and Z = 0.92 to 420 K with measured Z = 1.04. What absolute pressure follows from the two compressibility measurements?',
      label:'Final absolute pressure', unit:'MPa', value:5*420*1.04/(350*.92), abs:0.008,
      slips:[
        {value:6,feedback:'This uses only the temperature ratio. The measured compressibility factors differ.'},
        {value:6*.92/1.04,feedback:'At fixed specific volume and temperature the pressure is proportional to Z. Check the placement of the correction ratio.'},
      ],
      hint:'Use the common specific volume to eliminate gas inventory and the gas constant between states.',
      solution:[
        {text:'For a fixed composition at fixed specific volume, pressure divided by ZT stays constant.',math:String.raw`p_1/(Z_1 T_1)=p_2/(Z_2 T_2)=R/v`},
        {text:'Substitute the two measured factors in the same order as the temperature ratio.',math:String.raw`p_2=5.00\frac{1.04(420)}{0.92(350)}=6.7826\ \mathrm{MPa}`},
      ],
      check:'The factor Z rises as well as temperature, so the pressure rise exceeds 20%. This calculation uses measured factors and does not predict Z from a new state.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'An ideal Brayton cycle holds the compressor inlet at 300 K and the turbine inlet at 1200 K. Both machines are isentropic. They have the same high-to-low pressure ratio, with no pressure losses elsewhere. For a gas with constant specific heats and k = 1.4, the compressor discharge may be at most 540 K. Find the pressure ratio that maximizes net specific work under that limit.',
      math:String.raw`a=\frac{T_2}{T_1}=r_p^{(k-1)/k},\qquad \frac{w_{\rm net}}{c_p}=T_3(1-1/a)-T_1(a-1)`,
      label:'Pressure ratio', unit:'', value:(540/300)**3.5, abs:0.014,
      slips:[
        {value:2**3.5,feedback:'The unconstrained optimum gives a compressor exit of 600 K. Check it against the discharge limit.'},
        {value:1.8,feedback:'The ratio of absolute temperatures reaches 540/300. Its exponent in the pressure relation is less than one.'},
      ],
      hint:'Translate the discharge ceiling into an interval for a. Check the slope of the given work throughout that interval.',
      solution:[
        {text:'The compressor constraint limits the temperature ratio before any work comparison.',math:String.raw`1\le a\le 540/300=1.8`},
        {text:'The work still rises at the warmest allowed exit. Its stationary point at a = 2 would require 600 K.',math:String.raw`\frac{d(w_{\rm net}/c_p)}{da}=\frac{1200}{a^2}-300>0\quad(1\le a\le1.8)`},
        {text:'The maximum therefore lies at the upper endpoint. Convert that temperature ratio back to the pressure ratio.',math:String.raw`r_p=1.8^{1.4/0.4}\approx7.82445`},
      ],
      check:'The exact ratio returns 540 K at the compressor exit. At a = 1.7 the net work divided by specific heat is 284.1 K, below 293.3 K at the limit.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A piston moves through a rapid expansion. A pressure transducer remote from the face records a value different from the measured average normal pressure acting directly on the moving face. The piston slides as a rigid plane. Which quantity determines the instantaneous rate of boundary work by the gas?',
      correct:0,
      options:[
        {text:'Average pressure on the moving face times its swept volume rate',feedback:'This evaluates the normal force times the velocity at the actual moving boundary.'},
        {text:'Remote pressure times the swept volume rate',feedback:'The record explicitly shows that this sensor does not measure the traction on the moving face.'},
        {text:'Atmospheric pressure times the swept volume rate',feedback:'This term would describe displacement of the surroundings. The piston can also accelerate or drive another load.'},
        {text:'Difference between remote and face pressure times the swept volume rate',feedback:'The pressure difference can indicate internal gradients. It is not the normal force exerted on the moving face.'},
      ],
      hint:'Start with the local product of traction and surface velocity. The face velocity is uniform across a translating rigid piston.',
      solution:[
        {text:'The force from the gas is the face integral of the normal traction magnitude.',math:String.raw`F_b=A\bar p_b`},
        {text:'Multiply by the piston speed. The swept volume rate is area times speed.',math:String.raw`\dot W_b=F_b\dot x=\bar p_b A\dot x=\bar p_b\dot V`},
      ],
      check:'A stationary face transmits zero moving-boundary power even under large pressure. A remote pressure is interchangeable only if it represents the face traction.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A steady Rankine plant admits 5.0 kg/s of vapor to its turbine at 3350 kJ/kg. After a first expansion to 2900 kJ/kg, 20% of the inlet mass leaves for process heating. The remainder expands to 2350 kJ/kg. Total pump shaft input is 55 kW. Neglect heat loss and kinetic or elevation changes in the shaft devices. Find the net shaft power delivered.',
      label:'Net shaft power', unit:'kW', value:4395, abs:3,
      slips:[
        {value:4945,feedback:'This sends the full flow through both stages. Extraction reduces the second-stage mass rate.'},
        {value:4450,feedback:'This is gross turbine power. Subtract the stated pump input.'},
      ],
      hint:'Draw a mass stream at the extraction point. Apply each stage’s enthalpy drop only to the flow traversing that stage.',
      solution:[
        {text:'Trace a kilogram of extracted steam through the first expansion only. It contributes to that stage’s work before leaving for heating. The second stage sees only the unextracted stream.',math:String.raw`\dot m_{\rm bleed}=0.20(5)=1\ \mathrm{kg/s},\qquad \dot m_{\rm second}=5-1=4\ \mathrm{kg/s}`},
        {text:'All five kilograms per second undergo the first drop and four continue.',math:String.raw`\dot W_t=5(3350-2900)+4(2900-2350)=4450\ \mathrm{kW}`},
        {text:'Subtract the pump demand once.',math:String.raw`\dot W_{\rm net}=4450-55=4395\ \mathrm{kW}`},
      ],
      check:'A single boundary around both turbine stages gives 5(3350) − 1(2900) − 4(2350) = 4450 kW before pump demand.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A closed system completes a clockwise rectangle on a pressure–volume plot, with pressure vertical and volume horizontal. Pressure ranges from 120 to 420 kPa, volume from 0.020 to 0.050 m³. The path is quasistatic and boundary work is the only work. Which pair describes the cycle?',
      correct:3,
      options:[
        {text:'Net heat out 9 kJ and net work in 9 kJ',feedback:'This corresponds to reversing the cycle direction. Here expansion occurs at higher pressure than compression.'},
        {text:'Net heat in 12.6 kJ and net work out 12.6 kJ',feedback:'That counts the high-pressure expansion but omits the low-pressure compression.'},
        {text:'Zero net heat and zero net work',feedback:'The system returns to its starting energy. Work and heat can each have nonzero cycle integrals.'},
        {text:'Net heat in 9 kJ and net work out 9 kJ',feedback:'The enclosed area is positive for clockwise traversal. Zero energy change then requires positive net heat.'},
      ],
      hint:'Identify the direction of the upper horizontal leg. The two vertical legs have zero swept volume.',
      solution:[
        {text:'Subtract compression work magnitude from expansion work.',math:String.raw`W_{\rm cycle}=(420-120)(0.050-0.020)=9.0\ \mathrm{kJ}`},
        {text:'The total stored energy returns to its original value.',math:String.raw`\Delta E_{\rm cycle}=0=Q_{\rm cycle}-W_{\rm cycle}`},
      ],
      check:'The net work equals the area in kPa·m³. Reversing the traversal switches both signs without changing the area magnitude.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A cogeneration station can deliver 120 kW of net electricity and 500 kW of useful heat at a constant process temperature of 375 K. Use a reference environment of 300 K. Count the electricity at its full work value and value the heat at its reversible work potential against the environment. Find the combined delivered work potential rate.',
      label:'Delivered work potential', unit:'kW', value:220, abs:0.25,
      slips:[
        {value:620,feedback:'That is delivered energy per time. Only part of the heat can in principle become work against this environment.'},
        {value:100,feedback:'That is the work potential of the heat alone. Include the net electrical output.'},
      ],
      hint:'Separate the electrical output from the thermal service. Apply a reversible-engine factor only to the latter.',
      solution:[
        {text:'The process heat has a work-value fraction set by its absolute temperature.',math:String.raw`\dot B_Q=(1-300/375)(500)=100\ \mathrm{kW}`},
        {text:'Electricity is already work. Add it without a thermal conversion factor.',math:String.raw`\dot B_{\rm delivered}=120+100=220\ \mathrm{kW}`},
      ],
      check:'If the process temperature approached the environment, the heat contribution would tend to zero even at fixed heat rate. Generator output remains 120 kW.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A steady liquid pump raises a stream by 20 m and increases specific enthalpy by 3.0 kJ/kg. Inlet and outlet speeds are 4 and 12 m/s. The pump receives 4.50 kW of shaft power and loses 0.30 kW of heat. Use g = 9.81 m/s². Find mass flow rate.',
      label:'Mass flow', unit:'kg/s', value:4.2/(3+.064+.1962), abs:0.002,
      slips:[
        {value:1.4,feedback:'This ignores the changes in speed and height. Include those mechanical terms per kilogram.'},
        {value:4.5/(3+.064+.1962),feedback:'Heat escapes through the casing. The stream receives less than the shaft power.'},
      ],
      hint:'Construct the total energy rise per kilogram before dividing the power available to the stream by that rise.',
      solution:[
        {text:'Use kJ/kg throughout the transported-energy change.',math:String.raw`\Delta\theta=3.0+(12^2-4^2)/2000+9.81(20)/1000=3.2602\ \mathrm{kJ/kg}`},
        {text:'The heat loss subtracts from shaft input.',math:String.raw`\dot m=(4.50-0.30)/3.2602=1.2883\ \mathrm{kg/s}`},
      ],
      check:'The speed and height terms are both positive, so the mass rate is smaller than the estimate using enthalpy alone.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'In a steady two-stream exchanger, measured hot-side enthalpy flow decreases by 85 kW and cold-side enthalpy flow increases by 78 kW. Neither stream mixes with the other. Assume exact measurements, no shaft work and negligible kinetic or gravitational changes. What does a boundary around the complete exchanger establish?',
      correct:1,
      options:[
        {text:'The separating wall transfers 85 kW to the cold stream.',feedback:'The loss location is not specified. The complete boundary does not determine the internal wall duty.'},
        {text:'The exchanger releases 7 kW of heat to its surroundings.',feedback:'The incoming enthalpy rate exceeds the outgoing enthalpy rate by 7 kW. The boundary must reject the difference.'},
        {text:'The shell accumulates internal energy at a rate of 7 kW.',feedback:'Steady operation excludes a systematic change of shell energy.'},
        {text:'Keeping the streams separate prevents heat loss to the room.',feedback:'Physical separation prevents mass exchange between streams. The shell can still exchange heat with its surroundings.'},
      ],
      hint:'Cancel internal transfers when summing the two stream balances. Retain only what crosses the complete boundary.',
      solution:[
        {text:'The hot side loses 85 kW as the cold side gains 78 kW.',math:String.raw`\Delta\dot H_{\rm streams}=-85+78=-7\ \mathrm{kW}`},
        {text:'At steady state with no work this equals the net heat input. The sign therefore means a net heat loss to the exterior.'},
      ],
      check:'A loss located entirely on the hot side and one entirely on the cold side can satisfy the same external balance with different wall duties.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A motor draws 110 kW electrically and delivers 90% of this power to a steady compressor shaft. An ideal gas enters at 295 K and leaves at 470 K. Its constant cp is 1.02 kJ/(kg·K) and mass rate is 0.50 kg/s. Neglect speed and elevation changes. The motor rejects its losses separately. Find the magnitude of heat leaving the compressor casing alone, excluding motor losses.',
      label:'Compressor heat loss', unit:'kW', value:9.75, abs:0.015,
      slips:[
        {value:20.75,feedback:'This includes heat from the motor as well as the compressor. Draw the boundary at the shaft coupling.'},
        {value:11,feedback:'This is the motor loss. Calculate the shaft input and compare it with the stream enthalpy rise.'},
      ],
      hint:'First find power crossing the shaft coupling. The gas gains only the portion represented by its enthalpy rise.',
      solution:[
        {text:'Place the boundary around the compressor alone. Its input is mechanical power at the coupling. At steady state the difference between that shaft input and the enthalpy rise of the stream leaves through the casing.',math:String.raw`\dot W_{\rm shaft,in}=\dot m\,c_p(T_o-T_i)+\dot Q_{\rm casing,out}`},
        {text:'The motor delivers 99 kW to the compressor. The gas gains 89.25 kW.',math:String.raw`\dot W_{\rm shaft}=110(0.90),\qquad \Delta\dot H=0.50(1.02)(470-295)=89.25`},
        {text:'Only the difference leaves the compressor casing.',math:String.raw`\dot Q_{\rm loss}=99-89.25=9.75\ \mathrm{kW}`},
      ],
      check:'The motor loss of 11 kW plus the casing loss of 9.75 kW and the stream gain of 89.25 kW account for 110 kW at the terminals.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'An engine proposal specifies only two heat reservoirs, at 800 and 320 K. Each steady cycle absorbs 1000 kJ from the hot reservoir, rejects 440 kJ to the cold one and delivers 560 kJ of net work. No other transfers occur. Which assessment follows from the first and second laws alone?',
      correct:3,
      options:[
        {text:'The first law fails because work exceeds heat rejection.',feedback:'Work need not be smaller than rejection. Check their sum against heat absorbed.'},
        {text:'The second law fails because the efficiency exceeds 50%.',feedback:'The reversible limit depends on both absolute reservoir temperatures. It can exceed 50%.'},
        {text:'The energy balance establishes reversible operation.',feedback:'A reversible heat ratio would equal the reservoir temperature ratio. Here the rejection fraction is larger.'},
        {text:'The energy balance closes with positive entropy generation.',feedback:'The energy balance closes and the total reservoir entropy rises. A working cycle with the stated performance would still need to be demonstrated.'},
      ],
      hint:'Check energy conservation and the signed entropy changes of both reservoirs separately.',
      solution:[
        {text:'The work and rejection total the input. The efficiency of 0.56 lies below the reversible ceiling.',math:String.raw`\eta_{\rm rev}=1-320/800=0.60`},
        {text:'The working fluid returns to its original state. Total entropy generation for the composite is positive.',math:String.raw`S_{\rm gen}=440/320-1000/800=0.125\ \mathrm{kJ/K}`},
      ],
      check:'These two balances test consistency of the specified exchanges. They do not determine component losses, pressure ratios or whether any proposed hardware can achieve them.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A constant-heat-capacity ideal gas enters a steady adiabatic compressor at 300 K and 100 kPa absolute. The exit temperature is 540 K. With cp = 1.005 and R = 0.287 kJ/(kg·K), find the largest absolute outlet pressure allowed by the entropy balance. There is one inlet and one outlet.',
      label:'Outlet pressure limit', unit:'kPa', value:100*1.8**(1.005/.287), abs:0.7,
      slips:[
        {value:180,feedback:'That ratio holds at constant specific volume. A compressor is not constrained to that volume.'},
        {value:100*1.8**(.287/1.005),feedback:'In the entropy expression the pressure logarithm is multiplied by R. Divide the temperature term by R.'},
      ],
      hint:'At fixed exit temperature, increasing pressure reduces outlet entropy. Locate the limiting case of zero generation.',
      solution:[
        {text:'With no heat transfer the outlet entropy cannot be lower than the inlet entropy.',math:String.raw`0\le c_p\ln(540/300)-R\ln(p_2/100)`},
        {text:'The reversible boundary gives the highest compatible pressure.',math:String.raw`p_{2,\max}=100(1.8)^{1.005/0.287}\ \mathrm{kPa}\approx783.25\ \mathrm{kPa}`},
      ],
      check:'At these temperatures an irreversible adiabatic compressor gives a lower pressure. Treat 783.25 kPa as a rounded report. For a ceiling stated in hundredths of a kilopascal, round down to 783.24 kPa.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A steady adiabatic nozzle has inlet speed 150 m/s. The isentropic outlet at the measured back pressure has an enthalpy 80 kJ/kg below inlet enthalpy. Actual exit speed is 390 m/s. Define nozzle efficiency as actual kinetic energy increase divided by the isentropic increase. Neglect elevation change. Find the efficiency in percent.',
      label:'Nozzle efficiency', unit:'%', value:81, abs:0.08,
      slips:[
        {value:95.0625,feedback:'This uses all exit kinetic energy as a gain. Remove inlet kinetic energy first.'},
        {value:100*390**2/(150**2+160000),feedback:'This divides final kinetic energies instead of comparing increases.'},
      ],
      hint:'Use the inlet speed in the actual kinetic energy change. The reference enthalpy drop gives the isentropic change directly.',
      solution:[
        {text:'Convert the actual speed change to an energy increase per unit mass.',math:String.raw`\Delta ke=(390^2-150^2)/2000=64.8\ \mathrm{kJ/kg}`},
        {text:'The reference increase is 80 kJ/kg by the steady adiabatic balance.',math:'\\eta_n=\\frac{64.8}{80}=0.810=81.0\\%'},
      ],
      check:'A lossless reference speed would be √(150² + 160000) ≈ 427.2 m/s. The actual exit is slower, as the efficiency suggests.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'Subcooled refrigerant enters a steady insulated throttling valve at 216 kJ/kg in run A. An upstream cooler lowers this inlet enthalpy by 4 kJ/kg in run B. At the common outlet pressure the saturated liquid and vapor enthalpies are 214 and 414 kJ/kg. Assume equilibrium outlets, no solid phase, no shaft work and negligible kinetic and elevation changes. Which outlet states follow?',
      correct:0,
      options:[
        {text:'A has 1% vapor by mass. B is subcooled liquid.',feedback:'Only A has enough enthalpy at the outlet pressure to form vapor. The extra cooling takes B below the saturated-liquid value.'},
        {text:'A has 1% vapor by mass. B is saturated liquid.',feedback:'B falls below the saturated-liquid enthalpy. Arbitrarily setting its quality to zero would leave an energy mismatch.'},
        {text:'A is subcooled liquid. B is subcooled liquid.',feedback:'A subcooled inlet can flash at lower pressure. Test A against the saturation enthalpies at the outlet.'},
        {text:'A has 1% vapor by mass. B has 3% vapor by mass.',feedback:'Upstream cooling removes 4 kJ/kg. Adding this amount instead would increase the enthalpy available for vaporization.'},
      ],
      hint:'Balance each valve separately. Check the interval for a two-phase state before interpreting any computed mass fraction.',
      solution:[
        {text:'Each steady valve preserves its own inlet enthalpy. Run A ends between the saturated values, so the mixture relation applies.',math:String.raw`x_A=\frac{216-214}{414-214}=0.010`},
        {text:'Run B ends below the two-phase interval. A negative formal quality would signal that the mixture formula no longer applies.',math:String.raw`h_B=216-4=212\ \mathrm{kJ/kg}<h_f`},
      ],
      check:'Removing exactly 2 kJ/kg upstream would bring the outlet just to saturated liquid. Run B removes twice that amount.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A steady heat-driven plant reports 1500 ± 20 kW of external heat input, 420 ± 5 kW of net electric output, 650 ± 10 kW of delivered process heat and 360 ± 8 kW of accounted rejection. Treat the errors as independent hard bounds. Suppose the only missing crossing is another outward heat loss. What is its smallest magnitude consistent with the readings?',
      label:'Minimum missing loss', unit:'kW', value:27, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Even at minimum input and maximum known outputs, this loss leaves energy unaccounted for. Include every outward crossing in the balance.",
        above:"A smaller loss can close the balance. Minimize the incoming heat while maximizing each known output within its own bounds."
      },
      slips:[
        {value:70,feedback:'This is the nominal residual. Choose error endpoints that make the missing outward term as small as possible.'},
        {value:113,feedback:'These endpoints maximize the missing loss. Use the lowest input and highest measured outputs for the minimum.'},
      ],
      hint:'Express the missing outward rate as input minus every known output. Examine each coefficient’s sign.',
      solution:[
        {text:'At nominal readings the residual is positive.',math:String.raw`R=1500-420-650-360=70\ \mathrm{kW}`},
        {text:'Minimize the input and maximize each subtracted term. The hard bounds allow all these endpoints together.',math:String.raw`R_{\min}=1480-425-660-368=27\ \mathrm{kW}`},
      ],
      check:'Even the best closing combination leaves a positive residual. The balance gives a magnitude under the assumed missing crossing, without locating a leak.',
    }},
  ],
} satisfies Assessment
