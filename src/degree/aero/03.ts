import figures from '../figures/aero/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Pressure taps and airfoil loads',
  question:'A pressure survey and a balance agree on lift. How much confidence should that give you in the pitching moment?',
  goals:['Convert surface pressures to a signed pressure coefficient.','Integrate a nonuniform pressure survey for force and moment.','Explain which contributions to drag an array of pressure taps misses.'],
  needs:['Numerical quadrature and first moments.','Chord and wind axes, pressure references and dynamic pressure.'],workshop:'10-01',
  sections:[
    s('Keep the lower and upper surfaces distinct',
      t('A surface tap samples local static pressure. Reference every tap to the same undisturbed static pressure p∞ and dynamic pressure q∞. A negative pressure coefficient means pressure below the reference. Absolute pressure can remain positive throughout.',String.raw`C_p=\frac{p-p_\infty}{q_\infty},\qquad \Delta C_p=C_{p,\rm lower}-C_{p,\rm upper}`),
      t('For steady incompressible flow along an outer streamline with negligible total pressure loss and elevation change, Bernoulli gives Cp = 1 − (Ue/U∞)². The speed Ue is just outside the boundary layer. Gas at a stationary wall satisfies no slip. Using an outer speed with the tap pressure assumes the static pressure changes negligibly across the boundary layer. Substituting zero wall speed would incorrectly predict Cp = 1 everywhere.'),
      t('Read upper and lower values at the same chord fraction ξ = x/c. When taps are offset, interpolate each surface onto a common grid or integrate the two surfaces separately. Check that any extrapolation to the leading edge is defensible.')),
    s('Integrate the projected pressure force',
      t('Pressure acts into the surface. The normal-to-chord component of pressure on a curved strip of unit span uses the projected width dx. For an airfoil described by single-valued upper and lower surfaces, the pressure contribution to section normal force is',String.raw`N'_p=\int_0^c(p_l-p_u)\,dx,\qquad c_{n,p}=\frac{N'_p}{q_\infty c}=\int_0^1\Delta C_p\,d\xi`),
      t('In a thin-section approximation place this load on the chord. For a moment reference at ξr use nose-up positive. A positive load aft of the point contributes a negative moment.',String.raw`c_{m,r}\simeq-\int_0^1(\xi-\xi_r)\,\Delta C_p\,d\xi`),
      t('For a thicker body include the moment of chordwise pressure components acting away from the chord. Integrating the pressure vector around the complete outline captures pressure drag. Surface shear requires its own measurement or model.')),
    s('State what the samples represent',
      t('For taps at panel boundaries, assume a linear load from d₀ to d₁ over panel width h in ξ. Its contribution to normal coefficient is the trapezoid area. Set z = (ξ − ξ₀)/h. The linear load becomes d₀(1 − z) + d₁z. For the first moment multiply by ξ₀ + hz and integrate with dξ = h dz from z = 0 to 1. The two weights on h² are the integrals of z(1 − z) and z², namely 1/6 and 1/3.',String.raw`A=\tfrac{h}{2}(d_0+d_1),\qquad B=\xi_0 A+\frac{h^2}{6}(d_0+2d_1)`),
      t('Sum A for the force and −B + ξr A for the moment. For unequal endpoint loads, the product ξd is quadratic on that panel. Applying a trapezoid to its endpoint values changes the panel moment. Errors on different panels can cancel. If instead the data specify uniform panel loads, put each resultant at its panel midpoint.'),
      t('Taps are often closer together near a steep pressure variation. Averaging all readings equally would then give that short region too much weight. Compare your integral with an independent balance and repeat the calculation with a refined pressure distribution.')),
    {title:'Can the pressure center lie ahead of the leading edge?',steps:[
      {text:'A thin 0.25 m chord has a uniform lower-minus-upper pressure coefficient of +0.90 over its front 40% and −0.40 over the rest. Take dynamic pressure 400 Pa. Keep only pressure forces normal to the chord and use positive nose-up moment.'},
      {text:'The signed contributions to the normal coefficient are +0.36 and −0.24, acting at 0.20 and 0.70 chord respectively. Retain both signs when forming their first moment.',
        math:'c_n=0.12,\\qquad c_{m,\\rm LE}=-[0.36(0.20)-0.24(0.70)]=+0.096'},
      {text:'To replace that pair by a single upward force, its lever arm must produce the same nose-up moment.',
        math:'\\frac{x_{\\rm cp}}c=-\\frac{c_{m,\\rm LE}}{c_n}=-0.80'},
      {text:'An upward 12 N per meter of span acting 0.20 m ahead reproduces the moment. The equivalent line of action can leave the chord when panel loads oppose one another.'}
    ]}
  ],
  worked:[
    ex('Decode a negative reading','Static pressure at an upper tap is 450 Pa below the reference. Dynamic pressure is 300 Pa. Find Cp and estimate the local outer speed ratio with lossless Bernoulli.',[
      t('The pressure coefficient is −450/300 = −1.50.'),
      t('The implied outer speed ratio is √(1 − Cp) = √2.5 ≈ 1.58.')],
      'A faster outer flow corresponds to reduced static pressure in this model.'),
    ex('Integrate unequal panels','At ξ = 0, 0.20 and 1, the lower-minus-upper pressure coefficients are 0, 1.5 and 0. Assume linear variation between taps. Find the normal coefficient and center of pressure in the thin-section model.',[
      t('Area contributions are 0.15 and 0.60, giving cn = 0.75. The triangular centroids lie at ξ = 0.13333 and 0.46667.'),
      t('First moment is 0.15 × 0.13333 + 0.60 × 0.46667 = 0.30. The resultant acts at 0.30/0.75 = 0.40 chord.')],
      'A single triangle has centroid at the mean of the three vertex coordinates, (0 + 0.20 + 1)/3.'),
    ex('Decide what the taps can establish','At zero angle, a pressure survey gives cn = 0.80 over a 0.30 m chord at 250 Pa dynamic pressure. A balance reads 61 N/m lift and 2 N/m drag. What comparison is available?',[
      t('The predicted pressure lift is 0.80 × 250 × 0.30 = 60 N/m. The balance difference is 1 N/m.'),
      t('The one-dimensional pressure difference gives no complete axial-force estimate. It cannot verify the measured drag.')],
      'Even the lift discrepancy needs uncertainty estimates and an accounting of spanwise variation.')
  ],
  practice:[
    num('A tap reads 200 Pa below freestream static pressure. Dynamic pressure is 250 Pa. Find its signed pressure coefficient.','Pressure coefficient','',-.8,.0001,'Subtract the reference pressure from the tap pressure.',[
      t('The signed difference is −200 Pa. Divide by 250 Pa to get −0.80.')],
      'The sign refers to a pressure difference.',[[.8,'A tap below reference has a negative coefficient.']]),
    num('Two uniform panels occupy the front quarter and rear three quarters of a chord. Their lower-minus-upper pressure coefficients are 1.5 and 0.50 respectively. Find the normal pressure coefficient.','Normal coefficient','',.75,.0001,'Weight each coefficient by its own fractional width.',[
      t('The area is 0.25 × 1.5 + 0.75 × 0.50 = 0.75.')],
      'Each panel contributes exactly half the resultant.',[[1,'Equal weighting assigns the long panel too little area.']]),
    num('In a thin-section model two normal coefficient contributions are 0.4 at 0.125 chord and 0.2 at 0.625 chord. With nose-up positive, find the leading-edge moment coefficient.','Moment coefficient','',-.175,.0001,'Each positive load aft of the leading edge is nose-down.',[
      t('Moment coefficient is −0.4 × 0.125 − 0.2 × 0.625 = −0.175.')],
      'Dividing the first moment by normal coefficient would instead locate the resultant.',[[.175,'Apply the nose-up sign convention.']]),
    decide('Two pressure profiles have equal ΔCp integrals. One shifts positive upward load aft with no other change. With nose-up moment positive, what does the thin-section model predict?',[
      ['An unchanged leading-edge moment.','Equal total force need not have the same lever arm.'],['A more positive leading-edge moment.','Positive load farther aft tends to lift the tail.'],['A more negative leading-edge moment.','The positive first moment of the load increases, making the nose-up moment more negative.']],2,'Compare the first moments of the areas.',[
      t('Moving a positive area A through a positive distance Δξ changes the moment coefficient by −A Δξ.')],
      'A total-force check alone cannot validate the location of the load.')
  ],
  assignment:assignment('Find the quadrature error','The synthetic lower-minus-upper pressure coefficient difference ΔCp rises linearly from 0 at the leading edge to 1.2 at ξ = 0.25 and then falls linearly to zero at the trailing edge. Work in the thin-section model at zero incidence. The chord is 0.40 m and dynamic pressure is 300 Pa.',
    ['Calculate the pressure lift per span, leading-edge moment coefficient and quarter-chord moment coefficient.','Compare the first moment with trapezoidal integration of ξΔCp at the three taps.','Give a hand check and explain what a further tap could reveal about a real survey.'],
    [t('The triangular area is 0.60 so lift is 0.60 × 300 × 0.40 = 72 N/m. Its centroid lies at (0 + 0.25 + 1)/3 = 5/12 chord. Leading-edge moment coefficient is −0.25 and quarter-chord value is −0.10.'),
     t('The sampled products are 0, 0.30 and 0. Trapezoids under that product give 0.15 and hence an erroneous leading-edge value of −0.15. The product has curvature even though each load segment is linear.'),
     t('Check the quarter-chord value directly from −0.60(5/12 − 1/4). At ξ = 0.625 a pair of upper and lower taps should yield ΔCp = 0.60, corresponding to a 180 Pa pressure difference under this model. A differing observation would challenge the linear interpolation assumption as well.')]),
  readings:[reading("NASA Glenn · Bernoulli’s equation","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/bernoullis-equation/",'Identify the assumptions behind the outer pressure-speed relation.'),reading("Virginia Tech AOE 3054 · Flow past a cylinder","https://borgoltz.aoe.vt.edu/aoe3054/manual/expt3/text.html",'Examine how pressure taps are distributed around a curved body.'),reading("Embry-Riddle · Wind tunnel testing","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/wind-tunnel-testing/",'Compare pressure integration with balance measurements.')]
} satisfies Week
