import figures from '../figures/energy/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Heat pump capacity and seasonal performance',
  question:'Two houses use the same heat pump. Why might one draw twice as much electricity for each unit of heat delivered?',
  goals:['Find the crossing of a building load line and a capacity map.','Calculate supplemental heat and seasonal electricity from temperature bins.','Separate a standardized equipment rating from a site prediction.'],
  needs:['Heating and cooling coefficients of performance.','Interpolation and integration of power over time.'],workshop:'09-03',
  onPaper: {
    after:"Read two values at each operating point",
    title:"Can the backup heater log agree with both meters?",
    ask:"In one weather bin a site delivers 900 kWh of useful heat. Its electrical meter records 420 kWh, including 20 kWh of controls whose heat stays outside. An ideal resistance heater and a heat pump supply all the heat. The pump’s effective heating COP for the bin lies from 2.80 through 3.20. Can the heater log be right if it reports only 100 kWh? Assume no change in stored energy.",
    steps:[
      {text:"The two heating devices receive 400 kWh in total. If B kWh goes to resistance heat, the pump receives 400 − B. Call the effective COP c.",
        math:"B+c(400-B)=900"},
      {text:"Isolate the resistance contribution. With measured totals fixed, a better pump leaves room for more resistance input at the same useful delivery.",
        math:"B=400-\\frac{500}{c-1}"},
      {text:"The endpoint estimates rise from 122.22 to 172.73 kWh. A 100 kWh entry is below the possible range. Investigate the meter boundaries or the COP estimate."},
    ],
    verify:"Taking the log literally leaves 300 kWh of pump electricity to supply 800 kWh of heat. That implies COP 2.67, below even the lower bound of 2.80.",
  },
  sections:[
    s('Start with the building',
      t('Estimate a steady heating requirement from the conductance H in kW/K and a balance temperature Tb. At that outdoor temperature internal and solar gains just cover steady losses. Below it the heating system supplies the deficit.',String.raw`L(T)=\max\{0,H(T_b-T)\}`),
      t('This model averages out wind, solar variation, intermittent occupancy and heat stored in the building. A change in thermostat setting or ventilation can move the line. Keep the design-hour peak separate from the energy accumulated over a season.'),
      t('Put available heating capacity C(T) on the same axes. The crossing of L and C tells you when the unit alone first falls short as the weather cools. The building balance temperature and the equipment capacity crossing answer different questions.')),
    s('Read two values at each operating point',
      t('Capacity is how much heat can be supplied each second. The heating COP is useful heat divided by input over the same period. A COP above one is possible because some energy comes from the outdoor air.'),
      t('Suppose the machine can modulate down to the requested load, uses its stated effective COP and runs ahead of a supplemental heater. Allocate the load before finding electricity use. With electric resistance efficiency ηb and no other losses,',String.raw`Q_i=\min(L_i,C_i),\quad B_i=L_i-Q_i,\qquad P_i=\frac{Q_i}{{\rm COP}_i}+\frac{B_i}{\eta_b}`),
      t('For a lockout set available capacity to zero and omit the compressor term. At low load, cycling, defrost and standby draw can matter. Ask which effects the map already includes. Do not charge for them twice.')),
    {title:'Can a short defrost interval overload the heating circuit?',steps:[
      {text:'For one hour a building needs 14 kW of heat continuously. During the first 45 minutes a heat pump meets that load at COP 3. During 15 minutes of defrost it draws 4 kW and removes 2 kW of building heat. Ideal electric resistance backup shares an 18 kW limit with the pump. Assume no thermal storage or other loads.'},
      {text:'Count heat removed from the room as negative delivery. Backup must replace that removal as well as cover the load. Meeting the full demand during defrost would exceed the electrical ceiling.',
        math:'P_{\\rm required}=4+[14-(-2)]=20\\ \\mathrm{kW}'},
      {text:'The backup can draw at most 14 kW, so net delivery during defrost is 12 kW. The room misses 0.50 kWh of requested heat.',
        math:'E_{\\rm delivered}=14(0.75)+12(0.25)=13.5\\ \\mathrm{kWh}'},
      {text:'The electrical meter records just 8 kWh over the hour. Its 8 kW average conceals the binding interval. Report unmet heat alongside any performance factor.'}
    ]},
    s('Keep hours with their temperatures',
      t('Group hours with similar outdoor conditions into bins. For each bin multiply thermal and electrical rates by the hours in that bin. The seasonal performance factor is the ratio of the totals. Add independent auxiliary energy only when it lies outside the performance data.',String.raw`{\rm SPF}=\frac{\sum_i L_i t_i}{\sum_i P_i t_i+E_{\rm aux}}`),
      t('A simple mean of COP values weights a mild afternoon and an entire cold month equally. Even weighting by hours alone misses the larger rate of heat delivery in cold weather.'),
      t('Equipment ratings use specified test and calculation procedures. For example, a heating rating expressed in Btu per watt-hour has units different from a dimensionless COP. Converting units leaves the test climate and control assumptions unchanged.'))
  ],
  worked:[
    ex('Locate the crossing','Let L = 0.50(16 − T) and C = 8 + 0.20T in kW with T in °C between −10 and +10. Find the limiting temperature and shortfall at −5°C.',[
      t('Equate 8 − 0.50T and 8 + 0.20T. The crossing is at 0°C with 8 kW required.'),
      t('At −5°C load is 10.5 kW while capacity is 7.0 kW. Supplemental heat must supply 3.5 kW.')],
      'The gap grows 0.70 kW per kelvin below the crossing.'),
    ex('Account for the cold bin','A building requires 15 kW for 80 h. The unit can deliver 9 kW with effective COP 2.25. A resistance heater covers the rest at unity efficiency. Find the electricity required and the combined heating COP for that bin.',[
      t('Compressor system draw is 9/2.25 = 4 kW. Resistance draw is 6 kW. Electricity use is 800 kWh.'),
      t('Useful heat is 1200 kWh. The combined factor in this bin is 1.50.')],
      'The 400 kWh difference is the net heat obtained from the surroundings on this boundary.'),
    ex('Check the seasonal arithmetic','One bin delivers 600 kWh at combined COP 3. Another delivers 900 kWh at combined COP 1.5. A separate control load consumes 20 kWh over the season and is outside both reported COP values. Calculate seasonal performance for the whole installation.',[
      t('Electricity is 600/3 + 900/1.5 + 20 = 820 kWh.'),
      t('Seasonal delivery divided by electricity is 1500/820 ≈ 1.83.')],
      'The simple mean, 2.25, overstates performance even before considering the controls.')
  ],
  practice:[
    num('A building has H = 0.60 kW/K and balance temperature 15°C. Determine the steady heating requirement when it is −5°C outside.','Heating load','kW',12,.001,'Use the temperature difference between balance and outdoor conditions.',[
      t('The difference is 20 K. The required rate is 0.60 × 20 = 12 kW.')],
      'The building gains already enter through the balance temperature.',[[6,'Subtracting a negative outdoor temperature increases the difference.']]),
    num('A building needs 10 kW for 300 h. The heat pump runs at its full 6 kW heating capacity with COP 3. An ideal resistance heater supplies the rest. Find total electricity use.','Electricity','kWh',1800,.02,'Add the two electrical rates before multiplying by hours.',[
      t('The machine draws 2 kW. Resistance draws 4 kW. The total is 6 × 300 = 1800 kWh.')],
      'Useful delivery is 3000 kWh.',[[600,'You included only the heat pump input.'],[1000,'The machine lacks capacity to supply all ten kilowatts.']]),
    decide('A site model predicts seasonal performance below the published rating after both are expressed in the same units. What should be checked first?',[
      ['Temperature bins, backup use and model boundaries.','The two calculations may represent different weather and controls.'],['Conversion constants and reported numerical precision.','Exact unit conversion cannot reconcile different operating schedules.'],['The arithmetic mean of the two reported values.','Averaging two different experiments creates no site prediction.']],0,'Compare the heat delivered and electricity counted in each case.',[
      t('Recover the conditions behind each ratio. Reproduce a comparable case before attributing any difference to equipment performance.')],
      'Matching dimensions is necessary for this comparison. Matching operating conditions is a separate step.'),
    num('A unit supplies 400 kWh of heat at COP 4 and 360 kWh at COP 2. Ignore additional loads. Find electricity across both bins.','Metered energy','kWh',280,.01,'Divide each heat delivery by its own COP.',[
      t('The electrical contributions are 100 and 180 kWh. Their sum is 280 kWh.')],
      'The combined factor is 760/280 ≈ 2.71.')
  ],
  assignment:assignment('Test a controller change against the service limit','A building needs 5 kW for 1000 h, 10 kW for 400 h and 15 kW for 100 h. Available capacities in the same bins are 10, 8 and 6 kW. Effective COP values are 4, 3 and 2, including defrost and fans. Resistance backup is ideal. There are no other loads. A proposed controller locks out the heat pump for the coldest bin. The heating circuit has a modeled 13 kW input ceiling.',
    ['Tabulate heat delivered by each device and total electricity by bin without lockout.','Calculate seasonal performance and peak electrical input.','Find the consequence of lockout for energy and ability to serve the coldest bin.'],
    [t('Heat pump deliveries are 5000, 3200 and 600 kWh. Backup delivers 0, 800 and 900 kWh. Electrical use is 1250, 1866.67 and 1200 kWh respectively.'),
     t('Total heat is 10,500 kWh for 4316.67 kWh input, or about 2.43. Peak modeled draw is 6/2 + 9 = 12 kW, within the ceiling.'),
     t('With lockout, unconstrained cold-bin input would rise to 15 kW and energy would rise by 300 kWh. With resistance alone, the ceiling restricts delivery to 13 kW, leaving (15 − 13)100 = 200 kWh unmet. Cold-bin electricity becomes 1300 kWh, compared with 1200 kWh before lockout and 1500 kWh for unrestricted resistance heating. Reject the proposed logic for this load profile. Curtailment saves 200 kWh only against the unrestricted resistance case. It still uses 100 kWh more than the original controller while serving less heat.')]),
  readings:[reading("MIT Unified Engineering · 3.4 Refrigerators and Heat Pumps","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node25.html",'Relate the heating COP to cooling duty and work input.'),reading("ENERGY STAR · Air-source heat pumps","https://www.energystar.gov/products/air_source_heat_pumps",'Identify which heat source and delivery arrangements the equipment uses.'),reading("ENERGY STAR · Heat pump equipment criteria","https://www.energystar.gov/products/air_source_heat_pumps/key-product-criteria",'Inspect the definitions and conditions behind equipment performance criteria.')]
} satisfies Week
