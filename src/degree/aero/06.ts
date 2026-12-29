import figures from '../figures/aero/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Thin airfoil theory and pitching moment',
  question:'How can a cambered airfoil produce lift at zero geometric angle and still have a nose-down pitching moment?',
  goals:['Use a vortex sheet to represent the effect of a thin camber line.','Calculate the zero-lift angle and quarter-chord moment from a prescribed shape.','Test the range over which a theoretical lift slope describes a section.'],
  needs:['Circulation and smooth flow departure at a sharp trailing edge.','Trigonometric integrals, orthogonality and angles in radians.'],workshop:'10-03',
  sections:[
    s('Replace thickness with a camber line',
      t('Consider a two-dimensional airfoil with small thickness, small camber-line slopes and small incidence. Assume steady incompressible attached flow. Place a distribution of vortices along the chord. Choose its strength so the mean flow is tangent to the camber line to first order.'),
      t('Let x increase from the leading edge and z be positive upward. Write the camber slope as m = dz/dx. A cosine change of coordinates places points close to both ends of the chord. This θ labels a chord station, unlike the polar angle on a cylinder.',String.raw`\xi=\frac{x}{c}=\frac{1-\cos\theta}{2},\qquad 0<\theta<\pi`),
      t('Define positive sheet strength as the excess upper velocity over lower velocity in the chord direction. Its integral is minus the counterclockwise circulation used last week. For the thin section the first-order pressure difference is proportional to this jump.',String.raw`\gamma=2U\left[A_0\frac{1+\cos\theta}{\sin\theta}+\sum_{n=1}^\infty A_n\sin n\theta\right],\qquad \Delta C_p\simeq\frac{2\gamma}{U}`)),
    s('Read the loading from the slope',
      t('At the trailing edge, each sine vanishes and (1 + cos θ)/sin θ = cot(θ/2) tends to zero. At the leading edge the same ratio diverges, but multiplication by dξ introduces sin θ and keeps the load integral finite. In the linear tangency solution, projection onto the constant and cosine modes supplies these coefficients. Evaluate the slope at the mapped chord coordinate and measure α in radians.',String.raw`A_0=\alpha-\frac{1}{\pi}\int_0^\pi m\,d\theta,\qquad A_n=\frac{2}{\pi}\int_0^\pi m\cos(n\theta)\,d\theta\quad(n\ge1)`),
      t('Integrate the pressure jump using dξ = sin θ dθ/2. The first term gives 2πA₀. In the sum only sin θ has a nonzero integral against sin θ. This leaves the familiar two-dimensional slope.',String.raw`c_l=2\pi(A_0+A_1/2)=2\pi(\alpha-\alpha_{L=0}),\qquad \alpha_{L=0}=\frac{1}{\pi}\int_0^\pi m(1-\cos\theta)\,d\theta`),
      t('When m is zero the section is symmetric and the zero-lift angle is zero. The leading-edge singularity of the ideal velocity is integrable. Do not interpret its local value as a finite pressure prediction for a rounded nose.')),
    s('Separate moment from lift',
      t('For nose-up positive moment multiply the pressure jump by −(ξ − 1/4) before integration. Write the weight as ½ cos θ − ¼. The A₀ integrand is proportional to (½ cos θ − ¼)(1 + cos θ), whose integral is zero since the average of cos²θ is ½. In the remaining terms, 2 sin θ cos θ = sin 2θ selects A₂ while the constant part selects A₁.',String.raw`c_{m,c/4}=\frac{\pi}{4}(A_2-A_1),\qquad c_{m,{\rm LE}}=c_{m,c/4}-\tfrac14 c_l`),
      t('The ideal aerodynamic center is the point where moment does not change with angle in this approximation. The center of pressure is the point where the moment itself vanishes. These points generally differ for a cambered section.'),
      t('Thin airfoil theory gives a useful lift slope and loading trend. It supplies no viscous profile drag or stall angle. A finite wing also changes the effective incidence through its induced velocity. Compare to a section measurement in the attached regime first.')),
    {title:'Can matching lift conceal a pitching-moment change?',steps:[
      {text:'Compare two thin-section camber slopes in the mapped chord coordinate. Assume small angles, two-dimensional attached flow and positive nose-up moment. Both slopes integrate to zero height change over the chord using the weight sin θ/2.',
        math:'\\begin{aligned}m_a&=0.040\\cos\\theta\\\\m_b&=0.010+0.060\\cos\\theta+0.030\\cos2\\theta\\end{aligned}'},
      {text:'Read the cosine coefficients by orthogonality. Section b loses 0.010 in A₀, offset exactly by an increase of 0.010 in A₁/2.',
        math:'A_0+A_1/2=\\alpha+0.020\\quad\\text{for either section}'},
      {text:'At zero incidence both predict lift coefficient 0.126. The second harmonic contributes to the quarter-chord moment, so a balance measuring that moment could distinguish them.',
        math:'c_{m,a}=\\frac{\\pi}{4}(0-0.040)\\approx-0.0314,\\qquad c_{m,b}=\\frac{\\pi}{4}(0.030-0.060)\\approx-0.0236'},
      {text:'At this incidence the second section needs less opposing nose-up torque to hold the same angle about the quarter chord.'}
    ]}
  ],
  worked:[
    ex('Check the angular unit','For a symmetric section at 3° incidence, find the predicted section lift coefficient and compare it to a calculation that uses degrees directly.',[
      t('Three degrees is π/60 rad. Multiply by 2π to obtain π²/30 ≈ 0.329.'),
      t('Using 3 as a radian measure gives 18.85, too large by 180/π.')],
      'The slope per degree is 2π²/180 ≈ 0.1097.'),
    ex('Integrate a parabolic camber line','Let z/c = 4fξ(1 − ξ), with f = 0.020. Obtain the first two cosine coefficients, the zero-lift angle and quarter-chord moment.',[
      t('The slope is 4f(1 − 2ξ) = 4f cos θ. Its average in θ is zero. For A₁ the integral is 4f times the integral of cos²θ, or 4fπ/2. Multiplying by 2/π gives A₁ = 4f = 0.080. The product cos θ cos 2θ has zero integral, giving A₂ = 0.'),
      t('With A₀ = α the zero-lift angle is −0.040 rad or about −2.29°. Quarter-chord moment coefficient is −0.020π ≈ −0.0628.')],
      'At α = 0 the lift coefficient is 0.080π ≈ 0.251, positive on a geometrically level chord.'),
    ex('Track a moving center of pressure','A section has cm,c/4 = −0.050 at two small angles. Lift coefficients are 0.40 and 0.80. Approximate normal coefficient by lift coefficient.',[
      t('Set the shifted moment to zero. The required position is xcp/c = 0.25 − cm,c/4/cl.'),
      t('The two fractions are 0.375 and 0.3125. The resultant moves forward toward quarter chord as lift rises.')],
      'The constant quarter-chord moment is compatible with a moving center of pressure.')
  ],
  practice:[
    num('A two-dimensional thin section has zero-lift angle −2° and operates at +3°. Using the ideal attached slope, find cl.','Lift coefficient','',.5483113556160755,.0001,'Convert the five-degree difference to radians.',[
      t('The angle above zero lift is 5π/180 rad. Multiply by 2π to obtain π²/18 ≈ 0.54831.')],
      'The difference is greater than the geometric angle alone.',[[.3289868134,'Include the negative zero-lift angle.']]),
    num('A linearized solution gives A₀ = α and A₁ = 0.12. At what angle in radians does lift vanish?','Zero-lift angle','rad',-.06,.00001,'Set A₀ + A₁/2 to zero.',[
      t('The condition is α + 0.060 = 0. Therefore α = −0.060 rad.')],
      'A positive camber contribution needs a negative angle to cancel it.',[[.06,'A positive angle would add lift.']]),
    num('For A₁ = 0.080 and A₂ = 0.020 find the nose-up quarter-chord moment coefficient.','Moment coefficient','',-.047123889803846894,.00001,'Take A₂ minus A₁ before applying π/4.',[
      t('The difference is −0.060. Multiplication by π/4 gives −0.047124.')],
      'No incidence term remains at quarter chord.',[[.04712389,'The ordering of the two coefficients sets the sign.']]),
    decide('At one incidence a thin section has zero normal force and a nonzero pitching moment at quarter chord. Where along the chord line can a change of reference make this moment vanish?',[
      ['At no finite chord station.','Changing the reference adds the product of shift and force, which is zero here.'],['At the quarter-chord point.','That station has a nonzero moment by assumption.'],['At the leading edge.','No finite reference shift works at zero normal force.']],0,'Write the moment transfer formula before dividing by the lift coefficient.',[
      t('The ratio used to locate the pressure center becomes singular. A fixed-reference moment still describes the load without division by lift.')],
      'Use the aerodynamic center to compare moment trends across this condition.')
  ],
  assignment:assignment('Find the interval supported by section data','Use a thin section with z/c = 0.06ξ(1 − ξ). A synthetic section test at −3°, 0°, 3°, 6° and 12° reports cl = −0.14, 0.19, 0.51, 0.83 and 1.06 respectively. A model is acceptable at a measured station for this exercise if the absolute coefficient discrepancy is at most 0.03.',
    ['Derive α at zero lift and the theoretical quarter-chord moment.','Compare all five predictions and identify the largest tested positive angle meeting the criterion.','Propose a follow-up angle and one observation that would help distinguish separation from an angle offset.'],
    [t('Here f = 0.015, so m = 0.06 cos θ. A₀ = α, A₁ = 0.060, A₂ = 0. The zero-lift angle is −0.030 rad and cm,c/4 = −0.015π ≈ −0.0471.'),
     t('The theoretical values are about −0.1405, 0.1885, 0.5175, 0.8465 and 1.5044. The first four absolute residuals are about 0.0005, 0.0015, 0.0075 and 0.0165. Each is within 0.03 at that station. The 12° prediction is high by about 0.444. Six degrees is the highest tested passing point.'),
     t('Try 9° with an independently measured section angle and a surface-flow observation. A fixed angle offset in the linear regime shifts lift almost uniformly. A local change of slope with reversed near-wall flow would favor separation. The data alone do not locate a stall angle.')]),
  readings:[reading("MIT 16.100 · Thin airfoil summary","https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/19168f669a6d0bcec410ea96ae34ad50_2thinairfoil.pdf",'Compare the slope integral and the zero-lift condition.'),reading("MIT 16.100 · Aerodynamics lecture notes","https://ocw.mit.edu/courses/16-100-aerodynamics-fall-2005/pages/lecture-notes/",'Use lectures 15 and 16 to relate vortex sheet methods to a thin section.'),reading("Embry-Riddle · Thin airfoil theory","https://eaglepubs.erau.edu/compsimforaero/chapter/c-3/",'Inspect the chord coordinate and sheet representation.')]
} satisfies Week
