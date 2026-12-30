import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Thermodynamics · Midterm B', minutes:100,
  description:'Trace energy through closed paths and steady devices. Pressure is absolute unless a gauge or vacuum reading is specified. Use positive heat input and positive work output for signed balances.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A piston cylinder admits gas through a port while its piston moves outward. Choose the region inside the cylinder up to the moving piston face and across the inlet port as the system for the filling process. What description applies?',
      correct:2,
      options:[
        {text:'A closed system. The piston prevents mass transfer.',feedback:'Mass crosses the inlet plane even though none passes through the piston.'},
        {text:'A fixed-volume system. The cylinder wall stays in place.',feedback:'The piston face is part of the boundary. It changes the enclosed volume.'},
        {text:'An open system. Gas enters as the boundary moves.',feedback:'The inlet transports mass and energy. The moving piston also allows displacement work.'},
        {text:'An isolated system. Wall insulation would suffice.',feedback:'Insulation limits heat transfer. It leaves both inlet energy transport and piston work possible.'},
      ],
      hint:'Follow a parcel through the port, then follow a small patch on the piston face.',
      solution:[
        {text:'The inlet crosses the selected surface and changes the mass inventory.',math:String.raw`\frac{dm}{dt}=\dot m_{\rm in}`},
        {text:'The swept volume changes as the piston moves. A nonzero pressure there can transmit work.',math:String.raw`\delta W_b=p_b\,dV`},
      ],
      check:'Closing the inlet would eliminate mass transfer while leaving a possible moving boundary. Fixing the piston alone would have the opposite effect.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A saturated mixture has total mass 5.00 kg, specific enthalpy 830 kJ/kg and saturated endpoint enthalpies 430 and 2430 kJ/kg for liquid and vapor. Their specific volumes are 0.0011 and 0.650 m³/kg. What percentage of the occupied volume belongs to vapor?',
      label:'Vapor volume fraction', unit:'%', value:100*.65/(.65+4*.0011), abs:0.012,
      slips:[
        {value:20,feedback:'This is the vapor mass percentage. Vapor occupies much more volume for the same mass.'},
        {value:100*4*.0011/(.65+4*.0011),feedback:'This is the volume fraction of liquid. The vapor occupies its complement.'},
      ],
      hint:'Let the enthalpy determine vapor mass first. Multiply each phase mass by its own specific volume.',
      solution:[
        {text:'Use the saturated enthalpy difference to determine quality and phase masses.',math:String.raw`x=(830-430)/(2430-430)=0.20,\quad m_g=1,\quad m_f=4\ \mathrm{kg}`},
        {text:'The volume fraction compares vapor volume with total volume.',math:'\\frac{V_g}{V}=\\frac{1(0.650)}{1(0.650)+4(0.0011)}\\approx99.328\\%'},
      ],
      check:'The liquid contributes 80% of the mass and less than 1% of the volume. Sight-glass level should be interpreted with the vessel geometry.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A rigid vessel contains one gas. Before withdrawal its state is 8.0 MPa, 320 K and Z = 0.86. After withdrawal the settled state is 3.0 MPa, 300 K and Z = 0.95. Pressures are absolute. What percentage of the initial mass left the vessel? Assume unchanged composition.',
      math:String.raw`pV=ZmRT`,
      label:'Mass withdrawn', unit:'%', value:100*(1-3*.86*320/(8*.95*300)), abs:0.04,
      slips:[
        {value:60,feedback:'This is the ideal-gas estimate with both compressibility factors set to one.'},
        {value:100*3*.86*320/(8*.95*300),feedback:'This is the final percentage retained. The withdrawn share is its complement.'},
      ],
      hint:'Divide the final mass equation by the initial one. The unchanged vessel volume and gas constant cancel.',
      solution:[
        {text:'Each inventory varies as absolute pressure divided by ZT at fixed volume.',math:'\\frac{m_2}{m_1}=\\frac{3.0}{8.0}\\frac{0.86}{0.95}\\frac{320}{300}\\approx0.362105'},
        {text:'Subtract the retained share from unity on the original mass basis.',math:'1-\\frac{m_2}{m_1}\\approx63.7895\\%'},
      ],
      check:'The initial gas has the smaller compressibility factor, which raises its inventory more strongly above the ideal estimate. The fractional withdrawal therefore exceeds 60%.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A rail vehicle and its motor, total mass 12 kg, climb 15 m as their speed rises from 5 to 25 m/s. Drive wheels roll without slipping on a fixed rail. An external lead supplies 8.0 kJ and the vehicle loses 1.20 kJ as heat. Neglect rotating inertia, drag and all other boundary transfers. Use g = 9.81 m/s². Find the signed change in internal energy, excluding bulk kinetic and gravitational energy.',
      label:'Internal energy change', unit:'kJ', value:1.4342, abs:0.002,
      slips:[
        {value:6.8,feedback:'This is the gain in total energy. Part of it goes into bulk motion and elevation.'},
        {value:3.2,feedback:'This accounts for the change of speed but leaves out the increase in gravitational potential.'},
      ],
      hint:'First calculate the total energy delivered. Allocate it among internal, kinetic and gravitational terms.',
      solution:[
        {text:'Compute the mechanical-energy changes in kJ.',math:String.raw`\Delta KE=12(25^2-5^2)/2000=3.60,\quad \Delta PE=12(9.81)(15)/1000=1.7658`},
        {text:'Subtract these increases from the net input.',math:String.raw`\Delta U=8.0-1.20-3.60-1.7658=1.4342\ \mathrm{kJ}`},
      ],
      check:'The three gains sum to 6.80 kJ. The electrical input is work on the module, so it enters the balance with a positive contribution.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A gas expands quasistatically along the stated pressure law from p₁ = 640 kPa and V₁ = 0.040 m³ to V₂ = 0.160 m³. Pressures are absolute. During the process total internal energy drops by 18.0 kJ. Neglect other forms of stored energy and all work except boundary work. Find the signed heat input.',
      math:String.raw`pV^{1.5}=\text{constant}`,
      label:'Heat into the gas', unit:'kJ', value:7.6, abs:0.01,
      slips:[
        {value:-43.6,feedback:'The expansion work is positive output. Add it to the internal energy change to obtain heat input.'},
        {value:25.2,feedback:'This uses the straight chord between the endpoint pressures. The specified pressure law is curved.'},
      ],
      hint:'Recover the final pressure before integrating the boundary work. Then use the signed first law.',
      solution:[
        {text:'At four times the initial volume the pressure is one eighth as large.',math:String.raw`p_2=640(0.040/0.160)^{1.5}=80\ \mathrm{kPa}`},
        {text:'Volume rises, so the positive pressure produces positive work by the gas. Integrate the given power law with exponent n = 1.5. Replacing the integration constant at each endpoint with pVⁿ simplifies the antiderivative.',math:String.raw`W_b=\int_{V_1}^{V_2}C V^{-n}\,dV=\left[\frac{C V^{1-n}}{1-n}\right]_{V_1}^{V_2}=\frac{p_2V_2-p_1V_1}{1-n}`},
        {text:'Integrate the polytropic path and add the internal energy change.',math:String.raw`W_b=\frac{80(0.160)-640(0.040)}{1-1.5}=25.6\ \mathrm{kJ},\quad Q=-18.0+25.6=7.60\ \mathrm{kJ}`},
      ],
      check:'A positive heat input is consistent with an internal energy drop because the gas delivers even more work during expansion.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A rigid tank exchanges gas through open inlet and outlet valves for ten minutes. The inlet and outlet mass flow rates match exactly throughout. The well-mixed gas warms steadily by 12 K. Assume a fixed-composition ideal gas with positive specific heat. Which conclusion is justified?',
      correct:0,
      options:[
        {text:'The gas inventory gains internal energy at constant mass.',feedback:'At fixed mass the rise in temperature raises internal energy. Equal flow rates do not imply equal energy flow rates.'},
        {text:'Equal mass flow rates establish steady operation inside the tank.',feedback:'A steady state also requires the properties inside the boundary to be time independent.'},
        {text:'The mass balance establishes matching inlet and outlet enthalpies.',feedback:'Equality of rates constrains mass. Enthalpy also depends on stream temperatures.'},
        {text:'The fixed volume keeps the gas inventory at constant internal energy.',feedback:'A fixed volume suppresses piston work, yet heat and energy carried by mass can cross.'},
      ],
      hint:'List the separate storage terms in the mass and energy balances. Use the temperature trend as an independent observation.',
      solution:[
        {text:'Equal inlet and outlet mass flow rates hold the gas inventory fixed.',math:String.raw`\frac{dm}{dt}=\dot m_{\rm in}-\dot m_{\rm out}=0`},
        {text:'The internal energy of this fixed mass rises because temperature rises and the ideal gas has positive specific heat at constant volume.',math:String.raw`\Delta U=m\int_{T_1}^{T_2}c_v(T)\,dT>0`},
      ],
      check:'A hotter inlet than outlet could supply this increase even through an insulated wall. The record cannot identify the heat rate by itself.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A turbine receives 1.20 kg/s of vapor at 3160 kJ/kg and 50 m/s. It discharges at 2770 kJ/kg and 250 m/s. Heat escapes at 12 kW. A generator converts 92% of the shaft power to electrical output. Assume steady operation with negligible elevation change. What electric power reaches the terminals?',
      label:'Electrical power', unit:'kW', value:386.4, abs:0.3,
      slips:[
        {value:420,feedback:'Two routes give about 420 kW. Look for both the kinetic energy carried away by the faster exhaust and the 8% loss between the shaft and the terminals.'},
        {value:.92*(1.2*390-12),feedback:'Check the exhaust speed before applying generator efficiency. Each kilogram leaves with 30 kJ more kinetic energy than it brought in.'},
      ],
      hint:'Close the turbine balance including kinetic energy and heat. Apply the generator efficiency only to the shaft output.',
      solution:[
        {text:'The speed increase consumes part of the specific enthalpy drop.',math:String.raw`w_{\rm stream}=3160-2770+(50^2-250^2)/2000=360\ \mathrm{kJ/kg}`},
        {text:'Dividing the speed-squared term by two gives J/kg. Divide by another thousand to add it to the enthalpies. The escaping heat is already a rate, so subtract it after multiplying by mass flow.',math:String.raw`\dot W_{\rm shaft}=(1.20\ \mathrm{kg/s})(360\ \mathrm{kJ/kg})-12\ \mathrm{kW}=420\ \mathrm{kW}`},
        {text:'Subtract heat loss from the available power before converting at the generator.',math:String.raw`\dot W_e=0.92[1.20(360)-12]=386.4\ \mathrm{kW}`},
      ],
      check:'The generator loss is 33.6 kW. Together with the 12 kW casing loss and 386.4 kW output this equals the available 432 kW.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'At fixed absolute pressure and temperature, an independent density measurement gives a real-gas compressibility factor Z = 1.12. For the same gas constant and tank volume, how does the ideal-gas estimate of stored mass compare with the real value? Express the error relative to the real mass.',
      correct:1,
      options:[
        {text:'The estimate is 10.7% too low.',feedback:'The reciprocal of Z gives real mass divided by ideal mass. The requested reference is the real mass.'},
        {text:'The estimate is 12.0% too high.',feedback:'At fixed p, V and T the ideal mass is Z times the actual mass.'},
        {text:'The estimate is 12.0% too low.',feedback:'A factor above one means a greater specific volume, hence a smaller real mass in a given tank.'},
        {text:'The estimate is 10.7% too high.',feedback:'That uses the ideal mass in the denominator. Use the real mass as requested.'},
      ],
      hint:'Write both mass estimates side by side. State which one serves as the denominator of the relative error.',
      solution:[
        {text:'The real-gas correction divides the ideal mass by Z.',math:String.raw`m_{\rm real}=pV/(ZRT)=m_{\rm ideal}/Z`},
        {text:'Normalize their difference by the real value.',math:String.raw`\frac{m_{\rm ideal}-m_{\rm real}}{m_{\rm real}}=Z-1=0.12`},
      ],
      check:'For a real inventory of 100 kg the ideal estimate would be 112 kg. The 12 kg gap is about 10.7% of the ideal estimate but 12% of the real mass.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A steady duct receives a uniform normal flow at speed 14 m/s, density 1.8 kg/m³ and area 0.060 m². A side branch removes 0.36 kg/s. The remaining flow exits uniformly through a normal section of area 0.040 m² at density 1.2 kg/m³. Find the exit speed.',
      label:'Speed', unit:'m/s', value:24, abs:0.025,
      slips:[
        {value:31.5,feedback:'This carries the entire inlet mass rate through the main outlet. Include removal through the side branch.'},
        {value:16,feedback:'This uses the inlet density again at the outlet. Account for the supplied density change.'},
      ],
      hint:'Follow mass rate rather than volume rate through the branch. Convert the remaining mass rate to velocity at the outlet conditions.',
      solution:[
        {text:'The inlet rate is density times normal volume rate.',math:String.raw`\dot m_i=1.8(0.060)(14)=1.512\ \mathrm{kg/s}`},
        {text:'Subtract the branch rate and divide by the outlet density-area product.',math:String.raw`C_o=(1.512-0.360)/(1.2\times0.040)=24.0\ \mathrm{m/s}`},
      ],
      check:'The outlet volume rate of 0.96 m³/s exceeds the inlet volume rate of 0.84 m³/s despite the removed mass. The outlet is less dense.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A sealed device completes one cycle and returns to the same internal energy, speed and elevation. Over the cycle a shaft delivers 6 kJ to an external load and a separate electrical lead supplies 2 kJ to the device. These are the only work transfers. What net heat transfer is required?',
      correct:3,
      options:[
        {text:'8 kJ out',feedback:'The electrical input offsets some of the shaft output. The work transfers point in opposite directions.'},
        {text:'4 kJ out',feedback:'Heat must replenish the net energy carried out by work.'},
        {text:'0 kJ',feedback:'Heat and work are path transfers. Either can have a nonzero cycle integral.'},
        {text:'4 kJ in',feedback:'The net work output is 6 minus 2 kJ. A cycle with no overall energy change requires equal net heat input.'},
      ],
      hint:'Use the cycle to eliminate the storage term, then sum the work transfers with their directions.',
      solution:[
        {text:'The initial and final total energies agree.',math:String.raw`0=\Delta E_{\rm cycle}=Q_{\rm net}-W_{\rm net}`},
        {text:'Subtract electrical work received from shaft work delivered.',math:String.raw`Q_{\rm net}=W_{\rm net}=6-2=4\ \mathrm{kJ}`},
      ],
      check:'The 4 kJ net heat and 2 kJ electrical input together supply the 6 kJ shaft output. The balance leaves individual heat transfers unspecified.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A piston contains 0.30 kg of an ideal gas with R = 0.300 kJ/(kg·K) at 360 K. The gas is compressed quasistatically and isothermally to 40% of its initial volume. During the compression a mixer supplies 4.00 kJ of shaft work to the gas. Find the magnitude of heat rejected. Neglect bulk kinetic and elevation changes.',
      label:'Heat rejected', unit:'kJ', value:4+.30*.300*360*Math.log(2.5), abs:0.04,
      slips:[
        {value:.30*.300*360*Math.log(2.5),feedback:'This is the compression input alone. The mixer supplies additional work.'},
        {value:.30*.300*360*Math.log(2.5)-4,feedback:'Both compression and mixing transmit work to the gas. They add for heat rejection.'},
      ],
      hint:'At fixed ideal-gas temperature there is no internal energy change. Compute the two work inputs independently.',
      solution:[
        {text:'Compression gives a negative boundary work by the gas.',math:String.raw`W_b=mRT\ln(V_2/V_1)=0.30(0.300)(360)\ln0.4=-29.688\ \mathrm{kJ}`},
        {text:'The mixer adds 4 kJ to the system. The heat flow must remove both contributions.',math:String.raw`Q_{\rm in}=W_b-4.00=-33.688\ \mathrm{kJ},\quad |Q_{\rm out}|=33.688\ \mathrm{kJ}`},
      ],
      check:'If the volume did not change, the isothermal mixer alone would require 4 kJ rejection. The compression raises this magnitude.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A horizontal nozzle admits a gas at 90 m/s. Its specific enthalpy falls by 48 kJ/kg. The nozzle loses 3 kJ of heat per kilogram and has no shaft. Under steady operation, determine the outlet speed.',
      label:'Exit speed', unit:'m/s', value:Math.sqrt(90**2+2*45000), abs:0.3,
      slips:[
        {value:300,feedback:'That sets inlet kinetic energy to zero. Add the inlet speed squared before taking the square root.'},
        {value:Math.sqrt(90**2+2*48000),feedback:'Heat loss reduces the energy available for acceleration.'},
      ],
      hint:'Compute the increase in specific kinetic energy after heat loss, with joules per kilogram for the speed calculation.',
      solution:[
        {text:'Only 45 kJ/kg of the enthalpy drop becomes kinetic energy.',math:String.raw`\frac{C_2^2-C_1^2}{2}=1000(48-3)=45000\ \mathrm{J/kg}`},
        {text:'Include the inlet speed term and choose the positive speed.',math:String.raw`C_2=\sqrt{90^2+2(45000)}=313.21\ \mathrm{m/s}`},
      ],
      check:'The exit kinetic energy is 49.05 kJ/kg. Its increase over the 4.05 kJ/kg inlet value plus heat loss matches the 48 kJ/kg enthalpy drop.',
    }},
  ],
} satisfies Assessment
