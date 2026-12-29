import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 0,
    why: 'For a signed difference d and offset b the two displays are d + b and −d + b. Their sum isolates twice the offset and predicts the second display from the original reading.',
    quantities: [[9-2,7],[2*2-9,-5],[24.998+(9-2)/1000,25.005]],
  },
  {
    week: '02', start: 0, pause: 2,
    why: 'A pure offset leaves the endpoint span unchanged. Here the span increases, and dividing the larger new span by the old sensitivity overstates the known input.',
    quantities: [[.3-.2,.1],[4.5-4.2,.3],[(4.5-.3)/((4.2-.2)/8),8.4]],
  },
  {
    week: '03', start: 2, pause: 1,
    why: 'Only the independent observation scatter is divided by the repeat count in the variance budget. The remaining shared calibration and rectangular variances sum to 0.07 N² before expansion.',
    quantities: [[.6/Math.sqrt(9),.2],[(.4/2)**2+.3**2/3,.07],[2*Math.sqrt(.07),.52915026,1e-8]],
  },
  {
    week: '04', start: 1, pause: 2,
    why: 'The homogeneous deviation from the final equilibrium follows a geometric sequence on equally spaced samples. The independent observation changes the measured ratio from one half to 0.15.',
    quantities: [[(10-8)/(10-6),.5],[10-(10-8)*.5,9],[(10-9.7)/(10-8),.15]],
  },
  {
    week: '05', start: 0, pause: 1,
    why: 'The derivative is a cosine with amplitude 2πfA and has maximum magnitude at each sine zero. The governing product of frequency and timing bound stays fixed in the proposed comparison.',
    quantities: [[2*Math.PI*200*.5,628.31853,.00001],[2*Math.PI*200*.5*2e-6,.0012566371,1e-10],[2*Math.PI*400*.5*1e-6,.0012566371,1e-10]],
  },
  {
    week: '06', start: 2, pause: 0,
    why: 'The analog gain uses the actual continuous input frequency. The sampled interference is indistinguishable by frequency alone from a genuine 100 Hz tone.',
    quantities: [[800/100,8],[200/Math.sqrt(1+8**4),3.1246186,1e-7],[Math.abs(800-900),100]],
  },
  {
    week: '07', start: 1, pause: 2,
    why: 'A one-sided density already accounts for both spectral halves. With fixed bandwidth and level, changing the discretization preserves the integrated mean square.',
    quantities: [[20*2*.002,.08],[40*1*.002,.08],[Math.sqrt(.08),.282842712,1e-9]],
  },
  {
    week: '08', start: 0, pause: 1,
    why: 'The difference of the diagonal strains recovers signed engineering shear. For solid circles the section modulus is proportional to diameter cubed, so the same stress corresponds to eightfold torque.',
    quantities: [[(-120-180)*1e-6*80e9/1e6,-24],[-24e6*Math.PI*.02**3/16,-37.6991118,1e-7],[.04**3/.02**3,8]],
  },
  {
    week: '09', start: 2, pause: 0,
    why: 'Thermocouple voltages combine by differences of calibration EMFs. Positive curvature gives E(100) − E(20) greater than E(80), so inversion from zero must exceed 80 °C before the added offset.',
    quantities: [[.04*20+.00002*20**2,.808],[.04*100+.00002*100**2-.808,3.392],[.04*80+.00002*80**2,3.328],[2*3.392/(.04+Math.sqrt(.04**2+.00008*3.392))+20,101.4806,.001]],
  },
  {
    week: '10', start: 1, pause: 2,
    why: 'The local logarithmic derivatives are the two density exponents. The common perturbation enters the signed difference once through the difference of the absolute sensitivities, which remains nonzero at equal nominal flows.',
    quantities: [[(-.5*20+19)*.01,.09],[(-.5*20+20)*.01,.10]],
  },
  {
    week: '11', start: 0, pause: 2,
    why: 'Subtracting event indices gives the ten elapsed count intervals. The magnitude of the logarithmic speed sensitivity to elapsed time is one, so increasing duration at fixed absolute uncertainty reduces the relative contribution inversely.',
    quantities: [[60*(11-1)/(600*.25),4],[.0001/.25,.0004],[.0001/.5,.0002]],
  },
  {
    week: '12', start: 2, pause: 1,
    why: 'Within a cell the random operator and interaction effects are shared, so differencing removes them. Averaging two repeats halves the repeat variance while preserving the shared components.',
    quantities: [[(10-4)/2,3],[(30-10)/(5*2),2],[4/2+3+2,7]],
  },
  {
    week: '13', start: 1, pause: 0,
    why: 'The lower confidence endpoint must be compared with the declared margin. With center two, subtracting the half-width must leave more than one, which yields a strict upper bound on standard error.',
    quantities: [[2-3.182*Math.sqrt(2/3)/2,.700937,1e-4],[(2-1)/3.182,.314268,1e-6]],
  },
  {
    week: '14', start: 0, pause: 2,
    why: 'At fixed stations the fluid power gain is the pressure rise times flow. Shaft power sets the pump-only denominator, so reducing only electrical power raises the whole-chain ratio.',
    quantities: [[.0025*120000,300],[3*1200*Math.PI/30,376.99112,.00001],[300/450,2/3],[300/420,5/7]],
  },
] satisfies Evidence[]
