import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Normalize to 100 starts on each route. Compare their total costs per accepted unit, then solve for the accepted count on A at equal average cost.',
    quantities: [[1800/72,25],[2000/90,22.22,.005],[1800/(2000/90),81]],
  },
  {
    week: '02',
    rationale: 'The scale factor appears cubed in volume and squared in cooling area. Calculate the new modulus and compare squared moduli to recover the time ratio.',
    quantities: [[60/120,.5],[60*2**3,480],[120*2**2,480],[(1/.5)**2,4],[.03*60,1.8],[.03*480,14.4]],
  },
  {
    week: '03',
    rationale: 'The ratio for each increment uses its own starting and finishing heights. Multiplying those ratios recovers 36/18.',
    quantities: [[Math.log(36/27),.288,.0005],[Math.log(27/18),.405,.0005],[Math.log(36/27)+Math.log(27/18),.693,.0005]],
  },
  {
    week: '04',
    rationale: 'Compute the developed length for example outside legs 30 and 40 mm, thickness 2 mm, bend factor 0.4 and radii 3 then 5 mm. Take the signed difference.',
    quantities: [[(70-2*(5+2)+Math.PI/2*(5+.8))-(70-2*(3+2)+Math.PI/2*(3+.8)),-.858,.0005]],
  },
  {
    week: '05',
    rationale: 'Continuity implies uncut thickness of 0.1 mm, so dividing force by uncut area gives 450 MPa or 0.45 J/mm³.',
    quantities: [[90*1.2,108],[2*.3*.4*1000,240],[108/240,.45],[90/(2*.3*.4/1.2)/1000,.45]],
  },
  {
    week: '06',
    rationale: 'The annulus has outer radius 25 mm and inner radius 20 mm. Compare their squared difference to the thin-ring approximation evaluated at the outside.',
    quantities: [[(25**2-20**2)*20,4500],[50*5*20,5000],[100*(5000/4500-1),11.1,.05]],
  },
  {
    week: '07',
    rationale: 'Raise the time ratio to the fitted exponent and multiply by the speed ratio to recover the constant wear relation.',
    quantities: [[1/1.25**4,.4096],[1.25*.4096,.512],[1.25*.4096**.25,1],[1.25**(1-1),1]],
  },
  {
    week: '08',
    rationale: 'Reconstruct the finished volume by adding the measured floor volume and inferred wall volume. Their sum must equal 12000 mm³.',
    quantities: [[6000*2,12000],[(12000-3000*1.6)/9000,.8],[12000/(3000+9000),1],[3000*1.6+9000*.8,12000]],
  },
  {
    week: '09',
    rationale: 'Take initial dimensions 100 by 100 by 10. The final solid volume equals 0.9 times 96 times 95 times final thickness and must equal 72000.',
    quantities: [[.72/.90,.8],[72000/(.90*96*95*10),.8772,.00005],[.72*100*100*10,72000]],
  },
  {
    week: '10',
    rationale: 'Add the two forces recovered from stress times area, then divide each by its own stiffness to verify compatible displacements.',
    quantities: [[.6/12,.05],[4000*.05/100,2],[8000*.05/100,4],[(2+4)*100,600]],
  },
  {
    week: '11',
    rationale: 'For side-normal contact the yaw term comes from the cross product of vertical rotation with position. Translation cancels from the two-contact difference.',
    quantities: [[120*.00025,.03],[(.01+60*.00025)-(.01+60*.00025),0]],
  },
  {
    week: '12',
    rationale: 'Subtract the offset from half-width and divide by three standard deviations to obtain the same index as the penalty formula.',
    quantities: [[18/(6*2),1.5],[9-4.2,4.8],[4.2/6,.7],[(9-4.2)/6,.8]],
  },
  {
    week: '13',
    rationale: 'For a typical accounting hour, sum the unit-minutes from each exit population and divide by the total exits. Divide by 60 instead for average inventory.',
    quantities: [[30*12/60,6],[6*5/60,.5],[(30*12+6*5)/36,10.83,.005]],
  },
  {
    week: '14',
    rationale: 'Compute the clean-sample probability at the proposed count and the adjacent smaller count. Only the larger count should meet the selected tail threshold.',
    quantities: [[Math.ceil(Math.log(.10)/Math.log(.98)),114],[.98**113,.10199,.000005],[.98**114,.09995,.000005]],
  },
] satisfies Review[]
