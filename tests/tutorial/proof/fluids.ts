import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 2, pause: 1,
    why: 'No-slip Couette stress is proportional to velocity difference divided by gap. The two boundary powers have opposite signs, so net input equals drag times relative speed.',
    quantities: [[4*.25/.5,2],[(4/.02)/(.5/.00025),.10],[4*(.50-.10)/.5,3.2],[3.2*(.5-.1),1.28]],
  },
  {
    week: '02', start: 1, pause: 0,
    why: 'The pressure difference integrates to minus density times gravity times the signed rise. Rerouting without moving endpoints changes no head, while relocation raises the sensor by four meters.',
    quantities: [[850*9.81*2/1000,16.677],[-850*9.81*4/1000,-33.354],[140-850*9.81*4/1000,106.646]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'Pressure grows linearly with depth, so the force centroid is at two thirds of the gate height. The moment integral divided by the new lever arm gives twice the original latch force.',
    quantities: [[1000*9.81*1.5**3/3,11036.25],[1000*9.81*1.5**3/3/1.5,7357.5],[1000*9.81*1.5**3/3/.75,14715]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'The position is orthogonal to the velocity everywhere, preserving radius. Applying the spatial velocity gradient to the local velocity gives the inward acceleration.',
    quantities: [[.3*(-4*.4)+.4*(4*.3),0],[4*.5,2],[-4*(4*.5),-8]],
  },
  {
    week: '05', start: 1, pause: 0,
    why: 'Area weighting multiplies each speed by radius before integrating. For radius fraction s the cumulative flow fraction is 2s² − s⁴, giving seven sixteenths at half radius.',
    quantities: [[1.8*(1-1/3),1.2],[1.8/2,.9],[2*.5**2-.5**4,7/16],[.9*Math.PI*.02**2*1000,1.13097336,1e-8]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'Pressure acts opposite the outward section normals. The requested gauge load equals the pressure vector minus the fluid momentum rate, following reaction across the wall.',
    quantities: [[30000*.01-20*(0-2),340],[-20000*.01-20*(2-0),-240],[20*2,40]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'A static rise below the kinetic pressure reduction permits simultaneous head loss. A rise above that reduction would require negative passive loss for the specified uniform stations.',
    quantities: [[.5*1000*(6**2-2**2),16000],[(16000-12000)/(1000*9.81),.4077472,1e-7],[(16000-18000)/1000,-2]],
  },
  {
    week: '08', start: 1, pause: 0,
    why: 'The developed velocity scale varies as radius squared, and integration over the disk gives a fourth-power flow law. Diameter-based Reynolds number then scales with radius cubed.',
    quantities: [[20000*.001**2/(8*.04*.50),.125],[.125*850*.002/.04,5.3125],[850*.5*.004/.04,42.5],[2**2*2**2,16]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'Froude equality gives a speed ratio of one third. The model speed-length product scales as one third times one ninth, and Reynolds matching would require the same viscosity ratio.',
    quantities: [[Math.sqrt(1/9),1/3],[6*Math.sqrt(1/9),2],[(2/6)/9,1/27],[(1/9)/(2/6),1/3]],
  },
  {
    week: '10', start: 1, pause: 0,
    why: 'Length along the flow sets the Reynolds number in the mean skin-friction correlation. The area factor cancels between orientations, leaving an inverse square-root dependence on streamwise length.',
    quantities: [[8*.4/1.6e-5,200000],[8*.5/1.6e-5,250000],[Math.sqrt(200000/250000),.894427191,1e-9]],
  },
  {
    week: '11', start: 2, pause: 0,
    why: 'The coefficient times its chosen dynamic pressure is invariant. For level uniform stations the pressure drop equals that loss plus the change in kinetic pressure.',
    quantities: [[.5*(4/1)**2,8],[.5*1000*(4**2-1**2),7500],[8*.5*1000*1**2+7500,11500]],
  },
  {
    week: '12', start: 1, pause: 2,
    why: 'The difference is 18 − 0.50q² on the nonnegative domain. A two-meter increase in lift reduces the new squared flow to 32 and raises operating head above its original value.',
    quantities: [[(24-6)/(.3+.2),36],[(24-8)/(.3+.2),32],[24-.3*32,14.4],[24-.3*36,13.2]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'A converging passage fed subsonically reaches Mach one at its minimum area. Both proposed downstream pressures are below the critical pressure, leaving sonic area, density and speed fixed.',
    quantities: [[300*(2/2.4)**(1.4/.4),158.4845,.0001],[120/300,.4],[100/300,1/3]],
  },
  {
    week: '14', start: 2, pause: 1,
    why: 'Parallel losses span one common head difference. Closing a path changes the squared-flow coefficient seen by the pump from three to nine, yielding a total between the original per-branch flow and original total.',
    quantities: [[8*(1/2)**2+1,3],[Math.sqrt(16/(3+1)),2],[Math.sqrt(16/(8+1+1)),1.264911064,1e-9]],
  },
] satisfies Evidence[]
