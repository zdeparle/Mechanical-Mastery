import figures from '../figures/heat/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Natural and mixed convection',
  question:'A cabinet fan stops. Which surfaces will still cool effectively when the only motion comes from buoyancy?',
  goals:['Form the Grashof and Rayleigh numbers using an appropriate length.','Use a vertical-plate correlation within its stated assumptions.','Screen forced and buoyant motion with a Richardson number.'],
  needs:['Density variation with temperature and gravity.','External convection and the meaning of Nu and Pr.'],workshop:'11-02',
  sections:[
    s('Find the source of motion',
      t('In a quiescent room, air warmed by a vertical surface is usually less dense than the surrounding air. At a given elevation, the ambient pressure gradient and the weight of that lighter parcel no longer balance. An upward stream develops along the wall.'),
      t('The volumetric expansion coefficient β measures the fractional density change per unit temperature rise at constant pressure, with a minus sign. For an ideal gas β = 1/T with T absolute. For small relative density variations the Boussinesq approximation retains density changes in the buoyancy term and treats density as constant elsewhere.',String.raw`\beta=-\frac{1}{\rho}\left(\frac{\partial \rho}{\partial T}\right)_p,\qquad Gr_L=\frac{g\beta|T_s-T_\infty|L^3}{\nu^2}`),
      t('Grashof number compares buoyancy with viscous effects in the natural convection scaling. Include thermal diffusion through the Rayleigh number. For an external vertical plate, L is its height along gravity.',String.raw`Ra_L=Gr_L Pr=\frac{g\beta|T_s-T_\infty|L^3}{\nu\alpha_f}`)),
    s('Estimate the exchange on one vertical face',
      t('For an isolated, isothermal vertical plate in a large still fluid, take fluid properties at the film temperature. For laminar examples here with 10⁴ ≤ RaL ≤ 10⁹ use this form of the Churchill–Chu average correlation.',String.raw`\overline{Nu}_L=0.68+\frac{0.670\,Ra_L^{1/4}}{[1+(0.492/Pr)^{9/16}]^{4/9}}`),
      t('Obtain average h from Nu times fluid conductivity divided by height. Multiply by area and the signed surface-to-air difference to get the outward heat rate. The coefficient changes with the unknown surface temperature. For a prescribed positive power, choose trial surface temperatures above ambient, update the film properties and check the Rayleigh range at each trial. Bracket a change of sign in predicted loss minus supplied power, including other losses if present.'),
      t('A horizontal surface facing upward may develop rising plumes if hot. A hot surface facing downward tends to trap warm fluid above denser fluid. Narrow enclosures, tilted plates and confined channels have other length scales and correlations.')),
    {title:'How hot is the panel before the fan starts?',steps:[
      {text:'One isothermal vertical face 0.30 m high and 0.20 m wide must convect 8 W into still air at 300 K. Neglect radiation and all other paths. Use g = 9.81 m/s², ν = 1.6 × 10⁻⁵ m²/s, Pr = 0.70 and k = 0.027 W/(m·K). Vary only the ideal-gas expansion coefficient with film temperature.'},
      {text:'Try an excess d in kelvins. Recompute the Rayleigh number, then use the laminar vertical-plate correlation above for the mean Nusselt number.',
        math:'\\beta=\\frac1{300+d/2},\\quad Ra_L=\\frac{g\\beta dL^3Pr}{\\nu^2},\\quad \\dot Q=\\overline{Nu}_L\\frac{k}{L}Ad'},
      {text:'At d = 30 and 31 K, the Rayleigh numbers are 6.90 × 10⁷ and 7.12 × 10⁷, both in range. The predicted losses of 7.69 and 8.01 W bracket the steady input.'},
      {text:'At this initial temperature a fan speed near 0.54 m/s makes buoyancy and inertia comparable. A new steady estimate needs a model for mixed flow and the actual fan direction.',
        math:'Ri=1\\quad\\Longrightarrow\\quad U=\\sqrt{g\\beta dL}'}
    ]},
    s('Decide whether an imposed flow dominates',
      t('Use the same length, properties and temperature difference for a first comparison with a forced stream of speed U. The resulting Richardson number compares the buoyant acceleration scale with inertia.',String.raw`Ri=\frac{Gr_L}{Re_L^2}=\frac{g\beta|T_s-T_\infty|L}{U^2}`),
      t('When Ri is much smaller than one, forced flow often dominates. Values near one call for a mixed-convection model. When it is much larger, buoyancy can dominate. These are scale estimates whose interpretation depends on orientation and geometry.'),
      t('The magnitude above uses an absolute temperature difference and loses direction. Record whether the imposed stream helps, opposes or crosses buoyant motion. A downward fan flow can oppose the rising layer on a hot vertical wall. Blindly adding two independent convection coefficients can count the same fluid motion twice.'))
  ],
  worked:[
    ex('Set the property temperature','A vertical cover at 340 K faces air at 300 K. Estimate β for ideal-gas air using film temperature and check the relative density-change scale.',[
      t('The film temperature is 320 K. Thermal expansion coefficient is about 1/320 = 0.003125 K⁻¹.'),
      t('The scale βΔT is 0.125. Constant-property assumptions deserve a sensitivity check for a precision estimate.')],
      'Using the numerical temperature in degrees Celsius would overstate the expansion coefficient.'),
    ex('Estimate a cabinet wall loss','A 0.20 m tall and 0.30 m wide vertical panel is 40 K above still air. Use g = 9.81 m/s², β = 1/320 K⁻¹, ν = 1.7 × 10⁻⁵ m²/s, αf = 2.4 × 10⁻⁵ m²/s and kf = 0.028 W/(m·K). Estimate convection from one isothermal face using the vertical-plate correlation.',[
      t('Pr = 0.7083 and RaL ≈ 2.404 × 10⁷. The laminar correlation gives average Nu ≈ 36.68.'),
      t('The mean coefficient is 36.68 × 0.028/0.20 = 5.135 W/(m²·K). This face convects about 12.32 W.')],
      'Surface radiation would have to be added separately in a total heat balance.'),
    ex('Change the fan speed','A vertical panel 0.20 m high is 40 K warmer than air. Use β = 1/320 K⁻¹ and g = 9.81 m/s². Compare Ri for upward air speeds of 0.50 and 2.0 m/s.',[
      t('The numerator of Ri is 9.81 × (1/320) × 40 × 0.20 = 0.24525 m²/s².'),
      t('The two values are 0.981 and 0.0613. The slower case needs a mixed-flow assessment. The faster case suggests forced convection could dominate.')],
      'Increasing speed fourfold reduces this ratio sixteenfold.')
  ],
  practice:[
    num('A vertical flow has GrL = 1.0 × 10⁷ and ReL = 10,000 on the same length. Find the Richardson number.','Richardson number','',.1,.0001,'Divide Grashof number by the square of Reynolds number.',[
      t('Ri = 10⁷/10⁸ = 0.10.')],
      'The imposed speed enters through its square.'),
    num('A 0.20 m vertical plate has average Nu = 32 based on height. Fluid conductivity is 0.030 W/(m·K). Find the matching average h.','Average h','W/(m²·K)',4.8,.005,'Use the same reference length as the given Nu.',[
      t('The mean coefficient is 32 × 0.030/0.20 = 4.8 W/(m²·K).')],
      'A plate width in place of height would change the interpretation.'),
    num('A vertical plate at 320 K faces air at 300 K. For a forced stream at 0.25 m/s, use L = 0.15 m, β = 1/300 K⁻¹ and g = 10 m/s². Find the magnitude of Ri.','Richardson number','',1.6,.001,'Compute the buoyant acceleration scale times height, then divide by speed squared.',[
      t('The numerator is 10 × (1/300) × 20 × 0.15 = 0.10 m²/s². Dividing by 0.25² gives 1.60.')],
      'Buoyancy and imposed flow merit joint consideration.',[[.4,'The denominator contains speed squared.']]),
    decide('A warm vertical plate in still air is turned horizontal with its warm face downward. What should happen to the modeling approach?',[
      ['Reuse the vertical correlation with the diagonal length.','Rotating the surface changes the orientation of buoyancy relative to it.'],['Use a length rule appropriate for a heated underside.','The new orientation can suppress buoyant transport.'],['Neglect convection on the entire lower surface.','Fluid motion can still develop around edges and with disturbances.']],1,'Identify the direction in which a heated fluid parcel tends to move.',[
      t('Heated fluid tends to rise toward this surface. The thermal layer and stability differ from those beside a vertical plate.')],
      'Keep the radiation exchange geometry consistent with the changed orientation.')
  ],
  assignment:assignment('Map a weak-fan regime','An isothermal vertical panel is 0.40 m high and 30 K above air. Use β = 1/300 K⁻¹, ν = 1.6 × 10⁻⁵ m²/s, Pr = 0.70 and g = 10 m/s². A fan can impose upward flow at 0.20, 0.60 or 2.0 m/s. For this screen flag 0.1 ≤ Ri ≤ 10 for mixed-flow analysis. Treat the endpoints as inclusive.',
    ['Compute the natural-convection Rayleigh number.','Classify the three fan settings and give the speed interval corresponding to the flagged region.','Propose a measurement to test the effect of reversing the fan at the middle setting.'],
    [t('Gr is 10 × (1/300) × 30 × 0.40³/(1.6 × 10⁻⁵)² = 2.50 × 10⁸. Thus Ra = 1.75 × 10⁸.'),
     t('Ri = 0.40/U². The three results are 10, 1.11 and 0.10. For positive U, the inclusive band 0.1 ≤ 0.40/U² ≤ 10 gives 0.04 ≤ U² ≤ 4 in m²/s². All three are flagged because speeds from 0.20 to 2.0 m/s are included.'),
     t('At matched surface and inlet temperatures, compare power needed to maintain the wall temperature in upward and downward flow. Hold radiation conditions fixed, check the actual velocity distribution and account for heat leaving through supports.')]),
  readings:[reading("CU Boulder LearnChemE · Natural convection","https://learncheme.com/quiz-yourself/interactive-self-study-modules/free-convection/free-convection-intro/",'Follow the buoyant motion and distinguish orientation-dependent temperature fields.'),reading("Lienhard and Lienhard · A Heat Transfer Textbook, third edition","https://people.sabanciuniv.edu/syesilyurt/courses/me309/ahttv124.pdf",'Use the natural convection chapter to check the vertical-plate correlation and its applicability.')]
} satisfies Week
