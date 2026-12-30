import figures from '../figures/fluids/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Bernoulli, head and mechanical energy',
  question:'A short contraction lowers the pressure at a tap. How much can the flow recover in a diffuser, and how much mechanical energy has been lost?',
  goals:['Derive Bernoulli’s relation along a streamline and state its limits.','Keep pressure, elevation and kinetic terms in consistent head units.','Estimate pump power while distinguishing a static pressure change from a loss.'],
  needs:['Integrating acceleration along a streamline.','Steady-flow energy, density and volume flow.'],workshop:'10-03',
  sections:[
    s('Follow a particle along a streamline',
      t('Take a small element of steady inviscid flow. Pressure and gravity supply the tangential force that changes its speed. With constant density and no machine between the sections, integrate the streamline momentum equation.',String.raw`V\,dV=-\frac{dp}{\rho}-g\,dz,\qquad \frac{p}{\rho g}+\frac{V^2}{2g}+z=H`),
      t('Each term measures mechanical energy per unit weight and has dimensions of length. The constant H belongs to a streamline. An irrotational connected region can share a single constant under these assumptions.'),
      t('A stagnation point brings the speed to zero. Along a level lossless path the original kinetic term appears as an increase in static pressure, p₀ − p = ρV²/2. A Pitot-static pair exploits this relation when compressibility and viscous corrections are small.')),
    s('Track the two grade lines',
      t('The hydraulic grade line is z + p/(ρg). Add the velocity head to obtain the energy grade line for an approximately uniform profile. A contraction can lower the first line sharply while leaving the second almost unchanged.'),
      t('For a passive real passage, irreversible dissipation reduces the available mechanical head. A diffuser can recover static pressure by slowing the stream even while total head falls. A pressure recovery alone gives no proof of zero loss.'),
      t('For a nonuniform unidirectional profile, average kinetic energy transport with α. For uniform density, an area element with axial speed u carries mass at rate ρu dA. Multiplication by the kinetic energy per mass u²/2 gives the energy flow ρu³ dA/2. For the fully developed laminar profile u/U = 2(1 − s²) with s = r/R, the area average of (u/U)³ is 16 times the integral of s(1 − s²)³ from 0 to 1. This gives α = 2. The corresponding momentum factor is only 4/3 because it uses the square.',String.raw`\alpha=\frac{\int_A u^3\,dA}{A U^3}`)),
    s('Include machines and irreversible losses',
      t('Write the section balance for steady incompressible flow with one inlet and one outlet. Use positive pump head added, turbine head removed and loss head dissipated. Include kinetic correction factors when the profile matters.',String.raw`\frac{p_1}{\rho g}+\alpha_1\frac{U_1^2}{2g}+z_1+h_p=\frac{p_2}{\rho g}+\alpha_2\frac{U_2^2}{2g}+z_2+h_t+h_L`),
      t('The useful hydraulic power of a pump is ρgQhp. With hydraulic-output-to-shaft-input efficiency η, required shaft power is ρgQhp/η. A motor efficiency would enter separately if electrical demand is requested.'),
      t('Choose stations where terms are known. Two large open reservoirs have nearly zero surface speeds and equal air pressures. A free jet also has atmospheric pressure, but its exit kinetic energy can dominate the balance.')),
    {title:'Can a passive diffuser beat a mean-speed estimate?',steps:[
      {text:'A horizontal diffuser steadily carries oil of density 800 kg/m³. The inlet profile is fully developed laminar flow in a circular tube with mean speed 2 m/s. The outlet is nearly uniform at 1 m/s. Pressure rises by 2.0 kPa. There is no shaft. Take g = 9.81 m/s².'},
      {text:'For the inlet use the energy factor 2. At the outlet use 1. Multiply the mechanical head balance by specific weight to compare with pressure readings.',
        math:'\\Delta p_{\\rm available}=\\tfrac12(800)[2(2^2)-1(1^2)]=2800\\ \\mathrm{Pa}'},
      {text:'After the static pressure recovery the remaining 800 Pa represents dissipation. The positive loss is consistent with passive operation.',
        math:'h_L=\\frac{2800-2000}{800(9.81)}\\approx0.102\\ \\mathrm m'},
      {text:'If both stations were treated as uniform, slowing the oil would release just 1200 Pa. That model would falsely suggest the diffuser adds mechanical energy.'}
    ]}
  ],
  worked:[
    ex('Read the two ports','A Pitot-static instrument in water of density 1000 kg/m³ sees a 4.50 kPa difference. Ignore elevation and losses. Find the local speed.',[
      t('The stagnation port reads higher. The pressure difference measures ρV²/2.'),
      t('Speed is √(2 × 4500/1000) = 3.00 m/s.')],
      'This is a local reading. Flow rate requires a profile or an established profile correction.'),
    ex('Test a diffuser','Water slows from 6 to 2 m/s through a horizontal diffuser. Static pressure rises 12 kPa. Assume uniform sections, density 1000 kg/m³ and g = 9.81 m/s². Find head loss.',[
      t('The ideal static pressure rise is 1000(6² − 2²)/2 = 16,000 Pa, or 16 kPa. The measured rise falls short by 4 kPa.'),
      t('The corresponding loss is 4000/(1000 × 9.81) = 0.408 m.')],
      'The hydraulic grade line rises about 1.22 m while the energy grade line falls.'),
    ex('Lift between two reservoirs','Water flows at 8 L/s to a free surface 7 m above the source. The line dissipates 3 m of head. Both large open tanks share atmospheric pressure and have negligible surface speeds. Count all entrance and discharge losses in the stated 3 m. For ρ = 1000 kg/m³, g = 9.81 m/s² and pump efficiency 0.65, find shaft input.',[
      t('The pump adds 7 + 3 = 10 m. Hydraulic power is 1000 × 9.81 × 0.008 × 10 = 784.8 W.'),
      t('Shaft input is 784.8/0.65 ≈ 1.207 kW.')],
      'The shaft must supply more power than the fluid receives.')
  ],
  practice:[
    num('A level Pitot-static pair in an incompressible liquid of density 1000 kg/m³ reports 32 kPa stagnation minus static pressure. Neglect losses. Find speed.','Speed','m/s',8,.002,'Convert pressure to pascals and take the positive root.',[
      t('Speed is √(2 × 32000/1000) = 8 m/s.')],
      'Squaring the speed and multiplying by half the density recovers the reading.'),
    num('Water flows steadily at equal mean speeds and equal kinetic factors between two stations. The second lies 2 m higher. With negligible losses and no machine, find p₁ − p₂. Use ρ = 1000 kg/m³ and g = 9.81 m/s².','Pressure difference','kPa',19.62,.001,'The increase in elevation is supplied by pressure head.',[
      t('Equal kinetic terms cancel. The pressure difference p₁ − p₂ is ρg(z₂ − z₁) = 19620 Pa = 19.62 kPa.')],
      'A positive result means the higher section has lower pressure.'),
    num('A pump adds 6 m of head to 5.0 L/s of water. Density is 1000 kg/m³, g = 9.81 m/s² and pump efficiency is 75%. Find required shaft input.','Shaft power','W',392.4,.05,'Divide hydraulic power by the efficiency as a fraction.',[
      t('The water receives 1000 × 9.81 × 0.005 × 6 = 294.3 W. Input is 294.3/0.75 = 392.4 W.')],
      'The difference between input and useful output is 98.1 W.',[[294.3,'That is the hydraulic output. Include pump losses.']]),
    decide('A horizontal passive diffuser slows a steady incompressible stream. Pressure rises while total mechanical head falls. Which account is consistent?',[
      ['The pressure recovery requires a hidden pump.','Velocity head can supply a static gain.'],['Dissipation makes a static pressure rise impossible.','Dissipation reduces the available gain but need not eliminate it.'],['Kinetic head supplies pressure rise and dissipation.','The balance allows pressure recovery with a positive loss.']],2,'Separate the two grade lines.',[
      t('The loss equals the drop in velocity head less the increase in pressure head for equal elevations and uniform flow.')],
      'A measured pressure rise larger than the available kinetic drop would require further investigation.')
  ],
  assignment:assignment('Interrogate a pressure recovery claim','A horizontal water passage has three uniform stations. Speeds at A, B and C are 2, 8 and 2 m/s. Their gauge pressures are 90, 57 and 84 kPa. Assume steady flow with ρ = 1000 kg/m³, g = 9.81 m/s² and no machines. The supplier calls B to C a lossless diffuser.',
    ['Tabulate static pressure, dynamic pressure and their sum in kPa at each station.','Compute the two section losses as metres of water.','Compare the actual pressure recovery with the maximum available value. Decide whether the supplier’s claim follows.'],
    [t('At A the values are 90, 2 and 92 kPa. At B they are 57, 32 and 89 kPa. At C they are 84, 2 and 86 kPa.'),
     t('Each part loses 3 kPa of total pressure, or 3/9.81 ≈ 0.306 m of head. A to C loses about 0.612 m.'),
     t('The diffuser recovers 27 kPa of 30 kPa available, or 90%. Its 3 kPa deficit contradicts a lossless model for these nominal data. Review pressure uncertainty and velocity profiles before attributing the exact loss to the geometry.')]),
  readings:[reading("Purdue ME 309 · Bernoulli's Equation","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/BernoullisEquation_Reading.pdf",'Trace the assumptions behind streamline integration.'),reading("Purdue ME 309 · Pipe Flows · Extended Bernoulli Equation","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_EBE_Reading.pdf",'Add shaft and loss terms with a consistent sign convention.'),reading("Purdue ME 309 · Pipe Flows · Major and Minor Head Losses, The Moody Plot, and Shaft Head","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf",'Separate irrecoverable losses from changes in the velocity head.')]
} satisfies Week
