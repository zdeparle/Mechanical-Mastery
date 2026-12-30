import figures from '../figures/fluids/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Compressibility and choking',
  question:'The downstream pressure keeps falling, but the mass delivered by a converging nozzle stops increasing. What sets the limit?',
  goals:['Relate sound speed, Mach number and stagnation temperature.','Derive the local area–velocity relation and identify the sonic section.','Use a critical pressure ratio to decide whether a specified converging nozzle chokes.'],
  needs:['The steady-flow energy equation and ideal-gas isentropic relations.','Logarithmic differentiation and conservation of mass.'],
  sections:[
    s('Compare the flow speed with acoustic propagation',
      t('Small pressure disturbances propagate through a stationary fluid at the local speed of sound a. For a calorically perfect gas with specific heat ratio γ and specific gas constant R, the small isentropic pressure derivative gives a² = γRT. Use absolute temperature.',String.raw`M=\frac{V}{a},\qquad a^2=\left(\frac{\partial p}{\partial\rho}\right)_s=\gamma RT`),
      t('A small Mach number often allows density changes caused by motion to be neglected. Heating or large imposed pressure changes can still alter density. A small inlet Mach number also says little about a narrow throat further downstream.'),
      t('Steady adiabatic flow with no shaft work and negligible elevation change conserves stagnation enthalpy. With constant cp, h₀ = cpT + V²/2. Substitute V² = M²γRT to relate static and stagnation temperatures.',String.raw`\frac{T_0}{T}=1+\frac{\gamma-1}{2}M^2`)),
    s('Let the area change gradually',
      t('For steady quasi-one-dimensional flow with uniform sections, differentiate ρAV = constant. Logarithmic differentiation gives dρ/ρ + dA/A + dV/V = 0. In a smooth inviscid isentropic passage with negligible elevation change, dp = −ρV dV and dp = a² dρ. Thus dρ/ρ = −M² dV/V.'),
      t('Substitute the density change into continuity. For M below one, decreasing area increases speed. For M above one, further acceleration requires increasing area.',String.raw`\frac{dA}{A}=(M^2-1)\frac{dV}{V}`),
      t('A smooth acceleration from subsonic to supersonic flow requires a stationary area at the sonic point in this model. A minimum area alone cannot guarantee Mach one. The reservoir and back pressures decide which state is possible.')),
    s('Find the mass-flow ceiling',
      t('For a large reservoir feeding a simple converging nozzle, the stagnation pressure p₀ and temperature T₀ set the upstream state. Lower back pressure increases flow until the exit reaches Mach one. Set M = 1 in the temperature relation to get T*/T₀ = 2/(γ + 1). The isentropic ideal-gas relation p*/p₀ = (T*/T₀)^[γ/(γ − 1)] gives the critical pressure ratio. Both pressures must be absolute.',String.raw`\frac{p^*}{p_0}=\left(\frac{2}{\gamma+1}\right)^{\gamma/(\gamma-1)}`),
      t('When back pressure is at or below this value times p₀, the exit of the ideal converging nozzle is sonic. Use the sonic density and sound speed in ρAV to obtain the maximum mass flow for fixed stagnation conditions and throat area.',String.raw`\dot m^*=A^*p_0\sqrt{\frac{\gamma}{RT_0}}\left(\frac{2}{\gamma+1}\right)^{(\gamma+1)/(2(\gamma-1))}`),
      t('Lowering the downstream pressure further changes the external jet. Increasing throat area or stagnation pressure can raise the ceiling. Real geometry and losses may require a measured discharge coefficient. A converging-diverging passage also requires a separate analysis of its downstream branch and possible shocks.')),
    {title:'What flow should the meter show before choking?',steps:[
      {text:'An ideal converging nozzle has an exit area of 80 mm². Reservoir air is at 500 kPa absolute and 360 K. Back pressure is 400 kPa absolute. Use isentropic flow, γ = 1.4 and R = 287 J/(kg·K).'},
      {text:'The back-pressure ratio 0.80 exceeds the critical ratio of about 0.528. The exit remains subsonic. Set its static pressure equal to the back pressure and recover its temperature.',
        math:'T_e=360(0.80)^{(\\gamma-1)/\\gamma}\\approx337.76\\ \\mathrm K'},
      {text:'Stagnation enthalpy stays constant. Subtract the local static enthalpy to get kinetic energy. Use cₚ = γR/(γ − 1) = 1004.5 J/(kg·K).',
        math:'V_e=\\sqrt{2c_p(360-T_e)}\\approx211.36\\ \\mathrm{m/s}'},
      {text:'Use local density and convert the area to square meters. The exit Mach number is about 0.574, consistent with the selected branch.',
        math:'\\dot m=\\frac{400000}{287T_e}(80\\times10^{-6})V_e\\approx0.06977\\ \\mathrm{kg/s}'}
    ]}
  ],
  worked:[
    ex('Check density sensitivity','Dry air at 300 K travels at 100 m/s. Take γ = 1.4 and R = 287 J/(kg·K). Find Mach number and stagnation temperature.',[
      t('Sound speed is √(1.4 × 287 × 300) = 347.19 m/s, giving M ≈ 0.288.'),
      t('Stagnation temperature is 300(1 + 0.2 × 0.288²) ≈ 304.98 K.')],
      'The kinetic energy raises the stagnation temperature by about 5 K.'),
    ex('Compare two downstream pressures','A converging nozzle receives air at 300 kPa absolute stagnation pressure with γ = 1.4. Assume steady isentropic flow of an ideal gas. At back pressures of 200 and 120 kPa absolute, does the exit choke?',[
      t('The critical pressure is 0.52828 × 300 ≈ 158.5 kPa. The 200 kPa case has a subsonic exit.'),
      t('At 120 kPa the exit is choked. Its ideal static pressure is about 158.5 kPa and the jet adjusts beyond the lip.')],
      'Setting exit pressure equal to 120 kPa in the isentropic exit formula would incorrectly demand a supersonic branch.'),
    ex('Compute sonic capacity','A choked air nozzle has throat area 100 mm², p₀ = 300 kPa absolute, T₀ = 300 K, γ = 1.4 and R = 287 J/(kg·K). Estimate ideal flow.',[
      t('At the throat T* = 250 K and p* = 158.48 kPa. These give ρ* ≈ 2.209 kg/m³ and a* ≈ 316.94 m/s.'),
      t('The sonic flow is 2.209 × 0.000100 × 316.94 ≈ 0.0700 kg/s.')],
      'A millimetre squared is one millionth of a square metre.')
  ],
  practice:[
    num('At a section where the local sound speed is 340 m/s, the gas speed is 170 m/s. Find Mach number.','Mach number','',.5,.0005,'Use the local speed of sound.',[
      t('The ratio V/a is 170/340 = 0.50.')],
      'The flow is subsonic at this section.'),
    num('A calorically perfect gas has γ = 1.4 and static temperature 300 K at Mach one. Find stagnation temperature.','Stagnation temperature','K',360,.02,'Multiply static temperature by 1 + (γ − 1)M²/2.',[
      t('At M = 1 the temperature factor is 1.2. Stagnation temperature is 360 K.')],
      'Stagnation temperature includes kinetic energy.'),
    num('For an ideal gas with γ = 1.4, find the critical static-to-stagnation pressure ratio at a sonic throat.','Critical ratio','',(2/2.4)**3.5,.0001,'Raise 2/(γ + 1) to the exponent γ/(γ − 1).',[
      t('The ratio is (5/6)^3.5 = 0.52828.')],
      'The pressure ratio is smaller than the temperature ratio.',[[5/6,'That is the critical temperature ratio. Use the isentropic pressure exponent.']]),
    decide('In an isentropic quasi-one-dimensional passage a stream already at Mach 1.5 accelerates smoothly. How must area change?',[
      ['Decrease.','That is the accelerating subsonic branch.'],['Remain constant.','The coefficient on dV/V is positive away from Mach one.'],['Increase.','Positive M² − 1 gives the same signs for area and velocity change.']],2,'Inspect the sign of M² − 1.',[
      t('The drop in density needed for supersonic acceleration more than compensates for the speed increase, requiring a larger area at fixed mass flow.')],
      'Mass flux per area falls along this accelerating supersonic branch.')
  ],
  assignment:assignment('Audit a nozzle test report','A simulated converging nozzle has a 50 mm² exit. The upstream reservoir holds air at 400 kPa absolute and 320 K. Take γ = 1.4 and R = 287 J/(kg·K). Back pressures are 260, 190 and 130 kPa absolute. The last two recorded mass flows are 0.0430 and 0.0428 kg/s. Treat air as a calorically perfect gas.',
    ['Classify each point using the critical ratio.','Compute the ideal choked mass rate and the ratio of the average of the last two readings to it.','Explain whether reducing the final back pressure supports a claim of proportionally increased capacity.'],
    [t('The critical pressure is 0.52828 × 400 = 211.31 kPa. The 260 kPa point is subsonic. The two lower pressures meet the ideal criterion for choking.'),
     t('The ideal rate is 50 × 10⁻⁶ × 400,000 × √(1.4/(287 × 320)) × (5/6)³ ≈ 0.04519 kg/s. The ratio of the two-point simulated average, 0.0429 kg/s, to ideal choked flow is about 0.949. This compares a model prediction with the supplied synthetic record.'),
     t('The ideal capacity is constant at these reservoir conditions once the throat is sonic. The two readings differ by less than 0.5%. Check repeatability and reservoir stability before attributing that difference to back pressure.')]),
  readings:[reading("Purdue ME 309 · Compressible Flow · Introduction","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/CompressibleFlow_Introduction_Reading.pdf",'Connect sound speed to a pressure disturbance.'),reading("NASA Glenn · Nozzle design","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/",'Compare area change on subsonic and supersonic branches.'),reading("NASA Glenn · Mass flow rate equations","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/mass-flow-rate-equations/",'Identify the maximum of the perfect-gas mass-flow function.')]
} satisfies Week
