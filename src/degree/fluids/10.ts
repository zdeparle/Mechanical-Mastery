import figures from '../figures/fluids/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Boundary layers, separation and drag',
  question:'Two housings have the same frontal area. Why might rounding the back of one save more drive power than polishing its surface?',
  goals:['Connect the velocity deficit to displacement and momentum thickness.','Estimate a skin-friction force and distinguish local from average coefficients.','Explain separation and choose the correct reference area for drag.'],
  needs:['No slip and the Newtonian shear law.','Reynolds number, integration and dimensionless force coefficients.'],
  sections:[
    s('Account for the fluid slowed by the wall',
      t('Outside a thin boundary layer, a high-Reynolds-number flow can have weak viscous effects. Inside the layer a stationary wall enforces no slip and sharp gradients sustain shear. Let U be the local outer speed and y the outward normal coordinate.'),
      t('One convention places the layer edge where u reaches 99% of U. Integral thicknesses describe the deficit without relying on a precise edge. In a constant-density two-dimensional flow, displacement thickness measures the missing volume flow per unit width divided by U.',String.raw`\delta^*=\int_0^\infty\left(1-\frac{u}{U}\right)dy,\qquad \theta=\int_0^\infty\frac{u}{U}\left(1-\frac{u}{U}\right)dy`),
      t('Momentum thickness θ weights the speed deficit by the actual local flow. The wall itself has the greatest speed deficit but contributes no momentum flux at zero speed. For a steady two-dimensional boundary layer over an impermeable flat plate with constant U, the momentum deficit per unit width is ρU²θ. Its rate of increase with downstream distance gives the wall drag per unit area, τw = ρU² dθ/dx. A changing U adds pressure-gradient terms.')),
    {title:'Why does a wake survey weight the deficit by local speed?',steps:[
      {text:'A steady wake passes a survey plane at the undisturbed static pressure. In one 0.10 m wide strip across a span of 0.80 m, speed is uniformly 12 m/s. Elsewhere it is the upstream 16 m/s. Use density 1.25 kg/m³. Neglect side effects and turbulent stress corrections.'},
      {text:'Match the same mass flow at both cuts. The strip passes 1.20 kg/s. Upstream this streamtube needed less width because the fluid moved faster.',
        math:'b_{\\rm up}=\\frac{1.20}{1.25(0.80)(16)}=0.075\\ \\mathrm m'},
      {text:'The air loses 4 m/s of forward velocity. The resulting drag contribution is 4.8 N. At 16 m/s the corresponding tow power is 76.8 W.',
        math:'D=\\dot m(U-u)=\\rho u A(U-u)'},
      {text:'Subtracting squared velocities over the same area would give 11.2 N. That calculation admits more mass than leaves the selected streamtube. For a measured wake, repeat the matched-flow calculation on each strip.'}
    ]},
    s('Translate a local law to a total load',
      t('Use dynamic pressure q = ρU²/2. The local skin-friction coefficient is τw/q. The laminar zero-pressure-gradient flat-plate solution for a smooth surface gives the following relations away from the leading-edge singularity.',String.raw`Re_x=\frac{Ux}{\nu},\qquad C_{f,x}=\frac{0.664}{\sqrt{Re_x}},\qquad \overline C_{f,L}=\frac{1.328}{\sqrt{Re_L}}`),
      t('Integrating x to the power −1/2 from the leading edge doubles the local coefficient at the trailing edge to give the length average. Multiply the average coefficient by dynamic pressure and the wetted area of the modeled face.'),
      t('Transition depends on surface condition, disturbances and pressure gradient. A turbulent layer can have greater wall friction and a fuller near-wall velocity profile. A single Reynolds-number cutoff is a screening assumption.')),
    s('Check for pressure drag',
      t('An outer flow slowing along a surface can impose an adverse pressure gradient, dp/dx positive. Fluid close to the wall may lack enough momentum to continue downstream. In steady two-dimensional separation the wall gradient passes through zero and near-wall flow can reverse.'),
      t('A broad wake often accompanies low pressure on the rear surface. Streamlining can reduce the net pressure force even when it adds wetted area. Body drag coefficients ordinarily combine skin friction and pressure drag.',String.raw`D=C_D\frac{\rho U^2}{2}A_{\rm ref},\qquad P_{\rm tow}=DU`),
      t('Use the reference area specified with the coefficient. A housing may use frontal area and a wing planform area. Do not add a separate skin-friction estimate to an already measured total drag coefficient.'))
  ],
  worked:[
    ex('Integrate a simple profile','Approximate u/U as y/δ between wall and δ, and one above that. Find both integral thicknesses.',[
      t('With s = y/δ the displacement integral is δ times the area under 1 − s on [0,1], giving δ/2.'),
      t('Momentum thickness is δ times the integral of s − s², giving δ/6.')],
      'For this assumed profile the shape factor δ*/θ is 3.'),
    ex('Estimate one face of a plate','A smooth 0.40 m by 0.50 m plate lies along an 8 m/s stream. Estimate skin-friction drag on one face, neglecting edge effects. Length along flow is 0.40 m. Use ρ = 1.20 kg/m³ and ν = 1.6 × 10⁻⁵ m²/s. Assume a laminar layer and uniform outer speed.',[
      t('The trailing Reynolds number is 200,000. The average coefficient is 1.328/√200000 ≈ 0.002970.'),
      t('Dynamic pressure is 38.4 Pa. One face contributes 0.002970 × 38.4 × 0.20 ≈ 0.0228 N.')],
      'An identical second exposed face would contribute an equal amount under the same conditions.'),
    ex('Compare two fairings','A housing with reference area 0.040 m² changes measured total Cd from 0.90 to 0.55. Speed is 20 m/s and air density is 1.2 kg/m³. Find the saved tow power.',[
      t('The force reduction is 0.35 × (0.5 × 1.2 × 20²) × 0.040 = 3.36 N.'),
      t('Mechanical tow power drops by 3.36 × 20 = 67.2 W.')],
      'The result applies to this speed and test condition. A new Reynolds number may change both coefficients.')
  ],
  practice:[
    num('A body has measured drag 12 N, reference area 0.20 m² and speed 15 m/s in fluid of density 4/3 kg/m³. Find its drag coefficient.','Drag coefficient','',.4,.001,'Divide force by dynamic pressure times reference area.',[
      t('Dynamic pressure is 150 Pa. Thus Cd = 12/(150 × 0.20) = 0.40.')],
      'The units of pressure times area cancel the force units.',[[.2,'Dynamic pressure includes a factor of one half.']]),
    num('A piecewise linear speed profile rises from zero to the outer speed over 10 mm, then remains uniform. Find its displacement thickness.','Displacement thickness','mm',5,.002,'Integrate the area of the normalized velocity deficit.',[
      t('The deficit triangle has base 10 mm and height one, so its area is 5 mm.')],
      'The momentum thickness would be only 10/6 mm.'),
    num('A modeled face has average friction coefficient 0.004, wetted area 1.5 m² and uniform external dynamic pressure 2.0 kPa. Find skin-friction drag on that face.','Friction drag','N',12,.01,'Use the wetted area of the requested face once.',[
      t('The average wall stress is 0.004 × 2000 = 8 Pa. Force is 8 × 1.5 = 12 N.')],
      'This calculation excludes any pressure drag.'),
    decide('A body has a large low-pressure wake. A modification increases measured wall friction slightly but delays separation. Can its total drag fall?',[
      ['No, since drag comes entirely from wall shear.','Pressure tractions can supply much of the net drag.'],['Yes, if pressure drag falls more than shear rises.','A narrower wake can accompany better pressure recovery.'],['Yes, whenever wall shear increases.','The pressure response and area both matter.']],1,'Resolve the surface traction into pressure and viscous contributions.',[
      t('The signed streamwise contributions add. Increasing one while decreasing the other leaves a comparison of magnitudes.')],
      'Use a force balance or a measured wake survey to test the net result.')
  ],
  assignment:assignment('Infer a drag change from a wake','Far upstream of a small body U = 10 m/s and ρ = 1.2 kg/m³. A downstream survey reaches the same static pressure as upstream. Assume a two-dimensional steady incompressible wake uniform over a span of 0.50 m, negligible side effects and negligible turbulent stress corrections. Four adjacent 0.020 m wide strips have mean speeds 9, 7, 7 and 9 m/s. Treat speed as uniform in each strip and equal to U outside. Use D = ρ times the integral of u(U − u) over the wake.',
    ['Estimate the drag and the corresponding tow power.','Repeat if a fairing changes the speeds to 9.5, 8, 8 and 9.5 m/s.','Explain why measuring only the center speed would weaken the comparison.'],
    [t('Each strip has area 0.010 m². It carries mass at rate ρuA, with speed deficit U − u relative to the matched upstream streamtube. Multiplying the two gives the strip contribution to momentum loss under the stated pressure and stress assumptions. The first sum of u(U − u) is 9 + 21 + 21 + 9 = 60 m²/s². Drag is 1.2 × 0.010 × 60 = 0.720 N and power is 7.20 W.'),
     t('The second sum is 4.75 + 16 + 16 + 4.75 = 41.5 m²/s². Drag is 0.498 N and power is 4.98 W.'),
     t('A smaller central deficit could accompany a wider wake. Survey its full width and check the static-pressure assumption on both runs. Include an uncertainty estimate before reporting a small force difference.')]),
  readings:[reading("Purdue ME 309 · Boundary Layers · Boundary Layer Thicknesses","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/BoundaryLayer_Thicknesses_Reading.pdf",'Compare the edge convention with the two integral thicknesses.'),reading("Purdue ME 309 · Boundary Layers · Laminar Boundary Layers","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/BoundaryLayer_LaminarBL_Reading.pdf",'Identify the local and average laminar plate coefficients.'),reading("Purdue ME 309 · Boundary Layers · Pressure Gradient Effects","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/BoundaryLayer_PressureGradientEffects_Reading.pdf",'Follow a boundary layer into an adverse pressure gradient.'),reading("Purdue ME 309 · Lift and Drag","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/LiftAndDrag_Reading.pdf",'Compare the chosen force and area conventions.')]
} satisfies Week
