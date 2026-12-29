import type {Pair} from '../types'

export default {
  from:'calc3', before:'11', to:'diffeq', after:'03',
  title:'A flexure follows a constant-energy guide',
  setup:'A two-axis flexure needs a holding force (3x + y, x + 2y) N, with signed x and y entered in millimeters. This model applies in all quadrants. Motion is quasistatic and lossless.',
  compare:'How can the function that accounts for work also tell you where the flexure can go?',
  reason:'The work equals the change in stored energy U. Zero incremental work confines the guide to U = 9 mJ. On that ellipse the two possible heights merge at y = −x/2, where the tangent is vertical and x can increase no farther.',
  recall:{
    kind:'number',
    prompt:'Find the work supplied by the holding force along a smooth route from (0,1) to (2,1) mm.',
    label:'Applied work', unit:'mJ', value:8, abs:0.002,
    slips:[
      {value:9, feedback:'This is the energy stored at the end. The start is already displaced.'},
      {value:6, feedback:'Even on a horizontal route at y = 1, the y term contributes to the x force.'},
    ],
    hint:'Compare the cross derivatives of the two force components. Is a straight route sufficient?',
    solution:[
      {text:'The cross derivatives both equal one on the full plane. Integrate the x force and then match the y force to recover the energy in mJ.', math:'U=\\tfrac32x^2+xy+y^2'},
      {text:'One newton through one millimeter gives one millijoule. Subtract the initial energy.', math:'W=U(2,1)-U(0,1)=9-1=8\\ \\mathrm{mJ}'},
    ],
    check:'On the straight segment the horizontal force grows from 1 N to 7 N. The mean of 4 N over 2 mm gives the same work.',
  },
  apply:{
    kind:'choice',
    prompt:'A guide now starts at (0,3) mm and maintains zero incremental work. Follow the implicit curve toward positive x. What is the largest x coordinate, including any turning point?',
    options:[
      {text:'√6 mm, where y is zero.', feedback:'Negative y is allowed. Where y first vanishes the coefficient of dy is still positive, so x can increase farther.'},
      {text:'6/√5 mm, where x + 2y is zero.', feedback:'The two possible heights merge where the coefficient of dy vanishes. The other coefficient stays nonzero there.'},
      {text:'3 mm, where x equals the starting y.', feedback:'The stiffnesses differ. Exchanging the coordinates of the starting position changes the energy.'},
      {text:'3√(2/7) mm, where x equals y.', feedback:'Matching stroke magnitudes does not establish a turning point. Find where the tangent becomes vertical.'},
    ],
    correct:1,
    hint:'Integrate the zero-work differential and complete the square in y to expose the allowable x interval.',
    solution:[
      {text:'Matching cross derivatives give a constant energy level through the start.', math:'(3x+y)\\,dx+(x+2y)\\,dy=0\\quad\\Rightarrow\\quad\\tfrac32x^2+xy+y^2=9'},
      {text:'The square cannot be negative. Its zero gives the largest x.', math:'(y+x/2)^2+\\tfrac54 x^2=9,\\qquad x_{\\max}=6/\\sqrt5\\ \\mathrm{mm}'},
    ],
    check:'At y = −x/2 the holding force points horizontally. A vertical tangent then gives zero incremental work.',
  },
} satisfies Pair
