import figures from '../figures/graphics/01'
import {reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'The design brief and the load path',
  question:'The camera is sharp on a bench and blurry on the rail. What would you put on a drawing before asking a machinist to make a stiffer mount?',
  goals:['Translate a request into a quantity, a limit, a load case and a verification method.','Sketch the contacts and distinguish forces, lever arms and available space.','Separate a component requirement from a claim about the assembled system.'],
  needs:['Length, force and unit conversion','Pencil and paper or an equivalent sketching tool'],workshop:'03-01',
  sections:[
    s('Work back from a failed image',
      t('A cinematographer reports that the lens drops when the camera moves to midspan. Mark the lens center, the camera foot, the mounting plate and the carriage. Draw a downward arrow at the center of mass. A lens can move when the camera rotates even if the foot barely translates.'),
      t('Replace “make it stiff” with a test. With the carriage locked at midspan, add a 24 N vertical load at the specified camera center of mass. Measure the change in height at the lens center relative to the two rail supports. Limit the change to 0.10 mm after settling. Mark the unloaded state, the measurement direction and the two reference points on the sketch.'),
      t('The still test addresses static displacement. An image during a fast move also depends on vibration and exposure time. Preserve that as a separate question if the customer cares about it.')),
    s('Follow the load through the interfaces',
      t('Isolate the plate. Replace the camera with the forces it applies over its mounting footprint. If you move the resultant to the foot reference, draw the equivalent couple as well. Then add the reactions from the carriage on the plate. Draw a second sketch of the carriage. The plate force on the carriage reverses direction. Including both members of one action and reaction pair on the same isolated plate would erase the load.'),
      t('An offset creates a moment. For a downward force F located e horizontally from a reference line perpendicular to the drawing, the magnitude in this plane is Fe. Use a perpendicular distance. A sloping line from a screw to the load point usually gives a different length.',String.raw`|M|=F e_\perp`),
      t('A single frictionless point contact can push normally. It cannot supply an arbitrary couple. A clamped joint may resist a moment through separated contact forces and fastener tension. A drawing that specifies one screw center still leaves the size and location of its contact patch to be established.')),
    s('Give each interface a job',
      t('Mark every surface that locates the camera, every surface that carries load and every region that must stay empty. Leave space for a driver, a hand, the cable bend and removal of the camera. Separate the space occupied at rest from the volume swept during assembly.'),
      t('If translation d and small rotation θ both move a lens at distance L downward, their first-order effects add. Use radians. A requirement on the plate alone must leave an allowance for the rest of the chain.',String.raw`\Delta y \simeq d+L\theta`),
      t('At this stage a paper sketch is enough. Give the parts names and mark each assumption with a short note. A 3D model becomes useful once another person can tell where loads enter and where the assembly must fit.')),
    {title:'Resolve a retaining force where the strap meets the plate',steps:[
      {text:'In a side view a pin at O supports a rigid camera plate. The pin can react in either direction and transmits no couple. A 24 N load acts downward 100 mm to the right of O. A strap attaches 60 mm to the left, at the height of O. It pulls down and to the left at 30° below horizontal. Ignore the plate’s weight.'},
      {text:'Draw the strap force at its actual attachment. Its horizontal component acts along a line through the pin. Only the vertical component produces a turning effect about O. Take counterclockwise moments as positive and use millimetres throughout.',
        math:'60\\,T\\sin30^\\circ-100(24)=0'},
      {text:'The strap must supply 40 N downward, so its tension is 80 N. The pin pushes upward with 64 N and to the right with about 69.3 N. A smooth ledge in place of the pin would leave the horizontal force unbalanced. That difference belongs on the interface sketch.'}
    ]}
  ],
  worked:[
    ex('A moment at the camera foot','The camera weighs 28 N. Its center of mass is 35 mm to the right and 70 mm above the foot reference. Find the weight moment about that reference.',[
      t('The line of action is vertical. Its perpendicular offset is the horizontal 35 mm. Use 0.035 m.'),
      t('The moment magnitude is 28 × 0.035 = 0.98 N·m, clockwise for a rightward offset in the front view.')],
      'Moving the center of mass straight up leaves this static weight moment unchanged.'),
    ex('Allocate lens motion','An assembled mount allows a downward change of 0.12 mm. Translation can account for 0.05 mm. The lens reference sits 140 mm forward of the rotation axis. Estimate a conservative rotation allowance.',[
      t('Assume pitch about a horizontal axis across the mount, with the lens reference initially level with that axis. If translation takes the full 0.05 mm downward, rotation can account for at most 0.12 − 0.05 = 0.07 mm more.'),
      t('Since sin θ ≤ θ for a downward pitch of θ radians, limit the pitch to 0.07/140 = 0.0005 rad. The exact sine then gives a drop just below 0.07 mm.')],
      'Multiplying by the lever arm recovers 0.07 mm. A longer lens could need a tighter angular limit.'),
    ex('Find the hidden assembly constraint','A driver barrel is 12 mm in diameter. Its axis must coincide with a vertical screw. A nearby wall is 7 mm from that axis. Is 2 mm radial clearance available?',[
      t('The barrel radius is 6 mm. Subtract it from the center-to-wall distance to obtain a gap of 1 mm.'),
      t('The gap falls short by 1 mm. Move the wall or the axis, select a smaller tool or change the assembly sequence.')],
      'A screw head can fit in a pocket that a driver cannot enter.')
  ],
  practice:[
    num('A stationary camera and lens apply 32 N downward. In side view the support axis points out of the page, 55 mm horizontally from the force line. Find the moment magnitude about this axis.','Moment','N·m',1.76,.001,'Use meters for the lever arm.',[t('The perpendicular distance is 0.055 m. The moment is 32 × 0.055 = 1.76 N·m.')],'Putting the force directly above the line would reduce the moment to zero.'),
    decide('A bracket base is fixed and 20 N is added downward at a marked point. Which requirement makes a repeatable pass or fail decision about static stiffness?',[
      ['Keep the bracket rigid enough to support the camera at the marked point.','The support and force are known, but this wording gives no measurable deflection limit.'],['Keep the support plate 10 mm thick over its full mounting footprint.','A proposed size does not specify a test for displacement.'],['Limit settled downward motion there relative to the base to 0.08 mm.','The load, restraints, reference, direction and limit are specified.']],2,'Look for a quantity two inspectors could compare.',[t('A repeatable test fixes the boundary conditions and distinguishes a change in height from an absolute height.')],'The measurement method and its uncertainty still belong in the inspection plan.'),
    num('A bracket pivot translates down 0.025 mm. The bracket also rotates clockwise by 0.0003 rad in side view. The lens starts 150 mm horizontally to the right of the pivot. Use the small-angle approximation to estimate total lens drop.','Drop','mm',.07,.00001,'Add translation and the rotation contribution.',[t('The rotation contributes 150 × 0.0003 = 0.045 mm. The sum is 0.070 mm.')],'The rotation contribution has units of length.',[[.045,'That is the rotational contribution alone.']]),
    reported(num('A straight tool barrel 14 mm in diameter must enter along a fixed screw axis. Find the smallest distance from the axis to a parallel flat wall that allows 1.5 mm radial clearance.','Minimum distance','mm',8.5,0,'The wall needs room for one radius and one gap.',[t('Half of 14 mm is 7 mm. Add 1.5 mm for a total of 8.5 mm.')],'This checks the straight part of the tool only.'), 'length limit')
  ],
  assignment:assignment('Write the first page of a fixture specification','A camera fixture must fit inside a 90 × 60 mm rectangular footprint. In the front view a 30 N downward load acts on a line 40 mm to the right of the mounting reference. The pitch axis runs left to right in that view. The lens is 160 mm forward of a horizontal pitch axis. Total downward motion at the lens must stay within 0.16 mm under the static load. Reserve 0.064 mm for carriage translation. Treat rotation as small and take the other translations as zero in this first budget.',[
    'Draw a side view and a plan view by hand. Mark the load, the support interfaces, the lens, the permitted footprint and one keep-out region. Distinguish dimensions supplied by the brief from choices you made.',
    'Calculate the magnitude of the moment component shown in the front view and the pitch allowance from the remaining displacement. State what information would be needed to find the pitch from the applied load.',
    'Write a test instruction naming the loaded and unloaded conditions. Identify one dynamic question the static test leaves open.'
  ],[
    t('In front view, 30 × 0.040 gives a clockwise moment of 1.20 N·m about the axis normal to the view. In side view the lens has 0.16 − 0.064 = 0.096 mm left for rotation, allowing 0.096/160 = 0.0006 rad of pitch.'),
    t('These are separate calculations. The rightward offset need not create a moment about the pitch axis. A three-dimensional load location, the joint restraints and a stiffness model or measurement are needed to predict pitch.'),
    t('Reference the lens measurement to the same external supports in both states. Lock the carriage at a stated station, apply the specified force and record the settled change. A move at the operating acceleration could still excite a structural mode.')
  ]),
  readings:[reading('MIT OpenCourseWare · Engineering drawing and sketching','https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/pages/related-resources/drawing_and_sketching/','Compare the information carried by an isometric sketch with the aligned views of one part.'),reading('MIT D-Lab · Design packet','https://ocw.mit.edu/courses/ec-720j-d-lab-ii-design-spring-2010/2c6149f5a276a531264f04657539f064_MITEC_720JS10_design_packt.pdf#page=3','Identify a need that would require more than one measurable design requirement.')]
} satisfies Week
