import figures from '../figures/energy/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Select a district energy system',
  question:'A campus has a long heating season and a short steam peak. What evidence would justify taking the old boiler out of service?',
  goals:['Compare alternatives against a common set of thermal services and load bins.','Identify a capacity or temperature constraint that annual totals conceal.','Find the operating threshold at which a recommendation changes and propose a field test.'],
  needs:['Annual performance factors, useful heat recovery and storage dispatch.','Network losses, electrical auxiliaries and control-volume boundaries.'],workshop:'09-03',
  sections:[
    s('Write a service table before choosing equipment',
      t('A campus may request space heat at a moderate water temperature, high-temperature process heat and cooling in the same hour. Use separate columns for each service, with intervals, delivery temperatures and allowed interruptions. Keep simultaneous peaks together.'),
      t('Translate the customer loads to the plant boundary. Add measured line losses for each circuit, keep pump and fan inputs separate and state how condensate returns are treated. Check source and exchanger temperatures before assigning any recovered heat.'),
      t('In each interval, let A be recoverable heat that actually meets a particular service temperature, L the corresponding plant load and R the amount accepted. Without storage, reserve only enough to meet coincident demand.',String.raw`0\le R_i\le\min(A_i,L_i),\qquad B_i=L_i-R_i`)),
    s('Size the remainder, then add up the year',
      t('If the remaining duty B is split between heat pump output H and boiler output F, impose H + F = B in each interval. Apply the capacity map, the required service temperature and any site power limit. Keep a separate sum of unmet heat when these constraints conflict.'),
      t('On a boundary with grid purchases and fuel input, multiply by duration to convert rates to energy. Treat a boiler efficiency and its fuel quantity on the same heating-value basis.',String.raw`E_{\rm grid}=\sum_i t_i\left(\frac{H_i}{{\rm COP}_i}+P_{{\rm aux},i}\right),\qquad E_{\rm fuel}=\sum_i t_i\frac{F_i}{\eta_{b,i}}`),
      t('For cogeneration, also include prime-mover fuel and net electricity. Credit exports only at the applicable value. A heat recovery credit is limited to the service displaced. For storage, return to chronological intervals and verify the closing state.')),
    {title:'How much boiler capacity can the store actually replace?',steps:[
      {text:'For three consecutive hours a site needs 500, 500 and 360 kW of hot water plus 90 kW of steam throughout. A boiler can split its useful output between services. The water-only heat pump has COP 3 and a 450 kW thermal limit. Of the 150 kW grid allowance, auxiliaries use 10 kW. Ignore distribution losses.'},
      {text:'Normally the heat pump can deliver 420 kW. Peak boiler duty is 80 kW for water plus 90 kW for steam.',
        math:'\\dot Q_{\\rm HP,max}=\\min[450,3(150-10)]'},
      {text:'Now lose the heat pump for all three hours. A full store can deliver 200 kWh of hot water at up to 140 kW with no recharge. Boiler capacity B must satisfy both constraints in the first two hours.',
        math:'B\\ge590-140,\\qquad 2(590-B)\\le200'},
      {text:'At least 490 kW of boiler capacity is needed. Supply 90 kW of steam and 400 kW of water in each peak hour. The store adds 100 kW twice. The final 450 kW load fits the boiler alone.'}
    ]},
    s('Prepare a decision another engineer can reverse',
      t('Screen for feasibility first. A design that misses a temperature, an electrical limit or a required outage condition needs a change to the equipment or the service contract before it can enter an equal-service comparison.'),
      t('For two feasible alternatives let Δ denote new minus existing. With fixed annual cost difference ΔK, electricity value ce and fuel value cf, solve for the uncertain price at which the recommendation changes.',String.raw`\Delta C=\Delta K+c_e\Delta E_{\rm grid}+c_f\Delta E_{\rm fuel},\qquad c_e^*=-\frac{\Delta K+c_f\Delta E_{\rm fuel}}{\Delta E_{\rm grid}}`),
      t('The threshold requires a nonzero difference in electric use. Check which side favors the new design. Present energy, money and emissions separately, with the scope and source of any conversion factors. Give a measurement and a decision rule that could reverse the recommendation.'))
  ],
  worked:[
    ex('Remove the unusable heat credit','A plant can recover 500 kW while users need 300 kW of hot water and 250 kW of steam. Only hot water is compatible with the available temperature. There is no storage. How much recovery can be used and what service remains uncovered?',[
      t('Useful recovery is min(500, 300) = 300 kW. The other 200 kW must go elsewhere.'),
      t('A second source still needs to furnish 250 kW of steam. Subtracting 500 from the combined load would suggest only 50 kW.')],
      'The 200 kW error equals the temperature-ineligible surplus.'),
    ex('Check the electrical service','A plant needs 900 kW of low-temperature heat. Heat pump capacity is 850 kW at COP 3. After other building loads, 260 kW of electrical capacity is available to the compressor and pumps together. The pumps need 20 kW. Find the residual heating load and fuel rate if a 90% efficient boiler covers it.',[
      t('The compressor has 240 kW available. At COP 3 it can deliver 720 kW, below the thermal nameplate limit.'),
      t('The backup must supply 180 kW. At 90% fuel efficiency it consumes 200 kW of fuel input.')],
      'Grid input is 720/3 + 20 = 260 kW, exactly the service limit.'),
    ex('Find a price boundary','A feasible option adds 200 MWh grid purchases, avoids 700 MWh of fuel and adds 6000 annual currency units in fixed costs. Fuel costs 40 per MWh. At what electricity price does the annual cost change sign, and which option is less costly on either side?',[
      t('Annual cost change is 6000 + 200ce − 700 × 40. Setting the change to zero gives ce = 110 per MWh.'),
      t('Below 110 per MWh the proposed option costs less. Above 110 the original system costs less. At 90 per MWh the change is −4000 per year. At 130 it is +4000.')],
      'The new system buys more electricity. Higher electricity prices therefore weaken its case.')
  ],
  practice:[
    num('The customer needs 840 kW of heat. Line loss is 60 kW. A compatible recovery source supplies 180 kW. A heat pump with COP 3 covers the rest. Find compressor electrical input, excluding auxiliaries.','Compressor input','kW',240,.01,'Form the plant load, then assign only the remaining heat to the machine.',[
      t('The machine supplies 840 + 60 − 180 = 720 kW. Input is 720/3 = 240 kW.')],
      'Recovery and machine delivery together meet the 900 kW plant load.',[[220,'Include heat lost in the distribution lines.'],[300,'Subtract the compatible heat recovery.']]),
    num('During 600 h a boiler supplies 480 kW of process duty at efficiency 0.80. Find the corresponding fuel energy on the same basis.','Fuel input','MWh',360,.01,'Divide by efficiency and convert kilowatts to megawatts.',[
      t('The input rate is 600 kW. Over 600 h this is 360,000 kWh or 360 MWh.')],
      'Thermal output is 288 MWh.',[[288,'This is the useful heat delivered.']]),
    decide('Two plants meet all yearly energy totals. A proposed storage option has only a sorted load-duration curve. Which evidence would resolve whether the tank can cover a long outage?',[
      ['Total demand and area integration error.','The area gives energy without the sequence of charge opportunities.'],['Seasonal round-trip efficiency and mean load.','Efficiency alone cannot determine starting inventory or the duration of the deficit.'],['Timed loads, initial charge and rate limits for the outage.','These determine whether energy can reach the load when it is needed.']],2,'Consider whether yesterday left the tank full or empty.',[
      t('Replay intervals in order, checking inventory, charge availability, peak delivery and the required reserve at the end.')],
      'Different time sequences can share exactly the same sorted curve.'),
    num('Total available site input is 300 kW. Auxiliaries take 30 kW. At the specified temperature the heat pump has COP 2.5 and thermal capacity 750 kW. Find backup heat needed for an 800 kW plant load.','Backup heat','kW',125,.01,'Apply the electrical limit as well as the equipment capacity.',[
      t('Electrical supply allows (300 − 30) × 2.5 = 675 kW of heat. This is below 750 kW. Backup must supply 800 − 675 = 125 kW.')],
      'Running the machine at its thermal limit would exceed the site input.',[[50,'The electrical service binds before the thermal rating.']])
  ],
  assignment:assignment('Decide which boiler must stay','Plant-side demand includes 600 kW of hot water for 2000 mild hours and 900 kW for 500 cold hours. A separate process requires 150 kW of steam throughout those hours. No other loads occur. Existing boilers meet both services at 0.90 fuel efficiency. A proposed heat pump serves water only. It can supply 700 kW in mild weather at COP 4 and 600 kW in cold weather at COP 2.5. Additional auxiliaries draw 20 kW whenever it runs. Grid capacity for the new plant is 270 kW. Run the heat pump first in both bins, up to capacity or the water load, with boilers covering the remainder. Keep this dispatch fixed for the quoted price threshold. Fuel is valued at 45 per MWh and electricity at 100 per MWh. Annualized extra fixed cost is 12,000. Use these hypothetical rates, with no other costs or recovery.',
    ['Tabulate water, steam, fuel and grid energy for equal service in both designs.','Report normal backup capacity, peak grid input and the capacity needed during a complete heat pump outage at the winter peak.','Find the annual cost difference and electricity price threshold. Propose one independent commissioning check before retiring any capacity.'],
    [t('Water demand is 1200 + 450 = 1650 MWh. Steam adds 375 MWh. Existing fuel is 2025/0.90 = 2250 MWh. The heat pump delivers 1200 + 300 = 1500 MWh. Boilers deliver the remaining 150 MWh water and all 375 MWh steam, using 583.33 MWh fuel. Grid use is (150 + 20) × 2 + (240 + 20) × 0.5 = 470 MWh.'),
     t('Normal winter backup is 300 kW water plus 150 kW steam, with 260 kW grid input. The grid margin is 10 kW. A full winter outage needs 900 kW water and 150 kW steam from compatible alternatives. Keep that capability if continuous full service is required.'),
     t('Annual change is 12,000 + 47,000 − 75,000 = −16,000. For the stated two-bin dispatch, break-even electricity value is 63,000/470 ≈ 134.04 per MWh. Dispatch flexibility would change that threshold. In the cold bin 260 kW of electricity displaces 600/0.90 kW of fuel. Above 45(600/0.90)/260 ≈ 115.38 per MWh, the boiler costs less to run in that bin. With heat-pump use restricted to mild hours, the annual tie would instead be (60000 − 12000)/340 ≈ 141.18 per MWh. Verify heat output from independently measured water flow and temperature difference during a cold interval. Compare simultaneous total electrical input with 270 kW and confirm the steam load independently before changing the reserve plan.')]),
  readings:[reading("US EPA · Expressing CHP efficiency","https://www.epa.gov/sites/default/files/2015-07/documents/catalog_of_chp_technologies_appendix_a_expressing_chp_efficiency.pdf",'Check how the useful thermal contribution changes a system comparison.'),reading("US Department of Energy · Improving pumping system performance","https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf",'Identify the distribution loads and tests needed for a system assessment.'),reading("US Department of Energy · Thermal energy storage","https://www.energy.gov/sites/default/files/2021/03/f83/Thermal_Energy_Storage_Fact_Sheet.pdf",'Review how storage affects peak capacity and dispatch timing.')]
} satisfies Week
