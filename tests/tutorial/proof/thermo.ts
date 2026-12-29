import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 0,
    why: 'The vent compares the gas with the same air that acts on the underside. Holding gas pressure fixed while increasing the opposing pressure subtracts 10 kPa times area.',
    quantities: [[(316-96)*1000*.004,880],[(96-106)*1000*.004,-40]],
  },
  {
    week: '02', start: 0, pause: 2,
    why: 'For equal occupied volume the mass ratio is vf/vg. In the supplied state the phase masses weight the specific volumes, and summing those products recovers the entire occupied volume.',
    quantities: [[.001043/1.694,.0006157,1e-7],[.010*1.694/(.010*1.694+.990*.001043),.9425,.00005]],
  },
  {
    week: '03', start: 2, pause: 1,
    why: 'The integral of an affine function equals width times its midpoint value. For an ideal gas, integrating cp − R over the same interval supplies an independent internal-energy calculation.',
    quantities: [[.90+.0004*450,1.08],[(.90-.28)*(600-300)+.0002*(600**2-300**2),240]],
  },
  {
    week: '04', start: 1, pause: 2,
    why: 'The pressure force at the gas boundary accounts for atmosphere plus load. Applying the same piston balance at two room pressures gives the difference in load work.',
    quantities: [[160*.020,3.2],[((160-120)-(160-100))*.020,-.40]],
  },
  {
    week: '05', start: 0, pause: 1,
    why: 'Equal pV verifies the ideal isotherm. At every interior volume the constant starting pressure lies above the isotherm. Its extra area equals its extra net heat.',
    quantities: [[300*.10-150*.20,0],[300*(.20-.10)-300*.10*Math.log(.20/.10),9.20558,.000005]],
  },
  {
    week: '06', start: 2, pause: 1,
    why: 'Recombining the outlets conserves the enthalpy delivered by the separator. The specified first exit fixes its own rate, so a change in heat loss acts entirely on the remaining stream.',
    quantities: [[(3*500-30)/3,490],[(3*500-30-2*400)/(3-2),670],[30*.5/(3-2),15]],
  },
  {
    week: '07', start: 0, pause: 2,
    why: 'Flow work plus internal energy is conserved across the insulated throttle when kinetic and potential effects vanish. The equilibrium quality slope at fixed outlet pressure is the reciprocal enthalpy gap.',
    quantities: [[(260-200)/(400-200),.3],[(280-200)/(400-200)-.3,.1]],
  },
  {
    week: '08', start: 1, pause: 2,
    why: 'The inlet carries cpT per unit mass on a common reference and initial storage contributes cvT. With k greater than one the final temperature falls as the initial fraction increases.',
    quantities: [[300*(1+(1.4-1)*2/3),380],[300*(1+(1.4-1)/3),340]],
  },
  {
    week: '09', start: 0, pause: 0,
    why: 'Only the working substance is cyclic. The alternate ledger returns zero net energy change and gives a nonnegative entropy change of the two reservoirs, which establishes consistency without validating a specific device.',
    quantities: [[100-50-50,0],[1-300/500,.4],[100-35-65,0],[65/300-100/500,1/60]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'The inflowing heat transports entropy evaluated at its crossing temperature. Exergy destruction depends on the environmental temperature multiplying the residual generation while that generation stays fixed.',
    quantities: [[.9-300/400,.15],[300*(.9-300/400),45],[(320-300)*(.9-300/400),3]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'The definition divides two changes in kinetic energy. Recovering only the increase preserves the zero-gain limit, and the trial speed gives a smaller gain ratio than the target.',
    quantities: [[(400**2-100**2)/(500**2-100**2),.625],[Math.hypot(Math.sqrt(.8)*500,Math.sqrt(.2)*100),449.4441,.0001]],
  },
  {
    week: '12', start: 2, pause: 1,
    why: 'Isentropic temperatures depend on pressure ratio through a common exponent. The positive temperature difference from turbine exhaust to compressor discharge allows preheating downstream of compression with constant shaft work.',
    quantities: [[8**(2/7),1.811447,.000001],[1350/8**(2/7)-300*8**(2/7),201.83,.01],[1.005*((1350-300*8**(2/7))-(1350/8**(2/7)-300)),363.11,.05]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'The evaporator spans the cycle closure in compressor-first order. At fixed total cooling the product of mass flow and evaporator enthalpy gain stays constant.',
    quantities: [[12/(410-250),.075],[1-(410-250)/(410-230),1/9],[12*(450-410)/(410-250),3]],
  },
  {
    week: '14', start: 2, pause: 0,
    why: 'The affine residual reaches its upper extreme with input high and all negative-coefficient outputs low. Fixing input at its center puts closure exactly at the output corner.',
    quantities: [[4040-1390-1670-940,40],[4000-1390-1670-940,0],[10+30+10,50]],
  },
] satisfies Evidence[]
