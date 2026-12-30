import figures from '../figures/mechanisms/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Bearing life under changing duty',
  question:'A bearing spends most of the shift under a heavy load at low speed. Which part of the duty cycle consumes its rolling fatigue life?',
  goals:['Interpret a basic dynamic rating and the population meaning of L₁₀.','Convert a variable speed and load history into revolution-weighted damage.','Size a bearing against an explicit operating-hour target and test the effect of load uncertainty.'],
  needs:['Bearing equivalent load','Power laws and inverse functions','Weighted averages over a duty cycle'],
  workshop:'03-04',
  sections:[
    {title:'Read the definition before using the rating',steps:[
        {text:'Let C be the basic dynamic load rating and P the equivalent dynamic load for a bearing under constant conditions. In the conventional basic rating model, L₁₀ is the life that 90% of a sufficiently large group of apparently identical bearings are expected to attain or exceed against rolling-contact fatigue under the stated conditions.'},
        {text:'The numerical life below is in millions of revolutions. Use the same force unit for C and P. The exponent p is 3 for ball bearings and 10/3 for roller bearings under this basic relation.',math:String.raw`L_{10}=\left(\frac CP\right)^p,\qquad L_{10h}=\frac{10^6}{60n}\left(\frac CP\right)^p`},
        {text:'Here n is a positive rotational speed in revolutions per minute. At constant P, increasing speed reduces the corresponding operating hours without changing the basic calculated revolution count. Lubrication, temperature and speed limits can independently change what happens in service.'},
        {text:'L₁₀ does not predict the service date of an individual bearing. Nor does it cover every possible reason a bearing leaves service. Contamination, mounting damage, lubrication breakdown, cage failure, corrosion and electrical erosion need separate attention.'},
      ]},
    {title:'Weight exposure by rolling cycles',steps:[
        {text:'Divide a repeated duty block into intervals. For interval i with time tᵢ in hours and speed magnitude nᵢ in rpm, the bearing completes Nᵢ = 60nᵢtᵢ revolutions. Determine Pᵢ from the actual load components and applicable factors for that interval.'},
        {text:'Adopt a linear accumulation model for the basic fatigue calculation. Each interval consumes a fraction equal to actual revolutions divided by the predicted life in revolutions under that condition.',math:String.raw`D_{\rm block}=\sum_i\frac{N_i}{10^6(C/P_i)^p}`},
        {text:'Setting the sum equal to damage under a single equivalent load for the same total revolutions gives a power mean. Multiply each load raised to p by the corresponding revolution count. Divide their sum by total revolutions, then take the pth root to return to force units. The bearing rating C cancels only because it is common to all intervals for the candidate being evaluated.',math:String.raw`P_{\rm eq}=\left(\frac{\sum_i N_i P_i^p}{\sum_i N_i}\right)^{1/p}`},
        {text:'A stop contributes no rolling revolutions in this calculation. A stationary load can still cause local deformation, fretting or damage from vibration. If all intervals are stationary, the formula has no meaningful rolling-load average.'},
      ]},
    {title:'Match the target and the clock',steps:[
        {text:'For a block repeated B times, apply the model condition BD ≤ 1. Solving this bound for C permits comparison of candidate bearings. Assume the bearing type and resulting equivalent-load factors remain the same across the candidates.',math:String.raw`C_{\rm req}=\left(\frac{B\sum_i N_i P_i^p}{10^6}\right)^{1/p}`},
        {text:'For hours of actual rotation, average rpm over running intervals. For scheduled hours including rest, include stops in the time denominator and state that this only converts the rolling exposure to a clock. Count absolute revolutions in both directions rather than subtracting reversed motion.'},
        {text:'A shared multiplicative load error scales equivalent load and C required by the same factor. Life scales with the inverse power. If the load ratio changes enough to cross a catalog factor threshold, recompute the equivalent loads for each state before applying this shortcut.'},
      ]},
    {title:'When does a review marker fall inside a duty block?',steps:[
      {text:'Use a ball bearing with C = 12 kN. Each four-hour shift starts with one hour at 1000 rpm and 6 kN equivalent load, then two hours at 500 rpm and 3 kN, then an hour stopped. Starting fresh, when does the rolling usage index first reach a review marker of 0.010?'},
      {text:'Each moving phase contributes 60,000 revolutions. Their basic lives are 8 and 64 million revolutions respectively. One complete shift consumes the following fraction.',
        math:'D_1=\\frac{60000}{8\\times10^6}+\\frac{60000}{64\\times10^6}=0.0084375'},
      {text:'The remaining 0.0015625 requires 12,500 revolutions at the higher load. That takes 12.5 minutes. The clock reads 4 h 12.5 min after the start, including the stop.'},
      {text:'Exchange the two moving phases every shift. The first complete shift still ends at the same index. Next come two hours at lower load, leaving 0.000625, or just 5000 high-load revolutions. The marker now arrives at 6 h 5 min. Neither clock time predicts an individual bearing failure.'}
    ]},
  ],
  worked:[
    {title:'Compare a load change and a speed change',prompt:'A ball bearing has C = 12 kN and P = 2 kN. It runs at 600 rpm under steady conditions. Find its basic rating life and compare two separate changes, doubling P or doubling speed.',
      steps:[
        {text:'The force ratio is 6. The basic life is 6³ = 216 million revolutions. At 36000 revolutions per hour, that gives 6000 running hours.'},
        {text:'Doubling load reduces the revolution count by a factor of eight. Life becomes 750 hours at the original speed.'},
        {text:'Doubling speed alone halves the time to 3000 hours in this basic calculation. The 216 million revolutions remain unchanged.'},
      ],check:'The load change has the larger effect under this model. The hypothetical doubled speed must still fall within actual operating limits.'},
    {title:'Identify a damaging short interval',prompt:'A bearing with p = 3 runs at one fixed speed. In each repeated hour it carries 1 kN for 54 minutes and 3 kN for 6 minutes. Estimate equivalent load and the fraction of calculated fatigue damage from the high load.',
      steps:[
        {text:'At one fixed speed the revolution fractions equal the time fractions. The weighted cube is 0.90(1³) + 0.10(3³) = 3.60 kN³.'},
        {text:'The equivalent load is the cube root, 1.533 kN. An arithmetic average gives only 1.20 kN.'},
        {text:'The high-load contribution is 2.70 out of 3.60, or 75% of the calculated damage.'},
      ],check:'Ten percent of operating time can dominate the modeled damage. Replacing the measured duty with its mean force loses this effect.'},
    {
      title:"Two duty histograms without a common clock",
      prompt:"During every repeated hour a ball bearing runs for 30 min at 200 rpm and 30 min at 800 rpm. A separate load record shows 30 min at 1 kN and 30 min at 3 kN, with no timing information linking the records. These are equivalent dynamic loads. Use C = 15 kN, exponent 3, basic life of one million times (C/P)³ revolutions and linear usage accumulation. Do the two records establish a basic rating life of at least 10,000 h? What overlap between high load and high speed is permissible?",
      steps:[
        {text:"Let t be the minutes at both high speed and high load. From the two half-hour totals, each mixed condition lasts 30 − t minutes. The low-speed, low-load condition lasts t minutes. Any t from 0 to 30 is possible.",math:"\\begin{array}{c|cc}\\text{minutes}&1\\ \\mathrm{kN}&3\\ \\mathrm{kN}\\\\ \\hline 200\\ \\mathrm{rpm}&t&30-t\\\\800\\ \\mathrm{rpm}&30-t&t\\end{array}"},
        {text:"Multiply the revolutions in each cell by the cube of its load in kN. Pairing one more minute of high speed with high load adds (800 − 200)(27 − 1) = 15,600 to that weighted sum.",math:"D_{\\rm hour}=\\frac{186000+15600t}{10^6(15)^3}"},
        {text:"The hourly usage may be at most 1/10,000. This sets an upper bound of about 9.71 min on the overlap.",math:"186000+15600t\\le337500\\qquad\\Rightarrow\\qquad t\\le151500/15600\\ \\mathrm{min}"},
        {text:"No timing record establishes that bound. The separate histograms therefore cannot confirm the target. A synchronized measurement of overlap would resolve this particular uncertainty."},
      ],
      check:"At zero overlap the basic life is about 18,145 h. At full overlap it falls to about 5,161 h. Both schedules have exactly 30,000 revolutions per hour, so average speed alone cannot distinguish them.",
    },
  ],
  practice:[
    {kind:'number',label:'Basic life',unit:'h',value:5000,abs:1,slips:[
        {value:125,feedback:'This is the count in millions of revolutions. Convert it to hours at the given speed.'},
      ],prompt:'A ball bearing with C = 15 kN carries constant P = 3 kN at 416⅔ rpm, exactly 25000 revolutions per hour. Find L₁₀ in hours.',hint:'The force ratio cubed gives millions of revolutions before conversion to hours.',
      solution:[
        {text:'The basic life is 5³ = 125 million revolutions.'},
        {text:'Divide 125000000 by 25000 to get 5000 hours.'},
      ],check:'This is a population rating for the given conditions. An individual service life can differ.'},
    {kind:'number',label:'Heavy-load revolution share',unit:'%',value:50,abs:0.01,slips:[
        {value:80,feedback:'This is the percentage of running time, which differs from the revolution fraction here.'},
      ],prompt:'One repeated operating block has 4 h at 200 rpm with high load and 1 h at 800 rpm with light load. Find the percentage of revolutions under high load.',hint:'Multiply speed by duration in each interval before forming the share.',
      solution:[
        {text:'The high-load interval gives 4(60)(200) = 48000 revolutions.'},
        {text:'The light-load interval also gives 48000 revolutions. The high-load share is 48000/96000 = 0.50, or 50%.'},
      ],check:'This does not imply equal fatigue damage because the loads differ.'},
    {kind:'choice',correct:1,options:[
        {text:'Subtract equivalent revolutions as recovery during the stop.',feedback:'The assumed damage sum has no recovery term.'},
        {text:'Add no turns during the stop and screen static load.',feedback:'The nominal rolling calculation stops, while static and vibration-related damage can still occur.'},
        {text:'Count the stop as running and use the highest speed.',feedback:'That would invent cycles and would not independently check the actual stationary condition.'},
      ],prompt:'A drive is stationary under a large load during half its scheduled shift. What should be done with the stopped interval?',hint:'Distinguish the cycle count in the rolling fatigue model from the force acting while stopped.',
      solution:[
        {text:'The speed during the stop is zero, so its rolling count is zero.'},
        {text:'Check the stationary force against static guidance and consider other failure mechanisms during dwell.'},
      ],check:'Include the rest interval in elapsed scheduled time only when reporting a clock-time conversion.'},
    {kind:'number',label:'Roller bearing life',unit:'h',value:10902.724,abs:3,slips:[
        {value:6000,feedback:'This is the result with the ball-bearing exponent of three.'},
      ],prompt:'A roller bearing has C = 30 kN, P = 5 kN and speed 600 rpm. Estimate basic rating life in running hours using exponent 10/3.',hint:'Use the complete fractional exponent before dividing revolutions by hourly rate.',
      solution:[
        {text:'The ratio is 6. Raise it to the power 10/3 to obtain about 392.50 million revolutions.'},
        {text:'At 36000 revolutions per hour that gives approximately 10903 hours.'},
      ],check:'For this ratio above one the larger exponent gives a longer calculated life than using three with the same numerical ratings.'},
  ],
  assignment:{title:'Choose a catalog rating for a repeating shift',brief:'A machine repeats a 10 h block with 6 h at 300 rpm and P = 3.0 kN, then 2 h at 900 rpm and P = 1.5 kN, then 2 h stopped. Three candidate ball bearings have C values 15, 18 and 21 kN. Use the same equivalent loads for all and a linear damage sum. The target is 12000 running hours. A separate load review suggests both operating loads could be 10% higher.',
    deliverables:['Compute revolution fractions, equivalent load and mean running speed. Identify the fraction of modeled damage from the heavier interval.','Find the smallest listed C meeting the nominal target. Report its scheduled hours as well as running hours.','Repeat with both loads raised. Explain what data remain essential during the stopped interval.'],
    review:[
        {text:'Each moving interval contributes 108000 revolutions. The heavy interval contributes 27/(27 + 3.375) = 88.89% of the calculated damage. The power mean is 2.4764 kN and running speed averages 450 rpm.'},
        {text:'The 12,000 running hours contain 12,000/8 = 1500 complete blocks, or 324 million revolutions. Thus C must be at least Peq × 324^(1/3) ≈ 17.01 kN. The three basic lives are about 8230, 14222 and 22584 running hours. The 18 kN choice is the first nominal pass. It corresponds to about 17778 scheduled hours at this duty.'},
        {text:'A shared 10% load increase gives required C ≈ 18.71 kN. Divide each nominal life by 1.10³. The 18 kN option falls to about 10,685 running hours. The 21 kN option passes at about 16,968 running hours, corresponding to 16,968 × 10/8 ≈ 21,210 scheduled hours.'},
        {text:'The stationary load, static rating, vibration environment, lubrication and mounting arrangement remain necessary for a broader selection. The scheduled-hour conversion gives no extra evidence of resistance to stationary damage.'},
      ]},
  readings:[
    {title:'SKF, bearing size selection based on rating life',url:'https://www.skf.com/group/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life',lookFor:'Check the population meaning of rating life and how duty fractions enter variable operating conditions.'},
    {title:'SKF, bearing life and load ratings, pages 5–6',url:'https://cdn.skfmediahub.skf.com/api/public/0941f795342272f4/pdf_preview_medium/Engineering_info_pdf_preview_medium.pdf#page=5',lookFor:'Follow the conversion between a dynamic capacity, a constant equivalent load and hours of rotation.'},
    {title:'MIT 2.72, rolling and sliding bearings',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec07/',lookFor:'Compare life-based selection with other constraints on a rolling bearing arrangement.'},
  ],
} satisfies Week
