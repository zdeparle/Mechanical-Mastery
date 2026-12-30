import figures from '../figures/graphics/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Section views and internal features',
  question:'A screw sits 0.4 mm proud of a counterbore. Which dimensions can a section reveal that the plan view hides?',
  goals:['Select a cutting plane and track the direction of sight.','Distinguish material in the cut plane from cavities and edges behind the plane.','Recover a recess depth, shoulder thickness and remaining wall from a section.'],
  needs:['Orthographic projection and line conventions','Areas of circles and rectangles'],workshop:'06-02',
  sections:[
    s('Take the near half away in your mind',
      t('Imagine a transparent block with a stepped hole. Pass a vertical plane through the axis. Remove the portion between your eye and the plane. Draw the exposed material and the visible outlines farther away. The section shows more than a silhouette of the material at the cut.'),
      t('On the parent view, mark the cutting plane, give the two ends matching letters and use arrows to show the viewing direction. Align the resulting section with its source view when space permits. A reader should be able to point to the side that was mentally removed.'),
      t('Hatch the solid regions cut by the plane with thin, evenly spaced lines. Leave empty space unhatched. A face visible behind the plane can have an outline without hatching. Use a consistent pattern for one component and distinguish adjacent cut components. Omit unnecessary hidden lines when the section already explains them.')),
    s('Choose a cut that answers one question',
      t('A full section through the bore axis shows the entire diameter and the fine shoulder at the bottom of a counterbore. A half section pairs an outside view with a cut view on a symmetric part. A local broken-out section can explain one small pocket without removing the rest of the exterior.'),
      t('Suppose two vertical holes have different front-to-back coordinates. A straight cutting plane parallel to the front face cannot contain both axes. An offset section can pass through both while keeping the front viewing direction. Mark each jog on the parent view. Show the cut features together in the resulting section. Their apparent alignment there does not establish that the two axes line up on the actual part.'),
      t('When the cut runs lengthwise along a thin web, a common convention leaves the web unhatched to avoid suggesting a solid block. A transverse cut shows the web thickness in section. Check the drawing convention before treating every unhatched region as a void.')),
    s('Read a counterbore as a stack',
      t('A counterbore has a larger cylindrical recess, usually with a flat shoulder, above a smaller hole. A countersink has a conical seating surface. These features can both project as two concentric circles in plan. The shoulder shape in section determines which screw head can seat.'),
      t('Let t be block thickness, d the recess depth from its top surface and h the seated head height above a flat bearing surface. Assume complete contact and no washer. The shoulder leaves t − d of axial material outside the through hole. The head projection relative to the top is positive when the head stands proud.',String.raw`s=t-d,\qquad p=h-d`),
      t('A manufactured hole can include a tool tip, an edge break and a corner radius. State whether depth means full-diameter depth or depth to a tip, and account for any fillet beneath the head before relying on face contact.')),
    {title:'Read a tapered seat from the center section',steps:[
      {text:'A 10 mm thick plate has a 6 mm through hole and a concentric conical seat. The drawing calls for a 120° included angle. In the center section, a screw head needs an 8 mm mouth radius. Assume sharp intersections and no edge break.'},
      {text:'Work on one side of the centerline. The radius changes from 3 to 8 mm. Each wall makes 60° with the axis. The radial change is opposite that angle and the axial depth h is adjacent.',
        math:'5=h\\tan60^\\circ,\\qquad h=\\frac{5}{\\sqrt3}\\ \\mathrm{mm}'},
      {text:'The straight wall is about 7.11 mm long. Reconstruct the mouth diameter from the section as a check. A through diameter plus twice the radial change gives 16 mm. Doubling the axial depth would count the same taper twice.'}
    ]}
  ],
  worked:[
    ex('A head that cannot seat flush','A block is 12 mm thick, the recess is 5.6 mm deep and the flat-bottomed head is 6.0 mm high. Assume full seating without a washer.',[
      t('The bearing shoulder leaves 12 − 5.6 = 6.4 mm to the underside. The head projects 6.0 − 5.6 = 0.4 mm above the top.'),
      t('Increasing depth to 6.2 mm would recess the head by 0.2 mm and leave 5.8 mm below the shoulder.')],
      'The change also reduces the remaining section. A separate strength check is needed.'),
    ex('A section misses the axis','A cutting plane parallel to a cylindrical bore axis passes 3 mm to one side of it. The bore radius is 5 mm. What width of opening appears where the plane cuts the cylinder?',[
      t('In a normal view of the bore, the plane cuts a chord. Half the chord is √(5² − 3²) = 4 mm.'),
      t('The full cut width is 8 mm. The true diameter is 10 mm.')],
      'Dimension the bore from the feature definition. A chord through an off-center section understates the diameter.'),
    ex('Which area is removed?','A straight cylindrical sleeve has outer diameter 30 mm, inner diameter 20 mm and length 40 mm. Compare a transverse cut with a longitudinal cut through the axis.',[
      t('A transverse plane cuts an annulus of area π(30² − 20²)/4 = 125π mm².'),
      t('The axial plane cuts two strips of width 5 mm and length 40 mm, for 400 mm² in total.')],
      'The two areas answer different questions. Use the cut normal to an axial load to define its nominal resisting area.')
  ],
  practice:[
    num('A 15 mm plate has a through hole with a flat-bottomed counterbore 8.2 mm deep from the top face. How much material remains axially beneath the bearing shoulder?','Remaining thickness','mm',6.8,.001,'In a section, trace a line through the shoulder just outside the through hole.',[
      t('Measure downward from the top face. The shoulder is at 8.2 mm and the bottom of the plate is at 15 mm.'),
      t('The material alongside the through hole occupies the interval between those planes. Its thickness is 15 − 8.2 = 6.8 mm.')],
      'The recess depth and remaining thickness add back to 15 mm.',[[8.2,'That distance runs from the top face to the shoulder. Measure from the shoulder to the opposite face.']]),
    num('A 5.2 mm head sits on a flat 0.6 mm washer at the bottom of a 6.1 mm recess. All parts seat fully. Find the signed projection above the top face, positive outward.','Projection','mm',-.3,.001,'Add the head and washer heights before comparing them with depth.',[t('The stack is 5.8 mm tall. Its projection is 5.8 − 6.1 = −0.3 mm.')],'A negative projection means that the head is below the top.'),
    decide('A section shows two holes at the same apparent depth in the view. The parent plan has a jogged cutting plane passing through their separate centers. What should govern the depth coordinates in plan?',[
      ['The apparent alignment in the section','The section combines features reached along different portions of the cut.'],['The located centers in the parent plan','The plan retains the actual depth coordinates.'],['The spacing of the hatch lines','Hatching identifies material and does not locate the holes.']],1,'Trace the cutting plane through each axis in the parent view.',[t('The offset section is a display convention. Coordinates for the two centers must come from a view or dimension that preserves their relative location.')],'Using the section alone can place a hole on the wrong side of a web.'),
    num('A transverse section of a tube has outer diameter 26 mm and inner diameter 14 mm. Find the hatched material area.','Section area','mm²',120*Math.PI,.01,'Subtract the inner disk from the outer disk.',[t('The area is π(26² − 14²)/4 = 120π ≈ 376.99 mm².')],'The wall is 6 mm thick. The mean circumference times 6 mm gives the same area.')
  ],
  assignment:assignment('Check the hidden screw seat','A plate is 50 mm wide, 30 mm deep and 12 mm thick. A vertical diameter 6 mm through hole at plan coordinates (20, 15) mm has a diameter 12 mm flat counterbore 7 mm deep from above. The head has diameter 10 mm and height 6.5 mm. Assume coaxial, ideal surfaces and no washer.',[
    'Draw the plan and a full front section through the axis. Mark the cutting plane, direction, center line, hatching and the two cylindrical portions. Label the head separately on a traced copy.',
    'Find the nominal radial gap around the head, the head projection, the axial shoulder thickness and the total area of plate material cut in the full front section.',
    'Assume a rigid, flat washer fits the recess, clears the screw shank and seats fully. Determine its maximum thickness for a flush or recessed head. Identify a detail of a real screw that could invalidate the simple stack.'
  ],[
    t('The radial gap is (12 − 10)/2 = 1 mm. Projection is 6.5 − 7 = −0.5 mm, and 5 mm of axial material remains below the shoulder.'),
    t('In the parent plan mark a horizontal cutting line through y = 15 mm. Point both arrows toward the rear. In the front section, leave the two connected voids blank and hatch only the cut plate. The outer section covers a 50 × 12 rectangle. Remove a 12 × 7 recess and a 6 × 5 passage beneath it. The hatched area is 600 − 84 − 30 = 486 mm².'),
    t('A 0.5 mm washer would give a flush head in the nominal model. A head fillet that hits a sharp bore edge can prevent seating. Check the actual bearing geometry, washer diameters and manufacturing limits before release.')
  ]),
  readings:[reading('Engineering Technology · Section views','https://engineeringtechnology.org/engineering-graphics/section-views/','Distinguish the cut material from visible edges on the far side of a section.'),reading('MIT OpenCourseWare · Engineering drawing and sketching','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/','Compare a section through a hollow part with its ordinary outside views.')]
} satisfies Week
