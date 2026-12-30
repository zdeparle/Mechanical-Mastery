import figures from '../figures/heat/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Boundary layers and external forced convection',
  question:'Why does a cool stream remove more heat per square centimetre near the leading edge of a warm plate than farther downstream?',
  goals:['Relate wall conduction in a fluid to its convective heat-transfer coefficient.','Choose a length, temperature and correlation for a flat plate in a moving stream.','Distinguish a local coefficient from a surface average.'],
  needs:['Reynolds number and the development of a velocity boundary layer.','Fourier’s law and a surface heat balance.'],workshop:'11-02',
  sections:[
    s('Resolve the temperature gradient at the wall',
      t('A uniform stream at T∞ meets a smooth surface at Ts. At the solid interface, a fluid with no penetration carries no bulk energy through the wall. The immediate normal heat transfer is conduction in the fluid. Motion farther from the wall continually changes that gradient.'),
      t('Take y into the fluid. Equal conductive and convective descriptions define the local h. A thinner thermal boundary layer often creates a larger wall gradient for the same surface-to-stream difference.',String.raw`-k_f\left.\frac{\partial T}{\partial y}\right|_{y=0}=h_x(T_s-T_\infty)`),
      t('The fluid conductivity belongs in this relation. A conductivity selected from the solid describes another part of the problem. A large h means strong exchange at a given temperature difference. It does not specify the actual heat rate until the surface temperature is known.')),
    s('Compare momentum and heat diffusion',
      t('Use Re to compare inertia with viscous transport and the Prandtl number Pr to compare momentum diffusivity ν with thermal diffusivity αf. At large Pr, energy diffuses more slowly than momentum and the thermal layer can lie inside the velocity layer.',String.raw`Re_x=\frac{U_\infty x}{\nu},\qquad Pr=\frac{\nu}{\alpha_f}=\frac{\mu c_p}{k_f},\qquad Nu_x=\frac{h_x x}{k_f}`),
      t('Nusselt number expresses the wall gradient relative to a conduction scale based on the chosen length. A local Nusselt number can increase with x while the local coefficient decreases because the reference length is also increasing.'),
      t('Use the property evaluation specified by the correlation. A common constant-property estimate for an external plate uses the film temperature (Ts + T∞)/2. Check whether the properties vary enough to make this inadequate.')),
    s('Select the appropriate flat-plate result',
      t('Consider a smooth, isothermal plate with a laminar boundary layer from the leading edge, constant properties, negligible buoyancy and near-zero pressure gradient. For these exercises use the following similarity approximations with 0.6 ≤ Pr ≤ 50 and ReL below 500,000. The Reynolds limit is an assumed transition screen.',String.raw`Nu_x=0.332 Re_x^{1/2}Pr^{1/3},\qquad \overline{Nu}_L=0.664 Re_L^{1/2}Pr^{1/3}`),
      t('The local coefficient behaves as x to the power −1/2. For constant width let h(L) be the local value at the trailing edge. At position x the approximation gives h(L)√(L/x). Its integral from 0 to L is 2Lh(L), so the mean coefficient is 2h(L). The ideal singularity at x = 0 is integrable. For a uniform surface temperature use the average with the total exposed area.',String.raw`\dot Q=\bar h_L bL(T_s-T_\infty)`),
      t('Inlet turbulence, surface steps and transition can invalidate the assumed laminar profile. For a nonuniform surface temperature integrate hₓ[Ts(x) − T∞] over the surface. A uniform-flux boundary also changes the appropriate correlation.')),
    {title:'Can average readings hide weak cooling at the hot end?',steps:[
      {text:'A 0.50 m plate is 0.40 m wide. Let s be distance along the plate divided by length. On one exposed face, measured local h = 12(2 − s) W/(m²·K) while the local wall temperature excess over a uniform stream is 10 + 20s kelvins. Treat these fitted profiles as exact.'},
      {text:'The mean h is 18 W/(m²·K) and mean excess is 20 K. Multiplying the means by area predicts 72 W. Check whether those averages preserve the local heat rates.',
        math:'\\dot Q=0.20\\int_0^1 12(2-s)(10+20s)\\,ds'},
      {text:'The hot end has the weakest convection. Multiplying the local values before integrating gives 4 W less than the first estimate.',
        math:'\\dot Q=2.4\\left(20+15-\\frac{20}{3}\\right)=68\\ \\mathrm W'},
      {text:'If a second run kept the same h profile but reversed the excess to 30 − 20s, the rate would rise to 76 W. Neither mean would change.'}
    ]}
  ],
  worked:[
    ex('Read a wall gradient','The fluid temperature gradient at a warm plate is −24,000 K/m. Fluid conductivity is 0.026 W/(m·K) and the surface is 30 K hotter than the stream. Find local h.',[
      t('The outward heat flux is −0.026 × (−24,000) = 624 W/m².'),
      t('Dividing by 30 K gives h = 20.8 W/(m²·K).')],
      'The positive heat rate points from the warmer surface into the fluid.'),
    ex('Predict cooling from one face','A 0.40 m long by 0.30 m wide plate is 25 K hotter than a 4 m/s stream. Use ν = 1.6 × 10⁻⁵ m²/s, Pr = 0.729 and kf = 0.026 W/(m·K). Use the isothermal laminar model to estimate the convective heat rate from one exposed face.',[
      t('ReL = 100,000 and Pr to the one-third power is 0.90. The average Nu is about 188.98.'),
      t('Average h is about 12.28 W/(m²·K). Using the unrounded coefficient, one face transfers approximately 12.28355 × 0.12 × 25 = 36.85 W to two decimal places.')],
      'Using the trailing-edge coefficient over the entire area would halve the rate.'),
    ex('Check the effect of length','A plate is doubled in length along the flow with width, temperatures, fluid and speed fixed. Assume an isothermal plate and laminar behavior over both lengths. Compare the changes in mean coefficient and total heat rate.',[
      t('The average Nu increases by √2. Dividing by the new length makes the average h smaller by 1/√2.'),
      t('Area doubles, so the total heat rate increases by √2.')],
      'The new downstream portion transfers less heat per area than the original portion.')
  ],
  practice:[
    num('A stream at 3.0 m/s passes a flat plate. With ν = 1.5 × 10⁻⁵ m²/s, find the Reynolds number 0.20 m from the leading edge.','Local Reynolds number','',40000,1,'Use the distance from the leading edge as x.',[
      t('With distance from the leading edge as the length, the Reynolds number is 3.0 × 0.20/(1.5 × 10⁻⁵) = 40000.')],
      'The reference length is the position along the flow.'),
    num('An average Nusselt number of 200 is based on a 0.20 m plate length. Use fluid conductivity 0.026 W/(m·K). Find the average coefficient.','Average h','W/(m²·K)',26,.01,'Rearrange Nu = hL/kf.',[
      t('The coefficient is 200 × 0.026/0.20 = 26 W/(m²·K).')],
      'Use the same length as the given Nusselt number.'),
    num('A rectangular isothermal plate of constant width has a laminar boundary layer and a trailing-edge h of 15 W/(m²·K). The local h follows x to the power −1/2. One exposed face has area 0.10 m² and is 20 K warmer than the stream. Find its heat rate.','Heat rate','W',60,.01,'Integrate the local law to find the area average.',[
      t('Set u = x/L. The local coefficient is 15/√u in W/(m²·K). Uniform width makes the area mean equal to the integral over u from zero to one. Evaluating 30√u at the two ends gives 30 W/(m²·K). The heat rate is 30 × 0.10 × 20 = 60 W.')],
      'The highest transfer per unit area is near the leading edge.',[[30,'The trailing-edge coefficient underestimates the average for this profile.']]),
    decide('A plate’s local Nu doubles when the distance from the leading edge quadruples. Properties stay fixed. How does the local h change?',[
      ['It doubles.','The reference length in Nu also grows.'],['It stays constant.','A constant h would make Nu proportional to distance.'],['It halves.','The ratio of Nu to distance changes by a factor 2/4.']],2,'Write h in terms of Nu and x.',[
      t('With kf fixed, h₂/h₁ = (Nu₂/Nu₁)(x₁/x₂) = 2/4.')],
      'A growing Nusselt number alone cannot establish a growing h.')
  ],
  assignment:assignment('Turn a plate in the flow','An isothermal plate measures 0.60 m by 0.15 m. Its single exposed face is 35 K warmer than a 5 m/s stream. Consider first the long and then the short dimension aligned with the flow. Use ν = 1.5 × 10⁻⁵ m²/s, Pr = 0.729 and kf = 0.027 W/(m·K). Assume uniform flow and a two-dimensional laminar model for comparison.',
    ['Check Re and estimate average Nu and h in both orientations.','Compute the two heat rates and explain the difference despite equal exposed area.','State where finite width or installation may weaken the comparison.'],
    [t('Along 0.60 m, Re is 200,000 and average Nu is 267.25, giving h ≈ 12.03 W/(m²·K). Along 0.15 m the values are 50,000 and 133.63, giving h ≈ 24.05 W/(m²·K).'),
     t('The 0.090 m² area gives approximately 37.88 W and 75.77 W. The shorter flow length keeps a larger fraction of the area near the leading edge.'),
     t('The long-direction case has a narrow span. Edge flow, a mounting lip, bypass paths or a changed fan operating point can break the assumed two-dimensional field. Compare at the same measured inlet conditions.')]),
  readings:[reading("CU Boulder LearnChemE · Convection over a flat plate","https://learncheme.com/quiz-yourself/interactive-self-study-modules/convective-heat-transfer-flat-plate/convective-heat-transfer-flat-plate-intro/",'Distinguish local and length-averaged transfer from a flat plate.'),reading("MIT Unified Engineering · 17.3 Dimensionless Numbers and Analysis of Results","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node124.html",'Check how the definitions of Re, Pr and Nu determine the length and properties to use.'),reading("MIT Unified Engineering · 17.1 The Reynolds Analogy","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node122.html",'Connect wall shear and heat transport through the boundary layer.')]
} satisfies Week
