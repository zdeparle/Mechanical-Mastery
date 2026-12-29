import figures from '../figures/manufacture/06'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Turning, milling and hole production',
  question:'Why does a faster spindle sometimes leave the production schedule unchanged?',
  goals:['Convert surface speed to spindle revolutions and feed to table speed.','Compute cutting time with full approach, breakthrough and return distances.','Compare an ideal removal rate with a timed machine cycle.'],
  needs:['Circumference and revolutions','Consistent minutes and seconds','Right triangles in a drill point'],
  workshop:'07-01',
  sections:[
    {title:'Follow one revolution',steps:[
        {text:'A workpiece rotates in turning and a tool rotates in conventional milling or drilling. A point on the cutting diameter travels one circumference per revolution. For a diameter D in millimeters and a cutting speed v in meters per minute, convert meters to millimeters before dividing.'},
        {text:'A turning tool advancing f millimeters per revolution travels fn millimeters each minute at n rpm. Use the working diameter at which speed is being specified. During facing at fixed rpm the surface speed falls as the tool approaches the axis.',math:String.raw`n=\frac{1000v}{\pi D},\qquad v_f=fn,\qquad t=\frac{L}{v_f}`},
        {text:'A turning depth of cut measures radial stock. Removing 1 mm of radial stock reduces the diameter by 2 mm. The exact annular area times axial travel gives removed volume even when the thin-layer approximation is poor.'},
      ]},
    {title:'Count active cutting edges',steps:[
        {text:'In milling, feed per tooth is the nominal advance between successive cutting edges. With z effective teeth per revolution, the tool makes zn edge passages per minute at n rpm. The table advances by f_z for each passage. Actual chip thickness also depends on immersion, edge geometry and runout.'},
        {text:'The engaged width times axial depth times steady table speed gives volume per minute for a rectangular constant-width path. A partial final pass and a corner can change both engagement and load.',math:String.raw`v_f=f_z z n,\qquad Q=a_e a_p v_f`},
        {text:'A long tool may deflect enough to leave an oversize boss or an undersize pocket. If a tolerance requires a second pass, count its entire path even though it removes little material. A high steady removal rate leaves that time invisible.'},
      ]},
    {title:'Separate the bottom of the hole from the tip',steps:[
        {text:'A drill tip penetrates first. To produce full diameter through a plate, the outer corners must reach the underside. For a conical point of included angle β the axial distance from the tip to the outer corners follows from half the point angle.'},
        {text:'Add that length to the plate thickness and any specified approach and exit allowances. For a blind hole, state whether the print locates the full-diameter shoulder or the deepest point.',math:String.raw`h_p=\frac{D/2}{\tan(\beta/2)},\qquad L=L_{\rm approach}+H+h_p+L_{\rm exit}`},
        {text:'Count positioning, tool exchange, probing and any dwell separately. Divide each segment by its own feed. Rapid return through empty space does not remove material and need not take the same time as a cutting stroke.'},
      ]},
    {title:'Integrate feed through a speed limit',steps:[
      {text:'In a simulated facing pass, the tool travels radially from 45 mm to the center at 0.15 mm per revolution. The controller requests constant surface speed. The spindle reaches its 1,200 revolutions per minute ceiling at radius 20 mm. Ignore acceleration and approach time.'},
      {text:'Constant surface speed means that radius times spindle speed is constant. Outside the transition the request is 24,000/r revolutions per minute with r in millimetres. Inside, the spindle stays at the ceiling.'},
      {text:'Divide each positive travel increment by the local radial feed rate. The outer time is the integral of a linear function of radius. The inner time is distance divided by constant feed.',
        math:'t=\\int_{20}^{45}\\frac{r\\,dr}{0.15(24000)}+\\frac{20}{0.15(1200)}'},
      {text:'The outer portion takes about 13.54 s and the inner portion 6.67 s. Total feed time is 20.21 s. Extending the constant-surface-speed formula to zero radius would imply unlimited spindle speed.'}
    ]},
  ],
  worked:[
    {title:'A continuous turning pass',prompt:'A stock diameter of 60 mm turns down to 56 mm over 90 mm. Use cutting speed 150 m/min at the original diameter, fixed rpm, feed 0.20 mm per revolution and 6 mm extra feed travel. Estimate time and removed volume on the part.',
      steps:[
        {text:'The initial circumference is about 188.50 mm, giving 795.8 rpm. Each minute the tool advances about 159.15 mm.'},
        {text:'Feed travel is 96 mm. Travel time is about 0.603 min, or 36.19 s. The radial cut is 2 mm.'},
        {text:'The removed annulus has area 116π mm². Multiply by the 90 mm of actual work length to obtain about 32.80 cm³.'},
      ],check:'Using the full travel for the volume would incorrectly remove a sleeve of metal from the approach space.'},
    {title:'The spindle change that meets a feed ceiling',prompt:'A four-edge mill uses a nominal feed of 0.08 mm per tooth. A control caps table feed at 960 mm/min. Compare feed time along a 240 mm path at 2,500, 3,000 and 4,000 rpm. Assume constant speed over the path.',
      steps:[
        {text:'Calculate the nominal feed before imposing the ceiling. Once the ceiling is active, increasing rpm will reduce actual feed per tooth.'},
        {text:'Predict which two cases tie for travel time. Each printed pair gives seconds and actual millimeters per tooth.',program:{source:String.raw`records = []
for rpm in [2500, 3000, 4000]:
    feed = min(0.08*4*rpm, 960)
    records.append((240*60/feed, feed/(4*rpm)))
print(records)`,output:'[(18.0, 0.08), (15.0, 0.08), (15.0, 0.06)]',explain:'All three passes follow the same path. The final two reach the same feed limit despite different rates of tooth passage.'}},
        {text:'At the top speed the table still travels at 960 mm/min. The actual tooth advance falls to 0.060 mm, which may change the cutting regime.'},
      ],check:'A faster spindle has reduced travel time from 18 to 15 seconds only once. Maintaining 0.08 mm per tooth at 4,000 rpm would require a 1,280 mm/min table feed.'},
    {
      title:"Which circle sets the feed in a pocket?",
      prompt:"A 6 mm radius cutter follows one circular path inside a pocket of radius 20 mm. Three equally spaced teeth turn at 4000 rpm. Inspection calls for at most 0.080 mm of wall arc swept by the line of centers per tooth interval. A program applies 960 mm/min to the tool center. Find the fastest compliant center feed and lap time. Assume steady motion.",
      steps:[
        {text:"Draw the two concentric paths. The wall station and tool center turn through the same angle, yet traverse different arc lengths.",math:"r_c=20-6=14\\ \\mathrm{mm},\\qquad \\frac{s_w}{s_c}=\\frac{20}{14}"},
        {text:"There are 12,000 tooth intervals per minute. At the programmed feed, 0.080 mm per interval describes the center path. The corresponding wall advance is too large.",math:"\\Delta s_w=\\frac{960}{12000}\\frac{20}{14}\\approx0.1143\\ \\mathrm{mm}"},
        {text:"Limit the wall advance first, then scale back to the center path. Time the lap using the matching radius.",math:"v_c=0.080(12000)\\frac{14}{20}=672\\ \\mathrm{mm/min},\\qquad t=\\frac{2\\pi(14)}{672}(60)\\approx7.85\\ \\mathrm s"},
      ],
      check:"The wall circumference is about 125.66 mm. At 200 tooth intervals per second, the permitted wall rate is 16 mm/s and the same lap takes 7.85 s. This spacing describes geometry alone. Chip thickness also depends on engagement.",
    },
  ],
  practice:[
    {kind:'number',label:'Spindle speed',unit:'rpm',value:954.92966,abs:0.2,slips:[
        {value:1909.86,feedback:'Using the radius in place of diameter halves your circumference.'},
      ],prompt:'A cylindrical surface is 40 mm in diameter. What spindle speed produces a surface speed of 120 m/min?',hint:'Find the distance in millimeters traveled by one surface point per turn.',
      solution:[
        {text:'One turn covers 40π mm. A minute requires 120,000 mm of surface travel.'},
        {text:'Divide the two to obtain about 954.93 rpm.'},
      ],check:'At exactly 1,000 rpm the speed would be about 125.66 m/min, slightly too high.'},
    {kind:'number',label:'Table feed',unit:'mm/min',value:720,abs:0.05,slips:[
        {value:120,feedback:'That treats feed per tooth as feed per revolution.'},
      ],prompt:'A six-tooth cutter has six effective cutting edges and rotates at 2,000 rpm. Target feed is 0.060 mm per tooth. Find the table speed without limits.',hint:'How many cutting edge passages occur each minute?',
      solution:[
        {text:'Six teeth at 2,000 rpm give 12,000 tooth passages per minute.'},
        {text:'Multiplying by 0.060 mm gives 720 mm/min.'},
      ],check:'A single revolution advances 0.36 mm. Multiplying by 2,000 recovers the table speed.'},
    {kind:'choice',correct:0,options:[
        {text:'The full-diameter depth is short by the point height.',feedback:'The corners trail the tip, leaving a conical bottom within the required length.'},
        {text:'The full-diameter depth is exactly 18 mm.',feedback:'That would require the corners and tip to lie at the same depth.'},
        {text:'The full-diameter depth is short by one radius.',feedback:'Use the axial height of the point, which depends on its included angle.'},
      ],prompt:'A blind-hole print requires 18 mm of full cylindrical depth. A drill with a 120 degree included conical point and diameter 10 mm stops with its tip 18 mm below the face. What can you conclude if no other process follows?',hint:'Locate the cutting corners relative to the deepest point.',
      solution:[
        {text:'The tip defines the deepest location but the outside corners define the end of the cylindrical wall.'},
        {text:'For a conical point shorter than the drilled depth, subtract its height from the tip depth. A 90 degree included point would have height equal to one radius. Other angles give different heights. Deeper tip travel also changes the remaining bottom thickness.'},
      ],check:'For a perfectly flat-bottom tool, ideal point height tends to zero and this distinction disappears.'},
    {kind:'number',label:'Feed travel time',unit:'s',value:6,abs:0.01,slips:[
        {value:4.5,feedback:'The tip would emerge, but the full circumference would still be inside the material.'},
      ],prompt:'A 10 mm diameter drill with a 90 degree included point must produce a full through hole in 14 mm stock. Combined approach and additional exit at feed total 1 mm. Axial feed is 200 mm/min. Find feed time.',hint:'Use half the point angle with the drill radius to find the point height.',
      solution:[
        {text:'The half angle is 45 degrees. Point height equals the 5 mm radius.'},
        {text:'The 20 mm total travel requires 0.10 min, or 6 seconds.'},
      ],check:'At this feed each millimeter of travel takes 0.3 s. The 5 mm point accounts for 1.5 s.'},
  ],
  assignment:{title:'Reconstruct a cell cycle from a controller log',brief:'One part requires two milling passes of 180 mm each including lead, a tool change of 8 s and four through holes. Mill feed is 0.05 mm per tooth with four effective teeth at 3,000 rpm. Each 8 mm hole has a 90 degree included point, 10 mm thickness and 1 mm of extra travel at feed. Drill feed is 0.10 mm per revolution at 1,500 rpm. Each hole adds 2 s for positioning and return. Shared load and unload cost 16 s. A timed part takes 101 s. Consider a 20 percent rise in milling rpm under a 660 mm/min feed cap.',
    deliverables:['Build a segment-by-segment time budget and compare it to the log.','Calculate the revised ideal time and actual mill feed per tooth at the cap.','Suggest two time stamps that would test your explanation of the residual.'],
    review:[
        {text:'Milling runs at 600 mm/min for 36 s total. Each drill stroke covers 15 mm at 150 mm/min, taking 6 s. Positioning and return bring the hole group to 32 s.'},
        {text:'Adding the 8 s change and 16 s handling gives 92 s. The remaining 9 s are unallocated. A single total cannot separate acceleration, probing and waiting.'},
        {text:'At 3,600 rpm the four edges give 14,400 passages per minute, so the nominal table speed becomes 720 mm/min. The ceiling limits travel to 660, giving about 32.73 s of milling and 88.73 s ideal cycle time. Tooth advance falls to about 0.0458 mm.'},
        {text:'Compare first and last in-cut time stamps with command start and completion. The 9 s residual should be carried into a forecast only if its cause persists.'},
      ]},
  readings:[
    {title:'MIT 2.008, machining in practice',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec07_pdf/',lookFor:'Inspect how approach, tooling and machine behavior affect the operation sequence.'},
    {title:'Sandvik Coromant, metric milling formulas',url:'https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf#page=1',lookFor:'Check the units for tooth feed, table speed and metal removal rate.'},
    {title:'MIT 2.810, machining calculations',url:'https://web.mit.edu/2.810/www/files/homeworks/2015_homeworks/sol/hw3-machining-solutions-2015-v2.pdf#page=2',lookFor:'Compare a steady cut calculation with a complete machining time estimate.'},
  ],
} satisfies Week
