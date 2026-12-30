import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The nonzero velocity difference ensures nonzero traction on each wall. Multiplying each traction on the fluid by its signed wall speed and adding gives the same power per area as integrating viscous dissipation through the gap.',
    quantities: [[.06*(3-1)/.002,60],[-60*1,-60],[60*3,180],[.06*(2/.002)**2*.002,120],[60-(-60),120]],
  },
  {
    week: '02',
    rationale: 'Compare line-liquid depths of 1.2 and 0.75 m. Their hydrostatic contributions differ by precisely the required tap pressure difference.',
    quantities: [[800*9.8*(1.2-.75)/1000,3.528],[800*9.8*1.2-800*9.8*.75,3528]],
  },
  {
    week: '03',
    rationale: 'The net pressure changes sign at midheight. Integrate pressure times signed depth to obtain the second moment of the rectangular area. Independently use the two triangular resultants and their separation.',
    quantities: [[.5*10*1.2**2/8,.9],[1.2/3,.4],[.9*.80,.72],[10*.5*1.2**3/12,.72]],
  },
  {
    week: '04',
    rationale: 'Take a = 1/(t+d) with d = 5/6 s. A material trajectory is x proportional to t+d and y proportional to its reciprocal. It has constant horizontal speed and the specified vertical acceleration at time zero.',
    quantities: [[1/(5/6),1.2],[-.25/(5/6),-.30],[1.2**2*.25,.36],[2*.25/(5/6)**2,.72]],
  },
  {
    week: '05',
    rationale: 'Apply the signed flux integral separately to each constant-speed half. A density averaged over the full section would incorrectly multiply zero net discharge.',
    quantities: [[.08*2/2,.08],[.08*1.2,.096],[.08*.9,.072],[.08*(1.2-.9),.024]],
  },
  {
    week: '06',
    rationale: 'Each half transports its own mass rate times its velocity. The mass-weighted mean velocity exceeds the area-weighted mean in this example.',
    quantities: [[1000*.001*(1**2+5**2),26],[1000*.002*3**2,18],[1000*.002*2**2,8]],
  },
  {
    week: '07',
    rationale: 'An equal pressure and kinetic term at each end leaves only the specific potential energy change. Multiply by mass rate to recover the loss power.',
    quantities: [[900*.004,3.6],[9.8*1.8,17.64],[3.6*17.64,63.504]],
  },
  {
    week: '08',
    rationale: 'At the top wall, the pressure gradient supplies positive fluid traction Gh/2, while the wall-driven component opposes positive wall speed. Compare both contributions at the zero crossing and above it.',
    quantities: [[.04*.5/.002,10],[2*.04*.5/.002**2/1000,10],[14e3*.002/2,14],[14e3*.002/2-.04*.5/.002,4]],
  },
  {
    week: '09',
    rationale: 'At fixed U the product gL and the ratio L/ν must match separately. Verify the two dimensionless values with common speed 2 m/s and prototype kinematic viscosity 10⁻⁵ m²/s.',
    quantities: [[1/.4,2.5],[5*10,50],[.4*5*2.5*10,50],[2*(.4*5)/(.4*1e-5),2*5/1e-5],[2/Math.sqrt(2*25),2/Math.sqrt(5*10)]],
  },
  {
    week: '10',
    rationale: 'Compare the fraction of the plate reached at two fixed fractions of the integrated surface drag and then check an incorrectly assumed uniform shear.',
    quantities: [[.80*(12/24)**2,.20],[.80*(6/24)**2,.05],[24*.05/.80,1.5]],
  },
  {
    week: '11',
    rationale: 'Equal cross sections turn the volume ratio into a velocity ratio. Equating the head loss computed from either speed gives the converted coefficient independently of the value of gravity.',
    quantities: [[2/5,.4],[1.5*(2/5)**2,.24],[1.5*2**2,6],[.24*5**2,6]],
  },
  {
    week: '12',
    rationale: 'Evaluate the scaled pump head at the new flow and verify that lift plus loss gives the same head. Compare the resulting flow ratio to 1.2.',
    quantities: [[Math.sqrt((10-6)/4),1],[Math.sqrt((1.2**2*10-6)/4),1.45,.005],[14.4-2.1,12.3],[6+3*2.1,12.3]],
  },
  {
    week: '13',
    rationale: 'The thermal energy ratio follows from the stagnation enthalpy balance with constant specific heat. Taking the square root removes the common gas properties.',
    quantities: [[315/(1+.2*.5**2),300],[(Math.sqrt(315/300)-1)*100,2.47,.005]],
  },
  {
    week: '14',
    rationale: 'Mix one mass unit at 32 °C with three at 24 °C. Equal densities recover the same volume split. For different densities the volume fraction changes even at fixed mass fraction.',
    quantities: [[(32+3*24)/4,26],[1/4,.25],[(1/2)/(1/2+3),1/7]],
  },
] satisfies Review[]
