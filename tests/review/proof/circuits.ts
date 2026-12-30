import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Expand the product of measured voltage and actual current. Subtract the true power before integration to isolate the offset. Volts times millicoulombs give millijoules.',
    quantities: [[.15*4,.6],[.15*(-4),-.6],[.15*(4-3),.15]],
  },
  {
    week: '02',
    rationale: 'Subtract voltage changes across each resistor and divide by its resistance. The two fixed branches absorb the entire input current change.',
    quantities: [[1.8*(1/2)/(1/2+1/3+1/6),.9],[(1.8-.9)/2,.45],[.9/3,.3],[.9/6,.15]],
  },
  {
    week: '03',
    rationale: 'Continuity fixes the current in the return. Check with the signal voltage pair before and after changing a return from zero to 25 Ω, subtracting at each setting.',
    quantities: [[.003*400-.005*200,.2],[(.003+.005)*25,.2],[1.4-1.2,.2]],
  },
  {
    week: '04',
    rationale: 'The normalized power k/(1+k)² is invariant under inverting k. Evaluate each terminal voltage by division and calculate the two load powers using their respective resistances.',
    quantities: [[6*900/1200,4.5],[6*100/400,1.5],[4.5**2/900,.0225],[1.5**2/100,.0225]],
  },
  {
    week: '05',
    rationale: 'Integrate v C dv on either side of zero. Charge increases monotonically while the work integral changes sign. The mean voltage over each equal charge transfer is half the corresponding signed endpoint voltage.',
    quantities: [[16*(3+3),96],[.5*16*3**2,72],[16*3,48],[48*(-1.5)+48*1.5,0]],
  },
  {
    week: '06',
    rationale: 'The first increment fixes the geometric tail once its ratio is known. Sum the infinite tail and verify the resulting limit independently by extrapolating from the last observation.',
    quantities: [[(3.4-2.6)/(2.6-1),.5],[3/Math.log(2),4.33,.005],[3.4+.5*(3.4-2.6),3.8],[1.6/(1-.5),3.2],[1+1.6/(1-.5),4.2],[3.4+(.5*.8)/(1-.5),4.2]],
  },
  {
    week: '07',
    rationale: 'Recover the polynomial coefficients from the sum and product of the two pole pairs. The envelope decay rate is fixed, while the oscillation frequency decreases and the period increases.',
    quantities: [[2*250,50/.1],[250**2+750**2,1/(.1*16e-6)],[250**2+500**2,1/(.1*32e-6)],[1000/250,4],[(2*Math.PI/500)/(2*Math.PI/750),1.5]],
  },
  {
    week: '08',
    rationale: 'At fixed real current the magnitude is the hypotenuse formed with the quadrature component. Equal positive and negative quadrature residuals therefore produce indistinguishable readings.',
    quantities: [[Math.hypot(.40,.10-.30),.447,.0005],[Math.hypot(.40,.50-.30),.447,.0005],[Math.hypot(.4,.30-.30),.4]],
  },
  {
    week: '09',
    rationale: 'Divide the two impedances by their series sum. Multiplication by the conjugate gives the two component pairs. Their quadrature components cancel in the sum and their squared magnitudes add to one.',
    quantities: [[.75**2/(1+.75**2),.36],[.75/(1+.75**2),.48],[1/(1+.75**2),.64],[Math.hypot(.36,.48),.60],[Math.hypot(.64,.48),.80],[.60+.80,1.4],[.60**2+.80**2,1]],
  },
  {
    week: '10',
    rationale: 'Conduction heating at a prescribed current is quadratic in that current. Swapping a pair of resistances across equal time windows changes the ranking if the order of the squared currents reverses.',
    quantities: [[3*(.2*1**2+.1*2**2),1.8],[3*(.1*1**2+.2*2**2),2.7],[3*(.2*(-2)**2+.1*(-1)**2),2.7],[3*(.1*(-2)**2+.2*(-1)**2),1.8]],
  },
  {
    week: '11',
    rationale: 'The sensed input is β times the output. Dividing the amplifier equation by nonzero output isolates the inverse gain. Check the inferred open-loop gain on two distinct measurements.',
    quantities: [[1/20-.04,.01],[1/10-.09,.01],[1/.01,100],[1/.012,83.33333333333333]],
  },
  {
    week: '12',
    rationale: 'Multiply the changed arm ratios to get 1 − x². The product falls short of the other diagonal by x², yielding the signed imbalance.',
    quantities: [[4*.98/1.98,1.979798,.0000005],[4/2.02,1.980198,.0000005],[4000*(.98/1.98-1/2.02),-.400,.0005]],
  },
  {
    week: '13',
    rationale: 'The two margins sum to H minus L minus the threshold width. Their minimum cannot exceed half that sum and reaches the bound when both are equal.',
    quantities: [[(3.1-.3-1.2)/2,.8],[.3+.8,1.1],[3.1-.8,2.3],[3.1-(2.3+.1),.7]],
  },
  {
    week: '14',
    rationale: 'At gain 250 the offset produces 3 mV against 2 mV/N. At gain 125 both voltage scales halve.',
    quantities: [[1000/(125*8),1],[1000/(250*8),.5],[125*12/(125*8),1.5],[250*12/(250*8),1.5]],
  },
] satisfies Review[]
