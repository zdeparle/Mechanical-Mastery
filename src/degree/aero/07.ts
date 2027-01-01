import figures from '../figures/aero/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Finite wings and induced drag',
  question:'How does a wing acquire drag from producing lift even if each two-dimensional section is modeled without drag?',
  goals:['Relate spanwise variation of circulation to a trailing wake.','Estimate lift-curve slope and induced drag with a declared loading model.','Compare changes in span, area and loading on a fixed-lift basis.'],
  needs:['Section lift from circulation and the thin airfoil slope.','Small-angle projections and force coefficients.'],workshop:'10-02',
  onPaper: {
    after:"Use a solvable spanwise distribution",
    title:"Does the wing root see the same bending moment?",
    ask:"A wing of full span 4.00 m carries 600 N total upward lift. The elliptical line load on the right half is w(y) = w₀√[1 − (y/s)²], with s the semispan and y measured outboard from the root. Both halves are symmetric. Compare the bending moment magnitude at the right root with uniform lift per span at the same total lift. Which distribution satisfies a simulated balance limit of 270 N·m? Ignore weight and all other loads.",
    steps:[
      {text:"Each half carries 300 N. Use u = y/s and the area of a quarter unit circle to normalize the elliptical distribution.",
        math:"300=w_0s\\int_0^1\\sqrt{1-u^2}\\,du=w_0s\\frac{\\pi}{4}"},
      {text:"Take the first moment about the root. Set s = 2.00 m and use 1 − u² as the integration variable.",
        math:"M_e=w_0s^2\\int_0^1u\\sqrt{1-u^2}\\,du=\\frac{w_0s^2}{3}=\\frac{800}{\\pi}\\ \\mathrm{N\\,m}"},
      {text:"The elliptical load gives about 254.6 N·m and passes. A uniform load places 300 N at the semispan midpoint, producing 300 N·m and missing the limit."},
    ],
    verify:"The effective arm for the ellipse is 4s/(3π), about 0.849 m. It lies inboard of the uniform-load arm of 1.00 m, as expected from the larger lift near the root.",
  },
  sections:[
    s('Continue the vortices into the wake',
      t('A two-dimensional section assumes the same loading indefinitely along the span. On an isolated finite wing the pressure difference tends to zero at a free tip. The bound circulation changes along the span and a trailing sheet of vorticity extends downstream.'),
      t('This wake induces a downward velocity at a positively lifting wing. With downward speed w positive, local relative flow is inclined downward by αi. The section sees less angle than the geometric setting.',String.raw`\alpha_i=\arctan(w/U)\simeq w/U,\qquad \alpha_{\rm eff}=\alpha-\alpha_i`),
      t('The local inviscid lift acts perpendicular to this inclined flow. Its small aft component is the induced drag. Where the induced angle is uniform, the ratio of induced drag to lift is tan αᵢ, approximately αᵢ in radians. Thus a downwash proportional to lift produces an induced drag proportional to lift squared. A downwash change also changes lift, so the velocity and load have to be solved together.')),
    s('Use a solvable spanwise distribution',
      t('Let b be the full span and S the planform area. Define aspect ratio AR = b²/S. Classical lifting-line theory for an unswept, planar wing with elliptical span loading gives uniform induced angle CL/(π AR) in radians. An elliptical distribution describes lift per span. Several planform and twist combinations can approximate it.'),
      t('Assume the section slope a₀ is uniform and the same section zero-lift angle applies along the wing. Take the same geometric incidence at every station for this slope calculation, as on an untwisted elliptical planform. Then the simple uniform downwash model gives the same lift coefficient at every section. Integrating over planform area gives that same value for the wing.',String.raw`C_L=a_0\left(\alpha-\alpha_{L=0}-\frac{C_L}{\pi AR}\right),\qquad a=\frac{a_0}{1+a_0/(\pi AR)}`),
      t('The finite wing has a smaller slope. In the high aspect ratio limit it approaches the section value. Strong sweep, low aspect ratio, large incidence and separated flow call for a different model.')),
    s('Check the drag comparison in dimensional units',
      t('For classical planar loading, define span efficiency e to account for departures from minimum induced drag. Elliptical loading gives e = 1. A nonuniform downwash field requires a lift-weighted integration over the span.',String.raw`C_{D_i}=\frac{C_L^2}{\pi e AR},\qquad D_i=qS C_{D_i}=\frac{L^2}{\pi e q b^2}`),
      t('The second form exposes the fixed-lift comparison. If q, span, lift and e stay fixed, changing planform area alone does not change predicted induced drag. In practice it can change the required angle, loading distribution and profile drag.'),
      t('Span efficiency here applies to lift-induced drag only. A parabolic fit to total measured drag can also include lift-dependent profile losses. A fitted total-drag factor need not describe the lift slope or the actual distribution of circulation.')),
    {title:'Does the drag budget imply an impossible span efficiency?',steps:[
      {text:'A planar wing gives 100 N lift at dynamic pressure 250 Pa and span 2.0 m. Total tare-corrected drag is 5.00 ± 0.10 N. A separate estimate puts all other drag besides induced drag at 2.30 ± 0.05 N. Take these as independent hard bounds. Treat lift, span and pressure as exact.'},
      {text:'Subtract the two drag terms with opposing extreme errors. The possible induced contribution runs from 4.90 − 2.35 = 2.55 N to 5.10 − 2.25 = 2.85 N.',
        math:'D_i\\in[2.55,2.85]\\ \\mathrm N'},
      {text:'Classical planar lifting-line theory gives its smallest induced drag at elliptical loading. Even that value exceeds the entire inferred range.',
        math:'D_{i,\\min}=\\frac{100^2}{\\pi(250)(2.0)^2}\\approx3.18\\ \\mathrm N'},
      {text:'The central readings imply e ≈ 1.18. Check whether the separate loss estimate includes lift-dependent terms already assigned to induced drag. Tunnel wall effects are another possible discrepancy.'}
    ]}
  ],
  worked:[
    ex('Estimate the slope reduction','A straight, elliptically loaded wing has AR = 6 and a₀ = 2π per radian. The angle above zero lift is 4°. Find CL and the effective angle.',[
      t('The slope is 2π/(1 + 2/6) = 1.5π per radian. At 4π/180 rad the wing gives CL ≈ 0.329.'),
      t('The induced angle is CL/(6π) = 1°. The section therefore sees 3° above zero lift.')],
      'At a section slope of 2π the same coefficient follows from 3° in radians.'),
    ex('Reconstruct drag from a balance','A model span is 2.0 m, area 0.50 m², lift 120 N and dynamic pressure 300 Pa. Take e = 0.80. Find induced drag.',[
      t('Aspect ratio is 8 and CL = 120/150 = 0.80. Induced coefficient is 0.80²/(π × 0.80 × 8) ≈ 0.03183.'),
      t('The induced drag estimate is 150 × 0.03183 ≈ 4.775 N.')],
      'The same value follows from 120²/(π × 0.80 × 300 × 2²). A measured total drag also includes profile and support contributions.'),
    ex('Trade span for loading quality','Increase the span by 20% while e drops from 0.90 to 0.75. Keep lift and speed fixed at one density. How much induced drag remains?',[
      t('The new-to-old ratio is (0.90/0.75)/(1.20²) = 0.8333.'),
      t('Induced drag falls by about 16.7%, less than the 30.6% saving at unchanged efficiency.')],
      'The benefit depends on the product e b². Structural loads need a separate check.')
  ],
  practice:[
    num('A rectangular wing has span 2.4 m and chord 0.30 m. Calculate its aspect ratio.','Aspect ratio','',8,.001,'For a rectangle divide span by chord.',[
      t('Area is 0.72 m². Span squared divided by area gives 5.76/0.72 = 8.')],
      'This calculation uses the full span.',[[4,'Using only one half of the span understates the ratio.']]),
    num('A second wing flies at CL = 0.90. Its aspect ratio is 9 and its span efficiency is 0.90. Estimate the induced drag coefficient.','Induced coefficient','',.031830988618379075,.000005,'Square the lift coefficient and divide by π e AR.',[
      t('The square of the lift coefficient is 0.81. Dividing by π × 0.90 × 9 gives 0.031831.')],
      'The coefficient stays positive when the lift direction is reversed in this symmetric model.',[[.02864789,'An elliptical loading with e = 1 would give this result. The measured efficiency is lower.']]),
    decide('A designer adds chord while preserving span, lift, dynamic pressure and span efficiency. What happens to predicted dimensional induced drag?',[
      ['It increases because aspect ratio falls.','The required lift coefficient falls too.'],['It decreases in direct proportion to lift coefficient.','The change in area also affects the reference force and aspect ratio.'],['It stays fixed because L/b, dynamic pressure and span efficiency stay fixed.','The fixed-lift formula contains only lift, pressure, span and efficiency.']],2,'Eliminate both CL and AR from the dimensional drag expression.',[
      t('The mean lift per span L/b stays fixed. Substituting CL = L/(qS) and AR = b²/S gives Dᵢ = (L/b)²/(πeq). The detailed spanwise load can change. Keeping e fixed is a separate assumption.')],
      'State which variables are fixed before making the comparison.'),
    num('For ideal elliptical loading take CL = π²/10 and AR = 6. Using the small-angle lifting-line formula, report the induced angle in degrees.','Induced angle','°',3,.001,'Compute CL/(π AR) in radians first.',[
      t('The induced angle is π/60 rad, which equals 3°.')],
      'The downwash angle reduces the effective incidence.')
  ],
  assignment:assignment('Choose a wing for a tunnel comparison','Two model wings both deliver 90 N at dynamic pressure 250 Pa. Wing A has b = 1.8 m, S = 0.54 m² and e = 0.90. Wing B has b = 2.1 m, S = 0.63 m² and e = 0.75. A separate section study estimates profile drag coefficients of 0.015 and 0.018 on each respective planform. Ignore support and wall effects for this calculation.',
    ['Compute CL, AR, induced drag and profile drag for each.','Decide whether the greater span reduces total drag under these assumptions.','Find the maximum profile coefficient B could have and still match A. Recommend an independent measurement.'],
    [t('A has CL = 2/3 and AR = 6. Its induced drag is 8100/(π × 0.90 × 250 × 1.8²) ≈ 3.537 N and profile drag is 2.025 N. B has CL ≈ 0.5714 and AR = 7. Its induced drag is about 3.118 N and profile drag is 2.835 N.'),
     t('Total drag is about 5.562 N for A and 5.953 N for B. The induced saving of about 0.419 N is smaller than the 0.810 N added profile drag. Choose A under this model.'),
     t('Allow B the difference between A’s total drag and B’s induced drag. Dividing that allowance by 250 × 0.63 gives a limiting profile coefficient near 0.015515. At 0.0155 the modeled advantage of B is only about 0.0024 N. An independent wake survey or tare-corrected drag balance at matched lift could check whether the predicted difference exceeds the measurement uncertainty.')]),
  readings:[reading("Embry-Riddle · Aerodynamics of finite wings","https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/finite-wing-characteristics/",'Relate the span load distribution to the induced velocity field.'),reading("NASA Glenn · Induced drag","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/induced-drag-coefficient/",'Check the definitions of aspect ratio and drag coefficient.'),reading("Embry-Riddle · Lifting line and finite wings","https://eaglepubs.erau.edu/compsimforaero/chapter/d-3/",'Compare a lifting-line approximation with a distributed vortex representation.')]
} satisfies Week
