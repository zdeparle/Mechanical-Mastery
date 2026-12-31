import drawings from '../../figures/connections/materials-to-manufacture'
import type {Pair} from '../types'

export default {
  drawings,
  from:'materials', before:'08', to:'manufacture', after:'03',
  title:'Cold forming a rivet head',
  setup:'A cylindrical rivet blank starts 20.0 mm tall with area 75.0 mm². Model uniform uniaxial compression with constant material volume, negligible friction and no barreling. The following are simulated press records.',
  compare:'Why does the punch load change as the head spreads, even at a given true stress?',
  reason:'True stress uses the growing contact area, which also determines the force the press must produce late in the stroke.',
  recall:{
    kind:'number',
    prompt:'Partway through a stroke, the blank is 16.0 mm tall and the compressive load is 16.5 kN. Find its signed true axial stress, with tension positive.',
    label:'True axial stress', unit:'MPa', value:-176, abs:0.05,
    slips:[
      {value:-220, feedback:'This is the nominal value based on the initial area. The current section is larger.'},
      {value:176, feedback:'The magnitude uses the current area. Compression carries a negative sign in this convention.'},
    ],
    hint:'Compute current area from the unchanged volume. Which area belongs under the current load?',
    solution:[
      {text:'Shortening increases the cross section.', math:'A=75(20/16)=93.75\\ \\mathrm{mm^2}'},
      {text:'Divide the signed force by this area.', math:'\\sigma=-16\\,500/93.75=-176\\ \\mathrm{MPa}'},
    ],
    check:'The magnitude lies below the 220 MPa nominal stress magnitude based on the original area. The two stresses agree before the area changes.',
  },
  apply:{
    kind:'choice',
    prompt:'A candidate stroke ends at 12.0 mm. Flow stress magnitude rises monotonically to 225 MPa and its mean over accumulated true plastic strain is 170 MPa. Neglect elastic strain and losses. Can a press limited to 29.0 kN and 120 J delivered per stroke meet both demands?',
    options:[
      {text:'Both limits are satisfied.', feedback:'Using engineering shortening in the work integral understates the strain. Use the logarithmic compression measure with the given mean flow stress.'},
      {text:'Only force capacity suffices.', feedback:'The final force remains below 29 kN, while the volume times the work per unit volume exceeds 120 J.'},
      {text:'Only energy capacity suffices.', feedback:'Check which stress governs each demand. The final flow stress sets the peak, and the strain-averaged stress sets work per volume.'},
      {text:'Both capacities fall short.', feedback:'The end area times the final stress is less than the force limit. A shortfall in work does not imply a shortfall in force.'},
    ],
    correct:1,
    hint:'Use the final flow stress for the largest force and the mean over true strain for work. One N·mm equals 0.001 J.',
    solution:[
      {text:'Both area and flow stress grow. Peak force occurs at the end, with area 1500/12 = 125 mm².', math:'F_{\\max}=225(125)=28\\,125\\ \\mathrm N'},
      {text:'Integrate stress over accumulated true strain, then multiply by volume. The work exceeds 120 J.', math:'W=\\frac{1500(170)\\ln(20/12)}{1000}=130.26\\ \\mathrm J'},
    ],
    check:'The mean force over 8 mm of travel is about 16.3 kN, below the peak. The press reaches the force target but lacks the required stroke energy in this model.',
  },
} satisfies Pair
