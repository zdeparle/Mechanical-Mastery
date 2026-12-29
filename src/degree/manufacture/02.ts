import type {Week} from '../types'

export default {
  id:'02', title:'Casting, feeding and solidification',
  question:'Which region in a casting loses its supply of liquid metal first?',
  goals:['Use the volume-to-cooling-area ratio to compare freezing times.','Trace a feeding path through a thick junction and its neck.','Distinguish shape compensation from mass yield and feeding reserve.'],
  needs:['Surface area and volume','Ratio scaling with a power law','Conservation of mass'],
  workshop:'03-03',
  sections:[
    {title:'Filling and feeding solve different problems',steps:[
        {text:'Molten metal enters the cavity through a gating system. Thin passages can freeze before they fill. At the other extreme a broad junction may fill readily and keep a liquid center after its neighbors solidify.'},
        {text:'For an alloy that contracts on freezing, liquid must replace the missing volume. A feeder, also called a riser, acts as a reservoir. Its connection has to remain open while the last vulnerable region solidifies. A frozen bridge isolates liquid even when the reservoir is full.'},
        {text:'Gas pores can also leave voids. To test a feeding explanation, compare predicted last-to-freeze regions with sections or volumetric inspection. Check melt and gas records separately. A cavity by itself seldom identifies its cause.'},
      ]},
    {title:'Compare cooling modules on a common basis',steps:[
        {text:'For similar mold and alloy conditions use Chvorinov’s empirical relation. The modulus M divides volume by effective cooling area. With exponent two and length in centimeters the fitted coefficient has units of time per square centimeter.',math:String.raw`M=\frac{V}{A_c},\qquad t_f=B M^n`},
        {text:'A face shared between adjacent regions of the same metal does not contact the mold. Exclude it from the direct mold-contact area. This approximation also omits heat exchange between regions, so treat the result as a ranking to test.'},
        {text:'A compact reservoir can store more volume per area than a thin fin. Where a sleeve or chill changes heat flow, refit the coefficient or use a measured cooling curve. A ranking by geometry alone may reverse.'},
      ]},
    {title:'Budget material twice',steps:[
        {text:'The pattern may be larger than the final part to compensate for contraction after solidification. If a length contracts by fraction s of the hot length, invert the retained fraction to estimate the required hot dimension. Include finishing stock in the cold target.',math:String.raw`L_{\rm hot}=\frac{L_{\rm cold}}{1-s}`},
        {text:'Define the casting yield as the cleaned casting mass divided by the mass poured into the mold. Gates, runners and feeders lower that yield even if the foundry remelts them. Rejects and finish machining change the shipped mass again.'},
        {text:'If the usable feed fraction is f, only f times the feeder volume can compensate a given volume deficit. If the last junction freezes at time t, compare three independent requirements. The usable liquid must cover the deficit, the feeder must remain liquid through its specified time margin, and a connected route must remain open through t. A large reservoir cannot feed through a frozen neck.'},
      ]},
    {title:'A long freezing time can hide a short feed path',steps:[
      {text:'A casting pad requires liquid feed until minute 11. A reservoir remains liquid until minute 15. The connecting neck loses its liquid path at minute 8. Assume those events are sharp and that no other route supplies the pad.'},
      {text:'Draw three intervals with the same time origin. A reservoir can supply the pad only while both it and the neck still conduct liquid. The path is lost at the earlier cutoff.',
        math:'t_{\\rm available}=\\min(15,8)=8\\ \\mathrm{min}'},
      {text:'A trial model for this neck alone gives time proportional to the square of its modulus, with an unchanged coefficient. Reaching minute 11 would require its modulus to increase by a factor of at least 1.173 when rounded upward to three decimals.',
        math:'\\frac{M_{\\rm new}}{M_{\\rm old}}\\ge\\sqrt{11/8}'},
      {text:'This is a necessary timing condition in the model. A larger neck might change the actual cooling field. The next trial needs observations at both the pad and the connection.'}
    ]},
  ],
  worked:[
    {title:'An oversized pad on a plate',prompt:'Two idealized regions share the same B of 8 min per square centimeter and n of 2. The plate has 240 cm³ over 480 cm² of cooling area. The boss has 144 cm³ over 160 cm². Which needs the later feeding?',
      steps:[
        {text:'The plate modulus is 0.50 cm and the boss modulus is 0.90 cm. Their absolute volumes give the opposite ordering.'},
        {text:'Times are 8 times the squared moduli, or 2.00 and 6.48 min. Liquid in the boss can remain long after a path through the plate freezes.'},
        {text:'A feeder connected directly to the boss is worth evaluating. Compare its neck and reservoir against 6.48 min with the appropriate local conditions.'},
      ],check:'The time ratio is 3.24. This equals the square of the modulus ratio of 1.8.'},
    {title:'A reservoir that lasts long enough',prompt:'A 500 cm³ region needs liquid equal to 4 percent of that volume. A 60 cm³ feeder remains liquid longer and can supply 25 percent of its volume. Is the supply sufficient?',
      steps:[
        {text:'The volume to replace is 20 cm³. The reservoir can furnish only 15 cm³ under the given efficiency.'},
        {text:'At that efficiency a minimum of 80 cm³ is required. A larger reservoir changes the heat flow and may shift the last freezing location.'},
        {text:'Retest the neck and the available fraction after a change in geometry. Both figures came from the original design.'},
      ],check:'A proposed 80 cm³ holds four times the actual deficit because three quarters remains unavailable for feeding.'},
  ],
  practice:[
    {kind:'number',label:'Freezing time',unit:'min',value:24,abs:0.02,slips:[
        {value:48,feedback:'The volume increases eightfold, but the cooling area also grows.'},
        {value:12,feedback:'That answer would fit a law linear in the modulus.'},
      ],prompt:'A test casting freezes in 6 min. Another geometrically similar casting doubles every length in the same mold material and alloy. Assume the same B and exponent 2. What time does the model predict?',hint:'Scale the cooling area as well as the volume.',
      solution:[
        {text:'Volume increases by eight and area by four, so their ratio doubles.'},
        {text:'Squaring the modulus ratio multiplies 6 min by four, giving 24 min.'},
      ],check:'The units of B cancel between the two tests.'},
    {kind:'number',label:'Minimum reservoir modulus',unit:'cm',value:1.2,abs:0.001,slips:[
        {value:1.44,feedback:'This applies the time multiplier directly to a length.'},
      ],prompt:'A hot spot has a modulus of 1.00 cm. A bare feeder must freeze no sooner than 1.44 times the hot spot time. Find its minimum modulus for common B and exponent 2.',hint:'Undo the power on the ratio of freezing times.',
      solution:[
        {text:'Divide the feeder equation by the hot spot equation to cancel B.'},
        {text:'The positive square root of 1.44 is 1.20. Multiply by the hot spot modulus to get 1.20 cm.'},
      ],check:'The extra 0.20 cm gives 44 percent more time under the specified law.'},
    {kind:'choice',correct:0,options:[
        {text:'The junction loses its feed path at minute 6.',feedback:'A continuous solid barrier cuts off the remaining reservoir.'},
        {text:'The feeder necessarily empties by minute 9.',feedback:'No capacity or flow data establish when, or whether, the feeder empties.'},
        {text:'The time ordering proves all shrinkage is compensated.',feedback:'That conclusion would require flow through the sealed connection.'},
      ],prompt:'A feeder stays liquid for 11 minutes and the junction for 9. The only neck seals at 6 minutes. The junction still contracts after minute 6. What fails first?',hint:'Trace the last continuous route for incoming liquid.',
      solution:[
        {text:'The isolated junction still has three minutes before complete freezing.'},
        {text:'An available liquid volume elsewhere in the mold cannot cross a sealed path. Investigate the local neck cooling before simply increasing feeder volume.'},
      ],check:'Replacing the feeder with one lasting 20 minutes would leave the same isolation time if the neck were unchanged.'},
    {kind:'number',label:'Hot pattern dimension',unit:'mm',value:125,abs:0.02,slips:[
        {value:123,feedback:'The blank must reach this span after contraction.'},
      ],prompt:'A cold casting needs a 121 mm finished span plus 1 mm of stock at each end. A trial finds a uniform 1.6 percent length reduction from the hot dimension. Estimate the hot dimension, ignoring mold expansion.',hint:'Add both stock allowances before reversing the length change.',
      solution:[
        {text:'The as-cast cold target is 123 mm. Its retained fraction of the hot dimension is 0.984.'},
        {text:'Divide 123 mm by 0.984 to obtain 125 mm.'},
      ],check:'The 2 mm contraction leaves 123 mm before the two finishing cuts.'},
  ],
  assignment:{title:'Audit a junction from cooling records',brief:'A 600 cm³ junction has 500 cm² of cooling area. A calibration coupon of modulus 0.80 cm freezes in 128 s. Use the same B and n equal to 2 throughout. Supply 3 percent of the junction volume. Candidate A has 90 cm³ with a usable fraction of 0.30 and modulus 1.50 cm. Candidate B has 100 cm³ with fraction 0.20 and modulus 1.40 cm. Measured neck closure times are 250 and 315 s respectively. Require an open path through junction freezing and reservoir time at least 1.2 times junction time. Ignore shrinkage elsewhere.',
    deliverables:['Calibrate the model and calculate all three freezing times.','Check usable volume, reservoir time and neck time separately for each candidate.','Choose a candidate for a trial and specify one observation capable of disproving the model.'],
    review:[
        {text:'The coupon gives B of 200 seconds per square centimeter. The junction has modulus 1.20 cm and freezes in 288 s.'},
        {text:'Both reservoirs exceed the required 345.6 s. A freezes in 450 s and B in 392 s. Usable volumes are 27 and 20 cm³ against 18 cm³ required.'},
        {text:'The measured closure at 315 s for B leaves 27 s beyond the predicted junction freeze at 288 s. The 345.6 s minimum applies to the reservoir, so the neck does not have to stay open that long. A closes 38 s early even though its time and volume reserves look more generous.'},
        {text:'Record cooling histories at the junction and neck across repeat pours, then compare sections for residual shrinkage. A junction still partly liquid at 315 s with B’s neck already sealed would contradict the predicted ordering. Check the two temperature records against the measured freezing interval for the alloy.'},
      ]},
  readings:[
    {title:'MIT 2.008, metal casting',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec21_pdf/',lookFor:'Identify which mold features guide liquid during casting and which supply metal during contraction.'},
    {title:'MIT 2.008, solidification and cooling',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec21a_pdf/',lookFor:'Follow the relation between surface heat loss and the last region to solidify.'},
  ],
} satisfies Week
