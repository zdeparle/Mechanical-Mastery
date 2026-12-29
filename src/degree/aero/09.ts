import figures from '../figures/aero/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Pressure gradients, separation and stall',
  question:'At the same incidence, can an airfoil show a pocket of reversed flow and still produce more lift as incidence increases?',
  goals:['Read the sign of an outer pressure gradient from pressure taps.','Distinguish boundary-layer growth, local flow reversal and a maximum in lift.','Use uncertainty and sweep direction to bound a stall observation.'],
  needs:['Outer inviscid flow and the no-slip condition.','Boundary-layer shear and section force integration.'],workshop:'10-03',
  sections:[
    s('Trace the pressure recovery',
      t('Let s increase downstream along the upper surface. Outside a thin boundary layer, steady inviscid flow without elevation change gives the tangential momentum balance. The pressure is approximately uniform across the thin layer, so the near-wall flow experiences the same streamwise pressure gradient.',String.raw`\frac{dp_e}{ds}=-\rho U_e\frac{dU_e}{ds}`),
      t('A pressure rise in the direction of flow is adverse. The outer stream decelerates. Fluid next to the wall has already lost much of its streamwise momentum and is especially sensitive to the opposing pressure force.'),
      t('For two taps in the same run at a common reference pressure and q∞, the mean gradient is q∞(Cp₂ − Cp₁)/(s₂ − s₁). Use distance along the surface rather than a projected chord distance. A pressure increasing from a strongly negative Cp to a less negative one is recovering even while every tap remains below the freestream pressure.')),
    s('Separate displacement from loss of momentum',
      t('Displacement thickness δ* measures the missing volume flow relative to a hypothetical uniform stream. Momentum thickness θ weights the velocity deficit by local velocity. Use constant density and an outer speed Ue at each station.',String.raw`\delta^*=\int_0^\infty\left(1-\frac{u}{U_e}\right)dy,\qquad \theta=\int_0^\infty\frac{u}{U_e}\left(1-\frac{u}{U_e}\right)dy`),
      t('For a steady two-dimensional attached layer with no wall mass flux, the momentum integral relation couples shear and thickness growth. Define H = δ*/θ and use local outer dynamic pressure for cf.',String.raw`\frac{d\theta}{ds}+\frac{(2+H)\theta}{U_e}\frac{dU_e}{ds}=\frac{c_f}{2}`),
      t('Under an adverse gradient dUe/ds is negative. For example, with Ue = 20 m/s, dUe/ds = −10 s⁻¹, H = 2, θ = 1 mm and cf = 0.004, the equation gives dθ/ds = 0.002 + 0.002 = 0.004. That is twice the growth at the same shear with constant outer speed. In steady two-dimensional separation the wall shear approaches zero and changes sign. Here the gradient used for the shear test is ∂u/∂y at the wall. Its zero differs from a zero of dpₑ/ds, which indicates locally stationary outer pressure. Check the shear sign at neighboring stations to establish reversal.')),
    s('Compare a local event with an integrated load',
      t('A separated region can reattach. It can also spread upstream as angle of attack rises. The lift coefficient depends on the full pressure and shear distributions. A small separated patch does not by itself locate the maximum lift of the section.'),
      t('Sweep incidence slowly at stated speed, surface condition and turbulence level. Hold each setting long enough to characterize the mean and variation. A decreasing branch can reveal history dependence. Keep the two directions separate.'),
      t('State the largest measured lift coefficient and its measurement interval. Discrete samples alone do not determine the maximum between tested angles. An apparent drop smaller than the combined uncertainty cannot establish a decline.')),
    {title:'Could slow balance drift mimic a difference between sweeps?',steps:[
      {text:'At 11° the same model is approached from below, then above, then below again. The lift coefficients at minutes 0, 5 and 10 are 1.04, 1.00 and 1.10. Assume the true value on each approach branch repeats, a common additive drift is linear in time, and each remaining error is bounded by ±0.01 independently.'},
      {text:'Interpolate the two increasing-angle readings to minute 5. Their average carries exactly the same drift as the decreasing-angle reading there.',
        math:'\\Delta C_L=\\frac{1.04+1.10}{2}-1.00=0.070'},
      {text:'The two endpoint errors each enter at half weight. Include the entire middle-reading bound as well.',
        math:'b_\\Delta=\\tfrac12(0.01)+\\tfrac12(0.01)+0.01=0.020'},
      {text:'The increasing branch exceeds the decreasing branch by 0.050 to 0.090 under these assumptions. Repeat with the approach order reversed and a zero check between runs. A nonlinear drift or a changed surface could still influence the comparison.'}
    ]}
  ],
  worked:[
    ex('Find the sign from two taps','Two taps 0.050 m apart read Cp = −1.3 and −0.5 in downstream order. Take q∞ = 200 Pa. Find the mean pressure gradient.',[
      t('The coefficient rises by 0.8, giving 160 Pa pressure recovery.'),
      t('Mean gradient is +3200 Pa/m. It opposes the near-wall motion while the outer stream slows.')],
      'Both coefficients are negative. Their difference determines the gradient.'),
    ex('Measure a deficit','Take u/Ue = y/δ between the wall and δ = 6 mm and uniform speed above. Determine δ*, θ and H for this teaching profile.',[
      t('With η = y/δ, the displacement integral is δ times the integral of 1 − η. This gives 3 mm.'),
      t('The momentum integral uses η − η², giving δ/6 = 1 mm. H = 3.')],
      'The momentum deficit weights slow fluid less than the volume deficit does. This simple profile is a model for evaluating the integrals. It omits the smooth outer transition of an actual profile.'),
    ex('Test the apparent peak','An increasing-angle sweep gives CL = 1.08, 1.14 and 1.11 at 10°, 12° and 14°. Independent hard bounds are ±0.025 at each point. Which changes have a known sign?',[
      t('The first increase is 0.06 ± 0.05. It is positive even in the least favorable combination.'),
      t('The second change is −0.03 ± 0.05, ranging from −0.08 to +0.02. A decrease is unresolved.')],
      'Report the highest central value at 12° and avoid assigning an exact stall angle.')
  ],
  practice:[
    num('Freestream speed is 20 m/s. A tap reads Cp = 0.19. Use a constant-density, lossless outer flow with the same total pressure. Find the positive outer speed.','Outer speed','m/s',18,.001,'Solve Cp = 1 − (Ue/U∞)².',[
      t('The squared speed ratio is 0.81. Its positive root gives 0.90 × 20 = 18 m/s.')],
      'Positive Cp here corresponds to a slower outer flow.',[[16.2,'The coefficient determines a squared ratio.']]),
    num('Let u/Ue rise linearly from zero to one across a 12 mm layer and remain one above. Find momentum thickness.','Momentum thickness','mm',2,.001,'Integrate η(1 − η) over the unit interval and multiply by thickness.',[
      t('The integral is 1/2 − 1/3 = 1/6. The momentum thickness is 12/6 = 2 mm.')],
      'The displacement thickness of this profile is 6 mm.',[[6,'This is the volume deficit thickness.']]),
    decide('A surface observation shows intermittent reversed flow over the last 5% of the upper surface. Lift has risen at every tested incidence. What conclusion follows?',[
      ['Local reversal precedes any demonstrated lift peak.','Local flow direction and total lift answer different questions.'],['The tested angles have passed the maximum lift.','A small reversed region can coexist with rising lift.'],['The flow reversal reading is erroneous.','There is no conflict between the two measurements.']],0,'Compare the area sampled by each measurement.',[
      t('Check neighboring stations, record the timing and measure the integrated loads over a wider set of angles. A short intermittent reversal alone cannot identify the maximum.')],
      'A steady two-dimensional separation criterion also needs care in an unsteady experiment.'),
    num('Mean lift coefficient falls from 1.20 to 1.08. Each reading has a hard error bound ±0.02, with either sign possible. Find the smallest guaranteed decrease.','Minimum drop','',.08,.0001,'Take the lower limit of the first reading and upper limit of the second.',[
      t('The smallest difference is 1.18 − 1.10 = 0.08.')],
      'The decrease remains positive even with both errors unfavorable.',[[.12,'That is the difference of the two central readings.']])
  ],
  assignment:assignment('Review a wind-tunnel sweep','At 8°, 10°, 12°, 14° and 16° the increasing branch gives CL = 0.88, 1.06, 1.17, 1.14 and 0.94. The decreasing branch at the same angles, listed in the same ascending order for comparison, gives 0.87, 1.04, 1.09, 1.00 and 0.93. Treat each error as bounded by ±0.02 with independent signs. Near-wall reversal is seen at the rear at 10° and over much of the suction surface at 16°.',
    ['Identify the highest measured central value on each branch. Determine which adjacent increases or decreases on the increasing branch are unambiguous.','Locate angles where the difference between branches is larger than instrument uncertainty alone could explain.','Select a follow-up run to distinguish a history effect from measurement drift.'],
    [t('Each branch has its highest sampled value at 12°, with 1.17 on the rise and 1.09 on the return. Increasing-sweep changes are +0.18, +0.11, −0.03 and −0.20. The 12° to 14° change alone is ambiguous under a ±0.04 bound on a difference.'),
     t('Branch differences are 0.01, 0.02, 0.08, 0.14 and 0.01. At 12° and 14° the intervals are disjoint. The minimum differences after allowing both errors are 0.04 and 0.10. At 12° the smallest increase from the preceding rising-branch point is 0.07, despite the observed reversal at 10°. This is evidence of a repeat-condition difference and gives no unique cause.'),
     t('Repeat 12° and 14° after approaching each from above and below with equal dwell time. Alternate the order across repeats and include a common reference before and after each pair. Track speed, angle calibration and flow state. A trend with elapsed time alone points toward drift.')]),
  readings:[reading("Embry-Riddle · Boundary layer modeling","https://eaglepubs.erau.edu/compsimforaero/chapter/d-2/",'Relate pressure gradients to boundary-layer development and separation.'),reading("NASA Glenn · Boundary layer","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boundary-layer/",'Inspect the connection between the surface velocity field and aerodynamic loads.'),reading("Embry-Riddle · Wind tunnel testing","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/wind-tunnel-testing/",'Identify what an angle sweep and flow observation can each establish.')]
} satisfies Week
