import figures from '../figures/graphics/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Solid features and design intent',
  question:'The mounting plate becomes thicker. Why did a hole that once went all the way through suddenly turn into a pocket?',
  goals:['Choose between extruding a profile, revolving a section and cutting an existing solid.','Predict which dimensions should change after an edit to the parent feature.','Check a solid with an independent volume and mass calculation, including overlap.'],
  needs:['Fully constrained profiles and construction geometry','Areas, volumes and density'],workshop:'12-03',
  sections:[
    s('Choose an operation that expresses the function',
      t('A closed outline swept through a straight distance creates a prismatic solid. An axial section rotated around a centerline creates a body of revolution. A material-removing feature subtracts a volume from an existing solid. Start with the shape that best expresses how the part is located and how it may change.'),
      t('For a uniform plate of area A and thickness t, an extrusion has volume At. For a sleeve, revolve the rectangular wall section about the shaft axis, or cut a cylinder from a larger cylinder. Either route should give the annular area times the length.',String.raw`V_{\rm sleeve}=\frac{\pi}{4}(D^2-d^2)L`),
      t('If the sleeve is bored in two diameters, put the shoulder position in the section. If a hole pattern belongs to a mounting face, locate it from the reference geometry defining that face. Feature order can express which dimensions belong together.')),
    s('Choose a stopping condition',
      t('A blind cut removes material for a specified distance from its start plane. A through-all cut extends through the affected body in the chosen direction. A cut up to a surface follows that reference surface when it moves, subject to a valid intersection.'),
      t('Suppose a hole was cut 10 mm deep into an 8 mm plate. It happens to pass through. Increase plate thickness to 13 mm, keeping the cut start on the top face and its direction inward. A 3 mm floor now remains. Use through-all when the functional requirement is a passage through any permitted thickness.'),
      t('To preserve a floor of thickness f, link the cut depth to t − f or terminate on a construction plane offset f from the underside. Guard against t ≤ f. Naming the intended floor prevents a silent change in function.')),
    s('Verify more than the shaded model',
      t('A solid model can rebuild while quietly losing a through passage or moving a pattern. After every key edit, inspect a section, count bodies and compare a few critical dimensions against the brief. Repeat the checks at limiting parameter combinations.'),
      t('Compare the mass reported by the model with a hand estimate using an explicitly assigned density. Treat removals as a union of voids. Where two cuts overlap, subtracting both full volumes removes their intersection twice.',String.raw`V_{\rm final}=V_0-V_1-V_2+V_{1\cap2},\qquad m=\rho V_{\rm final}`),
      t('Fillets, chamfers and tiny reliefs can be deliberately suppressed for an ideal check. State which geometry the estimate includes. A match in volume cannot detect a hole moved sideways while keeping its size.')),
    {title:'When the end condition survives but the part fails',steps:[
      {text:'A blind service pocket must leave a 3 mm floor in plates ranging from 11 to 15 mm thick. A transverse drilled passage has radius 1.5 mm and its axis is 5 mm above the underside. In plan the passage crosses the pocket. The drawing requires at least 0.8 mm of wall between the two voids.'},
      {text:'Reference the floor from the underside. The pocket removes material above 3 mm. The circular passage extends from 3.5 to 6.5 mm above the same face. The model can rebuild for every plate thickness while the two cuts communicate.'},
      {text:'For a closed passage below the pocket, the pocket floor must lie at least 7.3 mm above the underside. The 3 mm floor and the specified passage cannot coexist at this location.',
        math:'f_{\\min}=5+1.5+0.8=7.3\\ \\mathrm{mm}'},
      {text:'A through-depth edit cannot solve this conflict. Move the passage in plan, change the required floor, or take the conflict back to the design owner. Verify that the revised geometry still meets its other interface requirements.'}
    ]}
  ],
  worked:[
    ex('A missing shoulder','A cylindrical recess has diameter 12 mm and depth 5 mm, concentric with a diameter 6 mm through hole in a 10 mm plate. How much material is removed?',[
      t('Split the geometry into two nonoverlapping regions. The upper cylinder removes π × 6² × 5 = 180π mm³. The lower passage removes π × 3² × 5 = 45π mm³.'),
      t('The total is 225π ≈ 706.86 mm³. Cutting the through passage first would remove 90π mm³, followed by the upper annulus of 135π mm³.')],
      'The order gives the same volume when the material overlap is treated once.'),
    ex('Check a density assignment','A simplified plate has volume 75000 mm³. Compare materials with specified densities 2700 and 7800 kg/m³.',[
      t('A cubic millimeter is 10⁻⁹ m³. The volume is 0.000075 m³.'),
      t('The masses are 0.2025 and 0.585 kg. The geometry has stayed fixed, so the mass ratio is the density ratio.')],
      'A factor of one billion points to a length-unit conversion raised to the wrong power.'),
    ex('Which feature should own the corner?','A mounting slot is dimensioned from the virtual intersection of two straight sides. A large corner fillet later removes their physical intersection. How can the design keep the location stable?',[
      t('Construct reference axes or planes from the functional sides before adding the corner treatment. Locate the slot from those stable references.'),
      t('Vary the radius and verify the slot coordinates. Check that enough wall remains between the slot and the altered edge.')],
      'Robust reference geometry keeps the intended location. It cannot guarantee that every allowed radius leaves enough material.')
  ],
  practice:[
    num('A blind cut starts at the top and always extends 9 mm toward the underside. A plate originally 8 mm thick becomes 14 mm thick. Find the remaining floor after the edit.','Floor thickness','mm',5,.001,'A blind cut keeps its specified depth.',[t('The new floor is 14 − 9 = 5 mm.')],'A through-all cut directed into this single body would leave an opening.'),
    num('A straight sleeve is 25 mm long with outer diameter 20 mm and inner diameter 12 mm. Find its ideal solid volume.','Volume','mm³',1600*Math.PI,.01,'Multiply the annulus area by the length.',[t('The area is π(10² − 6²) = 64π mm². Volume is 1600π ≈ 5026.55 mm³.')],'A solid cylinder of the outer diameter would have a larger volume.'),
    num('A part begins at 18000 mm³. Two proposed cuts occupy 4200 and 3000 mm³ of the original body. They overlap in 900 mm³. What volume remains?','Volume','mm³',11700,.001,'Restore the region counted twice.',[t('The union of the cuts is 4200 + 3000 − 900 = 6300 mm³. Subtract it from 18000 to obtain 11700 mm³.')],'The second cut removes only 2100 mm³ after the first.',[[10800,'The intersection has been subtracted twice.']]),
    decide('The critical requirement is a 2 mm floor under a pocket as plate thickness changes from 8 to 14 mm. Which definition preserves it?',[
      ['Cut 6 mm from the top of the plate.','That gives a 2 mm floor only at 8 mm thickness.'],['Cut through the plate thickness.','That removes the floor.'],['Stop 2 mm above the underside.','The stop plane moves with the underside.']],2,'Reference the surface from which the retained thickness is measured.',[t('A plane offset 2 mm from the bottom or a depth expression t − 2 mm gives the same nominal result for these flat parallel faces.')],'Validate the section after changing both endpoints of the permitted range.')
  ],
  assignment:assignment('Rebuild the plate at a second thickness','Make a feature plan or model of an 80 × 40 mm plate with two diameter 8 mm through holes centered on the long midline at x = 15 and 65 mm. A 20 × 20 mm flat-bottomed square pocket at the plate center leaves 3 mm of floor. Use density 2700 kg/m³, square internal corners in the ideal model and no edge breaks.',[
    'Declare the references and end conditions for a base extrusion, both holes and the pocket. Make sections at plate thicknesses of 8 and 12 mm.',
    'Calculate volume and mass at both thicknesses. Derive the increase in volume independently as an added layer with through holes and a constant pocket floor.',
    'Identify a manufacturing detail missing from the ideal pocket and say how it could affect the comparison.'
  ],[
    t('Start the extrusion at the underside. Locate both axes from the left edge and the width centerline. Set the pocket center at the intersection of the plate diagonals. Cut down from the top to a plane 3 mm above the underside, giving depths of 5 and 9 mm. A section along the long midline should show two open passages and the same floor in both versions. Their combined removed area is 32π mm², and neither intersects the pocket.'),
    t('For thickness t in mm, V = (3200 − 32π)t − 400(t − 3) mm³. At 8 mm the volume is about 22795.75 mm³ and the mass 61.55 g. At 12 mm the volume is about 33593.63 mm³ and the mass 90.70 g. The mass increases by about 29.15 g.'),
    t('For a second check, imagine adding a 4 mm layer to the top. No material is added above the fixed pocket floor or in the holes, so the added volume is 4(3200 − 400 − 32π) ≈ 10797.88 mm³. A rotating end mill usually leaves internal corner radii in plan. With the same bounding pocket dimensions those radii retain some material.')
  ]),
  readings:[reading('Parametric modeling · Sketch-based features','https://pressbooks.pub/solidworks1/chapter/sketch-based-features/','Match an extrusion or revolve to the feature geometry it generates.'),reading('Advanced dimensioning and base feature options','https://pressbooks.pub/modelingsolidworks/chapter/__unknown__-5/','Compare a feature depth with a termination set by reference geometry.')]
} satisfies Week
