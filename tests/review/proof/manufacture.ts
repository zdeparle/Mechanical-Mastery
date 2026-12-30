import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The unscreened finishing bill is 200 times the finish cost. The screened bill includes only 170 finishes plus 200 screen fees. Both policies deliver the same number of accepted units in the comparison.',
    quantities: [[200*(1-.85),30],[30*16,480],[480/200,2.40],[170*16+200*2.40,200*16]],
  },
  {
    week: '02',
    rationale: 'Compute each modulus independently using twice the plan area as the cooling area. Convert cubic millimeters to cubic centimeters before evaluating the deficit.',
    quantities: [[5000*8/1000,40],[15000*8/1000,120],[40000/(2*5000),4],[120000/(2*15000),4],[.04*40,1.6],[.04*120,4.8]],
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
    rationale: 'At fixed speed–life constant and exponent 1/3, cubing both sides makes life inversely proportional to speed cubed. Multiply by speed to obtain the distance and check the threshold condition.',
    quantities: [[1.5**(-3),8/27],[1.5*(8/27),4/9],[1.5*Math.cbrt(8/27),1]],
  },
  {
    week: '08',
    rationale: 'An area-weighted mean cannot be lower than every thickness contributing to it. Compare uniform walls with the same total volume redistributed between two equal-area patches.',
    quantities: [[.20*1.8+.80*1.3,1.4],[(.9+1.7)/2,1.3],[.2*1.8+.4*.9+.4*1.7,1.4],[1-.9,.1]],
  },
  {
    week: '09',
    rationale: 'Normalize original volume to one. The final area is common to both trials. The final volume varies with measured density and hence predicts different thicknesses.',
    quantities: [[.68/.85,.8],[.8/(.98*.94),.8684324793747287],[.68/.80,.85],[.85/(.98*.94),.9227095093356484]],
  },
  {
    week: '10',
    rationale: 'Add the two forces recovered from stress times area, then divide each by its own stiffness to verify compatible displacements.',
    quantities: [[.6/12,.05],[4000*.05/100,2],[8000*.05/100,4],[(2+4)*100,600]],
  },
  {
    week: '11',
    rationale: 'A line through the outer pair requires a uniform slope. The middle discrepancy is positive into the workpiece. A separate line through the right pair leaves a gap at the left stop.',
    quantities: [[(8-2)/120,.05],[2+40*.05,4],[11-4,7],[(11-8)*40/(120-40),1.5],[11+1.5,12.5],[12.5-2,10.5]],
  },
  {
    week: '12',
    rationale: 'Equal positive capability fixes the nearer tail under normality. At fixed total tolerance, off-centering while keeping the same standardized nearer limit requires a smaller spread, increasing the standardized far distance.',
    quantities: [[12/4,3],[(12-3)/3,3],[(12+3)/3,5],[Math.min(3,5)/3,1]],
  },
  {
    week: '13',
    rationale: 'Sum the residence times of units in both classes over a long observation horizon. Taking the ratio removes the common horizon and weights the departure fractions by class duration.',
    quantities: [[10*27,270],[10*27+90*9,1080],[270/1080,.25]],
  },
  {
    week: '14',
    rationale: 'Condition repeated tests on the single part’s status. The excess probability of a clean result compared with independent parts is p(1−p)s², strictly positive for the stated range.',
    quantities: [[(1-.10*.80)**2,.8464],[.90+.10*(1-.80)**2,.904],[.10*.90*.80**2,.904-.8464]],
  },
] satisfies Review[]
