import figures from '../figures/energy/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Duty cycles, load duration and system boundaries',
  question:'Two machines each deliver 100 kW at full output. Why might the one with lower rated efficiency use less fuel over a year?',
  goals:['Specify a plant boundary and reconcile delivered, gross and net rates.','Build a load-duration curve from unequal intervals.','Compare machines at a common service level using energy totals.'],
  needs:['Steady control volume balances and energy units.','Definite integrals and weighted means.'],workshop:'09-03',
  sections:[
    s('Specify the service at a meter',
      t('Start at the point where the user receives the service. A chiller can meet its outlet rating while the building receives too little cooling because the supply pipe absorbs heat. A generator powers its own fans before it sends a watt to the switchboard.'),
      t('For a generating plant, take both gross output and auxiliary demand as positive magnitudes. Define net output at the feeder. Include the same auxiliaries at the same boundary for every candidate.',String.raw`P_{\rm net}=P_{\rm gross}-P_{\rm aux},\qquad E_{\rm net}=\int_{t_0}^{t_1} P_{\rm net}(t)\,dt`),
      t('An idle plant can have negative net output. A demand record may also hide unserved load if the meter is downstream of a capacity limit. Record the requested service separately from delivered service.')),
    s('Reorder a year without losing its energy',
      t('Pair each average load with the duration it represents. Sort the pairs in descending order of load, then accumulate the hours. A horizontal line at a proposed rating cuts off the hours that need a second source. The area above it is the energy that source must deliver.'),
      t('For a unit free to modulate from zero to capacity K without delay, define the power it can serve as the lesser of demand Li and K. The positive-part operator clips negative shortfalls at zero.',String.raw`E_{\rm served}=\sum_i \min(L_i,K)\,\Delta t_i,\qquad E_{\rm gap}=\sum_i\max(0,L_i-K)\,\Delta t_i`),
      t('Sorting preserves total energy and the largest interval average in the record. Brief peaks inside a metered interval can still be higher. It discards the sequence of starts, the duration of individual runs and the time available to recharge a store. Retain the chronological record whenever these matter.')),
    {title:'Why does one order of runs need a backup?',steps:[
      {text:'An ideal 12 kWh store starts empty beside a constant 20 kW generator. A shift has two light runs of 10 kW for one hour each and two heavy runs of 40 kW for half an hour each. No rate limits or storage losses apply. Spill excess production once the store is full.'},
      {text:'The shift requests 60 kWh and produces 60 kWh. A light run adds 10 kWh. A heavy run needs 10 kWh from storage. Track inventory after each run and record any spill separately.',
        math:'E_{\\rm next}=\\min\\{12,\\max[0,E+(20-P)\\Delta t]\\}\\quad(\\mathrm{kWh})'},
      {text:'Group both light runs first. Inventory goes from zero to 10, then 12 kWh. The plant spills 8 kWh. The heavy runs leave 2 and then zero, with 8 kWh unmet on the last run.'},
      {text:'Alternate light and heavy instead. The store cycles between zero and 10 kWh, serving every run. The sorted load-duration records are identical.'}
    ]},
    s('Combine part-load points consistently',
      t('If the conversion efficiency in interval i is ηi, supplying Ei requires Ei/ηi input. Weight each running efficiency by its fraction of total input energy. Treat starts and standby with no useful delivery as zero-output contributions and include their input once. For example, a 1 kWh standby input increases the denominator by 1 kWh without increasing delivery.',String.raw`\eta_{\rm period}=\frac{\sum_i E_i}{E_{\rm start}+E_{\rm standby}+\sum_i E_i/\eta_i}`),
      t('Use the same energy units and heating-value basis throughout. When output is zero, specify an idle input directly. A division by an efficiency of zero cannot determine standby loss.'),
      t('Load factor divides mean demand by peak demand over the period. Capacity factor divides actual output energy by the energy possible at rated output over all period hours. A lightly used backup can have a low capacity factor while still being necessary to meet the peak.'))
  ],
  worked:[
    ex('Separate the pumps','A generator delivers 420 kW at its terminals for 6 h. The cooling system uses 18 kW and fuel handling uses 2 kW, both from the generator. Fuel input is 1200 kW. Find net energy and efficiency.',[
      t('Subtract both internal loads. The feeder sees 420 − 18 − 2 = 400 kW. Its 6 h energy is 2400 kWh.'),
      t('Fuel supplied 7200 kWh on the same basis. The net efficiency is 2400/7200 = 33.33%.')],
      'The 35% gross efficiency describes a different boundary.'),
    ex('Find the backup energy','Loads of 90, 30 and 65 kW persist for 2, 5 and 3 h respectively. Use a base unit first, up to 60 kW. Allow both sources to follow demand instantly, with no storage. What minimum backup rating and energy are needed over this record?',[
      t('The duration curve spends 2 h at 90, then 3 h at 65 and 5 h at 30 kW. A 60 kW unit leaves a peak shortfall of 30 kW.'),
      t('The backup supplies 30 × 2 + 5 × 3 = 75 kWh. Total demand is 525 kWh, so the base unit serves 450 kWh.')],
      'A 30 kW rating for 5 h would overstate the required energy.'),
    ex('Choose the unit that spends most of its time at part load','The service is 100 kW for 1 h and 20 kW for 9 h. Efficiencies at these two points are 40% and 20% for A, 35% and 30% for B. Ignore starts and standby. Which unit consumes less input energy over the shift and by what percentage relative to the other unit?',[
      t('Both supply 280 kWh. A consumes 100/0.40 + 180/0.20 = 1150 kWh.'),
      t('B consumes 100/0.35 + 180/0.30 ≈ 885.71 kWh. B uses about 23.0% less input over the shift.')],
      'A peak-efficiency comparison would have selected A.')
  ],
  practice:[
    num('A generator produces 50 kW while local auxiliaries consume 5 kW throughout an 8 h shift. How much energy reaches the external feeder?','Net energy','kWh',360,.01,'Subtract power at the same instant before multiplying by time.',[
      t('The feeder sees 45 kW for 8 h, or 360 kWh.')],
      'Its gross generation was 400 kWh.',[[400,'The 5 kW auxiliary load is supplied from the generator.']]),
    num('A load draws 80 kW for 8 h and 50 kW for 16 h each day. Find its daily load factor as a percentage.','Load factor','%',75,.01,'Compare the daily energy with continuous operation at the peak.',[
      t('Demand is 1440 kWh. Divide by 80 × 24 = 1920 kWh and multiply by 100 to obtain 75%.')],
      'Average load is 60 kW.'),
    num('A 40 kW source follows three demand blocks of 60 kW for 2 h, 47 kW for 4 h and 35 kW for 3 h. It delivers as much of each load as possible with no storage or ramp delay. Find the uncovered energy.','Uncovered energy','kWh',68,.01,'Add only the positive gaps times their durations.',[
      t('The first two gaps are 20 and 7 kW. Their combined energy is 40 + 28 = 68 kWh.')],
      'Unused capacity in the final block cannot travel back in time.'),
    decide('Two load histories over the same day have identical load-duration curves. What must they share?',[
      ['The number of starts above a fixed threshold.','A single long peak can be split into several shorter peaks.'],['Energy above a specified fixed capacity.','This is the same area between the duration curve and the capacity line.'],['The minimum storage capacity needed to shift load.','Consecutive high loads may empty a store before the next low interval.']],1,'Look for a quantity that survives reordering of time intervals.',[
      t('Summing positive load gaps multiplied by their durations does not depend on the order of addition.')],
      'The result assumes a fixed capacity with no ramp or minimum-run constraint.')
  ],
  assignment:assignment('Reconcile a shift report','A synthetic eight-hour shift contains two hours at 90 kW net, five hours at 30 kW net and one idle hour. A supplies the two running loads at 36% and 25% efficiency. B supplies them at 33% and 30%. Idle input is 3 kW for A and 8 kW for B. Each plant starts once with input energies of 12 and 25 kWh respectively. No other load crosses the boundary.',
    ['Compare total input and net efficiency for each plant.','Estimate the extra start energy B could tolerate before losing its advantage.','State which record you would need to estimate the cost of repeated on-off operation.'],
    [t('Both deliver 330 kWh. A uses 180/0.36 + 150/0.25 + 3 + 12 = 1115 kWh. B uses 180/0.33 + 150/0.30 + 8 + 25 ≈ 1078.45 kWh. Net efficiencies are about 29.60% and 30.60%.'),
     t('B could incur another 36.55 kWh of input before the two totals tie, holding all else fixed. The unrounded difference is about 36.54545 kWh. If added start input is specified in whole kWh, 36 preserves the advantage and 37 reverses it. This is an energy allowance across the shift.'),
     t('Recover timestamped demand, shutdowns and actual start states. Warm and cold starts can differ, and a sorted duration curve cannot count either one.')]),
  readings:[reading("MIT Unified Engineering · 2.5 Control volume form of the conservation laws","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node19.html",'Define the control surface before classifying the auxiliary flows.'),reading("MIT Unified Engineering · 3.1 Some Properties of Engineering Cycles, Work and Efficiency","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node22.html",'Identify work and heat transfers used to construct an efficiency.'),reading("US EPA · Expressing CHP efficiency","https://www.epa.gov/sites/default/files/2015-07/documents/catalog_of_chp_technologies_appendix_a_expressing_chp_efficiency.pdf",'Locate the electrical output and useful thermal service in an efficiency definition.')]
} satisfies Week
