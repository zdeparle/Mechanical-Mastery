import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The midpoint projection follows from equal lengths. Evaluate both right triangles and compare the ratio with the square-root limit. This is a comparison of configurations with different imposed anchor spacing.',
    quantities: [[Math.sqrt(100**2-99.98**2),2,.001],[Math.sqrt(100**2-99.92**2),4,.001],[.16-.04,.12]],
  },
  {
    week: '02',
    rationale: 'The output moment divided by the common lever gives the axial force. Add the cosine-law expressions at both extreme distances. The equality of sine requires opposite cosines for distinct interior angles.',
    quantities: [[40**2+13200,2*(50**2+70**2)],[(50**2+70**2-40**2)/(2*50*70),29/35],[(50**2+70**2-13200)/(2*50*70),-29/35]],
  },
  {
    week: '03',
    rationale: 'Project the rod by Pythagoras, choosing the positive horizontal branch in both poses. Two distinct pairs of length and offset reproduce the same projection, verifying nonuniqueness.',
    quantities: [[(104-56)/2,24],[(104+56)/2,80],[Math.sqrt(82**2-18**2),80],[Math.sqrt(89**2-39**2),80]],
  },
  {
    week: '04',
    rationale: 'Twice differentiating u² − 2u³ + u⁴ gives 2 − 12u + 12u². Evaluate it at the midpoint, then scale by lift and the inverse square of duration.',
    quantities: [[2-12*.5+12*.5**2,-1],[6-12*.5,0],[-.4*25/.20**2,-250],[.4*25/.4**2,62.5]],
  },
  {
    week: '05',
    rationale: 'The normal reaction of each active involute contact has the same lever arm. Moment equilibrium supplies one equation for two unknown loads. Two distinct positive partitions verify the indeterminacy.',
    quantities: [[(100+100)*.024,4.8],[(140+60)*.024,4.8],[140/100-1,.4]],
  },
  {
    week: '06',
    rationale: 'With the carrier held as reference, pitch speeds at the two meshes give equal magnitudes on the planet. Equality of the two center distances then requires the ring and sun tooth counts to differ by an even number.',
    quantities: [[-25*(310-60)/(-65-60),50],[(50-25)/2,12.5]],
  },
  {
    week: '07',
    rationale: 'At the threshold the reduced pressure and reduced distance form the two legs of a unit right triangle. Reconstruct the supplied threshold from the inferred peak.',
    quantities: [[.18/.30,.60],[Math.sqrt(1-.60**2),.8],[320/.8,400],[400*Math.sqrt(1-(.09/.15)**2),320]],
  },
  {
    week: '08',
    rationale: 'Project the second span onto axes parallel and perpendicular to the first. Add components before taking the magnitude. Subtracting the same increment from the tensions preserves their difference.',
    quantities: [[Math.hypot(75+30*.5,30*Math.sqrt(3)/2),93.7,.05],[Math.hypot(65+20*.5,20*Math.sqrt(3)/2),77.0,.05],[75-30,45],[65-20,45]],
  },
  {
    week: '09',
    rationale: 'Use the compatibility sum of the two rotations. At common torque and polar moment, multiply each measured rotation rate by its inferred modulus to recover the same torque per polar moment.',
    quantities: [[4*.6,2.4],[4*.4,1.6],[2.4/.12,20],[1.6/.24,6.67,.005],[75*(1.6/.24)/(2.4/.12),25],[25*2.4/.12,75*1.6/.24]],
  },
  {
    week: '10',
    rationale: 'The material stress repeats after a full turn relative to the bending direction. A frequency observation loses the sign of that relative rotation. The stated bound selects one of two possible answers.',
    quantities: [[660/60,11],[(11-13)*60,-120],[(11+13)*60,1440],[Math.abs(660+120)/60,13],[Math.abs(660-1440)/60,13]],
  },
  {
    week: '11',
    rationale: 'Resolve the two tractions locally in perpendicular directions. Sum their squared fractions at the same instant before maximizing. Evaluate the shifted case at a peak and at an intermediate phase.',
    quantities: [[Math.hypot(.8,.8),1.13137,.00001],[Math.hypot(.8,0),.8],[Math.hypot(.8*Math.cos(.7),.8*Math.sin(.7)),.8]],
  },
  {
    week: '12',
    rationale: 'The two housing segments have lengths 210 and 150 mm. Add their free expansions and compare with a single span having the shaft coefficient to check both the split and units.',
    quantities: [[(20-13)/(20-8),7/12],[.210*8*25,42],[.150*20*25,75],[.36*13*25,117],[42+75,117]],
  },
  {
    week: '13',
    rationale: 'Compare equal-count sums of cubed loads. Dividing by the cube of the arithmetic mean gives a dimensionless ratio independent of rating. The extra term is three times the squared fractional excursion.',
    quantities: [[(4**3+6**3)/2,140],[5**3,125],[140/125,1.12],[1+3*.20**2,1.12]],
  },
  {
    week: '14',
    rationale: 'Apply a moment balance about the left support before and after widening. The resultant acts at the centroid of the uniform face load. Check that the new couple balances the applied moment and the vertical forces sum to zero.',
    quantities: [[600*24/(2*240),30],[600*(120+12)/240,330],[600-330,270],[330*.240,600*.132]],
  },
] satisfies Review[]
