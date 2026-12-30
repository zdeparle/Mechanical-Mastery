import figures from '../figures/aero/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Wake surveys and drag estimates',
  question:'Can a row of velocity probes downstream of a model tell whether its drag balance has a zero offset?',
  goals:['Derive the two-dimensional wake momentum deficit using a matching mass flow.','Include a measured residual static pressure difference where required.','Select a traverse width and quadrature rule and compare with a separate balance.'],
  needs:['Steady control-volume momentum and continuity.','Numerical integration and pressure measurements.'],workshop:'10-02',
  onPaper: {
    after:"Match the entering and leaving mass",
    title:"Can one drag reading identify a wake speed?",
    ask:"A steady two-dimensional incompressible wake has a uniform downstream speed u over a 0.100 m strip and free-stream conditions elsewhere. Upstream speed is 20.0 m/s, density 1.20 kg/m³, and drag per span 7.68 N/m. Pressure has recovered. Neglect shear on the outer boundary and fluctuations. Find every positive wake speed below the free stream consistent with that drag. Which would agree with a measured upstream streamtube width of 80.0 mm feeding the strip?",
    steps:[
      {text:"The momentum deficit contains both the mass rate and the speed loss. Divide the drag per span by density and downstream width.",
        math:"u(20-u)=\\frac{7.68}{1.20(0.100)}=64\\ \\mathrm{m^2/s^2}"},
      {text:"The quadratic gives 4.00 and 16.0 m/s. The slower stream supplies less mass but loses more speed per kilogram.",
        math:"(u-4)(u-16)=0"},
      {text:"Mass conservation assigns the two speeds different upstream widths. The independent width measurement selects 16.0 m/s.",
        math:"H_1=0.100u/20=0.0200\\ \\text{or}\\ 0.0800\\ \\mathrm m"},
    ],
    verify:"The largest possible deficit for this uniform strip occurs at 10 m/s and gives 12.0 N/m. Below that peak, a smaller or larger speed can produce the same drag.",
  },
  sections:[
    s('Match the entering and leaving mass',
      t('Consider a steady, incompressible, two-dimensional wake. The upstream flow is uniform at speed U and pressure p∞. Work per meter of span. Choose streamlines bounding a streamtube wide enough to enclose the wake. The downstream profile is u(y), positive in the stream direction.'),
      t('By conservation of mass the upstream width H₁ and downstream width H₂ need not agree. Express the incoming momentum using the downstream volume flow.',String.raw`UH_1=\int_{H_2}u\,dy,\qquad \rho U^2H_1=\rho U\int_{H_2}u\,dy`),
      t('Each exit strip carries mass ρu dy per unit span per second. Multiplying by its streamwise speed u and integrating gives the outgoing momentum flux. Subtract this from the incoming flux to find the force on the body, opposite to the force on the fluid. If pressure has recovered to the freestream value on the outer surface and shear there is negligible, the force on the body equals this deficit.',String.raw`D'=\rho\int_{H_2}u(U-u)\,dy`)),
    s('Locate each missing force',
      t('If pressure has recovered on the side boundaries but a known pressure difference remains across the exit plane, the streamwise balance has a second contribution. Use pressure relative to upstream. A static pressure deficit adds to the drag estimate.',String.raw`D'=\int_{H_2}\left[\rho u(U-u)+(p_\infty-p)\right]dy`),
      t('For example, at equal static pressure the stagnation deficit is ½ρ(U² − u²), while the momentum integrand is ρu(U − u). They differ by ½ρ(U − u)². Adding a stagnation deficit here would count the velocity loss again. The velocity term already includes momentum transport. A Pitot probe needs the local static pressure and the applicable velocity relation.'),
      t('The expression assumes steady flow. Products of mean readings in a turbulent wake omit fluctuation correlations. Significant spanwise flow, stresses, flow reversal, or pressure differences on the other boundaries require a more complete balance.')),
    s('Integrate the quantity in the law',
      t('If a probe gives representative strip values, form the integrand first, then multiply by each strip width. For point readings, compute the integrand at the stations and use an appropriate quadrature with physical spacing. State how you treated the unmeasured edges.'),
      t('When pressure has recovered, divide through by q∞c to get a section coefficient using the local velocity ratio v = u/U. The integral has dimensions of length before division by chord.',String.raw`c_d=\frac{2}{c}\int v(1-v)\,dy`),
      t('A traverse ending in nonzero deficit may miss a substantial tail. Move outward until the omitted load is small relative to the comparison uncertainty. Compare repeat traverses at two downstream stations with consistent pressure corrections.')),
    {title:'How much drag does a coarser wake survey invent?',steps:[
      {text:'A steady two-dimensional wake has fully recovered pressure. At 18 m/s upstream and density 1.25 kg/m³, two strips of widths 20 and 60 mm carry uniform downstream speeds of 10 and 16 m/s respectively. Everywhere else the flow is undisturbed. Neglect turbulent stresses and side effects.'},
      {text:'A single coarse bin would preserve the volume flow if it used the width-weighted mean. That gives 14.5 m/s. Calculate momentum drag per span both ways.',
        math:'\\begin{aligned}D\'_{\\rm strips}&=1.25[0.020(10)(8)+0.060(16)(2)]=4.40\\ \\mathrm{N/m}\\\\D\'_{\\rm coarse}&=1.25(0.080)(14.5)(3.5)=5.075\\ \\mathrm{N/m}\\end{aligned}'},
      {text:'In u(U − u), the linear contribution cancels in the subtraction. The remaining difference is density times total width times the width-weighted speed variance.',
        math:'D\'_{\\rm coarse}-D\'_{\\rm strips}=\\rho\\sum_i b_i(u_i-\\bar u)^2=0.675\\ \\mathrm{N/m}'},
      {text:'Refine the traverse where velocity changes rapidly. Matching the mass flux alone did not preserve the squared-velocity contribution.'}
    ]}
  ],
  worked:[
    ex('Test a uniform deficit','A uniform upstream flow at 20 m/s leaves a streamtube at 16 m/s across 0.10 m height. Take ρ = 1.2 kg/m³ and equal pressures. Find entering height and drag per span.',[
      t('Continuity gives H₁ = 16 × 0.10/20 = 0.080 m.'),
      t('The drag is 1.2 × 16 × (20 − 16) × 0.10 = 7.68 N/m.')],
      'Using 0.10 m on both faces would create a fictitious mass imbalance.'),
    ex('Use the actual strip widths','In a steady two-dimensional wake at U = 10 m/s and ρ = 1.0 kg/m³, a central strip 20 mm wide has u = 6 m/s. Two outer strips 30 mm wide each have u = 9 m/s. Speed elsewhere equals U. Pressure has recovered. For a 0.40 m chord, estimate drag per span and the section drag coefficient from these strip averages.',[
      t('The central contribution is 6 × 4 × 0.020 = 0.480 N/m. Each outer strip contributes 9 × 1 × 0.030 = 0.270 N/m.'),
      t('Total is 1.020 N/m. For c = 0.40 m, q∞c = 20 N/m and cd = 0.051.')],
      'Together the shallow outer deficits contribute slightly more than the deep central one.'),
    ex('Explain a changing traverse estimate','One station gives a velocity contribution of 1.8 N/m and a mean static pressure deficit of 3 Pa over 0.20 m. A second gives 2.4 N/m with fully recovered pressure. Compare them under the stated balance.',[
      t('The nearer station has a pressure contribution of 3 × 0.20 = 0.60 N/m. Its corrected value is 2.4 N/m.'),
      t('The second estimate is also 2.4 N/m. Comparing only the velocity fields would suggest a missing 0.60 N/m.')],
      'Agreement is conditional on the assumed side pressures, captured width and steadiness.')
  ],
  practice:[
    num('Air of density 1.2 kg/m³ flows at 15 m/s upstream. One downstream strip has uniform speed 10 m/s, width 0.20 m and recovered pressure. Find its drag contribution per span.','Strip contribution','N/m',12,.001,'Use the local mass flux times the velocity deficit.',[
      t('The contribution is 1.2 × 10 × (15 − 10) × 0.20 = 12 N/m.')],
      'The local speed sets the mass crossing this strip.',[[18,'Use local speed for the strip mass flux.']]),
    num('A streamtube discharges across width 0.96 m with mean streamwise speed 18 m/s. Its uniform inlet speed is 20 m/s. Find the inlet width for equal density.','Inlet width','m',.864,.0001,'Equate volume flow on the two sections.',[
      t('The inlet width is 0.96 × 18/20 = 0.864 m.')],
      'The slower downstream stream occupies a greater width.'),
    decide('The last probe on both sides of a traverse still reads below the free stream. What most directly addresses the uncertainty in captured wake width?',[
      ['Use the centerline speed for all unmeasured points.','There is no evidence that the missing profile is as deep as its center.'],['Repeat the integral with a wider traverse.','Retain local static pressure measurements as the traverse widens. Check whether the integrated deficit still changes appreciably.'],['Divide by a larger reference area.','Changing the reference cannot recover a missing force.']],1,'An integral is sensitive to its bounds as well as the value of its peak.',[
      t('Expand the sampled range and repeat the integration. Include the unresolved tail in the uncertainty budget if the traverse cannot reach undisturbed flow.')],
      'Refining only the center addresses a different error.'),
    num('The exit plane has an integrated velocity deficit contribution of 2.0 N/m. Across 0.080 m of the exit the static pressure is 5 Pa below upstream and matches it elsewhere. All other corrections vanish. Find corrected drag per span.','Corrected drag','N/m',2.4,.001,'Use the signed difference p∞ − p.',[
      t('Add 5 × 0.080 = 0.40 N/m to the velocity term. Total drag is 2.40 N/m.')],
      'A static deficit contributes a positive term.',[[1.6,'The exit static pressure is below the reference.']])
  ],
  assignment:assignment('Compare a balance with a wake rake','At U = 20 m/s, ρ = 1.20 kg/m³, estimate drag on a two-dimensional model spanning 0.60 m. Three uniform strips of widths 0.030, 0.040 and 0.030 m report speeds of 18, 15 and 18 m/s. Their static pressure deficits are 2, 5 and 2 Pa. Initially assume the exit flow outside these strips has returned to the upstream speed and static pressure. Treat the flow as uniform along the span, with negligible fluctuations and no side pressure correction. A support-corrected balance reads 4.00 ± 0.10 N with hard bounds. For this comparison initially treat the traverse as exact.',
    ['Calculate velocity and pressure contributions per unit span and compare total force with the balance interval.','Estimate the additional drag from two newly discovered outer strips, each 0.020 m wide at 19.5 m/s with recovered pressure.','Explain whether a balance zero offset is established.'],
    [t('The velocity integral is 1.2[2 × 18 × 2 × 0.030 + 15 × 5 × 0.040] = 6.192 N/m. Pressure adds 0.32 N/m. Total force is 0.60 × 6.512 = 3.9072 N, within 3.90 to 4.10 N.'),
     t('The added deficit is 1.2 × 19.5 × 0.5 × 0.040 = 0.468 N/m, adding 0.2808 N. The revised estimate is 4.188 N, or 0.088 N above the upper balance limit. If the complete traverse and model were exact, wake minus indicated balance would require a correction between +0.088 and +0.288 N. That discrepancy need not be a constant zero error. The initial assumption of complete coverage fails.'),
     t('The revised disagreement merits investigation. It cannot identify the balance zero alone. Repeat wind-off tare, compare a second traverse with an independent pressure reference and include speed uncertainty and spanwise variation before assigning an offset.')]),
  readings:[reading("Embry-Riddle · Applying conservation laws","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/applications-of-the-conservation-laws/",'Follow the momentum balance that links a velocity deficit to body drag.'),reading("NASA Glenn · Pitot-static measurements","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/pitot-static-tube-speedometer/",'Distinguish total and static channels when recovering a local speed.'),reading("Embry-Riddle · Wind tunnel testing","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/wind-tunnel-testing/",'Check the assumptions behind force and wake measurements.')]
} satisfies Week
