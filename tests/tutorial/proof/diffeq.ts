import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'The field fixes the derivative at a zero state regardless of uniqueness. At and after a, the new branch has derivative 2(t − a) equal to the required nonnegative right side.',
    quantities: [[(2-2)**2,0],[2*(4-2)-2*Math.sqrt((4-2)**2),0]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'At 2 m/s the ratio of magnitudes is one half. Integrating dv/v over either halving gives the same log ratio.',
    quantities: [[.5*2/2,.5],[Math.log(4/2)/.5,1.386294361],[Math.log(2/1)/.5,1.386294361]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'Write A′ = 0.32 − 2c and V′ = 2. Subtracting cV′ from A′ gives Vc′ = 4(0.08 − c).',
    quantities: [[4*.08-2*.02,.28],[(.28-.02*2)/50,.0048]],
  },
  {
    week: '04', start: 1, pause: 0,
    why: 'Substitution into the differential equation gives the initial curvature. Combining A+B=3 with the slope condition gives −4B = 4, which forces B negative.',
    quantities: [[-6*1-5*3,-21],[(1+3)/(-4),-1]],
  },
  {
    week: '05', start: 2, pause: 1,
    why: 'The first nonzero Taylor coefficient is y″(0)/2 = 3. For a free mode f the operator on tf leaves 2f′, putting a cosine trial in the wrong phase.',
    quantities: [[(6-9*0)/2,3],[2*(-3)*Math.sin(Math.PI/2),-6]],
  },
  {
    week: '06', start: 0, pause: 1,
    why: 'Nonzero initial values appear as boundary terms in the transformed equation. The modified free coefficients satisfy the dynamics but violate both initial data.',
    quantities: [[3+1,4],[-3-2,-5]],
  },
  {
    week: '07', start: 1, pause: 2,
    why: 'The finite impulse changes momentum at fixed displacement. The post-impact free force is −cv because x is zero.',
    quantities: [[2*(-.3)+2,1.4],[-12*.7/2,-4.2]],
  },
  {
    week: '08', start: 2, pause: 0,
    why: 'Initially y′ = 2x − 3y is positive. Subtraction gives a closed equation for x − y, so a common initial shift does not appear in its evolution.',
    quantities: [[2*12-3*4,12],[(14-6)-(12-4),0]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'A local slope at zero is inadequate at π/2. Differentiation along the nonlinear solution gives V′ = −0.4v², so the initial energy stays below the barrier.',
    quantities: [[.5+1-Math.cos(Math.PI/2),1.5],[1-Math.cos(Math.PI),2],[-.4*1**2,-.4]],
  },
  {
    week: '10', start: 1, pause: 0,
    why: 'The indicial expression r(r − 1) + r − 0.04 simplifies to r² − 0.04. Bounded value removes the negative exponent, and bounded slope removes the positive exponent too.',
    quantities: [[.2*(.2-1)+.2-.04,0],[.2-1,-.8]],
  },
  {
    week: '11', start: 2, pause: 1,
    why: 'At π the cosine-sine row is the negative of the row at zero. At π/2 the new row instead picks the sine amplitude independently.',
    quantities: [[Math.sin(Math.PI),0],[Math.sin(Math.PI/2),1]],
  },
  {
    week: '12', start: 1, pause: 0,
    why: 'Reflection gives sin(2π(1−x)) = −sin(2πx). Integrating the cosine by parts yields a boundary product with sine at integer multiples of π.',
    quantities: [[Math.sin(2*Math.PI*.25)+Math.sin(2*Math.PI*.75),0],[Math.sin(3*Math.PI),0]],
  },
  {
    week: '13', start: 0, pause: 2,
    why: 'Insulated endpoints require vanishing normal flux. Substitution in the heat equation gives Tₜ(0,0) = 4α(π/L)², positive despite the tip exceeding the mean.',
    quantities: [[40+12-4,48],[-12+4*2**2,4]],
  },
  {
    week: '14', start: 2, pause: 1,
    why: 'Positive sine fits the initial velocity sign and zero displacement. For wave speed doubled, ω scales by two, and both v₀/ω and π/(2ω) scale by one half.',
    quantities: [[.3/(20*Math.PI),.00477464829],[Math.PI/(2*20*Math.PI),.025]],
  },
] satisfies Evidence[]
