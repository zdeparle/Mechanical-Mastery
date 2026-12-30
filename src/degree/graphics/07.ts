import figures from '../figures/graphics/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Form tolerances',
  question:'A plate is the right thickness at every measured point. Could it still rock on a flat table?',
  goals:['Describe a surface flatness zone without referencing another face.','Compute the narrowest line or plane enclosure for symmetric samples.','Explain what sparse inspection can prove and which effects require more evidence.'],
  needs:['Coordinates, straight lines and planes','The difference between a feature and its reference'],workshop:'12-02',
  sections:[
    s('Separate local size from surface shape',
      t('Imagine a thin plate whose top and bottom agree in shape, including a shallow bend. Opposed thickness readings can be nearly constant even when the bottom rocks. Depending on the governing size rules, an envelope requirement may also apply. A list of local readings alone is weak evidence for complete conformity.'),
      t('A surface flatness tolerance constrains the indicated surface between two parallel planes separated by the specified distance. The pair may translate and rotate together. A simple surface flatness control has no datum reference. Controlling the surface relative to a separate seating face is an orientation question.'),
      t('A straightness control on a surface line applies to the indicated line elements. Circularity considers circular sections. Cylindricity encloses the controlled cylindrical surface between two coaxial cylinders. Check which object a control applies to before deciding what to measure.')),
    s('Let the enclosure rotate',
      t('A horizontal range, highest reading minus lowest reading, gives one enclosure of the samples. If it fits the allowed width, it demonstrates a feasible zone for those samples. If it is too large, rotate the candidate planes before declaring a flatness failure.'),
      t('For a candidate unit normal n, project each measured point pᵢ onto it. The separation is the difference between the extreme projections. Minimize over orientations for the minimum-zone result on the sampled points.',String.raw`w(\mathbf n)=\max_i(\mathbf n\cdot\mathbf p_i)-\min_i(\mathbf n\cdot\mathbf p_i),\qquad \|\mathbf n\|=1`),
      t('In a nearly level scan, a useful classroom approximation is to subtract a fitted plane from the measured heights and compare residual ranges. The perpendicular separation for z = ax + by + c uses a factor 1/√(1 + a² + b²). A least-squares plane minimizes squared distances under its chosen metric, which need not minimize the extreme range.')),
    s('Use information that survives every tilt',
      t('In a one-dimensional height model take three equally spaced samples. Subtract any line mx + b. Its value at the middle equals the average of its end values. The middle residual minus the average end residual is therefore independent of m and b.'),
      t('The absolute value of that difference is a lower bound on the vertical residual range. A line parallel to the end-to-end chord makes both end residuals equal, reaching that bound. This is an exact result for the three-point vertical model.',String.raw`w_{\rm vertical}=\left|z_2-\frac{z_1+z_3}{2}\right|`),
      t('A feasible enclosure of sampled points leaves unmeasured locations open. Conversely, if no allowed zone contains a reliable subset of true surface points, adding more points cannot rescue it. Include measurement uncertainty and fixture distortion in a real disposition.')),
    {title:'Detect twist with four corner readings',steps:[
      {text:'Measure the four corners of a rectangular face. Use scaled coordinates from zero to one along each edge. Heights at (0,0), (1,0), (0,1) and (1,1) are 4, 14, 1 and 31 µm. Fit a plane and minimize the vertical range of the four residuals. This check uses vertical differences at sampled points.'},
      {text:'Add one diagonal pair and subtract the other. Any plane gives the same sum on both diagonals, so changing the plane leaves this difference unchanged.',
        math:'D=4+31-14-1=20\\ \\mu\\mathrm m'},
      {text:'If all four residuals fit in a band of vertical width w, the difference between the two pair sums cannot exceed 2w. That forces a width of at least 10 µm. Construct a plane to show the bound is attainable.',
        math:'z_{\\rm plane}=-1+20x+7y\\quad(\\mathrm{\\mu m})'},
      {text:'Subtracting this plane leaves +5, −5, −5 and +5 µm. The optimum sampled vertical range is exactly 10 µm. A continuous surface could have a high spot between those four measurements. A full flatness evaluation must also use the specified normal separation.'}
    ]}
  ],
  worked:[
    ex('A tilted plane','Four measured corner heights on a rectangle are 0, 0.03, 0.02 and 0.05 mm at (0, 0), (60, 0), (0, 40) and (60, 40) mm. Are the sample points coplanar?',[
      t('Fit through the first three points. The slopes are 0.03/60 = 0.0005 and 0.02/40 = 0.0005.'),
      t('The fourth height predicted by this plane is 60 × 0.0005 + 40 × 0.0005 = 0.05 mm. All four residuals vanish.')],
      'The raw 0.05 mm range reflects tilt. The middle of the face could still bow between the corners.'),
    ex('A straightness scan','For three equally spaced positions, the measured heights are 6, 25 and 14 μm. Find the smallest vertical residual range after removing a line.',[
      t('The chord predicts a center height of (6 + 14)/2 = 10 μm. The center rises 15 μm above it.'),
      t('The chord leaves residuals 0, 15 and 0 μm. Any other line leaves the same middle-to-end-average difference, so a smaller vertical range is impossible.')],
      'A constant shift of the reference line changes each residual but leaves their range unchanged.'),
    ex('A local scratch or a raised edge?','An indicator scan leaves a 0.012 mm range after an enclosure has been found. The surface limit is 0.020 mm. Is the full surface now proved acceptable?',[
      t('The fitted enclosure is narrower than the specified zone for the observed points. Record that positive result for the sample.'),
      t('An unmeasured edge or local high spot can still break the zone. The probe tip, spacing, support and measurement uncertainty influence what the scan represents.')],
      'A follow-up scan across likely high edges tests a different failure mechanism than repeating the same line.')
  ],
  practice:[
    decide('Which control directly limits the shape of a single planar seating surface without specifying its orientation to a second feature?',[
      ['Surface parallelism to A','This uses a reference and fixes the orientation of the zone.'],['Surface flatness','The two-plane zone can orient freely.'],['A nominal thickness dimension alone','Local thickness readings do not describe the entire seating surface.']],1,'Choose a zone that may rotate with the surface.',[t('A surface flatness control encloses the surface between two parallel planes without invoking a datum.')],'A separate orientation requirement can still matter for assembly.'),
    num('At three equally spaced points, heights are [4, 18, 10] μm. In the vertical small-slope model find the minimum residual range after subtracting any line.','Range','μm',11,.001,'Compare the middle with the mean of the ends.',[t('At the middle station a straight line equals its two endpoint heights averaged. Subtract any line and the middle residual still exceeds the average of the two end residuals by 18 − (4 + 10)/2 = 11 μm. At least one end lies at or below that average. The range must be at least 11 μm, and the line through the two ends attains it.')],'The raw 14 μm range includes some tilt.'),
    num('A candidate plane leaves signed perpendicular residuals [−6, 3, 9, −2] μm. What separation is required for planes of that orientation to enclose these points?','Separation','μm',15,.001,'Subtract the smallest signed residual from the largest.',[t('The range is 9 − (−6) = 15 μm.')],'This is a feasible width. A different orientation may achieve less.',[[9,'That is the largest single magnitude measured from the candidate plane.']]),
    num('A rectangular patch has corner heights 2, 9 and 6 μm at the origin, the x corner and the y corner. What height must the opposite corner have for exact coplanarity?','Height','μm',13,.001,'Add the two changes in height to the original value.',[t('Start at 2, add 9 − 2 and 6 − 2, giving 13 μm.')],'Opposite corner sums then agree.')
  ],
  assignment:assignment('Can a better plane rescue the scan?','A square patch has measured heights 0, 12, 8 and 20 μm at (0, 0), (40, 0), (0, 40) and (40, 40) mm. Its center is 28 μm high. Use the vertical residual approximation and a 15 μm limit, with exact readings for this exercise.',[
    'Tabulate residuals from the plane through the first three corners. Predict the remaining corner and the center.',
    'Prove a lower bound for the residual range using the center and the mean of the four corners. State whether another plane could meet the limit under this model.',
    'Describe two changes that would make a physical inspection more informative. Explain why excluding the center would change the conclusion.'
  ],[
    t('A corner plane rises 12 μm across x and 8 μm across y. The predicted fourth height is 20 μm and the center prediction is 10 μm. Residuals are zero at all corners and +18 μm in the middle.'),
    t('Any plane has a center height equal to the mean of its corner heights. Subtracting any plane leaves the center residual 18 μm above the mean corner residual. At least one corner residual is at or below that mean. The difference between the center residual and that corner residual is at least 18 μm, bounding the full range from below. The corner plane attains it, so the 15 μm limit fails in this model.'),
    t('With only corners, the sample would appear perfectly planar. Add interior scans in two directions, control support and seating, and check the instrument uncertainty. For a full standard-based decision use perpendicular distances and the governing evaluation method.')
  ]),
  readings:[reading('GD&T Basics · Flatness','https://www.gdandtbasics.com/flatness/','Identify the two bounding planes and what is free to move.'),reading('GD&T Basics · Flatness on a surface and a feature of size','https://www.gdandtbasics.com/flatness-surface-vs-feature-of-size/','Find the distinction between controlling a surface and controlling a derived median plane.')]
} satisfies Week
