import type { Review } from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Account separately for removed and retained molecules and recover the original mass from their inferred stoichiometric ratio.",
    quantities: [[(11.6-8)/18/(8/120),3],[120+3*18,174],[8*174/120,11.6]],
  },
  {
    week: "02", rationale: "Check the energy ratio at equal counts and recover equal total energy with unequal integer counts.",
    quantities: [[615/410,1.5],[2/410,3/615],[3/2-1,.5]],
  },
  {week: '03', rationale: 'The transverse components at plus and minus 120 degrees cancel, while the two parallel components remove the original third vector.',
    quantities: [[Math.cos(2*Math.PI/3),-.5],[Math.sin(2*Math.PI/3)+Math.sin(4*Math.PI/3),0]]},
  {week: '04', rationale: 'Extent is scaled inversely to the written coefficients. Independently compare consumption in moles in both conventions.',
    quantities: [[-2*.9,-1.8],[-6*.3,-1.8],[.9/3,.3]]},
  {
    week: "05", rationale: "Close each calculation on the absolute scale before subtracting atmospheric pressure to recover the hypothetical doubled state.",
    quantities: [[95+19,114],[95+38,133],[288*133/114,336],[2*114-95,133]],
  },
  {
    week: "06", rationale: "Calculate the two total capacities and check the reconstructed heat split for each fill.",
    quantities: [[720/3,240],[720/1.5,480],[(480-240)/(140-60),3],[240-60*3,60],[140*3*1.5,630],[60*1.5,90],[60*3,180],[(60*3+60)*3,720]],
  },
  {
    week: "07", rationale: "Calculate net powers by removing the common 21 W and recover identical latent energies before converting grams to kilograms.",
    quantities: [[(101-61)/(1/120-1/240),9600],[(61-21)*240,9600],[(101-21)*120,9600],[9600/.08/1000,120]],
  },
  {
    week: "08", rationale: "Check the two individual solute amounts and verify the solvent mass balance. A simple arithmetic mean would give 0.16 mol/kg for the wrong weighting.",
    quantities: [[.24*.75,.18],[.08*.25,.02],[(.18+.02)/(.75+.25),.20],[(.24+.08)/2,.16]],
  },
  {week: '09', rationale: 'For a second-order law integrate between each pair of endpoints separately. The reciprocal intervals have ratio two and the log intervals ratio one.',
    quantities: [[(4-2)/(2-1),2],[Math.log(.5/.25)/Math.log(1/.5),1]]},
  {week: '10', rationale: 'Product and quotient rules follow by collecting the shared intermediate activity. With activities 1, 2, 3, 4, 5 in order, both identities hold directly.',
    quantities: [[(3/(1*2))*(5/(3*4)),5/(1*2*4)],[(3/2)/(5/12),3**2*4/(2*5)]]},
  {week: '11', rationale: 'Scale one equilibrium activity by three, then substitute back into the solubility product to recover the inverse change of the other activity.',
    quantities: [[(.006/.09)/(.006/.03),1/3]]},
  {
    week: '12', rationale: "Compare successive differences of natural logarithms with the combined change over both steps.",
    quantities: [[.45/.15,3],[1.35/.45,3],[1.35/.15,9],[Math.log(.45)-Math.log(.15),Math.log(3)],[Math.log(1.35)-Math.log(.15),2*Math.log(3)]],
  },
  {week: '13', rationale: 'Electrical work per charge is unchanged when both quantities scale together. The kilo prefixes cancel.',
    quantities: [[180/120,1.5],[360/240,1.5]]},
  {
    week: '14', rationale: "Use the new 2% dilation on all three axes. Compare the exact density change with its linear estimate and close the mass balance.",
    quantities: [[1/1.02**3,.9423,.00005],[1-3*.02,.94],[1.02**3*(1/1.02**3),1]],
  },
] satisfies Review[]
