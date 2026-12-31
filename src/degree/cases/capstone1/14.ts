import drawings from '../../figures/cases/capstone1/14'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Should the survey head move closer to the arm?',
  weeks:['08','11','12','14'],
  setup:'Draw the loaded beam and the rigid overhang. Which terms describe two effects of the same force, and which terms represent separate sources of error?',
  main:{
    brief:'A fictional survey head uses a horizontal cantilever of length 0.250 m and flexural rigidity EI = 2,500 N·m². A downward 10.0 N cable load acts exactly at the beam tip. An ideal rigid, massless extension carries a read point a further 0.100 m horizontally beyond the tip. It adds no applied moment. In this small-deflection model the downward tip movement is FL³/(3EI) and the downward rotation magnitude is FL²/(2EI). The read point follows both motions. Its total absolute vertical error must stay within 50 µm. Reserve 8 µm for other independent geometric effects and 5 µm for measurement uncertainty. Use conservative magnitude addition. Assume exact nominal dimensions and ignore weight and shear.',
    tasks:[
      num('Find the downward movement at the read point due to the cable load alone.','Read-point movement','μm',33.3333333,.001,'Use the beam length, then extend the displaced tip along its rotated tangent.',[
        t('The tip drops 20.8333 µm. Rotation is 0.000125 rad, adding 12.5 µm at the offset point.'),
        t('Both contributions are downward. Total = 33.3333 µm.')],
        'The extra length is rigid and unloaded.',[[20.83333,'The read point also follows the angular movement.'],[57.1666667,'Treating the overhang as more flexible beam moves the load and changes the compliance.']]),
      num('What signed margin remains after both reserves have been charged against the 50 µm limit?','Design margin','μm',3.66666667,.001,'Subtract both distinct reserves and the mechanical movement.',[
        t('The reserved demand is 33.3333 + 8 + 5 = 46.3333 µm. Margin is about +3.667 µm.')],
        'The unreserved mechanical allowance is 37 µm.',[[8.6666667,'This omits the measurement reserve.']]),
      num('With the geometry and load fixed, find the minimum EI that meets the complete budget.','Flexural rigidity','N·m²',2252.252252,.01,'Both displacement and rotation vary inversely with EI.',[
        t('At the limiting rigidity the read point drops 37 µm. Since the drop varies inversely with EI, multiply 2,500 N·m² by (100/3)/37. The minimum EI is about 2,252.25 N·m².')],
        'A rigidity below the current 2,500 is possible because the original margin was positive.'),
      decide('A review combines tip displacement and offset motion by the square root of the sum of their squares. Is that defensible here?',[
        ['Yes, the inputs use different units.','The offset converts rotation to a displacement before addition.'],['No, both motions follow the same load.','The same force produces both motions in the same direction at the read point. Add them with their physical signs.'],['Yes, the beam responds linearly.','Linearity permits signed superposition, not statistical independence.']],1,'Ask what happens to each contribution when the load doubles.',[
          t('For any given downward force both contributions act together. A root-sum-square rule would understate movement.')],
        'Separate physical terms need not be independent random errors.')
    ],
    defend:'Derive a single load-to-reading compliance. Explain why the design calculation could pass while a measurement at the beam tip leaves the claim untested.',
    review:[
      t('Let h denote the rigid extension. The read point follows tip translation and rotation.',String.raw`\frac{d}{F}=\frac{L^3}{3EI}+\frac{hL^2}{2EI}`),
      t('Compliance is approximately 3.333 µm/N at the read point. At the beam tip it is only about 2.083 µm/N. Measuring the tip alone misses the displacement caused by rotation.'),
      t('Use an independent reference at the read point or measure rotation with a supported transfer model. Verify the support and cable line of action before carrying the free-body model into a new build.')
    ]},
  transfer:{
    brief:'The proposed cable routing permits a load as high as 12.0 N at the same beam tip. The extension can be shortened while its read point must remain at least 75 mm beyond the tip. Keep the original EI and both reserves. Treat every extension in this range as otherwise feasible.',
    tasks:[
      {...num('Find the greatest allowable extension at the highest load.','Maximum extension','mm',80,0,'Subtract tip movement from the mechanical allowance, then divide by rotation.',[
        t('The 12 N load gives a 25 µm tip movement and a rotation of 150 µrad. The remaining 12 µm permits a lever arm of 12/150 m = 80 mm.')],
        'Only a narrow interval remains above the 75 mm minimum.',[[100,'Recheck both load-dependent terms at 12 N.']]),
        context:'length limit',limitFeedback:{
          below:'This is short of the maximum reach. Subtract the tip drop from the movement budget and assign the balance to rotation.',
          above:'The rotation at this reach uses more than the remaining allowance. Keep both reserves and check the cable force.'
        }},
      num('At the original 100 mm extension, find the revised signed design margin including both reserves.','Revised margin','μm',-3,.001,'Scale the force-dependent terms by the load ratio but leave the reserves unchanged.',[
        t('Mechanical demand is now 40 µm. The full budget requires 53 µm, leaving −3 µm.')],
        'This is a budget shortfall under the stated model.'),
      decide('The chosen new extension is specified at 78 ± 3 mm. What should the review record?',[
        ['The nominal length alone is enough to clear the drawing.','The upper drawing limit reaches 81 mm.'],['No unit could qualify.','Lengths from 75 through 80 mm meet both bounds.'],['The drawing still permits an out-of-range unit.','The maximum permissible extension must be respected by each allowed unit.']],2,'Intersect the drawing interval with the functional interval.',[
          t('At 81 mm the geometric term is 25 + 12.15 = 37.15 µm, beyond the allocation.')],
        'Review the full tolerance range before freezing the design.')
    ],
    defend:'Propose a revised symmetric dimension and identify one test that could invalidate your recommendation despite a conforming length.',
    review:[
      t('A possible setting is 77.5 ± 1.5 mm, giving 76 to 79 mm and leaving a small allowance at each edge. At 79 mm the guarded demand is 49.85 µm.'),
      t('Check fixture rotation or extension flexibility against an independent displacement reference under load. If the cable shifts its point of application, the assumed zero end moment may fail and the section model must be updated.')
    ]},
  rubric:['Did I apply the load at the actual beam tip and transfer rotation to the read point?','Did I charge the two reserves once and preserve signed margin?','Did I test the full drawing range against both functional bounds?']
} satisfies StudyCase
