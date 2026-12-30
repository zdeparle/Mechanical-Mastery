import figures from '../figures/graphics/14'
import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'14', title:'Release a camera fixture',
  question:'Could a second team make this fixture, mount the camera and explain exactly which requirements it has verified?',
  goals:['Connect a design requirement to its controlling features, evidence and remaining uncertainty.','Check size, location, service access and motion together at limiting configurations.','Prepare an auditable release recommendation with a specific disposition for each unresolved requirement.'],
  needs:['Projection, sections, fits and geometric tolerances','Assembly paths and inspection decisions'],workshop:'06-03',
  sections:[
    s('Give the next team a usable definition',
      t('A fixture release includes more than a perspective view. List the component identifiers, current revisions, quantity and material. Declare units and projection convention. Identify the mounting face and the surfaces that locate the assembly. Show the joint, the usable space for a driver and a controlled view through each hidden shoulder.'),
      t('A useful review starts at the requirement. For “the cable clears the pivot through the full sweep,” locate the pivot axis, cable envelope and angle limits on the controlled definition. Record a clearance calculation or measurement, the applicable configuration and the acceptance decision.'),
      t('A design calculation tests the geometric model. An inspection tests a particular article. A load trial tests the assembled device under stated conditions. Record these as separate lines of evidence so a passed geometric check cannot close an untested load requirement.')),
    s('Combine errors that act on the same interface',
      t('For one ideal straight bore around a fixed parallel pin, let D be the smallest possible bore diameter, d the largest pin diameter and e the largest radial misalignment. With no datum mobility, the worst free gap at the nearest point is half the size difference minus the axis offset.',String.raw`g_{\min}=\frac{D-d}{2}-e`),
      t('If the bore position zone has fixed diameter T and the pin has exact basic location, the largest radial error is T/2. If the pin also has position variation, combine the offsets in the direction that most closes the gap. Check size limits, datum setup and the controlled length first.'),
      t('Once the pin seats, an arm might still strike the camera or prevent removal of a fastener. Separate the path of assembly from the range of operation. Check a worst configuration between the angular endpoints whenever the projected envelope has an interior maximum.')),
    s('Close the review with a decision',
      t('Use a short record for each requirement. State the target, how it was checked, the calculated or observed range and the disposition. Attach a revision to the evidence. A retest after a design change should still be traceable to the earlier finding.'),
      t('For a failed clearance, quantify the minimum geometric change and recheck neighboring constraints. For missing evidence, specify the measurement or analysis needed and who would accept it. Distinguish a proposed change from an approved release.'),
      t('The final exercise is a paper design review. An inspector could use your package to plan a check. It supplies no certification of load capacity, fastening integrity or safe operation on physical equipment.')),
    {title:'Decide what an incomplete sweep proves',steps:[
      {text:'An inspection record gives clearances of 0.70, 0.46 and 0.58 mm at arm angles 0°, 20° and 40°. The required clearance is at least 0.30 mm everywhere on that interval. Allow up to 0.03 mm of error in either direction per reading. An independent geometry check bounds the magnitude of the clearance slope by 0.016 mm per degree.'},
      {text:'The nearest reading is at most 10° away. Even the smallest reading can overstate clearance by 0.03 mm, and motion can remove 0.16 mm more between a station and the nearest measurement.',
        math:'g\\ge 0.46-0.03-10(0.016)=0.27\\ \\mathrm{mm}'},
      {text:'That quick bound alone cannot certify the sweep. Use both neighbors. On any span the clearance lies above two descending bounds drawn inward from the endpoints. Where they intersect, the larger of the two bounds is smallest.',
        math:'g_{\\min}\\ \\ge\\ \\frac{g_L+g_R-0.32}{2}-0.03'},
      {text:'The bounds meet at 17.5° in the first interval and 26.25° in the second. The corresponding clearances are at least 0.39 and 0.33 mm. The intersections lie within their intervals because each endpoint difference is smaller than 0.32 mm. The sharper bound supports this clearance requirement throughout the sweep, with 0.03 mm to spare. Keep the slope evidence with the record.'}
    ]}
  ],
  worked:[
    ex('A diameter and a position error','The smallest bore is 10.080 mm, the largest fixed pin is 10.000 mm and a fixed Ø0.060 mm position tolerance locates the bore. Ideal cylinders remain parallel. Is a 0.015 mm radial gap guaranteed?',[
      t('Take the pin at its exact basic location with no datum shift. The least centered radial gap is (10.080 − 10.000)/2 = 0.040 mm. Relative to this pin, the bore axis can depart by up to half the zone diameter, 0.030 mm.'),
      t('The guaranteed near gap is 0.010 mm. The design falls short by 0.005 mm. With sizes unchanged the diameter of the position zone must be at most 0.050 mm.')],
      'Changing a diametral tolerance by 0.010 mm changes the radial allowance by 0.005 mm.'),
    ex('A cover that blocks the tool','A fastener axis is 9.5 mm from a wall. Its largest head radius is 6 mm. The driver needs an 8.5 mm radius envelope and a 1.5 mm additional radial gap. Can it enter?',[
      t('The screw head has 3.5 mm of clearance. The driver alone clears by 1.0 mm.'),
      t('The driver needs 10.0 mm total center-to-wall distance. The access requirement fails by 0.5 mm even though the screw fits.')],
      'Check both the entry and the full withdrawal path when specifying tool access.'),
    ex('A promise the CAD model cannot settle','A drawing limits lens drop to 0.10 mm at a stated load. A rigid assembly model displays zero deflection. Can the team mark the requirement as verified?',[
      t('A rigid model suppresses the quantity being evaluated. Its zero movement follows from its assumptions.'),
      t('An elastic analysis with defensible boundary conditions can predict a displacement. A load test can provide independent evidence under a specified setup.')],
      'Document the load, measurement point, reference, acceptance rule and the configuration represented by each result.')
  ],
  practice:[
    num('A bore diameter can be as small as 8.10 mm and a pin diameter as large as 8.02 mm. The axes may be offset radially by up to 0.028 mm. Assume straight, parallel cylinders and independent limits. Find the smallest near-side gap.','Minimum radial gap','mm',.012,.00001,'Find the centered gap on one side before shifting the axes.',[
      t('Pair the smallest bore with the largest pin. The diameter difference is 0.080 mm, leaving 0.040 mm on each side when centered.'),
      t('The radial offset is already a one-sided distance. At its maximum, the smaller gap is 0.040 − 0.028 = 0.012 mm.')],
      'The far-side gap opens to 0.068 mm. The two gaps still add to 0.080 mm.',[[.026,'Halving a position-zone diameter gives radial offset. Here the stated offset is already radial.']]),
    reported(num('For straight, parallel cylinders the least centered radial gap is 0.065 mm. A fixed pin is at the basic position. The bore position zone is cylindrical and independent of size. Find the largest allowed zone diameter that guarantees 0.025 mm remaining radial clearance.','Zone diameter','mm',.08,0,'Convert the available radial offset back into a diameter.',[t('Allow 0.065 − 0.025 = 0.040 mm of radial error. The diameter is twice that, 0.080 mm.')],'A Ø0.100 mm zone would leave only 0.015 mm.'), 'length limit'),
    decide('A drawing check passes for the mounting holes. The cable sweep has only been checked at the two ends, and no stiffness test or elastic model exists. Which finding fits the evidence?',[
      ['Release the fixture based on the hole check.','Two requirements lack adequate evidence.'],['Accept just the hole check at this stage.','Each disposition matches the scope of the evidence.'],['Reject the holes while stiffness is untested.','The missing deformation evidence does not establish an error in the hole check.']],1,'Treat the three requirements separately.',[t('The record should identify the missing motion envelope and the load case, then assign a method to close each one.')],'An open check may lead to a design change, but it is not itself proof of failure.'),
    reported(num('A lens has an allowable total drop of 0.140 mm. Under the same loading direction the support translation is bounded by 0.045 mm and the carriage translation by 0.035 mm. What displacement budget remains for mounting rotation?','Remaining displacement','mm',.06,0,'Use the worst same-direction sum of the translations.',[t('Subtract 0.045 and 0.035 mm from 0.140 mm to leave 0.060 mm.')],'With a 120 mm lever arm this would allocate about 0.0005 rad to small rotation.'), 'length limit')
  ],
  assignment:assignment('Review the fixture for the second camera','A 90 × 60 × 10 mm plate seats against an underside support, the front long fence and the left end stop. Measure x to the right from the stop and y toward the rear from the fence. A fixed vertical pin at exact (25, 30) mm has maximum diameter 8.000 mm. It must pass through the plate with clearance while all three seats remain engaged. The ideal vertical cylindrical bore at the same basic coordinates is 8.080 to 8.120 mm with position Ø0.060 mm regardless of size. Require 0.015 mm minimum near gap. In a separate horizontal plane above the plate, the monitor arm pivots at (20, 30) mm in plan. It sweeps from −30° to +45° measured counterclockwise from positive x. The circular pad center is 56 mm from the pivot and the pad radius is 7 mm. At arm height a wall at x = 85 mm spans the motion and must clear the pad by 3 mm. A vertical 30 N test load at the marked camera center must give no more than 0.12 mm settled lens drop. No test data or elastic analysis are supplied. Treat all dimensions except the stated size and position variations as exact for the exercise.',[
    'Draw the plate in front view and plan. Section through the bore axis and draw the arm sweep separately. Name the three locating references in priority order. Include a revision block, parts list and an inspection sequence. Mark any missing manufacturing information as unresolved.',
    'Evaluate the limiting near gap and the least wall gap through the full sweep. For each failure, propose a single numeric revision that closes it without moving a reference. Check the new limits.',
    'Write a traceable disposition for the dimensional checks and the static trial. Specify the same unloaded and loaded lens reference and a measurement decision rule. State which checks would need reopening for a longer lens.'
  ],[
    t('Use the broad underside first, front long side second and left end third. On the review sheet show the bore center 25 mm from the left end and 30 mm from the front. A cut at y = 30 mm should show an open passage through all 10 mm. List the plate, pin, arm and camera under a draft revision and flag missing attachment and camera dimensions. In an ideal seated frame measure diameter along the controlled length and verify the axis against the position zone. The limiting gap is 0.040 − 0.030 = 0.010 mm. Reducing the position diameter to 0.050 mm yields exactly 0.015 mm. A still smaller value would leave reserve if process capability permits.'),
    t('The pad reaches its largest x at 0°. Its right edge is 20 + 56 + 7 = 83 mm, so the minimum gap is 2 mm. A 55 mm arm gives the required 3 mm. Inspect the changed length, verify the full envelope and recheck any other interface affected by shortening the arm.'),
    t('Keep the release on hold. Record the two design corrections as proposals and leave stiffness unverified. Specify the load point, lens target, locked carriage station, fixed external reference and settling criterion. One possible rule accepts only when corrected drop plus its agreed interval half-width is at most 0.12 mm. Define materials, fasteners and remaining production controls before release. A longer lens changes leverage, possible loading and swept space.')
  ]),
  readings:[reading('MIT OpenCourseWare · Engineering drawing and sketching','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/','Use the examples to check whether another reader can recover the shape and hidden interfaces.'),reading('ASME · Y14 standards','https://www.asme.org/codes-standards/y14-standards','Identify which drawing, dimensioning and revision standards a project would have to specify.')]
} satisfies Week
