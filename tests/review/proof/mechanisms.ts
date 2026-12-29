import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The two circles are externally tangent. The derivative of either required length with respect to transverse displacement is zero at the pin, but the second derivative is positive.',
    quantities: [[Math.hypot(3,.1)**2,9.01],[Math.hypot(4,.1)**2,16.01],[Math.hypot(7,0)-3-4,0]],
  },
  {
    week: '02',
    rationale: 'The cosine rule for equal sides gives 1 − d²/(2c²). Reflecting the angle about 90° preserves sine and lever arm.',
    quantities: [[1-60**2/(2*50**2),.28],[1-80**2/(2*50**2),-.28],[50*Math.sqrt(1-.28**2),48],[2.4/.048,50]],
  },
  {
    week: '03',
    rationale: 'Dot the rod vector (70, 24) with relative velocity (36, −105). The vanishing result verifies the velocity constraint.',
    quantities: [[Math.sqrt(74**2-24**2),70],[21*5,105],[24*105/70,36],[70*36-24*105,0]],
  },
  {
    week: '04',
    rationale: 'Differentiate the angular slope h(1 − cos 2πu)/β by time. At the midpoint its derivative vanishes while multiplying by the changing angular speed supplies the stated term.',
    quantities: [[1-Math.cos(Math.PI),2],[2*12*(-5)/(Math.PI/2),-76.4,.05],[Math.sin(Math.PI),0]],
  },
  {
    week: '05',
    rationale: 'The working pitch radius equals the base radius divided by the cosine. Its product with the tangential component recovers the same input torque.',
    quantities: [[1.8/.018,100],[100*Math.sin(Math.PI/6),50],[100*Math.cos(Math.PI/6),86.6,.05],[100*Math.cos(Math.PI/6)*(.018/Math.cos(Math.PI/6)),1.8]],
  },
  {
    week: '06',
    rationale: 'The 24-tooth planet reverses the sun’s relative rotation, then drives the internal ring in its own relative direction. For the perturbation only the ring speed changes.',
    quantities: [[-210*(24/24)*(24/72),-70],[(24*210-72*62)/96,6],[72*8/96,6]],
  },
  {
    week: '07',
    rationale: 'The area of a half ellipse with axes a and p₀ gives the load per length exactly. Compare the area to a rectangle enclosing it.',
    quantities: [[100*(4/Math.PI-1),27,.5],[48/.24,200],[2*48/(Math.PI*.12),255,.5]],
  },
  {
    week: '08',
    rationale: 'Compute tension ratio, moment and sum from the proposed limiting pair, then verify the shifted pair carries the same moment at lower ratio.',
    quantities: [[1.2/.04,30],[50/20,2.5],[50+20,70],[(55-25)*.04,1.2],[55+25,80]],
  },
  {
    week: '09',
    rationale: 'For equal modulus the torsional stiffness scales with d⁴/L. The ratio of twist under common torque is the inverse stiffness ratio.',
    quantities: [[.5*2**4,8],[.15/(.5**4/.5),1.2],[.15+1.2,1.35]],
  },
  {
    week: '10',
    rationale: 'Count relative revolutions per minute then convert to cycles per second. Counter-rotation adds rates in magnitude.',
    quantities: [[(540-180)/60,6],[(540+180)/60,12],[540/60,9]],
  },
  {
    week: '11',
    rationale: 'The sum of the squared equivalent circumferential and axial forces equals the pure axial capacity squared at the stated torque.',
    quantities: [[500*.02/2,5],[Math.sqrt(500**2-300**2),400],[400*.02/2,4],[Math.hypot(2*4/.02,300),500]],
  },
  {
    week: '12',
    rationale: 'Compute the two growths independently and subtract in the shaft-minus-housing order. Equal temperatures still produce signed mismatch.',
    quantities: [[250*12e-6*20,.060],[250*22e-6*20,.110],[250*(12-22)*1e-6*20,-.050]],
  },
  {
    week: '13',
    rationale: 'Divide the basic rating equation into exposure for each load. The common rating and million-revolution factors cancel.',
    quantities: [[300*1,300],[900*9,8100],[300/8100,1/27],[300*3**3/8100,1]],
  },
  {
    week: '14',
    rationale: 'Multiply root stress by width and pressure squared by width. The respective products remain invariant under the same force and geometry factors.',
    quantities: [[72/1.44,50],[480/Math.sqrt(1.44),400],[400**2*1.44,480**2]],
  },
] satisfies Review[]
