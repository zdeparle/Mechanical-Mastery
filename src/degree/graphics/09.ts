import figures from '../figures/graphics/09'
import {discrete,reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Parametric sketch constraints',
  question:'A hole looks centered today. When the plate grows by 20 mm, which constraint keeps it centered tomorrow?',
  goals:['Count independent scalar freedoms in a planar sketch.','Distinguish a driving dimension, a geometric relation and a measured reference.','Test whether changing a parameter preserves the functional intent and the desired solution branch.'],
  needs:['Coordinate geometry and simple equations','A sketching application or a table of dimensions and variables'],workshop:'02-04',
  sections:[
    s('Predict what can still move',
      t('Place a circle on an empty sketch plane. Its center can move in two directions, and the radius can change. Three scalar values describe it. A dimension on its diameter removes the size freedom. The center still needs two independent location conditions.'),
      t('A line segment whose two endpoints are distinct starts with four coordinates. A horizontal relation sets their y values equal, leaving three freedoms. Fix the left endpoint at the origin to remove two more. A length dimension then fixes the remaining continuous freedom, but the other point could lie to either side of the origin.'),
      t('Near a regular configuration, the local count is the number of scalar coordinates minus the number of independent scalar constraints. The matrix J has one row for each constraint equation. Its rank counts independent restrictions on tiny motions. For example, coincidence of two points ties both x and y, removing two freedoms with one command. Repeating either equality adds no new restriction.',String.raw`n_{\rm free}=n_{\rm coordinates}-\operatorname{rank}(J_{\rm constraints})`)),
    s('Constrain the intent',
      t('Anchor a rectangular camera plate at its lower left corner. Make its sides horizontal and vertical. Drive the width W and height H. If a hole must remain centered in both directions, tie the center to the intersection of construction diagonals or set x = W/2 and y = H/2.'),
      t('A construction line supplies geometry for relations without becoming a cutting boundary. Make a centerline once and use symmetry when two features should move equally in opposite directions. Use equal diameter to express a common size.'),
      t('A driving dimension changes geometry. A reference dimension reports a result. If a midpoint relation already fixes x at W/2, an additional driving value of 40 mm can become contradictory when W changes. A reference reading of 40 mm remains useful for checking the initial state.')),
    s('Change the awkward dimension',
      t('Edit width alone, then height, then hole size. Record the centers, edge gaps and whether the contour stays closed. Try a limit case just before two features touch. A constrained sketch can still produce a physically unusable part.'),
      t('Suppose two holes of radius r share a horizontal axis on a plate of width W. Their pitch p is fixed and the pair stays centered. The nearest side ligament e is half the unused width minus the radius.',String.raw`x_1=\frac{W-p}{2},\quad x_2=\frac{W+p}{2},\quad e=\frac{W-p}{2}-r`),
      t('Write a permitted parameter range into the model notes. For a required ligament eₘᵢₙ the width must satisfy W ≥ p + 2r + 2eₘᵢₙ. A solver that draws circles outside the plate has satisfied the equations while violating the part requirement.')),
    {title:'A motion that appears in the linear count',steps:[
      {text:'A slider point is constrained to y = 0. It must also stay exactly 30 mm from a pivot at (0,30) mm. The line just touches the circle. At the contact position, an infinitesimal horizontal motion produces no first-order change of length.'},
      {text:'Write the exact length constraint and substitute the guide equation before counting real positions.',
        math:'\\begin{aligned}x^2+(y-30)^2&=30^2\\\\y=0\\quad&\\Longrightarrow\\quad x^2=0\\end{aligned}'},
      {text:'Only x = 0 works. A 1 mm shift changes the required link length by about 0.0167 mm. The point appears free to move horizontally in a first-order test because the change starts quadratically. In a tangent or folded configuration, examine the exact geometry or perturb the dimensions before relying on a freedom count.'}
    ]}
  ],
  worked:[
    ex('One circle on a centerline','A free circle receives a diameter of 10 mm and a center-on-line relation to a fixed vertical line. What remains free?',[
      t('The diameter fixes radius. The vertical line supplies one condition on x.'),
      t('The center may slide up and down, so one scalar parameter remains. Give a height from a functional edge or use a horizontal midpoint relation.')],
      'Locking the whole circle would obscure which height should change with a future design edit.'),
    ex('Two ways to hold the same location','A 90 mm plate has a hole centered 45 mm from the left. The width becomes 110 mm. Compare a fixed 45 mm coordinate with a midpoint constraint.',[
      t('The fixed coordinate remains 45 mm, leaving 65 mm from the right. It is now 10 mm left of the midpoint.'),
      t('A midpoint relation moves the center to 55 mm. If the left edge locates the part against a rail, the fixed coordinate might have been the intended one.')],
      'Pick a relation by naming the physical feature that must stay aligned.'),
    ex('Constrained but ambiguous','A point must be 5 mm from the origin and lie on y = 3 mm. Determine every solution.',[
      t('Substitute y = 3 into x² + y² = 25. This gives x² = 16.'),
      t('The point can be at (4, 3) or (−4, 3) mm. There is no continuous freedom at either configuration.')],
      'A change of sign can flip the feature to the other branch. Check side, orientation and signed offsets after edits.')
  ],
  practice:[
    discrete(num('Two independent circles each start with a free center and radius. Constrain the centers to coincide and the radii to be equal. Count the remaining continuous freedoms of the pair.','Freedoms','',3,0,'Coincidence supplies an x and a y equality.',[t('Two planar circles start with 2 × 3 = 6 parameters. Coincident centers require two coordinate equalities and equal radii require one more. That leaves 6 − 2 − 1 = 3 freedoms.')],'The common center and one common radius describe the result.'),{count:['freedom','freedoms','degree of freedom','degrees of freedom','DOF']}),
    num('A centered horizontal pair has pitch 48 mm on a 76 mm plate. Each diameter is 8 mm. Find the side ligament from either outside hole edge to the closest side of the plate.','Ligament','mm',10,.001,'Find the outside center margin, then subtract one radius.',[t('The center margin is (76 − 48)/2 = 14 mm. Subtract 4 mm to get 10 mm.')],'The full width is 10 + 4 + 48 + 4 + 10 mm.'),
    decide('The center of a hole is related to the intersection of a rectangle’s construction diagonals. Its present x coordinate is useful during inspection. How should that coordinate appear in the sketch?',[
      ['A second fixed driving value','This can conflict with the midpoint relation after a width edit.'],['A reference measurement','This can display the resulting coordinate as the rectangle changes.'],['An additional fixed point coincident with the center','This would anchor the point as the diagonals move.']],1,'The existing relation already controls the location.',[t('Measure the derived coordinate without adding a new independent input.')],'For production, decide separately which dimensions and controls belong on the drawing.'),
    reported(num('A pair of diameter 6 mm holes must stay centered at a fixed 55 mm pitch. Require at least 4 mm of material to the nearest side of each outside hole. Find the minimum plate width.','Width','mm',69,0,'Each side needs one radius and the required ligament.',[t('The width must be at least 55 + 2 × (3 + 4) = 69 mm.')],'At that width both side ligaments are exactly 4 mm.'), 'length limit')
  ],
  assignment:assignment('Build a sketch that survives a family of sizes','A rectangular plate has a lower-left origin and two equal 8 mm diameter holes. The centers lie on one horizontal construction line with a 50 mm pitch. Keep the pair centered in width and height. Require every hole boundary to remain at least 5 mm from each outer edge.',[
    'Create a constrained sketch or a coordinate table driven by width and height. Distinguish driving inputs, construction geometry and reported dimensions.',
    'Test plate sizes 80 × 40, 68 × 24 and 66 × 30 mm. Record both centers, the smallest edge ligament and whether each plate meets the requirement.',
    'Derive bounds for width and height. Name an edit that would be hard to maintain if all coordinates were fixed individually.'
  ],[
    t('Use x = (W ± 50)/2, y = H/2 and r = 4 mm. The first plate has centers (15, 20) and (65, 20) mm. Its minimum edge ligament is 11 mm.'),
    t('The second has centers (9, 12) and (59, 12) mm, leaving 5 mm at the sides. The third has (8, 15) and (58, 15) mm and fails with a 4 mm side ligament.'),
    t('Both the side and top ligaments must meet the limit. From (W − 50)/2 − 4 ≥ 5 and H/2 − 4 ≥ 5 we get W ≥ 68 mm and H ≥ 18 mm. The first two plates meet both bounds. A centered pair with fixed spacing should follow a width change through symmetry and pitch. Independent fixed coordinates require manual updates and invite a displaced pattern.')
  ]),
  readings:[reading('Engineering LibreTexts · Conveying design intent in a sketch','https://eng.libretexts.org/Courses/Western_Technical_College/Inventor_Parametric_Design%3A_Level_1_%28Bahl%29/02%3A_Bottom-Up_Design/2.03%3A_Part_Modeling_in_Inventor/2.3.02%3A_Conveying_Design_Intent_in_a_2D_Sketch','Choose a case where changing the size should move a hole.'),reading('Introduction to SolidWorks · Relations and dimensions','https://pressbooks.pub/modelingsolidworks/chapter/__unknown__-4/','Identify which relation fixes direction and which dimension drives size.')]
} satisfies Week
