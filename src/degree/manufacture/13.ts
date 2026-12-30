import figures from '../figures/manufacture/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Flow, yield and production cost',
  question:'A costly machine sits idle while orders ship late. Where does one extra production hour help?',
  goals:['Convert station capacities to a common good-output basis.','Apply Little’s law with a consistent population and boundary.','Charge scrap, rework and fixed costs to accepted output.'],
  needs:['Products of conditional fractions','Rates and reciprocal times','Averages over a steady interval'],
  workshop:'08-01',
  onPaper: {
    after: 'Account for rework and repeated cost',
    title: 'A second visit to the inspection bench',
    ask: 'Does allowing one retest increase the number of units accepted per hour? A cell can start 86 units/h. Its inspection bench handles 95 visits/h. Normally 75% pass once and all others are scrapped. A new policy retests each initially rejected unit exactly once, recovering half. Assume unchanged initial yield, steady averages, equal visit durations, ample buffering and no added processing outside inspection.',
    steps: [
      {
        text: 'With one visit per start, the cell ships 86 × 0.75 = 64.5 accepted units/h. Retesting raises the yield while adding work for the bench.',
        math: '\\begin{aligned}\\text{Visits per start}&=1+0.25=1.25\\\\\\text{Yield}&=0.75+0.25(0.50)=0.875\\end{aligned}',
      },
      {
        text: 'The bench now constrains the start rate. The gain is only two accepted units per hour.',
        math: '\\begin{aligned}R_{\\rm start}&=\\min\\left(86,\\frac{95}{1.25}\\right)=76\\ \\mathrm{h^{-1}}\\\\R_{\\rm good}&=0.875(76)=66.5\\ \\mathrm{h^{-1}}\\end{aligned}',
      },
    ],
    verify:
      'Follow 190 inspection visits. They cover 152 first checks and 38 repeats. The 114 first-pass successes plus 19 recovered units yield 133 accepted units in two hours. Keeping 86 starts/h would require 107.5 visits/h.',
  },
  sections:[
    {title:'Trace one start through the route',steps:[
        {text:'A process yield is the fraction of entering units that leave a stage as good product for the next stage. With no rework, multiply successive conditional yields to obtain the overall accepted fraction. These are conditional on getting that far, so no independence assumption is needed for the chain rule.'},
        {text:'Let stage i process at most c units per hour and let y be the pass fraction at each stage. One unit entering that station contributes the product of its own and all downstream yields to final output. Express every capacity on this common basis.',math:String.raw`R_{\rm good}\le\min_i\left(c_i\prod_{j=i}^m y_j\right)`},
        {text:'Equality is an ideal long-run estimate with adequate supply, no other losses and enough buffering to avoid blocking or starvation. A station can have the shortest cycle and still limit total good output when many starts disappear before completion.'},
      ]},
    {title:'Separate clock time from inventory',steps:[
        {text:'Takt time divides available production time by customer demand. A station cycle consumes time per unit processed at that station. Lead time measures how long a unit actually spends between defined entry and exit points, including waiting.'},
        {text:'For a stable system with consistent boundaries, average inventory I equals throughput λ times mean time W in the system. This is Little’s law. For a cell that also scraps parts, count all exits if inventory includes every entrant.',math:String.raw`I=\lambda W`},
        {text:'A longer queue may keep a bottleneck supplied while adding delay. Once starved time is small, doubling inventory at unchanged throughput doubles average time in the cell. One photograph of a queue cannot establish the required time averages.'},
      ]},
    {title:'Account for rework and repeated cost',steps:[
        {text:'Suppose two stages cost a and b per item entering each. A first-stage reject never incurs b. With N starts the first stage processes all N while the second processes Ny₁ on average. Variable spend averages a + y₁b per start. The expected number of accepted units is Ny₁y₂. Divide by the expected accepted fraction.',math:String.raw`c_{\rm good}=\frac{a+y_1 b}{y_1 y_2}+\frac{F}{N_{\rm good}}`},
        {text:'If some units return for a second visit, count those visits against station capacity as well as cost. For a fraction r returning exactly once to the same bench, each new arrival consumes 1 + r visits on average. Divide visit capacity by 1 + r before applying eventual pass yield. Draw the return path and say whether failed repairs can return again. First-pass yield and final shipped yield then differ.'},
        {text:'Machine availability and yield describe different losses. If a measured hourly rate already includes downtime, multiplying by availability again will depress the estimate. Audit the denominator of every quoted percentage.'},
      ]},
    {title:'Follow one order across a shift boundary',steps:[
      {text:'An inspection cell opens with 18 finished pieces awaiting review. During the first four hours, 30 pieces per hour arrive and 24 per hour can be inspected. During the next four, arrivals fall to 12 per hour while inspection capacity stays at 24. Treat flow as continuous and never inspect a piece before it arrives.'},
      {text:'During the first interval the queue gains six per hour and reaches 42. During the second it drains at 12 per hour until it empties. That takes 3.5 h. For the last half hour only 12 per hour are available to inspect.'},
      {text:'Count the inspected pieces by conservation, then by time at each rate.',
        math:'\\begin{aligned}N_{\\rm out}&=18+4(30)+4(12)=186\\\\&=7.5(24)+0.5(12)\\end{aligned}'},
      {text:'Multiplying full-shift capacity by eight gives 192. The six missing pieces correspond to unused inspection capacity at the end. Inventory numbers from the start and end of this shift cannot be substituted for a steady time average.'}
    ]},
  ],
  worked:[
    {title:'Where the good-output constraint moves',prompt:'Stage A processes 100 starts per hour and passes 80 percent. Stage B processes 90 arrivals per hour and passes 95 percent. Rejects leave after each stage. What changes if A’s yield rises to 96 percent?',
      steps:[
        {text:'Stage A can initially provide 80 arrivals per hour at B, short of B’s 90. Maximum ideal good output is 76 per hour.'},
        {text:'At the improved yield, A can provide 96 arrivals. B can still attempt only 90, limiting output to 85.5 good parts per hour.'},
        {text:'At full upstream release, inventory before B would grow at six pieces per hour. Reduce the average release or add downstream capacity for a steady line.'},
      ],check:'The increased yield recovers 16 arrivals per hour upstream, yet only ten more can pass through B before its capacity binds.'},
    {title:'An extra visit to the same bench',prompt:'A test bench can perform 120 visits per hour. Of new units, 85 percent pass directly, 10 percent require one retest and 5 percent scrap directly. Retested units pass 80 percent of the time. Find the ideal good output if all capacity is used.',
      steps:[
        {text:'Each new unit generates 1.10 visits on average. The eventual pass fraction is 0.85 plus 0.10 times 0.80, or 0.93.'},
        {text:'Predict the new-unit rate and the good rate, each rounded to one decimal place.',program:{source:String.raw`visits = 120
new = visits/(1 + 0.10)
good = new*(0.85 + 0.10*0.80)
print(round(new,1),round(good,1))`,output:'109.1 101.5',explain:'Separate the expected number of visits per new unit from the probability that the unit eventually passes.'}},
        {text:'The bench handles about 109.1 new units per hour. Only about 101.5 of these ultimately pass per hour.'},
      ],check:'The difference between visits and new units is the retest load of about 10.9 per hour. Retests recover good parts while consuming bench time.'},
    {
      title:"Where does the inspection queue build up?",
      prompt:"Over a steady period an inspection area contains 16 unique parts on average. Each hour 72 parts leave accepted and 8 leave rejected. Every part exits once. Accepted parts spend an average of 10 min inside. If a new review procedure halves only the rejected parts’ mean residence time, can mean inventory fall to 14.5 parts or less at unchanged rates?",
      steps:[
        {text:"Group the parts by their eventual disposition, including their time before classification. Apply Little’s law to the accepted stream in hours.",math:"L_a=(72\\ \\mathrm{h^{-1}})(10/60\\ \\mathrm h)=12"},
        {text:"The four remaining places in the mean inventory belong to parts that will ultimately be rejected. Infer their full residence time.",math:"W_r=\\frac{16-12}{8}\\ \\mathrm h=30\\ \\mathrm{min}"},
        {text:"At a mean of 15 min for that group, inventory drops below the target. Shipment rate stays at the given 72 per hour.",math:"L_{\\rm new}=12+8(15/60)=14"},
      ],
      check:"The original exit-weighted mean is 0.9 × 10 + 0.1 × 30 = 12 min. It agrees with 16 parts divided by 80 exits per hour. Counting only good exits would inflate the mean.",
    },
  ],
  practice:[
    {kind:'number',label:'Good part rate',unit:'parts/h',value:54,abs:0.01,slips:[
        {value:63,feedback:'That rate needs 70 arrivals per hour, more than the first stage can supply.'},
        {value:60,feedback:'This counts the units reaching stage two before its rejects leave.'},
      ],prompt:'A first stage accepts 75 starts per hour at most, of which 80 percent advance. Stage two can accept 70 per hour and passes 90 percent. No rework or other loss occurs. Find maximum long-run good output per hour.',hint:'Determine how many arrivals stage two can actually receive.',
      solution:[
        {text:'Seventy-five starts produce 60 arrivals per hour, within the downstream capacity.'},
        {text:'Applying the 90% yield to those arrivals gives a maximum long-run good output of 54 parts/h.'},
      ],check:'At that rate the second stage has ten unused slots per hour in this idealized flow.'},
    {kind:'number',label:'Mean time in cell',unit:'min',value:18,abs:0.02,slips:[
        {value:20,feedback:'This divides the inventory of all units by only the repaired exits.'},
      ],prompt:'Across a steady period a repair cell holds an average of 24 units. Each hour 72 repaired units and 8 scrapped units leave. Every arrival leaves once by one of these routes. Find the mean time for all entrants.',hint:'Use the population represented in the inventory count.',
      solution:[
        {text:'The total exit rate equals 80 per hour in steady operation.'},
        {text:'Divide 24 units by 80 per hour to get 0.30 h, which equals 18 minutes.'},
      ],check:'This average cannot determine the separate delays of repaired and scrapped units without another measurement.'},
    {kind:'choice',correct:2,options:[
        {text:'Multiply by availability twice to represent startup losses.',feedback:'No separate startup loss estimate follows from the single availability figure.'},
        {text:'Divide the scheduled-hour rate by availability and call it scheduled output.',feedback:'This might estimate a running-hour rate if the underlying time definitions agree.'},
        {text:'Apply the logged rate directly under comparable conditions.',feedback:'It already includes the time lost to the recorded stops.'},
      ],prompt:'A supervisor multiplies a supplier’s logged average rate per scheduled hour by machine availability. The log already counts stopped minutes in its denominator. Which correction is justified?',hint:'Trace the units and time basis before applying a loss factor.',
      solution:[
        {text:'A rate per running hour can be converted to a scheduled-hour rate using the fraction of time running.'},
        {text:'Applying that conversion again would count the same stopped minutes twice. Check whether yield is also included in the logged count.'},
      ],check:'With availability of one both treatments coincide. A discrepancy emerges as soon as stops consume time.'},
    {kind:'number',label:'Variable cost per accepted unit in credits',unit:'credits/part',value:8,abs:0.005,slips:[
        {value:7,feedback:'This covers only a successful route and leaves the cost of upstream scrap unpaid.'},
      ],prompt:'Stage one costs 3 credits per start and passes 75 percent. Stage two costs 4 per arrival and accepts every arrival. Rejects leave after stage one. Find the long-run variable cost per accepted unit.',hint:'Choose four input units to make the first yield exact on average.',
      solution:[
        {text:'Four starts cost 12 at stage one. Three arrivals cost another 12 at stage two.'},
        {text:'On average those four starts produce three accepted parts. Divide the total cost of 24 credits by three to get 8 credits/part.'},
      ],check:'Charging the first-stage cost across only three sales adds one credit per accepted unit.'},
  ],
  assignment:{title:'Budget one shift of a carrier line',brief:'Three stations can process 80, 72 and 60 entrants per scheduled hour respectively. Conditional yields are 0.90, 0.95 and 0.96 with no rework. Each entrant costs 4, 3 and 2 credits at the respective stations. A fixed shift charge is 640 credits. Assume an established steady line, eight scheduled hours per shift and adequate buffers. Demand is 440 good units per shift. A proposed upgrade raises the first rate to 100 and leaves other figures unchanged.',
    deliverables:['Find all three good-output limits and the minimum average first-stage release needed to meet demand.','Compare shift demand and the proposed upgrade with the current limiting rate.','Estimate cost per good part at demand and identify one observation that might disprove your capacity forecast.'],
    review:[
        {text:'The ceilings are 65.664, 65.664 and 57.6 good units per hour. Demand requires 55 per hour, which needs about 67.01 starts per hour at the first stage.'},
        {text:'At full ideal output the current line averages 460.8 good units per shift. At demand the required rates of entry are about 67.01, 60.31 and 57.29 units per hour. The final station has only about 2.71 attempts per hour to spare. Raising only the first rate to 100 increases its good-output ceiling to 82.08 per hour while leaving the final constraint at 57.6.'},
        {text:'Variable cost per start is 4 plus 0.90 times 3 plus 0.855 times 2, or 8.41. Divide by 0.8208 and add 640 divided by 440 to obtain about 11.70 credits per good part.'},
        {text:'Record starvation, blocked intervals and actual pass fractions by hour. A mean capacity above demand cannot guarantee a particular shift’s shipment.'},
      ]},
  readings:[
    {title:'MIT 2.008, modeling transfer lines',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec19_pdf/',lookFor:'Trace starvation and blocking between neighboring stations.'},
    {title:'MIT 2.008, manufacturing cost',url:'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/resources/mit2_008_s25_lec17_pdf/',lookFor:'Identify costs charged to each operation and those shared by the batch.'},
    {title:'MIT 2.810, variability and inventory in manufacturing systems',url:'https://web.mit.edu/2.810/www/files/lectures/lec12-time-analysis-2019.pdf#page=24',lookFor:'Check that inventory and throughput refer to the same population in the flow-time relation.'},
  ],
} satisfies Week
