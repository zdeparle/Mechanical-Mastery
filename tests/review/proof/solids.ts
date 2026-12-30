import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'The same force acts over twice a circular cross section for shear and a projected rectangle for bearing. Unit thickness tests the equality and the stated stress ratio.',
    quantities: [[2/Math.PI,.637,.0005],[2/Math.PI/(2/Math.PI)**2,1/(2/Math.PI)]]},
  {week: '02', rationale: 'An axial load increment multiplies each compliance. Check both pieces and their total against the crosshead motion.',
    quantities: [[1/(1/6-1/9),18],[1.8/9,.20],[1.8/18,.10],[.2+.1,1.8/6]]},
  {week: '03', rationale: 'Integrate the diameter law from 9 to 16 mm. The difference of reciprocals divided by diameter change is the inverse square of the equivalent diameter.',
    quantities: [[1/Math.sqrt((1/9-1/16)/7),12],[(12/9)**2,16/9]]},
  {
    week: "04", rationale: "Use a total force increment of 5 N. Equal extension gives rod increments of 3, 1 and 1 N. Moments sum to zero about the point of application.",
    quantities: [[(.6+1.2)/5,.36],[3*.36-(.6-.36)-(1.2-.36),0]],
  },
  {week: '05', rationale: 'Use unit solid radius. The tube area remains unchanged, and surface stress per unit torque equals outside radius divided by polar moment.',
    quantities: [[Math.SQRT2**2-1,1],[Math.SQRT2**4-1,3],[Math.SQRT2/(Math.SQRT2**4-1),.47,.005]]},
  {
    week: "06", rationale: "Integrating horizontal strips above and below the hole at full width and across it at reduced width recovers the stated second moment. Curvature is inversely proportional to rigidity.",
    quantities: [[12*8,96],[2*2*12+4*6,72],[2*12*4**3/3,512],[2*6*2**3/3,32],[2*(12*(4**3-2**3)+6*2**3)/3,480],[512/480,16/15]],
  },
  {week: '07', rationale: 'Integrate the even quadratic exactly on each side and compare the central and outer contributions. The normalized field averages two thirds.',
    quantities: [[(1/2-(1/2)**3/3)/(1-1/3),11/16],[1-11/16,5/16],[1-.5**2,3/4],[(2-2/3)/2,2/3]]},
  {week: '08', rationale: 'Compute the left and right chord slopes separately in SI units. Their change across the midpoint spacing gives the stated positive curvature.',
    quantities: [[((-.8+.6)*1e-3/.4-(-.6e-3/.4))/.4,.0025]]},
  {week: '09', rationale: 'Symmetry of mixed energy derivatives gives reciprocal flexibility. The second force is a third of the first.',
    quantities: [[.36/90*30,.12],[90*.12,30*.36]]},
  {week: '10', rationale: 'A unit normal proportional to (1,2) produces zero opening when multiplied by the principal-stress tensor and dotted back into the normal. Its tangent projection has magnitude 36 MPa.',
    quantities: [[72/18,4],[(72-18*4)/5,0],[Math.abs((-2*72-2*18)/5),36]]},
  {week: '11', rationale: 'Project the same tensor twice onto the two grids. Subtracting cancels every even contribution in the angle.',
    quantities: [[Math.sin(2*15*Math.PI/180),.5],[-130*2*Math.sin(Math.PI/12)*Math.cos(Math.PI/12),-65]]},
  {week: '12', rationale: 'Take hoop and axial stresses in the ratio two to one and divide the coupled strains. Their common modulus cancels.',
    quantities: [[(1-2*.3)/(2-.3),4/17],[4/17,.235,.0005],[(1-2*.5)/(2-.5),0]]},
  {week: '13', rationale: 'For normalized axial and shear stress each one half at yield, find both in-plane eigenvalues and include the zero principal stress in the distortion-energy expression.',
    quantities: [[Math.sqrt(((Math.sqrt(5)/2)**2+((1+Math.sqrt(5))/4)**2+((1-Math.sqrt(5))/4)**2)/2),1],[Math.sqrt((1-.5**2)/3),.5]]},
  {
    week: '14', rationale: "Use MPa throughout, evaluate either side of the one-decimal boundary and check the inverse-square drop.",
    quantities: [[Math.PI*Math.sqrt(180000/200),30*Math.PI],[Math.floor(300*Math.PI)/10,94.2],[Math.ceil(300*Math.PI)/10,94.3],[Math.sign(180000*Math.PI**2/94.2**2-200),1],[Math.sign(180000*Math.PI**2/94.3**2-200),-1],[180000*Math.PI**2/(60*Math.PI)**2,50]],
  },
] satisfies Review[]
