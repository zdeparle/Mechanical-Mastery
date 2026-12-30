import figures from '../figures/energy/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Gas turbines away from the design point',
  question:'A generator loses output on a hot afternoon although its turbine inlet temperature stays the same. Which part of the cycle absorbs the missing power?',
  goals:['Recover compressor and turbine states with separate isentropic efficiencies.','Distinguish the pressure ratio for maximum net work from a thermal efficiency objective.','Test how ambient temperature, flow and internal losses change plant delivery.'],
  needs:['Ideal gas isentropic relations and the first law for a flowing gas.','Absolute temperatures and corrected machine maps.'],workshop:'09-04',
  sections:[
    s('Follow one kilogram through the plant',
      t('Use a steady air-standard Brayton cycle. Number the compressor inlet and exit 1 and 2. Heat addition leads to turbine inlet 3 and expansion ends at 4. Take cp and γ constant, neglect fuel mass, and use total states with negligible external heat transfer from the rotating components.'),
      t('Use the actual pressure ratios across each component. Let rc = p₂/p₁ and rt = p₃/p₄ both exceed one. A combustor pressure drop reduces rt for fixed rc and exhaust pressure.',String.raw`a=\frac{\gamma-1}{\gamma},\quad T_2=T_1\left[1+\frac{r_c^a-1}{\eta_c}\right],\quad T_4=T_3[1-\eta_t(1-r_t^{-a})]`),
      t('Subtract the work of compression before applying generator efficiency. Useful net work is a difference between large terms. A small absolute change to either term can therefore matter greatly.',String.raw`w_{\rm net}=c_p[(T_3-T_4)-(T_2-T_1)],\qquad q_{\rm in}=c_p(T_3-T_2)`)),
    s('Optimize the right quantity',
      t('In the ideal lossless case take both pressure ratios equal to r and put x = rᵃ. For fixed T₁ and T₃ the work divided by cp is T₃(1 − 1/x) − T₁(x − 1). Differentiate with respect to x.',String.raw`\frac{1}{c_p}\frac{dw_{\rm net}}{dx}=\frac{T_3}{x^2}-T_1,\qquad x_{\rm work}=\sqrt{T_3/T_1}`),
      t('The second derivative is negative. At maximum work, T₂ = T₁x and T₄ = T₃/x both equal √(T₁T₃). This leaves no temperature difference to drive an ideal passive recuperator at this point. In the ideal cycle the rejected heat per unit mass is cₚ(T₃/x − T₁), exactly 1/x times the heat input cₚ(T₃ − T₁x). Thus efficiency 1 − 1/x continues to rise over the positive-work region even after work starts falling.'),
      t('At x = T₃/T₁ no heat addition or net work remains. A limiting efficiency expression at vanishing delivery gives no useful plant size. Real efficiency maps, pressure losses and temperature limits change both optima.')),
    s('Replace the rating with an operating estimate',
      t('At fixed pressure ratio and fixed efficiency, compressor work per kilogram increases with inlet temperature. A machine drawing nearly fixed inlet volume flow at fixed pressure also processes less mass as density falls.'),
      t('For a first estimate use the local map values and close the common-shaft power balance. A real plant must also match corrected flow and speed, turbine swallowing capacity, control limits and accessory demand.',String.raw`P_{\rm feeder}=\eta_g(\dot m w_{\rm net}-P_{\rm mech})-P_{\rm elec}`),
      t('Specify which parasitic losses occur before the generator. Do not subtract a loss already included by the published net output curve.')),
    {title:'What turbine inlet temperature would meet the export contract?',steps:[
      {text:'A turbine plant must export 480 kW. Gas flow is 4 kg/s. Compressor demand is 350 kJ/kg. The turbine’s actual temperature drop is 0.40 times its absolute inlet temperature. Use cₚ = 1.00 kJ/(kg·K), mechanical accessories of 25 kW, generator efficiency 90% and electrical auxiliaries of 15 kW. The inlet limit is 1200 K.'},
      {text:'Start at the feeder. Restore electrical auxiliaries before crossing the generator. Restore mechanical demand on the shaft side.',
        math:'\\dot W_{t-c}=\\frac{480+15}{0.90}+25=575\\ \\mathrm{kW}'},
      {text:'Each kilogram must leave 143.75 kJ after compression. Add compressor demand to obtain the required turbine drop and then its inlet temperature.',
        math:'T_3=\\frac{143.75+350}{0.40(1.00)}\\approx1234.4\\ \\mathrm K'},
      {text:'That exceeds the limit. At 1200 K the model gives 430.5 kW of export. A larger generator alone cannot supply the missing gas-path work.'}
    ]}
  ],
  worked:[
    ex('Separate ideal and actual states','Use T₁ = 300 K, T₃ = 1200 K, rcᵃ = rtᵃ = 2, ηc = 0.80, ηt = 0.90 and cp = 1.00 kJ/(kg·K). Find specific net work and thermal efficiency.',[
      t('Ideal compressor rise is 300 K. Actual rise is 375 K, hence T₂ = 675 K. Ideal turbine drop is 600 K and actual drop is 540 K, so T₄ = 660 K.'),
      t('Specific net work is 540 − 375 = 165 kJ/kg. Heat input is 1200 − 675 = 525 kJ/kg, giving 31.43%.')],
      'The 360 kJ/kg rejected on return to 300 K closes the energy balance.'),
    ex('Find the ideal maximum-work ratio','An ideal cycle operates between 300 and 1200 K with γ = 1.4. Compute r for maximum specific net work.',[
      t('Set x = √(1200/300) = 2. Since a = 2/7, the pressure ratio is 2 raised to 7/2, about 11.31.'),
      t('Both intermediate temperatures become 600 K. At cp = 1.00 kJ/(kg·K) the maximum net work is 600 − 300 = 300 kJ/kg.')],
      'At a still larger ratio the compression penalty grows faster than turbine work.'),
    ex('Estimate a hot-day derating','Use 500 kJ/kg turbine output, compressor rise factor (T₂ − T₁)/T₁ = 1.2 and cp = 1.00 kJ/(kg·K). Inlet temperature rises from 300 to 320 K. Original mass flow is 20 kg/s. Hold inlet pressure, volumetric flow, turbine work per kilogram and compressor rise factor fixed. Estimate the fractional change in net shaft power.',[
      t('Compressor work rises from 360 to 384 kJ/kg. Specific net work falls from 140 to 116 kJ/kg.'),
      t('For ideal gas at fixed inlet pressure, density varies inversely with absolute temperature. At fixed volume flow, mass flow falls to 20 × 300/320 = 18.75 kg/s. Shaft power falls from 2800 to 2175 kW, a drop of about 22.3%.')],
      'This estimate holds the component behavior fixed. Check actual corrected map positions before extrapolating.')
  ],
  practice:[
    num('A gas enters a compressor at 300 K. Its isentropic outlet at the target pressure is 580 K. Use ηc = 0.80 with constant cp. Find actual outlet temperature.','Outlet temperature','K',650,.01,'Apply compressor efficiency to the ideal temperature change.',[
      t('Actual rise is (580 − 300)/0.80 = 350 K. The outlet is 650 K.')],
      'Irreversibility raises the actual outlet temperature.',[[524,'Dividing the ideal rise by compressor efficiency gives the required actual rise.']]),
    num('From the specified turbine inlet state to the stated outlet pressure, isentropic expansion would deliver 600 kJ/kg. Turbine isentropic efficiency is 0.85. Find the actual turbine work output per kilogram under the steady adiabatic model.','Turbine work','kJ/kg',510,.01,'Use the actual output divided by the ideal output.',[
      t('The output is 0.85 × 600 = 510 kJ/kg.')],
      'A less efficient turbine extracts less work at the same pressure ratio.'),
    num('In an air-standard model a turbine supplies 480 kJ/kg. The compressor requires 340 kJ/kg. Find the specific shaft work available to a load with no other losses.','Net work','kJ/kg',140,.01,'Use the shaft balance.',[
      t('After compression the shaft has 480 − 340 = 140 kJ/kg available.')],
      'Only about 29% of gross turbine work remains.',[[480,'The compressor draws from the same shaft.']]),
    decide('A simple gas turbine has a compressor outlet at 710 K and a turbine exhaust at 680 K. Can a passive exhaust recuperator preheat this compressor discharge at the stated point?',[
      ['Yes, because the exhaust is above ambient.','Heat flow depends on both streams at the exchanger.'],['No, because the entering exhaust is cooler.','There is no positive temperature difference in the required direction at the inlets.'],['Only if the area becomes arbitrarily large.','More area cannot reverse the driving difference.']],1,'Identify the coldest temperature at which the compressed stream enters.',[
      t('A passive exchanger can approach the source inlet temperature in the appropriate limit. Here the compressed stream already exceeds it.')],
      'An exhaust stream can still serve a cooler external load.')
  ],
  assignment:assignment('Derate a generator for the afternoon','Use T₃ = 1200 K, rcᵃ = rtᵃ = 2, ηc = 0.80, ηt = 0.90 and cp = 1.00 kJ/(kg·K). Morning air enters at 300 K and 10 kg/s. Afternoon air enters at 324 K. Assume fixed inlet volume rate and pressure. Generator efficiency is 0.96 and the electrical auxiliary draw is 40 kW. A contract requires at least 1200 kW net.',
    ['Compute morning and afternoon capacity and assess the contract.','Separate the specific-work effect from the reduction in flow by first holding mass flow fixed.','Identify two component or control measurements needed to check this first estimate.'],
    [t('Morning specific work is 165 kJ/kg. Feeder power is 0.96 × 1650 − 40 = 1544 kW. Afternoon compression takes 405 kJ/kg, leaving 135 kJ/kg.'),
     t('At unchanged flow this would give 1256 kW. Correcting flow to 10 × 300/324 ≈ 9.259 kg/s yields 0.96 × 1250 − 40 = 1160 kW. The specific-work change alone costs 1544 − 1256 = 288 kW and still leaves 56 kW of reserve. Lower mass flow costs another 96 kW, changing the result to a 40 kW shortfall.'),
     t('Check actual corrected compressor speed and inlet flow, temperature limits at turbine entry and pressure loss through the heater. Changes in control schedule or efficiency can move the operating point.')]),
  readings:[reading("MIT Unified Engineering · 3.7 Brayton Cycle","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node28.html",'Compare work and efficiency across ideal Brayton pressure ratios.'),reading("Georgia Tech AE 4451 · Compressors","https://www.seitzman.gatech.edu/classes/ae4451/turbomachinery_compressors.pdf",'Check how inlet conditions change the corrected compressor coordinates.'),reading("MIT Unified Engineering · 6.5 Irreversibility, Entropy Changes, and Lost Work","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node48.html",'Locate the effect of irreversibility on useful shaft work.')]
} satisfies Week
