import figures from '../figures/graphics/05'
import {discrete,reported} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Choosing functional datums',
  question:'The inspector gets two different hole locations on the same bracket. Could both readings be correct in their own coordinate systems?',
  goals:['Distinguish a physical datum feature from an ideal datum and its simulator.','Track the six rigid-body motions removed by an ideal three-plane setup.','Predict how an angular error at the locating edge propagates to a distant feature.'],
  needs:['Axes and rotations in three dimensions','Small-angle displacement and orthographic views'],workshop:'04-02',
  onPaper: {
    after:"Count the independent constraints",
    title:"Where can the seating force act?",
    ask:"Can all three pads carry compression in static equilibrium? A rigid plate rests on frictionless seats A(0, 0), B(60, 0) and C(0, 40), in millimeters. A single downward 100 N seating force acts at (45, 20) mm. Ignore plate weight. Each seat can only push up. If the force moves along y = 20 mm, find the x range for three positive reactions.",
    steps:[
      {text:"Take moments about each coordinate axis. A pad on that axis has no lever arm. With upward reactions positive, B alone balances the load about y and C alone about x.",
        math:"\\begin{aligned}60R_B&=100(45)\\\\40R_C&=100(20)\\end{aligned}"},
      {text:"Together those two reactions exceed the seating force. A would need to pull down. The assumed three-contact state is impossible.",
        math:"\\begin{aligned}R_B&=75\\ \\mathrm N,\\quad R_C=50\\ \\mathrm N\\\\R_A&=100-75-50=-25\\ \\mathrm N\\end{aligned}"},
      {text:"Keep y fixed. C still carries half the load, leaving 50 N for A and B together. Require each share to be strictly positive.",
        math:"0<\\frac{100x}{60}<50\\quad\\Longrightarrow\\quad 0<x<30\\ \\mathrm{mm}"},
    ],
    verify:"At x = 15 mm the reactions are 25, 25 and 50 N. Their weighted position is (15, 20) mm. At either endpoint one pad unloads, so counting three constraints alone cannot guarantee seating.",
  },
  sections:[
    s('Start where the part sits',
      t('Set a plate on a table. Its real underside has small peaks, hollows and perhaps a burr. The underside selected to establish a reference is the datum feature. A physical surface plate can act as a simulator. The exact plane established for measurement is a datum. The distinction matters when the manufactured face is imperfect.'),
      t('In this introductory setup the plate seats on a base, slides against a long fence and touches an end stop. Choose the underside as primary feature A, the long locating side as secondary B and the end as tertiary C. The order matches how the mating fixture locates the part.'),
      t('Take x along the fence, y perpendicular to the fence and z up from the base. Once the reference frame is established, use a point’s perpendicular distances from the appropriate datum planes as its rectangular coordinates. A cosmetic outside edge may have no locating role.')),
    s('Count the independent constraints',
      t('In free space a rigid body has three translations and three rotations. Imagine three noncollinear, frictionless base contacts held in engagement by a seating force. Together they stop translation along z and rotations about x and y. The part can still slide in x and y and rotate about z.'),
      t('Two fence contacts with distinct x coordinates then constrain y translation and rotation about z. A single end contact removes x translation. This is the ideal 3–2–1 locating model for the stated rectangular part.',String.raw`6-3-2-1=0`),
      t('The count assumes independent directions and maintained contact. Three base pads in a straight line permit rocking about that line. A top clamp holds the work against its seats. Treating clamp friction as a repeatable locator can hide poor geometry.')),
    s('Check leverage and precedence',
      t('If two effective fence contacts disagree in the normal direction by e over a separation L, the small angular change is approximately e/L. At a distance a along the fence from the fixed contact, this rotates the coordinate system enough to shift a transverse reading by about ae/L.',String.raw`\theta=\tan^{-1}(e/L),\qquad |\Delta y|\simeq a|e|/L`),
      t('A wide baseline reduces angular sensitivity. This two-point example is a fixture model. Actual datum establishment depends on the feature shape, specified controls, modifiers and governing standard. A least-squares fit to all measured points need not reproduce a physically seated plane.'),
      t('Write the setup in order. Record what touches first, how seating is maintained and how rocking or contamination will be detected. Changing precedence can change which imperfections dominate the reported location.')),
    {title:'Which stop should move?',steps:[
      {text:'In a top view, two pads define the straight side of an inspection nest at x = 0 and 80 mm. With a rigid bar seated, its line is 12 µm high at the first pad and 4 µm high at the second. You can shim either pad. The critical height is at x = 120 mm, past the second pad.'},
      {text:'Express the height by two weights. They add to one, so moving both pads equally translates the line by that amount. Here x is in millimetres and the heights are in micrometres.',
        math:'y(x)=\\left(1-\\frac{x}{80}\\right)y_1+\\frac{x}{80}y_2'},
      {text:'The weights at 120 mm are −0.5 and 1.5. The current height error is zero. A 2 µm increase at pad one would lower that point by 1 µm. The same shim at pad two would raise it by 3 µm. A shim can make the critical point worse even while improving a pad reading.'}
    ]}
  ],
  worked:[
    ex('One stop too few','A base is held against three independent bottom pads and two separated pads on a side parallel to x. The clamps press only toward the pads. Which motion remains in the frictionless model?',[
      t('The base removes z motion and two tilt rotations. The side removes y motion and yaw about z.'),
      t('Nothing arrests translation along x. A stop with a normal in the x direction can locate the end.')],
      'A downward clamp can resist motion through friction in service, yet it provides no specific x coordinate in this model.'),
    ex('A small burr becomes a large error','One fence pad projects 0.03 mm beyond its partner. Their separation is 60 mm. Estimate the transverse error at a point 180 mm from the fixed pad.',[
      t('Measure distance along the original straight fence from the fixed pad. The slope of the new contact line is 0.03/60 = 0.0005, which gives a small angle of about 0.0005 rad.'),
      t('At 180 mm the displacement is about 180 × 0.0005 = 0.090 mm. The sign depends on which pad is high.')],
      'The point is three baselines away. Its approximate shift is three times the pad error.'),
    ex('Switch the origin','A feature lies 25 mm from the left datum plane on an ideal parallel-sided plate 80.12 mm wide. Someone reports the distance from the right face instead.',[
      t('Measure positive distance inward from the right. That distance is 80.12 − 25 = 55.12 mm.'),
      t('If a second plate is 79.98 mm wide and holds the same functional left-based position, the right-based reading changes to 54.98 mm.')],
      'The 0.14 mm difference in the new reading arose entirely from the change in width.')
  ],
  practice:[
    discrete(num('A rectangular plate rests on three noncollinear base points. It stays seated. No side or end contacts and no friction are present. How many independent rigid-body motions remain?','Motions','',3,0,'Count two in-plane translations and the available rotation.',[t('Take z normal to the seat. The three contacts block translation along z and rotations about x and y. Sliding in x or y and turning about z remain possible, leaving 3 independent motions.')],'A downward preload alone does not center a plate.'),{count:['motion','motions','degree of freedom','degrees of freedom','DOF','rigid-body motion','rigid-body motions','independent rigid-body motions','independent motions']}),
    decide('A machined bracket bolts down on a broad face, slides against a side rail and then seats at an end. Which choice best reproduces its location during inspection?',[
      ['Seat the cover and center the edge on a flat plate.','The cover has no locating role in this assembly.'],['Seat the base, rail face and end in sequence.','This follows the stated sequence of locating contacts.'],['Find the width and align on its center plane.','A centered frame may shift with width even when the rail face stays fixed.']],1,'Identify the interface that fixes the plane in service.',[t('The functional support takes precedence, followed by the side and end that remove the remaining allowed motions.')],'Verify the actual drawing references before accepting a part.'),
    num('A fence offset of 0.02 mm occurs across a 100 mm pad spacing. With one pad fixed, estimate the transverse shift at 250 mm along the fence using the small-angle model.','Shift magnitude','mm',.05,.00001,'Scale the offset by the distance ratio.',[t('Measure the 250 mm along the original fence from the fixed pad. The small rotation is about 0.02/100 radians. Multiply by the 250 mm lever arm to get 0.05 mm.')],'A longer baseline would reduce this error if the same offset were present.'),
    reported(num('Limit a transverse shift at 150 mm from a fixed pad to 0.03 mm. The differential pad error can reach 0.012 mm. Find the minimum pad spacing in the small-angle model.','Pad spacing','mm',60,0,'Rearrange the relation a|e|/L ≤ 0.03 mm.',[t('The spacing must be at least 150 × 0.012/0.03 = 60 mm.')],'At 30 mm separation the same setup would produce twice the allowed shift.'),'length limit')
  ],
  assignment:assignment('Design a repeatable inspection nest','An ideal 120 × 60 × 12 mm plate seats on the underside and locates against the rear long edge and a left end stop. Take the first fence contact as fixed. The hole of interest is 100 mm to its right. Use the small-angle model and ignore common translation of the fence. A transverse change from fence mismatch alone must stay below or equal to 0.025 mm for a differential pad error bounded by 0.018 mm.',[
    'Sketch the support triangle, side contacts and end stop. Mark the contact normals and list the motion each group constrains. Add a seating force inside the triangle.',
    'Choose between 60 and 90 mm of fence separation. Quantify the error at the hole in both cases.',
    'Write a seating and repeatability check. Explain one reason an unconstrained numerical fit to the measured outer faces could report a different location.'
  ],[
    t('Use two distances in plan, x from the left edge and the second coordinate from the rear fence. Put bottom pads at (10, 10), (110, 10) and (60, 50) mm. A downward seating force at (60, 25) mm falls inside this triangle. The base constrains vertical motion and both tilts. Use rear contacts at x = 10 and 100 mm for transverse motion and yaw. A left end stop fixes x. Maintain contact at the fence and end as well as at the base.'),
    t('With 60 mm spacing the shift is approximately 100 × 0.018/60 = 0.030 mm. With 90 mm it is 0.020 mm. Only the latter satisfies the allocation.'),
    t('Clean the contacts, seat in the specified order, verify contact and repeat after lifting and replacing the part. A fit that weights nonlocating faces equally can translate or rotate the frame away from the functional contacts. Repeated readings alone cannot reveal a common bias.')
  ]),
  readings:[reading('GD&T Basics · The datum reference frame','https://www.gdandtbasics.com/datum-reference-frame/','Find the distinction between a real surface and a theoretically exact reference.'),reading('ASME · Dimensioning and tolerancing','https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing','Identify the applicable scope and why the governing edition belongs on a product drawing.')]
} satisfies Week
