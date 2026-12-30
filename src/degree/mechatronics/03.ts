import figures from '../figures/mechatronics/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Quadrature encoders and position references',
  question:'The encoder channels jump from 00 to 11. Can software still know how far the stage moved?',
  goals:['Decode a signed quadrature record and distinguish cycles from edges.','Recover signed increments across a wrapping hardware register under a speed bound.','Select an estimator for sparse motion and flag ambiguous records.'],
  needs:['Two-bit logic states','Counts per unit displacement','Speed as a difference over elapsed time'],
  workshop:'02-02',
  onPaper: {
    after:"Estimate rate without inventing resolution",
    title:"Which turn is the carriage on?",
    ask:"Can the controller assign a unique turn number from these position readings? The screw advances 4 mm per turn and the motor turns twice per screw turn. Zero carriage position coincides with a motor index. At rest, an angle reading falls in bin 250 of 1000 equal bins numbered from zero at each index. Each bin includes its lower edge only. A separate probe gives 7.50 ± 1.00 mm with inclusive hard limits. Assume positive travel with increasing count and no lost motion.",
    steps:[
      {text:"Convert a full motor turn and one bin to load travel. The reading locates a short interval that repeats after each turn.",
        math:"L=4/2=2\\ \\mathrm{mm},\\qquad q=L/1000=0.002\\ \\mathrm{mm}"},
      {text:"Write the possible positions in mm with n an integer number of completed motor turns. Intersect each bin with the probe interval.",
        math:"\\begin{aligned}x&\\in[2n+0.500,2n+0.502)\\\\x&\\in[6.50,8.50]\\end{aligned}"},
      {text:"For n = 3, every position from 6.500 up to but excluding 6.502 mm survives. For n = 4, exactly 8.500 mm survives. The inclusive probe limit leaves two possible turns."},
    ],
    verify:"An independent reading of 8.00 ± 0.70 mm at the same position would rule out turn 3 and keep turn 4. Repeating the original within-turn reading alone would leave the ambiguity intact.",
  },
  sections:[
    {title:'Follow two shifted channels',steps:[
        {text:'An incremental encoder produces two periodic channels A and B displaced in phase. Use AB as the state and declare the forward order to be 00, 01, 11, 10, then 00. Reversing the order changes the count sign. Another wiring convention can reverse which order means forward.'},
        {text:'With four-edge decoding each neighboring transition contributes one signed count. If the encoder produces P complete cycles of channel A per shaft revolution, that yields four times P counts per revolution. A specification already stated in decoded counts must be used directly.'},
        {text:'For a lead p per screw revolution and G motor revolutions per screw turn, a motor encoder provides a nominal position pitch Δx. The ideal edge rate at shaft speed n rpm follows from decoded counts C.',math:String.raw`C=4P,\qquad \Delta x=\frac{p}{GC},\qquad f_{\rm edge}=\frac{C|n|}{60}`},
      ]},
    {title:'Reject missing information',steps:[
        {text:'The ideal sequence changes one bit per edge. An observed two-bit jump might mean two forward edges, two reverse edges, a disturbance or an incoherent read. Assigning a preferred direction would invent a displacement. Mark the affected estimate invalid.'},
        {text:'Even adjacent observations can conceal a complete missed cycle. Require an acquisition-rate bound or hardware decoding with overrun diagnostics. Simultaneous sampling of A and B matters because the state itself is a paired observation.'},
        {text:'For a wrapping count register with even modulus M, select the representative increment in the signed half range. This reconstructs the true increment only when its magnitude is strictly less than half the modulus. At exactly half, opposite directions tie. The modular formula returns the negative half by convention. Reject that result when inferring motion under the strict bound, and also reject any smaller increment that exceeds the physical speed limit.',math:String.raw`\Delta c=\big((c_k-c_{k-1}+M/2)\bmod M\big)-M/2`},
      ]},
    {title:'Estimate rate without inventing resolution',steps:[
        {text:'A fixed-window estimate divides signed displacement by elapsed time. One count of uncertainty in the difference changes speed by one position pitch divided by that time. A longer window sharpens the speed increments but responds later to acceleration.'},
        {text:'At low steady speed a reciprocal estimate times the interval between edges. It can resolve speed even when many fixed windows contain zero edges. Reject an interval that crosses a reversal and define how long a previous estimate may stay valid without new motion.',math:String.raw`\hat v_{\rm window}=\frac{\Delta c\,\Delta x}{\Delta t},\qquad |\hat v_{\rm edge}|=\frac{\Delta x}{t_i-t_{i-1}}`},
        {text:'An index pulse can mark one shaft revolution. If the load stroke spans many shaft turns, identical index events can occur at several distinct load positions. An additional coarse reference or retained absolute information is necessary to assign a unique turn.'},
      ]},
    {title:'Can a longer speed window hide a counter wrap?',steps:[
      {text:'An 8-bit unsigned position register wraps every 256 counts. Each count represents 2 μm. A verified motion bound permits at most 100 counts per 4 ms. Require a fixed-window speed increment of at most 0.30 mm/s. Reads at 0, 4 and 8 ms give 210, 54 and 154.'},
      {text:'Four milliseconds resolves only 0.50 mm/s. Eight resolves 0.25 mm/s, but that window permits 200 counts. Both signed endpoint increments are possible.',
        math:'154-210=-56,\\qquad -56+256=200'},
      {text:'Keep the long estimation window and unwrap the two shorter intervals separately. Each permits fewer than 128 counts, making its increment unique.',
        math:'54-210+256=100,\\qquad 154-54=100'},
      {text:'The net change is +200 counts. Dividing 400 μm by 8 ms gives +50 mm/s. Rejecting an invalid intermediate record matters because the endpoints alone also admit −14 mm/s.'}
    ]},
  ],
  worked:[
    {title:'The register crosses zero',prompt:'A signed travel estimate comes from a 12-bit unsigned register. It reads 4,090 and then 9. A verified speed bound allows at most 100 counts of motion between reads. Position pitch is 2 μm per count. Find the signed motion.',
      steps:[
        {text:'The direct difference is negative 4,081. Adding the 4,096-count modulus gives a candidate of positive 15.'},
        {text:'Only the positive 15-count candidate respects the speed bound. The position change is therefore positive 30 μm.'},
        {text:'A register reading of 9 on its own would reveal neither the previous turn count nor the last direction.'},
      ],check:'Adding 15 to 4,090 produces 4,105, whose remainder after one wrap is 9.'},
    {title:'A decoder that declines a guess',prompt:'Use the declared forward order to process 00, 01, 11, 01, 00, 11. Assume every transition is captured until the first two-bit jump. What is the net signed count change before that jump, and is the full record valid?',
      steps:[
        {text:'The first two transitions contribute positive counts. The next two undo them. The last pair can be connected by either direction in two steps.'},
        {text:'Predict the signed count accumulated before ambiguity and the validity flag.',program:{source:String.raw`order = ["00", "01", "11", "10"]
states = ["00", "01", "11", "01", "00", "11"]
count, valid = 0, True
for a,b in zip(states,states[1:]):
    step = (order.index(b)-order.index(a)) % 4
    if step == 2:
        valid = False
        break
    count += (0, 1, 0, -1)[step]
print(count, valid)`,output:'0 False',explain:'A forward step has remainder one. A reverse step has remainder three. Remainder two has no unique direction.'}},
        {text:'The verified prefix nets zero. The last transition invalidates a unique estimate of the total. Retain the raw trace for diagnosis.'},
      ],check:'A naive rule that treats every changed state as one forward count would even miss the reversal in the valid prefix.'},
    {
      title:"When every encoder transition looks legal",
      prompt:"A polled encoder cycles forward through 00, 01, 11, 10, then 00. Every edge represents 4 μm. Polls 100 μs apart return 00, 10, 11, 01, 00. Assume a constant integer number of edge pitches per interval, with magnitude at most three, and no reversals. What interval-mean velocities fit? A separate scale reports +49 μm of total motion with a hard ±3 μm error. Which history survives?",
      steps:[
        {text:"Number the four states in forward order. Every observed step changes that index by −1 modulo four, even though no sampled pair differs in both bits.",math:"n=-1+4j,\\quad j\\in\\mathbb Z,\\quad |n|\\le3\\quad\\Rightarrow\\quad n=-1\\ \\text{or}\\ 3"},
        {text:"One edge pitch per interval is 40 mm/s. Both −40 mm/s and +120 mm/s reproduce the entire digital trace."},
        {text:"There are four intervals between the five polls. The two possible displacements are −16 and +48 μm. Only +48 μm lies in the separate scale’s 46 to 52 μm interval."},
      ],
      check:"At +120 mm/s the first interval runs through 01 and 11 before reaching 10. A decoder that sees only the endpoints would infer a perfectly plausible backward step. Valid adjacent states cannot certify capture of every edge.",
    },
  ],
  practice:[
    {kind:'number',label:'Decoded pitch',unit:'μm',value:0.625,abs:0.001,slips:[
        {value:2.5,feedback:'This uses one count per channel-A cycle instead of four.'},
      ],prompt:'Channel A yields 800 full cycles per motor turn. Count both edges of both channels. The reduction is four motor turns per screw turn, and the screw lead is 8 mm per turn. Find nominal translation per decoded count.',hint:'Separate complete cycles from edge counts, then include the transmission.',
      solution:[
        {text:'One motor revolution produces 3,200 counts. A screw revolution requires 12,800.'},
        {text:'One decoded count advances the tray by 8000/12800 = 0.625 μm.'},
      ],check:'Exactly 1,600 counts would indicate 1 mm in the ideal transmission.'},
    {kind:'choice',correct:2,options:[
        {text:'Only +128 counts fits.',feedback:'Subtracting 128 from 20 gives the same register result modulo 256.'},
        {text:'Only −128 counts fits.',feedback:'That signed convention selects one representation even though positive 128 also fits.'},
        {text:'Either sign of 128 fits.',feedback:'Both half-turn increments satisfy the bound and produce the observed readings.'},
      ],prompt:'An 8-bit wrapping counter reads 20 and then 148. Signed displacement is limited to the inclusive range from −128 to +128 counts. Which interpretation follows?',hint:'Check both directions at exactly half of a complete wrap.',
      solution:[
        {text:'The raw difference of 128 equals half the register modulus. The alternative differs by one full modulus.'},
        {text:'The signed reconstruction requires a strict half-range bound. Direction history or a faster read might distinguish the possibilities.'},
      ],check:'At a verified maximum of 127 counts this pair would instead indicate inconsistent data.'},
    {kind:'number',label:'Window speed',unit:'mm/s',value:-12,abs:0.01,slips:[
        {value:12,feedback:'The magnitude is right, but the shaft moved toward lower counts.'},
      ],prompt:'At a pitch of 2 μm per count a window begins at unwrapped count 510 and ends at 480 after 5 ms. Increasing count means positive travel. What signed mean velocity follows?',hint:'Keep the sign of the final count minus the initial count.',
      solution:[
        {text:'The signed displacement is negative 30 counts times 2 μm, or negative 60 μm.'},
        {text:'The stage moves −0.060 mm in 0.005 s. Its mean velocity is −12 mm/s.'},
      ],check:'Multiplying this velocity by 0.005 s recovers negative 0.060 mm.'},
    {kind:'number',label:'Edge frequency',unit:'kHz',value:48,abs:0.02,slips:[
        {value:192,feedback:'Applying four-edge multiplication again quadruples the specified count.'},
      ],prompt:'An encoder supplies 1,600 already decoded counts per revolution. Estimate the uniform edge frequency at 1,800 rpm.',hint:'The count specification already includes edge multiplication.',
      solution:[
        {text:'The shaft turns 30 times each second.'},
        {text:'At 1,600 counts per turn the uniform rate is 48,000 per second, or 48 kHz.'},
      ],check:'The mean interval between ideal edges is about 20.83 μs.'},
  ],
  assignment:{title:'Test a speed estimator near zero',brief:'A stage pitch is 1 μm per decoded count. At times 0, 2, 4, 6, 8 and 10 ms the unwrapped positions are 100, 100, 101, 101, 102 and 102 counts. Captured positive edges occurred at 3.1 and 7.1 ms. Assume uniform pitch and no lost motion. After 7.1 ms no further edge appears through 15.1 ms. A reciprocal estimate must expire once the last edge is at least 6 ms old.',
    deliverables:['Calculate each two-millisecond speed and the ten-millisecond net estimate.','Compare the edge-period estimate and give its expiry time.','Explain which evidence could distinguish a stop from sub-count motion and specify an overrun diagnostic.'],
    review:[
        {text:'The five short-window speeds in mm/s are 0, 0.5, 0, 0.5 and 0. The net displacement is 2 μm over 10 ms, giving 0.20 mm/s.'},
        {text:'The 4 ms edge interval indicates 0.25 mm/s between those edges. A finite counting window includes unknown fractional pitch at its endpoints, so the estimates can differ.'},
        {text:'The last estimate expires at 7.1 + 6.0 = 13.1 ms. Flag it as stale at that instant. Replacing it automatically with zero would turn missing information into an asserted stop. A quiet interval alone cannot distinguish rest, motion within one pitch and a failed signal.'},
        {text:'Compare with an independent load-side measurement or a longer trace and record hardware overflow and illegal transitions. Preserve the time of the last trustworthy edge.'},
      ]},
  readings:[
    {title:'Northwestern, quadrature decoding in software',url:'https://hades.mech.northwestern.edu/index.php/Quadrature_decoding_in_software',lookFor:'Check how a decoder handles a wrapping position count and the ambiguity of long read intervals.'},
    {title:'Northwestern, quadrature clock conversion',url:'https://hades.mech.northwestern.edu/index.php/NU32v2:_Using_the_LS7183_Quadrature_Clock_Converter',lookFor:'Inspect the channel phase relationship and count multiplication alternatives.'},
    {title:'University of Washington, gearmotor position control with an encoder',url:'https://faculty.washington.edu/chx/teaching/fbintro/control-in-practice/lab03-motor/',lookFor:'Follow the encoder reading into a position estimate and a feedback error.'},
  ],
} satisfies Week
