import figures from '../figures/energy/04'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Turbomachinery, performance maps and operating points',
  question:'A replacement pump has more head at every listed flow. Will it deliver twice the flow if its motor is twice as powerful?',
  goals:['Relate a rotor’s torque to its change in fluid angular momentum.','Read a performance map with the correct efficiency and speed conventions.','Locate the operating point and test whether a proposed change stays inside the data.'],
  needs:['Steady angular momentum and control volume work.','Head loss and the distinction between total and static pressure.'],workshop:'10-04',
  sections:[
    s('Use the velocity seen from the stationary frame',
      t('A rotor imparts a change of angular momentum to fluid passing through it. Use a steady single stream and mean values at two stations. Define positive swirl in the direction of positive rotor speed. With negligible other torques, the torque on the fluid is the mass rate times the increase in rVθ.'),
      t('Multiply by angular speed ω and write U = ωr for blade speed. The Euler work per unit mass is positive for work added to the fluid. For an adiabatic rotor it equals the stagnation enthalpy rise.',String.raw`w_{\rm in}=U_2V_{\theta 2}-U_1V_{\theta 1}=h_{02}-h_{01}`),
      t('Vθ is the tangential component of absolute velocity. The relative velocity helps determine whether the flow enters a blade smoothly. Substituting relative swirl directly into the angular momentum balance generally gives the wrong torque.')),
    s('Read a speed line',
      t('A compressor map often uses total pressure ratio against corrected mass flow, with one curve for each corrected speed. Temperature and pressure are absolute inlet stagnation values. Confirm the reference conditions and definitions on the specific map.',String.raw`N_c=\frac{N}{\sqrt{T_{01}/T_{\rm ref}}},\quad \dot m_c=\dot m\frac{\sqrt{T_{01}/T_{\rm ref}}}{p_{01}/p_{\rm ref}}`),
      t('At a fixed pressure ratio define the isentropic outlet s from the inlet entropy. For a compressor compare the minimum required rise to the actual rise. For a turbine compare actual output to the maximum available drop.',String.raw`\eta_c=\frac{h_{02s}-h_{01}}{h_{02}-h_{01}},\qquad \eta_t=\frac{h_{01}-h_{02}}{h_{01}-h_{02s}}`),
      t('Interpolate between nearby supported conditions. A low-flow stability boundary and a high-flow choking region limit a compressor map. A mathematical crossing beyond the available data is a reason to seek more evidence.')),
    s('Match a liquid pump to its circuit',
      t('For an incompressible liquid, plot the pump’s head gain and the required head at the same volume flow. At equilibrium the two agree. If the receiver stands above the source at the same pressure, the elevation rise remains part of the required head even at zero flow. A common turbulent approximation adds a term proportional to the square of flow.',String.raw`H_p(Q)=H_{\rm static}+K Q^2,\qquad P_{\rm wire}=\frac{\rho g Q H_p}{\eta_p\eta_m}`),
      t('Read efficiency at that intersection. A higher motor rating alone changes neither the pump curve nor the system curve at fixed speed. Also check inlet pressure margin and permitted operating range.'),
      t('For geometrically unchanged pumps at corresponding points, similarity predicts flow proportional to speed, head to speed squared and power to speed cubed at approximately constant efficiency. A fixed static lift moves the system intersection away from the corresponding point.')),
    {title:'Can the reduced-speed duty be read from two map points?',steps:[
      {text:'At rated speed a water pump has measured points at 4 and 8 L/s. Heads are 38 and 32 m and efficiencies are 60% and 75%, respectively. Interpolate linearly only between them. Use speed ratio 0.75 and unchanged efficiency at corresponding points. The circuit needs 12 + 0.20q² meters with q in L/s.'},
      {text:'Scale each flow by 0.75 and each head by 0.75². The supported segment now runs from (3, 21.375) to (6, 18). The circuit asks for 13.8 and 19.2 m at those flows, bracketing the duty.',
        math:'H_p=21.375-1.125(q-3)'},
      {text:'Intersect the line with the circuit. Interpolate efficiency using the position along this new segment.',
        math:'q\\approx5.653\\ \\mathrm{L/s},\\qquad H\\approx18.39\\ \\mathrm m,\\qquad\\eta\\approx73.26\\%'},
      {text:'With density 1000 kg/m³ and g = 9.81 m/s², the shaft supplies about 1.39 kW. Applying a cubic speed factor to a previous installed duty would miss the fixed lift.'}
    ]}
  ],
  worked:[
    ex('Find the work added by a rotor','At inlet U₁ = 80 m/s and Vθ₁ = 20 m/s. At outlet U₂ = 160 m/s and Vθ₂ = 110 m/s. Fluid mass flow is 3 kg/s. Find power into the fluid.',[
      t('Specific input is 160 × 110 − 80 × 20 = 16,000 J/kg.'),
      t('Multiplying by mass flow gives 48 kW into the fluid. External bearing losses would add to required drive power.')],
      'Removing the inlet swirl term by assumption would overstate power by 4.8 kW.'),
    ex('Correct the compressor axes','Inlet T₀/Tref = 1.21 and p₀/pref = 0.88. Physical speed is 11,000 rpm and flow is 4 kg/s. Find the map coordinates using the stated convention.',[
      t('The temperature correction is √1.21 = 1.10. Corrected speed is 11,000/1.10 = 10,000 rpm.'),
      t('Corrected flow is 4 × 1.10/0.88 = 5.0 kg/s.')],
      'Use the physical 4 kg/s when computing actual power from specific work.'),
    ex('Interpolate the efficiency at the intersection','Let q denote the numerical flow in L/s. Pump head in metres is 42 − 0.20q². System head is 12 + 0.10q². Pump efficiencies at 8 and 12 L/s are 70% and 78%. Interpolate linearly between these values. Estimate shaft power for ρ = 1000 kg/m³ and g = 9.81 m/s².',[
      t('Equating the curves gives 30 = 0.30q², hence q = 10 and H = 22 m. Midway between the data points, linear interpolation gives ηp = 0.74.'),
      t('Hydraulic power is 1000 × 9.81 × 0.010 × 22 = 2158.2 W. Divide by 0.74 to get about 2.92 kW.')],
      'Changing a loss coefficient changes the flow and the efficiency together.')
  ],
  practice:[
    num('A steady adiabatic rotor has no inlet swirl. At its exit the blade speed is 100 m/s and the absolute swirl component is 40 m/s in the direction of rotation. Find the specific energy added.','Specific work','kJ/kg',4,.001,'Use the product of blade speed and absolute swirl.',[
      t('The product is 4000 m²/s² or 4.00 kJ/kg.')],
      'No inlet swirl makes the inlet angular momentum contribution zero.'),
    num('At a fixed outlet pressure a compressor requires 100 kJ/kg actual stagnation enthalpy rise. The isentropic rise from the same inlet is 80 kJ/kg. Find its isentropic efficiency as a percentage.','Efficiency','%',80,.01,'Compare the ideal input with the actual input.',[
      t('For a compressor ηc = 80/100 = 0.80 or 80%.')],
      'Greater losses require more actual work.',[[125,'That ratio is actual input divided by ideal input.']]),
    num('With q in L/s and both heads in metres, Hp = 30 − 0.25q² and Hsystem = 6 + 0.125q². Find the positive operating flow.','Flow','L/s',8,.001,'Set the supplied and required heads equal.',[
      t('The intersection has 0.375q² = 24, or q² = 64. Positive flow is 8 L/s.')],
      'Both curves give 14 m at this flow.'),
    decide('The required compressor point lies beyond the high-flow end of the measured speed line. What is the most useful next step?',[
      ['Extrapolate the last two points to the requested flow.','The high-flow limit may involve choking and a steep change of efficiency.'],['Use the nearest measured efficiency at the requested flow.','The requested pressure rise itself may be unattainable.'],['Obtain data at the requested corrected point.','Both feasibility and efficiency need support in that region.']],2,'First establish whether the machine can operate there.',[
      t('Correct inlet pressure, temperature and speed on the same basis as the map. Interpolation is only meaningful where the relevant data bracket the condition.')],
      'Retain a margin to operating limits when allowing for uncertainty.')
  ],
  assignment:assignment('Challenge a speed reduction estimate','Use flow q in L/s and head in metres. At nominal speed a pump follows H = 50 − 0.20q². Its circuit requires H = 20 + 0.10q². At speed ratio r use Hp,r(q) = r²Hp,1(q/r). Consider r = 0.80. Assume unchanged efficiency, sufficient inlet pressure margin and a valid curve for both operating points.',
    ['Find both flows and heads.','Compute the shaft-power ratio and compare it with the cubic speed estimate.','Judge the proposed speed if at least 7 L/s is required and identify the limiting speed at zero flow.'],
    [t('The original intersection is 10 L/s at 30 m. The reduced curve is 32 − 0.20q², so 0.30q² = 12. The new point is √40 ≈ 6.325 L/s at 24 m.'),
     t('Power scales as qH when density and efficiency stay fixed. The ratio is √40 × 24/(10 × 30) ≈ 0.5060. At the corresponding flow of 8 L/s, the scaled pump head is 0.80²(30) = 19.2 m. The system requires 20 + 0.10(8²) = 26.4 m there. The cubic-law ratio of 0.512 applies to that scaled pump point, which cannot supply the circuit at 8 L/s.'),
     t('The reduced setting misses 7 L/s. At the required flow the equality 50r² = 20 + 0.30(7²) gives r ≈ 0.8331. This lies above 0.80 even before an allowance for model error. At r = √(20/50) ≈ 0.6325 the shutoff head only equals static lift. The ideal model has no positive delivery at or below that speed.')]),
  readings:[reading("MIT Unified Engineering · 12.3 The Euler Turbine Equation","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node91.html",'Derive the work input from angular momentum at inlet and outlet.'),reading("Georgia Tech AE 4451 · Compressors","https://www.seitzman.gatech.edu/classes/ae4451/turbomachinery_compressors.pdf",'Identify map variables, speed lines and efficiency conventions.'),reading("US Department of Energy · Improving pumping system performance","https://www.energy.gov/sites/prod/files/2014/05/f16/pump.pdf",'Compare the pump curve to the system curve under speed changes.')]
} satisfies Week
