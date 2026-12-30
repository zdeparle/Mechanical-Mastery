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
    rationale: 'Equal pV divided by equal ZT fixes nRᵤ. For identical occupied volumes the inverse mass ratio is the ratio of specific volumes, which supplies a second check.',
    quantities: [[.25*28,7],[.25*44,11],[7/11,28/44],[(1/7)/(1/11),44/28]],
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
    rationale: 'A datum shift adds C through specific internal energy alone. The pressure work per mass is unaffected. Integrating the additional inlet energy rate C times mass rate gives the storage correction by mass conservation.',
    quantities: [[35*2.4,84],[35*2,70],[35*(2.4-2),14],[84-70,14]],
  },
  {
    week: '07',
    rationale: 'Constant stagnation enthalpy bounds the static rise. Substitution into the exit kinetic-energy expression independently exposes a negative square for the proposed state.',
    quantities: [[70**2/2000,2.45],[70**2-2*3000,-1100]],
  },
  {
    week: '08',
    rationale: 'With the same fluid and a common constant specific heat, both the enthalpy datum and the Celsius temperature offset survive a mass-weighted mean exactly once. Balancing the two stream enthalpy changes gives an independent outlet check.',
    quantities: [[(5*7+1*7)/(5+1),7],[5/6+1/6,1],[5*(30-35)+(60-35),0],[5*(37-42)+(67-42),0],[42-35,7]],
  },
  {
    week: '09',
    rationale: 'At the reversible limit the rejected heat per unit cooling equals the ratio of absolute temperatures. Holding cooling fixed makes the increment of rejection equal to the extra work.',
    quantities: [[6*15/250,.36],[6*(310/250-1)-6*(295/250-1),.36]],
  },
  {
    week: '10',
    rationale: 'Balance the wall alone as a closed steady region. Its outward entropy rate minus the entering rate must come from internal generation. This gives the same difference as subtracting nested balances.',
    quantities: [[24/400,.06],[24/320,.075],[24*(1/320-1/400),.015]],
  },
  {
    week: '11',
    rationale: 'Apply the steady energy equation to the cooled case. At equal stream entropies, outgoing entropy transfer with rejected heat accounts for all generation inside the selected boundary.',
    quantities: [[85+9,94],[9/300,.03],[94-9,85]],
  },
  {
    week: '12',
    rationale: 'Differentiate the product and evaluate where specific work is stationary. A finite step also changes the specific work at higher order, so the sign guarantee is local.',
    quantities: [[180*(-.30),-54],[-54*(-.01),.54]],
  },
  {
    week: '13',
    rationale: 'Subtracting compressor work from condenser rejection removes discharge enthalpy identically. The remaining difference equals evaporator duty for an isenthalpic valve. Reported work still changes the cooling COP.',
    quantities: [[166-32,134],[173-39,134],[134/32,4.1875],[134/39,3.43589744,1e-8]],
  },
  {
    week: '14',
    rationale: 'Compute the entropy delivered to both receivers and multiply it by the reference temperature. The remaining delivered rate is 74 kW, equal to the sacrificed electric output. A higher hot fraction breaks the tie upward.',
    quantities: [[172.8+147.2,320],[172.8/320,.54],[172.8*(1-300/480),64.8],[147.2*(1-300/320),9.2],[320-300*(172.8/480+147.2/320),74],[300*(1/320-1/480),.3125]],
  },
] satisfies Review[]
