import figures from '../figures/robotics/07'
import type {Week} from '../types'

export default {
  figures,
  id:'07', title:'Numerical inverse kinematics and redundancy',
  question:'A numerical inverse solver stops taking useful steps even though the target error is large. Is the target unreachable?',
  goals:['Build a local joint update from the task residual.','Use a damped solution near a weak direction and quantify its tracking cost.','Exploit a null space without losing sight of joint limits or finite-step error.'],
  needs:['Jacobian columns and rank','Least squares and matrix inverse','Linear approximation of a nonlinear map'],
  onPaper: {
    after:"Use redundant coordinates deliberately",
    title:"A tangent step on a circular track",
    ask:"Can two orthogonal slides hold a probe 101.0 ± 0.5 mm from a datum throughout a move? Start at (101, 0) mm and raise y to 20 mm. Try a single step in the initial null direction. Then correct the endpoint to the nearest point with that y and radius exactly 101 mm. Does straight interpolation to the corrected endpoint suffice? Use exact geometry.",
    steps:[
      {text:"The task is radius. At the start its derivative with respect to x is one and with respect to y is zero. A pure y step has zero predicted radial change but moves the probe too far out.",
        math:"r(101,20)=\\sqrt{101^2+20^2}\\approx102.96\\ \\mathrm{mm}"},
      {text:"Keeping y = 20 mm leaves two possible x coordinates. Choose the near branch, a 2 mm inward correction.",
        math:"x=\\sqrt{101^2-20^2}=99\\ \\mathrm{mm}"},
      {text:"The straight chord passes through (100, 10) mm. Compare squared radii before rounding. Even the corrected endpoints allow a small inward violation.",
        math:"100^2+10^2=10100<100.5^2=10100.25\\quad(\\mathrm{mm^2})"},
    ],
    verify:"A circular command x = √(101² − y²) for 0 ≤ y ≤ 20 mm keeps x² + y² fixed. Its initial derivative dx/dy is zero. Its changing slope then preserves the radius.",
  },
  sections:[
    {title:'Solve a local problem, then check the actual pose',steps:[
        {text:'For a point target xᵈ and current configuration q, compute error e = xᵈ − f(q). The first-order approximation suggests a joint increment whose predicted task effect is e.',math:String.raw`f(q+\Delta q)\approx f(q)+J(q)\Delta q,\qquad J(q)\Delta q\approx e`},
        {text:'For a nonsingular square Jacobian solve the linear system. For a nonsquare system, the Moore–Penrose pseudoinverse gives a least-squares solution of minimum Euclidean norm. Choose scaling deliberately when coordinates or tolerances differ. A metre and a radian should not acquire arbitrary relative importance from the chosen length unit.'},
        {text:'Apply a bounded step, recompute the actual pose and check progress. For planar orientation use a signed angle difference consistent with the permitted winding. In three dimensions a relative rotation or rigid-motion error can provide local coordinates for the update.'},
        {text:'Terminate successfully on verified task tolerances and feasible joint values. A small step with large residual indicates stagnation. Possible explanations include a singular initial pose, a local minimum, an active limit or an unreachable target.'},
      ]},
    {title:'Regularize weak directions',steps:[
        {text:'Along a singular direction with positive gain σ, the undamped inverse multiplies the error by 1/σ. With σ = 0 the task component cannot be changed by the local model. The pseudoinverse assigns zero motion in that direction. When that gain is small, a tiny task error can command a very large joint change. Damped least squares penalizes motion in addition to residual error.',math:String.raw`\min_d\ \|Jd-e\|^2+\lambda^2\|d\|^2,\qquad (J^TJ+\lambda^2I)d=J^Te`},
        {text:'Here λ is positive and has the units of a Jacobian gain in the selected metric. For one direction minimize (σd − e)² + λ²d². Setting its derivative to zero gives an update gain of σ/(σ² + λ²). Since (σ − λ)² ≥ 0, the gain is at most 1/(2λ), attained at σ = λ. Damping caps the amplification but generally leaves a residual, even when an exact linear step exists.'},
        {text:'Suppose two slide increments a and b in millimeters produce the output (a + b, b). The target is (6, 4) mm. Require |a| ≤ 1 and |b| ≤ 5. The exact solution (2, 4) is infeasible. Clipping a to 1 leaves squared residual 1 mm².',math:String.raw`(6-a-b)^2+(4-b)^2=2(b-5+a/2)^2+\frac{(2-a)^2}{2}`},
        {text:'Over the allowed a range, the last term is at least 0.5. At a = 1, b = 4.5 the first term vanishes, attaining that lower bound. The correct constrained step can therefore move a joint that was already inside its limit.'},
        {text:'A penalty on step size cannot guarantee hard joint limits. A constrained local solve can impose feasible step bounds directly. Recheck collisions and nonlinear constraints after taking any finite step.'},
      ]},
    {title:'Use redundant coordinates deliberately',steps:[
        {text:'With more joint coordinates than independent tasks, a family of increments can give the same first-order output. The product J⁺J projects a joint increment onto the row space of J. Subtracting that projection leaves the orthogonal component in the null space. The projector onto these invisible directions is I − J⁺J.',math:String.raw`d=J^+e+(I-J^+J)z,\qquad J(I-J^+J)=0`},
        {text:'A secondary vector z can favor a central posture or increase measured clearance. A damped approximation substituted into this formula generally fails to annihilate J exactly. Test the primary motion after adding the secondary change. Changing the metric can also change the minimum. Suppose slide increments a and b must satisfy a + 3b = 12 mm. To minimize a² + 9b², regard a and 3b as two contributions with fixed sum. Equal contributions give a = 6 mm and b = 2 mm. Minimizing a² + b² instead gives a = 1.2 mm and b = 3.6 mm. Both satisfy the same task.'},
        {text:'Even an exact null-space motion is instantaneous. On a curved task manifold the finite step can drift off target. Reproject by solving again and check the physical path between successive accepted configurations.'},
      ]},
  ],
  worked:[
    {title:'Quantify a damped update',prompt:'A weak task direction has gain 0.020 m/rad and position error +0.004 m. Compare an exact scalar inverse with damping λ = 0.040 m/rad.',
      steps:[
        {text:'The direct increment is 0.004/0.020 = 0.20 rad.'},
        {text:'The damped increment is 0.020(0.004)/(0.020² + 0.040²) = 0.040 rad.'},
        {text:'Predicted improvement is only 0.020(0.040) = 0.0008 m. Residual remains 0.0032 m.'},
      ],check:'Damping improves step size at the cost of immediate progress. A strict 0.03 rad motion bound would still require an explicit limit.'},
    {title:'Split a redundant command',prompt:'Two aligned independent slides have x = q₁ + 2q₂. A desired incremental output is 10 mm. Find a minimum-norm step and another step that leaves the second slide fixed.',
      steps:[
        {text:'The row is (1,2). For minimum Euclidean norm use the transpose divided by the squared row length, giving (2,4) mm.'},
        {text:'The vector (2,−1) lies in the null space. Adding four times it gives (10,0) mm.'},
        {text:'Predict which steps below preserve the target and compare the squared joint travel.',program:{source:String.raw`for h in [0, 4]:
    a, b = 2+2*h, 4-h
    print_value = (a+2*b, a*a+b*b)
    if h == 0:
        first = print_value
print(first, print_value)`,output:'(10, 20) (10, 100)',explain:'Both steps achieve a 10 mm task change. Their squared joint distances are 20 and 100 square millimetres.'}},
      ],check:'Both satisfy the required 10 mm output. The second step is longer, but it avoids moving a potentially travel-limited slide.'},
    {
      title:"When the least-squares fit misses an achievable tolerance",
      prompt:"One actuator turns a fixture by d radians and advances a marker by 200d mm. The desired advance is 2.20 ± 0.80 mm and the desired turn is 5.50 ± 2.00 mrad. With exact linear kinematics, a solver minimizes the sum of squared errors divided by their respective squared tolerances. Does its solution satisfy both specifications? Is any feasible setting available?",
      steps:[
        {text:"Express the turn command as x in milliradians. The advance is 0.200x mm, so its target in the common coordinate is 11 ± 4 mrad.",math:"C(x)=\\left(\\frac{x-11}{4}\\right)^2+\\left(\\frac{x-5.5}{2}\\right)^2"},
        {text:"The positive quadratic has a unique minimum. Differentiate and set the slope to zero.",math:"(x-11)+4(x-5.5)=0\\quad\\Rightarrow\\quad x=6.60\\ \\mathrm{mrad}"},
        {text:"That command gives an advance of 1.32 mm. Its signed error is −0.88 mm, outside the allowed band. A lower total cost need not satisfy a separate limit on each error."},
        {text:"The first bound allows 7 to 15 mrad. The second allows 3.5 to 7.5 mrad. Their overlap, 7 to 7.5 mrad, gives the entire feasible interval."},
      ],
      check:"At 7.20 mrad the advance is 1.44 mm. The two errors are −0.76 mm and +1.70 mrad, both acceptable. Use the limits as constraints if each must hold separately.",
    },
  ],
  practice:[
    {kind:'number',label:'Linearized joint increment',unit:'rad',value:0.03,abs:0.00005,slips:[
        {value:0.015,feedback:'This is the task residual in metres. Divide by the derivative in metres per radian.'},
      ],prompt:'A one-axis task uses x = 0.5 sin q in metres. At q = 0 the target x is 0.015 m. Find the first Newton increment.',hint:'Evaluate both the present position and the derivative at zero.',
      solution:[
        {text:'The target error is 0.015 m and derivative is 0.5 cos 0 = 0.5 m/rad.'},
        {text:'The first increment is 0.015/0.5 = 0.030 rad.'},
      ],check:'Substitution gives about 0.014998 m, showing the small higher-order error of the linear approximation.'},
    {kind:'choice',correct:2,options:[
        {text:'Reject the target as beyond radial reach.',feedback:'A bent configuration could shorten reach even though the current Jacobian lacks a horizontal direction.'},
        {text:'Raise the maximum step at the same exact posture.',feedback:'A larger cap cannot change a zero projected step.'},
        {text:'Recompute from an admissible bent posture.',feedback:'The initial straight-arm Jacobian cannot produce horizontal motion to first order.'},
      ],prompt:'A two-link arm starts perfectly straight along +x and is commanded to shorten its reach slightly at the same y. A pseudoinverse iteration returns zero step. What should be checked first?',hint:'Identify whether the requested displacement lies in the instantaneous column space.',
      solution:[
        {text:'At full extension the requested radial error is perpendicular to the available tangential velocities.'},
        {text:'The pseudoinverse gives zero for that component. A small feasible bend changes the Jacobian and can reveal a route to the target.'},
      ],check:'Always verify the final pose and path. A single failed local iteration cannot prove global infeasibility.'},
    {kind:'number',label:'Damped movement',unit:'mm',value:3,abs:0.005,slips:[
        {value:6,feedback:'This is the undamped update. Damping adds a squared penalty to the denominator.'},
      ],prompt:'In a scaled one-axis slide, task change equals 0.5 times joint movement. For a 3 mm task residual and λ = 0.50 in the same dimensionless gain units, compute the damped squared-error update.',hint:'Use the scalar equation (σ² + λ²)d = σe.',
      solution:[
        {text:'The numerator is 0.5(3) = 1.5 mm and the denominator is 0.25 + 0.25 = 0.50.'},
        {text:'The damped update is 3.0 mm.'},
      ],check:'Its predicted task change is 1.5 mm. Half the original residual remains after this linear step.'},
    {kind:'number',label:'Second slide increment',unit:'mm',value:-3,abs:0.005,slips:[
        {value:3,feedback:'The two primary contributions must cancel. Both positive would reinforce the change.'},
      ],prompt:'A primary task is x = 2q₁ + 3q₂. A secondary motion must leave x unchanged while q₁ increases by 4.5 mm. Find the required q₂ increment.',hint:'The scalar product of the task row and a null-space movement is zero.',
      solution:[
        {text:'The first slide contributes 2(4.5) = 9 mm to the output.'},
        {text:'To cancel it, 3Δq₂ = −9 mm, so Δq₂ = −3 mm.'},
      ],check:'The output change is exactly zero here because this task is linear over the full movement.'},
  ],
  assignment:{title:'Compare three choices near a weak direction',brief:'A local Jacobian in orthogonal coordinates has diagonal gains 0.40 and 0.020 m/rad. Desired corrections are +8 and +4 mm. Each joint increment must stay within ±0.080 rad. Compare an undamped inverse, a damped step with λ = 0.040 m/rad, and an undamped least-squares step subject to the bounds. Treat this as one local linear problem.',
    deliverables:['Compute each joint increment and its predicted residual vector.','Rank feasible results by residual norm and discuss when damping remains useful.','Explain how to integrate the chosen update in a nonlinear solver and what to report if the next pose violates a constraint.'],
    review:[
        {text:'The direct step is (0.020,0.200) rad. It leaves zero predicted residual but exceeds the second bound by 0.120 rad. The damped step is about (0.019802,0.040) rad, leaving about (0.0792,3.2) mm residual.'},
        {text:'With a diagonal map the constrained undamped problem separates. Keep the first joint at 0.020 rad and cap the second at 0.080 rad. The residual is (0,2.4) mm.'},
        {text:'The bounded step leaves a 2.400 mm residual norm, compared with about 3.201 mm for the damped step. This ranking describes just the local one-step objective. Damping can defend against excessive motion from noisy weak directions. Componentwise clipping is generally insufficient for a coupled Jacobian.'},
        {text:'Recompute forward kinematics, accepted task error and clearance after the step. Reject an infeasible trial and tighten the step or revise the constrained solve. Report the last feasible pose, residual and active constraints if progress stalls.'},
      ]},
  readings:[
    {title:'Northwestern, Modern Robotics, numerical inverse kinematics',url:'https://modernrobotics.northwestern.edu/nu-gm-book-resource/6-2-numerical-inverse-kinematics-part-1-of-2/',lookFor:'Follow how a local inverse update uses the current configuration and residual.'},
    {title:'Buss and Kim, damped least squares for inverse kinematics',url:'https://mathweb.ucsd.edu/~sbuss/ResearchWeb/ikmethods/SdlsPaper.pdf',lookFor:'Compare inversion gains along strong and weak singular directions.'},
    {title:'MIT Robotic Manipulation, constrained differential inverse kinematics',url:'https://manipulation.csail.mit.edu/pick.html',lookFor:'Examine a differential inverse solve with explicit constraints.'},
  ],
} satisfies Week
