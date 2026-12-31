import {decide as d,type Guides} from '../teaching'

export default [
{
  id:'05-01',
  objective:'Compare tensile tests made on coupons of different sizes using engineering stress and strain.',
  encounter:'The shop has cut two flat strips from the stock intended for a drive shaft. A technician marks 100 mm on one strip and 200 mm on the other. Both sets of marks spread by 0.12 mm.',
  prediction:d('Which marked length stretched more for each millimeter of original material?','The marks on the 100 mm gauge.','Both sets of marks stretched equally.','The shorter interval accumulates the same extension over half as much material. Its fractional stretch is twice as large.','Imagine dividing the long gauge into two equal sections. How much extension belongs to each if the strain is uniform?'),
  investigate:'Load Longer gauge. Keep the supplied readings at 0.12 mm extension and 6 kN. Change gauge length to 100 mm, then area to 100 mm². Which calculation responds to each entry? Treat these as separate test records.',
  explain:[
    'The load cell reports force carried through the entire section. To compare coupons, divide that force by the original area. This gives engineering stress, the average axial force per unit area.',
    'The gauge measures a change of length between two marks. Divide the extension by their original spacing to obtain engineering strain. A strain of 0.001 can be written as 0.1% or 1,000 microstrain.',
    'Keep the runs separate. Shortening the gauge from 200 to 100 mm doubles the strain from 0.06% to 0.12%. Increasing the original area from 50 to 100 mm² halves the stress from 120 to 60 MPa.','Force divided by extension gives the stiffness of the specimen measured from the origin. Stress divided by strain removes the size factors in a uniform test. One reading cannot show linearity or prove that the marks will return after unloading.'
  ],
  reason:d('The camera tracking the marks drifts 0.3 mm to the right during a pull. Both marks shift equally in the recorded frame. What happens to their measured separation?','Both positions move together. The separation stays fixed.','The inferred extension grows by 0.3 mm.','Separation is the second position minus the first. A common translation cancels. A change in image scale would be a different error.','Put the same extra length into both position readings before subtracting.'),
  example:{
    brief:'A 75 mm² coupon carries 9.0 kN. Its marks started 175 mm apart and now read 175.21 mm. Find the engineering stress and strain.',
    estimate:'Roughly 10,000 N on a section a little under 100 mm² puts the stress near 100 MPa. A few tenths of a millimeter over hundreds of millimeters suggests strain near one part in a thousand.',
    model:'The pull is centered and deformation between the marks is uniform. Use the dimensions before loading. One N/mm² equals one MPa.',
    steps:[
      'Convert the force. 9.0 kN × 1,000 N/kN = 9,000 N.',
      'Divide by the original section. 9,000 N / 75 mm² = 120 MPa.',
      'The separation increased by 175.21 − 175.00 = 0.21 mm.',
      'The strain is 0.21 mm / 175 mm = 0.0012. The lengths cancel. Multiply by 100 for 0.12% or by a million for 1,200 microstrain.'
    ],
    result:'At this sample the coupon carries 120 MPa and shows 1,200 microstrain. These two readings describe a point on its tensile record.',
    check:'Marks initially 87.5 mm apart would spread by half as much, 0.105 mm. Return to the original pair. Now shift the loaded coupon 1 mm to the right as a whole. Both readings increase by 1 mm. Their difference stays at 175.21 mm and the strain remains 0.12%.'
  },
  finish:{prompt:'An axial force of 8.10 kN must produce an engineering stress of 120 MPa in a coupon. What original area is needed?',unit:'mm²',answer:67.5,tolerance:.01,hint:'Express the load in newtons and the stress in newtons per square millimeter. Which quotient leaves square millimeters?',solution:'From stress = force / area, solve for area = force / stress. With 8.10 kN = 8,100 N, the original area is 8,100 N / (120 N/mm²) = 67.50 mm².'},
  setup:d('A neck forms in a tensile sample. A scanner reports a smaller local area while the load cell records the same force. How should the original engineering-stress series continue?','Keep the original area in the denominator.','Replace the original area with the smallest measured area at every frame.','The original area preserves the definition across the record. A force divided by current area answers a separate question about local average stress.','Which area defined the first sample in this series?'),
  reflect:'If the testing machine reports more extension than the two marks do, what else might be stretching between the grips?',
  takeaway:'Use original area to compare axial loading and original gauge length to compare fractional stretch.',
  glossary:[['Coupon','A specimen prepared for a material test.'],['Gauge length','The original spacing between the two marks used to measure extension.'],['Engineering stress','Axial force divided by the original area.'],['Microstrain','One millionth of unit strain.']]
},
{
  id:'05-02',
  objective:'Predict how much of a prescribed tensile extension remains after the load returns to zero.',
  encounter:'A drive coupling must line up again after a proof pull. The load cell has returned to zero. The technician is still waiting for the reading between two scribed marks.',
  prediction:d('A tensile test creates plastic strain beyond first yield. After the pull returns to zero, where will the marks finish?','Farther apart than before the pull.','At their original spacing as soon as the load reaches zero.','Once plastic strain has accumulated, the elastic portion can recover while a permanent length change remains.','Start a return line from two different points on the same yield plateau. If the slopes match, where will each line cross zero stress?'),
  investigate:'Choose First yield. Pause at 50% and record Current stress and Current strain. Read the strain again at 100% with stress back at zero. Repeat at 0.25% maximum strain. In Explain, open Load and release and compare the unloading samples.',
  explain:[
    'During the first part of loading the ratio of stress to elastic strain is Young’s modulus E. A higher modulus means a steeper line on the stress–strain graph. Use strain as a fraction in calculations even when the chart shows percent.',
    'At the yield stress this ideal material can keep stretching at constant stress. The testing machine controls extension, so the model knows how far along that plateau to go.',
    'Unloading traces a line of slope E. Its intersection with the strain axis measures permanent set. At first yield the line returns to the origin. Starting at 0.25% strain on the same plateau leaves 0.125% after release. A hardening coupon can reach a higher peak stress and recover more elastic strain.'
  ],
  reason:d('The peak strain increases while the peak stress stays on the same yield plateau. Which part of the strain grows?','The permanent strain after unloading.','The elastic strain recovered on unloading.','Recovered strain equals peak stress divided by E. Neither of those quantities changes along the plateau.','Compare the vertical distance back to zero stress on the two runs.'),
  example:{
    brief:'A 180 mm gauge reaches 0.32% strain. The ideal material has E = 150 GPa and yield stress 270 MPa. Find the unloaded gauge length.',
    estimate:'Yield begins near 300 / 150,000, about 0.2% strain. The test goes beyond that by about a tenth of a percent, so expect a few tenths of a millimeter of permanent extension.',
    model:'Use a straight elastic loading line, a flat plastic plateau and elastic unloading to zero stress. The specimen begins without residual strain.',
    steps:[
      'Use one stress unit. E = 150,000 MPa, so first yield occurs at 270 / 150,000 = 0.0018.',
      'Divide the displayed percentage by 100. The imposed strain is 0.0032, above first yield. Unloading starts at 270 MPa.',
      'On the unloading line the slope is E. The horizontal recovery is therefore 270 MPa / 150,000 MPa = 0.0018. Permanent strain is 0.0032 − 0.0018 = 0.0014.',
      'Multiply by the original gauge length. The permanent extension is 180 mm × 0.0014 = 0.252 mm.'
    ],
    result:'The unloaded marks are 180.252 mm apart. A coupling with only 0.20 mm of take-up would still be out of position.',
    check:'At the peak, 0.324 mm recoverable plus 0.252 mm permanent gives the full 0.576 mm extension. Unload exactly at first yield instead. All 0.324 mm returns.'
  },
  finish:{prompt:'A 240 mm tie reaches 0.29% total strain. Its unloading line recovers 0.17 percentage points. How much permanent extension remains?',unit:'mm',answer:.288,tolerance:.0005,hint:'Convert the difference in percentage points to a fraction before multiplying by length.',solution:'The remaining strain is (0.29 − 0.17) / 100 = 0.0012. The tie remains 240 × 0.0012 = 0.288 mm longer.'},
  setup:d('A specimen hardens after first yield, then unloads linearly to zero stress. You know the first yield stress, peak stress, peak strain and unloading modulus. How do you estimate the permanent strain?','Subtract peak stress divided by unloading modulus from peak strain.','Subtract first yield stress divided by unloading modulus from peak strain.','Peak stress divided by unloading modulus gives the recoverable strain. Subtract it from peak strain to find what remains. Using the lower first-yield stress would leave too much permanent strain.','Draw the return line from the point where the operator actually reversed the test.'),
  reflect:'Which two readings from an unload test would tell you whether the coupling can return to its original index?',
  takeaway:'The return line measures recovery. Its zero-stress intercept gives the strain that remains.',
  glossary:[['Young’s modulus','The slope of the linear elastic stress–strain relation.'],['First yield','The start of plastic flow in this ideal loading model.'],['Permanent set','A change of dimension still present after unloading.']]
},
{
  id:'05-03',
  objective:'Find the load that engages a second tie and calculate the force in each tie after engagement.',
  encounter:'Two ties connect a fixed support to a guided plate. Tie A has a close-fitting pin. The pin on backup tie B can travel along a short slot. A technician zeros both strain gauges before pulling the plate.',
  prediction:d('The plate moves 0.03 mm while the slot has 0.05 mm of free travel. How much of the applied pull does the backup tie carry?','None while the pin is free in its slot.','A share based on its stiffness from the start.','The free travel exceeds the plate motion. The pin has not reached the slot end, so no tension has developed in that tie.','Subtract the pin travel from the slot clearance. Is the pin pressing on the end of the slot yet?'),
  investigate:'Choose “Below engagement”. Keep 0.05 mm slack and raise the pull through 1.6 kN. Record both tie forces at 1, 2 and 6 kN. Then choose “Tight clevis” and compare the two 6 kN readings.',
  explain:[
    'A tie of area A and active length L extends by FL/(EA). Its axial stiffness is the force needed per unit extension, EA/L.',
    'A frictionless guide keeps the plate from rotating without resisting the pull. Equilibrium says the two tensions add to the pull. The second relationship comes from the equal motion of the two attachment points.',
    'Before engagement, A takes the entire pull. Afterward, A extends by the whole plate travel while B extends only by the travel beyond the gap. The two ties share each new increment in proportion to stiffness.','In Below engagement, A needs 1.60 kN to close the gap. At 6 kN the remaining 4.40 kN splits between the ties. B takes about 1.81 kN. Eliminate the gap and B takes about 2.47 kN from the same total load.'
  ],
  reason:d('After the pin reaches the end of the slot, can you split the full applied force in proportion to the two stiffnesses?','Only the increase beyond the engagement load splits that way.','Yes. Engagement redistributes everything as though the slot had never existed.','Tie A already carries the load that closed the gap. Equal increments of extension after engagement do not erase its earlier extension.','At first contact the plate has moved 0.05 mm. After taking up the slack, how much motion is left to stretch B?'),
  example:{
    brief:'Two parallel 600 mm ties pull on a guided plate that translates without rotating. A has area 90 mm² and E = 200 GPa. B has area 180 mm², E = 70 GPa and 0.06 mm of free travel. Apply 6.90 kN. Find the plate motion and both forces.',
    estimate:'A alone can stretch several hundredths of a millimeter under a few kilonewtons. The full pull should take up the slot. A had a head start and is also stiffer.',
    model:'Centered axial tension, elastic ties and a frictionless guide. Keep lengths in mm and force in kN, so the moduli are 200 and 70 kN/mm².',
    steps:[
      'Compute stiffness. A gives 200 × 90 / 600 = 30 kN/mm. B gives 70 × 180 / 600 = 21 kN/mm.',
      'Moving A through 0.06 mm requires 30 × 0.06 = 1.80 kN. The 6.90 kN pull engages B.',
      'The remaining 6.90 − 1.80 = 5.10 kN stretches both ties equally. Their stiffnesses add, so the extra motion is 5.10 kN / (51 kN/mm) = 0.10 mm.',
      'The plate moves 0.16 mm in total. A carries 30 × 0.16 = 4.80 kN. B carries 21 × 0.10 = 2.10 kN.'
    ],
    result:'The backup tie carries 2.10 kN. Its extension is shorter than the plate travel by exactly the original slot clearance.',
    check:'Check both conditions. The forces sum to 6.90 kN, and the extensions differ by 0.16 − 0.10 = 0.06 mm. With no slot, travel falls to 6.90 / 51 ≈ 0.135 mm.'
  },
  finish:{prompt:'Two parallel elastic ties connect a fixed support to a plate guided to translate without friction. The taut primary tie has stiffness 28 kN/mm. Its backup pin has 0.075 mm of slack. At what total pull does the pin first reach the slot end?',unit:'kN',answer:2.1,tolerance:.001,hint:'At first contact the backup force is still zero.',solution:'All the pull is in the primary tie at contact. Multiply 28 kN/mm by 0.075 mm to get 2.10 kN.'},
  setup:d('Two taut ties attach to a rigid crosshead. Remove the guide so an off-center pull can rotate the crosshead. How would you find the tie loads?','Balance forces and moments. Use translation and rotation to find each tie’s extension.','Keep equal attachment displacements and adjust both stiffnesses by the load offset.','Rotation changes attachment motions according to their distances from the rotation point. The material stiffnesses themselves do not change when the pull moves sideways.','Imagine the plate rotating a small angle about its midpoint. How far do the ends move?'),
  reflect:'What would a flat portion at the start of a tie’s force record tell you to inspect before changing its material?',
  takeaway:'Find the engagement load first. Share the remaining pull using the motion the two ties actually have in common.',
  glossary:[['Compatibility','A displacement relationship imposed by the connections and motion of the parts.'],['Axial stiffness','The tensile force increase per unit extension.'],['Clevis','A forked connection that carries a pin.']]
},
{
  id:'05-04',
  objective:'Decide whether a round drive shaft meets separate shear-stress and angular-lag limits.',
  encounter:'A mark on the drive motor reaches its commanded angle. A second mark on the far coupling still trails it under torque. The stress calculation is inside the workshop limit.',
  prediction:d('Compare angular lag and peak shear stress in an elastic shaft. Keep torque, material and cross section fixed. Which of those readings doubles when the shaft length doubles?','Only the lag between the couplings.','Both angular lag and peak shear stress.','Two identical lengths in series accumulate twice the angle of one length. Every cut still carries the same torque through the same section.','Compare a cut 50 mm from the motor on the two shafts. Which load has changed there?'),
  investigate:'Set G = 80 GPa and torque to 100 N·m. At 100% of the torque ramp compare solid 20 mm shafts 0.40 and 0.80 m long. Keep 0.80 m and change the outside diameter to 25 mm with a bore of 60%. Compare mass, lag and peak shear with the long solid shaft.',
  explain:[
    'A twisted section rotates through one angle. A point near the outside sweeps a larger arc than one near the axis. In a circular elastic shaft the shear strain and shear stress increase in direct proportion to radius.',
    'The same outer material also has a longer moment arm about the axis. Both advantages appear in the polar second moment J, which integrates squared radius over area.',
    'Compare the two 0.80 m shafts. A 25 mm shaft with a 15 mm bore has the same area as a solid 20 mm shaft, since 25² − 15² = 20². It puts more steel at large radius. At the same torque its larger J cuts the lag from 3.65° to 1.72° while mass stays fixed. The outside radius increases too. Since J increases by a larger factor, peak shear still falls from 63.66 to 37.45 MPa.'
  ],
  reason:d('A machinist removes a small amount of material from the center of a solid shaft. Why can the percent loss in torsional stiffness be much smaller than the percent mass saved?','Material close to the center contributes little squared radius to J.','The remaining metal acquires a larger shear modulus.','Boring changes the geometry. The modulus belongs to the material. A concentric bore removes area in proportion to bore diameter squared and J in proportion to its fourth power.','Compare a small patch at the axis with an equal patch at the outer radius.'),
  example:{
    brief:'A circular shaft has a 25 mm outside diameter and a 15 mm bore. It transmits 120 N·m over 0.95 m with G = 75 GPa. Check a 65 MPa peak shear limit and a 2° angular-lag limit.',
    estimate:'The hole is 60% of the outside diameter. It removes 36% of the area but only about 13% of the solid polar moment. An angular error of only 0.035 rad would already use the full 2° allowance.',
    model:'Uniform elastic torsion of a concentric circular annulus. No keyway or local stress concentration. Use mm, N and MPa, then convert radians to degrees.',
    steps:[
      'Convert torque to 120,000 N·mm, length to 950 mm and shear modulus to 75,000 N/mm².',
      'J = π(25⁴ − 15⁴) / 32 ≈ 33,379.42 mm⁴. The outer radius is 12.5 mm.',
      'Evaluate shear at the outside radius. T r / J gives 120,000 × 12.5 / 33,379.42 ≈ 44.94 N/mm², or 44.94 MPa.',
      'Angular lag is TL/(GJ) = 120,000 × 950 / (75,000 × 33,379.42) ≈ 0.045537 rad. Multiply by 180/π to get 2.609°.'
    ],
    result:'The shear check passes. The drive misses its index by 0.609° beyond the allowed lag. The shaft alone twists too far. At fixed torque and section, shorten the active shaft or increase the shear modulus.',
    check:'Outer shear strain agrees two ways. Both 44.94/75,000 and 12.5 × 0.045537/950 give about 0.000599. Even closing the bore completely leaves 2.271° lag at this diameter and length.'
  },
  finish:{prompt:'A uniform elastic shaft twists 2.609° over 0.95 m. Keep the section, torque and material fixed and shorten the active length to 0.70 m. Find the new angular lag.',unit:'°',answer:2.609*.70/.95,tolerance:.001,hint:'Each meter adds the same twist at this constant torque.',solution:'Scale by length. 2.609° × 0.70 / 0.95 ≈ 1.922°. Peak shear is unchanged because the torque and section are unchanged.'},
  setup:d('A drive uses two circular shafts in series, joined by a rigid sleeve with no intermediate torque. Which calculation gives the motor-to-load lag?','Calculate TL/(GJ) for each segment under the transmitted torque and add the angles.','Split the torque according to the two polar moments and use a common twist angle.','With one torque path, each segment transmits the full torque. Rotations accumulate along that path. A shared angle would describe parallel paths between the same two ends.','Make a cut on each side of the sleeve. What external torque enters between those cuts?'),
  reflect:'If the drive is long and the diameter envelope is fixed, which changes can reduce the lag even when shear stress stays the same?',
  takeaway:'A cross section carries torque. The lag accumulates over the full length that transmits it.',
  glossary:[['Polar second moment','The area integral of squared radius about the shaft axis.'],['Shear modulus','Elastic shear stress divided by shear strain.'],['Angular lag','The relative rotation between two loaded shaft sections.']]
}
] satisfies Guides
