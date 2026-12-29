import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'For each wall multiply signed speed by the traction exerted on the fluid. The sum also equals the volume dissipation rate μ times shear rate squared times the gap.',
    quantities: [[.06*(3-1)/.002,60],[-60*1,-60],[60*3,180],[.06*(2/.002)**2*.002,120],[60-(-60),120]],
  },
  {
    week: '02',
    rationale: 'Compare line-liquid depths of 1.2 and 0.75 m. Their hydrostatic contributions differ by precisely the required tap pressure difference.',
    quantities: [[800*9.8*(1.2-.75)/1000,3.528],[800*9.8*1.2-800*9.8*.75,3528]],
  },
  {
    week: '03',
    rationale: 'Integrate the pressure and its first moment separately. Equal rectangular and triangular forces give a simple average of the lever arms.',
    quantities: [[(.5+2/3)/2,7/12],[(.5/2+1/3)/(.5+1/2)*2.4,1.4]],
  },
  {
    week: '04',
    rationale: 'The squared speed equals Ω² times radius squared. Dividing it by radius independently recovers centripetal acceleration.',
    quantities: [[(-3)*(-18)+6*(-9),0],[(3**2+6**2)/Math.hypot(2,1),9*Math.sqrt(5)],[Math.hypot(-18,-9),9*Math.sqrt(5)]],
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
    rationale: 'The pressure-driven flow alone pulls both walls equally, each carrying half the pressure gradient times gap. Add the opposing Couette stress to determine net traction.',
    quantities: [[2*.04*.5/.002**2,10000],[14000*.002/2,14],[-.04*.5/.002,-10],[.04*(14000*.002/(2*.04)-.5/.002),4]],
  },
  {
    week: '09',
    rationale: 'Substitute the proposed ratios into U divided by the square root of gL and UL divided by ν. Both ratios of dimensionless groups return unity.',
    quantities: [[Math.sqrt(.25),.5],[.25**1.5,.125],[.5*.25/.125,1],[.5*.25,1/8]],
  },
  {
    week: '10',
    rationale: 'Equal accumulated forces act on areas in a one-to-three ratio. The second interval integral is the difference of two square roots times two.',
    quantities: [[Math.sqrt(.2/.8),.5],[Math.sqrt(.8)-Math.sqrt(.2),Math.sqrt(.2)],[.6/.2,3]],
  },
  {
    week: '11',
    rationale: 'A 1.5 diameter ratio gives a 2.25 area ratio and inverse velocity ratio. Compare kinetic energy lost per unit mass by either convention.',
    quantities: [[.32*1.5**4,1.62],[.32*4.5**2,6.48],[1.62*2**2,6.48]],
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
    rationale: 'A branch’s thermal load divided by its own capacity rate gives its temperature rise. Weighting the unequal rises by flow recovers the original mixed temperature.',
    quantities: [[120/(4000*.02),1.5],[120/(4000*.01),3],[120/(4000*.03),1],[(.01*3+.03*1)/.04,1.5]],
  },
] satisfies Review[]
