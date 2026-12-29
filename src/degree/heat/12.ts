import figures from '../figures/heat/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Heat exchangers and thermal effectiveness',
  question:'Cold water can leave a heat exchanger hotter than the outgoing oil. Has the instrument failed, or could the flow arrangement explain both readings?',
  goals:['Match temperature differences at the same physical end.','Size an exchanger from four temperatures or rate an installed unit from its inlets.','Check conservation and physical limits before fitting a conductance.'],
  needs:['Steady flow enthalpy balances and temperature differences.','Series resistances and first-order differential equations.'],workshop:'11-02',
  sections:[
    s('Start with the two streams',
      t('Imagine oil entering at the left. Follow it to the right. In parallel flow the water also enters at the left. In counterflow the coldest water meets the oil just as the oil leaves. A hot outlet and a cold outlet at opposite ends need never be in thermal contact.'),
      t('Assume steady operation with negligible work, external losses and changes of kinetic and potential energy. For single-phase flow with constant heat capacities define C in W/K. A positive duty means heat passes from hot to cold.',String.raw`C_i=\dot m_i c_{p,i},\quad \dot Q=C_h(T_{h,i}-T_{h,o})=C_c(T_{c,o}-T_{c,i})`),
      t('The stream with the smaller heat capacity rate changes temperature more for the same duty. Its largest possible change is the difference between the inlet temperatures. This gives a ceiling even before a geometry has been chosen.',String.raw`\dot Q_{\max}=C_{\min}(T_{h,i}-T_{c,i}),\qquad \varepsilon=\frac{\dot Q}{\dot Q_{\max}}`)),
    s('Size a surface from known end temperatures',
      t('Across a strip of area dA the transfer is UΔT dA. The temperature drop on the hot side per unit duty is 1/Ch. On the cold side the sign depends on which way you walk. Let q be the cumulative duty measured along the hot stream. In parallel flow the local gap changes at a rate −1/Ch − 1/Cc per unit q. In counterflow you walk against the cold stream, so the rate becomes −1/Ch + 1/Cc. Equal capacity rates give a constant gap only in counterflow.'),
      t('Integrate dQ/ΔT from zero to the total duty. This integrates the reciprocal of a linear function, hence the logarithm. For pure parallel or counterflow and constant overall coefficient U the result is',String.raw`\dot Q=UA\Delta T_{\mathrm{lm}},\qquad \Delta T_{\mathrm{lm}}=\frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)}`),
      t('Pair temperatures at each end. For equal positive differences use the common value. With finite positive U, reaching a zero terminal approach at nonzero duty would require unbounded area in this model. A sign reversal calls for checking the arrangement and records. Multipass or crossflow units need their own model or a validated correction factor.')),
    s('Predict outlets from an installed exchanger',
      t('For known inlets, conductance and capacity rates, eliminate the outlet temperatures using conservation. The counterflow result depends on the number of transfer units and the ratio of capacity rates.',String.raw`NTU=\frac{UA}{C_{\min}},\quad C_r=\frac{C_{\min}}{C_{\max}},\quad \varepsilon_{\rm counter}=\frac{1-e^{-NTU(1-C_r)}}{1-C_r e^{-NTU(1-C_r)}}`),
      t('For equal rates, the constant counterflow gap equals the inlet difference minus duty divided by C. Substituting this gap into the rate equation and collecting terms yields the Cr = 1 limit NTU/(1 + NTU). For an isothermal phase change at fixed pressure use the limit Cr → 0 and obtain 1 − exp(−NTU). Check that the phase change can persist over the full area.'),
      t('In parallel flow the streams tend toward one common outlet temperature. The limit at large area is 1/(1 + Cr). Once effectiveness gives the duty, return to the two balances to recover both outlets.',String.raw`\varepsilon_{\rm parallel}=\frac{1-e^{-NTU(1+C_r)}}{1+C_r}`)),
    {title:'Would reversing the flow still reach the outlet target?',steps:[
      {text:'A steady counterflow exchanger has hot and cold capacity rates of 3.0 and 1.5 kW/K. Inlets are 130 and 30 °C, respectively. Can it heat the cold stream to at least 100 °C with UA = 3.0 kW/K? Assume constant properties, single phases and no external losses or work.'},
      {text:'The cold stream controls the 150 kW maximum duty. The capacity ratio is 0.50 and NTU is 2. Use the unequal-rate expression.',
        math:'\\varepsilon=\\frac{1-e^{-1}}{1-0.50e^{-1}}\\approx0.7746,\\qquad\\dot Q\\approx116.19\\ \\mathrm{kW}'},
      {text:'The cold outlet reaches 107.46 °C and the hot outlet 91.27 °C. Pair temperatures at matching ends to recover conductance.',
        math:'\\Delta T_{\\rm lm}=\\frac{61.27-22.54}{\\ln(61.27/22.54)}\\approx38.73\\ \\mathrm K,\\qquad UA\\approx116.19/38.73'},
      {text:'In parallel flow even infinite area could approach only 100 kW at these inlets. Reaching the target needs 105 kW, so reversing one stream would defeat it.'}
    ]}
  ],
  worked:[
    ex('Read the two ends','Oil cools from 100 to 40 °C while water warms from 20 to 80 °C. Both capacity rates are 2 kW/K. Can a counterflow device do this?',[
      t('Each stream accounts for 2 × 60 = 120 kW. At the hot inlet the local difference is 100 − 80 = 20 K. At the other end it is 40 − 20 = 20 K.'),
      t('The mean is 20 K and UA = 120/20 = 6 kW/K. With Cr = 1 and NTU = 3 the effectiveness is 3/4, as required.')],
      'A parallel arrangement would require a negative local difference at the outlet.'),
    ex('Size a condensing surface','Vapor condenses at 90 °C throughout. A water stream of 3 kW/K enters at 30 °C and should leave at 70 °C. Use U = 0.50 kW/(m²·K). Find A.',[
      t('The effectiveness is 40/60 = 2/3. The isothermal side makes Cr approach zero. Thus NTU = −ln(1 − 2/3) = ln 3.'),
      t('UA = 3 ln 3 kW/K. Divide by U to obtain 6 ln 3 ≈ 6.59 m².')],
      'Check the 120 kW duty against the vapor flow and available enthalpy change.'),
    ex('Find a loss of conductance','An installed counterflow unit has equal capacity rates of 1.5 kW/K. At fixed inlets its effectiveness falls from 0.80 to 0.60. Find the inferred change in UA.',[
      t('Invert ε = NTU/(1 + NTU) to get NTU = ε/(1 − ε). The values fall from 4.0 to 1.5.'),
      t('UA drops from 6 to 2.25 kW/K, a reduction of 62.5%.')],
      'Fouling could add resistance. Flow maldistribution and a bypass also deserve testing.')
  ],
  practice:[
    num('A heat exchanger has inlet temperatures of 85 and 25 °C. The two capacity rates are 2.5 and 1.0 kW/K. What is the theoretical maximum duty?','Maximum duty','kW',60,.01,'Use the smaller capacity rate.',[
      t('The limiting stream could change by at most 60 K. Its heat capacity rate is 1.0 kW/K, giving 60 kW.')],
      'A larger duty would require a temperature beyond the other inlet.',[[150,'Use the stream that experiences the greater temperature change for the same duty.']]),
    num('A counterflow exchanger has positive terminal differences of 40 and 20 K. Find the logarithmic mean temperature difference.','Mean gap','ΔK',20/Math.log(2),.01,'Take the difference of the gaps and divide by the natural logarithm of their ratio.',[
      t('The mean is (40 − 20)/ln(40/20) ≈ 28.85 K.')],
      'It lies below the arithmetic mean and above the smaller difference.',[[30,'A strip transfers less heat where the gap is small. Integrate the reciprocal gap.']]),
    num('A counterflow device has UA = 2 kW/K and both streams have C = 1 kW/K. Hot and cold inlets are 90 and 30 °C. Find the hot outlet.','Hot outlet','°C',50,.01,'Use the equal-capacity limit.',[
      t('NTU is 2, so ε = 2/3. The 40 kW duty cools the hot stream by 40 K to 50 °C.')],
      'The cold outlet is 70 °C, at the opposite end.'),
    decide('In a steady two-stream exchanger the hot stream loses 88 kW of enthalpy rate and the cold stream gains 99 kW. Shaft work and changes in kinetic and potential energy are negligible. The room is colder than both streams. What follows?',[
      ['The 11 kW mismatch is heat lost to the room.','Loss would reduce the cold-side gain below 88 kW.'],['Increasing UA will reconcile the two measured duties.','One internal exchange must appear with the same magnitude on both sides.'],['Reconcile both readings on one energy boundary.','A cold-side gain larger than the hot-side release calls for additional energy or a measurement discrepancy.']],2,'Draw the boundary around both streams together.',[
      t('The complete exchanger would need 11 kW entering through its boundary. Passive leakage to the stipulated room cannot supply it.')],
      'Include uncertainties and stored energy when assessing actual data.')
  ],
  assignment:assignment('Restore the heat recovery duty','A counterflow unit with equal capacity rates of 4 kW/K has inlets at 100 and 20 °C. The target cold outlet is 80 °C. A current run gives cold and hot outlets of 68 and 52 °C. Assume negligible losses and constant capacity rates. The clean overall coefficient is 0.80 kW/(m²·K).',
    ['Calculate the clean area needed for the target and the current heat duty.','Infer the added total resistance if the installed area equals that clean area.','An operator proposes reversing one stream. Assess the proposal and identify a test that could change your diagnosis.'],
    [t('The target duty is 240 kW and both gaps are 20 K. UA must be 12 kW/K. At the clean U this requires 15 m². The two current balances each give 192 kW.'),
     t('The current end gaps are both 32 K. UA is 6 kW/K, so the added resistance is 1/6 − 1/12 = 0.0833 K/kW. This value applies to the whole device. If the full 15 m² area remains active and the change is uniform, multiplying by that area gives an equivalent added area-specific resistance of 1.25 m²·K/kW.'),
     t('With equal capacity rates, even unlimited area in parallel flow gives at most half the 320 kW theoretical maximum. The proposed arrangement cannot meet the target. Confirm bypass valve position and compare pressure loss at matched flows before attributing the entire change to a deposit.')]),
  readings:[reading("MIT Unified Engineering · 18.5 Heat Exchangers","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html",'Trace each stream through the same physical length and derive the mean driving temperature.'),reading("UC Santa Barbara · Heat exchanger theory","https://sites.chemengr.ucsb.edu/~ceweb/courses/che120b/pdf/sec13-heat-exch-theory.pdf",'Compare the effectiveness relations for different flow arrangements.'),reading("Purdue ME 418 · Evaporators and condensers","https://www.purdue.edu/freeform/me418/wp-content/uploads/sites/30/2024/09/Chapter_SM_7_Evaporators_and_Condensers.pdf",'Check where a phase-change approximation belongs in an exchanger.') ]
} satisfies Week
