import drawings from '../../figures/connections/statics-to-solids'
import type {Pair} from '../types'

export default {
  drawings,
  from:'statics', before:'09', to:'solids', after:'03',
  title:'A polishing sleeve on a stepped mandrel',
  setup:'A horizontal steel mandrel is held axially at A. Segment AB is 360 mm long with area 180 mm². Segment BC is 300 mm long with area 100 mm². A moving sleeve drags uniformly to the left over BC only. An actuator pulls right at C. Assume static axial balance, linear elasticity with E = 200 GPa, constant temperature and guides that prevent buckling without carrying axial force.',
  compare:'What information from the cut must you keep to add the deformations on either side of the shoulder?',
  reason:'Keep the sign and variation of N along the mandrel. Integrate N/(EA) along the length of each segment, using its own area. In BC the force changes from compression to tension 100 mm past B. Its net 0.015 mm extension only partly offsets the 0.020 mm shortening of AB.',
  recall:{
    kind:'number',
    prompt:'With a 4.50 kN pull and a drag intensity of 18.0 kN/m, find the signed internal axial force 100 mm to the right of B. Take tension as positive.',
    label:'Internal axial force', unit:'kN', value:0.9, abs:0.001,
    slips:[
      {value:-0.9, feedback:'All 300 mm of drag would give this compression at B. The stated cut retains less of the sleeve.'},
      {value:2.7, feedback:'A drag length of 100 mm would leave this tension. Measure the retained interval from the cut to C.'},
    ],
    hint:'Keep only the portion from the cut to C. How much of the sleeve still acts on that part?',
    solution:[
      {text:'The retained portion has 200 mm of contact. Replace that drag by its total leftward force.', math:'F_d=(18.0\\ \\mathrm{kN/m})(0.200\\ \\mathrm m)=3.60\\ \\mathrm{kN}'},
      {text:'The right-hand piece needs a leftward cut force to balance the pull. That cut force is tensile.', math:'N=4.50-3.60=+0.90\\ \\mathrm{kN}'},
    ],
    check:'Moving the cut toward C removes drag from the retained side. Just inside C the tensile force must reach the full actuator pull.',
  },
  apply:{
    kind:'number',
    prompt:'In a second pass the pull is 4.00 kN and the drag intensity is 20.0 kN/m. What is the signed movement of C relative to A, positive right? Ignore local end and shoulder effects.',
    label:'Movement of C', unit:'mm', value:-0.005, abs:0.00001,
    slips:[
      {value:0.035, feedback:'Adding the magnitudes of the two net segment changes gives this value. AB shortens while BC extends overall.'},
      {value:0.04, feedback:'This result treats the whole of BC as if it carried the end pull. The sleeve makes force vary within BC.'},
    ],
    hint:'Find the axial force at both ends of BC. A uniform drag intensity gives a linear force variation within that segment.',
    solution:[
      {text:'Total drag is 6 kN. AB carries a constant −2 kN. The force in BC rises from −2 kN to +4 kN, so its length average is +1 kN.', math:'\\overline N_{BC}=(-2+4)/2=1\\ \\mathrm{kN}'},
      {text:'Use E = 200,000 N/mm² and keep the two section areas distinct.', math:'\\delta_{AB}=\\frac{-2000(360)}{200000(180)}=-0.020\\ \\mathrm{mm}'},
      {text:'The extension in BC offsets only part of the shortening in AB.', math:'\\delta_C=-0.020+\\frac{1000(300)}{200000(100)}=-0.005\\ \\mathrm{mm}'},
    ],
    check:'The force crosses zero 100 mm past B. The final part of the rod stretches even though the end moves left overall.',
  },
} satisfies Pair
