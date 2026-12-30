import figures from '../figures/thermo/12'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Otto, Diesel and Brayton cycles',
  question:'If compression raises the temperature before heat is added, why can increasing compression improve efficiency and still reduce net output?',
  goals:['Build state tables for ideal gas cycles under air-standard assumptions.','Relate compression ratio, pressure ratio and cutoff ratio to different physical processes.','Distinguish maximum efficiency from maximum net specific work.'],
  needs:['Isentropic ideal-gas ratios and constant specific heats.','Differentiation of powers and reciprocals.'],workshop:'09-04',
  onPaper: {
    after: 'Let the piston move during heat addition',
    title: 'The missing expansion volume',
    ask: 'What is the expansion ratio of this ideal Diesel cycle, and what efficiency follows? The working gas is ideal, with fixed mass, constant heat capacities, k = 1.4 and T₁ = 310 K. The compression ratio is 6 and the cutoff ratio is 1.5. Both adiabatic strokes are reversible.',
    steps: [
      {
        text: 'Set v₂ to one volume unit. Then v₁ = 6 and constant-pressure heating ends at v₃ = 1.5. The expansion ends at v₄ = v₁, so its volume ratio is only 6/1.5 = 4.',
      },
      {
        text: 'Use the appropriate volume ratio for each isentropic stroke. During heating, absolute temperature rises in proportion to volume.',
        math: '\\begin{aligned}T_2&=310(6^{0.4})\\approx634.8\\ \\mathrm K\\\\T_3&=1.5T_2\\approx952.2\\ \\mathrm K\\\\T_4&=T_3/4^{0.4}\\approx546.9\\ \\mathrm K\\end{aligned}',
      },
      {
        text: 'Heat enters at constant pressure and leaves at constant volume. The ratio of heat rejected to heat added includes cᵥ/cₚ = 1/k.',
        math: '\\eta=1-\\frac{T_4-T_1}{1.4(T_3-T_2)}\\approx46.69\\%',
      },
    ],
    verify:
      'Combining the two isentropic relations gives T₄/T₁ = 1.5^1.4 ≈ 1.764. As the cutoff ratio approaches one, the expansion ratio approaches the compression ratio.',
  },
  sections:[
    s('Replace combustion with a defined heat input',
      t('The cold-air-standard model uses a fixed-composition ideal gas with constant heat capacities. Heat addition represents combustion and heat rejection returns the working fluid to its initial state. This abstraction leaves out chemistry, gas exchange, friction and variable properties.'),
      t('Number an Otto cycle from the start of compression. Compress isentropically from 1 to 2, add heat at fixed volume to 3, expand isentropically to 4 and reject heat at fixed volume to 1. The compression ratio is r = v₁/v₂.'),
      t('Both isentropic legs span the same volume ratio, so T₂/T₁ = T₃/T₄ = rᵏ⁻¹. Use cv for both constant-volume heats and simplify their ratio.',String.raw`\eta_O=1-\frac{T_4-T_1}{T_3-T_2}=1-\frac{1}{r^{k-1}}`)),
    s('Let the piston move during heat addition',
      t('The ideal Diesel cycle adds heat at constant pressure. Define cutoff ratio rc = v₃/v₂. At fixed pressure T₃/T₂ = rc. Expansion back to the original volume now spans v₄/v₃ = r/rc.'),
      t('Calculate compression and expansion temperatures using their different volume ratios. Heat input is cp(T₃ − T₂) while rejection is cv(T₄ − T₁). Combining them gives',String.raw`\eta_D=1-\frac{1}{r^{k-1}}\frac{r_c^k-1}{k(r_c-1)}`),
      t('For the usual cycle 1 < rc < r, so expansion to v₁ remains possible. With k > 1 the slope of xᵏ increases beyond x = 1, where it equals k. Hence the secant slope from 1 to rc is larger than k and the last factor exceeds one. At equal r the ideal Diesel efficiency is below the ideal Otto value. Real engines may operate at very different compression ratios. The comparison alone cannot rank their fuel use.')),
    s('Count compressor work in a gas turbine',
      t('For an ideal Brayton cycle, compression and expansion are isentropic. Heat enters and leaves at two constant pressures. With no pressure loss the compressor and turbine have matching pressure ratios rp = p₂/p₁ = p₃/p₄.'),
      t('Put a = rp raised to (k − 1)/k. Then T₂ = aT₁ and T₄ = T₃/a. The specific work available after driving the compressor is the difference of two large quantities.',String.raw`\eta_B=1-\frac{1}{a},\qquad \frac{w_{\rm net}}{c_p}=T_3(1-1/a)-T_1(a-1)`),
      t('At fixed T₁ and T₃, differentiate the work expression with respect to a. The slope T₃/a² − T₁ vanishes at a = √(T₃/T₁). The second derivative is negative. Positive heat addition and compression require 1 < a < T₃/T₁. Within that interval efficiency increases with a even after net work peaks. As a approaches its upper bound the heat added and net work both approach zero. At that endpoint their ratio is undefined.')),
    {title:'Will the ideal shaft output survive component losses?',steps:[
      {text:'A simple Brayton plant runs between compressor inlet 300 K and turbine inlet 1000 K. Choose a common pressure ratio giving an isentropic compressor temperature ratio of 2. Use k = 1.4 and cₚ = 1 kJ/(kg·K). Assume adiabatic machines, no pressure losses and negligible changes in speed and height.'},
      {text:'For the ideal comparison, the pressure ratio is about 11.31. Compression ends at 600 K and expansion at 500 K. Gross output of 500 kJ/kg leaves 200 kJ/kg after compression.',
        math:'r_p=2^{1.4/0.4}'},
      {text:'Keep both inlet temperatures and the pressure ratio. With compressor efficiency 0.80 and turbine efficiency 0.90, input rises and output falls.',
        math:'w_c=300/0.80=375,\\qquad w_t=0.90(500)=450\\quad(\\mathrm{kJ/kg})'},
      {text:'Only 75 kJ/kg remains for export. Check by heat transfer. The actual outlets are 675 and 550 K, so the heater supplies 325 kJ/kg and the cooler rejects 250 kJ/kg.'}
    ]}
  ],
  worked:[
    ex('Recover the Otto states','Take T₁ = 300 K, r = 8, k = 1.4 and T₃ = 1800 K. Estimate T₂, T₄ and thermal efficiency.',[
      t('The compression temperature ratio is 8^0.4 = 2.2974. T₂ is 689.2 K. T₄ is 1800/2.2974 = 783.5 K.'),
      t('The heat ratio is (783.5 − 300)/(1800 − 689.2) ≈ 0.4353. Efficiency is 56.47%.')],
      'The two constant-volume strokes use the same cv, so it cancels in the ratio.'),
    ex('Apply a finite cutoff','An ideal Diesel cycle has r = 16, rc = 2 and k = 1.4. Find the expansion volume ratio and thermal efficiency.',[
      t('The heat addition doubles the specific volume. The following expansion ratio is 16/2 = 8.'),
      t('The correction factor is (2^1.4 − 1)/1.4 = 1.1707. Dividing by 16^0.4 and subtracting from one gives about 61.38%.')],
      'The Otto expression at r = 16 would give about 67.01%.'),
    ex('Subtract the compressor demand','An ideal Brayton model has T₁ = 300 K, T₃ = 1350 K, rp = 8, k = 1.40 and cp = 1.005 kJ/(kg·K). Find net work per kilogram.',[
      t('The temperature ratio is 8^(2/7) = 1.8114. Compression ends at 543.43 K and expansion at 745.26 K.'),
      t('Net work is 1.005[(1350 − 745.26) − (543.43 − 300)] ≈ 363.1 kJ/kg.')],
      'Dividing by heat input 1.005(1350 − 543.43) gives about 44.8%.')
  ],
  practice:[
    num('Under cold-air-standard assumptions, find the Otto efficiency as a fraction for compression ratio 8 and k = 1.4.','Thermal efficiency','',1-1/Math.pow(8,.4),.0005,'Use the ratio of specific volumes raised to k − 1.',[
      t('Evaluate 1 − 1/8^0.4 = 0.5647.')],
      'Use a dimensionless fraction or enter the equivalent percentage.'),
    num('During constant-pressure heat addition in an ideal Diesel cycle the gas warms from 600 to 1200 K. Find the cutoff ratio.','Cutoff ratio','',2,.001,'At fixed pressure specific volume is proportional to absolute temperature.',[
      t('The cutoff ratio is v₃/v₂ = T₃/T₂ = 1200/600 = 2.')],
      'Compression ratio is a different pair of volumes.'),
    decide('An ideal Brayton cycle with constant specific heats has fixed inlet and maximum temperatures. What happens to efficiency and net specific work as pressure ratio increases just above its maximum-work value while heat input remains positive?',[
      ['Efficiency rises and net specific work falls.','The efficiency and work expressions have different slopes beyond the maximum.'],['Efficiency and net work both rise.','The heat input per kilogram can decrease.'],['Both immediately become zero.','The maximum-work point lies inside the feasible range.']],0,'Differentiate each expression with respect to the temperature ratio a.',[
      t('Let a = T₂/T₁ be the isentropic compressor temperature ratio. It rises with pressure ratio. Ideal efficiency is 1 − 1/a, so it increases. Net work divided by cp is T₃(1 − 1/a) − T₁(a − 1). Its slope with respect to a is T₃/a² − T₁, negative beyond the maximum.')],
      'Efficiency is a ratio. Net work also depends on the heat input.'),
    num('A Brayton plant has measured compressor temperatures 300 and 520 K and turbine temperatures 1250 and 750 K, each pair in inlet-to-outlet order. Use constant cp = 1.005 kJ/(kg·K), steady adiabatic components and negligible changes in port speed and elevation. Find net specific work delivered by the shaft pair.','Net specific work','kJ/kg',281.4,.05,'Subtract the compression rise from the expansion drop.',[
      t('The net temperature difference is 500 − 220 = 280 K. Multiplication by cp gives 281.4 kJ/kg.')],
      'The turbine alone would deliver 502.5 kJ/kg.',[[502.5,'Reserve part of the turbine work for the compressor.']])
  ],
  assignment:assignment('Choose the pressure ratio for a limited flow','An ideal Brayton cycle has T₁ = 300 K and T₃ = 1200 K. Take cp = 1.0 kJ/(kg·K) and k = 1.4. Compare two compressor temperature ratios a = 2 and a = 3 at a fixed 2.0 kg/s. Ignore pressure losses.',
    ['Recover the required pressure ratios for each choice.','Find T₂, T₄, heat input, net power and efficiency for each.','Select a setting for maximum power and another for minimum heat per unit work. Explain why the equipment limits still matter.'],
    [t('Invert the isentropic relation to obtain rp = a^3.5. The two pressure ratios are 11.31 and 46.77.'),
     t('At a = 2, T₂ = T₄ = 600 K. Heat input is 600 kJ/kg, or 1200 kW. Net power is 600 kW at 50% efficiency. At a = 3, T₂ = 900 K and T₄ = 400 K. Heat input is 300 kJ/kg, or 600 kW. Net power is 400 kW at 66.7% efficiency.'),
     t('Choose a = 2 for power. It equals √(1200/300). Among these two settings, a = 3 needs 600/400 = 1.50 kJ of heat per kJ of work, compared with 1200/600 = 2.00 at a = 2. It cannot supply the 600 kW available at a = 2 under the stated flow limit. Check compressor staging, pressure capability and real efficiencies before claiming either operating point is attainable.')]),
  readings:[reading("MIT Unified Engineering · The internal combustion engine","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node26.html",'Follow the equal compression and expansion ratios through both isentropic legs.'),reading("Purdue ME 200 · Air-standard Diesel cycle","https://engineering.purdue.edu/~wassgren/teaching/ME20000/NotesAndReading/Lec37_Reading_Wassgren.pdf",'Identify the two volumes that define cutoff.'),reading("MIT Unified Engineering · Brayton cycle","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node28.html",'Derive the temperature at maximum net work for fixed minimum and maximum temperatures.')]
} satisfies Week
