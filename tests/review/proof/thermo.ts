import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'Density and its reciprocal are functionally dependent. Simultaneous scaling of both extensive variables gives an independent counterexample to inference of mass from the two ratios.',
    quantities: [[1/625,.0016],[625*.0016,1],[10/.016,625]],
  },
  {
    week: '02',
    rationale: 'Changing x by one traverses the full enthalpy difference. Since the map is affine at fixed pressure, the inverse measurement sensitivity is exactly the reciprocal gap.',
    quantities: [[3/600,.005],[3/60,.05]],
  },
  {
    week: '03',
    rationale: 'Substitute V/m for specific volume and isolate mass. Evaluating the difference against each denominator distinguishes the fractional shortfall from its inverse correction.',
    quantities: [[4.7/.94,5],[(5-4.7)/5,.06],[(5-4.7)/4.7,.06382979,1e-8]],
  },
  {
    week: '04',
    rationale: 'Moving the control surface changes the transfer mechanism at that crossing. The integrated input power raises total package energy. Subtracting heater storage leaves the transfer into the gas.',
    quantities: [[35*80/1000,2.8],[35*80/1000-.4,2.4]],
  },
  {
    week: '05',
    rationale: 'Write p₂V₂ as p₁V₁ times exp[(1−n) ln(V₂/V₁)]. The first-order term gives the logarithmic limit. Additivity of logs checks the two expansions.',
    quantities: [[9*Math.log(2),6.23832463,1e-8],[9*Math.log(4),2*9*Math.log(2)]],
  },
  {
    week: '06',
    rationale: 'The control-surface work is pressure times swept volume. Calculating on a tenth-kilogram basis tests the conversion between total and specific quantities.',
    quantities: [[180*.36,64.8],[.1*.36,.036],[180*.036,6.48],[.1*64.8,6.48]],
  },
  {
    week: '07',
    rationale: 'Constant stagnation enthalpy bounds the static rise. Substitution into the exit kinetic-energy expression independently exposes a negative square for the proposed state.',
    quantities: [[70**2/2000,2.45],[70**2-2*3000,-1100]],
  },
  {
    week: '08',
    rationale: 'Add the same offset to each inlet enthalpy before dividing by total flow. It survives once. Constant specific heat therefore permits a Celsius average as well as a Kelvin average.',
    quantities: [[(5*7+1*7)/(5+1),7],[5/6+1/6,1]],
  },
  {
    week: '09',
    rationale: 'From the reservoir entropy inequality, rejected heat divided by T_H cannot be less than absorbed heat divided by T_L. Equality gives the stated lower limit and the linear change with rejection temperature.',
    quantities: [[6*15/250,.36],[6*(310/250-1)-6*(295/250-1),.36]],
  },
  {
    week: '10',
    rationale: 'Steady storage vanishes. With heat present, the entropy supplied exactly accounts for the stream increase. Suppressing the heat term changes the inferred generation, subject to a separate energy balance.',
    quantities: [[63/350,.18],[.18-63/350,0],[.18-0/350,.18]],
  },
  {
    week: '11',
    rationale: 'Entropy generation raises outlet entropy in these adiabatic devices. At fixed pressure the positive slope dh/ds = T raises enthalpy, reducing work delivery and increasing work demand.',
    quantities: [[.75*90,67.5],[90/.75,120],[67.5/90,.75],[90/120,.75]],
  },
  {
    week: '12',
    rationale: 'The only variable terms in net work per heat capacity are −T₃/a − T₁a. Their negative sum is greatest when both positive terms have equal magnitude by the arithmetic–geometric mean inequality.',
    quantities: [[Math.sqrt(1120/280),2],[Math.sqrt(1120*280),560],[1120*(1-1/4)-280*(4-1),0]],
  },
  {
    week: '13',
    rationale: 'Subtracting compressor work from condenser rejection removes discharge enthalpy identically. The remaining difference equals evaporator duty for an isenthalpic valve. Reported work still changes the cooling COP.',
    quantities: [[166-32,134],[173-39,134],[134/32,4.1875],[134/39,3.43589744,1e-8]],
  },
  {
    week: '14',
    rationale: 'Integrating C times one minus T₀/T from the lower to the upper stream temperature gives the logarithm. The integrand increases monotonically, giving the two rectangle bounds.',
    quantities: [[450-360,90],[90-300*Math.log(450/360),23.05693,.00001],[90*(1-300/360),15],[90*(1-300/450),30]],
  },
] satisfies Review[]
