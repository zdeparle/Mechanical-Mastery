import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 0,
    why: 'One mole of formula units contributes two moles of water. The dry-to-water mass ratio uses the combined water mass.',
    quantities: [[2*18,36],[144/(2*18),4],[9*144/180,7.2]],
  },
  {
    week: '02', start: 2, pause: 1,
    why: 'Electron count equals proton count minus signed ionic charge. The unscreened nuclear attraction at fixed radius scales with proton count.',
    quantities: [[8-(-2),10],[11-1,10],[12-2,10],[12/8,1.5]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'Reflection symmetry leaves only a bisector component. The squared resultant divided by μ² is 2 + 2 cos θ.',
    quantities: [[Math.sqrt(2+2*Math.cos(2*Math.PI/3)),1],[2+2*Math.cos(Math.PI),0]],
  },
  {
    week: '04', start: 1, pause: 2,
    why: 'Capture multiplies the converted fraction. The difference between ideal and actual collection, divided by theoretical product, is the available improvement.',
    quantities: [[25*.8*.9,18],[100*.8*(1-.9),8]],
  },
  {
    week: '05', start: 2, pause: 0,
    why: 'Dry moles correspond to total pressure minus vapor pressure. With oxygen moles and T/V fixed, added vapor only dilutes the wet mole fraction.',
    quantities: [[100-4,96],[.21*96,20.16],[20.16/100,.2016]],
  },
  {
    week: '06', start: 0, pause: 1,
    why: 'Relative to A, the molar enthalpies of B and C are +30 and −45 kJ/mol. Subtracting endpoints gives the path-independent change.',
    quantities: [[-45-30,-75]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'Sensible heating consumes mcΔT before the plateau. The outstanding budget is the full sensible-plus-latent requirement less the energy already supplied.',
    quantities: [[.5*2*10,10],[.5*(2*10+100)-30,30]],
  },
  {
    week: '08', start: 1, pause: 0,
    why: 'The two pure mechanisms preserve different quantities. The proposed final inventory lies strictly between the two ideal values.',
    quantities: [[8*.0225,.18],[10*.02,.2],[8*.02,.16]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'A common Arrhenius factor divides out. For a first-order half-life, k t = ln 2, so the time ratio is the reciprocal of the rate ratio.',
    quantities: [[6000*(1/300-1/320),1.25],[Math.exp(-1.25),.2865047969]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'The stoichiometric sum is −1 + 1 + 1 = 1. Dividing every concentration by two therefore divides the ideal reaction quotient by two.',
    quantities: [[-.2+.2+.2,.2],[.25*.25/.25,.25]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'The approximation drops only the x subtracted from C. Restoring it decreases the positive concentration solution. The stable quadratic form avoids subtracting close positive values.',
    quantities: [[Math.sqrt(1e-5*.1),.001],[2*1e-5*.1/(Math.sqrt(1e-10+4*1e-5*.1)+1e-5),.0009950125,1e-10]],
  },
  {
    week: '12', start: 0, pause: 1,
    why: 'At Q = K the actual reaction driving force is zero. The log difference produced by doubling Q is ln 2 and the new ratio remains below one.',
    quantities: [[4/20,.2],[8.314*300*Math.log(2),1728.85,.02]],
  },
  {
    week: '13', start: 2, pause: 0,
    why: 'Divalent dissolution transfers two electrons per atom. Allocating a fraction of total charge to that reaction scales the lost mass by the same fraction.',
    quantities: [[.002*3600/96485,.00007462248,1e-9],[.75*.002*3600*56000/(2*96485),1.5671,.0001]],
  },
  {
    week: '14', start: 1, pause: 2,
    why: 'Steady energy balance imposes equal heat rates in series. Letting k tend to infinity sends L/(kA) to zero, preserving the contact contribution.',
    quantities: [[.003/(150*.005),.004],[100*.02,2]],
  },
] satisfies Evidence[]
