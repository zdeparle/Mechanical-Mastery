import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 0,
    why: 'The added mass contributes through its squared linear speed. Replacing angle by displacement over arm length scales each quadratic energy coefficient by the same inverse square.',
    quantities: [[.18+2*.30**2,.36],[2400*.15**2,54],[.36/.30**2,4],[54/.30**2,600],[600/4,150]],
  },
  {
    week: '02', start: 0, pause: 2,
    why: 'At release the spring gives negative acceleration and the damper is unloaded. The coefficient vector has Euclidean length ten, bounding its projection on any unit sine-cosine pair.',
    quantities: [[-200*.008/2,-.8],[Math.hypot(8,6),10],[Math.log(10/.5)/6,.499289,1e-6]],
  },
  {
    week: '03', start: 2, pause: 1,
    why: 'The homogeneous equation identifies c/m and k/m but is invariant under common scaling. A calibrated impulse changes velocity by impulse divided by mass, breaking that invariance.',
    quantities: [[6/1.5,4],[8/2,4],[600/1.5,400],[800/2,400],[.20/1.5,2/15],[.20/2,.10]],
  },
  {
    week: '04', start: 1, pause: 0,
    why: 'The real component k − mω² is negative while the damping component is positive. A ratio-only arctangent loses this quadrant, so the correct positive lag follows from the signed argument.',
    quantities: [[400-25**2,-225],[8*25,200],[Math.atan2(200,-225)*180/Math.PI,138.36646,.00001],[10/Math.hypot(225,200),.033218,.000001]],
  },
  {
    week: '05', start: 0, pause: 2,
    why: 'Relative plus base displacement must be combined instant by instant. In quadrature, a positive peak of the base cosine coincides with a zero of the relative sine.',
    quantities: [[.4/(2*.2),1],[Math.hypot(.4,1),1.07703296,1e-8],[.4*Math.cos(0)+1*Math.sin(0),.4]],
  },
  {
    week: '06', start: 2, pause: 1,
    why: 'The projection hides separated planes of action. At the midpoint both force and arm reverse between the planes, yielding equal reinforcing moments and zero net force.',
    quantities: [[20e-6*500**2,5],[5*.30/2,.75],[2*5*.15,1.50]],
  },
  {
    week: '07', start: 0, pause: 2,
    why: 'Integrating a bounded force across an instantaneous switch leaves velocity unchanged, and position is continuous. Positive release velocity adds kinetic energy to that already stored in the spring.',
    quantities: [[12/3000,.004],[3000/30**2,10/3],[Math.hypot(.004,.12/30)*1000,5.65685425,1e-8]],
  },
  {
    week: '08', start: 1, pause: 0,
    why: 'A time translation rotates Fourier coefficients without changing their moduli. The fundamental exceeds the square-wave level, but higher harmonics have different signs at a given phase and compensate in the sum.',
    quantities: [[32/Math.PI,10.18591636,1e-8],[32/(3*Math.PI),3.39530545,1e-8],[Math.sin(Math.PI/2)*Math.sin(3*Math.PI/2),-1]],
  },
  {
    week: '09', start: 2, pause: 1,
    why: 'An internal spring leaves total linear momentum unchanged. The original speed vector is common translation, while the modified one lies wholly in the antisymmetric subspace.',
    quantities: [[1*.30+1*.30,.6],[(.30-.30)/2,0],[Math.sqrt(50*(1+1)),10]],
  },
  {
    week: '10', start: 0, pause: 2,
    why: 'Virtual work with the all-ones shape selects the ordinary force sum. The antisymmetric shape selects the signed difference, so a small gain mismatch leaks into differential excitation.',
    quantities: [[3+3,6],[3-3,0],[3-2.7,.3],[3+2.7,5.7]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'The auxiliary branch can supply the forcing reaction at the antiresonance. For mass ratio one quarter the characteristic polynomial takes signs positive, negative and positive at λ = 0, 1 and 2, locating the two distinct roots.',
    quantities: [[(1-0)**2-.25*0,1],[(1-1)**2-.25*1,-.25],[(1-2)**2-.25*2,.50]],
  },
  {
    week: '12', start: 2, pause: 0,
    why: 'The admissible space imposes the two displacement constraints and finite bending energy. Multiplying the shape by four normalizes its midpoint while scaling both energy integrals by sixteen.',
    quantities: [[4*.5*(1-.5),1],[(16*4)/(16/30),120],[Math.sqrt(120)/Math.PI**2,1.109918,.000001]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'The phase of a delayed sinusoid changes by minus angular frequency times delay. The test at twice the frequency should double the phase shift attributable solely to that delay.',
    quantities: [[360*25*.002,18],[360*50*.002,36],[18/(360*50),.001]],
  },
  {
    week: '14', start: 2, pause: 0,
    why: 'A two-point damper measures the difference of shape entries. For the opposite mode switching to ground changes the squared velocity multiplier from four to one. For the common shape the initial difference was zero.',
    quantities: [[20*(1-1)**2,0],[20*(1-(-1))**2,80],[20/80,.25],[80/(2*8*2*Math.PI*40),.01989437,1e-8]],
  },
] satisfies Evidence[]
