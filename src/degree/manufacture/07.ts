import figures from '../figures/manufacture/07'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Tool life, finish and dimensional drift',
  question:'Which limit ends an insert’s useful life, edge wear, surface finish or a drifting diameter?',
  goals:['Fit a Taylor exponent from two matched wear tests.','Distinguish profile geometry from a measured texture parameter.','Compare continuous cutting life with whole parts that remain within tolerance.'],
  needs:['Logarithms and power laws','Small differences in length','Discrete counts within an interval'],
  workshop:'09-02',
  sections:[
    {title:'Name the wear criterion before fitting a line',steps:[
        {text:'A wear test may end at a stated flank wear width or at the first unacceptable part. These endpoints measure different things. Report cutting minutes at a fixed feed, depth, tool material, workpiece condition and wear threshold.'},
        {text:'For matched tests a local Taylor relation connects cutting speed v and cutting time T. Raising the speed usually shortens life. Taking a ratio removes the dimensional constant and gives an exponent from two trials.',math:String.raw`v T^n=C,\qquad n=\frac{\ln(v_2/v_1)}{\ln(T_1/T_2)}`},
        {text:'To predict T₂, isolate the time ratio as T₂/T₁ = (v₁/v₂) raised to the power 1/n. A small n makes the predicted life particularly sensitive to speed. Two points alone cannot test curvature or quantify scatter. Reserve an intermediate speed for a check and repeat trials in randomized order. A change in failure mode can make an otherwise precise interpolation meaningless.'},
      ]},
    {title:'Read a profile from the geometry',steps:[
        {text:'In ideal turning a round nose retraces a circular arc one feed pitch f away on the next revolution. Halfway between tracks the crest is higher than the valley by the sagitta of an arc of radius R.'},
        {text:'A right triangle has hypotenuse R and one leg f divided by two. Subtract its other leg from R. To estimate the height at small feed, multiply the difference by the sum of the same terms and divide by that sum. The numerator becomes f²/4. The denominator is close to 2R when f is small compared with R.',math:String.raw`h=R-\sqrt{R^2-(f/2)^2}\ \approx\ \frac{f^2}{8R}`},
        {text:'This predicts geometric peak-to-valley height. A drawing that calls for an arithmetic mean roughness needs a specified profile filter, evaluation length and measurement. Built-up edge, vibration and elastic recovery can leave a much larger or differently shaped trace.'},
      ]},
    {title:'End a run at the first binding limit',steps:[
        {text:'Wear can move a cutting edge away from its original location. In external turning, a radial recession tends to leave a larger diameter. Thermal expansion, tool deflection and gauge drift can produce similar trends, sometimes with opposite signs.'},
        {text:'Model a local drift in measured diameter as a slope per part. If part one carries the initial value, part j is only j minus one intervals later. Bound the measured trajectory against the permitted interval and include measurement error when supplied.',math:String.raw`d_j=d_1+(j-1)b`},
        {text:'Separately compute the number of entire cuts that fit within predicted tool life. A fractional final cut cannot count as an accepted component. A plan to change tools early may be justified by the cost of losing a nearly complete part.'},
      ]},
    {title:'A tool can finish a cut but miss the next size',steps:[
      {text:'A simulated finishing edge sees 1.5 minutes in a rough cut and 0.8 minute in a fine cut per cycle. Separate trials give lives of 30 and 40 cutting minutes at the two settings under the same wear criterion. For this example only, assume the fractions of those lives add linearly. The edge starts fresh.'},
      {text:'One cycle spends 0.07 of the assumed wear budget. Fourteen complete cycles use 0.98. A fifteenth rough cut alone would take the sum above one.',
        math:'d=\\frac{1.5}{30}+\\frac{0.8}{40}=0.07'},
      {text:'A second record shows that the absolute size error after cycle j is 3 + 1.5(j − 1) µm, with an inclusive limit of 20 µm. Cycle 12 ends at 19.5 µm and cycle 13 at 21 µm. The simulated plan therefore credits only 12 parts between changes. The wear rule and the drift rule describe different failure modes.'}
    ]},
  ],
  worked:[
    {title:'Two trials at the same wear threshold',prompt:'At 90 m/min a tool reaches the criterion in 64 cutting minutes. At 120 m/min it reaches the same criterion in 20.25 minutes. Estimate n and predict life at 108 m/min.',
      steps:[
        {text:'The speed ratio is four thirds and the time ratio is 64 divided by 20.25. The latter equals the fourth power of four thirds.'},
        {text:'The exponent is therefore 0.25. Normalize to the slower test and raise the inverse speed ratio to the fourth power.'},
        {text:'The prediction is 64 times the fourth power of 90 over 108, or 30.86 min. A separate trial at this speed could reveal curvature.'},
      ],check:'The intermediate life falls between 20.25 and 64 min, closer to the short life because the inverse fourth power is steep.'},
    {title:'An insert still cuts when the part fails',prompt:'A turning run begins at 19.980 mm. Successive diameters rise by 3 μm per part. For this example the upper limit is 20.000 mm inclusive, with no measurement uncertainty. Wear life permits nine complete pieces. How many fit both constraints?',
      steps:[
        {text:'The first part has 20 μm of headroom. Six increments use 18 μm. A seventh increment would need 21 μm.'},
        {text:'Predict the final accepted index using micrometers as exact integers.',program:{source:String.raw`eligible = [j for j in range(1, 10)
            if 19980 + 3*(j-1) <= 20000]
print(eligible[-1])`,output:'7',explain:'The range includes nine possible parts by wear. The dimensional condition removes parts eight and nine.'}},
        {text:'The seventh part measures 19.998 mm. The eighth reaches 20.001 mm. Diameter limits the run even though the tool has cutting life left.'},
      ],check:'Merely dividing the clearance by the slope counts elapsed intervals. The first part already exists before the first increment.'},
    {
      title:"How many parts can share one edge across two speeds?",
      prompt:"Each pump sleeve uses one tool edge for 45 s at 100 m/min and then 30 s at 150 m/min. Life to a fixed wear limit is 36 cutting minutes at 100 m/min. Use Taylor exponent n = 1/3. For this estimate assume the fractions of life spent at each speed add, regardless of order. No edge changes are allowed within a part. How many complete sleeves fit the wear budget?",
      steps:[
        {text:"The Taylor relation gives different time budgets for the two parts of the cycle. A minute at the higher speed consumes more of the edge.",math:"T_{150}=36(100/150)^3=\\frac{32}{3}\\ \\mathrm{min}"},
        {text:"Charge each segment against its own budget. The shorter high-speed segment contributes the greater share of wear.",math:"d=\\frac{0.75}{36}+\\frac{0.50}{32/3}=\\frac1{48}+\\frac3{64}=\\frac{13}{192}"},
        {text:"Take whole completed sleeves. Fourteen fit, and a fifteenth would cross the wear limit. A speed change that alters the wear mechanism could defeat the additive model.",math:"14d\\approx0.948,\\qquad 15d\\approx1.016"},
      ],
      check:"Express the cycle entirely as time at 100 m/min. The 30 s segment costs 101.25 equivalent seconds, making 146.25 s per sleeve against 2160 s available.",
    },
  ],
  practice:[
    {kind:'number',label:'Predicted life',unit:'min',value:16.384,abs:0.01,slips:[
        {value:32,feedback:'This scales life inversely with speed and overlooks the fitted exponent.'},
      ],prompt:'Tool life is 40 min at 160 m/min. A matched Taylor fit gives n of 0.25. At 200 m/min how much cutting life does the fit predict?',hint:'Keep the product of speed and life to the power n fixed.',
      solution:[
        {text:'The speed ratio in the life equation is 160 divided by 200, or 0.8.'},
        {text:'Raise 0.8 to the reciprocal exponent of four and multiply by 40 minutes. The result is 16.384 min.'},
      ],check:'A 25 percent speed increase has cost more than half the original life in this model.'},
    {kind:'number',label:'Geometric crest height',unit:'μm',value:4,abs:0.005,slips:[
        {value:0.004,feedback:'This is the height expressed in millimeters.'},
        {value:1,feedback:'An estimate for a mean roughness parameter answers a different question.'},
      ],prompt:'Use the small-feed approximation for a 0.80 mm nose radius and 0.16 mm advance per revolution. Find the ideal geometric peak-to-valley height.',hint:'Compute in millimeters, then convert the result to micrometers.',
      solution:[
        {text:'Square the 0.16 mm pitch and divide by eight times 0.80 mm to obtain 0.004 mm.'},
        {text:'This is 4 μm. A stylus measurement still depends on the profile shape and measurement convention.'},
      ],check:'The exact circular arc gives about 4.010 μm, close to the requested approximation.'},
    {kind:'choice',correct:1,options:[
        {text:'Shorten the wear-life model to match the raw drift.',feedback:'Tool wear alone cannot move readings of a separate stable artifact.'},
        {text:'Investigate possible instrument drift or heating.',feedback:'A shared reading shift is consistent with a gauge or environmental effect.'},
        {text:'Double the feed to reduce the geometric crest height.',feedback:'The ideal crest height grows with feed squared and cannot explain the standard.'},
      ],prompt:'Two batches show a rising external diameter over time. A check standard measured between parts rises by the same amount as the batch readings. What should be investigated first?',hint:'The check standard never contacts the cutting tool.',
      solution:[
        {text:'A calibrated reference can expose a common bias that a part-only series cannot separate from wear.'},
        {text:'Compare temperatures, measurement force and reference readings before applying a correction. Recheck the parts independently to establish any residual process drift.'},
      ],check:'If the standard stabilizes while the part readings continue rising, a second mechanism remains.'},
    discrete({kind:'number',label:'Complete cuts',unit:'',value:17,abs:0.01,slips:[
        {value:13,feedback:'This counts handling as tool contact. It belongs in the production schedule.'},
        {value:18,feedback:'The final partial cycle exceeds the remaining contact-time budget.'},
      ],prompt:'A tool has 18.0 cutting minutes remaining. A complete part needs 62 seconds of continuous tool contact and 18 seconds of handling outside contact. How many complete parts can it finish before the stated wear limit? Assume no time-dependent aging during handling.',hint:'Use only the seconds charged to the wear clock.',
      solution:[
        {text:'The cutting budget is 1,080 s. Dividing by 62 s gives about 17.42 cuts.'},
        {text:'Only 17 complete parts fit. They use 17 × 62 = 1054 s of contact, leaving 26 s. One more would need a full 62 s.'},
      ],check:'The production schedule still includes 18 s of handling per part even though those seconds do not consume this wear budget.'},{count:['part','parts','cut','cuts','complete part','complete parts','complete cut','complete cuts']}),
  ],
  assignment:{title:'Decide which tool-change policy to trial',brief:'A shaft has an upper diameter limit of 35.020 mm and ample lower margin. On part one the gauge reads 34.990 mm. The reading then rises 2 μm per part. Bound the unknown true diameter within 4 μm of each reading. Treat the drift as exact between checks. At 100 m/min tool life is 30 cutting minutes, n is 0.25, and each part takes 1.5 cutting minutes. At 120 m/min duration scales inversely with speed. Assume the same diameter drift per part for the comparison. Handling takes 0.5 min per part and an edge change takes 4 min per batch.',
    deliverables:['Find the longest complete run at each speed under both limits.','Compare mean time per good part including one change per repeated batch.','Design one additional measurement to challenge the assumed drift and state what would shorten either batch.'],
    review:[
        {text:'A true diameter could exceed the reading by 0.004 mm. Reserve this amount in the upper limit, leaving a maximum gauge reading of 35.016 mm inclusive. The allowed rise is 26 μm, or 13 increments. This permits 14 parts per batch under the dimensional model.'},
        {text:'The slow condition permits 20 parts by wear. The faster fit gives about 14.47 cutting minutes at 1.25 per part, allowing 11 complete cuts. Plan at most 14 and 11 respectively under these assumptions.'},
        {text:'The average times are 2 plus 4 divided by 14, or 2.286 min, and 1.75 plus 4 divided by 11, or 2.114 min.'},
        {text:'Track independent check-standard readings and replicate early and late part measurements at both speeds. Increased drift, inconsistent change offsets or a short wear-life tail can reverse the comparison.'},
      ]},
  readings:[
    {title:'MIT 2.810, machining calculations',url:'https://web.mit.edu/2.810/www/files/homeworks/2015_homeworks/sol/hw3-machining-solutions-2015-v2.pdf#page=2',lookFor:'Identify the time and speed units behind the fitted tool life equation.'},
    {title:'University of Florida, surface finish and feed marks',url:'https://web.mae.ufl.edu/designlab/Advanced%20Manufacturing/CNC%20Programming%20Lectures.pdf#page=31',lookFor:'Reconstruct the ideal feed mark geometry and the role of nose radius.'},
    {title:'MIT 2.008, variation and quality',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec11a_pdf/',lookFor:'Compare repeated measurements with a sequence showing a time trend.'},
  ],
} satisfies Week
