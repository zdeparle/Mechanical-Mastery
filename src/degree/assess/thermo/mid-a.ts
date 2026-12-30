import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Thermodynamics · Midterm A', minutes:100,
  description:'Read each pressure reference and each system boundary. Take heat into a system and work delivered by it as positive unless a magnitude is requested. All property data needed for this paper are supplied.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A pressure line contains a stationary liquid of density 950 kg/m³. The reference port of a vacuum gauge is vented to a local atmosphere of 98.0 kPa absolute. The gauge reads 22.0 kPa of vacuum. A second tap is 1.80 m below the gauge in the same liquid. Find the absolute pressure at the lower tap. Use g = 9.81 m/s².',
      label:'Absolute pressure', unit:'kPa', value:98-22+950*9.81*1.8/1000, abs:0.08,
      slips:[
        {value:76,feedback:'This is the absolute pressure at the gauge. Include the elevation difference to the lower tap.'},
        {value:98+22+950*9.81*1.8/1000,feedback:'A positive vacuum reading gives the amount below the local atmosphere.'},
      ],
      hint:'Put the gauge port on an absolute scale and then follow the hydrostatic change downward.',
      solution:[
        {text:'A vacuum indication reports the positive deficit below local atmospheric pressure. Moving to the lower tap adds hydrostatic head. With z positive upward, use the difference in elevation in the same sign convention.',math:String.raw`p_{\rm gauge,abs}=p_{\rm atm}-p_{\rm vacuum},\qquad p_2-p_1=-\rho g(z_2-z_1)`},
        {text:'The gauge pressure relative to atmosphere is negative.',math:String.raw`p_g^{\rm abs}=98.0-22.0=76.0\ \mathrm{kPa}`},
        {text:'Pressure rises with depth. The liquid head is in pascals before conversion.',math:String.raw`p_{\rm tap}=76.0+950(9.81)(1.80)/1000=92.775\ \mathrm{kPa}`},
      ],
      check:'The liquid head restores less than the original pressure deficit, so the lower tap remains below atmospheric pressure.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A level gauge and a scale monitor a 0.310 m³ vessel of saturated liquid and vapor. At the common pressure the specific volumes are 0.00100 m³/kg for liquid and 0.100 m³/kg for vapor. The level indicates 0.0100 m³ of liquid. The scale reports 12.0 kg of fluid. Assume a pure substance, a sharp interface and exact readings for this consistency test. What vapor mass does the level imply, and can both records describe the same state?',
      correct:3,
      options:[
        {text:'2.00 kg, and both records agree',feedback:'Subtracting the liquid mass from the scale reading leaves 2 kg of vapor. That mass occupies too little of the space above the liquid.'},
        {text:'3.00 kg, and both records agree',feedback:'The volume above the liquid does hold 3 kg. Include the 10 kg below the interface when testing the scale.'},
        {text:'3.10 kg, and the records conflict',feedback:'Using the entire tank volume for the vapor ignores the liquid volume measured by the gauge.'},
        {text:'3.00 kg, and the records conflict',feedback:'The separate volumes imply 10 kg of liquid and 3 kg of vapor. Together they exceed the scale reading.'},
      ],
      hint:'Convert the two occupied volumes to masses independently of the scale, then compare their sum with the reported inventory.',
      solution:[
        {text:'The vapor occupies the space above the level. Divide by the specific volume for that phase.',math:String.raw`m_g=\frac{0.310-0.0100}{0.100}=3.00\ \mathrm{kg}`},
        {text:'The same level fixes the liquid mass. The predicted total exceeds the scale reading by 1.0 kg.',math:String.raw`m_f=\frac{0.0100}{0.00100}=10.0\ \mathrm{kg},\qquad m_f+m_g=13.0\ \mathrm{kg}`},
      ],
      check:'With 10 kg of liquid and only 2 kg of vapor, the phases fill 0.210 m³. The missing volume flags a conflict but cannot identify the faulty record.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An ideal gas warms from 300 to 600 K. Its gas constant is 0.290 kJ/(kg·K). The supplied fit gives the temperature-dependent specific heat at constant pressure in kJ/(kg·K) when T is in K. Find the change in specific internal energy.',
      math:String.raw`c_p(T)=0.950+0.00040\,T`,
      label:'Internal energy change', unit:'kJ/kg', value:252, abs:0.25,
      slips:[
        {value:339,feedback:'This is the enthalpy change. Internal energy uses the constant-volume heat capacity.'},
        {value:234,feedback:'This holds the initial heat capacity fixed over the whole rise. Integrate the stated fit.'},
      ],
      hint:'Relate the two heat capacities of an ideal gas, then integrate the one associated with internal energy.',
      solution:[
        {text:'For an ideal gas, enthalpy differs from internal energy by RT per kilogram. Differentiate this relation in temperature. Even when heat capacity varies, their difference remains the specific gas constant.',math:String.raw`h=u+RT,\qquad \frac{du}{dT}=\frac{dh}{dT}-R=c_p(T)-R`},
        {text:'Subtract R at every temperature.',math:String.raw`c_v=0.660+0.00040T`},
        {text:'Integrate along the temperature interval. No pressure path is needed for ideal-gas internal energy.',math:String.raw`\Delta u=0.660(300)+0.00020(600^2-300^2)=252\ \mathrm{kJ/kg}`},
      ],
      check:'The mean heat capacity is 0.840 kJ/(kg·K). Adding R times the temperature rise gives 339 kJ/kg, matching the enthalpy integral.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A closed gas expands from 10 to 18 L with the moving-face absolute pressure shown. Here V is the numerical volume in liters and p is in kPa. Simultaneously a paddle supplies 0.65 kJ to the gas, and the gas loses 0.20 kJ as heat. Neglect changes of kinetic and potential energy. Determine the signed change in internal energy.',
      math:String.raw`p_b(V)=180+3(V-10)^2`,
      label:'Internal energy change', unit:'kJ', value:-1.502, abs:0.002,
      slips:[
        {value:-2.802,feedback:'The paddle does work on the gas. It adds energy to the system.'},
        {value:-1.758,feedback:'The average of the endpoint pressures integrates a straight chord. The actual pressure is quadratic.'},
      ],
      hint:'Integrate the face pressure over swept volume. Put the paddle and the boundary work on opposite sides of the energy ledger.',
      solution:[
        {text:'Each kPa·L is one joule. Use x = V − 10 in the work integral.',math:String.raw`W_b=\frac1{1000}\int_0^8(180+3x^2)\,dx=1.952\ \mathrm{kJ}`},
        {text:'The expansion delivers energy while the paddle supplies it.',math:String.raw`\Delta U=-0.20-1.952+0.65=-1.502\ \mathrm{kJ}`},
      ],
      check:'The mean pressure over the stroke is 244 kPa, between the two endpoints. The net work output is 1.302 kJ before including the heat loss.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A fixed mass of ideal gas expands quasistatically from 400 kPa absolute and 0.12 m³ to 100 kPa absolute and 0.24 m³. A notebook labels the path both isothermal and polytropic with exponent 2. Which conclusion follows from the endpoints?',
      correct:1,
      options:[
        {text:'The fourfold pressure drop fits both proposed paths.',feedback:'That pressure change is consistent with an exponent of two only. An ideal isotherm would halve the pressure.'},
        {text:'The states fit exponent 2 and have different temperatures.',feedback:'The pressure ratio is the square of the inverse volume ratio. The two pressure-volume products differ.'},
        {text:'The pressure drop fits an isotherm and rules out exponent 2.',feedback:'A falling pressure alone does not fix temperature. Compare the pressure-volume products.'},
        {text:'The states establish exponent 2 throughout the expansion.',feedback:'Many curves join the same endpoints. Intermediate readings are needed to establish the path.'},
      ],
      hint:'Use separate invariants for the two proposed paths. Distinguish an endpoint check from proof over the full stroke.',
      solution:[
        {text:'Pressure times volume falls from 48 to 24 kJ. For fixed ideal gas mass the absolute temperature therefore halves.',math:String.raw`T_2/T_1=p_2V_2/(p_1V_1)=1/2`},
        {text:'The square-volume product agrees at the two endpoints.',math:String.raw`400(0.12)^2=100(0.24)^2=5.76\ \mathrm{kPa\,m^6}`},
      ],
      check:'A pressure of 200 kPa at the final volume would preserve the initial temperature. It would fail the exponent-2 endpoint check.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'At one instant a fixed chamber admits 0.80 kg/s of fluid with specific internal energy 250 kJ/kg, absolute pressure 300 kPa and specific volume 0.40 m³/kg. It discharges 0.50 kg/s at enthalpy 410 kJ/kg. All properties share a common reference. Shaft output is 20 kW and heat loss is 9 kW. Neglect kinetic and gravitational terms. Find the instantaneous rate of change of stored energy.',
      label:'Storage rate', unit:'kW', value:62, abs:0.08,
      slips:[
        {value:-34,feedback:'This uses specific internal energy at the inlet. Include pressure work carried into the chamber.'},
        {value:91,feedback:'This is the net enthalpy flow before heat loss and shaft output.'},
      ],
      hint:'Build the inlet enthalpy from the two given contributions. The unequal mass rates allow storage.',
      solution:[
        {text:'Combine the inlet pressure work with internal energy. The product of kPa and m³/kg is kJ/kg.',math:String.raw`h_i=250+300(0.40)=370\ \mathrm{kJ/kg}`},
        {text:'Fixed walls do not imply steady storage. Use the inlet and outlet mass rates separately because mass is accumulating. Each stream carries flow work within its enthalpy, so only the external shaft power and heat loss remain to subtract.',math:String.raw`\frac{dE_{\rm cv}}{dt}=\dot m_i h_i-\dot m_o h_o-\dot W_{\rm out}-\dot Q_{\rm loss}`},
        {text:'Subtract both outward energy transfers and the discharge enthalpy rate.',math:String.raw`\dot E_{\rm cv}=0.80(370)-0.50(410)-20-9=62\ \mathrm{kW}`},
      ],
      check:'The mass inventory also increases, by 0.30 kg/s. The specified common reference matters because inlet and outlet mass rates differ.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Gas passes steadily through a horizontal diffuser with no shaft. It slows from 250 to 70 m/s. The inlet enthalpy is 290 kJ/kg. The diffuser loses 4.0 kW as heat at a mass rate of 0.50 kg/s. Find the outlet static enthalpy.',
      label:'Outlet enthalpy', unit:'kJ/kg', value:310.8, abs:0.2,
      slips:[
        {value:318.8,feedback:'That neglects the heat loss per unit mass.'},
        {value:326.8,feedback:'The diffuser loses heat to its surroundings. The thermal transfer subtracts from the enthalpy rise.'},
      ],
      hint:'Place enthalpy and kinetic energy on a common specific basis. Divide the heat rate by mass rate.',
      solution:[
        {text:'The drop in kinetic energy supplies a positive contribution to static enthalpy.',math:String.raw`\frac{250^2-70^2}{2000}=28.8\ \mathrm{kJ/kg}`},
        {text:'Heat loss removes another 8 kJ from each kilogram.',math:String.raw`h_2=290+28.8-4.0/0.50=310.8\ \mathrm{kJ/kg}`},
      ],
      check:'Stagnation enthalpy falls from 321.25 to 313.25 kJ/kg. The static value still rises because the speed falls substantially.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An insulated rigid vessel initially contains two equal masses of the same ideal gas in separate chambers at the same temperature but different pressures. The divider is removed without work. After complete equilibration, what must be true? Assume positive constant heat capacity and negligible kinetic and gravitational changes.',
      correct:2,
      options:[
        {text:'The final density equals the arithmetic mean of the initial densities.',feedback:'Equal masses make the final specific volume the arithmetic mean of the original specific volumes. Density is the reciprocal of that mean, not the arithmetic mean of the densities.'},
        {text:'The final pressure equals the arithmetic mean of the two initial pressures.',feedback:'Total volume adds. With equal masses at equal temperature, different pressures imply different volumes.'},
        {text:'The final temperature equals the common initial temperature.',feedback:'Internal energy is conserved and depends only on temperature for this ideal gas.'},
        {text:'The expansion in one chamber lowers the total internal energy.',feedback:'Work between regions is internal to the chosen whole vessel. No energy crosses its exterior.'},
      ],
      hint:'Place the system boundary around both chambers together and track the property that depends on temperature alone.',
      solution:[
        {text:'For the entire vessel heat and external work both vanish.',math:String.raw`0=\Delta U=2m c_v(T_f-T_i)`},
        {text:'The common final temperature is the original one. At this temperature the total volume fixes the final pressure through the ideal-gas law.',math:String.raw`p_f=\frac{2}{1/p_1+1/p_2}`},
      ],
      check:'The final pressure is the harmonic mean for equal masses at common temperature. It lies between the two original pressures.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A single-phase property table at 0.70 MPa gives h = 2875 and 2975 kJ/kg at 220 and 260 °C respectively. At 0.90 MPa the same temperatures give 2855 and 2951 kJ/kg. The whole rectangle lies in one phase. Treat enthalpy as bilinear in pressure and temperature. Interpolate at the target pressure before solving for temperature. At 0.80 MPa and h = 2923.8 kJ/kg, estimate temperature.',
      label:'Temperature', unit:'°C', value:244, abs:0.1,
      slips:[
        {value:239.52,feedback:'This inverts the 0.70 MPa row alone. Interpolate to the specified pressure first.'},
        {value:220+40*(2923.8-2855)/96,feedback:'This uses the 0.90 MPa row rather than the row at the target pressure.'},
      ],
      hint:'At each of the two listed temperatures interpolate enthalpy in pressure. Then interpolate within the new pair.',
      solution:[
        {text:'At the midpoint pressure, average each constant-temperature pair.',math:String.raw`h_{220}=(2875+2855)/2=2865,\quad h_{260}=(2975+2951)/2=2963`},
        {text:'At fixed pressure the fractional change in enthalpy now equals the fractional change in temperature. The target enthalpy is 58.8 kJ/kg above the cooler endpoint, within a span of 98 kJ/kg.',math:String.raw`\frac{T-220}{260-220}=\frac{2923.8-2865}{2963-2865}=0.60`},
        {text:'Locate the stated enthalpy in the 98 kJ/kg interval.',math:String.raw`T=220+40\frac{2923.8-2865}{2963-2865}=244^\circ\mathrm C`},
      ],
      check:'A forward interpolation 60% across that interval gives 2923.8 kJ/kg. Interpolating through a phase boundary would require a different treatment.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A reversible adiabatic compression of an ideal gas reduces volume from 0.80 to 0.20 m³ and raises temperature from 320 to 520 K. Assume constant specific heats. Infer their ratio k.',
      label:'Heat capacity ratio', unit:'', value:1+Math.log(520/320)/Math.log(4), abs:0.002,
      slips:[
        {value:Math.log(520/320)/Math.log(4),feedback:'This is the exponent k − 1 in the temperature-volume relation.'},
        {value:1+Math.log(520/320)/Math.log(.25),feedback:'The temperature rises during compression. Put the initial volume over the final volume.'},
      ],
      hint:'Use a temperature relation appropriate for reversible adiabatic motion. Check the sign expected for k − 1.',
      solution:[
        {text:'The volume compression ratio is four.',math:String.raw`T_2/T_1=(V_1/V_2)^{k-1}=4^{k-1}`},
        {text:'Take logarithms of dimensionless ratios.',math:String.raw`k=1+\frac{\ln(520/320)}{\ln4}=1.35022`},
      ],
      check:'The fitted ratio exceeds one and predicts the measured heating on compression. Without the reversibility assumption the same inversion would lack justification.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'An insulated valve in steady flow has no shaft work and negligible speed and elevation changes. A single-phase real fluid enters and pressure falls. Without outlet properties, which statement must follow?',
      correct:0,
      options:[
        {text:'Outlet specific enthalpy matches its inlet value.',feedback:'The steady energy balance equates the two enthalpies under the stated assumptions.'},
        {text:'Outlet temperature falls below inlet temperature.',feedback:'A real-fluid temperature response along an isenthalp depends on the state and fluid.'},
        {text:'Outlet specific internal energy matches its inlet value.',feedback:'Pressure times specific volume can change even at constant enthalpy.'},
        {text:'The outlet lies inside the liquid–vapor region.',feedback:'The downstream pressure and enthalpy must be compared with the phase boundary. A pressure drop alone is insufficient.'},
      ],
      hint:'Write the steady-flow energy balance before choosing an equation of state or phase region.',
      solution:[
        {text:'With heat, work and mechanical-energy differences removed, only the enthalpy streams remain.',math:String.raw`\dot m(h_1-h_2)=0\quad\Rightarrow\quad h_2=h_1`},
        {text:'The downstream pressure and this enthalpy locate a state on an appropriate property chart. The balance itself supplies neither the temperature change nor the phase.'},
      ],
      check:'An ideal gas with enthalpy depending on temperature alone would retain temperature. That extra property assumption is absent here.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An insulated steady splitter has one inlet at 2.4 kg/s and two outlets. The specific transported energies, including flow work and kinetic contributions, are 520 kJ/kg in and 390 and 480 kJ/kg at the two outlets. An internal rotor delivers 150 kW of shaft power. Find the mass rate leaving at 390 kJ/kg. Assume no other energy transfers.',
      label:'Lower-energy outlet rate', unit:'kg/s', value:0.6, abs:0.001,
      slips:[
        {value:1.8,feedback:'This is the rate through the higher-energy branch.'},
        {value:150/(520-390),feedback:'This assigns the full power to the lower-energy path. The other flow also gives up energy.'},
      ],
      hint:'Use total mass conservation to eliminate the other outlet rate. Both streams supply part of the power.',
      solution:[
        {text:'Let x leave at 390 and 2.4 − x leave at 480 kJ/kg.',math:String.raw`2.4(520)-x(390)-(2.4-x)480=150`},
        {text:'The 480 kJ/kg baseline accounts for 96 kW. Each kilogram per second shifted to the other outlet adds 90 kW.',math:String.raw`x=(150-96)/90=0.60\ \mathrm{kg/s}`},
      ],
      check:'The outlets carry 234 and 864 kW. Adding 150 kW of shaft output recovers the 1248 kW inlet rate.',
    }},
  ],
} satisfies Assessment
