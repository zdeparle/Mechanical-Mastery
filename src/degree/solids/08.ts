import figures from '../figures/solids/08'
import type {Week} from '../types'

export default {
  figures,
  id:'08', title:'Beam curvature, slope and deflection',
  question:'A gauge under a load shows acceptable sag. Could another point on the same beam exceed the travel limit?',
  goals:['Integrate a bending diagram with a consistent curvature sign.','Apply support and continuity conditions to a piecewise beam.','Locate an extreme displacement independently of the peak moment.'],
  needs:['Moments from free bodies','Integration with constants','Flexural rigidity and its units'],workshop:'06-03',
  onPaper: {
    after:"Search for the quantity actually limited",
    title:"A hinge that moves with the end of a cantilever",
    ask:"Beam AB is clamped at A, extends 1 m right and has EI = 20,000 N·m². An ideal internal pin at B joins it to beam BC, extending another 2 m right to a roller at C. On BC, EI = 40,000 N·m² and a central point load of 600 N acts downward. Both beams start level. Neglect weight, axial and shear deformation. With small slopes, locate the lowest point and find the slopes immediately on both sides of B. Use upward displacement and x increasing right.",
    steps:[
      {text:"Isolate BC. Symmetry of its force arms gives 300 N upward at both ends. The pin loads AB downward by 300 N with no end moment. Integrate the cantilever moment −300(1 − x) in SI with zero displacement and slope at A.",
        math:"v_B=-\\frac{300(1)^3}{3(20000)}=-0.005\\ \\mathrm m,\\qquad\\theta_{B^-}=-\\frac{300(1)^2}{2(20000)}=-0.0075\\ \\mathrm{rad}"},
      {text:"On BC the bending displacement relative to its chord is symmetric. The midpoint tangent therefore equals the chord slope, 0.005/2. From B to midspan the slope increases by the area of the triangular moment diagram divided by EI. Subtract that change to recover the slope at B.",
        math:"\\theta_{B^+}=0.005/2-\\frac{300(1)}{2(40000)}=-0.00125\\ \\mathrm{rad}"},
      {text:"Measure s in meters from B. Up to the load, integrate the moment 300s using the hinge height and right-hand slope. The stationary point lies inside this segment.",
        math:"v=-0.005-0.00125s+0.00125s^3,\\qquad v'=0\\ \\Rightarrow\\ s=1/\\sqrt3"},
      {text:"AB descends all the way to the pin. On BC the nonnegative moment makes slope increase throughout, so this stationary point is the global low point, about 0.577 m right of B and 5.481 mm below the original line."},
    ],
    verify:"At s = 1 m the loaded midpoint is 5 mm below the original line, level with B. The low point lies between them. The pin keeps both beam ends at the same height while permitting their different slopes.",
  },
  sections:[
    {title:'Turn a moment diagram into a shape',steps:[
      {text:'Take x to the right, displacement v positive upward and moment positive when it compresses the top. For small slopes the section rotation θ is approximately dv/dx in radians. Its derivative with respect to x approximates curvature. A positive moment gives a concave-up curve even where displacement is negative.',math:String.raw`\theta\simeq v',\qquad v''=\frac{M(x)}{E(x)I(x)}`},
      {text:'Integrate the curvature to get the change in angle. A second integration gives displacement relative to the initial tangent. A small change of angle far from the observation point has a long lever arm and can contribute substantially to displacement.',math:String.raw`v(x)=v(0)+\theta(0)x+\int_0^x(x-s)\frac{M(s)}{E(s)I(s)}\,ds`},
      {text:'Use force and length units consistently. In N and mm, EI is in N·mm² and M/EI in inverse mm. A short or deep beam may have significant shear deformation. A large change of angle calls for a geometric model beyond this small-slope approximation.'},
    ]},
    {title:'Make the constants satisfy the supports',steps:[
      {text:'A fixed end with no settlement imposes zero displacement and rotation. A simple end support imposes the specified displacement and permits rotation. At a free end, apply the actual force and couple to find the end shear and moment. Free motion supplies no prescribed displacement.'},
      {text:'Across an intact section with a point force, displacement and rotation remain continuous. The shear jumps and the moment remains continuous. A point couple can jump the moment. A step in EI changes curvature if the moment is continuous and nonzero. At a point of zero moment, both one-sided curvatures vanish for finite positive rigidities.'},
      {text:'For an ideal internal hinge without an imposed hinge couple the transmitted moment vanishes. The two sides meet at a common displacement but may rotate differently. Imposing equal slopes there would accidentally add a restraint.'},
    ]},
    {title:'Where does a beam with a stiffness step sag most?',steps:[
      {text:'A 1.50 m beam on level simple supports carries equal and opposite end couples giving a constant +120 N·m bending moment. The left 0.50 m has EI = 40000 N·m². The remaining 1.00 m has EI = 20000 N·m². The joint is rigid. Use upward displacement v and small slopes.'},
      {text:'Curvature steps from 0.003 to 0.006 m⁻¹. Its accumulated slope change is continuous. Write θ₀ for the unknown left slope. Multiply each change of slope by the remaining distance to find its contribution to v at the right support. Use meters.',
        math:'\\begin{aligned}0=v(1.50)&=1.50\\theta_0+0.003(0.50)(1.25)\\\\&\\quad+0.006(1.00)(0.50)\\end{aligned}'},
      {text:'The two lever arms, 1.25 and 0.50 m, run from each interval’s midpoint to the right support. Solving gives θ₀ = −0.00325 rad. At the joint the slope has increased to −0.00175 rad. It cannot have crossed zero on that first interval.'},
      {text:'The joint height is −0.00325(0.50) + 0.003(0.50)²/2 = −0.00125 m. Carry this height and the joint slope into the second interval. Let u measure meters to the right of the joint.',
        math:'v=-0.00125-0.00175u+0.003u^2'},
      {text:'Here v′ vanishes at u = 0.2917 m. The low point is about 1.505 mm below the supports, 0.792 m from the left end. Substituting u = 1 recovers the right support height. The bending moment alone never identifies this location.'}
    ]},
    {title:'Search for the quantity actually limited',steps:[
      {text:'A local maximum or minimum of smooth displacement occurs where slope vanishes. Include endpoints and nonsmooth junctions in the search. Maximum bending stress involves moment and local section modulus. A different search is needed for stress.'},
      {text:'For a simply supported beam of span L with a downward point load P at x = a, set b = L − a. From equilibrium the left reaction is Pb/L. For constant rigidity D integrate each moment segment with zero support displacements and matching slopes.',math:String.raw`M(x)=\begin{cases}Pbx/L&x\le a\\Pa(L-x)/L&x\ge a\end{cases}`},
      {text:'On the right, write r = L − x. The second derivative is unchanged by reversing the coordinate, so d²v/dr² = Par/(DL). Integrate twice and use the zero displacement at r = 0. This leaves Par³/(6DL) plus a term linear in r. Match displacement and slope at the force to find that term. Remember that dv/dx = −dv/dr. The left-hand expression follows by reflecting the beam, exchanging a and b and using x for r. Only use a root from the interval where its expression applies.',math:String.raw`v_R=-\frac{Pa\,r}{6DL}(L^2-a^2-r^2),\qquad 0\le r\le b`},
    ]},
  ],
  worked:[
    {title:'Recover a cantilever tip displacement',prompt:'A cantilever of length 0.6 m and EI = 12000 N·m² carries a 300 N downward force at the free end. Use x from the clamp. Find the tip angle and displacement.',steps:[
      {text:'The bending moment is −P(L − x). Integrate once and enforce zero clamp rotation.',math:String.raw`\theta(x)=-\frac{P}{EI}\left(Lx-\frac{x^2}{2}\right)`},
      {text:'Integrate again and use zero clamp displacement. At x = L the angle is −PL²/(2EI) = −0.00450 rad and displacement is −PL³/(3EI) = −0.00180 m.'},
      {text:'The tip has zero moment and zero curvature. It still has the largest displacement magnitude along this beam.'},
    ],check:'The tip movement of 1.80 mm is below the 2.70 mm obtained by multiplying the final slope magnitude by the entire span.'},
    {title:'Place the stiffer half',prompt:'A 1 m cantilever carries a downward 200 N tip load. The first 0.5 m from the clamp has EI = 40000 N·m². The rest has EI = 10000 N·m². Determine the downward tip travel.',steps:[
      {text:'The curvature magnitude is P(L − x)/EI. Another factor of L − x converts it to an increment of tip displacement.',math:String.raw`|v(L)|=200\left[\frac{1-0.5^3}{3(40000)}+\frac{0.5^3}{3(10000)}\right]`},
      {text:'The two contributions are 1.458 and 0.833 mm, giving 2.292 mm in total.'},
      {text:'Swapping the segments puts the flexible part under larger moments. The same integral now gives 6.042 mm.'},
    ],check:'Both arrangements have the same average EI. Averaging rigidity along the span would miss the difference.'},
    {
      title:"Does a zero center reading mean a straight rail?",
      prompt:"A uniform 2.00 m rail rests on level simple supports with axial expansion free. Its depth is 50 mm, EI = 50,000 N·m² and α = 12 μm/(m·K). The top is 10 K warmer than the bottom, with a linear temperature profile through the depth everywhere. Find the downward force at midspan that restores the center to its original elevation. What would a gauge at quarter span read? Assume small slopes, elastic bending and negligible shear deformation and weight. Take upward deflection as positive.",
      steps:[
        {text:"The top wants to be longer by 120 microstrain. With y measured upward, bending strain varies as −yκ. Free thermal curvature is therefore negative.",math:"\\kappa_T=-\\alpha\\Delta T/h=-0.0024\\ \\mathrm{m^{-1}}"},
        {text:"The unloaded thermal shape is a parabola with both ends at zero. Its midpoint rises 1.20 mm. In a simply supported beam a centered force P adds a downward displacement PL³/(48EI) there.",math:"v_T=\\tfrac12\\kappa_T x(x-L),\\qquad P=\\frac{48EI}{L^3}(0.00120)=360\\ \\mathrm N"},
        {text:"For x on the left half, integrate the load curvature Px/(2EI) with zero displacement at the support and zero slope at the center.",math:"v_P=-\\frac{Px}{48EI}(3L^2-4x^2)"},
        {text:"At x = 0.50 m the thermal rise is 0.900 mm and the force produces 0.825 mm of sag. The quarter point stays 0.075 mm above the support line, even though the center gauge reads zero."},
      ],
      check:"At midspan the bending moment is 180 N·m. Its curvature contribution of +0.0036 per meter exceeds the thermal curvature magnitude. The total curvature there is positive, consistent with a local low point between two raised portions.",
    },
  ],
  practice:[
    {kind:'number',prompt:'A 2.0 m span has constant positive moment 120 N·m and constant rigidity 60000 N·m². Find the change in angle from left to right, positive for increasing slope.',label:'Change in slope',unit:'rad',value:.004,abs:.00001,
      hint:'The integral of curvature across the span is the angle difference.',slips:[{value:.002,feedback:'This is the curvature in inverse meters. Integrate across the full 2 m.'}],
      solution:[{text:'Divide moment by rigidity to obtain constant curvature 0.00200 m⁻¹.'},{text:'The angle increases by 0.00200(2.0) = 0.00400 rad.'}],check:'The angle difference is known even without a value for the initial slope.'},
    {kind:'choice',prompt:'A simply supported beam has an intact section at an off-center concentrated downward load. There is no hinge or couple. Which quantity must jump there?',
      options:[{text:'Slope',feedback:'The integral of finite curvature over an interval shrinking to zero vanishes.'},{text:'Shear force',feedback:'The concentrated force enters transverse equilibrium across the short interval.'},{text:'Bending moment',feedback:'The point force has a vanishing arm across the short interval. A point couple would be different.'}],correct:1,
      hint:'Take a free body extending a very small distance to either side of the load.',
      solution:[{text:'The signed shears on the two sides must balance the concentrated force.'},{text:'Its moment over the small interval tends to zero. The moment and rotation remain continuous.'}],check:'A jump in shear is consistent with a corner in the moment diagram.'},
    {kind:'number',prompt:'A uniform cantilever with EI = 20 kN·m² and length 0.80 m carries a 150 N downward tip load. With upward positive, compute the signed tip displacement.',label:'Tip displacement',unit:'mm',value:-1.28,abs:.002,
      hint:'Convert the rigidity to N·m². The integral of (L − x)² from the clamp to the tip is L³/3.',slips:[{value:1.28,feedback:'The magnitude matches the travel. The requested displacement is negative on the upward axis.'}],
      solution:[{text:'The signed displacement is −150(0.8³)/(3 × 20000) m.'},{text:'The result is −0.00128 m, or −1.28 mm.'}],check:'Doubling this span with unchanged load and rigidity would multiply travel by eight.'},
    {kind:'number',prompt:'A uniform simply supported span of 2 m has a downward force at a = 0.50 m from the left support. Find x from the left at maximum sag. Use r = 2 − x in the right-hand solution.',label:'Peak location',unit:'m',value:.881966,abs:.001,
      hint:'Differentiate r(L² − a² − r²) with respect to r. Check the resulting root against the right segment.',slips:[{value:1.118034,feedback:'This is the distance from the right support. Report x from the left.'}],
      solution:[{text:'The stationary point satisfies 3r² = 4 − 0.25. The positive root r = 1.118 m is inside the right segment.'},{text:'Subtract from 2 m to obtain x = 0.882 m. Positive interior curvature makes this the unique minimum of v.'}],check:'The maximum sag lies between the load and midspan. The largest moment is under the load.'},
  ],
  assignment:{title:'Decide where to put the displacement probe',brief:'A 1.20 m rail is simply supported at its ends. It carries a static 1200 N downward force at x = 0.40 m. Uniform EI is 25000 N·m². A guide permits at most 1.45 mm downward motion anywhere. Ignore rail weight, shear deformation and support movement.',
    deliverables:['Write the moment diagram and integrate or derive the displacement on each segment. Verify both end displacements and the slope match under the load.','Compare sag directly below the force with the largest sag and its location. Decide whether a probe at the force would detect the violation if one exists.','Find the minimum revised rigidity for this model, then identify an independent measurement that would test a neglected effect.'],
    review:[
      {text:'The reactions are 800 and 400 N. Moments in N·m are 800x and 400(1.2 − x) with x in m. From the left, v = 800x³/(6EI) − 0.00426667x in m. On the right, v = −(400/6EI)r(1.28 − r²) with r = 1.2 − x. This vanishes at r = 0. Differentiating with respect to x gives v′ = (400/6EI)(1.28 − 3r²).'},
      {text:'Both branches give v = −1.3653 mm and slope −0.0017067 rad at x = 0.40 m. Both supports have zero displacement.'},
      {text:'The stationary point is at r = 0.6532 m or x = 0.5468 m. Maximum sag is 1.4864 mm. The probe under the load would pass a rail that misses the stated limit.'},
      {text:'Sag scales inversely with uniform EI. Multiply the original EI by the ratio of the unrounded peak sag to 1.45 mm. The lower bound is about 25627.36 N·m². If specifying whole units, use at least 25628 N·m². Measuring each support against an independent frame would test for settlement.'},
    ]},
  readings:[
    {title:'MIT 2.001, moment and curvature',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec19/',lookFor:'Identify the curvature sign produced by a positive sagging moment.'},
    {title:'MIT 3.11, beam displacements',url:'https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_bdisp/',lookFor:'Follow the integration constants through a change in the applied loading.'},
  ],
} satisfies Week
