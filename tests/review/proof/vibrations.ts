import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The quadratic term in ½k(s₀ + q²/(2R))² has coefficient ks₀/(2R). Double it for the tangent stiffness in q.',
    quantities: [[600*.01,6],[2*(600*.01/(2*.2)),30]],
  },
  {
    week: '02',
    rationale: 'At equilibrium only damping enters the force balance. Critical damping requires the discriminant of the characteristic quadratic to vanish, giving c/m = 2ωₙ. Reconstruct the force using SI velocity.',
    quantities: [[-2*12*(-35),840],[2*2.5*12,60],[-60*(-.035),2.1],[2.1/2.5*1000,840]],
  },
  {
    week: '03',
    rationale: 'Consecutive extrema of this mode are offset plus A, offset minus rA and offset plus r²A. Their adjacent differences have ratio −r independent of the baseline. Reconstruct the three observations at the inferred ratio.',
    quantities: [[(-4-14),-18],[5-(-4),9],[-Math.log(9/18)/.2,3.47,.005],[2+12,14],[2-.5*12,-4],[2+.25*12,5]],
  },
  {
    week: '04',
    rationale: 'Equating squared mechanical impedance magnitudes at unequal positive frequencies requires opposite reactive terms, since k/Ω − mΩ decreases strictly. The velocity-to-displacement ratio then gives the amplitude ratio.',
    quantities: [[Math.sqrt(1728/3),24],[1728/16-3*16,60],[1728/36-3*36,-60],[36/16,2.25],[16*36,1728/3]],
  },
  {
    week: '05',
    rationale: 'Form the difference of equal-length phasors separated by 120°. Compute its magnitude independently from Cartesian components and verify the corresponding peak-to-peak travel.',
    quantities: [[Math.hypot(1.2*(Math.cos(2*Math.PI/3)-1),1.2*Math.sin(2*Math.PI/3)),2.08,.005],[2*1.2*Math.sin(Math.PI/3),1.2*Math.sqrt(3)],[2*1.2*Math.sqrt(3),4.16,.005]],
  },
  {
    week: '06',
    rationale: 'Differentiate the constant-force squared denominator to obtain the positive minimizing frequency ratio. Reciprocal substitution then locates the unbalance peak.',
    quantities: [[Math.sqrt(1-2*.3**2),.906,.0005],[1/Math.sqrt(1-2*.3**2),1.104,.0005],[Math.sqrt(.82)*(1/Math.sqrt(.82)),1]],
  },
  {
    week: '07',
    rationale: 'The free displacement between impulses is a decaying sine with initial derivative J/m. At π divided by damped frequency the sine vanishes and the cosine is −1. Add the second velocity jump.',
    quantities: [[.18/3*1000,60],[-.7*60,-42],[-42+60,18],[.18/3*(1-.7)*1000,18]],
  },
  {
    week: '08',
    rationale: 'Split one shaft revolution into thirds. A geometric sum of three roots of unity is zero unless the common ratio is one. The latter occurs for every third integer, including zero.',
    quantities: [[720/60,12],[12*2,24],[12*3,36],...[1,2,3].map(n=>[Math.hypot(1+Math.cos(2*Math.PI*n/3)+Math.cos(4*Math.PI*n/3),Math.sin(2*Math.PI*n/3)+Math.sin(4*Math.PI*n/3)),n===3?3:0] as [number,number])],
  },
  {
    week: '09',
    rationale: 'Positive definiteness ensures a real nonzero denominator. Reevaluate the diagonal mass product on the normalized vector explicitly to check normalization.',
    quantities: [[1*2**2+3*0+5,9],[Math.sqrt(9),3],[(2/3)**2+5*(-1/3)**2,1],[0/3,0]],
  },
  {
    week: '10',
    rationale: 'The two anchor values agree when a/b equals their product. The minimum occurs where inverse and linear terms match, giving the square root of ab. Check the two anchors and the curvature minimum independently.',
    quantities: [[.5*(1.8/12+.002*12),.087],[.5*(1.8/75+.002*75),.087],[Math.sqrt(12*75),30],[Math.sqrt(1.8*.002),.060]],
  },
  {
    week: '11',
    rationale: 'Ground-damper dissipation is proportional to mean squared primary velocity. Convert the residual amplitude to RMS speed and multiply its square by the damping coefficient. Zero primary velocity gives zero damper power.',
    quantities: [[25*(40*.0005/Math.SQRT2)**2,.005],[25*(40*.00025/Math.SQRT2)**2,.00125],[25*0**2,0]],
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
    rationale: 'Check mass orthogonality first. Next form the cross component and common-mode diagonal directly by projecting each physical damper onto the two modes.',
    quantities: [[1*3*1+1*1*(-3),0],[6-3*6,-12],[9-3*3,0],[9+3,12]],
  },
] satisfies Review[]
