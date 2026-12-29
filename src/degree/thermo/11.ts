import figures from '../figures/thermo/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Isentropic efficiency and component losses',
  question:'Why is actual work in the numerator for a turbine and in the denominator for a compressor?',
  goals:['Construct an isentropic reference outlet at a specified exit pressure.','Use turbine, compressor and nozzle efficiencies in the correct direction.','Separate fluid losses from motor and transmission losses.'],
  needs:['Entropy balance for an adiabatic device.','Steady stream energy and enthalpy.'],workshop:'09-04',
  sections:[
    s('Build an imaginary outlet for comparison',
      t('Specify the measured inlet state and outlet pressure. The reference process is adiabatic and internally reversible, so the reference outlet has s₂s = s₁. Its pressure matches the actual outlet. In a property table these two facts determine h₂s, including a possible two-phase state.'),
      t('For an ideal gas with constant k = cp/cv, set Δs = 0. Rearranging gives ln(T₂s/T₁) = (R/cp) ln(p₂/p₁). Replace R/cp by (k − 1)/k and exponentiate. Use absolute pressure at both ports.',String.raw`T_{2s}=T_1\left(\frac{p_2}{p_1}\right)^{(k-1)/k}`),
      t('For one stream at steady state through an adiabatic device, outlet specific entropy equals inlet specific entropy plus the nonnegative generation rate divided by mass flow. It can stay constant in the reversible limit. At fixed outlet pressure, dh = T ds, so an irreversible outlet has greater enthalpy than its isentropic counterpart. This fact determines the direction of both shaft-efficiency ratios.')),
    s('Compare a useful output with the best output',
      t('In a turbine at negligible port speed and height changes, a greater exit enthalpy leaves a smaller drop for the shaft. Define turbine efficiency as actual work delivered divided by the isentropic work available at the same exit pressure.',String.raw`\eta_t=\frac{h_1-h_2}{h_1-h_{2s}},\qquad h_2=h_1-\eta_t(h_1-h_{2s})`),
      t('A nozzle also produces a useful output, here the increase in kinetic energy. With no work connection, negligible heat and height change, the nozzle efficiency is the actual kinetic energy increase divided by the isentropic increase. Retain the inlet speed when it is appreciable.'),
      t('Because kinetic energy depends on speed squared, the ratio of outlet speeds is the square root of the efficiency only if both calculations neglect inlet speed. State whether a quoted efficiency refers to kinetic energy gain or another convention.')),
    {title:'Which turbine outlet belongs in a moisture check?',steps:[
      {text:'An adiabatic turbine receives vapor at 2800 kJ/kg and 6.0 kJ/(kg·K). At the outlet pressure a teaching table gives liquid and vapor entropies 1.5 and 6.5 kJ/(kg·K), with enthalpies 500 and 2500 kJ/kg. Isentropic efficiency is 0.85. Neglect speed and height effects. A study requires at least 94% vapor by mass.'},
      {text:'Use inlet entropy for the reversible comparison state. Its quality selects the reference enthalpy from the same table.',
        math:'x_{2s}=\\frac{6.0-1.5}{6.5-1.5}=0.90,\\qquad h_{2s}=500+0.90(2000)=2300\\ \\mathrm{kJ/kg}'},
      {text:'The actual shaft receives only 85% of the ideal enthalpy drop. Invert the outlet enthalpy relation again for the actual quality.',
        math:'h_2=2800-0.85(2800-2300)=2375\\ \\mathrm{kJ/kg},\\qquad x_2=\\frac{2375-500}{2000}=0.9375'},
      {text:'The actual exhaust is drier than the reversible reference because more enthalpy stays in the fluid. Even so, 93.75% falls just below the stated threshold.'}
    ]},
    s('Compare a required input with the least input',
      t('In a steady adiabatic compressor or pump, the enthalpy rise equals or exceeds the isentropic rise. With negligible kinetic and potential energy changes these rises give the corresponding shaft work inputs per kilogram. Divide the minimum by the actual input, keeping both as positive magnitudes.',String.raw`\eta_c=\frac{h_{2s}-h_1}{h_2-h_1},\qquad h_2=h_1+\frac{h_{2s}-h_1}{\eta_c}`),
      t('A motor then supplies the shaft work. If its efficiency is shaft output divided by electrical input, divide the required shaft power by motor efficiency to estimate electrical power. Draw two nested boundaries to keep the losses separate.'),
      t('A calculated efficiency above unity calls for a check of heat transfer, port conditions, reference states, instrumentation and the definition being used. Substantial heat rejection during compression changes the appropriate comparison.'))
  ],
  worked:[
    ex('Expand a vapor','A turbine receives vapor at 3200 kJ/kg. At the specified exit pressure the isentropic state has h = 2600 kJ/kg. With ηt = 0.85 and 3 kg/s, find the actual exit and adiabatic power. Ignore port speed and height changes.',[
      t('The reference drop is 600 kJ/kg. The actual drop is 0.85 × 600 = 510 kJ/kg, leaving 2690 kJ/kg.'),
      t('The shaft output is 3 × 510 = 1530 kW.')],
      'The actual exit enthalpy is above the reference 2600 kJ/kg.'),
    ex('Compress an ideal gas','A gas enters at 300 K. Pressure ratio is four, k = 1.40, cp is constant and ηc = 0.80. Find the adiabatic discharge temperature with negligible speed and height changes.',[
      t('The isentropic outlet temperature is 300 × 4^(2/7) = 445.80 K.'),
      t('Only the rise is divided by efficiency. Add (445.80 − 300)/0.80 to 300 to obtain 482.25 K.')],
      'Dividing the absolute outlet temperature by efficiency would also scale the inlet baseline.'),
    ex('Retain nozzle inlet speed','An adiabatic nozzle enters the calculation with inlet speed 100 m/s and isentropic exit speed 500 m/s. The ratio of kinetic energy gains is 0.80. Find actual exit speed.',[
      t('The available difference of squares is 500² − 100² = 240,000 m²/s². The actual gain in speed squared is 192,000 m²/s².'),
      t('Add 10,000 before taking the square root. The actual exit speed is about 449.44 m/s.')],
      'The result lies between the inlet and ideal exit speeds.')
  ],
  practice:[
    num('An adiabatic turbine receives a stream at h₁ = 1100 kJ/kg. At the specified discharge pressure the actual and isentropic outlets have h₂ = 760 and h₂s = 700 kJ/kg respectively. Ignore port speed and height changes. Find isentropic efficiency as a fraction.','Turbine efficiency','',.85,.001,'Divide actual enthalpy drop by ideal drop.',[
      t('The actual drop is 340 kJ/kg and the ideal drop is 400 kJ/kg. Their ratio is 0.850.')],
      'The ideal outlet releases more work.'),
    num('A compressor inlet has h = 310 kJ/kg. At the target pressure the isentropic outlet has h = 520 kJ/kg. Take ηc = 0.75 under adiabatic shaft assumptions. Find actual discharge enthalpy.','Discharge enthalpy','kJ/kg',590,.05,'Divide the ideal rise by efficiency and add the baseline.',[
      t('The actual rise is (520 − 310)/0.75 = 280 kJ/kg. The outlet is 590 kJ/kg.')],
      'The actual outlet should exceed 520 kJ/kg.',[[467.5,'Multiplying the ideal rise by efficiency would predict less work than the minimum.']]),
    decide('Which conditions define the reference exit of a single-stage adiabatic turbine for a given inlet and actual outlet pressure?',[
      ['Actual exit pressure and inlet entropy.','An internally reversible adiabatic path retains entropy.'],['Actual exit pressure and actual exit enthalpy.','This just reconstructs the measured exit.'],['Inlet pressure and actual exit temperature.','The requested pressure drop would be missing.']],0,'Which intensive property is conserved in the reference process?',[
      t('Set p₂s = p₂ and s₂s = s₁. Then use a suitable material model to determine h₂s.')],
      'An entropy change at the measured outlet can coexist with a constant-entropy reference.'),
    num('An ideal gas with k = 1.40 starts at 300 K and is compressed isentropically to four times its absolute pressure. Find T₂s.','Reference temperature','K',300*Math.pow(4,.4/1.4),.05,'Use the pressure exponent (k − 1)/k.',[
      t('Evaluate 300 × 4^(2/7) = 445.80 K.')],
      'The exponent for a volume ratio would be different.')
  ],
  assignment:assignment('Trace losses from the terminals to the air','At the measured inlet and target pressure the ideal compression rise is 150 kJ/kg. The measured rise is 190 kJ/kg at 0.40 kg/s. Electrical input is 84 kW. Assume the compressor itself is adiabatic, the motor is the only other component, and speed and elevation changes are negligible.',
    ['Find ideal shaft power, actual shaft power and compressor isentropic efficiency.','Determine motor efficiency and the product of the two efficiencies.','Allocate the difference between electricity used and ideal shaft power. Explain why the compressor penalty need not be heat released by the casing.'],
    [t('Ideal and actual powers are 60 and 76 kW. The compressor ratio is 60/76 = 0.7895.'),
     t('Motor efficiency is 76/84 = 0.9048. Their product is 60/84 = 0.7143, which compares the ideal fluid task with the terminal input.'),
     t('The power differences are 84 − 76 = 8 kW in the motor and 0.40(190 − 150) = 16 kW of extra shaft work relative to isentropic compression. Together they account for 84 − 60 = 24 kW. In the adiabatic model that extra work raises discharge enthalpy. Quantifying exergy destruction would require the entropy change and environment.')]),
  readings:[reading("Engineering thermodynamics · 6.7 Specific entropy of a state","https://pressbooks.bccampus.ca/thermo1/chapter/6-7-determining-the-specific-entropy-of-a-state/",'Use p₂ and s₁ as the two coordinates of the isentropic state.'),reading("Engineering thermodynamics · 6.10 Applications of the second law of thermodynamics in open systems","https://pressbooks.bccampus.ca/thermo1/chapter/applications-of-the-second-law-of-thermodynamics-in-open-systems/",'Compare the definitions for a work producer and a work consumer.'),reading("Engineering thermodynamics · Appendix A: Thermodynamic Properties of Water","https://pressbooks.bccampus.ca/thermo1/back-matter/thermodynamic-properties-of-water/",'Check where an isentropic expansion could finish inside the saturation region.')]
} satisfies Week
