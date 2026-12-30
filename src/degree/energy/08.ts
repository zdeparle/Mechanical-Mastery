import figures from '../figures/energy/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Cogeneration and useful heat demand',
  question:'The plant supplies enough heat over the year. Why does the site still buy fuel for a separate boiler?',
  goals:['Credit heat only when it meets a contemporaneous demand at a useful temperature.','Compare combined production with a reference delivering the same services.','Evaluate the penalty of diverting steam from a power turbine.'],
  needs:['Load records, nominal and net efficiency.','Energy balances with extraction and internal heat exchange.'],workshop:'09-04',
  sections:[
    s('Match the load in both time and temperature',
      t('A combined heat and power plant exports electricity and delivers heat to another process. A meter on the recovery exchanger measures what leaves the engine. A meter at the process measures what the user can take. Between them lie pipe losses, bypasses, shutdowns and supply-temperature limits.'),
      t('In each interval, first identify recoverable heat that meets the required temperature and pressure after distribution losses. Without storage or export, credit only the smaller of eligible supply R and demand D.',String.raw`H_{{\rm use},i}=\min(R_i,D_i),\qquad H_{{\rm backup},i}=\max(0,D_i-R_i)`),
      t('For constant rates within a block, match the rates first and then multiply by duration. Matching two energy totals is valid only when their timing permits that delivery. An hour of supply followed by an hour of demand cannot exchange heat without storage. A supply at 65 °C may serve a wash tank directly but cannot passively supply a process that must receive heat at 90 °C. A lower-temperature preheat service would need its own balance.')),
    s('Compare equal deliveries',
      t('Report electric yield separately from total useful energy fraction. Count net electric output E and delivered useful heat H, with one fuel basis F. The sum credits thermal and electric energy equally, so retain the individual values.',String.raw`\eta_e=\frac{E}{F},\qquad \eta_{\rm total}=\frac{E+H}{F}`),
      t('A reference system meeting these exact services separately uses an electric supply with delivered efficiency ηe,ref and a boiler with delivered efficiency ηb. Use common fuel-energy conventions and include distribution losses once.',String.raw`F_{\rm ref}=\frac{E}{\eta_{e,\rm ref}}+\frac{H}{\eta_b},\qquad S=1-\frac{F}{F_{\rm ref}}`),
      t('For an entire site also count supplemental fuel, grid imports and any exports on a stated basis in both alternatives. Compare the same demand history. Primary energy, bill savings and emissions require different input data.')),
    s('Price a change to the operating point in energy units',
      t('An extraction turbine may give up electricity to supply higher-pressure steam. Let β be the electrical energy forgone per unit of useful heat delivered and ΔF the change in plant fuel. If a grid replacement covers the power loss, the primary-energy benefit relative to boiler heat is',String.raw`\Delta F_{\rm saved}=\frac{\Delta H}{\eta_b}-\frac{\beta\Delta H}{\eta_{e,\rm ref}}-\Delta F`),
      t('Use the marginal change near the operating point. A nameplate power-to-heat ratio averages the entire device and need not predict this trade.'),
      t('A positive saving presumes an actual sink for the extra heat. During a shutdown the same extraction would sacrifice electricity for a product the site cannot use.')),
    {title:'Can lower-temperature steam still displace boiler fuel?',steps:[
      {text:'A stream of capacity rate 2 kW/K must warm from 20 to 95 °C. A condensing process vapor can supply up to 140 kW at 80 °C. Allow at least 5 K between the vapor and the preheated stream, with enough exchanger area to reach that approach. A boiler supplies the rest at 80% efficiency.'},
      {text:'At most the preheater can reach 75 °C. Only 110 kW is useful there. Of the full 150 kW demand the boiler still supplies 40 kW.',
        math:'\\dot Q_{\\rm preheat}=\\min[140,2(80-5-20)]=110\\ \\mathrm{kW}'},
      {text:'Suppose this extraction costs 36 kW of electricity and 10 kW of extra fuel. Replace the lost electricity from a supply at 40% delivered efficiency. Count all fuel on one basis.',
        math:'\\dot F_{\\rm saved}=110/0.80-36/0.40-10=37.5\\ \\mathrm{kW}'},
      {text:'If the vapor temperature falls to 60 °C at the same penalties, preheat delivers only 70 kW. The extraction would then increase fuel use by 12.5 kW.'}
    ]}
  ],
  worked:[
    ex('Find the hidden boiler load','A recovery plant can deliver 100 kW on each of two 4 h shifts. Process demand is 160 kW on the first and 40 kW on the second. There is no store. Determine useful recovery, required backup heat and unused recovery for the two shifts.',[
      t('Available and requested energy are both 800 kWh. The first shift accepts 400 kWh, the second accepts 160 kWh.'),
      t('Useful recovery totals 560 kWh. Backup supplies 240 kWh during the first shift, and 240 kWh is unused during the second.')],
      'Moving the second shift surplus to the first would require stored energy from an earlier period.'),
    ex('Check a total efficiency claim','The plant consumes 100 MWh fuel and delivers 32 MWh electricity and 41 MWh process heat. Compare with delivered electricity at 40% efficiency and a boiler at 82%.',[
      t('Total useful energy fraction is 73%. The separate supply requires 32/0.40 + 41/0.82 = 130 MWh of fuel.'),
      t('The saving is 30 MWh or 30/130 ≈ 23.08% of the reference.')],
      'Use the reference fuel as the denominator when quoting a reduction from the reference.'),
    ex('Test a steam extraction','Additional useful heat of 100 kWh costs 20 kWh of electrical output and 10 kWh extra fuel. Reference electricity is 40% efficient and the boiler is 80% efficient. Keeping process service and electric delivery fixed, how much primary energy does extraction save?',[
      t('The boiler would need 125 kWh fuel. Replacing the lost power needs 20/0.40 = 50 kWh fuel.'),
      t('After the extra plant input the net saving is 125 − 50 − 10 = 65 kWh fuel.')],
      'With fixed power loss and fuel increase, useful delivery must exceed 0.80 × 60 = 48 kWh to save fuel.')
  ],
  practice:[
    num('A system consumes 200 MWh fuel. It exports 60 MWh electricity and recovers 100 MWh of heat, but the load can use only 70 MWh. Find total useful efficiency as a percentage.','Useful efficiency','%',65,.01,'Include only the thermal energy accepted by the load.',[
      t('The credited service is 60 + 70 = 130 MWh. Divide by 200 to get 65%.')],
      'Unused recovery does not replace an external service.',[[80,'The user could accept only 70 MWh of the recovered heat.']]),
    num('Two one-hour periods each offer 40 kW of eligible heat. Loads are 70 and 10 kW. No store or thermal export exists. Find total backup heat delivered.','Backup heat','kWh',30,.01,'Apply the demand ceiling in each hour.',[
      t('The first-hour shortfall is 70 − 40 = 30 kW. Over one hour the backup delivers 30 kWh. The second hour needs none.')],
      'The second hour’s surplus cannot meet the earlier deficit.',[[0,'Summing before matching loses the time of delivery.']]),
    num('A reference generator converts fuel to delivered electricity at 0.40 efficiency and a separate boiler supplies useful heat at 0.80 efficiency. Find the fuel energy for 32 MWh electricity plus 32 MWh useful heat.','Fuel','MWh',120,.01,'Divide each service by its own efficiency.',[
      t('Electricity requires 80 MWh fuel. Heat requires 40 MWh. Total input is 120 MWh.')],
      'The two equal services need different fuel inputs.'),
    decide('A process requires heat at a minimum temperature of 115 °C throughout. The recovery circuit can supply water only at 80 °C. No heat pump or separate preheat service is available. What heat credit should this circuit receive?',[
      ['All the energy leaving the recovery exchanger.','The supply lacks the required temperature.'],['A fraction equal to 80/115.','A ratio of Celsius readings has no meaning as a service fraction.'],['Zero useful heat credit.','There is no eligible heat sink at the available temperature.']],2,'Check the thermal driving difference at the process.',[
      t('Heat transfer from an 80 °C source cannot maintain a 115 °C process without additional work or a hotter source.')],
      'A verified lower-temperature use could earn a separate credit.')
  ],
  assignment:assignment('Decide whether to run overnight','A unit consumes 240 kW fuel when running and supplies 80 kW net electricity plus up to 110 kW useful heat. Electricity demand is always at least 80 kW. Heat demand is 130 kW for 12 daytime hours and 25 kW for 12 night hours. Compare the incremental decision to run each block against electricity at 40% delivered efficiency and boiler heat at 80%. Assume no startup fuel, storage or other losses.',
    ['Compute the matched thermal rate, reference fuel and hourly fuel saving in each block.','Compare a continuous day with a daytime-only schedule on an equal-service basis.','Find the break-even thermal demand and state which assumptions might change the schedule.'],
    [t('By day the unit displaces 80/0.40 + 110/0.80 = 337.5 kW fuel. The 20 kW remaining heat demand is served identically in either case. The saving is 97.5 kW fuel. By night it displaces only 231.25 kW, so the saving is −8.75 kW.'),
     t('Continuous operation saves 12(97.5 − 8.75) = 1065 kWh fuel each day. Daytime-only operation saves 1170 kWh, a further reduction of 105 kWh.'),
     t('Break-even useful heat is (240 − 80/0.40) × 0.80 = 32 kW. If the daytime-only schedule requires one extra start per day, 105 kWh of start fuel would exactly erase its advantage. A different marginal electricity supply or a store with verified capacity and losses could also change the decision.')]),
  readings:[reading("US EPA · Expressing CHP efficiency","https://www.epa.gov/sites/default/files/2015-07/documents/catalog_of_chp_technologies_appendix_a_expressing_chp_efficiency.pdf",'Distinguish the useful thermal output from all heat recoverable at the plant.'),reading("MIT Unified Engineering · 3.7.4 MIT Cogenerator","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node28.html",'Trace the electricity and thermal products of a cogeneration plant.'),reading("US Department of Energy · Thermal energy storage","https://www.energy.gov/sites/default/files/2021/03/f83/Thermal_Energy_Storage_Fact_Sheet.pdf",'Examine when storage can reduce a mismatch between generation and demand.')]
} satisfies Week
