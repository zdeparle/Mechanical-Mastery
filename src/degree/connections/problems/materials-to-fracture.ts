import drawings from '../../figures/connections/materials-to-fracture'
import type {Pair} from '../types'

export default {
  drawings,
  from:'materials', before:'09', to:'fracture', after:'04',
  title:'Interpreting a cracked fixture plate coupon',
  setup:'A laboratory team tests flat coupons cut from a fixture plate. A centered through crack has total tip-to-tip length 2a. Use tensile opening, symmetric geometry and SI crack lengths in the intensity formula. All reported intensity values are provisional model results.',
  compare:'Where does the distinction between full crack length and half-length matter in these checks?',
  reason:'Use the distance from the center to one tip. In the first coupon that is 6 mm. Using all 12 mm would understate the inferred stress by a factor of √2. For the second coupon, compare the yielding estimate with 5% of the 10 mm half-length and separately with 5% of the 6 mm ligament.',
  recall:{
    kind:'number',
    prompt:'A coupon has a 12.0 mm tip-to-tip crack. The opening intensity is 22.0 MPa·√m with geometry factor Y = 1.06. What remote tensile stress is implied by the linear elastic relation shown?',
    math:'K_I=Y\\sigma\\sqrt{\\pi a}',
    label:'Remote stress', unit:'MPa', value:151.17022310079082, abs:0.05,
    slips:[
      {value:106.89348986805246, feedback:'The full crack length under the square root gives this lower stress. The formula calls for the center-to-tip distance.'},
      {value:160.2404364868383, feedback:'This value follows from a geometry factor of one. Include the stated finite-geometry correction.'},
    ],
    hint:'Identify which part of the measured crack length enters the square root. Use meters with the stated intensity unit.',
    solution:[
      {text:'The center-to-tip distance is 6.00 mm, or 0.00600 m.', math:'\\sigma=\\frac{K_I}{Y\\sqrt{\\pi a}}'},
      {text:'Substitute the geometry factor and half-length.', math:'\\sigma=\\frac{22.0}{1.06\\sqrt{\\pi(0.00600)}}=151.17\\ \\mathrm{MPa}'},
    ],
    check:'Multiplying that stress by the geometry factor and the square root of π times 0.006 m recovers 22 MPa·√m. The square-root length unit cancels in the stress.',
  },
  apply:{
    kind:'choice',
    prompt:'Another coupon has a 20 mm tip-to-tip crack and 6 mm of ligament beyond each tip. At K = 24 MPa·√m, take yield strength 480 MPa. A classroom screen requires the elastic yield-distance estimate below to be at most 5% of a and at most 5% of the ligament at one tip. Which length checks pass?',
    math:'r_y=\\frac{1}{2\\pi}\\left(\\frac{K}{S_y}\\right)^2',
    options:[
      {text:'Both length checks pass.', feedback:'Combining the two ligaments gives too much local distance. Each crack tip has only 6 mm before the edge.'},
      {text:'Only the crack-length check passes.', feedback:'The estimate is below 5% of the half-length but above 5% of one remaining ligament.'},
      {text:'Only the ligament check passes.', feedback:'The shorter distance gives the tighter limit. Passing the ligament check would automatically pass the half-length check here.'},
      {text:'Neither length check passes.', feedback:'The estimate is below 0.50 mm, so the crack half-length check does pass. Test the ligament separately.'},
    ],
    correct:1,
    hint:'Convert the estimate to millimeters. Compare it separately with a fraction of each local distance.',
    solution:[
      {text:'The intensity divided by yield strength has units of square-root meters. Squaring and dividing by 2π gives a length.', math:'r_y=(24/480)^2/(2\\pi)=0.0003979\\ \\mathrm m'},
      {text:'The crack half-length is 10 mm. Its limit is 0.50 mm, while the single-tip ligament permits only 0.30 mm.', math:'0.30<0.398<0.50\\quad(\\mathrm{mm})'},
    ],
    check:'The ligament fails this particular size comparison. The estimate is a scale for judging the elastic approximation. It does not measure the actual plastic zone or establish valid fracture toughness.',
  },
} satisfies Pair
