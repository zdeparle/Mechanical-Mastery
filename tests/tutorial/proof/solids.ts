import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 2, pause: 0,
    why: 'Cutting perpendicular to the pull removes a strip of area dt. With the peak fixed, the factor on net stress equals the gross factor times the net-to-gross area ratio.',
    quantities: [[10*6,60],[2*180/240,1.5]],
  },
  {
    week: '02', start: 1, pause: 2,
    why: 'A horizontal material line rotates by ∂v/∂x at first order. Equal and opposite cross derivatives give a skew displacement gradient with no symmetric strain.',
    quantities: [[-.001*100,-.1],[.002-.002,0],[(-.002-.002)/2,-.002]],
  },
  {
    week: '03', start: 0, pause: 1,
    why: 'A uniform rod’s top stress equals ρgL. Its tension diagram is triangular, giving half the elongation of a constant top-tension model.',
    quantities: [[7800*9.8*10,764400],[.5*764400*10/200e9*1000,.01911]],
  },
  {
    week: '04', start: 2, pause: 0,
    why: 'Equilibrium gives a positive-weight average of the two free expansions. A common increase translates the average by the same amount and leaves both deviations unchanged.',
    quantities: [[(40*.6+60*.2)/(40+60),.36],[40*(.46-.7),-9.6]],
  },
  {
    week: '05', start: 1, pause: 0,
    why: 'Positive speed fixes the torque signs through power balance. The span twists add algebraically, so the reduction equals half the original second-span lag.',
    quantities: [[(9425-3142)/(20*Math.PI),100,.004],[100/3000-100/6000,.0166666667]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'Stress varies linearly through depth in this flexure model. The same moment at the top compression limit produces bottom tension 60×35/15.',
    quantities: [[720000*35/180000,140],[84*180000/35,432000]],
  },
  {
    week: '07', start: 1, pause: 2,
    why: 'Integrating a linear flow gives the mean endpoint value times length. The larger row share multiplies that unchanged force.',
    quantities: [[(52+28)*80/2,3200],[.6*3200,1920]],
  },
  {
    week: '08', start: 2, pause: 1,
    why: 'At common rigidity curvature follows bending moment. For displacement the local weighting is (L − x)²/EI, so taking the ratio adds one more lever factor.',
    quantities: [[.75/.25,3],[(.75**2/40000)/(.25**2/10000),2.25]],
  },
  {
    week: '09', start: 0, pause: 1,
    why: 'The unit force selects translation at a. Beyond a the virtual moment is zero, so that portion’s rigidity is absent from the moment-product integral.',
    quantities: [[300*.5**2*(3-.5)/(6*25000)*1000,1.25]],
  },
  {
    week: '10', start: 2, pause: 0,
    why: 'Trace is invariant under orthogonal change of basis. The first stress row fixes the major eigenvector component ratio directly and the second row independently confirms it.',
    quantities: [[-10+50,40],[(70+10)/40,2],[40*1+50*2,140]],
  },
  {
    week: '11', start: 1, pause: 0,
    why: 'The axial pair cannot measure the off-diagonal strain. The trace remains zero for the rotated pair, requiring the missing strain to oppose the known one.',
    quantities: [[2*350-0-0,700],[0+0-350,-350]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'Pressure acting on the disk area gives total thrust independent of tie count. Changing the number of ties alters its allocation while leaving pr/t fixed.',
    quantities: [[.6*Math.PI*80**2/4,3015.928947],[.6*80/2,24]],
  },
  {
    week: '13', start: 2, pause: 1,
    why: 'Both equivalent stresses equal the applied stress in uniaxial tension. For pure shear the admissible intersection ends at the lesser of σY/2 and σY/√3.',
    quantities: [[240/Math.sqrt(3),138.5640646],[Math.min(240/2,240/Math.sqrt(3)),120]],
  },
  {
    week: '14', start: 1, pause: 0,
    why: 'The reading is the difference between loaded and initial offsets. Both are proportional to initial bow at fixed P/Pcr, so halving it also halves their difference.',
    quantities: [[.4/(1-9/15),1],[.4/(1-9/15)-.4,.6]],
  },
] satisfies Evidence[]
