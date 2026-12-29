import figures from '../figures/graphics/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Orthographic views and projection',
  question:'Two brackets have the same front view. Which other view tells the shop whether the mounting hole is drilled from above or from the side?',
  goals:['Project the same point into three aligned views and recover its coordinates.','Use visible, hidden and center lines to explain a hole or recess.','Choose views that remove ambiguity and recognize when an inclined face needs an auxiliary view.'],
  needs:['Rectangular coordinates and the Pythagorean theorem','Paper with a straightedge or a sketching application'],workshop:'01-02',
  onPaper: {
    after:"Transfer a feature, then decide what is visible",
    title:"Two stud centers at the same width",
    ask:"Do these two projections prove that both stud centers avoid the restricted space? Two unlabeled stud centers on a fixture appear at (10, 8) and (10, 24) mm in front (x, z) and at (10, 6) and (10, 30) mm in plan (x, y). No center may have both y < 12 mm and z > 18 mm. Check centers only.",
    steps:[
      {text:"Use the shared x coordinate to match the views. Both centers have x = 10 mm, so either pairing preserves every supplied coordinate."},
      {text:"Pair the smaller depth with the smaller height. The right view then has these (y, z) points. The shallow center lies below the restricted region.",
        math:"(6,8),\\quad(30,24)\\quad\\mathrm{mm}"},
      {text:"Exchange the two heights. The shallow center now violates both boundaries. Request a right view or matching feature identifiers before clearing the layout.",
        math:"(6,24),\\quad(30,8)\\quad\\mathrm{mm}"},
    ],
    verify:"Even the center distance cannot resolve this. Each pairing gives a depth difference of 24 mm and a height difference of magnitude 16 mm, hence the same distance of 8√13 mm.",
  },
  sections:[
    s('Choose directions before drawing outlines',
      t('Set the origin at the lower front left corner of a rectangular block. Let x increase to the right, y toward the back and z upward. Look toward the back for the front view, downward for the top view and toward the left for the right view. Each projecting ray is perpendicular to its view plane.'),
      t('Use third-angle placement in these exercises. Put the top view above the front view and the right view to its right. The front and top views share x. The front and right views share z. Depth y runs up the top view and to the right in the right view.',String.raw`P=(x,y,z)\longrightarrow P_F=(x,z),\quad P_T=(x,y),\quad P_R=(y,z)`),
      t('First-angle placement arranges the views on the opposite sides. A top view then sits below the front view. Read the declared projection convention before interpreting a view as the left or right side of an asymmetric part.')),
    s('Transfer a feature, then decide what is visible',
      t('Start with an 80 mm wide, 40 mm deep and 20 mm high block. A vertical through hole of diameter 12 mm has center x = 30, y = 25 mm. In plan, draw a circle with crossing center lines. In the front view the bore walls project to x = 24 and 36 mm.'),
      t('Those two bore walls lie behind solid material, so use dashed hidden lines in the front view. In the right view they project to y = 19 and 31 mm. Draw the axis as a center line. An outside edge that happens to project onto a hidden edge has visual priority.'),
      t('As a check, lay a straightedge through the leftmost point on the circle. It must line up with the left hidden line below it. A point projected from two views must have the same shared coordinate in both.')),
    s('Detect a foreshortened edge',
      t('An edge that slopes into the page loses its depth component in a front view. For endpoints separated by Δx, Δy and Δz, the true length is at least as large as every orthographic projection.',String.raw`L_F^2=(\Delta x)^2+(\Delta z)^2,\qquad L^2=L_F^2+(\Delta y)^2`),
      t('To see an inclined planar face in its true shape, choose an auxiliary view looking normal to that face. If a principal view already shows the face edge-on, construct the auxiliary projection perpendicular to its edge trace and transfer the depths from a companion view.'),
      t('Select the fewest views that fully communicate the shape and the necessary dimensions. A simple turned part may need one view with diameter callouts. A pocket that looks like a through hole from above needs depth information elsewhere.')),
    {title:'Locate a tilted opening without guessing its diameter',steps:[
      {text:'Look squarely at a thin washer with a circular opening. Its image spans 20 mm in both directions at full scale. Tilt it 45° about a horizontal diameter in the image plane. Use orthographic projection, so distance from the viewer does not change scale.'},
      {text:'The horizontal diameter keeps its full length. Each perpendicular radius now has a component along the viewing direction. Dropping that component leaves a shorter diameter on the page.',
        math:'D_{\\rm short}=20\\cos45^\\circ=14.14\\ \\mathrm{mm}\\quad\\text{(approximately)}'},
      {text:'An apparent width of 14.14 mm across the short direction is consistent with a circular 20 mm hole. To check that interpretation on a real drawing, construct an auxiliary view with its viewing direction normal to the washer. A thick plate needs another check because the two rims can hide each other.'}
    ]}
  ],
  worked:[
    ex('Recover a point','With the stated coordinate system, a marked feature center appears at (32, 18) mm in the front view and (32, 45) mm in plan. Where is it in the right view?',[
      t('The shared value 32 mm is x. The front view supplies z = 18 mm and plan supplies y = 45 mm.'),
      t('The right view uses (y, z), so plot (45, 18) mm from its front lower corner.')],
      'A right-view height of 32 mm would confuse x and z.'),
    ex('Find the true length','An edge runs from (10, 10, 5) to (40, 50, 5) mm. Which principal view shows its true length?',[
      t('The changes are (30, 40, 0) mm. The edge is parallel to the top plane. The top length is √(30² + 40²) = 50 mm.'),
      t('The front length is 30 mm and the right length is 40 mm. Both have lost one component.')],
      'The projected lengths need not add to the true length.'),
    ex('Distinguish a boss from a bore','A plan view shows a circle inside a rectangular outline. Can the reader infer that the circle is a drilled through hole?',[
      t('A raised cylindrical boss, a blind circular pocket and a through hole can share that plan outline. A front view showing a raised solid outline would identify the boss.'),
      t('For two recessed alternatives, a section through the axis or an explicit depth or through callout can settle where material remains.')],
      'Another view adds value only if it removes an ambiguity or locates a requirement.')
  ],
  practice:[
    num('The front view of a point is (26, 14) mm and the right view is (39, 14) mm. Find its depth coordinate in the top view under the stated convention.','Depth','mm',39,.001,'The right view drops the x component.',[t('Its first coordinate is y = 39 mm. The shared height in the two given views is 14 mm.')],'The top view is (26, 39) mm.'),
    num('A vertical through hole has a 16 mm diameter and x = 38 mm. In the front view find the x coordinate of its left hidden tangent line.','Coordinate','mm',30,.001,'Subtract the radius from the center coordinate.',[t('The projected limits are 38 ± 8 mm. The smaller coordinate is 30 mm.')],'The hidden lines are 16 mm apart.',[[22,'The diameter spans both sides of the center.']]),
    decide('A bore axis is perpendicular to an oblique planar face. Which viewing direction shows both the face shape and the bore opening in true proportions?',[
      ['Parallel to the face','The face is seen edge-on in that direction.'],['Along the bore axis','This looks normal to the face and projects the circular rim without foreshortening.'],['At 45° to the face','An oblique direction foreshortens the face and makes the circular opening appear elliptical.']],1,'The view plane must be parallel to the face.',[t('Projection along the face normal removes no in-plane component of a dimension on that face.')],'A circular opening seen obliquely usually projects as an ellipse.'),
    num('An inclined edge appears 24 mm long in the front view. Its endpoints differ in depth by 10 mm. Find the true length.','True length','mm',26,.001,'Depth is perpendicular to the front plane.',[t('The square root of 24² + 10² is 26 mm.')],'No projection of this edge can exceed 26 mm.')
  ],
  assignment:assignment('Reconstruct a stepped camera foot','A 70 × 40 × 10 mm base occupies the positive x, y and z directions from the stated origin. A full-width step occupies 25 ≤ y ≤ 40 mm and rises 12 mm above the base. A 10 mm diameter hole passes vertically through the base at (20, 12) mm. Use third-angle placement. Dimensions describe the ideal geometry.',[
    'Draw the front, top and right-side views at one consistent scale. Show visible boundaries, hidden bore edges and center lines. Mark the upper rear right corner with a dot in all three views. Label its three coordinates so a partner can reconstruct your choice.',
    'Record the overall height and the projected bore limits in the front and right views. Check the minimum plan gap between the bore edge and the step.',
    'Replace the through hole with a flat-bottomed blind hole of the same diameter, 6 mm deep from the upper base surface. Explain which hidden lines change. Identify which view can stay geometrically identical.'
  ],[
    t('The upper rear right corner is (70, 40, 22) mm. Its projections are (70, 22) in front, (70, 40) in plan and (40, 22) at right. Each pair of views shares one coordinate. In plan the step begins 25 mm from the front. The front view shows the base top at 10 mm and the high rear edge at 22 mm. The right view shows the full step profile.'),
    t('The front hidden limits are x = 15 and 25 mm. The side limits are y = 7 and 17 mm. The minimum gap to the step is 25 − 17 = 8 mm.'),
    t('A flat-bottomed pocket 6 mm deep stops 4 mm above the base underside. The same circle appears in plan. Hidden edges in the other views now stop at the bottom of the recess, and the drawing needs a depth definition.')
  ]),
  readings:[reading('MIT OpenCourseWare · Drawing and sketching','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/','Trace one edge between the front, top and side views.'),reading('Engineering Technology · Orthographic projection','https://engineeringtechnology.org/engineering-graphics/graphical-projection-systems/parallel-projection/orthographic-projection/','Identify which part dimension is shared by each pair of views.')]
} satisfies Week
