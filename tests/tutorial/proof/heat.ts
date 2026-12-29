import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 2, pause: 1,
    why: 'Heat moves down the given temperature profile in the positive x direction everywhere. Dotting the flux with the two outward normals gives equal magnitudes and opposite signs.',
    quantities: [[-15*(-200),3000],[3000*.02,60],[(-3000+3000)*.02,0]],
  },
  {
    week: '02', start: 1, pause: 0,
    why: 'The reciprocal area varies as one over radius, giving a logarithm of the radius ratio for each shell. Doubling the radius at any starting radius gives the same resistance at fixed k and L.',
    quantities: [[Math.log(20/10)/(2*Math.PI*.04),2.757945,1e-6],[Math.log(40/20)/Math.log(20/10),1],[Math.log(30/20)/Math.log(2),.584962501,1e-9]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'Symmetry and energy balance fix each face flux. With unchanged h this fixes surface temperature, while the generated slab’s internal rise is proportional to the reciprocal conductivity.',
    quantities: [[1e6*.02/2,10000],[10000/250,40],[1e6*.01**2/(2*5),10],[1e6*.01**2/(2*10),5]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'The axial temperature falls along the fin as heat escapes laterally. The rate approaches a constant prefactor, bounding the gain relative to length 1/m by the reciprocal of tanh(1).',
    quantities: [[50*.020,1],[1/Math.tanh(1),1.313035285,1e-9],[Math.tanh(2)/Math.tanh(1),1.265802,1e-6]],
  },
  {
    week: '05', start: 1, pause: 0,
    why: 'At the threshold the linear heat loss is 60 W. The original source leaves positive net input there, while the reduced source makes it an asymptote starting from 25 °C.',
    quantities: [[4*(40-25),60],[80-4*(40-25),20],[25+60/4,40],[240*(40-25),3600],[40-15*Math.exp(-180*4/240),39.25319,1e-5]],
  },
  {
    week: '06', start: 0, pause: 1,
    why: 'At the center the spatial factor is unity for every cosine mode. The much larger second eigenvalue gives strong time suppression, so its evaluated contribution is informative about truncation.',
    quantities: [[1.1191*Math.exp(-(.8603**2)),.53395,.001],[.1517*Math.exp(-(3.4256**2)),1.22e-6,1e-8]],
  },
  {
    week: '07', start: 2, pause: 0,
    why: 'The isothermal face permits integration through an average coefficient. Widening the panel leaves the streamwise Reynolds and Nusselt numbers fixed, multiplying area alone.',
    quantities: [[4*.4/1.6e-5,100000],[.664*Math.sqrt(100000)*.9*.026/.4,12.28355,.00001],[2*.664*Math.sqrt(100000)*.9*.026*.30*25,73.7013,.0001]],
  },
  {
    week: '08', start: 1, pause: 2,
    why: 'The local balance gives heating per unit length proportional to the remaining wall gap. Holding the gap ratio fixed makes length proportional to C at fixed hP.',
    quantities: [[120/30,4],[(80-65)/(80-20),.25],[240/30*Math.log(4),11.090355,1e-6]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'The warm boundary layer experiences upward buoyancy. A diagnostic made from speed squared is invariant under reversal even though the forced flow switches from aiding to opposing.',
    quantities: [[9.81*40*.2/320,.24525],[.24525/(-.5)**2,.981],[.24525/(-2)**2,.0613125]],
  },
  {
    week: '10', start: 1, pause: 0,
    why: 'The convex inner surface has unit view toward the wall. Reciprocity and the wall row sum give the direct self-view as one minus the area ratio.',
    quantities: [[.1/2,.05],[1-.1/2,.95],[1-.2/2,.90]],
  },
  {
    week: '11', start: 0, pause: 2,
    why: 'The quality drop gives the mass newly condensed per unit through-flow. Finishing condensation only requires removing the latent energy carried by the remaining outlet vapor.',
    quantities: [[(.9-.2)*.05,.035],[(.9-.2)*.05*180,6.3],[.2*.05*180,1.8]],
  },
  {
    week: '12', start: 2, pause: 0,
    why: 'Counterflow places the water outlet beside the hot oil inlet. The logarithmic mean tends to the equal terminal difference, consistent with the uniform gap from equal capacity rates.',
    quantities: [[100-80,20],[40-20,20],[2*(100-40)/20,6]],
  },
  {
    week: '13', start: 1, pause: 2,
    why: 'Molar mass converts the area-integrated molar flux to mass per second. At fixed latent heat the steady supply imposes an upper bound on sustainable mass loss.',
    quantities: [[.020*.50*.30*.018,.000054,1e-12],[.000054*2.4e6,129.6],[100/2.4e6,.00004166667,1e-11]],
  },
  {
    week: '14', start: 0, pause: 1,
    why: 'The exterior balance at a single surface temperature contains convection and radiation in parallel. Its monotone root is independent of the internal series resistance for a prescribed load. The spot rise changes by load times resistance change.',
    quantities: [[5*.2*23+.8*5.67e-8*.2*(323**4-300**4),48.26,.01],[5*.2*24+.8*5.67e-8*.2*(324**4-300**4),50.49,.01],[50*(.4-.6),-10]],
  },
] satisfies Evidence[]
