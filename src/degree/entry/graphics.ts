import figuresE1 from '../figures/returns/graphics/E1'
import figuresE2 from '../figures/returns/graphics/E2'
import figuresE3 from '../figures/returns/graphics/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Locate features from a common reference',
    repair: {
      title: 'Give each point a coordinate before chaining lengths',
      why: 'A drawing must tell an inspector which face locates each feature. Mixing origins changes the spacing even when each local reading is accurate.',
      url: '/math/01-03',
      steps: [
        text('Take a 90 mm plate and set x = 0 at the left edge. A slot center is 22 mm from the left. A pin center is 15 mm in from the right.'),
        text('In the same frame the pin is at x = 90 − 15 = 75 mm. Its horizontal separation from the slot is 75 − 22 = 53 mm.'),
        text('Check the whole width. The three segments 22, 53 and 15 mm add to 90 mm.')
      ]
    },
    checks: [
      decide('A vertical plate has two parallel horizontal scribe lines at heights 26 and 61 mm above the bottom edge. Their new reference is a line 8 mm above the bottom. Which pair of heights, in millimeters, should appear above the new reference?',
        [['34 and 69', 'Adding 8 would fit a reference moved downward.'],
         ['18 and 53', 'Raising the zero reduces each height by the same amount.'],
         ['18 and 61', 'Changing only the first coordinate changes the implied separation.']],
        1, 'Measure from the new line up to each mark.',
        [text('Both heights are measured from one edge, so subtract 8 mm from each.'),text('The new heights are 26 − 8 = 18 mm and 61 − 8 = 53 mm.')],
        'The 35 mm separation survives the change of reference. The lower mark must also be closer to the new zero.'),
      numerical('A 125 mm wide panel carries a stud centered 28 mm from its left edge. A bore center lies 32 mm to the right of the stud center on the same horizontal line. How far is the bore center from the right edge?',
        'Remaining distance', 'mm', 65, 0.001, 'Locate the bore from the left before measuring the remaining width.',
        [text('The bore coordinate is 28 + 32 = 60 mm from the left.'),text('The right edge is at 125 mm, leaving 125 − 60 = 65 mm.')],
        'Walking left from the right edge by 65 mm and then by 32 mm brings you to the stud at 28 mm.',
        [[60, '60 mm locates the bore from the left edge.'], [93, 'Subtracting 32 mm from the full width would place the stud on the left edge.']])
    ]
  },
  {
    drawings:figuresE2,
    skill: 'Translate a center distance into an edge gap',
    repair: {
      title: 'Mark the two nearest points on the centerline',
      why: 'Hole centers locate a pattern. The material left between holes depends on where each circular edge reaches.',
      url: '/math/12-02',
      steps: [
        text('Two holes have diameters 8 and 14 mm and centers 20 mm apart. Along their common centerline the facing edges reach 4 and 7 mm toward each other.'),
        text('The material between them is 20 − 4 − 7 = 9 mm wide. Enlarging one diameter by 2 mm consumes only 1 mm of that gap if the center stays fixed.'),
        text('A zero gap would put the centers 11 mm apart. Smaller spacings would make these circles overlap.')
      ]
    },
    checks: [
      {...numerical("A circular recess is 26 mm in diameter. Its center is 19 mm from a long straight plate edge, measured perpendicular to the edge. What is the shortest remaining distance from recess to edge?",
        "Edge gap", "mm", 6, 0,
        "The nearest point of the circle is on the perpendicular from its center.", [
          text("The radius is 26/2 = 13 mm."),
          text("Subtract that radius from the 19 mm perpendicular to leave 6 mm."),
        ],
        "The far side of the recess is 19 + 13 = 32 mm from the edge. The difference between 32 and 6 mm is the full diameter.",
        [[-7, "Subtracting a full diameter assumes the 19 mm dimension starts on the far edge of the recess."], [13, "13 mm measures from the center to the recess boundary."]]),context:"length limit",
        limitFeedback:{
          below:"The nearest point of the circle is only one radius from the center. Recheck whether you used a full diameter.",
          above:"The foot of the perpendicular selects the nearest edge of the circle. Subtract the full radius toward the plate edge.",
        }},
      decide('Two equal holes begin 24 mm apart center to center. Both diameters increase from 10 to 14 mm with the centers fixed. How does the clear gap between holes change?',
        [['It narrows by 2 mm.', 'A single facing edge moves by 2 mm. Both holes grow.'],
         ['It narrows by 8 mm.', 'This charges both full diameter increases to the gap. Half of each increase lies away from it.'],
         ['It narrows by 4 mm.', 'The two facing radii increase by 2 mm each.']],
        2, 'Compare the two radii before and after enlargement.',
        [text('The first clear gap is 24 − 5 − 5 = 14 mm.'),text('The revised gap is 24 − 7 − 7 = 10 mm. Four millimeters of material disappear from the gap.')],
        'For equal circles the two radii together equal one diameter.')
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Recover a true length from perpendicular projections',
    repair: {
      title: 'List the coordinates visible in each view',
      why: 'A line drawn to scale can still look short when one end is closer to the viewer than the other.',
      url: '/math/01-02',
      steps: [
        text('A link spans 12 mm to the right, 9 mm up and 8 mm in depth. The front view drops depth, so its projected length is √(12² + 9²) = 15 mm.'),
        text('Depth is perpendicular to that view. The actual length is √(15² + 8²) = 17 mm.'),
        text('The top view also contains the 12 mm horizontal span. Adding both view lengths in quadrature would count it twice.')
      ]
    },
    checks: [
      decide('An orthographic front view shows width and height. The top view shows width and depth. A rod advances 40 mm in width and 30 mm in depth with no height change. Which view gives the rod’s true length?',
        [['Top view only', 'Both changing coordinates lie in the top view.'],
         ['Front view only', 'The front view hides the 30 mm depth change.'],
         ['Both views equally', 'Equal drawing scales do not recover a hidden component.']],
        0, 'Check whether the coordinate omitted by each view changes between endpoints.',
        [text('The rod lies parallel to the top view plane. The projected length is √(40² + 30²) = 50 mm.'),
         text('The front projection contains just 40 mm of width and no height change.')],
        'If the depth change vanished as well, a horizontal rod along the width would appear full length in both views.'),
      numerical("The front projection of a straight brace measures 18 mm on a drawing printed at scale 1:2. A dimension gives the actual depth difference between its ends as 15 mm. In orthographic projection, how long is the brace on the part?",
        "True length", "mm", 39, 0.001,
        "Only the distance measured on the sheet needs scaling. Depth is perpendicular to the front view.", [
          text("The printed projection is half the model projection. Restore the 18 mm measurement to 36 mm before combining lengths."),
          text("The depth dimension is already full size. The true length is √(36² + 15²) = 39 mm."),
        ],
        "Projecting a 39 mm brace with 15 mm depth change gives 36 mm in front. The drawing halves that to 18 mm.",
        [[51, "Adding the two perpendicular legs counts a bent path. The brace itself is straight."], [36, "That is the restored front projection. Include the depth change perpendicular to the sheet."]])
    ]
  }
] satisfies Entry[]
