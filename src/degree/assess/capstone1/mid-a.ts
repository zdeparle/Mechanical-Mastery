import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Senior design I · Definition and development · Midterm A', minutes:100,
  description:'Develop a tabletop route plotter for a geography classroom. It draws on reusable map boards with replaceable pens. Each independent case supplies its own synthetic record or design assumptions.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A geography teacher needs 48 accepted route maps on reusable boards in a 40-minute lesson. A single serial station takes 180 s total for setup and cleanup. The service plan reserves two extra complete plotting attempts for rejected maps. Every attempt includes loading, plotting, checking and unloading. What is the largest uniform attempt time compatible with this plan?',
      label:'Time per attempt', unit:'s', value:44.4, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The lesson would end with time to spare. Subtract setup and cleanup once, then share all remaining seconds equally across accepted and replacement attempts.",
        above:"The full plan would run past the bell. Count each replacement as a complete visit to the station and add setup and cleanup once for the class."
      },
      slips:[
        {value:46.25,feedback:'That budget covers only the 48 passing boards. Include the two reserved full attempts.'},
        {value:48,feedback:'This divides the whole lesson by 50 but leaves no time for setup or cleanup.'},
      ],
      hint:'Separate the number of useful outputs from the number of station visits before sharing the available seconds.',
      solution:[
        {text:'Treat the two replacement attempts as full visits to the same station. Setup and cleanup happen once per lesson. If t is the time per attempt, the busiest planned lesson must fit the following budget.',math:String.raw`180+(48+2)t\le40(60)\quad\text{in seconds}`},
        {text:'There are 50 planned attempts after reserving setup and cleanup.',math:String.raw`T_{\rm usable}=40(60)-180=2220\ \mathrm s`},
        {text:'Divide by all serial attempts.',math:String.raw`t_{\max}=2220/(48+2)=44.4\ \mathrm s`},
      ],
      check:'Fifty attempts at this duration plus 180 s occupy exactly 2400 s. A third rejection is outside the stated service allowance.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A teacher asks that a printed route stay within 0.60 mm of its digital centerline at each of twelve specified map landmarks after board reseating. A calibrated overlay has a hard comparison error of ±0.08 mm at each point. Which proposed acceptance rule directly verifies that requirement on a tested board?',
      correct:1,
      options:[
        {text:'After reseating, limit the mean absolute overlay error across the twelve marks to 0.52 mm.',feedback:'An average can conceal one location outside the stated pointwise limit.'},
        {text:'After reseating, limit the absolute overlay error at each of the twelve marks to 0.52 mm.',feedback:'The check includes the actual service coordinate, each required point and the adverse comparison error.'},
        {text:'After reseating, limit the maximum absolute motor encoder deviation to 0.52 mm.',feedback:'The encoder cannot establish board reseating, pen offset or the final printed line location.'},
        {text:'After reseating, require twelve like-signed overlay errors with magnitudes below 0.60 mm.',feedback:'Uniform sign is not required and the measurement bound still needs allowance.'},
      ],
      hint:'Name the measured output, reference event, number of comparisons and treatment of uncertainty.',
      solution:[
        {text:'A sufficient pointwise test for these observations is',math:String.raw`\max_{1\le j\le12}|e_{{\rm obs},j}|+0.08\le0.60\ \mathrm{mm}`},
        {text:'Thus the maximum measured absolute error is allowed up to 0.52 mm after the specified reseating. Record each signed error so that a systematic shift can be investigated.'},
      ],
      check:'This checks twelve stated landmarks on that board. A claim about every point along every route would need additional coverage.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Four independent matched map jobs measure seconds saved by the proposed plotter relative to the current manual method. The paired differences are 8, 10, 14 and 16 s. Under a common paired-difference model, estimate the standard error of the mean saving using the sample variance.',
      label:'Estimated standard error', unit:'s', value:Math.sqrt(40/3)/2, abs:0.002,
      slips:[
        {value:Math.sqrt(40/3),feedback:'This is the sample standard deviation of individual differences. Divide it by the square root of the number of independent jobs.'},
        {value:Math.sqrt(40/4)/2,feedback:'Use n − 1 in the sample variance after estimating the mean from these four differences.'},
      ],
      hint:'Estimate variation across complete paired jobs. The individual timer events are not independent replications.',
      solution:[
        {text:'The sample mean is 12 s, with squared deviations totaling 40 s².',math:String.raw`s_d^2=(16+4+4+16)/(4-1)=40/3`},
        {text:'Scale that scatter for a four-job mean.',math:String.raw`\widehat{\mathrm{SE}}=s_d/\sqrt4=\sqrt{40/3}/2=1.826\ \mathrm s`},
      ],
      check:'This describes sampling variation under the stated model. A common timing offset between the methods would require separate evidence.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A route plotter sends one 18-byte position record per 0.25 mm of travel at a constant speed of 90 mm/s. Each packet contains exactly six records and 12 extra bytes. An assigned link sends ten wire bits per byte. Completed packets are sent without retries. What sustained wire bit rate is required during this motion?',
      label:'Wire demand', unit:'bit/s', value:72000, abs:0.1,
      slips:[
        {value:64800,feedback:'This counts position records alone. Include the 12-byte header and trailer for each six-record packet.'},
        {value:57600,feedback:'The interface transmits ten bits per byte, including framing. Eight data bits alone undercount wire time.'},
      ],
      hint:'Convert spatial sampling to records per second, then to complete packets and wire bits.',
      solution:[
        {text:'Positions arrive at 360 records per second, or 60 complete packets per second.',math:String.raw`f_r=90/0.25=360,\qquad f_p=360/6=60`},
        {text:'Include both overhead layers.',math:String.raw`R=60[6(18)+12](10)=72000\ \mathrm{bit/s}`},
      ],
      check:'At this equality a link has no spare sustained capacity for retries or additional messages. A finite queue would also need a burst check.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Two routes to marking a board have been proposed. A pen carriage meets the stated line width but exceeds the maximum allowed station length by 30 mm. A moving-board carriage fits the length, but its line-width trial has not been run. Both width and length are mandatory. How should the feasibility screen record these concepts?',
      correct:3,
      options:[
        {text:'Rank the pen carriage and moving board by appearance now.',feedback:'Preference scores cannot establish compliance with mandatory constraints.'},
        {text:'Reject the pen carriage for length and the moving board for width.',feedback:'An absent test leaves an unresolved comparison. It does not show that the moving-board carriage violates width.'},
        {text:'Reject the pen carriage for length and approve the moving board.',feedback:'It still lacks the required evidence on line width.'},
        {text:'Reject the pen carriage and await the moving board’s width test.',feedback:'A known violation calls for revision. A missing measurement calls for a discriminating test.'},
      ],
      hint:'For each mandatory requirement label the available record as a passing comparison, a failing comparison or an untested condition.',
      solution:[
        {text:'The pen-carriage envelope has a known negative margin of 30 mm. Its existing geometry would have to change.'},
        {text:'The moving-board design satisfies the envelope but lacks a width result. Define a representative pen, surface and comparison rule before running that trial.'},
      ],
      check:'The disposition belongs to the specific concept revision. Changing an envelope or a marking method reopens the affected checks.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Two feasible plotter concepts have agreed scores out of 100, with higher preferred. The sliding pen scores 88 on throughput and 55 on ease of cleaning. A rotating board scores 64 on throughput and 91 on cleaning. Use throughput weight w and cleaning weight 1 − w. At what throughput weight, expressed as a percentage, do the totals tie?',
      label:'Throughput weight', unit:'%', value:60, abs:0.01,
      slips:[
        {value:40,feedback:'This is the complementary cleaning weight. Report the throughput share.'},
        {value:50,feedback:'Equal weights would tie designs only if the opposing score differences had equal magnitudes.'},
      ],
      hint:'Subtract the second weighted score from the first and set the gap to zero.',
      solution:[
        {text:'The throughput advantage is 24 and the cleaning disadvantage is 36.',math:String.raw`D(w)=24w-36(1-w)`},
        {text:'Solve the linear crossing.',math:String.raw`60w=36,\quad w=0.60`},
        {text:'The weight w is a fraction. Convert the crossing to the requested percentage, then test a larger throughput weight. More weight on the faster concept must move its score above its competitor.',math:String.raw`w=0.60=60\%,\qquad D(0.70)=24(0.70)-36(0.30)=+6`},
      ],
      check:'At this weight both totals are 74.8. A higher throughput weight favors the sliding pen under these scales.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A preliminary route-plotter review sets a maximum 12.0 s automatic mark-to-ready interval. A 560 mm line is drawn with actual speed always between 55 and 60 mm/s. Other serial actions take at most 1.4 s in total, and recording the completion event can add another 0.18 s. Find the signed guaranteed time margin using the stated upper bounds, defined as limit minus worst duration.',
      label:'Time margin', unit:'s', value:12-560/55-1.4-.18, abs:0.002,
      slips:[
        {value:12-560/60-1.4-.18,feedback:'The highest speed gives the shortest drawing interval, not the guaranteed upper duration.'},
        {value:12-560/55-1.4,feedback:'The specified end event includes the possible recording delay.'},
      ],
      hint:'Bound the time integral by the lowest allowed positive speed and keep all serial actions on the same timeline.',
      solution:[
        {text:'The drawing interval is at most 560/55 s. The remaining two bounds can coincide.',math:String.raw`T_{\max}=560/55+1.40+0.18=11.7618\ \mathrm s`},
        {text:'Subtract the bound from the requirement.',math:String.raw`M_T=12.0-11.7618=+0.2382\ \mathrm s`},
      ],
      check:'This positive modeled margin depends on the 55 mm/s lower speed and stated overhead bounds. An unmeasured retry would need its own budget.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A teacher describes a successful route map as “one my students can follow without me correcting the pen marks.” The school technician also needs a quick cleanup between classes. Which next step best turns those interviews into a useful need statement before selecting hardware?',
      correct:0,
      options:[
        {text:'Observe both groups and agree on usable maps and a completed reset.',feedback:'This identifies distinct users, observable service outcomes and the work surrounding the marking operation.'},
        {text:'Specify the fastest available motor and infer student success from drawing speed.',feedback:'The motor is one design choice. It does not establish readability or a manageable reset process.'},
        {text:'Use the number of motor commands per lesson as the sole measure of success.',feedback:'Internal events do not show whether a student can follow a completed route.'},
        {text:'Use cleanup time as the project definition since staff can measure it.',feedback:'Cleanup is one part of the required service. The student outcome would remain unaddressed.'},
      ],
      hint:'Separate the person receiving the output from the person restoring the system for the next use.',
      solution:[
        {text:'The student needs an interpretable path on the delivered board. The technician needs to restore a usable starting state within the available break.'},
        {text:'Document both workflows with representative cases and agree on observable criteria before allocating functions to a particular mechanism.'},
      ],
      check:'A successful short motor cycle can still produce an unreadable map or leave a long cleanup burden.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'For one marker cartridge the specified deposited line width is 0.80 to 1.20 mm inclusive at each test point. An optical width estimate has a hard error bound of ±0.06 mm. What is the smallest measured width that can be accepted under the rule that all compatible true widths must lie within the specified window?',
      label:'Lower measured limit', unit:'mm', value:0.86, abs:0, context:'length limit',
      limitFeedback:{
        below:"The true line can be narrower than the optical reading. Subtract the entire error allowance before comparing it with the lower specification.",
        above:"To find the first acceptable reading, put its lower uncertainty bound on the lower specification. Then check that the upper bound also fits."
      },
      slips:[
        {value:0.74,feedback:'That value permits a possible true width below the lower specification. Move the acceptance limit inward.'},
        {value:0.8,feedback:'At a reading of 0.80 mm, the true width could be as small as 0.74 mm.'},
      ],
      hint:'Construct the interval of possible true widths for a given measured value.',
      solution:[
        {text:'For reading m the true interval is [m − 0.06, m + 0.06].',math:String.raw`m-0.06\ge0.80,\qquad m+0.06\le1.20`},
        {text:'To protect the lower specification limit, add one error allowance to it. To protect the upper limit, subtract the allowance. If these two guarded limits crossed, no indication could support acceptance with this instrument.',math:String.raw`m\ge0.80+0.06,\qquad m\le1.20-0.06`},
        {text:'The acceptable measured interval is 0.86 to 1.14 mm, inclusive. Its lower endpoint is 0.86 mm.'},
      ],
      check:'At the chosen lower reading the smallest compatible true width is exactly 0.80 mm and the largest is 0.92 mm.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A pilot draws ten simple routes and ten detailed routes. Mean full-station times are 26 s for simple routes and 52 s for detailed ones. The expected classroom queue has 75% simple routes and 25% detailed. Assume each class mean remains valid and no overlapping station activity. Estimate mean service time for the actual queue.',
      label:'Expected mean time', unit:'s', value:32.5, abs:0.01,
      slips:[
        {value:39,feedback:'This averages using the pilot’s equal mix. Weight by the expected classroom mix.'},
        {value:45.5,feedback:'The simple routes form the larger share of the expected workload. Check which mean receives 75%.'},
      ],
      hint:'Keep class-specific times separate until the target population weights are applied.',
      solution:[
        {text:'For four representative jobs, expect three simple and one detailed.',math:String.raw`\bar t_{\rm queue}=0.75(26)+0.25(52)`},
        {text:'The resulting mean is 32.5 seconds per job.'},
      ],
      check:'The queue estimate lies closer to 26 s than to 52 s. It estimates the mean rather than the longest acceptable job.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A board-reseating test measures final pen error relative to the physical board. That reported bound already includes motion of the board against its stops, encoder scaling and tool offset. A second drawing shows a separate worst-case board-stop term. How should these inputs be used in the same error budget?',
      correct:2,
      options:[
        {text:'Treat the separate stop drawing as another error to add to the measured bound.',feedback:'The stop motion is already inside the measured loop. Two reports can represent the same physical effect.'},
        {text:'Subtract the stop bound from the end-to-end bound to infer an independent encoder bound.',feedback:'An observed aggregate bound cannot generally be decomposed by subtracting worst-case magnitudes.'},
        {text:'Use the full bound once if it covers the same physical conditions.',feedback:'The physical coordinate loop determines what has already been counted.'},
        {text:'Replace the complete measured bound by the smaller independent stop term.',feedback:'The stop term does not include encoder scaling or tool offset.'},
      ],
      hint:'Trace the closed path from physical board to final pen mark and label the terms already included in each record.',
      solution:[
        {text:'The end-to-end observation already spans the board stops. Treating the stop tolerance as a second independent contribution would count the same motion twice.'},
        {text:'For conditions outside the test, define a new justified budget with separate terms and verify the combined result on representative boards.'},
      ],
      check:'A separate stop measurement can still support diagnosis or an allocation check without being added twice.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A plotter concept must complete a 720 mm active stroke within 11.5 s including 2.5 s of nonoverlapping serial actions. Its position interface allows at most 450 records/s at 0.20 mm spacing. The pen material limits speed to 96 mm/s. Under constant-speed drawing, find the width of the common feasible speed interval, upper minus lower.',
      label:'Feasible speed width', unit:'mm/s', value:10, abs:0.005,
      slips:[
        {value:16,feedback:'The pen material limit is not the only upper bound. The position interface must also keep up.'},
        {value:90,feedback:'This is the largest feasible speed. Subtract the minimum speed required by the time budget.'},
      ],
      hint:'Form one speed lower bound from stroke time and two upper bounds from the interface and material.',
      solution:[
        {text:'The deadline sets a lower speed because drawing faster shortens the stroke. The interface gives an upper speed because every extra millimetre generates five records. The pen imposes another upper bound.',math:String.raw`\frac{720}{v}+2.5\le11.5,\qquad \frac{v}{0.20}\le450,\qquad v\le96\quad(v\text{ in mm/s})`},
        {text:'Only 9 s remain for the stroke.',math:String.raw`v_{\min}=720/9=80,\quad v_{\max}=\min(0.20\cdot450,96)=90\ \mathrm{mm/s}`},
        {text:'The common interval is 80 through 90 mm/s, with width 10 mm/s.'},
      ],
      check:'At 85 mm/s the position rate is 425 records/s and total time is about 10.97 s. This example satisfies both limits together.',
    }},
  ],
} satisfies Assessment
