import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 1, pause: 2,
    why: "An axial cut gives the same 6 kN everywhere in this isolated series path. Simultaneous observations across two boundaries distinguish gauge deformation from the surplus grip motion. A single combined stiffness cannot partition it.",
    quantities: [[6000/(200000*50)*200,.12],[.16-.12,.04],[6/(.16-.12),150],[.5*6*.16,.48]],
  },
  {
    week: "02", start: 0, pause: 1,
    why: "A change confined to the prescribed load enters its reaction but leaves the free equation unchanged. Equal increments of node two and node three vanish in u₃−u₂ while u₂−u₁ increases if u₁ is held.",
    quantities: [[(40+30*2)/(20+30),2],[30*(2-2)-5,-5],[30*(2.1-2.1),0],[20*(2.1-2),2]],
  },
  {
    week: "03", start: 2, pause: 0,
    why: "The exact equilibrium gradient is −q, while a single linear displacement in uniform EA yields constant strain. The constrained-row force includes the applied nodal share in addition to the constitutive member force.",
    quantities: [[2*100/2,100],[100/(100000/100),.1],[-1000*.1-100,-200],[.5*2*100**2/100000,.1]],
  },
  {
    week: "04", start: 1, pause: 2,
    why: "Both shape functions interpolate a constant virtual translation exactly, so force sum alone suffices there. For the right-only ramp, the weighted integral corresponds to the larger right load. Swapping labels halves its work.",
    quantities: [[180*6/2,540],[180*6/3,360],[180*6*.1/3,36],[180*.1,18]],
  },
  {
    week: "05", start: 0, pause: 1,
    why: "The two axial extensions from a horizontal increment are ±0.8 times that increment. Orthogonal terms cancel by symmetry. Equal-magnitude loads then produce a horizontal-to-vertical compliance ratio of 0.5625.",
    quantities: [[2*1000*.8**2,1280],[2*1000*.6**2,720],[(360/1280)/(360/720),.5625],[360/(2*.6),300]],
  },
  {
    week: "06", start: 2, pause: 1,
    why: "The prescribed end data remove four independent degrees of freedom. A pair of opposite end moments has zero resultant and zero total couple, so global statics cannot see its deletion. An element-level rotation test can.",
    quantities: [[4-2*2,0],[2*3/2,3],[2*3**2/12,1.5],[3*3-2*3*1.5,0]],
  },
  {
    week: "07", start: 0, pause: 2,
    why: "An imposed axial strain and inhibited lateral strain produce Poisson coupling. In plane strain both lateral strains vanish, so the isotropic Lamé contribution is identical along y and z. The deviatoric stress then sees only the difference from x.",
    quantities: [[200000*.001/(1-.25**2),213.33333333],[.25*200000*.001/(1-.25**2),53.33333333],[200000*.25/1.25/.5*.001,80],[240-80,160]],
  },
  {
    week: "08", start: 1, pause: 0,
    why: "A unit coordinate evaluates Keⱼ, whereas allowing other coordinates to relax would measure condensed stiffness. Thickness multiplies the integration volume and leaves the prescribed in-plane strain and constitutive stress unchanged.",
    quantities: [[120000/(1-.2**2),125000],[2*40*20/2*125000/40**2,62500],[.5*62500*.01**2,3.125],[2*62500,125000]],
  },
  {
    week: "09", start: 0, pause: 1,
    why: "The mapped horizontal separation is Δξ times the linear factor 2−2.2η. The zero of that factor is inside the reference square yet beyond the largest two-point integration ordinate.",
    quantities: [[2/2.2,.9090909091],[2-2.2/Math.sqrt(3),.729829408],[2-2.2,-.2]],
  },
  {
    week: "10", start: 2, pause: 1,
    why: "Writing the error sequence in common ratio 2⁻ᵖ gives shrinking differences with fixed sign. Fitting u=0.52−0.000625h² independently reproduces all three input values and the proposed fourth point.",
    quantities: [[.52-.000625*8**2,.48],[.52-.000625*4**2,.51],[.52-.000625*2**2,.5175],[.52-.000625*.8**2,.5196]],
  },
  {
    week: "11", start: 1, pause: 0,
    why: "Integrating steady generation and applying symmetry fixes the end loss independent of k. Reassigning the same total as a point source changes the free-node right-hand side from half of generation to all of it at fixed conductance.",
    quantities: [[80000*.01*.1/2,40],[20*.01/.05,4],[40/(2*4),5],[80/(2*4),10]],
  },
  {
    week: "12", start: 2, pause: 1,
    why: "A sine trial on the pinned span has positive left and negative right slopes. Scaling either endpoint vector as a whole cancels in the generalized Rayleigh quotient. Its value here is 12EI/L² for either normalization.",
    quantities: [[(4-2)*30/(4+1),12],[25*(4-2)*30/(25*(4+1)),12],[(4+2)*30/(4-1),60],[100*(12/Math.PI**2-1),21.58542037]],
  },
  {
    week: "13", start: 0, pause: 2,
    why: "At the geometric contact point the original spring carries 50 N, less than the applied 80 N. The excess is resisted by the sum of slopes because both deformation increments equal the node motion.",
    quantities: [[100*.5,50],[100+900,1000],[(80-50)/1000,.03],[900*.03,27]],
  },
  {
    week: "14", start: 2, pause: 0,
    why: "The equivalent displacement is work-conjugate to the total force, so force shares are its weights. Swapping the endpoint weights decreases the weighted sum from 0.510 to 0.490 J for the same stored displacement vector.",
    quantities: [[2*.04+5*.05+3*.06,.51],[.51/10,.051],[3*.04+5*.05+2*.06,.49],[.49-.51,-.02],[.51/2,.255]],
  },
] satisfies Evidence[]
