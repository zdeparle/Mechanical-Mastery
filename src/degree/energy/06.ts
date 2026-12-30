import figures from '../figures/energy/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Steam plants, reheat and regeneration',
  question:'Why would a designer deliberately take steam out of a turbine before it can finish producing work?',
  goals:['Close a Rankine cycle using state enthalpies and pump inputs.','Track mass fractions through an open feedwater heater.','Compare reheat, heat recovery and moisture limits on the same basis.'],
  needs:['Saturated states, steam quality and isentropic efficiency.','Steady mixing and flow work.'],workshop:'09-03',
  onPaper: {
    after:"Reheat between expansion stages",
    title:"Which exhaust states meet both reheat targets?",
    ask:"Per kilogram of boiler flow a simple steam cycle takes in 3000 kJ and delivers 1000 kJ net. Turbine exhaust enthalpy is 2200 kJ/kg. A proposed reheat stage adds 300 kJ/kg without changing the pump, main boiler or condenser pressure. Saturated liquid leaves the condenser. At that pressure the saturated liquid and vapor enthalpies are 200 and 2600 kJ/kg. What interval of wet exhaust enthalpies meets quality at least 0.90 without lowering efficiency? Ignore other heat transfers.",
    steps:[
      {text:"More enthalpy at the same exhaust pressure raises quality. The moisture limit gives the lower boundary for the new exhaust enthalpy h.",
        math:"h\\ge200+0.90(2600-200)=2360\\ \\mathrm{kJ/kg}"},
      {text:"The original net efficiency is 1/3. At the new heat input of 3300 kJ/kg, net work must reach at least 1100 kJ/kg. This caps the heat the condenser may reject.",
        math:"q_{\\rm out}=h-200\\le3300-1100=2200\\ \\mathrm{kJ/kg}"},
      {text:"The allowed interval is 2360 to 2400 kJ/kg inclusive. A drier exhaust beyond the upper boundary would leave too much of the added heat for the condenser."},
    ],
    verify:"At 2380 kJ/kg the condenser rejects 2180 kJ/kg. Net output is 1120 kJ/kg, efficiency is about 33.94% and quality is about 0.908. The interval screens reported states. It cannot prove a particular turbine reaches them.",
  },
  sections:[
    s('Number states before reading properties',
      t('Follow a simple steam loop from condenser liquid outlet 1 through pump exit 2, boiler exit 3 and turbine exhaust 4. Use one kilogram of boiler flow. Neglect heat exchange from the rotating equipment, kinetic energy and height differences. All h values must use one property reference.'),
      t('For a nearly incompressible pump, the ideal enthalpy rise is approximately liquid specific volume times pressure rise. Actual work is larger. With pressure in kPa and volume in m³/kg the result is kJ/kg.',String.raw`w_p=h_2-h_1\simeq\frac{v_1(p_2-p_1)}{\eta_p},\qquad w_t=h_3-h_4`),
      t('Use actual outlet states for the cycle ledger. If an outlet falls inside the two-phase dome use the pressure and h to calculate quality. Outside the dome find a single-phase state instead.',String.raw`\eta=\frac{w_t-w_p}{h_3-h_2},\qquad x=\frac{h-h_f}{h_g-h_f}\quad(h_f\le h\le h_g)`)),
    s('Reheat between expansion stages',
      t('Let expansion from 3 to a be followed by a heater from a to b, then a second expansion from b to 4. Both stages carry all boiler flow. Add each work output and include the second heat supply in the denominator.',String.raw`w_t=(h_3-h_a)+(h_b-h_4),\qquad q_{\rm in}=h_3-h_2+h_b-h_a`),
      t('Reheat can raise exhaust quality and increase specific work. An increase in work does not establish an improvement in efficiency. Compare the proportional changes in work and heat supply.'),
      t('A moisture criterion belongs at a specified station. At a fixed exhaust pressure the saturation values are fixed, but the quality depends on the expansion path.')),
    s('Extract only enough steam to heat the feedwater',
      t('In a separate regenerative scheme let y kg of each kilogram entering the turbine go to an insulated open feedwater heater at enthalpy he. The remaining 1 − y reaches the condenser and is pumped to the heater pressure at hc. The mixed outlet at hm returns through a second pump.'),
      t('The mixer has no shaft work. Its enthalpy balance determines y. A physically attainable outlet must lie between the two inlet enthalpies.',String.raw`yh_e+(1-y)h_c=h_m,\qquad y=\frac{h_m-h_c}{h_e-h_c}`),
      t('Every kilogram expands to the bleed point. Only the remaining fraction earns the low-pressure work and needs the condensate pump. Boiler feed pump work applies to the entire kilogram. Regeneration trades some expansion work for a hotter feed and lower external heat demand.',String.raw`w_t=h_3-h_e+(1-y)(h_e-h_4)`)),
    {title:'Can the condenser record verify the turbine extraction?',steps:[
      {text:'A steady turbine admits 8 kg/s. Enthalpy falls from 3150 to 2750 kJ/kg before extraction, then to 2150 kJ/kg. Gross shaft output is 6.80 MW. Extracted steam returns through an open heater. Condenser discharge is 150 kJ/kg. Use adiabatic shaft devices, no other losses and negligible speed and elevation changes.'},
      {text:'The first stage supplies 3200 kW. The second earns 600 kJ per kilogram passing through it. Its flow reveals how much was extracted.',
        math:'\\dot m_{\\rm low}=\\frac{6800-3200}{600}=6\\ \\mathrm{kg/s},\\qquad y=1-6/8=0.25'},
      {text:'A condenser meter should register 6(2150 − 150) = 12,000 kW. With 5 kJ/kg for pumping condensate and 10 kJ/kg for pumping the full boiler flow, calculate the net shaft output.',
        math:'\\dot W_{\\rm net}=6800-6(5)-8(10)=6690\\ \\mathrm{kW}'},
      {text:'The boiler must supply 18.69 MW. Heat recovered in the feedwater heater stays inside the cycle. A different condenser duty would challenge the assumed split or losses.'}
    ]}
  ],
  worked:[
    ex('Close a simple steam cycle','A teaching table gives actual h₁ = 180, h₂ = 190, h₃ = 3390 and h₄ = 2350 kJ/kg. Calculate net efficiency.',[
      t('Pump input is 10 and turbine output is 1040 kJ/kg. Net delivery is 1030 kJ/kg.'),
      t('Heat input is 3200 kJ/kg. Efficiency is 1030/3200 ≈ 32.19%.')],
      'Rejection is 2350 − 180 = 2170 kJ/kg. Rejection plus work returns 3200.'),
    ex('Account for the second heater','Use h₁ = 180, h₂ = 190 and h₃ = 3390 kJ/kg. For reheat take hₐ = 2910, hᵦ = 3510 and h₄ = 2610 kJ/kg. Compare net work and efficiency with the single expansion ending at 2350 kJ/kg.',[
      t('Expansion work is (3390 − 2910) + (3510 − 2610) = 1380 kJ/kg. Net work is 1370 kJ/kg.'),
      t('Total heat supplied is 3200 + 600 = 3800 kJ/kg. Efficiency becomes 1370/3800 ≈ 36.05%. Single expansion gives 3390 − 2350 − 10 = 1030 kJ/kg net and 1030/3200 ≈ 32.19%. Reheat raises both net work and efficiency here.')],
      'Ignoring reheat input would falsely report about 42.81%.'),
    ex('Determine the bleed fraction','In an insulated open heater the pumped condensate enters at 200 kJ/kg and extraction steam at 2800 kJ/kg. Mixed outlet is at 720 kJ/kg. For 50 kg/s main flow find the steam diverted.',[
      t('The required fraction is (720 − 200)/(2800 − 200) = 0.20.'),
      t('Extraction is 0.20(50) = 10 kg/s. Only the remaining 40 kg/s flows through the low-pressure turbine, condenser and condensate pump before returning to the heater.')],
      'The two inlet enthalpy rates add to 36,000 kW, exactly 50 × 720.')
  ],
  practice:[
    num('An incompressible condensate pump has v = 0.0010 m³/kg. It raises pressure by 8 MPa with ηp = 0.80. Find actual specific work input.','Pump work','kJ/kg',10,.001,'Convert MPa to kPa when using m³/kg for kJ/kg.',[
      t('The ideal work is 0.0010 × 8000 = 8 kJ/kg. Actual input is 8/0.80 = 10 kJ/kg.')],
      'The pressure rise fixes a minimum work for a reversible pump.',[[8,'Apply the stated pump efficiency to the ideal work.']]),
    num('Steam enters a steady adiabatic turbine at 3300 kJ/kg and reaches an extraction point at 2800 kJ/kg. Twenty percent leaves there. The rest exits at 2300 kJ/kg. Neglect kinetic and potential energy changes. Find shaft work per kilogram entering.','Turbine work','kJ/kg',900,.01,'Weight only the second drop by the remaining fraction.',[
      t('First-stage output is 500 kJ/kg of main flow. The second contributes 0.80 × 500 = 400, giving 900 kJ/kg.')],
      'This is below the 1000 kJ/kg possible with all mass taking both drops.',[[1000,'Only 80% of the flow reaches the final stage.']]),
    num('A steady insulated open heater mixes feedwater at 180 kJ/kg with steam at 2580 kJ/kg. The outlet is 780 kJ/kg. Neglect work and changes in kinetic and potential energy. Find extracted steam as a percentage of total mixed flow.','Bleed fraction','%',25,.01,'Divide the required feedwater enthalpy increase by the span between inlets.',[
      t('The mixing fraction is 600/2400 = 0.25 or 25%.')],
      'The hotter stream contributes less mass.'),
    decide('At the turbine outlet pressure, a simplified steam table gives saturated liquid and vapor enthalpies of 200 and 2600 kJ/kg. The actual outlet estimate is 2680 kJ/kg. What is the state?',[
      ['Wet steam of quality 1.033.','Quality only applies inside the saturation interval.'],['Saturated vapor after clipping quality to one.','Clipping would discard the 80 kJ/kg excess over the vapor endpoint.'],['Superheated vapor.','The estimated enthalpy exceeds the saturated vapor value at this pressure.']],2,'Compare the outlet enthalpy directly to the endpoints.',[
      t('The interpolation yields a number greater than one because the outlet lies beyond saturated vapor. Use pressure and enthalpy to determine its state.')],
      'Retain the original energy estimate when checking the property region.')
  ],
  assignment:assignment('Audit a regenerative ledger','Use a synthetic open-heater cycle with all enthalpies in kJ/kg. The condenser discharges liquid at 180 and the first pump raises it to 185. The heater mixes it with 2785 extraction steam to make a 705 outlet. The second pump raises this to 715. Main steam enters the turbine at 3315. The low-pressure outlet is 2285. Neglect losses outside the stated components.',
    ['Find bleed fraction and both pump contributions per kilogram of main steam.','Close the work, input and rejection ledger. Report efficiency.','A proposal quotes 40% by treating both turbine stages as full flow. Check how the error affects the estimate.'],
    [t('Extraction is (705 − 185)/(2785 − 185) = 0.20. Pump inputs are 0.80 × 5 = 4 and 10 kJ/kg main flow.'),
     t('Turbine output is 530 + 0.80 × 500 = 930. Net work is 916. Heat input is 3315 − 715 = 2600. Rejection is 0.80 × (2285 − 180) = 1684. The balance closes and efficiency is about 35.23%.'),
     t('At full flow through the second stage the estimate adds a fictitious 100 kJ/kg. With the same pump charges this gives 1016/2600 ≈ 39.08%. Even this incorrect work estimate falls short of 40%. A second check exposes the missing mass. Combining that 1016 kJ/kg with the stated rejection gives 2700 kJ/kg of output for only 2600 kJ/kg supplied.')]),
  readings:[reading("MIT Unified Engineering · 8.5 Rankine Power Cycles","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node65.html",'Build the four-state Rankine balance from a consistent set of properties.'),reading("MIT Unified Engineering · 8.6 Enhancements of Rankine Cycles","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node66.html",'Compare extraction and reheat using mass fractions at each stage.'),reading("MIT Unified Engineering · 8.1 Behavior of Two-Phase Systems","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node61.html",'Locate an exhaust state relative to the saturated boundaries.')]
} satisfies Week
