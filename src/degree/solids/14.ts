import figures from '../figures/solids/14'
import type {Week} from '../types'

export default {
  figures,
  id:'14', title:'Elastic buckling and column limits',
  question:'A slender strut carries little average compression relative to yield. Why can sideways motion still govern the design?',
  goals:['Derive the first pin-ended buckling load as an eigenvalue.','Compare elastic critical loads about both principal axes using actual restraints.','Estimate imperfection amplification and distinguish a stability prediction from an allowable load.'],
  needs:['Bending moment and curvature','Sine solutions of a second-order equation','Principal section axes and radius of gyration'],workshop:'06-04',
  sections:[
    {title:'Find the load that permits a neighboring bent shape',steps:[
      {text:'Consider a perfectly straight, uniform slender member pinned at both ends. Apply a compressive force P along the chord through both pins. A small lateral displacement v creates a bending moment −Pv. Keep this geometric term even while approximating the curvature by the second derivative.'},
      {text:'For constant rigidity, the equation has sine and cosine solutions. Zero displacement at the first pin removes the cosine. The second pin requires zero amplitude or a special relation between load and length.',math:String.raw`EI v''+Pv=0,\qquad v=A\sin(kx),\qquad k=\sqrt{P/(EI)},\qquad A\sin(kL)=0`},
      {text:'For a nontrivial shape kL equals nπ for a positive integer n. The first mode is a single half wave. It has the lowest critical load. Linear theory identifies the mode and load but leaves the magnitude of this perfect-system mode undetermined.',math:String.raw`P_n=\frac{n^2\pi^2 EI}{L^2},\quad n=1,2,\ldots`},
    ]},
    {title:'Check the axis and the end conditions together',steps:[
      {text:'Use an effective length KL when another ideal restraint reproduces the same elastic eigenvalue. In the classical isolated column models K is 1 for pinned ends, 2 for fixed–free, 0.5 for two fixed ends with no sway and about 0.699 for fixed–pinned.'},
      {text:'For each possible bending axis, choose I about that axis and determine the restraint against the associated lateral motion. The axis with smaller I can have better bracing. Compare critical forces directly before declaring the governing mode.',math:String.raw`P_{\rm cr}=\frac{\pi^2EI}{(KL)^2},\quad r_g=\sqrt{\frac IA},\quad \frac{P_{\rm cr}}A=\frac{\pi^2 E}{(KL/r_g)^2}`},
      {text:'The effective slenderness KL divided by the radius of gyration is dimensionless. If the ideal Euler stress exceeds the proportional limit, the elastic model loses its basis before the predicted bifurcation. Local wall buckling, eccentricity, residual stress and frame sway also require separate treatment.'},
    ]},
    {title:'Can a continuous column reach the pin-ended segment load?',steps:[
      {text:'A uniform straight column, pinned at its ends, has two ideal lateral guides at the thirds of its span. In the bending plane considered, each guide holds displacement at zero and leaves rotation free. The column is continuous through both guides. Assume elastic behavior and concentric compression.'},
      {text:'Imagine first adding real hinges at the guides. Each third can then buckle as a separate pin-ended length under the same axial load. Removing the requirement of slope continuity admits more possible motions, so this released system gives a lower bound on the first elastic buckling load.',
        math:'\\frac{\\pi^2EI}{(L/3)^2}=9\\frac{\\pi^2EI}{L^2}'},
      {text:'To show the actual column reaches this bound, test one continuous shape. It vanishes at both guides, its slope agrees on either side of each guide and its end moments vanish.',
        math:'v(x)=a\\sin(3\\pi x/L)'},
      {text:'The second derivative is −(3π/L)²v. Thus the shape satisfies the column equation everywhere at the bound, without a jump requiring a lateral guide force. For L = 3.00 m and EI = 500 N·m² this ideal mode occurs at about 4.93 kN.'},
      {text:'Unequal guide spacing can spoil that matching argument. A flexible guide also allows motion. In either case, assigning a pin-ended length to each segment needs fresh justification.'}
    ]},
    {title:'Introduce a measured initial bow',steps:[
      {text:'Suppose a stress-free pin-ended member already follows v₀ = e sin(πx/L). Its bending moment depends on the change in curvature from that initial shape. The load moment depends on the total position v measured from the chord.',math:String.raw`EI(v''-v_0'')=-Pv`},
      {text:'Substitute v = a sin(πx/L). Each second derivative contributes a factor −(π/L)². Equating the sine coefficients gives Pcr(a − e) = Pa, where Pcr = π²EI/L². Solve for total amplitude a below the first critical load. The additional displacement measured by a gauge zeroed before loading is a − e.',math:String.raw`a=\frac{e}{1-P/P_{\rm cr}},\qquad a-e=\frac{eP}{P_{\rm cr}-P}`},
      {text:'At midspan the bending moment magnitude is P|a|. Add its compressive extreme stress to P/A for a first estimate. The large amplification near the denominator zero warns that small slopes, elastic response or the ideal load path may fail. The singular expression is not a prediction of infinite physical displacement.'},
    ]},
  ],
  worked:[
    {title:'Two axes with different restraint',prompt:'A column has E = 70 GPa. About axis 1, I = 6000 mm⁴ and KL = 500 mm. About axis 2, I = 18000 mm⁴ and KL = 1200 mm. Find the first of these two elastic flexural modes.',steps:[
      {text:'Use E = 70000 N/mm². The first candidate gives π²(70000)(6000)/500² = 16.58 kN.'},
      {text:'The second candidate gives π²(70000)(18000)/1200² = 8.636 kN. The longer effective length outweighs the threefold inertia advantage.'},
      {text:'Axis 2 governs this elastic comparison. Divide the predicted load by the cross-sectional area and compare with the material’s proportional limit. Neither the area nor that limit has been supplied.'},
    ],check:'The ratio of the loads is 3(500/1200)² = 0.521 for axis 2 relative to axis 1.'},
    {title:'Read a gauge that was zeroed on a crooked column',prompt:'A stress-free column has a first-mode bow of 0.80 mm. Its pin-ended Euler load is 15 kN. At 9 kN compression, find total offset, additional travel and midspan moment magnitude.',steps:[
      {text:'The load ratio is 0.60. The total offset is 0.80/(1 − 0.60) = 2.00 mm.'},
      {text:'A gauge zeroed before loading sees only 1.20 mm of additional movement. The axial load still acts at an arm of 2.00 mm from the actual section centroid.'},
      {text:'The moment magnitude is 9 kN times 2 mm, or 18 N·m.'},
    ],check:'At zero load the gauge returns zero while the initial geometry still contains a 0.80 mm bow.'},
    {
      title:"Is a center gauge enough?",
      prompt:"A slender uniform pin-ended column of length L has first Euler load 10 kN. In its unloaded state the lateral bow in one plane is 0.60 sin(πx/L) + 1.00 sin(2πx/L) mm. An axial load of 5 kN acts along the pin line. Can a gauge at midspan confirm that the loaded column stays within 1.80 mm of that line everywhere? Use small-deflection elastic theory and total displacement relative to the pin line.",
      steps:[
        {text:"The differential equation is linear in the lateral displacement. A sine with n half-waves contributes a factor −(nπ/L)² on differentiation twice. Project each term separately.",math:"EI(v''-v_0'')=-Pv,\\qquad n^2P_1(a_n-e_n)=Pa_n"},
        {text:"The first and second critical loads in this plane are 10 and 40 kN. Each initial amplitude therefore has its own amplification.",math:"a_1=\\frac{0.60}{1-5/10}=1.20\\ \\mathrm{mm},\\qquad a_2=\\frac{1.00}{1-5/40}=\\frac87\\ \\mathrm{mm}"},
        {text:"The second sine vanishes at midspan, so the gauge reads just 1.20 mm. At quarter span the contributions have the same sign. One violating station is enough to reject the full-length clearance claim."},
        {text:"The quarter-span displacement is about 1.991 mm. Finding the exact peak is unnecessary for this decision.",math:"v(L/4)=1.20/\\sqrt2+8/7\\quad(\\mathrm{mm})"},
      ],
      check:"At three-quarter span the second term changes sign and the first does not. The predicted offset is about −0.294 mm. Averaging the two quarter readings isolates the first-mode contribution of about 0.849 mm.",
    },
  ],
  practice:[
    {kind:'number',prompt:'A pin-ended column has E = 200 GPa, I = 8000 mm⁴ and length 2.0 m. Find the ideal first Euler load for this axis.',label:'Critical load',unit:'kN',value:3.947842,abs:.005,
      hint:'Use E in N/mm² and length in mm with the stated I.',slips:[{value:15.7914,feedback:'This would fit a half effective length or the second pinned mode. Use the first pinned mode.'}],
      solution:[{text:'The pin-ended effective length is 2000 mm.'},{text:'Use E = 200000 N/mm². The first pin-ended mode has wavenumber π/L. Its load is EI(π/L)² = π²(200000)(8000)/(2000²) N ≈ 3.948 kN. This rounded bifurcation load is not a permissible working load.'}],check:'Changing to a fixed–free member at the same length would reduce the ideal load to one quarter.'},
    {kind:'choice',prompt:'An ideal Euler calculation gives a critical stress of 480 MPa for a material with a proportional limit of 230 MPa. What can you conclude from these numbers?',
      options:[{text:'The member stays linear until it reaches 480 MPa.',feedback:'The constant elastic modulus used in Euler theory no longer describes the whole loading path.'},{text:'The Euler estimate lies beyond the linear range.',feedback:'A stockier column can lose elastic proportionality before a nominal elastic instability.'},{text:'The column buckles at the proportional limit.',feedback:'The proportional limit alone gives no exact instability stress for the nonlinear column.'}],correct:1,hint:'Identify the material assumption used when moment was replaced by EI times curvature.',
      solution:[{text:'The theoretical path requires a constant elastic modulus through 480 MPa.'},{text:'Proportionality ends earlier. The information is insufficient to replace the elastic prediction with an exact capacity.'}],check:'Changing slenderness can bring a nominal Euler stress back into the elastic range.'},
    {kind:'number',prompt:'A pin-ended strut with initial first-mode bow 0.60 mm carries 75% of its ideal critical load. Estimate the additional midspan displacement from the initially bowed position.',label:'Additional travel',unit:'mm',value:1.8,abs:.005,
      hint:'Calculate the total amplitude and subtract the initial bow.',slips:[{value:2.4,feedback:'This is the total offset from the chord. The gauge was zeroed at 0.60 mm offset.'}],
      solution:[{text:'The total offset is 0.60/(1 − 0.75) = 2.40 mm.'},{text:'Subtracting 0.60 mm gives 1.80 mm of movement.'}],check:'The initial offset is a quarter of the loaded offset in this model.'},
    {kind:'number',prompt:'Two ideal columns have identical material, cross section and physical length. One is pinned at both ends and one is fixed at both ends with no sway. Find the fixed–fixed critical load divided by the pinned load.',label:'Load ratio',unit:'',value:4,abs:.001,
      hint:'The effective lengths are L and 0.5L. Use the inverse square.',slips:[{value:2,feedback:'Effective length is halved, and it enters the denominator squared.'}],
      solution:[{text:'All factors except effective length cancel.'},{text:'The load ratio is (1/0.5)² = 4.'}],check:'Real joints can permit rotation. Full fixity should be justified before using this multiplier.'},
  ],
  assignment:{title:'Review a guide strut and a proposed brace',brief:'A 1200 mm pin-ended strut of solid rectangular section 30 by 12 mm has E = 200 GPa and illustrative proportional limit 210 MPa. The load is 4.50 kN compression through the pin line. A measured initial bow of 1.0 mm follows the first weak-axis sine mode. The guide permits 3.0 mm total offset from the chord. Consider an ideal midspan brace that prevents lateral displacement in the weak-axis bending mode in both directions. It supplies no rotational restraint and leaves strong-axis bending free.',
    deliverables:['Compute the unbraced axial stress and both elastic critical loads. Check whether the first Euler stress is in range.','Estimate unbraced total offset and maximum compressive stress. Compare the offset limit with the simple axial stress check.','For an initially straight column, identify the first elastic mode with the ideal brace. Explain why the original measured bow requires more information before predicting the braced stress.'],
    review:[
      {text:'Area is 360 mm² and axial stress is 12.5 MPa. The inertias are 4320 and 27000 mm⁴. The ideal loads are 5.922 and 37.01 kN. The first corresponds to only 16.45 MPa average stress.'},
      {text:'The weak-axis total amplitude is about 4.165 mm, exceeding the limit. The extreme compressive magnitude is about 12.5 + 4500(4.165)(6)/4320 = 38.53 MPa. Low nominal stress gives no assurance of alignment.'},
      {text:'For an initially straight strut, a rigid lateral restraint with free rotation at midspan blocks the first weak-axis sine mode. The second mode already has a node there. Its critical load is four times the unbraced weak-axis result, or 23.69 kN, still below the strong-axis mode. The original bow is nonzero where that brace sits. Installation could pull the member straight or leave a clearance. Its installed shape, preload and actual brace stiffness determine the new response.'},
    ]},
  readings:[
    {title:'MIT 1.050, elastic stability and buckling',url:'https://ocw.mit.edu/courses/1-050-engineering-mechanics-i-fall-2007/resources/lec34_buckling/',lookFor:'Follow the stability argument that separates an equilibrium path from a neighboring mode.'},
    {title:'University of Illinois, elastic buckling',url:'https://mechref.engr.illinois.edu/sol/buckling.html',lookFor:'Compare effective length factors and the role of slenderness in elastic buckling.'},
    {title:'Georgia Tech AE 3610, column buckling measurements',url:'https://aelabs.gatech.edu/ae3610/AE3610LabBuckling.pdf',lookFor:'Check whether the reported lateral reading includes the initial imperfection.'},
  ],
} satisfies Week
