import figures from '../figures/aero/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Circulation and the trailing edge condition',
  question:'If many velocity fields satisfy the same impermeable boundary, what selects the lift on a sharp-edged airfoil?',
  goals:['Distinguish circulation around an excluded body from local fluid rotation.','Integrate the cylinder pressure field to obtain lift per unit span.','Explain the added condition that selects circulation for attached flow from a sharp trailing edge.'],
  needs:['Velocity potentials, line integrals and the cylinder solution.','Section force coefficients and trigonometric integration.'],workshop:'10-03',
  sections:[
    s('State the direction of the path',
      t('Let the positive x direction follow the freestream and y point up. Define Γ as the counterclockwise line integral around the body. Traverse a circle once. The distance element in the tangential direction is r dθ.',String.raw`\Gamma=\oint_C\mathbf u\cdot d\mathbf l,\qquad u_{\theta,v}=\frac{\Gamma}{2\pi r}`),
      t('A point vortex at the center of the excluded cylinder has no radial velocity. Its tangential velocity vanishes at infinity. Adding any strength to the noncirculating solution preserves the wall condition and the remote uniform stream.'),
      t('For r greater than zero, the vorticity of this added field is zero because r times tangential velocity is constant. The contour still encloses a nonzero circulation. A disk spanning the contour would pass through the excluded singularity, so it cannot serve as a regular fluid surface in Stokes’ theorem.')),
    s('Find the term that survives integration',
      t('On r = a the tangential velocity is −2U sin θ + g with g = Γ/(2πa). Pressure relative to freestream follows from Bernoulli. Lift per unit span is positive upward. The outward normal has vertical component sin θ, so inward pressure contributes −p sin θ per unit surface area. Subtracting a uniform freestream pressure leaves the net force unchanged around the closed outline.',String.raw`p-p_\infty=\tfrac12\rho[U^2-(-2U\sin\theta+g)^2],\qquad L'=-a\int_0^{2\pi}(p-p_\infty)\sin\theta\,d\theta`),
      t('Constant terms times sin θ integrate to zero. The term in sin³θ also integrates to zero. The cross term in the pressure is 2ρUg sin θ and integrates against another sine. Since sin²θ = (1 − cos 2θ)/2, its integral over a full turn is π. The leading minus sign comes from the inward pressure force.',String.raw`L'=-2\pi a\rho U g=-\rho U\Gamma,\qquad c_l=-\frac{2\Gamma}{Uc}`),
      t('This is the Kutta–Joukowski relation in our sign convention. Clockwise circulation gives upward lift. Some texts take clockwise as positive and print the opposite sign. In this ideal two-dimensional solution the streamwise pressure force still cancels.')),
    {title:'Which probe signs survive a circulation traverse?',steps:[
      {text:'A rectangular contour around a section is 0.60 m wide and 0.40 m tall. Edge-mean horizontal speeds in the rightward direction are 14 m/s along the bottom and 16 m/s along the top. The signed upward readings are −0.30 m/s on the right and +0.20 m/s on the left. Ignore measurement error.'},
      {text:'Start at the lower left and traverse counterclockwise. The bottom and right edges follow positive coordinate directions. The top and left edges run against them.',
        math:'\\Gamma=0.60(14)+0.40(-0.30)-0.60(16)-0.40(0.20)=-1.40\\ \\mathrm{m^2/s}'},
      {text:'Under the ideal attached section model, a rightward 15 m/s stream of density 1.20 kg/m³ then predicts an upward force.',
        math:'L\'=-1.20(15)(-1.40)=25.2\\ \\mathrm{N/m}'},
      {text:'Adding one uniform horizontal speed to every probe changes the two horizontal contributions equally and oppositely. Reversing the direction of traversal would reverse the integral’s sign.'}
    ]},
    s('Select one member of the family',
      t('For a sharp airfoil trailing edge, an arbitrary potential-flow circulation can demand that the fluid turn around the corner with unbounded speed. In the steady attached model the Kutta condition selects the circulation for which the flow leaves smoothly with finite speed.'),
      t('In a thin vortex sheet model the upper and lower tangential velocities meet at the trailing edge, so their jump falls to zero there. A rounded cylinder has no such special corner. Its circulation cannot be selected by simply borrowing a trailing-edge condition.'),
      t('During startup, viscous processes near the edge and a shed vortex help establish circulation around the section. The steady inviscid calculation represents the exterior flow after that transient. It cannot by itself predict the time history of the shed vorticity, skin friction or stall.'))
  ],
  worked:[
    ex('Integrate at two radii','With counterclockwise taken positive, the signed vortex contribution at r = 0.15 m is −4 m/s. Infer the circulation and the tangential velocity of this contribution at r = 0.60 m.',[
      t('Γ = 2π × 0.15 × (−4) = −1.2π m²/s.'),
      t('The radius quadruples, so the tangential contribution falls in magnitude to −1 m/s.')],
      'Multiplying by the larger circumference gives the same line integral.'),
    ex('Check a sign using pressure','For U = 10 m/s let g = −2 m/s. Calculate the signed tangential velocity components at the top and bottom of the cylinder. Which side has lower pressure?',[
      t('At the top uθ = −20 − 2 = −22 m/s. At the bottom uθ = 20 − 2 = 18 m/s.'),
      t('The speed is larger at the top. With the same stagnation pressure, the static pressure is lower there. Lift is upward.')],
      'The circulation is negative, consistent with L′ = −ρUΓ.'),
    ex('Reduce lift to circulation','A two-dimensional test returns 54 N/m upward at U = 15 m/s and density 1.20 kg/m³. Chord is 0.40 m. Infer Γ and cl.',[
      t('Using the attached inviscid relation gives Γ = −54/(1.20 × 15) = −3.0 m²/s.'),
      t('The section coefficient is −2 × (−3)/(15 × 0.40) = 1.0.')],
      'The dimensional check gives q = 135 Pa and qc = 54 N/m.')
  ],
  practice:[
    num('Use counterclockwise-positive circulation. A section has Γ = −1.50 m²/s in air of density 1.20 kg/m³ moving at 20 m/s. Find signed lift per unit span.','Section lift','N/m',36,.001,'Positive lift points upward when circulation is clockwise.',[
      t('The section lift is −1.20 × 20 × (−1.50) = 36 N/m.')],
      'The dimensions reduce to kg/s², equivalent to N/m.',[[-36,'Counterclockwise circulation is positive in this course.']]),
    num('A two-dimensional airfoil has chord 0.50 m and speed 16 m/s. With counterclockwise positive, its signed circulation is −2.4 m²/s. Use the ideal attached-flow relation to find cl.','Section coefficient','',.6,.0001,'Divide lift per span by one half of density times speed squared times chord.',[
      t('The density cancels and cl = 4.8/(16 × 0.50) = 0.60.')],
      'A change of density at fixed speed and circulation changes lift per span but leaves this coefficient unchanged.',[[.3,'The reference pressure includes a factor of one half.']]),
    decide('An attached sharp-edged airfoil calculation produces several flows that all satisfy impermeability. One predicts unbounded speed as flow turns around the trailing edge. Which additional test is appropriate?',[
      ['Choose the smallest total speed at the leading edge.','A leading-edge minimum is not the condition associated with smooth departure.'],['Require finite, smooth departure from the trailing edge.','This is the physical selection supplied by the Kutta condition in the attached-flow model.'],['Require zero tangential velocity everywhere on the surface.','An inviscid exterior model cannot in general enforce that wall condition.']],1,'Ask where the flow leaves the sharp corner.',[
      t('The wake-side departure condition selects the circulation compatible with a finite edge velocity in this model.')],
      'Extensive separated flow makes a steady attached approximation questionable.'),
    num('A clockwise vortex contributes −2 m/s tangential velocity at radius 0.30 m. With counterclockwise positive, find that contribution at 0.10 m.','Tangential component','m/s',-6,.001,'Keep the product r uθ constant.',[
      t('Use the point vortex from the lesson. Every circle around its center encloses the same circulation, so r times tangential velocity stays constant. At 0.10 m the signed contribution is −2 × 0.30/0.10 = −6 m/s.')],
      'A smaller contour needs a greater speed magnitude for the same circulation.',[[6,'Keep the clockwise direction negative.']])
  ],
  assignment:assignment('Check a circulation estimate against four probes','At radius a = 0.20 m on an ideal cylinder, four outer-flow probes report tangential components at 0°, 90°, 180° and 270°. They read −3, −27, −3 and +21 m/s. The model is uθ = −2U sin θ + g. Density is 1.20 kg/m³. Use counterclockwise positive.',
    ['Recover U and g using only the top and bottom probes. Check both remaining probes.','Report circulation and predicted lift per unit span. Compare the expected pressure halfway between the top and front with a separate tap reading of Cp = −1.80.','Identify one model limitation that a single pressure discrepancy cannot diagnose.'],
    [t('Adding the top and bottom readings gives 2g = −6. Their difference gives 4U = 48, so U = 12 m/s and g = −3 m/s. At the front and rear, sin θ = 0. Each of those two probes should therefore read g = −3 m/s as observed.'),
     t('Γ = −1.2π m²/s and lift is 17.28π ≈ 54.29 N/m. At θ = 135°, uθ = −12√2 − 3. The predicted Cp is 1 − (√2 + 0.25)² ≈ −1.770. The tap is about 0.030 lower.'),
     t('Instrument uncertainty, the angle reference, the assumed circulation field and viscous effects all deserve consideration. A single residual without its uncertainty cannot distinguish them. Collect neighboring readings and an independent force measurement.')]),
  readings:[reading("Embry-Riddle · Classic airfoil theory","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/classic-airfoil-theory/",'Look for the role of shed circulation during startup.'),reading("MIT 16.100 · Lecture 13, Kutta condition","https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/46e304e57667f872d9f40f0dd0836bd1_16100lectre13_cg.pdf",'Relate the trailing-edge condition to a specific mathematical constraint.'),reading("Embry-Riddle · Potential flow examples","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/worked-examples-potential-flows/",'Check the direction used for the vortex contribution.')]
} satisfies Week
