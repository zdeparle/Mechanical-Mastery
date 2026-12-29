import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Compute the signed flux difference across a control volume. Right flux minus left flux is 150 minus negative 240 W/m².',
    quantities: [[6*40,240],[-6*(-25),150],[(150-(-240))*.02,7.8]],
  },
  {
    week: '02',
    rationale: 'The log profile gives a resistance fraction of ln(2.5)/ln(4) at the arithmetic midpoint. It exceeds one half and confirms the larger gradient at small radius.',
    quantities: [[Math.sqrt(12*48),24],[24/12,2],[48/24,2],[Math.log(30/12)/Math.log(48/12),.660964,.000001]],
  },
  {
    week: '03',
    rationale: 'Set the hotter boundary to zero flux and integrate toward the colder face. The total heat per unit area times half the conduction resistance equals the critical difference.',
    quantities: [[200e3*.02,4000],[4000*.02/(2*4),10],[10/.02-200e3*.02/(2*4),0]],
  },
  {
    week: '04',
    rationale: 'Evaluate the two insulated-tip rates after dividing out the common factor m times conductivity, area and base excess. The two lengths have the same total perimeter area.',
    quantities: [[2*Math.tanh(1)/Math.tanh(2),1.58,.005],[2*Math.tanh(1)/Math.tanh(2),1+Math.tanh(1)**2]],
  },
  {
    week: '05',
    rationale: 'The ratio of the measured final rise to the initial slope supplies a second estimate of the time constant without using the input power.',
    quantities: [[9/.15,60],[9/12,.75],[60/.75,80],[12/.15,80]],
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
    rationale: 'The first half reduces the 40 K gap to 20 K. Repeating the same gap ratio gives 10 K at the exit. Divide the first temperature gain by the total gain.',
    quantities: [[70-.25*(70-30),60],[70-Math.sqrt(40*10),50],[(50-30)/(60-30),2/3]],
  },
  {
    week: '09',
    rationale: 'Compute the same acceleration scale from buoyancy and compare with the square of either signed velocity divided by length.',
    quantities: [[9.8*15/300,.49],[.49/(.5**2/.5),.98],[.49/((-.5)**2/.5),.98]],
  },
  {
    week: '10',
    rationale: 'For two equal gray plates the net difference in radiosity equals ε times the blackbody difference minus the reflected fraction times that net difference. Solve this scalar relation directly.',
    quantities: [[.6*700/(1+.4),300],[.6*700,420]],
  },
  {
    week: '11',
    rationale: 'Substitute the perturbation into the removal tangent. Subtract the resulting change from the unchanged input and divide by thermal capacity.',
    quantities: [[-4*.5,-2],[2/80,.025],[-4*.5/80,-.025]],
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
    rationale: 'The two paths take extra powers hA times the rise and the local radiative slope times area times the rise. Their sum must recover the power change.',
    quantities: [[.12*(9+6),1.8],[2.7/1.8,1.5],[9*.12*1.5+6*.12*1.5,2.7]],
  },
] satisfies Review[]
