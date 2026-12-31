import figures from '../figures/machine/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Spring fatigue, preload and travel',
  question:'Can raising spring preload preserve contact without reducing the life margin below the required value?',
  goals:['Connect installed lengths to preload and cyclic range.','Test contact, solid height, peak stress and fatigue as separate constraints.','Solve a permissible installation interval and account for dimensional scatter.'],
  needs:['Compression rate and corrected shear stress','Mean and amplitude of a cycle','Solving a pair of inequalities'],
  workshop:'08-04',
  sections:[
    {title:'Write travel relative to the installed condition',steps:[
        {text:'A free spring of length L₀ compressed between seats separated by Lᵢ has installed compression x₀. With positive motion s closing the gap, the force rises from its preload. An unretained compression spring cannot pull the follower back toward a receding seat.',math:String.raw`x_0=L_0-L_i,\qquad F(s)=k\max(0,x_0+s)`},
        {text:'If the motion tends to lift a follower, specify the minimum required seating force at the least compressed position. Include any inertial component in the demand. A positive static preload by itself gives no guarantee of contact at speed.'},
        {text:'At the opposite end of travel the gap must remain above the fully closed length Lₛ by an assigned clearance. Use the smallest seat separation and the largest credible solid height. Near first coil contact the number of active coils and effective stiffness can change.'},
      ]},
    {title:'Use two distinct coordinates for a cycle',steps:[
        {text:'Let b be the specified corrected shear stress per unit load in MPa/N over the linear operating range. Apply the same convention to both ends of the cycle. Translate the pair into a mean shear and a nonnegative amplitude.',math:String.raw`\tau_m=b\frac{F_{\max}+F_{\min}}{2},\qquad \tau_a=b\frac{F_{\max}-F_{\min}}{2}`},
        {text:'With imposed stroke and continuous contact, increasing installation compression raises both endpoint forces by the same amount. The amplitude stays constant while the mean increases. A change to rate, motion or contact status can alter both coordinates.'},
        {text:'Use shear fatigue data appropriate to the material, wire size, surface condition, process, reliability target and required life. A fatigue strength quoted for loading from zero already includes a mean stress. Substituting it as a fully reversed strength changes the fatigue diagram.'},
      ]},
    {title:'What does a fatigue test from zero actually measure?',steps:[
      {text:'A spring test gives a limiting cycle from zero to 240 MPa in corrected wire shear. Assume a straight fatigue line, a separately established mean-axis intercept B = 480 MPa and consistent life, surface and reliability conditions. Which number belongs on the alternating axis?'},
      {text:'Place the test on the line. It has both mean and amplitude equal to 120 MPa. The mean already uses one quarter of the budget.',
        math:'1=\\frac{120}{A}+\\frac{120}{480}\\quad\\Longrightarrow\\quad A=160\\ \\mathrm{MPa}'},
      {text:'For a proposed cycle from 64 to 288 MPa the amplitude is only 112 MPa, but the mean has risen to 176 MPa. On the assumed line the utilization is 112/160 + 176/480 ≈ 1.067.'},
      {text:'Using the reported peak of 240 MPa for A would give 0.833 and reverse the decision. Substituting that intercept back into the original test would put a known limiting cycle inside the line. Without B or a second independent point, one test cannot determine both intercepts.'}
    ]},
    {title:'Intersect the constraints',steps:[
        {text:'For the exercises, use a supplied straight design line with intercepts A in alternating shear and B in mean shear. These illustrative intercepts are on the same corrected-stress basis as b. The separate peak limit P checks a different failure mode.',math:String.raw`U=\frac{\tau_a}{A}+\frac{\tau_m}{B}\le1,\qquad \tau_m+\tau_a\le P`},
        {text:'With continuous contact and a closing stroke s, the alternating component is bks/2 while the mean is bk(x₀ + s/2). Substituting these into the design line makes the fatigue bound linear in x₀. Solve for a lower bound from seating and upper bounds from clearance, peak stress and fatigue. If they cross, the design needs another change such as wire geometry or motion.'},
        {text:'Allow for build variation before choosing a nominal length. Verify guidance against buckling and check spring surge when cyclic excitation approaches a spring mode. A static load range cannot represent these effects without a dynamic model or measurements.'},
      ]},
  ],
  worked:[
    {title:'Increase seating force on a cam follower',prompt:'A 12 N/mm spring works through 6 mm from an initial 3 mm compression. The stress slope is 2 MPa/N. Use A = 180 MPa and B = 360 MPa. Compare the fatigue screen before and after a 2 mm increase in installation compression.',
      steps:[
        {text:'Initial forces are 36 and 108 N. The two stress coordinates are 72 MPa amplitude and 144 MPa mean. Utilization is 72/180 + 144/360 = 0.80.'},
        {text:'Two additional millimetres raise both forces by 24 N. Amplitude remains 72 MPa and mean becomes 192 MPa.'},
        {text:'The new utilization is about 0.933. Minimum seating force rises to 60 N. The static and clearance checks still require their own limits.'},
      ],check:'The maximum stress grows by 48 MPa while the stress range stays at 144 MPa. Confusing range with amplitude would wrongly reject the original setting.'},
    {title:'Derive an installation window',prompt:'A 10 N/mm guided spring has free length 56 mm and solid length 36 mm. Require 3 mm clearance at maximum closure, a stroke of 8 mm, a minimum force of 50 N and a peak force of at most 150 N. Find the installed gap interval.',
      steps:[
        {text:'The first force limit requires at least 5 mm initial compression. The peak force limit gives x₀ + 8 ≤ 15 mm, hence x₀ ≤ 7 mm.'},
        {text:'Solid clearance gives x₀ + 8 ≤ 56 − 36 − 3 = 17 mm. This permits 9 mm initial compression, so peak force is the tighter upper limit.'},
        {text:'Converting x₀ = 5 to 7 mm into seat separation gives 49 to 51 mm. Smaller gaps mean greater preload.'},
      ],check:'At 49 mm the closed gap is 41 mm, leaving 5 mm before solid. This exceeds the required 3 mm even at the tightest accepted setting.'},
    {
      title:"Will one shim cover both ends of life?",
      prompt:"A spring starts 3 mm compressed and closes another 4 mm each stroke. Its initial free-to-solid travel is 12 mm. Permanent set eventually shortens the free length by 2 mm without changing rate (15 N/mm) or solid height. A shim adds its thickness s to installed compression. Choose among 0, 1.25 and 2 mm. Require 30 N minimum, 3 mm reserve and U ≤ 1 throughout life. Use 1.4 MPa/N and fatigue intercepts 120 MPa alternating and 210 MPa mean.",
      steps:[
        {text:"The aged spring supplies the smallest open force. The unshimmed setting fails this check.",math:"F_{\\min}=15(3+s-2)\\ge30\\quad\\Rightarrow\\quad s\\ge1\\ \\mathrm{mm}"},
        {text:"At full closure the distance between the seats stays the same as the spring ages. Permanent set reduces available travel and used compression equally.",math:"c=12-(3+s+4)=5-s\\ge3\\quad\\Rightarrow\\quad s\\le2\\ \\mathrm{mm}"},
        {text:"The fresh spring has the greatest mean stress. The displacement amplitude stays at 2 mm. With s in millimeters, the fatigue screen sets the tighter upper bound.",math:"U=\\frac{42}{120}+\\frac{21(5+s)}{210}=0.85+0.10s\\le1"},
        {text:"Only the 1.25 mm shim lies between 1 and 1.50 mm. It gives 33.75 N at aged opening, 3.75 mm reserve and a fresh utilization of 0.975."},
      ],
      check:"Check full closure after set. The remaining free-to-solid travel is 10 mm and the spring uses 6.25 mm, again leaving 3.75 mm. A change of rate during aging would require a new force calculation.",
    },
  ],
  practice:[
    {kind:'number',label:'Mean shear',unit:'MPa',value:180,abs:0.05,slips:[
        {value:100,feedback:'This is the alternating amplitude obtained from half the force difference.'},
      ],prompt:'A spring sees 40 N at the open end of travel and 140 N at the closed end. Use corrected stress slope 2.0 MPa/N and find mean shear.',hint:'Average the two loaded states before calculating stress.',
      solution:[
        {text:'The average force is (140 + 40)/2 = 90 N.'},
        {text:'Multiplying by the stress slope gives 180 MPa.'},
      ],check:'Adding and subtracting the 100 MPa amplitude recovers the 280 and 80 MPa endpoints.'},
    {kind:'choice',correct:0,options:[
        {text:'Mean stress rises and amplitude stays fixed.',feedback:'Equal endpoint increments change their average and cancel in their difference.'},
        {text:'Amplitude rises and mean stress stays fixed.',feedback:'A change in stroke could change the range. Here the shim translates the entire cycle.'},
        {text:'Amplitude and mean both stay fixed.',feedback:'The same spring operates between two larger forces after shimming.'},
      ],prompt:'A 2 mm shim adds 2 mm compression throughout a fixed stroke of a linear spring. Both settings maintain contact without coil bind. What happens to the mean and amplitude of nominal stress?',hint:'Write the change at each endpoint of travel.',
      solution:[
        {text:'The shim adds twice the rate in newtons when the rate is expressed in N/mm.'},
        {text:'The stress increment has the same sign and magnitude at both endpoints.'},
      ],check:'If the initial setup lost contact during part of the motion, the range argument would need revision.'},
    {kind:'number',label:'Allowable mean stress',unit:'MPa',value:240,abs:0,context:'specified limit',
      limitFeedback:{
        below:'This mean leaves the point inside the fatigue line. Hold the amplitude fixed and use the remaining allowance.',
        above:'With the stated amplitude this mean takes the utilization above one.',
      },
      slips:[
        {value:320,feedback:'The diagram has unequal axis intercepts. Normalize each coordinate by its own intercept.'},
      ],prompt:'A spring fatigue screen uses A = 200 MPa, B = 400 MPa and U ≤ 1. At a fixed shear amplitude of 80 MPa, find the largest mean stress on this line.',hint:'The alternating component uses a fraction of the available utilization.',
      solution:[
        {text:'Alternating utilization is 80/200 = 0.40. This leaves 0.60 for mean loading.'},
        {text:'Multiply by B to recover 240 MPa.'},
      ],check:'The peak at this setting is 320 MPa. A lower independent peak limit would govern instead.'},
    {kind:'number',label:'Maximum nominal compression',unit:'mm',value:6.5,abs:0,context:'length limit',slips:[
        {value:7,feedback:'This exhausts the clearance before allowing for the assembly error.'},
      ],prompt:'An assembled spring can have 0.5 mm more initial compression than nominal. Free-to-solid motion is 18 mm, required reserve is 3 mm and maximum added stroke is 8 mm. Find the highest nominal initial compression allowed by clearance.',hint:'Include the build error at the end that closes the final gap.',
      solution:[
        {text:'The largest actual starting compression is 18 − 3 − 8 = 7 mm.'},
        {text:'Reduce this by 0.5 mm for a nominal upper bound of 6.5 mm.'},
      ],check:'At the tightest build the final compression reaches 15 mm, retaining the prescribed 3 mm.'},
  ],
  assignment:{title:'Resolve a conflict between preload and life',brief:'A guided spring of rate 10 N/mm works over 8 mm. Initial compression differs from nominal by at most 0.5 mm. It must maintain at least 40 N, stay 3 mm clear of solid out of 18 mm total available travel, and satisfy a 300 MPa peak limit. Use stress slope 2 MPa/N and fatigue intercepts A = 200 MPa and B = 320 MPa. Ignore other variation.',
    deliverables:['Find nominal bounds from each requirement.','Choose a nominal compression and show both endpoint cases with fatigue utilization.','The seating requirement increases to 55 N. Test feasibility, then find the largest stroke that can work at the smallest new nominal compression.'],
    review:[
        {text:'The minimum nominal compression is 4.5 mm. Clearance and peak stress each limit nominal compression to 6.5 mm. Amplitude is 80 MPa and the upper allowable mean is 192 MPa, so the largest actual compression at the start is 5.6 mm. Subtract 0.5 mm for the high-compression assembly error. The nominal fatigue bound is 5.1 mm, so the feasible interval is 4.5 to 5.1 mm inclusive.'},
        {text:'For a nominal 4.8 mm, initial forces span 43 to 53 N. Peak forces span 123 to 133 N. Utilization spans 0.91875 to 0.98125.'},
        {text:'The higher seat load requires 6.0 mm nominal, above the 5.1 mm fatigue bound. At 6.5 mm actual and stroke s in mm the utilization is 10s/200 + (130 + 10s)/320.'},
        {text:'Solving U = 1 gives s = 95/13 mm, about 7.30769 mm. At this exact stroke the maximum stress is about 276.15 MPa and the remaining clearance is 18 − 6.5 − 95/13 ≈ 4.19 mm. A command in 0.001 mm increments would have to round down to 7.307 mm. An equality leaves no extra allowance for unmodeled variation.'},
      ]},
  readings:[
    {title:'Fairfield University MEEG 3311, mechanical springs',url:'https://www.faculty.fairfield.edu/wdornfeld/ME311/MEEG3311MachineDesignNotes10.pdf',lookFor:'Compare the roles of presetting, stress corrections and fatigue data for wire springs.'},
    {title:'MIT 3.11, fatigue',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_fatigue-1/',lookFor:'Identify the loading convention behind each fatigue diagram.'},
    {title:'University of Washington ME 356, helical springs',url:'https://faculty.washington.edu/vkumar/me356/helical_sp.pdf',lookFor:'Trace installed and final lengths to deflection and coil contact.'},
  ],
} satisfies Week
