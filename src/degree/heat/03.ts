import figures from '../figures/heat/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Heat generation and finite differences',
  question:'The two faces of an electrical heater are held at acceptable temperatures. How hot can the material become between them?',
  goals:['Derive the conduction equation from energy conservation.','Locate an interior maximum when energy is generated throughout a slab.','Build and test an energy-conserving finite-difference equation for a steady node.'],
  needs:['Fourier’s law, a local energy balance and boundary conditions.','Second derivatives and centered finite differences.'],workshop:'11-01',
  onPaper: {
    after:"Use symmetry to locate the hottest plane",
    title:"Which conductivity belongs in the center temperature?",
    ask:"A symmetric slab has half-thickness 10.0 mm and steady uniform generation of 1.56 MW/m³. Both faces stay at 40 °C. The conductivity is k = k₀(1 + βθ), with θ the local rise above the faces in kelvins, k₀ = 2.00 W/(m·K) and β = 0.0200 K⁻¹. Does the one-dimensional model keep the center at or below 75 °C? Compare with using the face conductivity everywhere.",
    steps:[
      {text:"Let x run outward from the center. The heat flux through x equals the generation between 0 and x per unit area. This balance holds even though conductivity varies.",
        math:"-k(\\theta)\\frac{d\\theta}{dx}=\\dot q'''x"},
      {text:"Separate the variables and integrate from center to face. Conductivity stays inside the temperature integral.",
        math:"\\int_0^{\\theta_c}(1+\\beta\\theta)\\,d\\theta=\\frac{\\dot q'''L^2}{2k_0}=39.0\\ \\mathrm K"},
      {text:"The positive root gives a 30 K rise and a center at 70 °C. The specified model passes. Using the face value throughout predicts 79 °C and would reject the slab.",
        math:"\\theta_c+\\tfrac12\\beta\\theta_c^2=39.0\\ \\mathrm K"},
    ],
    verify:"Conductivity rises from 2.00 to 3.20 W/(m·K). The average over that temperature interval is 2.60 W/(m·K). Multiplying by 30 K gives the same integral as 2.00 times 39 K.",
  },
  sections:[
    s('Keep the generated heat in the balance',
      t('Consider a fixed slice of solid with constant cross section A. Subtract conductive heat leaving at x + dx from that entering at x, add heat generated within A dx and equate the result to the rate of sensible energy storage. Substitute Fourier’s law and divide by volume.',String.raw`\rho c\,\partial_t T=\partial_x(k\,\partial_x T)+\dot q'''`),
      t('For constant positive k at steady state this becomes T″ = −q‴/k. Positive uniform generation makes the temperature field concave downward. A linear interpolation between the boundary temperatures misses heat generated between the faces.'),
      t('When k varies, keep it inside the derivative. Across a perfect interface with negligible storage and no surface source, temperature and normal heat flux are continuous when the same normal direction is used on both sides. If each body uses its own outward normal, the two signed normal fluxes sum to zero. Different conductivities can produce different temperature slopes.')),
    s('Use symmetry to locate the hottest plane',
      t('A slab spans −L to L, has uniform generation and constant conductivity, and both faces are held at Ts. Symmetry imposes zero slope at the center. Integrate the steady equation twice and use the face temperature to fix the constant.',String.raw`T(x)=T_s+\frac{\dot q'''}{2k}(L^2-x^2),\qquad T_{\max}-T_s=\frac{\dot q''' L^2}{2k}`),
      t('At x = L the outward flux is q‴L. This equals heat generation in the adjacent half-slab per unit face area. With convection to identical environments on both sides, the additional surface rise is q‴L/h.'),
      t('The length in this solution is half the full thickness. If the two boundary conditions differ, the maximum may move. Solve for the stationary point and compare it with both endpoints.')),
    s('Build a nodal equation from the heat paths',
      t('Take nodes separated by a distance Δx, with an interior control volume extending halfway to either neighbor. At steady state the two inward conductive rates and the generated power sum to zero. Each neighbor contributes kA times its temperature excess over the node, divided by Δx. The source contributes q‴ A Δx. Dividing through by kA/Δx explains why the source term contains Δx². For constant k and A this gives a simple update.',String.raw`T_i=\frac{T_{i-1}+T_{i+1}}{2}+\frac{\dot q'''(\Delta x)^2}{2k}`),
      t('For a square grid in a uniform two-dimensional plate the interior node averages its four neighbors and adds q‴Δx²/(4k). Near a boundary derive the balance again using the actual cell volume and exposed area.'),
      t('Inspect the global heat balance and compare a refined grid. A small algebraic residual checks whether the discrete equations were solved. It says less about an omitted heat source or a boundary placed at the wrong location.')),
    {title:'Where does the heat in a boundary half-cell go?',steps:[
      {text:'A 20 mm slab generates 200,000 W/m³ at steady state. Its left face is insulated. Its right face sees air at 20 °C with h = 100 W/(m²·K). Use k = 2 W/(m·K) and nodes at 0, 10 and 20 mm. Analyze one square meter of the wide slab.'},
      {text:'Each boundary node owns half an interval. Source powers are 1000, 2000 and 1000 W. With no left loss, the first link carries 1000 W rightward and the second carries 3000 W.',
        math:'G=\\frac{kA}{\\Delta x}=200\\ \\mathrm{W/K}'},
      {text:'The last half-cell adds another 1000 W before convection. Start at the air and work back through the two links.',
        math:'\\begin{aligned}T_2&=20+4000/100=60\\,^\\circ\\mathrm C\\\\T_1&=60+3000/200=75\\,^\\circ\\mathrm C\\\\T_0&=75+1000/200=80\\,^\\circ\\mathrm C\\end{aligned}'},
      {text:'The last temperature difference predicts 3000 W at the link midpoint. Calling it the surface heat rate would omit the last half-cell’s generation.'}
    ]}
  ],
  worked:[
    ex('Find the buried maximum','A 20 mm thick symmetric plate has k = 5 W/(m·K), uniform generation 1.0 × 10⁶ W/m³ and both faces held at 40 °C. Find center temperature.',[
      t('Half-thickness is 0.010 m. The rise is 10⁶ × 0.010²/(2 × 5) = 10 K.'),
      t('The center reaches 50 °C. Each face carries 10,000 W/m² outward.')],
      'Both faces together remove the generation 10⁶ × 0.020 W per square metre of plan area.'),
    ex('Replace a fixed face by convection','A 20 mm plate with k = 5 W/(m·K) generates 1.0 × 10⁶ W/m³ uniformly at steady state. Each face now sees 20 °C air with h = 250 W/(m²·K). Find the face and center temperatures.',[
      t('The heat leaving one face remains 10,000 W/m². Convection requires a 40 K surface rise.'),
      t('Each surface reaches 60 °C. The same 10 K internal rise places the center at 70 °C.')],
      'Better conduction lowers the center-to-face drop. Better surface cooling lowers both temperatures.'),
    ex('Move the maximum','A slab extends from x = 0 to 0.020 m. The end temperatures are 20 and 30 °C. Uniform generation gives q‴/k = 100,000 K/m². Find the hottest position.',[
      t('Using x in metres, T = 20 + Cx − 50,000x² in degrees Celsius. At x = 0.020 the quadratic term is −20, so C = 1500 K/m.'),
      t('The derivative is zero at x = 1500/100,000 = 0.015 m. The temperature there is 31.25 °C.')],
      'The stationary point is inside the domain and hotter than either endpoint.')
  ],
  practice:[
    num('A symmetric slab has half-thickness 0.020 m, generation 500,000 W/m³ and k = 5 W/(m·K). Both surfaces have the same fixed temperature. Find the center-to-face temperature rise.','Rise','ΔK',20,.01,'Use the supplied half-thickness directly.',[
      t('In the steady one-dimensional slab, symmetry puts zero flux at the center. Integrating the outward heat flux divided by conductivity from the center to one face gives a temperature rise of 500000 × 0.020²/(2 × 5) = 20 K.')],
      'The rise scales with the square of the distance to a face.',[[80,'The length in the center-rise expression is half the total thickness.']]),
    num('A uniformly generating slab is 16 mm thick and cooled symmetrically at steady state. It generates 1.0 × 10⁶ W/m³. Find outward flux on one face.','Flux','kW/m²',8,.002,'Each face removes heat generated in one half of the slab.',[
      t('One half is 0.008 m thick. The rate per area is 8000 W/m², or 8 kW/m².')],
      'Twice this flux accounts for the full thickness.',[[16,'That combines the two faces.']]),
    num('An interior node on a uniform one-dimensional grid has neighbors at 60 and 80 °C. The spacing is 0.010 m, k = 10 W/(m·K) and generation is 1.0 × 10⁶ W/m³. Find its steady temperature.','Temperature','°C',75,.01,'Add the positive source correction to the neighbor average.',[
      t('The average is 70 °C. The source contribution is 10⁶ × 0.010²/(2 × 10) = 5 K. The result is 75 °C.')],
      'The local second difference is negative as required.',[[70,'The neighbor average alone solves the equation without generation.']]),
    decide('Heat flows steadily across a perfect plane contact with no surface generation. Conductivity doubles across the interface. What happens to the magnitude of the nonzero normal temperature gradient?',[
      ['It doubles.','This would quadruple the heat flux.'],['It halves.','The product k times gradient magnitude must stay constant.'],['It stays fixed.','A continuous field can have unequal slopes on either side.']],1,'Set the normal Fourier fluxes equal.',[
      t('At equal flux magnitude, the temperature gradient is inversely proportional to conductivity.')],
      'A contact resistance would add a temperature jump to this picture.')
  ],
  assignment:assignment('Verify a three-cell heater calculation','A uniform slab is 30 mm thick. Its faces at x = 0 and x = 30 mm are held at 40 °C. It generates 400,000 W/m³ and has k = 4 W/(m·K). Use three equal 10 mm intervals with two unknown interior node temperatures. Assume steady one-dimensional conduction.',
    ['Write and solve both interior equations.','Compare the warmest node with the exact center temperature. Explain the difference.','Check the surface heat flux using the analytical gradient and compare it with a one-interval difference at a face.'],
    [t('The source correction at each interior node is 400,000 × 0.010²/(2 × 4) = 5 K. Thus 2T₁ − T₂ = 50 and 2T₂ − T₁ = 50 in Celsius. Both nodes are at 50 °C.'),
     t('The exact peak at 15 mm is 40 + 400,000 × 0.015²/8 = 51.25 °C. The nodal values are exact for this quadratic, but neither node lies at the maximum.'),
     t('Each face removes 400,000 × 0.015 = 6000 W/m². The adjacent secant gives only 4 × 10/0.010 = 4000 W/m². It represents the slope at 5 mm from the face. The missing generation per unit area is 400,000 × 0.005 = 2,000 W/m² in the outer half-cell. Adding it to 4,000 W/m² recovers the surface flux of 6,000 W/m².')]),
  readings:[reading("MIT Unified Engineering · 18.1 Temperature Distributions in the Presence of Heat Sources","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node127.html",'Use curvature and symmetry to check an internal heat-source solution.'),reading("MIT Unified Engineering · 16.2 Introduction to Conduction","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node116.html",'Track which direction the conductive rate takes at each face.')]
} satisfies Week
