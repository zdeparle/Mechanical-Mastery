import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Apply Fourier’s law separately at the two outward faces. The areas cancel in the ratio, and normalizing by the combined heat rate yields the fraction through either face.',
    quantities: [[9*30,270],[3*30,90],[270/(270+90),.75]],
  },
  {
    week: '02',
    rationale: 'The log profile gives a resistance fraction of ln(2.5)/ln(4) at the arithmetic midpoint. It exceeds one half and confirms the larger gradient at small radius.',
    quantities: [[Math.sqrt(12*48),24],[24/12,2],[48/24,2],[Math.log(30/12)/Math.log(48/12),.660964,.000001]],
  },
  {
    week: '03',
    rationale: 'The derivative decreases monotonically with depth. At the boundary case the temperature curve is a parabola with its vertex on the hotter face. Its height above the cooler face gives the critical difference.',
    quantities: [[500000*.012**2/(2*6),6],[500000*.012,6000],[6*(6/.012-500000*.012/(2*6)),0]],
  },
  {
    week: '04',
    rationale: 'Compare a base of three footprint areas with either one or two covered areas. Add fin and exposed-base heat separately and subtract. The same difference holds for larger bases.',
    quantities: [[40*30*100e-6,.12],[2*1.45-2.8,.1],[(2*1.45+.12)-(2.8+2*.12),-.02]],
  },
  {
    week: '05',
    rationale: 'Write separate storage equations at the same state. The common loss cancels. Reconstruct both rates from the inferred loss and capacity without assuming that the loss is linear in temperature.',
    quantities: [[21/(.15-(-.10)),84],[-84*(-.10),8.4],[21-8.4,12.6],[(21-8.4)/84,.15],[-8.4/84,-.10]],
  },
  {
    week: '06',
    rationale: 'For unit face area, heat capacity uses thickness 2L and conductance counts both faces. The diffusion estimate gives the same leading time scale.',
    quantities: [[50*.003/15,.01],[2*.003*2e6,12000],[12000/(2*50),120],[.003**2/(15/2e6)/.01,120]],
  },
  {
    week: '07',
    rationale: 'Compute the area and mean coefficient for each plate independently. The same speed-length product preserves the governing dimensionless terms.',
    quantities: [[.03*150/.3,15],[.03*150/.6,7.5],[15*.3*.15*20,13.5],[7.5*.6*.15*20,13.5]],
  },
  {
    week: '08',
    rationale: 'Integrate dΔ/Δ = −d(UA)/C over each half. At a common capacity rate C, the larger logarithmic gap reduction gives the larger conductance. The rises are 15 and 12 K, respectively.',
    quantities: [[30/45,2/3],[18/30,3/5],[45-30,15],[30-18,12],[Math.log(30/18)-Math.log(45/30),Math.log(10/9)]],
  },
  {
    week: '09',
    rationale: 'Equate the two expressions for Ri to obtain equal L/U². Compute each Reynolds number from its own velocity and height. The equality of one group leaves the other free to vary.',
    quantities: [[.15/.8**2,.60/1.6**2],[.8*.15/1.5e-5,8000],[1.6*.60/1.5e-5,64000],[64000/8000,8]],
  },
  {
    week: '10',
    rationale: 'The heat flux on either side has the same coefficient multiplying a difference of fourth powers. Equate the two, solve for the screen temperature and independently compare the unequal flux factors at the arithmetic mean.',
    quantities: [[((600**4+400**4)/2)**.25,528,.5],[(600**4-500**4)/1e9,67.1],[(500**4-400**4)/1e9,36.9]],
  },
  {
    week: '11',
    rationale: 'Write the incremental energy balance C times the temperature rate equals minus the sum of removal slopes times the temperature departure. Positive total slope gives an exponentially decaying perturbation.',
    quantities: [[.5*(9-6),1.5],[90/(9-6),30],[-1.5/90,-.5/30]],
  },
  {
    week: '12',
    rationale: 'Compute the two end gaps at the same physical locations. Subtract the two outlet values separately to verify their positive crossover.',
    quantities: [[.65*(82-22),39],[82-39,43],[22+39,61],[82-61,21],[43-22,21],[(2*.65-1)*60,18]],
  },
  {
    week: '13',
    rationale: 'The advective term is concentration times speed. Multiplying 2 mol/m³ by 0.0003 m/s supplies the missing positive flux.',
    quantities: [[-2e-5*30,-.0006,1e-12],[2e-5*30/2*1000,.3],[2*.0003-2e-5*30,0,1e-12]],
  },
  {
    week: '14',
    rationale: 'The loss slope is the area times the sum of the convective coefficient and the local radiation derivative. With positive emissivity and temperature the second derivative is positive, so the linear tangent underestimates additional loss.',
    quantities: [[.16*(7+5),1.92],[2.88/1.92,1.5]],
  },
] satisfies Review[]
