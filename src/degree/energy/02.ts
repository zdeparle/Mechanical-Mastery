import figures from '../figures/energy/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Fuel accounting and combustion balances',
  question:'A supplier quotes 90% efficiency and an auditor finds 81% for the same boiler. Can both figures follow from one set of meter readings?',
  goals:['Close an elemental balance for a simple hydrocarbon with excess air.','Recover air supply from an idealized dry exhaust analysis.','Report fuel input on a consistent heating-value basis.'],
  needs:['Moles, molecular mass and conservation of atoms.','Heat of reaction and phase-change enthalpy.'],workshop:'09-03',
  sections:[
    s('Begin with the atoms',
      t('Use a paper model with complete conversion to carbon dioxide and water. Approximate dry air as one mole of oxygen accompanied by 3.76 moles of nitrogen. Take nitrogen as inert, with no dissociation, fuel-bound oxygen or air leakage.'),
      t('One mole of fuel CxHy produces x moles of carbon dioxide and y/2 moles of water. Counting their oxygen atoms gives the theoretical oxygen requirement a. Write λ for the actual air divided by the theoretical air.',String.raw`a=x+\frac{y}{4},\qquad \lambda=\frac{n_{\rm air}}{4.76a},\qquad \%\text{ excess air}=100(\lambda-1)`),
      t('For λ ≥ 1 the reaction below balances each element. A negative product oxygen coefficient signals that the chosen products cannot represent the feed.',String.raw`\mathrm{C}_x\mathrm H_y+\lambda a(\mathrm O_2+3.76\mathrm N_2)\longrightarrow x\mathrm{CO}_2+\tfrac{y}{2}\mathrm H_2\mathrm O+(\lambda-1)a\mathrm O_2+3.76\lambda a\mathrm N_2`)),
    s('Read the analyzer on its own basis',
      t('A dry mole fraction excludes water from the denominator. The dry product total per mole of fuel is x + (λ − 1)a + 3.76λa. Include y/2 more moles for the ideal wet basis if the water stays vapor.'),
      t('For methane, x = 1 and a = 2, so the dry total is 1 + 2(λ − 1) + 7.52λ = 9.52λ − 1. Write the measured dry oxygen fraction as y. Multiplying through and collecting λ gives (2 − 9.52y)λ = 2 − y.',String.raw`y_{\mathrm O_2,d}=\frac{2(\lambda-1)}{9.52\lambda-1},\qquad \lambda=\frac{2-y_{\mathrm O_2,d}}{2-9.52y_{\mathrm O_2,d}}`),
      t('A mole balance gives moles of air per mole of fuel. For a mass ratio multiply each species amount by its own molar mass. A dry sample diluted downstream can make the estimate of excess air at the reaction zone too high.')),
    {title:'Can added air explain both analyzer readings?',steps:[
      {text:'Two stations report dry exhaust mole fractions. Upstream readings are 3% oxygen and 10% carbon dioxide. Downstream they are 6% and 9.3%. Treat the readings as exact for this paper audit. Test the claim that only dry air entered between stations. Approximate that air as 21% oxygen with negligible carbon dioxide.'},
      {text:'Choose 100 mol of upstream dry gas. Let a be the added moles of dry air. Include those moles in the new denominator before matching oxygen.',
        math:'\\frac{3+0.21a}{100+a}=0.06,\\qquad a=20\\ \\mathrm{mol}'},
      {text:'Carbon dioxide then provides an independent tracer. Its original 10 mol must still be present in the expanded dry sample.',
        math:'y_{\\mathrm{CO_2},d}=\\frac{10}{120}\\approx8.33\\%'},
      {text:'The predicted fraction misses 9.3%. Simple dilution cannot explain both readings under these assumptions. Check the sample timing and wet versus dry basis before revising the inferred reaction-zone air supply.'}
    ]},
    s('Use one convention for water in the products',
      t('The higher heating value (HHV) counts the heat released when product water returns to liquid at the reference state. The lower heating value (LHV) leaves that water as vapor. With all else equal HHV exceeds LHV for a hydrogen-bearing fuel.'),
      t('At a common reference temperature, an approximate difference per kilogram of dry fuel is the mass of water formed per kilogram of fuel times the latent heat at that reference. Use the fuel meter on the same dry or as-received basis.',String.raw`\dot E_f=\dot m_f HV,\qquad \eta_{\rm HHV}=\eta_{\rm LHV}\frac{LHV}{HHV}`),
      t('A condensing device recovers some latent heat excluded by the lower convention. A reported LHV efficiency can then exceed one. Check the reference states, other inputs and meter boundary before interpreting such a result.'))
  ],
  worked:[
    ex('Check a methane product ledger','Methane receives 20% excess dry air in the complete-reaction model. Find the dry oxygen percentage.',[
      t('Each mole gets 2.4 mol O₂ and 9.024 mol N₂. Products are 1 mol CO₂, 2 mol H₂O, 0.4 mol O₂ and 9.024 mol N₂.'),
      t('The dry total is 10.424 mol. The oxygen mole fraction on this dry basis is 0.4/10.424 ≈ 3.84%.')],
      'On a wet basis the two moles of vapor increase the denominator to 12.424 mol. The same 0.4 mol O₂ then gives about 3.22%.'),
    ex('Convert an air requirement to mass','Find the theoretical air mass per mass of methane using molar masses of 16, 32 and 28 g/mol for methane, oxygen and nitrogen.',[
      t('Supplying 2 mol O₂ for one mole of methane also brings in 7.52 mol N₂. Their mass is 2 × 32 + 7.52 × 28 = 274.56 g.'),
      t('Divide by 16 g fuel to get 17.16 kg air per kg fuel.')],
      'The corresponding molar ratio is only 9.52.'),
    ex('Audit an apparent efficiency above unity','A stream of 0.010 kg/s has LHV 45 MJ/kg and HHV 50 MJ/kg. A condensing system delivers 460 kW. Find both efficiencies.',[
      t('The two denominators are 450 kW and 500 kW. On the lower basis η = 460/450 ≈ 102.22%.'),
      t('On the higher basis η = 460/500 = 92.0%. The useful service is unchanged.')],
      'The higher-basis balance leaves 40 kW to account for in other losses.')
  ],
  practice:[
    num('A model fuel stream requires 4.0 mol/s oxygen for complete conversion and receives 5.0 mol/s in air of fixed composition. Find the excess air percentage.','Excess air','%',25,.01,'Divide the extra oxygen by the theoretical requirement.',[
      t('The ratio is 5/4 = 1.25. The excess is 0.25 or 25%.')],
      'At exactly the theoretical supply the percentage is zero.',[[125,'That is actual air as a percentage of the required air. Subtract the required 100%.']]),
    num('A meter records 36 kg/h of fuel with LHV = 40 MJ/kg. Find the LHV input rate in kW.','Fuel input','kW',400,.01,'Convert hours to seconds and megajoules to kilojoules.',[
      t('36 kg/h = 0.010 kg/s and 40 MJ/kg = 40,000 kJ/kg. Input is 400 kJ/s.')],
      'The same rate is 1440 MJ/h.'),
    num('A boiler delivers 90% efficiency on an LHV basis. The specified LHV is 45 MJ/kg and HHV is 50 MJ/kg. Find efficiency as a percentage on the higher basis.','HHV efficiency','%',81,.005,'Keep the useful output and fuel mass fixed.',[
      t('The useful delivery per kilogram is 0.90 × 45 = 40.5 MJ. Divide by 50 MJ to get 81%.')],
      'The larger denominator lowers the percentage.'),
    decide('Burn methane completely with excess air modeled as O₂ and N₂ alone. After drying the exhaust, which species contribute to the denominator of the oxygen mole fraction?',[
      ['CO₂, O₂ and N₂.','Removing water leaves those three modeled gas species.'],['CO₂ and O₂ alone.','Nitrogen is present even though it does not react in this model.'],['CO₂, O₂, N₂ and all product water.','That expression gives a wet mole fraction.']],0,'Separate the list of reaction products from the species that reach the detector.',[
      t('For one mole of methane, the dry product total equals 1 + 2(λ − 1) + 7.52λ.')],
      'The dry oxygen fraction is larger than the wet value when both oxygen and water are present.')
  ],
  assignment:assignment('Compare two meters on a common basis','A synthetic methane plant audit reports 5.00% oxygen by dry mole fraction, 72 kg/h of fuel and 860 kW useful heat. Use LHV = 50.0 MJ/kg and HHV = 55.5 MJ/kg. Assume complete reaction with the air model in the lesson and no other energy input.',
    ['Estimate excess air from the analyzer.','Calculate useful heat per kilogram of fuel and efficiencies on both bases.','A second oxygen reading farther downstream is 6.0% dry during the same steady state. Explain one reason to withhold a revised combustion estimate.'],
    [t('Use the fraction 0.0500. The air ratio is 1.95/(2 − 9.52 × 0.0500) ≈ 1.2795, giving about 27.95% excess air.'),
     t('The fuel rate is 0.020 kg/s. Heat delivery is 43 MJ/kg. The lower and higher input rates are 1000 and 1110 kW, giving 86.0% and about 77.48%.'),
     t('For example, add n moles of model air to one mole of the first dry sample. Then [0.050 + n/4.76]/(1 + n) = 0.060. About 0.0666 mol of dilution air per mole of original dry exhaust can produce the entire change with no change in the reaction. Verify the sampling locations, leakage and analyzer basis before using either measurement to infer the reacting mixture.')]),
  readings:[reading("MIT Unified Engineering · 15.2 Fuel-Air Ratio","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node108.html",'Follow the distinction between the mass and molar bases of the fuel–air ratio.'),reading("MIT Unified Engineering · 15.3 Enthalpy of formation","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node109.html",'Relate heat of reaction to the chosen species reference states.'),reading("US Department of Energy · Fuel terminology","https://www.energy.gov/cmei/fuels/full-text-glossary",'Compare the water conventions in higher and lower heating values.')]
} satisfies Week
