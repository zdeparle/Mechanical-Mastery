import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'Will the workshop stay warm through a short charge window?',
  weeks:['01','10','12','13'],
  setup:'Draw three boundaries for the compressor, the store and the occupied shop. Mark the location at which every efficiency and rate is defined.',
  main:{
    brief:'In a fictional two-block day, a heat pump serves a 60 kW heating demand for five mild hours followed by a 120 kW demand for four cold hours. Maximum pump heat output is 120 kW mild and 70 kW cold. COP is 4.0 mild and 2.5 cold at every allowed output. Direct heating has priority. Excess mild output can charge a store at up to 56 kW measured before its 90% charge efficiency. The store holds 260 kW·h internally, starts empty and delivers 80% of withdrawn energy as useful heat at up to 60 kW delivered. No standing loss or simultaneous charge and discharge. Keep the cold pump at full output and finish empty. The only electrical loads in this model are the heat pump and any explicitly added backup. Electricity costs a hypothetical 0.10 cost units per kW·h mild and 0.25 cold.',
    tasks:[
      num('What internal energy must the store contain when the cold block starts to meet demand without backup?','Stored energy','kW·h',250,.001,'Compute the cold deficit at the load side and work backward through the discharge efficiency.',[
        t('The load lacks 120 − 70 = 50 kW for four hours, totaling 200 kW·h useful heat.'),
        t('Withdraw 200/0.80 = 250 kW·h internally.')],
        'Required energy fits the store and 50 kW fits its useful discharge limit.',[[200,'This is useful heat delivered after the withdrawal loss.']]),
      num('If the pump sends a constant rate to the store for all five mild hours, what input rate is required before charging loss?','Charge input','kW',55.55555556,.001,'Only 90% of incoming heat raises stored energy.',[
        t('The required input is 250/(0.90 × 5) ≈ 55.556 kW.')],
        'Direct load plus charging is about 115.556 kW, below the mild capacity.',[[50,'This is the rate of increase inside the store.']]),
      num('What is the total electricity cost over the stated nine hours? Give a number of cost units.','Cost units','',42.44444444,.001,'Account for mild direct heat, charging heat and cold direct heat at their respective COPs and prices.',[
        t('Mild electricity is (300 + 250/0.90)/4 ≈ 144.444 kW·h. Cold electricity is 70 × 4/2.5 = 112 kW·h.'),
        t('Total cost is 0.10 × 144.444 + 0.25 × 112 ≈ 42.444 cost units.')],
        'The store uses heat produced at the mild COP.'),
      decide('The store supplier offers twice the energy capacity with all rates unchanged. Does this enlarge the maximum cold deficit that this five-hour charge can supply?',[
        ['Yes. Double capacity permits double withdrawal.','The charging interval may prevent the store from filling.'],['Yes. A larger tank also raises discharge efficiency.','The stated efficiencies stay fixed.'],['No. At the highest allowed charge input, internal energy still falls short of the original capacity.','Five hours at 56 kW and 90% efficiency store only 252 kW·h.']],2,'Compare attainable stored energy with the existing tank capacity.',[
          t('The input limit binds before the existing 260 kW·h store can fill.')],
        'A capacity upgrade cannot create additional heat.')
    ],
    defend:'Prove feasibility by checking every energy and rate bound. Identify the narrowest operating allowance and the assumption most likely to consume it.',
    review:[
      t('At each mild hour the store gains 50 kW·h, reaching 250 kW·h. At each cold hour the internal draw is 62.5 kW·h. The 60 kW limit is defined after losses, so the required useful 50 kW passes.'),
      t('At most 5 × 56 × 0.90 × 0.80 = 201.6 kW·h can reach the shop from the charged store. That leaves only 1.6 kW·h above the required useful energy.'),
      t('A shorter charge, lower COP coupled to an electrical cap, or standing loss can invalidate the plan. Compare the 56 kW input limit with the pump headroom of 60 kW to identify the active constraint.')
    ]},
  transfer:{
    brief:'The mild period is shortened to four hours. All cold conditions remain unchanged. Permit an ideal electric resistance heater with one unit of useful heat per unit of electrical input during the cold period. The site caps total electrical draw at 36 kW throughout that block. Keep the cold pump at full capacity and charge as much as possible in the mild period.',
    tasks:[
      num('Ignoring the site cap for this calculation, what total useful backup energy is needed over the four cold hours?','Backup heat','kW·h',38.72,.001,'Apply both storage efficiencies to the maximum energy entering the store.',[
        t('The cold block receives at most 4 × 56 × 0.9 × 0.8 = 161.28 kW·h from storage.'),
        t('Backup must supply 200 − 161.28 = 38.72 kW·h.')],
        'A 260 kW·h tank cannot deliver energy it never received.',[[20.8,'This counts charging input as though it all reached the store before discharge.']]),
      num('With backup spread evenly over the cold period, find total electric demand before enforcing the site cap.','Total demand','kW',37.68,.001,'Add compressor input to resistance input.',[
        t('Compressor input is 70/2.5 = 28 kW. Resistance demand is 38.72/4 = 9.68 kW.')],
        'A constant 37.68 kW exceeds the site allowance.'),
      decide('Can changing only the schedule of resistance heat and store discharge within the cold block satisfy every requirement?',[
        ['No. Even the total electric energy available for backup is insufficient.','At most 8 kW for four hours leaves only 32 kW·h.'],['Yes. Alternate the store and heater to avoid overlap.','Scheduling cannot recover the missing energy.'],['Yes. Empty the store earlier to release tank capacity.','There is no new charging source during the cold period.']],0,'Integrate the maximum permitted backup over the entire block.',[
          t('The energy shortfall under the site limit is 38.72 − 32 = 6.72 kW·h.')],
        'The energy inequality rules out even an optimally timed schedule.')
    ],
    defend:'Find the additional mild charging time that would just close the deficit at the maximum input rate. Verify a feasible constant cold dispatch at that boundary.',
    review:[
      t('Each added mild hour contributes 56 × 0.90 × 0.80 = 40.32 useful kW·h. The required increment is 6.72/40.32 = 1/6 h, or ten minutes.'),
      t('The store then contains 210 kW·h internally, yielding 168 useful kW·h. Deliver 42 kW from storage, 70 kW directly and 8 kW of resistance heat. Electrical demand is 36 kW exactly, with no margin.')
    ]},
  rubric:['Did I place both storage losses on the correct energy flows?','Did I separately check tank size, charge input and delivered rate?','Did I establish infeasibility for all schedules before proposing more time?']
} satisfies StudyCase
