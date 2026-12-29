import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Charge in coulombs times volts gives joules. A signed sum of the two energy transfers agrees with the voltage difference times the charge.',
    quantities: [[.006*3.5,.021],[.006*2,.012],[.006*(3.5-2),.009]],
  },
  {
    week: '02',
    rationale: 'Subtract voltage changes across each resistor and divide by its resistance. The two fixed branches absorb the entire input current change.',
    quantities: [[1.8*(1/2)/(1/2+1/3+1/6),.9],[(1.8-.9)/2,.45],[.9/3,.3],[.9/6,.15]],
  },
  {
    week: '03',
    rationale: 'The parallel resistance for common voltage shifts is 2 kΩ. Holding the source voltage difference requires the changes to be equal.',
    quantities: [[.6*(3*6)/(3+6),1.2],[1.2/3,.4],[1.2/6,.2]],
  },
  {
    week: '04',
    rationale: 'Supply currents are 5 and 15 mA respectively. Multiplying each by its load voltage gives the same power.',
    quantities: [[6*900/1200,4.5],[6*100/400,1.5],[4.5**2/900,.0225],[1.5**2/100,.0225]],
  },
  {
    week: '05',
    rationale: 'Integrating the linear power history through the crossing gives the negative of the original half-CV-squared energy.',
    quantities: [[40e-6*1.5/.0003,.2],[-1.5*.0003,-.00045],[.5*.00045*.2,45e-6,1e-12],[.5*40e-6*1.5**2,45e-6,1e-12]],
  },
  {
    week: '06',
    rationale: 'Summing the geometric tail yields a limit whose three successive differences from the readings are 3.2, 1.6 and 0.8 V.',
    quantities: [[(3.4-2.6)/(2.6-1),.5],[3/Math.log(2),4.33,.005],[3.4+.5*(3.4-2.6),3.8],[1+1.6/(1-.5),4.2]],
  },
  {
    week: '07',
    rationale: 'Complete the square in the normalized characteristic polynomial. The squared rates are 100000 − 10000 and 50000 − 10000 respectively.',
    quantities: [[2*.1/20,.01],[Math.sqrt(1/(.1*.0001)-100**2),300],[Math.sqrt(1/(.1*.0002)-100**2),200],[300/200,1.5]],
  },
  {
    week: '08',
    rationale: 'Project both currents onto the real voltage axis and add the independently computed average branch powers.',
    quantities: [[2*.2*Math.cos(Math.PI/3),.2],[10*.2,2],[10*.2*Math.cos(Math.PI/3),1]],
  },
  {
    week: '09',
    rationale: 'A common current makes the resistor voltage real and the capacitor voltage purely imaginary in the current reference. Pythagoras then gives the squared gain identity.',
    quantities: [[Math.hypot(.5,.5),.707,.0005],[2*(.5**2+.5**2),1],[.5-.5,0]],
  },
  {
    week: '10',
    rationale: 'Independent Simpson integration of the quadratic current-squared history is exact. The omitted term equals resistance times duty times the on-interval variance.',
    quantities: [[.6*.2*(4*.45**2+.9**2)/6,.0324],[.6*.2*.45**2,.0243],[1-.0243/.0324,.25]],
  },
  {
    week: '11',
    rationale: 'Use the inferred output to calculate the returned voltage. The loop equation then independently reconstructs the same output.',
    quantities: [[990*.1/(1+990*.1),.99],[1-.99/1,.01],[.1-.1*.99,.001],[.001*990,.99]],
  },
  {
    week: '12',
    rationale: 'Multiply the changed arm ratios to get 1 − x². The product falls short of the other diagonal by x², yielding the signed imbalance.',
    quantities: [[4*.98/1.98,1.979798,.0000005],[4/2.02,1.980198,.0000005],[4000*(.98/1.98-1/2.02),-.400,.0005]],
  },
  {
    week: '13',
    rationale: 'Substitute each boundary directly into the limiting voltage. The unidirectional increase in both voltages improves one margin as it spends the other.',
    quantities: [[2.2-2.7,-.5],[.6-.25,.35],[.25+.4,.65]],
  },
  {
    week: '14',
    rationale: 'At gain 250 the offset produces 3 mV against 2 mV/N. At gain 125 both voltage scales halve.',
    quantities: [[1000/(125*8),1],[1000/(250*8),.5],[125*12/(125*8),1.5],[250*12/(250*8),1.5]],
  },
] satisfies Review[]
