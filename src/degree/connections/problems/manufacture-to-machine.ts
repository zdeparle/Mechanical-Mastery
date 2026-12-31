import drawings from '../../figures/connections/manufacture-to-machine'
import type {Pair} from '../types'

export default {
  drawings,
  from:'manufacture', before:'10', to:'machine', after:'07',
  title:'Redesigning the joint on a guide shoe',
  setup:'A guide shoe transfers load through a flat plate. The initial design uses a bonded strip. A design study compares a welded alternative on the same plate. Treat all dimensions as effective dimensions and all forces as in-plane.',
  compare:'Which effect of moving the load off center is invisible in the mean shear vector?',
  reason:'The offset force adds a clockwise moment. The associated tangential shear pattern has zero net force, so it vanishes from the area average. On the right weld it reinforces the downward direct shear, making the two right ends the most heavily loaded points.',
  recall:{
    kind:'number',
    prompt:'The bond is 24 mm wide and 75 mm long. A mask leaves 20% of this area unbonded. Under a centered 2.88 kN shear load, find the average shear stress over the bonded area. Assume uniform sharing for this estimate.',
    label:'Average bond shear', unit:'MPa', value:2, abs:0.002,
    slips:[
      {value:1.6, feedback:'This assumes the whole nominal rectangle transfers load. Exclude the masked area.'},
      {value:8, feedback:'This uses the masked fraction as the working area. The remaining 80% carries the load.'},
    ],
    hint:'Count only the area that can carry force. Check whether the mask should increase or decrease the stress.',
    solution:[
      {text:'The masked region removes 360 mm² from the nominal interface.', math:'A=24(75)(0.80)=1440\\ \\mathrm{mm^2}'},
      {text:'Divide the transmitted load by the remaining area.', math:'\\bar\\tau=2880/1440=2.00\\ \\mathrm{MPa}'},
    ],
    check:'The mean stress rises by 25% compared with the fully bonded strip. Local edge and peel stresses need a different model.',
  },
  apply:{
    kind:'number',
    prompt:'Two vertical line welds now run from y = −30 to +30 mm at x = ±20 mm with 3 mm throat. A 3600 N downward force acts at x = +30 mm. Using the elastic group formula shown with centroidal axes, x right and y up, find the peak nominal shear magnitude. Ignore residual stress and local end effects.',
    math:'\\boldsymbol\\tau=\\frac{\\mathbf F}{A}+\\frac{M_z}{J}(-y,x),\\quad J=\\int (x^2+y^2)\\,dA',
    label:'Peak nominal shear', unit:'MPa', value:22.587697572631278, abs:0.01,
    slips:[
      {value:10, feedback:'Direct shear alone balances force but leaves the applied couple unbalanced.'},
      {value:18.571428571428573, feedback:'This is the largest vertical component. The weld ends also carry horizontal shear from the moment.'},
    ],
    hint:'Each weld contributes the integral of its squared radius over the throat. Check both x coordinates because rotational shear can reinforce or oppose direct shear.',
    solution:[
      {text:'The total throat area is 360 mm². The load adds a clockwise moment of 108,000 N·mm.', math:'J=2(3)\\int_{-30}^{30}(20^2+y^2)\\,dy=252\\,000\\ \\mathrm{mm^4}'},
      {text:'The direct vertical stress is −10 MPa. The rotational term reinforces it at x = +20 mm, and the horizontal stress is largest in magnitude at either end.', math:'\\tau_x=\\frac{108000}{J}y,\\qquad\\tau_y=-10-\\frac{108000}{J}x'},
      {text:'Combine components at a right-hand endpoint.', math:'|\\tau|_{\\max}=\\sqrt{12.8571^2+18.5714^2}=22.588\\ \\mathrm{MPa}'},
    ],
    check:'At a left-hand endpoint the vertical component is only −1.43 MPa. This nominal elastic comparison does not establish allowable weld strength.',
  },
} satisfies Pair
