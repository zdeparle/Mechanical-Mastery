import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'Uniform charge admits diametric pairing. A charged semicircle lacks this symmetry. Reflection in the ring plane gives an odd axial projection at equal distance.',
    quantities: [[3/Math.hypot(4,3),.6],[-3/Math.hypot(4,-3),-.6]],
  },
  {
    week: '02', start: 0, pause: 1,
    why: 'A Gaussian surface within the metal counts the enclosed source and inner surface together. Source removal restores zero inner charge while preserving the conductor’s total.',
    quantities: [[7-7,0],[-2-(-7),5],[-2-0,-2]],
  },
  {
    week: '03', start: 2, pause: 1,
    why: 'The mirror distances make kQ/r and −kQ/r cancel. A path in the equipotential has zero potential difference and hence zero electrostatic work.',
    quantities: [[1/5-1/5,0],[1*(0-0),0]],
  },
  {
    week: '04', start: 0, pause: 2,
    why: 'Isolation fixes Q. For a lossless fixed-voltage insertion the source contribution exceeds the field gain by V²ΔC/2, available to the mechanical system.',
    quantities: [[10*6,60],[6*(30-10)*6,720],[.5*6**2*(30-10),360]],
  },
  {
    week: '05', start: 1, pause: 0,
    why: 'Continuity fixes total current in series. Heating per unit length I²ρ/A varies inversely with width, while power density varies inversely with its square.',
    quantities: [[(1/1)/(1/2),2],[(1/1)**2/(1/2)**2,4]],
  },
  {
    week: '06', start: 2, pause: 0,
    why: 'With positive resistances, the net outward current is a strictly increasing function of node voltage. It is negative at 3 V and positive above 6 V.',
    quantities: [[(3-6)/2+(3-1)/3+3/6,-1/3],[1/2+1/3+1/6,1]],
  },
  {
    week: '07', start: 0, pause: 2,
    why: 'The magnitude varies as sin θ, with θ measured from the moment. Reversing current negates that moment, leaving the magnitude of the cross product fixed.',
    quantities: [[40*.5*6e-4,.012],[.012*.2*Math.sin(Math.PI/6),.0012]],
  },
  {
    week: '08', start: 2, pause: 1,
    why: 'The left current and radius vector give +y. At the right lead both signs reverse, so the direction agrees. Each field scales as 1/r.',
    quantities: [[4*Math.PI*1e-7*2/(2*Math.PI*.01),4e-5],[2*(4*Math.PI*1e-7*2)/(2*Math.PI*.02),4e-5]],
  },
  {
    week: '09', start: 1, pause: 0,
    why: 'Open circuit permits an electric field balancing charge deflection. In steady closed operation I²R equals Fv, with R the sole dissipative resistance.',
    quantities: [[.5*.2*3,.3],[.15**2*2,.045],[.015*3,.045]],
  },
  {
    week: '10', start: 0, pause: 1,
    why: 'The imaginary parts subtract to −9 Ω. The product of RMS magnitudes is apparent power, which exceeds real power by a factor 1/cos φ here.',
    quantities: [[8-17,-9],[6*.4,2.4],[.4**2*12,1.92]],
  },
  {
    week: '11', start: 2, pause: 0,
    why: 'Uniform flux rate per area implies enclosed displacement current I(r/R)². Symmetry gives B equal to μ₀ times this current divided by 2πr.',
    quantities: [[.12*(10/30)**2,.0133333333],[4*Math.PI*1e-7*(.12/9)/(2*Math.PI*.01)*1e6,.2666666667]],
  },
  {
    week: '12', start: 1, pause: 2,
    why: 'For n₂ < n₁ the critical angle increases with n₂. Snell’s law gives a transmitted sine between sin 45° and one in liquid.',
    quantities: [[1.5*Math.sin(Math.PI/4)/1.33,.79749,.00001],[Math.asin(1.33/1.5)*180/Math.PI,62.46,.01]],
  },
  {
    week: '13', start: 0, pause: 2,
    why: 'An unpolarized ensemble has equal mean intensities along orthogonal transverse axes. Removing the middle filter gives a single subsequent 90° projection.',
    quantities: [[80/2,40],[40*Math.cos(Math.PI/2)**2,0]],
  },
  {
    week: '14', start: 1, pause: 0,
    why: 'Direction supplies the sign of each equal-sized increment. An added opposite pair changes the sum of magnitudes by twice the calibrated step.',
    quantities: [[20/4,5],[(1-1)*5,0],[(1+1)*5,10]],
  },
] satisfies Evidence[]
