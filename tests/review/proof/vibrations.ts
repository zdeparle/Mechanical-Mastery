import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The quadratic term in ½k(s₀ + q²/(2R))² has coefficient ks₀/(2R). Double it for the tangent stiffness in q.',
    quantities: [[600*.01,6],[2*(600*.01/(2*.2)),30]],
  },
  {
    week: '02',
    rationale: 'Differentiate the exponential solution at zero to reconstruct −72 mm/s. The only finite zero comes from the linear factor.',
    quantities: [[-8*6,-48],[-72+8*6,-24],[6/24,.25],[-24-8*6,-72]],
  },
  {
    week: '03',
    rationale: 'Cross-multiplication compares bA₂ with bA₁. The offset decreases the peak ratio from 3 to 2.5, while division by the same elapsed time leaves the inequality intact.',
    quantities: [[Math.log(9/3)/2,.549,.0005],[Math.log(10/4)/2,.458,.0005],[18/6,3]],
  },
  {
    week: '04',
    rationale: 'Convert velocity amplitude to displacement by dividing by drive frequency. Equal impedance magnitudes lead to the stated inverse frequency ratio.',
    quantities: [[Math.sqrt(800/2),20],[800/10-2*10,60],[800/40-2*40,-60],[40/10,4]],
  },
  {
    week: '05',
    rationale: 'At the threshold the absolute transfer is (1 + ib)/(−1 + ib), where b = 2ζ√2. Its real part gives the cosine of the phase difference. Apply the law of cosines to the equal amplitudes.',
    quantities: [[Math.hypot(1,.5*Math.sqrt(2))/Math.hypot(-1,.5*Math.sqrt(2)),1],[.9*Math.sqrt(2-2*(.5-1)/(.5+1)),1.47,.005],[2*.9,1.8]],
  },
  {
    week: '06',
    rationale: 'Differentiate the constant-force squared denominator to obtain the positive minimizing frequency ratio. Reciprocal substitution then locates the unbalance peak.',
    quantities: [[Math.sqrt(1-2*.3**2),.906,.0005],[1/Math.sqrt(1-2*.3**2),1.104,.0005],[Math.sqrt(.82)*(1/Math.sqrt(.82)),1]],
  },
  {
    week: '07',
    rationale: 'The momentum changes from +J to −J across the free half-cycle. Its difference accounts for the complete applied impulse. A quarter-period energy balance gives the maximum travel.',
    quantities: [[.12/2,.06],[1000*Math.sqrt(2*.06**2/(2*30**2)),2],[2*(-.06-.06),-.24]],
  },
  {
    week: '08',
    rationale: 'Evaluate the shifted waveform at a nontrivial phase. Eight equally spaced phases exactly integrate this trigonometric square because no squared term reaches harmonic eight.',
    quantities: [[[0,1,2,3,4,5,6,7].reduce((s,k)=>s+(3*Math.cos(k*Math.PI/4)-4*Math.sin(3*k*Math.PI/4))**2,0)/8,12.5],[Math.cos(.7+2*Math.PI)-Math.cos(.7),0]],
  },
  {
    week: '09',
    rationale: 'The shape multiplied by its coordinate reconstructs the projected displacement. Check both dot products with the given diagonal mass matrix.',
    quantities: [[2+2,4],[(2*3+2*1)/4,2],[2*4+2*4,16],[(-4*3-4)/16,-1],[(-2)*(-1),2]],
  },
  {
    week: '10',
    rationale: 'The two anchor values constrain the coefficients. Evaluate the curve at the two stated ends and its unique minimum where the proportional terms are equal.',
    quantities: [[.5*(1.6/20+.001*20),.05],[.5*(1.6/80+.001*80),.05],[Math.sqrt(1.6/.001),40],[.5*(1.6/40+.001*40),.04]],
  },
  {
    week: '11',
    rationale: 'At the tuning frequency inertia and spring cancel in the second row. The remaining force is the product of viscous coefficient and absorber speed when the primary stands still.',
    quantities: [[Math.sqrt(200/.5),20],[200-.5*20**2,0],[3*20,60],[3*20*.001,.06]],
  },
  {
    week: '12',
    rationale: 'Use the mass-normalized Rayleigh quotient, dividing the weighted stiffness by the total modal mass. With normalized vectors the cross product cancels exactly.',
    quantities: [[Math.sqrt((10**2+(.1*40)**2)/(1+.1**2)),10.72,.005],[(100+16)/1.01-100,.01/1.01*(1600-100)]],
  },
  {
    week: '13',
    rationale: 'Calculate each successive value from the recurrence. The initial pair implies A = 0 and B = −0.01 mm in the general solution.',
    quantities: [[-2*.01,-.02],[-2*(-.02)-.01,.03],[-2*.03+.02,-.04],[Math.abs(-.01*100),1]],
  },
  {
    week: '14',
    rationale: 'For equal common and opposite modal velocities of 1 m/s, physical velocities are 2 and 0 m/s. In the unequal case both the physical and transformed damping forms give 28 W.',
    quantities: [[7+3,10],[7-3,4],[5-5,0],[5+5,10],[7*2**2,10+10+2*4]],
  },
] satisfies Review[]
