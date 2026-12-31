import drawing from '../../figures/labs/graphics/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Does a centered hole pattern still match its datums?',
  question:'An inspection script translates a six-hole pattern to its own centroid before checking position. Would that result support a drawing whose datums already fix the coordinate frame?',
  predict:'Imagine every hole translated by exactly the same vector. Predict which part of the error an automatic centroid alignment would erase.',
  context:[
      t('In this simplified inspection the mounting plane and two reference edges fully establish the coordinate frame. No datum shift or size bonus is permitted. Assume each hole has a straight axis parallel to the nominal axis, so one transverse offset describes that axis.'),
      t('Basic x and y locations are exact. The recorded deviations are measured minus basic coordinates in the established frame. Each axis must lie within a fixed cylindrical zone of diameter 100 μm centered at its basic location.',String.raw`D_i=2\sqrt{e_{x,i}^2+e_{y,i}^2}`),
      t('For comparison only, calculate residuals after subtracting the mean deviation vector of all six axes. This is a diagnostic translation without rotation or scale change.'),
    ],
  record:{
    title:'Six locator holes in a common datum frame',
    method:'Synthetic axis deviations combine a common translation with a small change of row and column spacing. Treat coordinates as exact for the geometric test. Use every feature for the diagnostic alignment. Hold the datum frame fixed for formal evaluation.',
    columns:['Hole ID', 'Basic x (mm)', 'Basic y (mm)', 'Error x (μm)', 'Error y (μm)'],
    rows:[
      [1,10,20,38,16],
      [2,50,20,48,16],
      [3,90,20,58,16],
      [4,10,60,38,24],
      [5,50,60,48,24],
      [6,90,60,58,24],
    ]
  },
  tasks:[
    num('Find the magnitude of the mean signed deviation vector of the six axes.',
      'Pattern translation magnitude','μm',52,0.01,
      'Average x and y separately before calculating a length.',[
      t('The x deviations average 48 μm. The upper and lower rows together have mean y deviation 20 μm.'),
      t('The vector magnitude is the square root of 48 squared plus 20 squared, giving 52 μm.'),
    ],'A point with exactly this mean shift would already lie 2 μm beyond the permitted radial distance.',[
      [68,'The two averages act along perpendicular axes and do not add as scalar distances.']
    ]),
    num('In the established datum frame, what is the largest diametral position error among the six holes?',
      'Maximum diametral position error','μm',125.53884,0.01,
      'The radial displacement must be doubled before comparison with the specified diameter.',[
      t('The largest positive x and y deviations occur together on hole six, at 58 and 24 μm.'),
      t('Twice their Euclidean length gives about 125.54 μm, beyond the 100 μm zone diameter.'),
    ],'Holes two and five both exceed the allowed radius even though each individual component is below 50 μm.',[
      [62.76942,'This is the radius to the farthest axis, half the requested diametral error.']
    ]),
    num('After the diagnostic centroid subtraction, what maximum diametral error would the script report?',
      'Largest centered diameter','μm',21.54066,0.01,
      'The outer columns have equal and opposite residuals in x after centering.',[
      t('Subtracting the mean leaves x deviations of −10, 0 and +10 μm across each row. The y deviations are −4 and +4 μm.'),
      t('The maximum centered diameter is twice the square root of 116, or 21.54 μm.'),
    ],'The large decrease comes from changing the reference, without changing the plate or any recorded coordinate.',[
      [10.77033,'This is the distance to a residual corner before doubling.']
    ]),
    decide('A fixture uses the mounting surface and the same two datum edges to seat the plate. Which inspection result is relevant to its fixed pins?',[
      ['Diametral errors after centering the pattern on itself.','A mathematical best fit does not imply the fixture permits that motion.'],
      ['The larger absolute coordinate error of each hole.','The circular zone couples the two perpendicular errors.'],
      ['Diametral errors in the original datum frame.','These compare the axes with the pin locations relative to the prescribed references.']
    ],2,
      'Ask whether the fixture can translate the plate to the fitted hole centroid.',[
      t('The mating geometry cannot follow an unauthorized translation of the plate in its fixed datum frame.'),
      t('Holes two, three, five and six exceed the 50 μm radius. A centered report would hide all four.'),
    ],'The centered values remain useful in diagnosing whether the dominant issue is a tooling offset or spacing.'),
  ],
  report:assignment('Separate a setup correction from a release decision',
    'The supplier proposes shifting the programmed hole centers oppositely to the measured mean deviation on the next plate. Determine what that can and cannot establish about the current pattern.',
    ['List the datum-frame failures and worst diameter excess.', 'Calculate the actual first-row spacing between holes one and three.', 'Specify an independent check on a newly produced plate after the proposed correction.'],[
      t('Holes 2, 3, 5 and 6 exceed the 100 μm zone diameter in the datum frame. Hole 6 misses by the most, about 25.54 μm. Centering the pattern would make every axis appear to pass.'),
      t('The first-row extreme centers differ by 80 mm in basic x and 20 μm more in x deviation. Their y coordinates match. Actual spacing is 80.020 mm and survives any common translation.'),
      t('A repeatable machine offset could be compensated by −48 and −20 μm in the program. A new datum-referenced measurement must verify the result, including any spacing change. The current plate retains its original deviations.'),
    ]),
  readings:[
    reading('GD&T Basics · Position tolerance','https://www.gdandtbasics.com/true-position/','Identify why a position zone specified by a diameter requires twice the radial offset.'),
  ]
} satisfies Investigation
