import figures from '../figures/aero/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Compressibility and pressure measurements',
  question:'A probe reads exactly the intended pressure difference. Could a tunnel still run below the intended airspeed?',
  goals:['Distinguish dynamic pressure from the difference between total and static pressure.','Derive an isentropic subsonic speed estimate for a perfect gas.','Check whether the simpler incompressible reduction is accurate enough for a stated purpose.'],
  needs:['Ideal gas properties and the steady energy equation.','Pitot-static measurements and uncertainty in nondimensional ratios.'],workshop:'10-03',
  sections:[
    s('Identify what each port measures',
      t('An aligned Pitot opening brings a streamline nearly to rest. A static port samples local static pressure p. Let the measured impact pressure be pt − p. Dynamic pressure q is defined separately using local density ρ and speed U.'),
      t('For a calorically perfect gas, sound speed a and Mach number M relate the kinetic pressure scale to static pressure. Use absolute pressure in the ideal gas equation and all pressure ratios.',String.raw`a=\sqrt{\gamma RT},\qquad M=\frac{U}{a},\qquad q=\tfrac12\rho U^2=\tfrac12\gamma pM^2`),
      t('For a lossless incompressible flow the pressure difference equals q. When the density changes during deceleration, measuring pt − p does not directly measure q. Even an ideal probe then needs a compressible reduction.')),
    s('Decelerate a streamline reversibly',
      t('For steady adiabatic flow without shaft work or appreciable elevation change, the upstream enthalpy plus kinetic energy per mass equals enthalpy at rest. With constant cp and cp = γR/(γ − 1), express the temperature rise in terms of Mach number.',String.raw`c_p T_t=c_pT+\frac{U^2}{2},\qquad \frac{T_t}{T}=1+\frac{\gamma-1}{2}M^2`),
      t('If deceleration is also reversible, the entropy change cp ln(Tt/T) − R ln(pt/p) vanishes. Hence pt/p = (Tt/T) raised to cp/R, with cp/R = γ/(γ − 1). Solve for M using the positive square root.',String.raw`\frac{p_t}{p}=\left(1+\frac{\gamma-1}{2}M^2\right)^{\gamma/(\gamma-1)},\quad M=\sqrt{\frac{2}{\gamma-1}\left[\left(\frac{p_t}{p}\right)^{(\gamma-1)/\gamma}-1\right]}`),
      t('These are ideal subsonic probe calculations. A shock, probe misalignment, location in a wake, heat transfer or total pressure loss along the measurement path requires an appropriate correction. Use a consistent local static temperature for sound speed.')),
    s('Make a quantitative approximation decision',
      t('Expand the pressure ratio about zero Mach number. The binomial expansion gives (pt − p)/p = γM²/2 + γM⁴/8 plus terms of order M⁶. The first term is q/p. Dividing through by it gives the leading difference between impact and dynamic pressures.',String.raw`\frac{p_t-p}{q}=1+\frac{M^2}{4}+O(M^4)`),
      t('If the reduction uses the actual static density but substitutes impact pressure for q, its speed divided by the correct speed is the square root of that ratio. Its leading fractional bias is M²/8. A coefficient using impact pressure instead of q has a different bias.'),
      t('Set an error budget first. A low-Mach approximation acceptable for a classroom estimate can still exceed a calibration allowance. At very low speed, pressure resolution and zero drift become more important as the signal shrinks.')),
    {title:'Can one impact-pressure reading require two coefficient corrections?',steps:[
      {text:'Two ideal subsonic tunnel runs each record 6 kPa of impact pressure. Absolute static pressures are 100 kPa and 60 kPa. Use reversible adiabatic deceleration of air with γ = 1.4. A reduction may substitute impact pressure for dynamic pressure only if the error in a positive force coefficient stays within 2.5%.'},
      {text:'Reconstruct the two total-to-static ratios before using the isentropic relation. The identical differences correspond to distinct Mach numbers.',
        math:'\\frac{p_t}{p}=1+\\frac{6}{p},\\quad M=\\sqrt{5[(p_t/p)^{2/7}-1]}\\quad(p\\ \\text{in kPa})'},
      {text:'The ratios are 1.06 and 1.10. They give Mach numbers 0.2897 and 0.3715. Dynamic pressure q = 0.7pM² is 5.876 and 5.797 kPa respectively.'},
      {text:'Since pressure is in the denominator, the approximate coefficient is low by 2.07% in the first run and 3.38% in the second. Only the first passes.',
        math:'\\frac{C_{\\rm approx}}{C_{\\rm true}}-1=\\frac{q}{6\\ \\mathrm{kPa}}-1'}
    ]}
  ],
  worked:[
    ex('Compare pressure definitions','Take γ = 1.4, M = 0.40 and p = 100 kPa absolute. Estimate both q and the ideal pressure difference.',[
      t('Dynamic pressure is 0.7 × 100 × 0.40² = 11.20 kPa.'),
      t('The ratio is (1 + 0.2 × 0.40²)^3.5 ≈ 1.11655. Impact pressure is about 11.655 kPa.')],
      'The incompressible speed reduction would be high by about √(11.655/11.20) − 1 ≈ 2.01%.'),
    ex('Recover static temperature','An ideal probe brings a stream at M = 0.50 to rest with total temperature 315 K. Take γ = 1.4 and R = 287 J/(kg K). Find static temperature and speed.',[
      t('The ratio Tt/T is 1.05. Static temperature is 315/1.05 = 300 K.'),
      t('Sound speed is √(1.4 × 287 × 300) ≈ 347.19 m/s. Stream speed is about 173.59 m/s.')],
      'Substituting the total temperature in the sound speed would overestimate U.'),
    ex('Estimate a low-speed measurement floor','A pressure transducer has a bounded zero error of ±2 Pa. Assume density is exact and incompressibility adequate. Compare fractional speed errors at 50 and 500 Pa signals.',[
      t('Speed scales with the square root of dynamic pressure. For small errors the fractional speed change is approximately half the fractional pressure change. The exact error can exceed this linear estimate.'),
      t('At 50 Pa the first-order estimate is 2%. At 500 Pa it is 0.2%.')],
      'At a true signal of 50 Pa the exact range runs from √(48/50) − 1 to √(52/50) − 1, about −2.02% to +1.98%. The first-order ±2% estimate would miss the negative extreme.')
  ],
  practice:[
    num('An ideal stream has γ = 1.4, static temperature 256 K and Mach number 0.50. Find stagnation temperature minus static temperature.','Temperature rise','ΔK',12.8,.001,'Use the additive term in the total-to-static ratio.',[
      t('The rise is 256 × 0.2 × 0.50² = 12.8 K.')],
      'The absolute stagnation temperature would be 268.8 K.',[[268.8,'The question asks for a rise above the static value.']]),
    num('Air with γ = 1.4 is at 100 kPa absolute and M = 0.50. Find dynamic pressure in pascals.','Dynamic pressure','Pa',17500,.01,'Use γ p M²/2 with p in Pa.',[
      t('Use the absolute pressure of 100 kPa. Dynamic pressure is 0.7 × 100 × 0.25 = 17.5 kPa, or 17500 Pa.')],
      'An isentropic probe would measure a different pressure difference.',[[18621.2638,'That is the ideal impact pressure.']]),
    decide('Two transducers have gauge readings of 25 kPa at the total port and 0 kPa at the static port relative to a 100 kPa atmosphere. Which ratio belongs in the ideal Mach calculation?',[
      ['25 divided by zero.','The gauge reference is not a vacuum.'],['125 divided by 100.','The absolute total and static pressures are 125 and 100 kPa.'],['25 divided by 100.','This ratio represents the pressure increment divided by static pressure.']],1,'Reconstruct absolute pressure at both ports before taking a ratio.',[
      t('Add the atmospheric pressure to each reading before dividing. The ratio is (100 + 25)/(100 + 0) = 1.25.')],
      'At zero speed the ideal ratio approaches one.'),
    num('A subsonic Pitot-static probe gives absolute ratio pt/p = 1.20. Assume ideal isentropic deceleration with γ = 1.4. Find Mach number.','Mach number','',.5170711949922852,.0001,'Raise 1.20 to 2/7 before subtracting one.',[
      t('The result is √[5(1.20^(2/7) − 1)] ≈ 0.51707.')],
      'The positive solution lies in the assumed subsonic range.')
  ],
  assignment:assignment('Write a reduction rule for the tunnel','At M = 0.20, 0.35 and 0.50 take dry air as a calorically perfect gas with γ = 1.40. A reduction script uses measured impact pressure as q. Assume static density is exact and there are no probe losses. A speed estimate must be within 1% of true speed. Hold a positive measured force and reference area fixed. Its coefficient F/(qS) must be reproduced to within 2% when changing the pressure reduction. Use the exact pressure relation.',
    ['Calculate the impact-to-dynamic ratio and the two fractional biases at each Mach number.','Identify which test states meet both requirements.','Explain how to revise the script and what calibration evidence the mathematical correction still needs.'],
    [t('At each M evaluate R = [(1 + 0.2M²)^3.5 − 1]/(0.7M²). Values are about 1.01004, 1.03100 and 1.06407. Speed bias is √R − 1. Coefficient bias is 1/R − 1.'),
     t('Speed biases are about +0.50%, +1.54% and +3.15%. Coefficient biases are about −0.99%, −3.01% and −6.02%. Only M = 0.20 passes both.'),
     t('Use the measured absolute pressure ratio to obtain M. Calculate q from static pressure and Mach number, then speed from M and local temperature. Check port alignment, pressure zero, static reference and temperature recovery independently. An algebraic correction cannot establish those conditions.')]),
  readings:[reading("NASA Glenn · Isentropic flow relations","https://www.grc.nasa.gov/www/k-12/airplane/isndrv.html",'Derive the total-to-static ratios from energy and the perfect-gas entropy relation.'),reading("NASA Glenn · Pitot-static measurements","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/pitot-static-tube-speedometer/",'Trace where total and static pressures are sampled.'),reading("NASA Glenn · Role of Mach number","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/role-of-the-mach-number/",'Connect the flow regime to the importance of density changes.')]
} satisfies Week
