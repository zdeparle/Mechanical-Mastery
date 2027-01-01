import figures from '../figures/statics/10'
import type {Week} from '../types'

export default {
  figures,
  id:'10', title:'Shear and bending along a span',
  question:'Does zero shear always mark the largest bending moment on a beam?',
  goals:[
    'Derive and integrate the differential relations among load, shear and bending moment.',
    'Carry one-sided values across point actions and verify boundary conditions.',
    'Find the governing absolute moment by comparing smooth extrema, jumps and endpoints.',
  ],
  needs:['Section forces on left and right pieces','Integration of piecewise functions','Stationary points and one-sided limits'],
  workshop:'02-03',
  onPaper: {
    after: 'Search for the true maximum',
    title: 'The two sides of a drive couple',
    ask: 'Where is the greatest absolute bending moment in a 4 m span carrying only a 12 N·m counterclockwise couple at x = 1 m? The pin at the left end is at x = 0. A captive roller at the right can react upward or downward. Ignore beam weight and take sagging moment as positive.',
    steps: [
      {
        text: 'Take upward reactions as positive and sum moments about the left pin. The right support must push down.',
        math: '\\begin{aligned}4R_B+12&=0\\\\R_B&=-3\\ \\mathrm N,\\quad R_A=3\\ \\mathrm N\\end{aligned}',
      },
      {
        text: 'With shear defined as the slope of the moment diagram, it stays at +3 N on both sides. The couple changes the moment without changing the shear. Read both limits at the drive.',
        math: '\\begin{aligned}M(1^-)&=(3)(1)=3\\ \\mathrm{N\\,m}\\\\M(1^+)&=3-12=-9\\ \\mathrm{N\\,m}\\end{aligned}',
      },
      {
        text: 'The moment increases linearly on each open interval. Both ends have zero moment. The largest magnitude is 9 N·m immediately to the right of the drive.',
      },
    ],
    verify:
      'Cut from the right instead. The downward reaction acts through 3 m and gives the same 9 N·m magnitude. Searching only where shear vanishes would miss the critical section.',
  },
  sections:[
    {title:'Read the signs from a small element',steps:[
      {text:'Let x increase rightward and take the distributed intensity w as positive downward. On a retained left segment use positive shear downward and positive bending moment counterclockwise. Now isolate a short element between x and x + Δx. Its left face has the opposite arrows.'},
      {text:'Vertical balance gives the change in shear. The left-face shear points up and the right-face shear points down. Take moments about the left end. The right shear contributes −V(x + Δx)Δx, the left shear has zero arm and the end couples add to M(x + Δx) − M(x). The bounded distributed load contributes a moment of order Δx². On a smooth interval replacing the right shear by V(x) also changes the moment only by order Δx².',math:String.raw`\begin{aligned}V(x+\Delta x)-V(x)&\approx-w(x)\Delta x\\ M(x+\Delta x)-M(x)&\approx V(x)\Delta x\end{aligned}`},
      {text:'Divide by Δx and take the limit inside a smooth segment with no distributed couples.',math:String.raw`\frac{dV}{dx}=-w,\qquad \frac{dM}{dx}=V`},
      {text:'Shear has force units, its slope has force-per-length units and its signed area has moment units. An unloaded interval gives constant shear and linear moment. Uniform load produces linear shear and a quadratic moment.'},
    ]},
    {title:'March along the span',steps:[
      {text:'Solve the external reactions and start with known section values. Over each open interval, subtract the load area from the starting shear. Add the signed area under shear to the starting moment.',math:String.raw`\begin{aligned}V(b^-)&=V(a^+)-\int_a^b w(x)\,dx\\M(b^-)&=M(a^+)+\int_a^b V(x)\,dx\end{aligned}`},
      {text:'Cross a concentrated downward force P with a shear jump −P. Cross a positive counterclockwise couple C with a moment jump −C. A zero-width jump contributes no finite area by itself. Preserve both one-sided values when checking a section limit.'},
      {text:'At an unloaded free end, V and M vanish. A tip force or couple changes the corresponding inside limit. A simple end support with no applied end couple has zero moment at that end. An interior roller under a continuous beam does not impose an internal hinge.'},
    ]},
    {title:'Search for the true maximum',steps:[
      {text:'On each differentiable interval, roots of V are candidates for maxima or minima of M. Test whether the shear changes sign. A point force can change its sign discontinuously, giving an extremum without a zero of either one-sided value.'},
      {text:'A concentrated couple can place a large moment at a jump even while shear remains one sign. Include the left and right limits at every jump, interval endpoints and support sections. Compare absolute values if both bending senses are limited by the same magnitude.'},
      {text:'A segment with V identically zero has constant moment. If that level governs, report the entire interval. Rounding a root before deciding which segment contains it can move a candidate across a concentrated action.'},
    ]},
  ],
  worked:[
    {title:'A beam under a uniform load and a point force',prompt:'A 5.00 m simply supported beam carries 2.00 kN/m uniformly over the span and a 10.0 kN point load 3.00 m from the left end. Locate the greatest bending moment.',steps:[
      {text:'The right support carries [10(2.5) + 10(3)]/5 = 11 kN. The left carries 9 kN. For x in meters, the shear just before the point is 9 − 2(3) = +3 kN.'},
      {text:'The point force drops shear to −7 kN. It started positive and becomes increasingly negative afterward. The moment therefore increases to x = 3 m and decreases thereafter.'},
      {text:'Use the left section or the signed shear area to calculate the peak.',math:String.raw`M(3)=9(3)-\tfrac12(2)(3^2)=18\,\mathrm{kN\,m}`},
    ],check:'The signed shear area from x = 3 to 5 m is the mean of −7 and −11 kN times 2 m, or −18 kN·m. Moment returns to zero.'},
    {title:'A full interval at the maximum',prompt:'A light beam is simply supported at x = 0 and 6 m. Equal downward loads of 4 kN act at x = 2 and 4 m. Find all positions carrying maximum moment.',steps:[
      {text:'Symmetry gives 4 kN upward at each end. The three shear levels are +4, 0 and −4 kN.'},
      {text:'Over the first 2 m the moment rises by 8 kN·m. It remains there from x = 2 through 4 m and then decreases by 8 kN·m before the end.'},
    ],check:'Any cut between the loads gives 4x − 4(x − 2) = 8 kN·m. Reporting the midpoint alone would omit equally loaded sections.'},
    {
      title:"Where should a stock bar be supported for lifting?",
      prompt:"A 6.00 m uniform bar carries 4.00 kN/m downward over its entire length. In a static lifting model a pin and an upward roller sit equal distances a from the two free ends, with 0 < a < 3 m. Choose a to minimize the largest absolute bending moment anywhere on the bar. Include the overhangs. Use sagging positive.",
      steps:[
        {text:"By symmetry each support carries 12 kN. Cutting just at either support exposes a loaded overhang. Its hogging moment grows with a.",math:"M_s=-(4a)(a/2)=-2a^2\\quad(\\mathrm{kN\\,m})"},
        {text:"From the left support to midspan the shear is 12 − 4x in kN, with x in meters from the left end. The moment therefore rises from the support to the middle.",math:"M_c=12(3-a)-(4)(3)(1.5)=18-12a\\quad(\\mathrm{kN\\,m})"},
        {text:"The overhang moment runs from zero to the support value. Symmetry covers the other half. While the center moment is positive, its magnitude falls as the support magnitude grows. Once it turns negative it lies between the support moment and zero."},
        {text:"The best compromise is where the two opposing peaks first match. Keep the positive length root.",math:"2a^2=18-12a,\\qquad a=3(\\sqrt2-1)\\ \\mathrm m\\approx1.243\\ \\mathrm m"},
        {text:"The largest magnitude is about 3.088 kN·m. Moving the supports inward increases hogging, and moving them outward increases the positive center moment."},
      ],
      check:"The shear triangle from one support to the center has area 2(3 − a)² in kN·m. At the selected offset this is twice 2a², exactly the rise between equal negative and positive peaks.",
    },
  ],
  practice:[
    {kind:'number',label:'Shear at the right end of the interval',unit:'kN',value:-2,abs:0.01,
      prompt:'An interval begins at V = +4 kN. A downward line load grows linearly from zero to 6 kN/m over 2 m, with no point action. Under dV/dx = −w, find shear at the end.',
      hint:'The intensity is a ramp. Its triangular area has force units.',
      slips:[{value:-8,feedback:'That would apply the final intensity over the full length. The load grows from zero.'},{value:10,feedback:'The load is downward. Its area decreases the signed shear in this convention.'}],
      solution:[
        {text:'The total downward load is half of 2 × 6 kN, or 6 kN.'},
        {text:'Subtract 6 kN from +4 kN to obtain −2 kN.'},
      ],check:'Shear changes sign within the interval, so an interior moment extremum is possible.'},
    {kind:'number',label:'Signed end moment',unit:'kN·m',value:4,abs:0.01,
      prompt:'At the start of a 3.00 m interval M = −2.00 kN·m. Shear changes linearly from +7.00 to −3.00 kN, with no concentrated couple. Find the moment at the far end using dM/dx = V.',
      hint:'Use signed area. The average of the endpoint values is exact for a linear shear function.',
      slips:[{value:6,feedback:'The area gives a change in moment. Include the starting level.'}],
      solution:[
        {text:'Average shear is (7.00 − 3.00)/2 = +2.00 kN. Over 3.00 m that adds +6.00 kN·m.'},
        {text:'Starting from −2.00 kN·m gives +4.00 kN·m.'},
      ],check:'The last portion has negative shear. The peak moment occurs before the interval ends.'},
    {kind:'choice',prompt:'A continuous beam rests on an interior roller. There is no hinge in the beam and no applied couple there. What is necessarily true in the concentrated-reaction model?',
      options:[
        {text:'Bending moment is continuous across the support.',feedback:'The roller can add a point force. With no concentrated couple, there is no finite moment jump.'},
        {text:'Bending moment must equal zero at the support.',feedback:'The continuous material can transmit moment across that section even though the roller supplies no couple.'},
        {text:'Shear must be the same immediately before and after.',feedback:'A vertical support force introduces a shear jump equal to the reaction.'},
      ],correct:0,hint:'Take moments of an element shrinking around the support. Does the reaction have a finite lever in the limit?',
      solution:[
        {text:'An upward support reaction changes shear by its signed force. The moment of that reaction about either edge of the shrinking element tends to zero.'},
        {text:'The moment is therefore continuous. Its value requires the actual loading, support conditions and any compatibility needed for the reactions.'},
      ],check:'An ideal internal hinge at the same station would additionally remove moment transfer.'},
    {kind:'number',label:'Distance to peak moment from interval start',unit:'m',value:2,abs:0.005,
      prompt:'Shear begins at +6.00 kN. A downward load w = 3x kN/m acts from x = 0 to 3 m, with x in meters. No other actions occur. Where is the largest signed bending moment on this interval?',
      hint:'Integrate the ramp once to get shear. Keep only a root inside the interval and inspect its sign change.',
      solution:[
        {text:'The shear is 6 − 1.5x² in kN. Its only zero in the interval is at x = 2 m.'},
        {text:'Shear is positive before that root and negative afterward. The moment therefore has a maximum there.'},
      ],check:'The total load over the first 2 m is exactly 6 kN, which exhausts the initial shear.'},
  ],
  assignment:{
    title:'Audit a span with a concentrated drive moment',
    brief:'A light beam has a pin at x = 0 and a roller on a horizontal surface at x = 6.00 m. With x in meters the full downward intensity is w = x kN/m. A 6.00 kN downward force acts at x = 2.00 m. A device at x = 4.00 m applies a clockwise 8.00 kN·m couple. Use sagging-positive moment and dM/dx = V between concentrated actions. The design criterion is |M| ≤ 19.8 kN·m.',
    deliverables:[
      'Calculate the reactions and piecewise shear and moment. Show both one-sided values at the point force and the couple.',
      'Compare every candidate for maximum absolute bending and test the criterion. Explain why a search based only on V = 0 could give a wrong decision.',
      'Recalculate the peak with the applied couple removed and all other loads fixed. Verify the final moment at the right support in both configurations.',
    ],
    review:[
      {text:'The ramp supplies 18 kN at x = 4 m. Taking moments about the pin gives 6R = 18(4) + 6(2) + 8 in kN·m, so the roller carries 15⅓ kN upward. The pin carries 8⅔ kN upward and no horizontal force. For each expression below, include the bracketed correction only after its station. Use x in meters, V in kN and M in kN·m.',math:String.raw`\begin{aligned}V&=26/3-x^2/2-[6]_{x>2}\\M&=26x/3-x^3/6-[6(x-2)]_{x>2}+[8]_{x>4}\end{aligned}`},
      {text:'At x = 2 m, shear changes from +6⅔ to +⅔ kN while moment stays at +16 kN·m. At x = 4 m, shear is −5⅓ kN on both sides while moment jumps from +12 to +20 kN·m.'},
      {text:'Shear remains positive up to x = 2 m. Beyond that station the equation 8/3 − x²/2 = 0 gives x = √(16/3) m, or about 2.3094 m. This smooth local maximum is only 16.1056 kN·m. The right limit at the device governs at 20 kN·m, exceeding the criterion by 0.20 kN·m. All smooth portions are monotone between these candidates. Substitution at x = 6 gives zero moment.'},
      {text:'Without the couple the left reaction rises to 10 kN and the right falls to 14 kN. Beyond the point load the revised shear is 4 − x²/2. It falls through zero at √8 m, so this is the only maximum. Substitution in M = 4x − x³/6 + 12 gives 19.5425 kN·m, now within the criterion. The final moment is 60 − 36 − 24 = 0 kN·m.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 8.5, Relations between Loading, Shear and Moment',url:'https://engineeringstatics.org/VM_relations.html',lookFor:'Check the signs of the two differential relations against the short-element equilibrium.'},
    {title:'Engineering Statics, 8.8, Integration Method',url:'https://engineeringstatics.org/integration_method.html',lookFor:'Follow the constants of integration across segments and point actions.'},
  ],
} satisfies Week
