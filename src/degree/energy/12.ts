import figures from '../figures/energy/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Thermal storage and dispatch',
  question:'Can a tank with enough stored energy for a full afternoon still leave the cooling plant short at noon?',
  goals:['Estimate usable energy for sensible and latent heat stores.','Apply charge, hold and discharge losses exactly once.','Construct a feasible dispatch that respects capacity and rate limits.'],
  needs:['Specific heat, phase change and changes of internal energy.','Integration of piecewise constant loads.'],workshop:'11-04',
  onPaper: {
    after: 'Locate the inventory meter',
    title: 'Can a longer charge fill the gap?',
    ask: 'Can a thermal store supply 48 kWh of cooling without help from a chiller at delivery? It starts empty and holds at most 65 kWh internally. One hold retains 90% of the stored cooling. Discharge delivers 80% of the inventory used. Charging time before the hold is unlimited. Ignore other losses and rate limits.',
    steps: [
      {
        text: 'Work backward from the meter at the load. Remove the discharge loss first to find the inventory needed just before delivery.',
        math: 'E_{\\rm after\\ hold}=\\frac{48}{0.80}=60\\ \\mathrm{kWh}',
      },
      {
        text: 'Allow for the earlier hold loss. The required pre-hold inventory exceeds the entire tank capacity. Extending the charging window cannot make the plan feasible.',
        math: 'E_{\\rm before\\ hold}=\\frac{60}{0.90}\\approx66.67\\ \\mathrm{kWh}',
      },
    ],
    verify:
      'Run the best case forward. A full tank delivers 65 × 0.90 × 0.80 = 46.8 kWh, leaving a shortfall of 1.2 kWh. A lower charge efficiency would raise the energy bill without changing that delivery ceiling.',
  },
  sections:[
    s('Measure storage against a delivery temperature',
      t('For a chilled-water tank define positive inventory as cooling still available to a load. Cold water gains energy when it warms, so the inventory of useful cooling falls. Choose a charged supply temperature and a return temperature. State the highest outlet temperature the load can accept during discharge.'),
      t('If the entire mass can use the temperature interval, the ideal sensible inventory equals the integral of specific heat over that interval times mass. For a constant specific heat, divide kilojoules by 3600 to get kWh.',String.raw`E_s=\frac{m c_p(T_r-T_s)}{3600},\qquad E_{\ell}=\frac{m_{\rm phase}\,\Delta h_{\rm fus}}{3600}`),
      t('The latent expression counts only material that changes phase. Count sensible heat outside the phase transition separately. A mixed tank can lose the required supply temperature with substantial energy still available at a less demanding temperature.')),
    s('Locate the inventory meter',
      t('Let E denote energy inside the useful storage window, Pch the charging rate before charging loss and Pout the delivery rate after discharge loss. Apply a measured retention factor r to the starting inventory over each interval. Use the following discrete timing convention, with all transfers credited at the end.',String.raw`E_{k+1}=r_k E_k+\eta_c P_{{\rm ch},k}\Delta t_k-\frac{P_{{\rm out},k}\Delta t_k}{\eta_d}`),
      t('If the tank cannot charge and discharge simultaneously, require one rate to be zero in each interval. Check both rates against the connected equipment. Determine any curtailed charge or unmet load explicitly before bounding inventory.'),
      t('If heat leak is continuous and depends on temperature, refine the intervals or integrate the leak with the transfer. A one-hour retention factor applied once to an eight-hour hold would understate the loss.')),
    s('Distinguish peak reduction from energy savings',
      t('In the absence of standing losses a complete round trip delivers ηcηd of the thermal input. Holding for n intervals with identical retention r adds a factor rⁿ. Include the chiller COP separately when comparing meter readings.',String.raw`E_{\rm electric}=\frac{E_{\rm delivered}}{\eta_c r^n\eta_d\,{\rm COP}_{\rm charge}}`),
      t('A tank can reduce the maximum power drawn from the grid even when round-trip losses increase electricity use. Shift enough load to lower the peak without creating a larger peak while charging.'),
      t('For a repeated day require the final inventory to equal the initial inventory. Otherwise the first day can consume cooling charged outside the accounting period.')),
    {title:'How low can the chiller peak go?',steps:[
      {text:'Three consecutive one-hour cooling loads are 120, 180 and 150 kW. A store begins with 75 kWh internally and can deliver at most 50 kW at 80% discharge efficiency. It cannot recharge during these hours. Ignore standing losses. Find the smallest constant ceiling K on the chiller’s thermal output that meets all loads.'},
      {text:'First check the largest single deficit. Even a full store needs K ≥ 180 − 50 = 130 kW. At that ceiling the two larger loads together need 70 kWh beyond the chiller. The store can deliver only 60 kWh.',
        math:'E_{\\rm available}=0.80(75)=60\\ \\mathrm{kWh}'},
      {text:'For K between 130 and 150 kW only the last two intervals draw from storage. Set their combined demand equal to the available energy.',
        math:'(180-K)(1)+(150-K)(1)=60,\\qquad K=135\\ \\mathrm{kW}'},
      {text:'The store delivers 45 and 15 kW, both within its rate limit, and ends empty. A repeated comparison must include recharging all 75 kWh of inventory.'}
    ]}
  ],
  worked:[
    ex('Size the useful water mass','A load requires 120 kWh of cooling between 6°C supply and 12°C return. Use cp = 4.18 kJ/(kg K). Only 85% of tank mass participates in the full swing. Find the total water mass.',[
      t('Each participating kilogram stores 4.18 × 6 = 25.08 kJ. The load requires 432,000 kJ.'),
      t('Total mass is 432,000/(0.85 × 25.08) ≈ 20,265 kg.')],
      'Reducing the participating fraction increases the required mass. Verify outlet temperature through the draw before accepting that fraction.'),
    ex('Compare a phase-change store','An ice bank contains 2000 kg of water. A charge freezes 75% of it. Take the fusion enthalpy as 334 kJ/kg. How much latent cooling can a later melt provide at 90% discharge efficiency?',[
      t('Frozen mass is 1500 kg. Melting it absorbs 501,000 kJ or 139.17 kWh.'),
      t('After discharge losses the useful latent delivery is 125.25 kWh.')],
      'Liquid that never froze has no latent credit.'),
    ex('Check a rate constraint','At noon 150 kWh remains in a tank. It can deliver 50 kW through the exchanger with discharge efficiency 0.90. A one-hour peak requires 80 kW beyond the chiller. Neglect standing losses. Find the unmet load and final inventory when the store delivers as much as it can.',[
      t('Energy could support 135 kWh at the load. The exchanger allows only 50 kWh in this hour.'),
      t('Unmet load is 30 kWh. Remaining inventory is 150 − 50/0.90 ≈ 94.44 kWh.')],
      'Increasing tank volume alone would leave the same shortfall.')
  ],
  practice:[
    num('Water mass of 10,000 kg experiences a useful 5 K swing. Use 4.176 kJ/(kg K) and full participation. Find sensible storage.','Stored cooling','kWh',58,.001,'First find kilojoules, then convert to kilowatt-hours.',[
      t('Energy is 10,000 × 4.176 × 5 = 208,800 kJ. Divide by 3600 to obtain 58 kWh.')],
      'A larger usable temperature interval stores more energy at fixed mass.',[[208800,'The calculation is still in kilojoules.']]),
    num('An inventory of 80 kWh retains 90% over one interval. It then delivers 16 kWh with discharge efficiency 80%. There is no charging. Find the final inventory.','Remaining inventory','kWh',52,.001,'Apply retention first and remove the gross internal withdrawal.',[
      t('The hold leaves 72 kWh. Delivery of 16 kWh consumes 20 kWh internally. The final inventory is 52 kWh.')],
      'The 28 kWh decrease covers hold loss, discharge loss and useful delivery.',[[56,'The exchanger draws more from the tank than reaches the load.']]),
    decide('Two dispatches meet the same load. One starts with 60 kWh and finishes empty. The other starts and finishes empty. What comparison supports a repeating daily schedule?',[
      ['Include the cost of restoring the missing 60 kW·h.','A closed inventory cycle supports a repeated comparison.'],['Ignore initial storage if the peak load is met.','Initial inventory is still an energy source that requires replacement.'],['Subtract 60 kW·h from the second schedule.','It may take a different amount of electricity to make and store that cooling.']],0,'Ask which starting conditions can be restored every morning.',[
      t('Each schedule must be feasible on the next day. Restore the initial charge within the available hours, including losses, electrical limits and prices.')],
      'A low first-day bill can reflect depletion of the tank.'),
    num('A tank has 100 kWh available internally. Its discharge efficiency is 0.90 and output rating is 30 kW. How much can it deliver during one hour at full demand?','One-hour delivery','kWh',30,.001,'Use the smaller of the energy and rate limits over this hour.',[
      t('Internal inventory permits 90 kWh after losses. The output ceiling permits 30 kW × 1 h = 30 kWh.')],
      'The maximum rate is specified on the delivery side.',[[90,'The exchanger cannot deliver the entire inventory in one hour.']])
  ],
  assignment:assignment('Move a two-hour peak','A cooling plant has 60 kW of spare thermal output during a three-hour night window. It must cover a 45 kW deficit for two hours the next afternoon. The store starts empty and can hold 130 kWh internally. Charging efficiency is 0.90. A single hold retains 0.95 of the charge. Discharge efficiency is 0.80 with a 50 kW delivered limit. Night COP is 5. Direct daytime cooling would have COP 4 if extra plant capacity were available. Ignore other losses.',
    ['Find the minimum constant charge rate and check all limits.','Tabulate the inventory at the end of each stage.','Compare electricity to an unconstrained direct plant and solve for the break-even night COP.'],
    [t('Delivery requires 90 kWh. Before discharge the tank needs 112.5 kWh. Before the hold it needs 112.5/0.95 ≈ 118.42 kWh, below 130. The minimum constant charge rate is 90/(3 × 0.90 × 0.95 × 0.80) ≈ 43.86 kW. The three-hour charging input is about 131.58 kWh.'),
     t('Inventories are 0, 118.42, 112.50 and 0 kWh. The charge rate is within 60 kW and delivery of 45 kW is below 50. This schedule can repeat.'),
     t('Charging consumes about 26.32 kWh of electricity. Direct cooling would consume 22.5 kWh. Set charging electricity equal to the direct 22.5 kWh. The break-even night COP is therefore 131.58/22.5 ≈ 5.85, equivalently 4/(0.90 × 0.95 × 0.80). Storage covers a capacity deficit here at an energy penalty.')]),
  readings:[reading("US Department of Energy · Thermal energy storage","https://www.energy.gov/sites/default/files/2021/03/f83/Thermal_Energy_Storage_Fact_Sheet.pdf",'Compare chilled water and ice storage in a plant layout.'),reading("Oregon State ESE 471 · Energy storage fundamentals","https://web.engr.oregonstate.edu/~webbky/ESE471_files/Section%202%20Energy%20Storage%20Fundamentals.pdf",'Separate energy capacity, power, efficiency and duration.'),reading("MIT Unified Engineering · 2.5 Control volume form of the conservation laws","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node19.html",'Derive an inventory recurrence from a finite-interval balance.')]
} satisfies Week
