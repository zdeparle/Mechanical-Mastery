import figures from '../figures/thermo/14'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Audit a cogeneration plant',
  question:'A plant operator reports 80% useful energy recovery. Does that make the plant more efficient than a power station converting 40% of its input into electricity?',
  goals:['Construct a plant-wide energy balance without counting internal transfers twice.','Compare electric yield, useful heat recovery and work potential relative to an environment.','Re-evaluate a recommendation when heat demand changes.'],
  needs:['Cyclic heat engines and entropy generation.','Heat exchangers, mass flow and component power.'],workshop:'09-04',
  sections:[
    s('Choose the service before choosing the numerator',
      t('A cogeneration plant supplies shaft or electrical power and useful heat to a process. Draw the boundary around the entire installation. Subtract internal pump, fan and drive loads from gross generation to obtain net exported power. Count only heat actually delivered to a useful demand.'),
      t('For a model supplied by a single external heat source, define electric yield and the fraction of input energy delivered as either useful service. Use positive magnitudes here. A boiler and turbine inside the plant can exchange a large amount of energy without either exchange appearing in the external sum.',String.raw`\eta_e=\frac{\dot W_{\rm net}}{\dot Q_{\rm in}},\qquad f_{\rm use}=\frac{\dot W_{\rm net}+\dot Q_{\rm process}}{\dot Q_{\rm in}}`),
      t('A fuel-fired installation would need an explicit fuel basis, heating-value convention and exhaust accounting. Define those separately. In this exercise the input is a measured rate of heat transfer from a prescribed reservoir, avoiding any assumption about chemical exergy.')),
    s('Compare services on a work basis',
      t('One kilojoule of shaft work and one kilojoule of heat delivered slightly above ambient have equal energy. They have different abilities to drive a device. A reversible engine between a reservoir at T and the environment T₀ sets the maximum work obtainable from that heat.',String.raw`\dot B_Q=\left(1-\frac{T_0}{T}\right)\dot Q\qquad(T>T_0)`),
      t('The factor is constant only for a constant transfer temperature. For a varying transfer temperature, integrate the local factor against each heat increment. With constant heat capacity rate C, a stream cooling reversibly from T₁ to T₂ above ambient can supply at most C[(T₁ − T₂) − T₀ ln(T₁/T₂)] as work per unit time from this temperature change. A liquid cooling through a range cannot be represented exactly by its inlet temperature alone.'),
      t('Compare useful work plus the exergy of useful heat with the exergy supplied. Heat discharged at the environmental temperature carries no work potential in this model. With a consistent boundary, input exergy equals useful output, other exiting exergy and destruction.')),
    s('Close the audit twice',
      t('Write the first-law residual as input less net work and all outward heat rates. For a steady cyclic plant without external mass crossings, the residual should vanish within measurement uncertainty. An internal heat recovery loop should cancel between its two component balances.'),
      t('Now account for entropy using positive heat-rate magnitudes and absolute reservoir temperatures. The following expression covers a plant and its heat-transfer interfaces between a hot source, a process reservoir and the ambient sink.',String.raw`\dot S_{\rm gen}=\frac{\dot Q_{\rm process}}{T_p}+\frac{\dot Q_{\rm reject}}{T_0}-\frac{\dot Q_{\rm in}}{T_H}`),
      t('An apparent negative result challenges the stated model or measurements. A positive result quantifies irreversibility, while the separate service totals expose unused heat. For an annual comparison include operating hours, simultaneous heat demand and any alternative source of process heat.')),
    {title:'What is the work value of heat delivered over a temperature range?',steps:[
      {text:'A cyclic plant takes 2000 kW from a 900 K source and exports 600 kW net. Its useful service heats a liquid stream from 320 to 420 K at a constant heat capacity rate of 3 kW/K. It rejects the balance to surroundings at 300 K. Include the thermal interfaces. Neglect pressure effects and mechanical changes in the liquid.'},
      {text:'The process receives 300 kW. Rejection is 1100 kW. The liquid gains entropy progressively as it warms.',
        math:'\\Delta\\dot S_{\\rm liq}=\\int_{320}^{420}\\frac{3}{T}\\,dT=3\\ln(420/320)\\approx0.8158\\ \\mathrm{kW/K}'},
      {text:'Subtract the environmental temperature times that entropy gain from the delivered heat. The stream gains only about 55.26 kW of work potential.',
        math:'\\dot B_{\\rm destroyed}=2000(1-300/900)-600-55.26\\approx678.07\\ \\mathrm{kW}'},
      {text:'Check by adding the entropy changes of the liquid and the two reservoirs. Multiplying by 300 K gives the same destruction. Valuing all 300 kW at the outlet temperature would overstate the service.',
        math:'\\dot S_{\\rm gen}=3\\ln(420/320)+1100/300-2000/900\\approx2.26025\\ \\mathrm{kW/K}'}
    ]}
  ],
  worked:[
    ex('Remove the internal loop','A cycle receives 8 MW of heat. The generator produces 3.1 MW, auxiliaries use 0.30 MW, the process receives 3.2 MW and an internal regenerator transfers 1.5 MW. Find the remaining heat rejection.',[
      t('Exported power is 3.1 − 0.30 = 2.80 MW. The internal regenerator has one positive and one negative entry inside the boundary.'),
      t('The external rejection is 8 − 2.80 − 3.2 = 2.00 MW. The useful energy fraction is 6.00/8 = 75%.')],
      'Adding the regenerator duty would count the same energy again.'),
    ex('Value two heating duties','Compare 1.0 MW of heat delivered at 350 K and at 500 K relative to a 300 K environment. Treat both recipients as reservoirs.',[
      t('At 350 K the heat carries 1.0(1 − 300/350) = 0.1429 MW of work potential.'),
      t('At 500 K the corresponding value is 1.0(1 − 300/500) = 0.400 MW.')],
      'The two duties still deliver equal energy rates. The required process temperature determines their usefulness.'),
    ex('Check the residual against instrument bounds','Independent readings give heat input 4000 ± 40 kW, exported power 1400 ± 10 kW, useful heat 1700 ± 30 kW and rejection 950 ± 10 kW. Are the bounds compatible with a steady balance?',[
      t('The central residual is 4000 − 1400 − 1700 − 950 = −50 kW. The sum of absolute bounds is 90 kW.'),
      t('The possible residual spans −140 to +40 kW. For example, input 4040 kW, export 1390 kW, process heat 1700 kW and rejection 950 kW give zero residual within the stated bounds.')],
      'An interval that includes zero cannot prove calibration. The bounds have no assigned probability distribution.')
  ],
  practice:[
    num('A steady cyclic plant takes 6000 kW of heat, exports 1600 kW of electricity and supplies 2100 kW of useful heat. No mass crosses the boundary. Find the remaining heat rejection.','Rejected heat rate','kW',2300,1,'Subtract both external products from the input.',[
      t('The remainder is 6000 − 1600 − 2100 = 2300 kW.')],
      'All outgoing energy rates sum to the input.'),
    num('A constant-temperature process receives 750 kW of heat at 400 K. The reference environment is 300 K. Find the exergy rate transferred with the heat.','Heat exergy rate','kW',187.5,.05,'Apply the reversible work fraction to the heat rate.',[
      t('The factor is 1 − 300/400 = 0.25. This yields 187.5 kW of work potential.')],
      'This result is smaller than the energy transfer rate.'),
    num('A plant supplied with 5000 kW of heat exports 2000 kW and delivers 1800 kW of heat to a load. Find useful energy recovery as a percentage.','Useful share','%',76,.01,'Use the sum of the two delivered services.',[
      t('Count the 2000 kW export and the separate 1800 kW heat delivery as useful outputs. Their combined share of input is (2000 + 1800)/5000 = 0.76, or 76%.')],
      'The electric yield alone is 40%.',[[40,'Include heat delivered to the useful process.']]),
    decide('A report credits all recoverable heat to production even during hours when the process is shut down. What correction is needed for an annual useful-energy calculation?',[
      ['Use the installed heat exchanger rating for every hour.','Rated capability alone does not establish useful delivery.'],['Count useful heat when delivered, including stored heat.','The credited service must reach a load and should be counted once.'],['Discard the power exported during those hours.','Electricity can remain a delivered service when heat demand falls.']],1,'Trace heat to the recipient over time.',[
      t('Use metered useful delivery and account for changes in stored energy over the reporting period. Heat dumped to the sink belongs with rejection.')],
      'Separate design capability from realized operation.')
  ],
  assignment:assignment('Defend the plant claim to a review panel','A model cyclic plant receives 10,000 kW from a reservoir at 1100 K. It exports 3500 kW net and supplies 4500 kW to a process reservoir at 400 K. The only other interaction is heat rejection at the 300 K environment. During a second shift useful heat demand halves. Hold input and exported power fixed and reject the surplus to the environment. Include all heat-transfer interfaces in the audit.',
    ['Find the missing rejection, electric yield and useful energy fraction on each shift.','Calculate the first-shift entropy generation and check its lost work against a separate exergy balance.','Repeat the work-potential comparison for the second shift and explain what evidence would be needed to compare with separate generation.'],
    [t('Rejection is 2000 kW initially and 4250 kW after the load change. Electric yield remains 35%. The useful shares are 80% and 57.5%.'),
     t('First-shift generation is 4500/400 + 2000/300 − 10000/1100 = 8.826 kW/K. Multiplying by 300 K gives 2647.7 kW destroyed. Input exergy is 7272.7 kW. Useful exergy is 3500 + 4500(1 − 300/400) = 4625 kW. Their difference agrees.'),
     t('On shift two the useful exergy falls to 3500 + 2250(1 − 300/400) = 4062.5 kW. The destruction rises to 3210.2 kW. Diverting 2250 kW of heat from 400 K service to the 300 K sink removes 562.5 kW of useful work potential. This is also the increase in destruction. Compare against an alternative that delivers the same electricity and timed heat duty at the required temperatures. Establish the same input accounting, dispatch hours and auxiliary loads before ranking alternatives.')]),
  readings:[reading("MIT Unified Engineering · Combined cycles for power production","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node67.html",'Identify an energy transfer that cancels when two cycles share one boundary.'),reading("MIT 2.813 · Introduction to available work","https://web.mit.edu/2.813/www/ClassSlides2014/Exergy2014.pdf",'Relate entropy generation to the reduction in available work.'),reading("Engineering thermodynamics · 6.9 The second law of thermodynamics for open systems","https://pressbooks.bccampus.ca/thermo1/chapter/6-9-the-second-law-of-thermodynamics-for-open-systems/",'Adapt the balance if a real plant sends a steam stream across the site boundary.')]
} satisfies Week
