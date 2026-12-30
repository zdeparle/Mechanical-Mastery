import figures from '../figures/graphics/11'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Assemblies and motion',
  question:'The hinge swings freely in a model but cannot be assembled on the bench. Which checks did the model leave out?',
  goals:['Separate functional motion from a poorly constrained model.','Count the freedoms retained by ideal sliding and revolute joints.','Predict a swept clearance and test an assembly path at an intermediate configuration.'],
  needs:['Rigid-body translations and rotations','Sine, cosine and coordinate projection'],workshop:'07-01',
  sections:[
    s('Anchor one part, then add the joint',
      t('Fix the rail to the assembly reference frame. A loose carriage starts with six independent rigid-body motions relative to the rail. An ideal prismatic joint permits one translation along the rail. A revolute joint permits one rotation about a fixed axis. Declare a consistent positive direction before evaluating limits.'),
      t('A concentric relation between ideal cylindrical axes leaves translation along the common axis and rotation about it. A coincident end plane normal to that axis can remove the axial translation. The resulting hinge has one rotation. Locking relative rotation as well would suppress the motion you intended to study.'),
      t('Real clearance permits play and sometimes tilt. An ideal mate expresses the intended kinematics. Use independent fits and contact checks to evaluate play or binding.')),
    s('Follow a point through the sweep',
      t('A camera arm pivots at (x₀, y₀). Its tip lies a distance L from the pivot. Measure angle θ counterclockwise from positive x. A point locked to the arm follows a circle.',String.raw`x=x_0+L\cos\theta,\qquad y=y_0+L\sin\theta`),
      t('Suppose the tip includes a circular pad of radius r. Assume an obstacle fills the region to the right of x = b over the full height of the sweep. Its face spans the pad center at every pose. Signed clearance is b − x − r. A negative value then means overlap of the ideal solids. Evaluate the maximum x over the entire motion.'),
      t('When a sweep runs from −40° to +40°, x reaches a maximum at 0°. The two end views have the same lower x coordinate. Checking the endpoints alone would miss the closest approach. If the wall ends below the pad center, the nearest point may be its upper corner. With the center 4 mm left and 4 mm above that corner, the distance is √(4² + 4²) ≈ 5.66 mm. A pad of radius 5 mm clears it even though their projections overlap along both axes.')),
    s('Check assembly, operation and removal separately',
      t('A collision-free operating pose can still be impossible to assemble. Draw an approach arrow for each pin and a withdrawal arrow for each service part. Include the space occupied by the tool, retainers, seals and any cable that cannot be unplugged first.'),
      t('A CAD interference check at one pose reports geometry at that pose. A motion study sampled in large angle steps may skip a narrow collision. Seek analytical limiting positions on simple parts and refine the search where a clearance approaches zero.'),
      t('Keep a short mate list with the intended remaining movement after each relation. Duplicate constraints can hide a conflict until a dimension changes. Test the result after changing the parent size or replacing a component with a permitted alternative.')),
    {title:'Find the worst angle against a sloping guard',steps:[
      {text:'The center of a round tool pad moves on a quarter circle of radius 52 mm about the origin, from the positive x axis to the positive y axis. The pad radius is 4 mm. The free side of a straight guard has outward unit normal (5/13, 12/13). Its face lies 55 mm from the origin along that normal. The origin lies on the free side.'},
      {text:'Project the moving center onto the guard normal. The leading edge projects another 4 mm. The result is largest when the arm points along the normal, a direction inside this sweep.',
        math:'h(\\theta)=52\\,\\frac{5\\cos\\theta+12\\sin\\theta}{13}+4'},
      {text:'At the two endpoints h is 24 and 52 mm. Both appear to clear the guard. At the interior alignment it reaches 56 mm, leaving a signed gap of −1 mm. A motion check must include that angle. If the arm’s allowed motion ended earlier, the same alignment might be unreachable.'}
    ]}
  ],
  worked:[
    ex('A pin beside a fixed wall','A 32 mm straight pin must enter a close bore along its axis. It has to be fully aligned outside the entrance before moving in. A fixed wall is 29 mm from that entrance. Ignore tools and chamfers.',[
      t('The pin length required outside the entrance at the start is 32 mm. Only 29 mm is available.'),
      t('The 3 mm shortfall prevents the specified insertion even if the final location is empty. Consider inserting the pin before fitting the wall.')],
      'A different sequence is useful only if the wall can still be installed and the joint can later be serviced.'),
    ex('A pad moving past a wall','An 80 mm arm swings from −30° to +30° about the origin. The tip pad has radius 5 mm. A wall spans the entire sweep at x = 82 mm.',[
      t('Measure θ from positive x. The pad center lies 80 mm from the pivot, and the outer edge reaches 5 mm farther right. At either endpoint its x coordinate is 80 cos 30° + 5 ≈ 74.28 mm, leaving 7.72 mm.'),
      t('At zero degrees the edge reaches 85 mm, giving −3 mm clearance. The ideal sweep intersects the wall.')],
      'At contact 80 cos θ + 5 = 82. The two roots in the sweep are ±arccos(77/80). Starting at −30°, the arm reaches −15.74° first.'),
    ex('A joint that will still slide','A shaft and its housing are constrained only by a concentric relation between their circular axes. What can still move?',[
      t('The axis relation fixes transverse translations and relative tilt. The shaft can translate along its axis and spin.'),
      t('Add one axial location from a shoulder to remove the slide. A revolute joint remains if spin is unrestricted.')],
      'Using two opposing hard stops as simultaneous exact seats can make the model inconsistent after a length change.')
  ],
  practice:[
    discrete(num('A single free carriage is related to a fixed rail by one ideal prismatic joint, without an end stop or drive. How many independent motions remain?','Freedoms','',1,0,'Identify the allowed coordinate along the rail.',[t('An ideal prismatic joint blocks all three rotations and both translations across the rail. That leaves 6 − 5 = 1 motion, translation along the rail.')],'Fixing a position with a drive would remove that last freedom.'),{count:['motion','motions','degree of freedom','degrees of freedom','DOF','freedom','freedoms','independent motion','independent motions']}),
    num('A pivot is at x = 12 mm. The center of a circular tip pad lies 60 mm from the pivot at +60° from positive x. The pad radius is 4 mm. Find the largest x coordinate of the pad in this pose.','Leading coordinate','mm',46,.001,'Add the pivot location, the arm projection and one radius.',[t('Compute 12 + 60 cos 60° + 4 = 46 mm.')],'At zero degrees the pad could reach 76 mm.'),
    num('A pivot at x = 0 carries a circular pad of radius 6 mm whose center is 65 mm from the pivot. The arm sweeps from −20° to +35° measured from positive x. A vertical wall covers the whole sweep at x = 70 mm. Find the minimum signed gap, negative for overlap.','Minimum gap','mm',-1,.001,'The interval contains zero degrees.',[t('Maximum x of the leading edge is 65 + 6 = 71 mm. The signed clearance is 70 − 71 = −1 mm.')],'Both endpoints are less critical than the intermediate position.'),
    decide('The final assembly has positive gaps, but its captive screw must be inserted along an axis blocked by a welded frame. What should the design review examine first?',[
      ['Suppress the screw and recheck final gaps.','That removes the very component whose entry path is blocked.'],['Trace assembly and removal with the tool.','An attainable path and a maintenance strategy address the observed failure.'],['Check the welded view at a smaller scale.','Scale changes the representation, not the available space.']],1,'Trace the screw from outside the assembly to its final seat.',[t('Show the swept space of the component and tool. If no feasible sequence exists, revise the access or the fastening concept.')],'A rigid final pose says little about how it was reached.')
  ],
  assignment:assignment('Verify the swing-away monitor','A monitor arm of adjustable length L pivots at x = 15 mm and swings from −45° to +60°. The outer pad has radius 9 mm. A vertical barrier at x = 110 mm spans the sweep. At least 3 mm clearance is required throughout. Neglect other arm geometry. A straight hinge pin 38 mm long also needs 5 mm of axial tool space behind it during insertion. The installed cover leaves 40 mm from the entrance.',[
    'Choose the minimum ideal mates for a pivoting joint and identify the remaining coordinate. Sketch both limits and the intermediate position of least clearance.',
    'Find the largest permissible arm length. Evaluate the minimum gap for a proposed 86 mm arm and compare with both endpoint gaps.',
    'Check pin access. Propose an assembly order and a separate service provision if the cover is permanent.'
  ],[
    t('A common axis and one independent axial seat leave rotation. The pad reaches farthest right at 0°. The limit is L ≤ 110 − 15 − 9 − 3 = 83 mm.'),
    t('At 86 mm length the minimum gap is 0 mm. At −45° the gap is 86 − 86 cos 45° ≈ 25.19 mm. At +60° it is 43 mm. The intermediate contact violates the 3 mm requirement.'),
    t('Insertion needs 38 + 5 = 43 mm, leaving a 3 mm shortfall. Fit the pin before the cover if practical. For later service, provide a removable access panel or redesign the pin path and repeat the clearance check.')
  ]),
  readings:[reading('Assembly modeling · Standard mates','https://pressbooks.pub/solidworks2/chapter/standard-mates/','Name the residual movements after adding a concentric and then an axial relation.'),reading('Introduction to SolidWorks · Assembly modeling','https://pressbooks.pub/modelingsolidworks/chapter/__unknown__-8/','Compare grounding the first part with locating each added part relative to the assembly.')]
} satisfies Week
