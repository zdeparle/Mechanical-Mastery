import figures from '../figures/fluids/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Pipe friction and local losses',
  question:'A short hose contains several elbows and a throttling valve. Is straight-pipe friction the dominant loss?',
  goals:['Choose a friction model from Reynolds number and relative roughness.','Compute distributed and fitting losses using each component’s velocity basis.','Check a proposed diameter against a pressure budget.'],
  needs:['The mechanical-energy balance between two sections.','Mean velocity from volume rate and area.'],workshop:'10-03',
  onPaper: {
    after: 'Add fittings on the correct velocity basis',
    title: 'Choosing a bore for an oil line',
    ask: 'Which bore meets a 15 kPa straight-run pressure budget, 8 mm or 12 mm? A flow controller holds 20 mL/s through a 5 m horizontal circular tube. Oil density is 850 kg/m³ and viscosity is 0.050 Pa·s. Assume steady, fully developed Newtonian flow. Exclude fittings.',
    steps: [
      {
        text: 'Use Q = 2 × 10⁻⁵ m³/s. Recalculate both speed and Reynolds number when the diameter changes. In order of increasing bore, the Reynolds numbers are both well within the laminar range.',
        math: '\\begin{aligned}U&=\\frac{4Q}{\\pi D^2}\\\\Re&=\\frac{4\\rho Q}{\\pi\\mu D}\\approx54.1\\ \\text{or}\\ 36.1\\end{aligned}',
      },
      {
        text: 'Insert the laminar Darcy factor into the pressure loss. One power of diameter cancels when the factor is recomputed.',
        math: '\\Delta p=\\frac{64}{Re}\\frac LD\\frac{\\rho U^2}{2}=\\frac{128\\mu LQ}{\\pi D^4}',
      },
      { text: 'The 8 mm tube loses about 49.74 kPa. The 12 mm tube loses 9.82 kPa and meets the budget.' },
    ],
    verify:
      'The loss ratio must be (12/8)⁴ = 5.0625 using unrounded results. Holding the friction factor fixed would give a fifth power. If the flow controller is removed, solve for the new operating point.',
  },
  sections:[
    s('Relate a pressure gradient to wall stress',
      t('For a straight circular tube of constant diameter in fully developed horizontal flow, pressure drop times end area balances wall shear times wetted perimeter and length. Isolate the pressure drop and define the Darcy friction factor f.',String.raw`\Delta p_f=4|\tau_w|\frac{L}{D},\qquad h_f=f\frac{L}{D}\frac{U^2}{2g},\qquad f=\frac{8|\tau_w|}{\rho U^2}`),
      t('The Fanning factor divides wall stress by dynamic pressure. It is one quarter of the Darcy factor. Label which one accompanies a chart or code result before using it in a balance.'),
      t('For fully developed laminar flow of a Newtonian fluid in a circular pipe, insert the parabolic profile result Δp = 32μUL/D² and simplify to Darcy f = 64/Re. The pressure drop is proportional to speed in this regime.')),
    s('Select a regime and a roughness model',
      t('Use Re = ρUD/μ. For ordinary circular pipe estimates, below about 2300 is commonly treated as laminar and above about 4000 as turbulent. The intervening zone depends strongly on inlet disturbances and history. These markers are approximate.'),
      t('For fully developed turbulent flow a Moody chart or the implicit Colebrook relation uses both Re and relative roughness ε/D. Express ε and D in the same length units and use a base-ten logarithm.',String.raw`\frac{1}{\sqrt f}=-2\log_{10}\left(\frac{\epsilon}{3.7D}+\frac{2.51}{Re\sqrt f}\right)`),
      t('To solve, set x = 1/√f. The residual x + 2 log₁₀(ε/(3.7D) + 2.51x/Re) increases with positive x. Bracket a sign change and bisect. Substitute the result back into the original equation and check the assumed flow regime.')),
    s('Add fittings on the correct velocity basis',
      t('A fitting loss coefficient K multiplies a specified velocity head. Some fittings use upstream speed and some use downstream speed. Keep different sections separate until the local speeds are known.',String.raw`h_L=\sum_i f_i\frac{L_i}{D_i}\frac{U_i^2}{2g}+\sum_j K_j\frac{U_{{\rm ref},j}^2}{2g}`),
      t('The traditional name minor losses describes the local nature of fittings. A partly closed valve can cost more head than the entire straight pipe. Closely spaced fittings can interact, weakening the assumption that isolated coefficients add.'),
      t('At fixed volume flow, U scales as D⁻². With f held nearly constant, the straight-pipe loss scales approximately as D⁻⁵. At fixed flow and viscosity, Re scales with UD and therefore with 1/D. In laminar flow the Darcy factor 64/Re scales with D. This cancels one inverse power, leaving D⁻⁴ as in the capillary law.')),
    {title:'Which pressure drop belongs to the valve?',steps:[
      {text:'Water flows steadily upward through a reducer and valve. The outlet tap is 1 m higher than the inlet. Mean speed rises from 2 to 4 m/s and pressure falls by 30 kPa. Use uniform profiles, density 1000 kg/m³ and g = 10 m/s². Known irreversible losses excluding the valve total 6 kPa. No machine acts.'},
      {text:'First remove the reversible changes. Lifting the water accounts for 10 kPa and accelerating it accounts for 6 kPa. That leaves 14 kPa of total dissipation.',
        math:'\\rho gh_L=30000-1000(10)(1)-\\tfrac12(1000)(4^2-2^2)'},
      {text:'Subtract the known losses. The valve dissipates 8 kPa. Its coefficient depends on which dynamic pressure the catalog uses.',
        math:'K_{\\rm narrow}=\\frac{8000}{8000}=1,\\qquad K_{\\rm wide}=\\frac{8000}{2000}=4'},
      {text:'Check the physical prediction. Either coefficient times its specified velocity head gives the same 0.80 m of water. Combining the two coefficients would count one valve twice.'}
    ]}
  ],
  worked:[
    ex('Calculate a small-bore loss','Oil of density 800 kg/m³ and viscosity 0.020 Pa·s flows at 0.40 m/s through a 10 mm bore over 2 m. Assume fully developed motion. Find the friction pressure drop.',[
      t('Re = 800 × 0.40 × 0.010/0.020 = 160. The Darcy factor is 64/160 = 0.40.'),
      t('Dynamic pressure is 64 Pa. The drop is 0.40 × 200 × 64 = 5120 Pa.')],
      'The independent laminar expression 32μUL/D² also gives 5120 Pa.'),
    ex('Read a turbulent result','At Re = 100,000 and ε/D = 0.001 a solver reports Darcy f = 0.02217. Check the substitution and compute the head loss for L/D = 300 and U = 2 m/s with g = 9.81 m/s².',[
      t('The reciprocal square root is about 6.716. The right side is 6.71538, leaving a residual of about +0.00072. Using the reported f ± 0.000005 brackets zero residual. Thus the small mismatch is consistent with a five-decimal factor.'),
      t('Head loss is 0.02217 × 300 × 4/19.62 ≈ 1.356 m.')],
      'The friction factor is dimensionless. The reported length is dissipated mechanical head.'),
    ex('Use the smaller pipe’s velocity','An upstream speed of 1 m/s rises to 4 m/s after a contraction. The fitting has K = 0.50 referenced to downstream speed. Use ρ = 1000 kg/m³. Find the pressure equivalent of the loss.',[
      t('Downstream dynamic pressure is 8000 Pa. The local loss is 0.50 × 8000 = 4000 Pa.'),
      t('For a level contraction the static pressure also pays for the increase of dynamic pressure, another 7500 Pa for uniform flow. The total static drop is 11,500 Pa.')],
      'Only 4000 Pa of this static change is an irreversible loss.')
  ],
  practice:[
    num('Find the Darcy friction factor for fully developed Newtonian flow in a circular pipe at Re = 1600. Assume laminar flow.','Darcy factor','',.04,.00001,'Use the laminar relation in the Darcy convention.',[
      t('The factor is 64/1600 = 0.0400.')],
      'The Fanning value is 0.0100.',[[.01,'That is the Fanning factor. The question uses the Darcy convention.']]),
    num('A 0.040 m diameter passage has length 20 m, Darcy factor 0.020 and mean speed 1 m/s. Density is 1000 kg/m³. Find the distributed pressure loss.','Pressure loss','kPa',5,.001,'Multiply the velocity pressure by fL/D.',[
      t('The length ratio is 500. Multiplying 0.020 × 500 × 500 Pa gives 5 kPa.')],
      'Distributed losses here equal ten velocity heads.'),
    num('Three fittings have K values 0.5, 1.0 and 1.5, all referenced to the same speed of 2 m/s. Use g = 10 m/s². Find total fitting head loss.','Head loss','m',.6,.001,'Add the K values and multiply by U²/(2g).',[
      t('The combined coefficient is 3 and the velocity head is 0.20 m. The result is 0.60 m.')],
      'A section change would require revisiting the reference speeds.'),
    decide('A line calculation gives Re = 3000. Pressure capacity is tight. What is the strongest defensible next step?',[
      ['Use 64/Re as the exact Darcy factor in this line.','The fully developed laminar assumption is uncertain here.'],['Use a single interpolation across the transition.','Disturbances can change the regime and pressure loss.'],['Compare plausible regimes with line measurements.','A sensitive design decision needs evidence at the intended condition.']],2,'Consider what the Reynolds-number range implies for repeatability.',[
      t('Estimate the range of pressure losses and identify whether a change of regime alters acceptance. Measurements or a design outside transition can reduce ambiguity.')],
      'Carry the temperature dependence of viscosity into the regime check.')
  ],
  assignment:assignment('Audit a short return hose','A steady loop carries 0.50 L/s of water through 4 m of 20 mm inside diameter hose. Use density 1000 kg/m³ and ν = 1.0 × 10⁻⁶ m²/s. A supplied Darcy factor is 0.026. The entrance, two elbows and valve have K = 0.5, 0.8, 0.8 and 6.0 on hose velocity. The limit for combined dissipative losses is 15 kPa. Neglect interactions.',
    ['Find speed, Re and the separate straight and local pressure losses.','Decide whether the nominal line passes and find the maximum valve K at the same speed.','A candidate valve has K = 3.0. Recheck the nominal budget and give one reason actual flow might change.'],
    [t('U = 0.00050/(π × 0.010²) ≈ 1.592 m/s and Re ≈ 31,831. Dynamic pressure is 1266.5 Pa. The distributed coefficient 5.2 gives 6.586 kPa and the local sum 8.1 gives 10.259 kPa.'),
     t('The total is about 16.845 kPa, above the limit. The valve may use at most 15000/1266.5 − 5.2 − 2.1 ≈ 4.54.'),
     t('With K = 3 the total coefficient is 10.3 and the loss is about 13.05 kPa, leaving 1.95 kPa of margin at 0.50 L/s. Holding all coefficients fixed, the limit would be reached at 0.50√(15/13.0451) ≈ 0.536 L/s. A fixed-speed pump may deliver more flow at the new resistance. Solve for the intersection with its pump curve before predicting the actual duty.')]),
  readings:[reading("Purdue ME 309 · Pipe Flows · Introduction","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Introduction_Reading.pdf",'Distinguish an inlet region from a developed pressure gradient.'),reading("Purdue ME 309 · Pipe Flows · Major and Minor Head Losses, The Moody Plot, and Shaft Head","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf",'Follow the friction-factor convention and local velocity basis used in the loss model.'),reading("Purdue ME 309 · Pipe Flows · Type I, II, and III Pipe Systems","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_PipeSystems_Reading.pdf",'Compare a pressure-drop calculation with the inverse flow or sizing problem.')]
} satisfies Week
