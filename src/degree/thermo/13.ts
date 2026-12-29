import figures from '../figures/thermo/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Rankine and vapor-compression cycles',
  question:'Why does a steam plant compress liquid in a pump, while a refrigerator spends much of its power compressing vapor?',
  goals:['Organize enthalpy data by state around two distinct vapor cycles.','Calculate net work, heat duties, efficiency and COP.','Locate phase and moisture constraints that a favorable energy ratio can hide.'],
  needs:['Phase equilibrium, steam tables and quality.','Adiabatic turbines, compressors and throttles.'],workshop:'09-04',
  sections:[
    s('Number a power plant from the pump inlet',
      t('In a simple Rankine plant, low-pressure liquid at 1 enters the pump and leaves at boiler pressure at 2. Heat addition produces vapor at 3. Expansion through a turbine produces power and state 4. A condenser rejects heat and returns the fluid to 1.'),
      t('Take steady flow, negligible port speeds and elevations, and adiabatic shaft devices. With heat and shaft duties reported as positive magnitudes per kilogram, the pump consumes part of the turbine output.',String.raw`w_{\rm net}=(h_3-h_4)-(h_2-h_1),\quad q_{\rm in}=h_3-h_2,\quad \eta=\frac{w_{\rm net}}{q_{\rm in}}`),
      t('For each kilogram of working fluid the pump must displace approximately its specific volume against the pressure rise. Condensate occupies much less volume per kilogram than vapor at the same low pressure. The ideal pump work vΔp is consequently modest even across a large pressure rise. Condensation enables this pumping step. Increasing expansion can bring the turbine outlet into the wet region, so examine quality alongside performance.')),
    {title:'How much vapor reaches the last turbine stage?',steps:[
      {text:'A steady turbine takes vapor at 3400 kJ/kg. It extracts some at 2800 kJ/kg for an open feedwater heater. The rest expands to 2100 kJ/kg, condenses, and reaches the heater at 200 kJ/kg after pumping. The two streams mix there at equal pressure and leave as liquid at 460 kJ/kg. Neglect external heat leaks and changes in speed and elevation.'},
      {text:'Use one kilogram entering the turbine. If fraction y goes directly to the heater, the condenser sends back 1 − y kilograms. The heater does no shaft work.',
        math:'2800y+200(1-y)=460,\\qquad y=0.10'},
      {text:'Every kilogram contributes to the first expansion. Only 0.90 kg continues through the final stage.',
        math:'w_t=(3400-2800)+0.90(2800-2100)=1230\\ \\mathrm{kJ/kg}'},
      {text:'Using the full flow twice would add 70 kJ/kg that the shaft never receives. This is gross turbine work. Net plant work still requires pump inputs.'}
    ]},
    s('Start a cooling cycle at the compressor',
      t('Renumber the refrigerator separately. Vapor at 1 is compressed to 2. The condenser rejects heat and produces high-pressure liquid at 3. A throttle reduces pressure at nearly constant enthalpy to 4. In the evaporator the refrigerant absorbs heat and returns to 1.'),
      t('Compression raises the pressure, so a pure refrigerant operating below its critical pressure can condense at a higher saturation temperature and release heat to a warmer sink. The low-side pressure sets a lower evaporation temperature. Under the same steady-flow simplifications the useful cooling and work input follow from the state table.',String.raw`h_4\simeq h_3,\qquad q_L=h_1-h_4,\qquad {\rm COP}_R=\frac{h_1-h_4}{h_2-h_1}`),
      t('For a compressor intended to receive vapor, verify the inlet phase. For a valve intended to receive liquid, inspect the condenser outlet. Flash vapor produced during throttling occupies part of the evaporator inlet stream before useful cooling has begun.')),
    s('Make a state table that can be audited',
      t('For each port, record pressure, the second independent property, phase, enthalpy and the reference used. Quality belongs only to saturation states. A superheated state needs a superheated table or another valid equation of state.'),
      t('Compare the cycle result with a separate energy balance around both exchangers. In a Rankine plant, qin − qout must equal net work delivered. For refrigeration, qH − qL must equal compressor input if other transfers vanish.'),
      t('Use one fluid and a consistent enthalpy reference throughout each circuit. An arbitrary common shift in all enthalpies cancels in every difference. If only the boiler outlet enthalpy is recorded 20 kJ/kg too high, both the reported boiler input and turbine output rise by 20 kJ/kg. Their difference still balances. Check the property references before accepting a closed cycle sum.'))
  ],
  worked:[
    ex('Use a complete Rankine table','A teaching cycle has h₁ = 190, h₂ = 198, h₃ = 3300 and h₄ = 2250 kJ/kg in pump-first order. Find thermal efficiency.',[
      t('The turbine produces 1050 kJ/kg and the pump takes 8 kJ/kg. Net work is 1042 kJ/kg. Boiler input is 3300 − 198 = 3102 kJ/kg.'),
      t('Efficiency is 1042/3102 = 0.3359. The condenser rejects 2250 − 190 = 2060 kJ/kg.')],
      'The boiler input equals 2060 + 1042 kJ/kg.'),
    ex('Check a wet turbine exit','At a specified condenser pressure the supplied endpoints are hf = 190 and hg = 2580 kJ/kg. If turbine discharge is 2250 kJ/kg, find the condensed mass fraction.',[
      t('The enthalpy lies between the endpoints. Quality is (2250 − 190)/(2580 − 190) = 0.862.'),
      t('The liquid fraction is 1 − x = 0.138, or about 13.8% by mass.')],
      'An allowable moisture limit needs separate equipment evidence.'),
    ex('Size the refrigerant stream','A refrigerator in compressor-first order has enthalpies 410, 450, 250 and 250 kJ/kg. Find the flow and compressor power required to remove 12 kW.',[
      t('Each kilogram takes up 410 − 250 = 160 kJ in the evaporator. The required rate is 12/160 = 0.075 kg/s.'),
      t('Compression uses 40 kJ/kg, giving 3.0 kW of shaft input. The condenser releases 15 kW.')],
      'Cooling COP is 12/3 = 4, which also equals 160/40.')
  ],
  practice:[
    num('A simple Rankine cycle has enthalpies 200, 210, 3200 and 2200 kJ/kg from pump inlet through turbine outlet. Find net specific work with adiabatic shaft devices.','Net work','kJ/kg',990,.1,'Subtract pump input from turbine output.',[
      t('The turbine produces 1000 kJ/kg and the pump consumes 10 kJ/kg. The difference is 990 kJ/kg.')],
      'The boiler and condenser duties are 2990 and 2000 kJ/kg.',[[1000,'The turbine output is the gross amount. The pump also needs power.']]),
    num('A refrigeration loop has compressor inlet and outlet enthalpies 400 and 450 kJ/kg. Condenser outlet enthalpy is 250 kJ/kg and throttling is isenthalpic. Find cooling COP for an adiabatic compressor.','Cooling COP','',3,.005,'Use the evaporator gain in the numerator.',[
      t('Throttling gives evaporator inlet enthalpy 250 kJ/kg. The ratio is (400 − 250)/(450 − 400) = 3.')],
      'A heating COP would use the condenser duty.'),
    num('A throttle admits refrigerant at 238 kJ/kg. At the outlet pressure hf = 178 and hg = 378 kJ/kg. Assume h is unchanged. Find exit quality.','Vapor fraction','',.3,.0005,'Interpolate between saturated enthalpies.',[
      t('The fractional distance from the liquid endpoint is (238 − 178)/200 = 0.30.')],
      'The remaining 70% by mass is liquid.'),
    decide('Why condense the exhaust to liquid before the pump of a simple Rankine plant?',[
      ['It makes external heat rejection vanish.','The condenser rejects considerable energy.'],['Low specific volume limits pump work.','An approximately incompressible liquid needs ideal work close to vΔp.'],['It makes pump work exactly zero.','Raising pressure even in liquid needs work.']],1,'Compare specific volumes at a common saturation pressure.',[
      t('A liquid pump can reach the boiler pressure at far smaller specific work than compressing the same mass as low-density vapor.')],
      'Include pump work even when it is a small fraction of gross power.')
  ],
  assignment:assignment('Test a condenser modification','A refrigerator has an evaporator outlet fixed at 405 kJ/kg. Baseline compressor discharge and condenser outlet are 450 and 255 kJ/kg. A modification gives 455 and 240 kJ/kg. Use an isenthalpic valve, adiabatic compressor and 15 kW cooling duty in both cases. Assume any external fan powers are unchanged.',
    ['Find the cooling effect per kilogram, mass flow and shaft power for each case.','Check condenser duties and decide whether greater cooling per kilogram improves COP.','State what else must be verified before requesting the change on an actual machine.'],
    [t('Baseline cooling is 150 kJ/kg at 0.100 kg/s, needing 4.50 kW. The modified loop absorbs 165 kJ/kg at 0.09091 kg/s, but compression now requires 50 kJ/kg, or 4.545 kW.'),
     t('Condenser duties are 19.50 and 19.545 kW. The COP falls from 150/45 = 3.333 to 165/50 = 3.300. The cooling per kilogram increases 10%, while the compression work per kilogram increases 11.1%. The larger relative increase in work lowers COP. At the specified cooling duty the model predicts only about 45 W more shaft input.'),
     t('Check inlet phases, pressures, superheat, heat-transfer approach temperatures, compressor maps and uncertainty in the small power difference. Include all auxiliary power when comparing actual electrical demand.')]),
  readings:[reading("Purdue ME 200 · The Rankine cycle","https://engineering.purdue.edu/~wassgren/teaching/ME20000/NotesAndReading/Lec33_Reading_Wassgren.pdf",'Trace the pressure rise in liquid and expansion in vapor.'),reading("Purdue ME 200 · Vapor-compression refrigeration","https://engineering.purdue.edu/~wassgren/teaching/ME20000/NotesAndReading/Lec35_Reading_Wassgren.pdf",'Compare enthalpy changes around the evaporator and compressor.'),reading("Engineering thermodynamics · Appendix C: Thermodynamic Properties of R134a","https://pressbooks.bccampus.ca/thermo1/back-matter/thermodynamic-properties-of-r134a/",'Find a pair of saturation entries that would bracket a valve outlet.')]
} satisfies Week
