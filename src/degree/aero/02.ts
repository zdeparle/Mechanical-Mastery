import figures from '../figures/aero/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Wind tunnel similarity and uncertainty',
  question:'A one-third-scale model fits the tunnel. Will the tunnel reproduce the flow around the full-size wing?',
  goals:['Nondimensionalize a momentum balance to identify the role of Reynolds number.','Test whether a model can match multiple similarity conditions at once.','Estimate how an error in speed affects a measured coefficient.'],
  needs:['Dynamic viscosity, kinematic viscosity and the material derivative.','First-order uncertainty propagation and dimensionless coefficients.'],workshop:'10-02',
  onPaper: {
    after:"Check the constraints before booking the tunnel",
    title:"Can a pitching model keep the right clock?",
    ask:"A wing of chord 1.20 m pitches at 3.00 Hz in a 12.0 m/s flow. A quarter-scale model must match Reynolds number, Mach number and the cycles per chord transit fc/U. Assume the tunnel can change gas density while preserving dynamic viscosity and sound speed. Its pitch drive is limited to 10.0 Hz. Determine the required density ratio and frequency. Would slowing the flow to suit the drive preserve all three matches?",
    steps:[
      {text:"Matching Mach at fixed sound speed sets the model speed to 12.0 m/s. With equal dynamic viscosities, the shorter chord needs a density increase.",
        math:"\\frac{\\rho_m}{\\rho_p}=\\frac{U_pc_p}{U_mc_m}=4"},
      {text:"The original flow takes 0.100 s to move one chord, so the motion advances 0.300 cycle. The smaller model has only 0.0250 s for that advance.",
        math:"f_m=\\frac{0.300}{0.0250}=12.0\\ \\mathrm{Hz}"},
      {text:"The drive is too slow. To recover the timing ratio at 10.0 Hz would require 10.0 m/s, which reduces the Mach number to 5/6 of its target. Density adjustment cannot restore it."},
    ],
    verify:"At the Mach-matched speed, the fastest drive advances only 0.250 cycle per chord. Even a perfect Reynolds match would leave the unsteady forcing on a different time scale.",
  },
  sections:[
    s('Scale the terms that compete',
      t('Choose reference length c and speed U for two geometrically similar flows. Scale time by c/U and pressure variations by ρU². For a Newtonian fluid of constant density and viscosity without a body force, divide the momentum equation by ρU²/c. Stars denote dimensionless variables.',String.raw`\frac{\partial\mathbf u^*}{\partial t^*}+(\mathbf u^*\cdot\nabla^*)\mathbf u^*=-\nabla^*p^*+\frac{1}{Re_c}\nabla^{*2}\mathbf u^*`),
      t('The viscous stress gradient scales as μU/c². Dividing by ρU²/c leaves μ/(ρUc) = 1/Re. Here pressure variations use ρU², twice the reference pressure used in the force coefficients. The outer flow may have weak viscous effects while large velocity gradients near a wall keep viscosity important.',String.raw`Re_c=\frac{\rho Uc}{\mu}=\frac{Uc}{\nu},\qquad M=\frac{U}{a}`),
      t('Mach number M compares speed with sound speed a and matters when density changes enter the problem. A pitching experiment also needs the correct nondimensional timing. Relative surface roughness, inlet disturbances and the distance to tunnel walls can change the result at matched Re.')),
    s('Check the constraints before booking the tunnel',
      t('At the same kinematic viscosity, matching Re requires speed to increase in inverse proportion to model length. At the same sound speed, matching M requires model and full-scale speeds to agree. The two demands conflict for a smaller model in the same air.'),
      t('Choose a question that the facility can answer. A low-speed study might demonstrate how the force changes over a measured range of Re. A trend that flattens over two runs is weak evidence for continuing it far beyond those runs.'),
      t('Measure the frontal area presented to the test section and compare it with section area. This blockage ratio changes with orientation. A ratio identifies possible confinement effects. Correcting the forces requires more information about the geometry, wake and tunnel.')),
    s('Trace the uncertainty to a meter',
      t('Take logarithmic differentials of a positive measured lift coefficient. This identifies both the sign and sensitivity of its response to small measurement changes.',String.raw`\frac{dC_L}{C_L}=\frac{dL}{L}-\frac{d\rho}{\rho}-2\frac{dU}{U}-\frac{dS}{S}`),
      t('For small independent standard uncertainties combine the weighted fractional terms in quadrature. For bounded unknown errors use the sum of absolute first-order contributions, or calculate extrema directly. Shared calibration offsets require a covariance or joint model.'),
      t('If a pressure probe supplies q directly, reduce the coefficient as L/(qS). Deriving speed from the same q and density and treating speed and density as independent would count some measurement uncertainty twice. Near zero lift, propagate absolute uncertainties.')),
    {title:'Can two overlapping coefficient intervals still establish a drag change?',steps:[
      {text:'Two drag readings on the same model are 3.00 N before a fairing change and 2.93 N afterward. Each force has a separate hard error bound of 0.03 N. True dynamic pressure is identical in both tests at 300 ± 10 Pa. Area is exactly 0.12 m². Allow all combinations within these bounds.'},
      {text:'Subtract the coefficients before choosing extremes. One pressure appears in the denominator of the entire difference.',
        math:'\\Delta C_D=C_{D,\\rm before}-C_{D,\\rm after}=\\frac{D_{\\rm before}-D_{\\rm after}}{qS}'},
      {text:'The smallest force reduction is 2.97 − 2.96 = 0.01 N. The largest is 3.03 − 2.90 = 0.13 N. Both are positive.',
        math:'\\frac{0.01}{310(0.12)}\\le\\Delta C_D\\le\\frac{0.13}{290(0.12)}'},
      {text:'The reduction lies between 0.000269 and 0.003736 to the shown precision. Using 310 Pa for one run and 290 Pa for the other could erase that conclusion. Such a pair violates the common-pressure assumption.'}
    ]}
  ],
  worked:[
    ex('Match the viscous scale','A wing of chord 0.90 m moves at 12 m/s. A tunnel model has chord 0.30 m. Use ν = 1.5 × 10⁻⁵ m²/s and sound speed 340 m/s for both. Find the model speed that matches chord Reynolds number and compare the two Mach numbers.',[
      t('Full Reynolds number is 12 × 0.90/0.000015 = 720,000. The model needs 36 m/s.'),
      t('Mach numbers are about 0.0353 and 0.1059. The model Mach number triples. For simultaneous Mach matching in this air the speed would instead be 12 m/s, giving a model Reynolds number of only 240,000.')],
      'Both speeds may be low enough for a chosen incompressible approximation, but exact Mach similarity is absent.'),
    ex('Use the measured pressure difference','Lift is 40.0 ± 0.4 N, dynamic pressure 200 ± 4 Pa and area 0.400 ± 0.002 m². Interpret these as independent standard uncertainties. Find CL and its first-order standard uncertainty.',[
      t('CL = 40/(200 × 0.400) = 0.500. Fractional uncertainties are 0.010, 0.020 and 0.005.'),
      t('The root sum of squares is 0.02291. The standard uncertainty in the coefficient is about 0.0115.')],
      'A common pressure zero error across many runs would persist even after averaging.'),
    ex('Catch a squared bias','A report uses a speed 2% larger than the correct value, with other quantities unchanged. Estimate and then compute the bias in the reported drag coefficient.',[
      t('The differential gives a coefficient error of about −4%. The exact ratio is 1/1.02² ≈ 0.96117.'),
      t('The coefficient is about 3.88% low. The first-order estimate differs by 0.12 percentage points.')],
      'A positive bias in the denominator produces a negative coefficient bias.')
  ],
  practice:[
    num('A model chord is 0.30 m and tunnel speed is 20 m/s. Air has ν = 1.50 × 10⁻⁵ m²/s. Find chord Reynolds number.','Reynolds number','',400000,1,'Use kinematic viscosity directly in Uc/ν.',[
      t('Speed times chord is 6 m²/s. Divide by the kinematic viscosity to get Re = 6/0.000015 = 400000.')],
      'All length and time units cancel.'),
    num('The original wing has 1.2 m chord at 15 m/s. A 0.30 m model uses the same fluid at the same temperature and pressure. Find the speed for equal chord Reynolds number.','Model speed','m/s',60,.001,'Preserve the product of speed and chord.',[
      t('Equate 1.2 × 15 to 0.30 × U. The model requires 60 m/s.')],
      'A quarter-length model requires four times the speed.',[[3.75,'Reducing both length and speed lowers Re twice.']]),
    decide('The display computes U = √(2q/ρ) from the same pressure and density readings already stored. How should the reduction L/(0.5ρU²S) be treated?',[
      ['Use L/(qS) and propagate uncertainties of the primary measurements.','Density cancels algebraically under this exact reduction.'],['Treat display speed and density as independent.','Display speed already depends on density.'],['Include q, speed and density as three independent pressure estimates.','All three numbers come from the same two readings.']],0,'Substitute the displayed speed before differentiating.',[
      t('Substitution leaves L/(qS). The algebra expresses which inputs are genuinely independent for this model.')],
      'A separate anemometer could supply independent speed information under different assumptions.'),
    num('A tunnel has 0.80 m² cross section. At the test angle a model projects 0.040 m² normal to the stream. Report geometric blockage as a percentage.','Blockage','%',5,.001,'Divide frontal area by test section area.',[
      t('The fraction is 0.040/0.80 = 0.050 or 5%.')],
      'This ratio alone cannot specify a correction to the forces.')
  ],
  assignment:assignment('Audit a proposed scale test','A small glider has c = 0.60 m at 18 m/s. A model has c = 0.20 m. Both use air with ν = 1.5 × 10⁻⁵ m²/s and a = 340 m/s. The tunnel reaches 42 m/s. At that setting the balance records 26.0 N lift for q = 1050 Pa and S = 0.080 m². For this reduction take bounds of ±0.4 N on lift, ±20 Pa on q and ±0.001 m² on area, with all combinations possible.',
    ['Compare the achievable and required Reynolds numbers and report the two actual Mach numbers.','Give exact limiting lift coefficients under the stated bounds.','Write a claim that the test can support and describe one change that would improve the comparison.'],
    [t('Full Re is 720,000. Matching would require 54 m/s. At 42 m/s the model reaches 560,000. Actual Mach numbers are about 0.053 and 0.124.'),
     t('The central value is 26/84 ≈ 0.3095. The lower bound is 25.6/(1070 × 0.081) ≈ 0.2954. The upper bound is 26.4/(1030 × 0.079) ≈ 0.3244.'),
     t('Report a model coefficient at the tested Re with the stated instrument bounds. Those bounds omit scale and wall effects. The minimum model chord for a Reynolds match at the tunnel limit is 18 × 0.60/42 = 9/35 m. A geometrically similar model with 0.260 m chord would need about 41.54 m/s. Check its increased blockage and the remaining Mach mismatch.')]),
  readings:[reading("NASA Glenn · Similarity parameters","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/similarity-parameters/",'Compare Reynolds and Mach similarity in model tests.'),reading("Embry-Riddle · Dynamic similarity","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/dynamic-similarity/",'Connect the dimensionless equations to matching conditions.'),reading("Virginia Tech AOE 3054 · Tunnel corrections","https://borgoltz.aoe.vt.edu/aoe3054/manual/expt7/AOE3054_2018_Exp7.pdf",'Distinguish solid blockage and wake effects in a wind tunnel.')]
} satisfies Week
