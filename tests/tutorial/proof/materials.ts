import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'Both elastic extensions and axial stresses vary inversely with area. At the relaxed limit the admissible area must exceed or equal the larger lower bound.',
    quantities: [[12000*450/(180000*.5),60],[12000/150,80],[12000*450/(180000*80),.375]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'At fixed wavelength the sine ratio is the inverse spacing ratio. A mechanical interpretation further requires a suitable stress-free spacing under comparable conditions.',
    quantities: [[.21000/.21105,.9950248756],[(.21105-.21)/.21,.005]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'For the same mass, atom count scales as reciprocal molar mass. Equal molar masses cancel from the count ratio over the total.',
    quantities: [[(1/30)/(1/60),2],[(10/60)/(90/60+10/60),.1]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'The candidate direction has zero dot product with the cubic plane normal. Loading parallel to that normal makes the slip projection vanish.',
    quantities: [[1*1+1*(-1),0],[120/Math.sqrt(2)/Math.sqrt(2),60],[120*(1-1)/2,0]],
  },
  {
    week: '05', start: 1, pause: 0,
    why: 'For a fixed normalized threshold x² is proportional to Dt. Doubling depth multiplies the needed time by four, while quadrupling diffusivity divides that time by four.',
    quantities: [[3600*2**2,14400],[3600/4,900],[Math.sqrt(2.5e-11*3600)*1000,.3]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'The composition is a mass-weighted average bounded by the two phases. Swapping the phase masses reflects the overall composition about their midpoint.',
    quantities: [[(20+80)/2,50],[(6*.8+2*.2)/8,.65]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'A logarithmic midpoint is the geometric mean of positive endpoints. Inferring a midpoint fraction additionally requires a relation between fraction and log time.',
    quantities: [[Math.sqrt(4*100),20],[(1+99)/2,50],[(4+100)/2,52]],
  },
  {
    week: '08', start: 1, pause: 2,
    why: 'In a series displacement measurement the external extension is compliance times load. The force divided by undeformed area remains invariant to displacement correction.',
    quantities: [[8*.01,.08],[8000/20,400],[(.19-.08)/50,.0022]],
  },
  {
    week: '09', start: 0, pause: 1,
    why: 'For plane stress, K²/E reduces to Pa·m = J/m². At fixed stress intensity the result scales as reciprocal modulus.',
    quantities: [[(15e6)**2/200e9,1125],[(15e6)**2/400e9,562.5]],
  },
  {
    week: '10', start: 1, pause: 2,
    why: 'The two fractions are n/N for their respective levels, and their sum is commutative for complete blocks. After the first 6000 cycles the reversed order has used considerably less.',
    quantities: [[6000/60000,.1],[20000/400000,.05],[6000/400000,.015]],
  },
  {
    week: '11', start: 2, pause: 0,
    why: 'The rate ratio is 16 for a stress ratio of two, giving n = 4 under a common coefficient. Interpolation at 75 MPa assumes the exponent remains valid between the measurements.',
    quantities: [[3.2e-7/2e-8,16],[Math.log(16)/Math.log(2),4],[2e-8*1.5**4,1.0125e-7,1e-14]],
  },
  {
    week: '12', start: 0, pause: 1,
    why: 'At prescribed shortening the strain magnitude is fixed. Both the old and revised areas cancel from the late-to-initial force ratio in each test.',
    quantities: [[.015/3,.005],[(.7*240*.005)/(2*240*.005),.35]],
  },
  {
    week: '13', start: 2, pause: 0,
    why: 'Equal strain gives a stress ratio Ef/Em. Multiplying each by its area share sets a constant force fraction independent of load magnitude.',
    quantities: [[70/3,23.33333333],[4320*1.2/43.2,120],[8640*1.2/43.2,240]],
  },
  {
    week: '14', start: 1, pause: 2,
    why: 'Solving PL/(EA) = δ gives minimum mass proportional to density over modulus. Equal mass therefore requires a density ratio equal to the modulus ratio.',
    quantities: [[72/45,1.6],[2700*45/72,1687.5]],
  },
] satisfies Evidence[]
