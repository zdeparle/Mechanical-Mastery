import figures from '../figures/statics/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Internal force and moment at a cut',
  question:'A bracket applies both a force and a couple at a beam station. Which internal loads change across that station?',
  goals:[
    'Expose normal force, shear and moment on a section with a stated sign convention.',
    'Use either retained side of a cut to recover the same signed internal resultants.',
    'Distinguish the one-sided values at a point load, a point couple and a load-intensity change.',
  ],
  needs:['External reactions and moments of distributed loads','Action and reaction across a connection'],
  workshop:'06-01',
  sections:[
    {title:'Replace the removed material by its actions',steps:[
      {text:'A saw cut through a loaded member would change its motion. An analytical cut instead replaces all material on the removed side by the force and couple it exerted before removal. The retained piece must still balance.'},
      {text:'For a straight horizontal member use x right and y up. Keep the left piece. At its right cut face draw positive axial force N to the right, positive shear V downward and positive bending moment M counterclockwise. A positive axial force is tension and a positive bending moment is sagging.'},
      {text:'Keep the right piece instead and reverse all three arrows on its left cut face. The algebraic section values represent the same state. The two physical actions are opposite. Reversing both the arrows and the signs of the reported numbers would reverse them twice.'},
      {text:'Take moments about the chosen point of the cut so N and V have no arm. Use the same reference line on either piece. Shifting the reference by a vector d changes the reported moment by −d × F, where F is the resultant force on that cut face. A shift parallel to F leaves the moment unchanged.'},
    ]},
    {title:'Choose the cheaper free body',steps:[
      {text:'Near a free end, the short end segment often avoids unknown reactions. On a simply supported span either side may require first balancing the entire member. Replace only the distributed load that remains on your chosen side.'},
      {text:'Let Fx, Fy and C denote sums for the retained loads alone, excluding the unknown section actions. Use upward force and counterclockwise moment about the cut as positive in those sums. With the left piece, the three equations read',math:String.raw`N=-F_x,\qquad V=F_y,\qquad M=-C`},
      {text:'For the right piece the section arrows reverse. Each expression changes sign relative to the retained loads.',math:String.raw`N=F_x,\qquad V=-F_y,\qquad M=C`},
      {text:'In a bent frame, resolve the exposed force along and across the local member axis after taking moments. A two-force member with offset geometry can carry bending at a cut even when its two end forces are opposite and collinear.'},
    ]},
    {title:'Why a link with just two end forces can bend',steps:[
      {text:'A light bent link has two end pins at equal height. They pull horizontally outward with 250 N each. At a section 80 mm below their common line, the link runs along the unit tangent t = (0.6, 0.8) toward the right pin. Retain that end. Turn t counterclockwise a quarter turn to get the normal n = (−0.8, 0.6).'},
      {text:'First balance in fixed axes. The pin pulls right, so the cut force is (−250, 0) N. On this retained piece a tensile cut force points opposite t and a positive shear points along n. Project onto those two arrows.',
        math:'\\begin{aligned}N&=(-250,0)\\cdot(-0.6,-0.8)=150\\,\\mathrm N\\\\V&=(-250,0)\\cdot(-0.8,0.6)=200\\,\\mathrm N\\end{aligned}'},
      {text:'The pin force produces a clockwise moment of 250(0.080) = 20 N·m about the cut center. The material at the cut therefore exerts a counterclockwise couple of 20 N·m on this piece. Positive M on the retained right piece points clockwise, so the reported section value is −20 N·m.'},
      {text:'The two projections recover the full force since 150² + 200² = 250². Moving the pin force line through this section center would remove its moment. Removing the shear requires the tangent to be parallel to the load.'}
    ]},
    {title:'A station can have two answers',steps:[
      {text:'At the station a, use a⁻ for an approach from smaller x and a⁺ from larger x. A left-hand cut just before a excludes the concentrated action there. A cut just after includes it. Subtract the two balances.'},
      {text:'For a signed concentrated force (Px, Py) on the reference line and a counterclockwise-positive applied couple Cₐ, the right limit minus the left limit is',math:String.raw`\Delta N=-P_x,\qquad\Delta V=P_y,\qquad\Delta M=-C_a`},
      {text:'For a force applied at a signed height e above the beam reference line, add −ePₓ to the applied couple at that station. The resulting moment jump is −Cₐ + ePₓ. A vertical component at the same x has no lever about that point. A bounded distributed intensity, even one changing abruptly, puts vanishing total force into an interval whose length tends to zero. It cannot produce a finite shear jump by itself.'},
      {text:'A real attachment spreads its load over a finite region. The two one-sided values describe the neighboring beam sections in the concentrated-load model. Neither directly gives the peak stress around a fastener hole.'},
    ]},
  ],
  worked:[
    {title:'Start at the free end',prompt:'A level cantilever carries a 2.00 kN downward tip force and 0.600 kN/m downward along its length. Find N, V and M at a section 1.50 m left of the free tip. Use the stated sagging-positive convention.',steps:[
      {text:'Keep the right piece. Its uniform load is 0.900 kN down, acting 0.750 m right of the cut. The positive section shear on this piece points up.'},
      {text:'Horizontal force is zero. Vertical balance requires V = +2.900 kN. The external loads turn clockwise about the cut.',math:String.raw`M=-2.00(1.50)-0.900(0.750)=-3.675\,\mathrm{kN\,m}`},
      {text:'The negative result means a counterclockwise internal action on the retained right segment. The same signed M gives a clockwise action on the left segment.'},
    ],check:'The tip load alone produces −3.00 kN·m. The distributed load increases the magnitude in the same sense.'},
    {title:'Move an eccentric load to the reference line',prompt:'A horizontal rod ends in a rigid tab. At its tip a 400 N rightward force acts 60 mm above the rod axis. Ignore weight. Find the internal resultants in the rod just left of the tab.',steps:[
      {text:'Use the tab side. A force along positive x at positive y has clockwise moment. Moving it to the axis requires a clockwise couple.',math:String.raw`C=-0.060(400)\,\mathrm{N\,m}=-24.0\,\mathrm{N\,m}`},
      {text:'The right piece has external Fx = 400 N, Fy = 0 and C = −24 N·m. Thus N = +400 N, V = 0 and M = −24 N·m.'},
    ],check:'Moving the actual force down to the axis would preserve tension and remove bending. It would be a different loading.'},
    {
      title:"Can section readings locate a hidden attachment?",
      prompt:"A horizontal boom has two instrumented cuts 1.50 m apart, A on the left and B on the right. For a retained left piece define positive N rightward, V downward and M counterclockwise. The triples (N, V, M) are (0.50, 4.0, 1.0) at A and (1.50, −2.0, 0.40) at B, using kN and kN·m. Between the cuts the only load is one force applied on the boom axis. Recover its components and station. Would the station remain identifiable if the attachment also applied an unknown couple?",
      steps:[
        {text:"Isolate the piece between the cuts. At A this is the right piece, so reverse all three cut actions. At B use the given convention directly."},
        {text:"Write the hidden force as (X, Y), positive right and up. The end forces alone add to (+1, +6) kN.",math:"X=N_A-N_B=-1.00\\ \\mathrm{kN},\\qquad Y=V_B-V_A=-6.00\\ \\mathrm{kN}"},
        {text:"Measure s from A to the right in meters. The axial force has no moment about A. The upward force at B contributes a positive moment.",math:"-1.00+0.40+1.50(2.00)-6s=0\\quad\\Rightarrow\\quad s=0.400\\ \\mathrm m"},
        {text:"An extra counterclockwise couple C would add C to that balance. A load at 0.800 m accompanied by +2.40 kN·m would give the same readings. The two cuts still resolve the force, but the station now needs another observation."},
      ],
      check:"For the force alone, moments about B in kN·m add to −1.00 + 0.40 − 1.50(4) + 1.10(6) = 0. Both stations measured from the two cuts add to 1.50 m.",
    },
  ],
  practice:[
    {kind:'number',label:'Signed shear',unit:'kN',value:-1.4,abs:0.01,
      prompt:'A cut retains the left segment of a beam. Its support pushes 2.60 kN up. A 1.00 kN point force and a uniform 1.50 kN/m over 2.00 m both act downward on this segment. Use positive shear downward on this cut face. Find V.',
      hint:'Add the vertical forces on the retained side, excluding the cut. A negative result means the physical section action points up.',
      slips:[{value:1.4,feedback:'This is the magnitude of the upward section force. The positive shear arrow on the left piece points down.'}],
      solution:[
        {text:'The uniform load contributes 3.00 kN downward. Known vertical forces sum to 2.60 − 1.00 − 3.00 = −1.40 kN.'},
        {text:'With the assumed downward shear arrow, equilibrium is −1.40 − V = 0. Thus V = −1.40 kN.'},
      ],check:'The actual upward shear of 1.40 kN brings total upward force to the required 4.00 kN.'},
    {kind:'number',label:'Moment just to the right',unit:'kN·m',value:3.3,abs:0.01,
      prompt:'Immediately left of a concentrated counterclockwise 1.20 kN·m couple, the sagging-positive bending moment is +4.50 kN·m. No other concentrated action lies there. What is the moment immediately right?',
      hint:'Keep successively longer left pieces. The new applied couple must be balanced by a change in internal moment.',
      slips:[{value:5.7,feedback:'A positive external couple reduces the required counterclockwise internal couple on the left piece.'}],
      solution:[
        {text:'With positive M counterclockwise on the left piece, the new external couple makes the internal moment jump downward by 1.20 kN·m.'},
        {text:'The right limit is 4.50 − 1.20 = 3.30 kN·m.'},
      ],check:'Shear remains continuous at this pure couple. A force balance cannot contain an applied moment.'},
    {kind:'choice',prompt:'A downward line load changes abruptly from 2 to 5 kN/m at an interior station. No point force or couple acts there. Which statement follows in the beam model?',
      options:[
        {text:'Shear drops by 3 kN and moment is continuous.',feedback:'The specified change has force-per-length units. Integrate over a shrinking interval to find its total force.'},
        {text:'Moment jumps while shear remains continuous.',feedback:'A moment jump would require a concentrated moment about the reference line.'},
        {text:'Both are continuous and the shear slope changes.',feedback:'A finite intensity has zero resultant in the limit of a vanishing interval. It still sets the rate of shear change.'},
      ],correct:2,hint:'Compare the load carried by the last 1 mm before the station and the first 1 mm after it. Now shrink both lengths.',
      solution:[
        {text:'Both segment forces tend to zero with interval length. Their moments about the station also vanish.'},
        {text:'The shear slope changes from −2 to −5 kN/m. The force and moment themselves have no finite jump.'},
      ],check:'A concentrated force would retain its magnitude as the interval shrinks and would give a shear jump.'},
    {kind:'number',label:'Signed axial force',unit:'N',value:-250,abs:0.1,
      prompt:'All loads to the right of a section of a horizontal rod are a 450 N leftward force and a 200 N rightward force on its axis. Find the signed section force, tension positive.',
      hint:'On a retained right piece the positive axial arrow points toward the left.',
      slips:[{value:250,feedback:'The right piece needs a rightward force at the cut. That means the neighboring material pushes it.'}],
      solution:[
        {text:'The external force on the right piece is −250 N. With positive N drawn left, the balance is −250 − N = 0.'},
        {text:'The result N = −250 N denotes compression.'},
      ],check:'The actual cut force pushes the right piece away from the left piece, closing horizontal balance.'},
  ],
  assignment:{
    title:'Check both sides of a bolted attachment',
    brief:'A horizontal 2.40 m cantilever is fixed at x = 0. Its downward line load is 0.500 kN/m over the full span. At x = 1.20 m a bracket applies (+0.600, −1.50) kN on the beam axis and a clockwise 0.400 kN·m couple. At x = 2.40 m a rigid tab transmits (−1.00, −0.800) kN at 0.300 m above the axis. Use x right and y up. On a retained left piece take N right, V down and M counterclockwise as positive.',
    deliverables:[
      'Use right pieces to calculate both one-sided triples (N, V, M) at the bracket. Keep the moment from the tip eccentricity.',
      'Independently solve the clamp reactions and verify the left limit from the left piece. Explain all three jumps.',
      'An adjacent connection detail has limits |V| ≤ 2.5 kN and |M| ≤ 1.25 kN·m. Which side meets both section criteria? State what this calculation leaves unknown about the bolts.',
    ],
    review:[
      {text:'The right limit sees 0.600 kN of line load and the tip force. Its horizontal component has a +0.300 kN·m moment about the beam axis reference point at the cut. The vertical component supplies −0.960 kN·m and the distributed load −0.360 kN·m.'},
      {text:'The right triple is (−1.00 kN, +1.40 kN, −1.02 kN·m). Adding the bracket to this right piece gives the left triple (−0.400 kN, +2.90 kN, −1.42 kN·m). The right-minus-left jumps are −0.600 kN, −1.50 kN and +0.400 kN·m.'},
      {text:'The applied forces total (−0.400, −3.50) kN, so the clamp supplies (+0.400, +3.50) kN. The clamp moment in kN·m must balance the line load, bracket and eccentric tip. It is 1.20(1.20) + 1.50(1.20) + 0.400 + 0.800(2.40) − 1.00(0.300) = +5.26. On the left piece, the known moment about the cut is 5.26 − 3.50(1.20) + 0.600(0.600) = +1.42 kN·m. The section moment is its negative. The same left piece gives N = −0.400 kN and V = 3.50 − 0.600 = 2.90 kN, completing the three-component check.'},
      {text:'Only the right side meets both stated criteria. Bolt forces and local bearing stresses need joint geometry, stiffness and a load-sharing model. Averaging the two section values would hide the failing side.'},
    ],
  },
  readings:[
    {title:'Engineering Statics, 8.1, Internal Forces',url:'https://engineeringstatics.org/Chapter_08-internal-forces.html',lookFor:'Connect the forces and moments on a cut surface to the material that has been removed.'},
    {title:'Engineering Statics, 8.2, Sign Conventions',url:'https://engineeringstatics.org/VM_sign_convention.html',lookFor:'Check which way positive shear and bending moment act on each face.'},
    {title:'Engineering Statics, 8.3, Internal Forces at a Point',url:'https://engineeringstatics.org/internal_force_at_point.html',lookFor:'Compare left and right free bodies for a single section.'},
  ],
} satisfies Week
