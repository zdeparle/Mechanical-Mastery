import figures from '../figures/fea/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Nonlinear equilibrium and contact',
  question:'A gap has just closed. Why did the solver predict penetration, and which checks distinguish a numerical approximation from a physical compliance?',
  goals:['Form the residual and consistent tangent for a nonlinear equilibrium equation.','Apply unilateral contact conditions and compare active-set and penalty solutions.','Distinguish iteration, load-step and mesh errors in an analysis record.'],
  needs:['Newton’s method for roots','Piecewise functions','Equilibrium and elastic stiffness'],
  workshop:'05-03',
  onPaper: {
    after:"Enforce a contact that can only push",
    title:"Separate pad compression from penetration",
    ask:"How far should the slider move when numerical penetration vanishes? A 100 N/mm spring resists travel u from zero. After 0.30 mm a physical linear pad engages. Its unknown stiffness acts in series with a numerical penalty of 400 N/mm. A static run gives u = 0.40 mm under +60 N. Treat the run as exact, with no other forces.",
    steps:[
      {text:"The pad and penalty transmit the same contact force. The original spring still resists motion in parallel with this path once the gap closes.",
        math:"R=60-100(0.40)=20\\ \\mathrm N"},
      {text:"Subtract artificial penetration from the total travel beyond the gap. The remainder is physical pad compression.",
        math:"\\begin{aligned}d_{\\rm pen}&=20/400=0.05\\ \\mathrm{mm}\\\\d_{\\rm pad}&=0.40-0.30-0.05=0.05\\ \\mathrm{mm}\\\\k_{\\rm pad}&=20/0.05=400\\ \\mathrm{N/mm}\\end{aligned}"},
      {text:"Remove the penalty compliance and solve equilibrium again. Subtracting 0.05 mm from the old position alone would keep the wrong load split.",
        math:"100u+400(u-0.30)=60\\quad\\Rightarrow\\quad u=0.36\\ \\mathrm{mm}"},
    ],
    verify:"The spring now carries 36 N and the compressed pad carries 24 N. Both add to 60 N. Simply setting u = 0.35 mm would leave 5 N unbalanced.",
  },
  sections:[
    {title:'Solve for equilibrium after the state changes',steps:[
        {text:'Contact changes the set of available force paths. Large displacement changes geometry. Plasticity can change material response and retain history. For any of these, a single constant matrix may fail to describe the full loading process.'},
        {text:'At a given load step define a residual as internal resisting force minus applied force. A Newton correction uses the local derivative of that residual, the tangent. For displacement-dependent applied loads, their derivative also belongs in the tangent.',math:String.raw`r(u)=F_{\rm int}(u)-F_{\rm ext}(u),\qquad K_T(u_i)\Delta u_i=-r(u_i),\qquad u_{i+1}=u_i+\Delta u_i`},
        {text:'A tangent describes the rate of change around the current point, while the secant from the origin describes the ratio of total force to displacement. For a nonlinear law these can differ substantially. An incorrect tangent can slow or prevent convergence even if the intended root is unchanged.'},
        {text:'Check the residual in force units as well as change of displacement or incremental work. A tiny step alone can indicate excessive artificial stiffness or a failed search. For a material with memory, hold the last converged state until the new increment satisfies the update and equilibrium checks.'},
      ]},
    {title:'Enforce a contact that can only push',steps:[
        {text:'Take displacement u positive toward a stop at u = g. The remaining separation is g − u. Let R be the magnitude of contact reaction opposing motion. For frictionless rigid contact the admissible states satisfy the following conditions.',math:String.raw`g-u\ge0,\quad R\ge0,\quad R(g-u)=0`},
        {text:'Try a free solution with R = 0 and check the gap. If it penetrates the stop, impose u = g and solve for the required reaction. If that reaction would pull the body toward the stop, the assumed closed state cannot hold.'},
        {text:'A penalty method replaces the rigid constraint by a stiff numerical spring in the penetrated state. Its reaction is zero up to closure and positive thereafter. For a deformable support of rate k and a penalty rate kₚ, equilibrium is piecewise linear.',math:String.raw`ku+k_p\max(0,u-g)=P`},
        {text:'Finite penetration is part of this approximation. Increasing kₚ reduces it but can worsen conditioning in a large system. A physical compliant pad has its own measured law and may legitimately compress. Keep its deformation separate from an artificial penetration allowance.'},
      ]},
    {title:'Record three independent sensitivities',steps:[
        {text:'Iteration tolerance controls how closely the discrete equations are balanced at the current increment. Reducing load increments can help resolve changing contact sets, multiple branches or irreversible material evolution. Refining the mesh tests spatial resolution of the contact region.'},
        {text:'Run separate changes. At fixed mesh, first reduce the increment while holding the residual tolerance fixed. Then repeat the original increments with a tighter tolerance. For penalty contact, also vary the penalty and record penetration, force and numerical conditioning. Then refine the surfaces under a consistent contact formulation.'},
        {text:'Start at u = 1 mm and predict two Newton iterates for the spring law F = 10u + u³, with u in mm and F in N. The applied force is 24 N. This example updates the derivative each time.',program:{source:String.raw`u = 1.0
for _ in range(2):
    residual = 10*u + u**3 - 24
    u -= residual / (10 + 3*u**2)
print(round(u, 4))`,output:'1.8182',explain:'The first step reaches 2.0. The second corrects a positive force residual by subtracting 4/22 mm.'}},
      ]},
  ],
  worked:[
    {title:'Take a Newton correction',prompt:'For a spring F = 20u + 5u² in N with u in mm, find the first two corrections from u = 1 mm at P = 60 N. Restrict the model to u ≥ 0.',
      steps:[
        {text:'Initial residual is 25 − 60 = −35 N and tangent is 20 + 10(1) = 30 N/mm. The next displacement is 1 + 35/30 ≈ 2.1667 mm.'},
        {text:'Recompute the residual of about +6.806 N and a tangent of 41.667 N/mm. The correction is about −0.1633 mm, giving 2.0033 mm.'},
        {text:'The exact positive solution is 2 mm. The other mathematical root, −6 mm, lies outside the stated model.'},
      ],check:'Substitution of 2.0033 mm leaves roughly 0.13 N residual. Set an acceptance tolerance before ending iteration.'},
    {title:'Measure the penalty error',prompt:'A 100 N/mm support moves toward a rigid stop at 0.50 mm under a positive 80 N force. Compare exact contact with a 900 N/mm numerical penalty.',
      steps:[
        {text:'Without the stop the displacement would be 0.80 mm. Rigid contact instead limits it to 0.50 mm, with a 30 N opposing reaction.'},
        {text:'For the penalty model solve 100u + 900(u − 0.50) = 80. The result is 0.530 mm and the penalty reaction is 27 N.'},
        {text:'The artificial penetration is 0.030 mm. Support force grows by 3 N, exactly the shortfall in the contact reaction.'},
      ],check:'Both formulations can balance to machine precision. Force residual alone cannot prove that the geometric constraint is accurate.'},
    {
      title:"A solver that quits before contact",
      prompt:"A simulated slider moves toward a rigid stop at u = 2.20 mm. Its restoring spring resists with 100u N, while a controller applies 50 + 80u N, with u in mm. Starting at zero, a solver divides the negative free residual by 100 N/mm at each iteration. It stops when a displacement increment is smaller than 0.100 mm. Will it detect contact? Find the equilibrium using the consistent tangent and an exact stop.",
      steps:[
        {text:"Subtract the displacement-dependent applied force from the internal resistance. The derivative of the residual is only 20 N/mm. The unrestricted solution lies beyond the stop.",math:"r=20u-50,\\qquad u_{\\rm free}=2.50\\ \\mathrm{mm}"},
        {text:"With the oversized iteration stiffness, each update advances just one fifth of the remaining free-solution error.",math:"u_{j+1}=0.8u_j+0.5,\\qquad u_j=2.50(1-0.8^j)\\quad(\\mathrm{mm})"},
        {text:"The ninth increment is 0.08389 mm, the first below the stopping tolerance. The iterate is about 2.16446 mm, still short of contact. The free residual is roughly −6.711 N."},
        {text:"Using the true tangent gives a free step to 2.50 mm and triggers the contact check. Set u = 2.20 mm. Applied force is 226 N and spring resistance is 220 N. A compressive stop reaction of 6 N closes equilibrium."},
      ],
      check:"Continuing the original iteration once more would give 2.23156 mm and expose the missed constraint. Verify both force balance and the unilateral gap before accepting a small displacement correction.",
    },
  ],
  practice:[
    {kind:'number',label:'First updated displacement',unit:'mm',value:2.5,abs:0.001,slips:[
        {value:1.5,feedback:'This is the displacement correction. Add it to the current estimate.'},
      ],prompt:'A spring follows F = 10u + 2u² in N for displacement in mm. Starting at u = 1 mm with a constant applied 33 N, calculate the next Newton displacement.',hint:'Evaluate both force and its slope at the current estimate before applying the correction.',
      solution:[
        {text:'Force is 12 N and tangent is 10 + 4(1) = 14 N/mm.'},
        {text:'The increment is (33 − 12)/14 = 1.5 mm, giving u = 2.5 mm.'},
      ],check:'The updated force is 37.5 N. Another correction would be negative.'},
    {kind:'number',label:'Rigid stop reaction',unit:'N',value:45,abs:0.01,slips:[
        {value:90,feedback:'The support still carries part of the force when the stop is engaged.'},
      ],prompt:'A 150 N/mm linear support can move 0.30 mm before hitting a rigid stop. A 90 N force pushes toward it. Find the magnitude of the contact reaction.',hint:'Compare free displacement with available travel, then balance forces at contact.',
      solution:[
        {text:'The free displacement is 90/150 = 0.60 mm, which exceeds the gap.'},
        {text:'At contact the support carries 150(0.30) = 45 N. The stop supplies the remaining 45 N.'},
      ],check:'With an applied force below 45 N the reaction would be zero.'},
    {kind:'choice',correct:0,options:[
        {text:'Numerical convergence can coexist with a failed gap test.',feedback:'The residual measures the equations that were actually assembled.'},
        {text:'The stop compressed physically by 0.12 mm.',feedback:'An artificial penalty is a numerical parameter unless explicitly calibrated as a constitutive law.'},
        {text:'Balanced forces remove the need for a gap test.',feedback:'The analysis plan includes a separate penetration limit that the reported value exceeds.'},
      ],prompt:'A solver reports a small residual in a penalty contact model, yet predicts 0.12 mm penetration where the analysis plan permits 0.01 mm. What is the first conclusion?',hint:'Separate balance of the penalized equations from satisfaction of the original contact constraint.',
      solution:[
        {text:'Review the units and contact settings, then evaluate penetration and force under a controlled penalty change.'},
        {text:'Check conditioning and the sensitivity of local outputs, including surface mesh resolution.'},
      ],check:'A smaller residual tolerance alone generally cannot remove the penetration built into a finite penalty law.'},
    {kind:'number',label:'Required penalty stiffness',unit:'N/mm',value:3900,abs:1,slips:[
        {value:4000,feedback:'This ignores the extra support force developed over the small penetration.'},
      ],prompt:'A 100 N/mm support starts unstretched with a one-sided stop 0.40 mm away. A total force of 60 N pushes toward the stop. Find the minimum linear penalty stiffness limiting penetration to 0.005 mm.',hint:'At the maximum permitted penetration the original support carries force through the full displacement.',
      solution:[
        {text:'At first contact the excess load is 60 − 100(0.40) = 20 N.'},
        {text:'Support and penalty act together over the penetration. Solve (100 + kₚ)(0.005) = 20 for kₚ = 3900 N/mm.'},
      ],check:'The original support supplies 40.5 N and the penalty supplies 19.5 N, totaling 60 N.'},
  ],
  assignment:{title:'Verify loading and release against a unilateral stop',brief:'A support of 200 N/mm carries a slider toward a stop at 0.25 mm. Apply sequential loads 0, 30, 50, 90, 40 and 0 N. Assume linear elasticity, no friction, no inertia and no adhesion. Compare rigid contact with penalty stiffnesses 1800 and 19800 N/mm.',
    deliverables:['Find displacement and reaction at each rigid-contact state. Identify touching with zero pressure separately.','Calculate the largest penetration and contact force error for both penalty values. The numerical criteria are at most 0.003 mm penetration and 1 N force error.','Recover residuals on unloading and explain what a persistent contact reaction at 40 N would suggest.'],
    review:[
        {text:'The rigid displacements are 0, 0.15, 0.25, 0.25, 0.20 and 0 mm. Only 90 N needs a positive stop reaction of 40 N. At 50 N the gap and reaction both vanish.'},
        {text:'At 90 N the excess force beyond closure is 40 N. Penetrations are 40/2000 = 0.020 mm and 40/20000 = 0.002 mm. Penalty forces are 36 and 39.6 N, so only the stiffer choice meets both tests.'},
        {text:'At 40 N the free solution 0.20 mm leaves 0.05 mm clearance. The residual with zero contact reaction is 200(0.20) − 40 = 0 N. Keeping the rigid stop active at 40 N would require R = 40 − 200(0.25) = −10 N. This violates R ≥ 0 even though the force residual could vanish.'},
        {text:'Check for a stale active set or an unintended tied constraint. In the given reversible model the final unloaded displacement and reaction must return to zero.'},
      ]},
  readings:[
    {title:'MIT 2.092, nonlinear solid mechanics',url:'https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec10/',lookFor:'Follow the sequence of tangent evaluation, equilibrium correction and convergence checking.'},
    {title:'FEniCS numerical tours, Hertzian contact with a penalty',url:'https://comet-fenics.readthedocs.io/en/latest/demo/contact/penalty.html',lookFor:'Compare nonpenetration conditions with the effect of a finite contact penalty.'},
  ],
} satisfies Week
