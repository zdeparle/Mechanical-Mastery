import figures from '../figures/solids/09'
import type {Week} from '../types'

export default {
  figures,
  id:'09', title:'Energy methods and redundant supports',
  question:'A spring stop sits just below a loaded beam. Can its reaction be found without solving for the entire deflected shape?',
  goals:['Compute elastic energy from an internal-load diagram.','Use a unit load or a load derivative to extract one displacement or rotation.','Release a redundant support and check compatibility including possible loss of contact.'],
  needs:['Linear superposition','Piecewise integration','Boundary conditions for a cantilever'],workshop:'05-03',
  sections:[
    {title:'Count work while the load grows',steps:[
      {text:'Increase a single force P gradually from zero on a linear elastic system. With displacement proportional to force, the work is the triangular area under the force–displacement line. Absent dissipation and kinetic energy it becomes strain energy.',math:String.raw`U=\int_0^\delta P(u)\,du=\frac12P\delta`},
      {text:'For a short beam slice, the incremental rotation is M dx/(EI). The final moment times half this change is the stored bending energy. A similar argument gives axial and circular torsional terms. Integrate each contribution along the members that actually carry it.',math:String.raw`U=\int\left(\frac{N^2}{2EA}+\frac{M^2}{2EI}+\frac{T^2}{2GJ}\right)dx`},
      {text:'These terms assume an uncoupled linear member model. Include spring energy separately. The expression omits shear deformation, joint slip and initial strain. A short thick beam may require more terms even if it remains fully elastic.'},
    ]},
    {title:'Ask for the displacement at one point',steps:[
      {text:'Introduce a trial force Q at the point and in the direction of the desired displacement. For bending let M₀ be the moment from real loads and m the bending diagram per unit Q. Use the same supports and sign convention in both problems.',math:String.raw`M=M_0+Qm,\qquad \left.\frac{\partial U}{\partial Q}\right|_{Q=0}=\int\frac{M_0 m}{EI}\,dx`},
      {text:'This form of Castigliano’s theorem gives displacement along the trial force. Differentiate before removing a dummy force. To find a rotation use a dummy couple. Retain any axial or torsional contributions when those actions are significant.'},
      {text:'The product M₀m can be negative. A negative result means motion opposite the trial direction, even though stored energy is nonnegative. Put unit forces at A and B in turn, with fixed directions. The two flexibility coefficients for the displacement at B caused by A and the displacement at A caused by B have the same product integral. This reciprocity checks a linear elastic structure with unchanged supports.'},
    ]},
    {title:'Measure the tip rotation of a bent frame',steps:[
      {text:'A vertical post 0.40 m high is clamped at its base. A rigid corner joins its top to a horizontal arm extending 0.20 m right. At the tip apply 500 N left and 300 N down. The post and arm have respective flexural rigidities 16000 and 3000 N·m². Find the tip rotation in the small-deflection model.'},
      {text:'Introduce a counterclockwise trial couple Q at the tip. At each cut take moments of the loads beyond the cut, positive counterclockwise. Use y upward from the base and x rightward from the corner. Use meters for lengths and N·m for moments.',
        math:'\\begin{aligned}M_p(y)&=500(0.40-y)-300(0.20)+Q\\\\M_a(x)&=-300(0.20-x)+Q\\end{aligned}'},
      {text:'Both moment derivatives with respect to Q equal one. The trial couple alone gives no axial force. Differentiate the bending energy and set Q to zero. Both moment diagrams are linear, so integrate each as length times mean end moment.',
        math:'\\begin{aligned}\\theta&=\\frac{0.40(140-60)}{2(16000)}+\\frac{0.20(-60+0)}{2(3000)}\\\\&=0.001-0.002=-0.001\\,\\mathrm{rad}\\end{aligned}'},
      {text:'The corner turns 1 mrad counterclockwise and the arm turns another 2 mrad clockwise relative to that corner. The tip therefore turns 1 mrad clockwise. A perfectly rigid arm would leave just the positive corner rotation.'},
      {text:'Adding the magnitudes would lose the cancellation. Each member stores positive energy, yet their contributions to one measured angle can have opposite signs.'}
    ]},
    {title:'Release a reaction and put back its displacement condition',steps:[
      {text:'Remove one redundant constraint while retaining a stable structure. Measure the released displacement δ₀ at the restraint along the direction that closes the gap. Apply a unit load there in that same direction to obtain the flexibility f. For bending, the flexibility is the integral of m²/EI and has units of length per force.'},
      {text:'Choose an opposing support reaction R positive. A rigid support reached after a gap g requires δ₀ − fR = g. A linear spring contacted after the gap can settle another R/k. Solve the assumed contact state first.',math:String.raw`\delta_0-fR=g+\frac Rk,\qquad R=\frac{\delta_0-g}{f+1/k}`},
      {text:'A compression-only stop cannot pull the beam. If the computed force is negative, release it and verify the free displacement stays below the gap. At equality the beam just touches with zero force. Multiple contacts require a consistent set of engaged supports.'},
    ]},
  ],
  worked:[
    {title:'Measure a point with no applied force there',prompt:'A cantilever of length L carries a downward tip force P. Find downward displacement at x = a from the clamp, where 0 < a < L. Assume constant EI.',steps:[
      {text:'Apply a downward unit force at a. Its moment per force is −(a − x) to the left and zero to the right. The real moment is −P(L − x) along the whole beam.'},
      {text:'Only the common interval contributes. Expand the two linear factors and integrate.',math:String.raw`\delta_a=\frac{P}{EI}\int_0^a(L-x)(a-x)\,dx=\frac{Pa^2(3L-a)}{6EI}`},
      {text:'With P = 300 N, L = 1.0 m, a = 0.50 m and EI = 25000 N·m², the result is 1.25 mm downward.'},
    ],check:'Setting a = L recovers PL³/(3EI). A load at a produces the same tip displacement per unit force by reciprocity.'},
    {title:'Find a prop force without tabulated reactions',prompt:'A cantilever of constant EI carries a uniform downward load w over span L. Its tip has a rigid vertical prop with zero gap and no settlement. Neglect shear deformation. Find the upward prop reaction.',steps:[
      {text:'Release the prop. The moment from the distributed load is −w(L − x)²/2 and the moment per downward trial force is −(L − x).'},
      {text:'The product integral gives δ₀ = wL⁴/(8EI). Integrating the squared trial diagram gives flexibility f = L³/(3EI).'},
      {text:'Set δ₀ − fR = 0. The required upward force is 3wL/8, leaving 5wL/8 vertical reaction at the clamp.'},
    ],check:'The common factor 1/EI cancels when settlement is zero. Multiplying every section stiffness by the same factor also leaves the prop force unchanged. Moving stiffness from one part of the beam to another can change the ratio of the two integrals.'},
    {
      title:"Does the opposite end of a crossarm rise?",
      prompt:"A light cantilever runs 0.50 m along +x to the center of a rigid crossarm. At y = +0.30 m the crossarm receives a 100 N downward force. Find the signed downward movement of a probe at y = −0.20 m on that same arm. The beam has EI = 20,000 N·m² for vertical bending and GJ = 10,000 N·m². Include bending and twist, with small elastic motions and no shear deformation.",
      steps:[
        {text:"Place a dummy downward force Q at the probe. The two forces bend the beam in the same direction. Their torques oppose. Use a consistent torque sign and put P = 100 N.",math:"M(x)=(P+Q)(L-x),\\qquad T=0.30P-0.20Q"},
        {text:"Integrate the squared bending and twisting diagrams separately. The sign chosen for the bending diagram drops out of its energy.",math:"U=\\frac{(P+Q)^2 L^3}{6EI}+\\frac{(0.30P-0.20Q)^2 L}{2GJ}"},
        {text:"Differentiate with respect to Q before setting Q to zero. The torsional cross term survives even though the dummy force vanishes.",math:"w=\\left.\\frac{\\partial U}{\\partial Q}\\right|_{Q=0}=\\frac{PL^3}{3EI}-\\frac{0.20(0.30P)L}{GJ}"},
        {text:"The beam end moves down 0.2083 mm. Rotation lifts the probe by 0.3000 mm relative to that end. Its signed downward movement is about −0.0917 mm, so it rises."},
      ],
      check:"Reverse the experiment with 100 N downward at the probe. The beam end still drops 0.2083 mm. A 20 N·m torque now rotates the arm by 0.001 rad, lifting the original load point by 0.300 mm relative to the beam. This recovers the same cross-displacement.",
    },
  ],
  practice:[
    {kind:'number',label:'Stored energy',unit:'J',value:1.8,abs:.002,prompt:'A linear elastic tie extends 1.20 mm as its force increases slowly from zero to 3.00 kN. Find stored energy with no losses.',
      hint:'Use the area below the force–extension line. One kN·mm is one joule.',slips:[{value:3.6,feedback:'The full force acts only at the final extension. Integrate over the loading path.'}],
      solution:[{text:'The mean force during extension is 1.50 kN.'},{text:'Multiply by 1.20 mm for 1.80 J of elastic work.'}],check:'Differentiating U = kδ²/2 with respect to δ recovers the final force.'},
    {kind:'number',label:'Flexibility',unit:'mm/kN',value:4.5,abs:.005,prompt:'A released cantilever has L = 0.90 m and EI = 54000 N·m². Find its tip displacement per downward tip force in millimeters per kilonewton.',
      hint:'Integrate the squared moment per unit tip load, then convert both numerator and denominator units.',slips:[{value:.0045,feedback:'That number is in mm per N. Each kilonewton contains 1000 N.'}],
      solution:[{text:'The flexibility is 0.9³/(3 × 54000) = 4.50 × 10⁻⁶ m/N.'},{text:'Multiplying by 1000 mm/m and 1000 N/kN gives 4.50 mm/kN.'}],check:'A 2 kN tip force would produce 9 mm under the same linear model.'},
    {kind:'choice',prompt:'A cantilever would move 2 mm downward without a stop. A compression-only stop lies 3 mm below the original tip. A compatibility calculation predicts a negative upward reaction. What is the physical state?',
      options:[{text:'Open stop with zero force.',feedback:'Free deflection is less than the gap. Nothing closes the last millimeter.'},{text:'A downward pull on the beam.',feedback:'A compression-only stop cannot develop the tension this would require.'},{text:'Contact with a positive force equal to the absolute result.',feedback:'An upward reaction would reduce the displacement further, increasing the remaining gap.'}],correct:0,
      hint:'Check the assumed contact state against the free position of the beam.',
      solution:[{text:'The supported solution would require tension, violating the contact law.'},{text:'Set R to zero. The beam ends 1 mm clear of the support, consistent with no force.'}],check:'Raising the stop by exactly 1 mm would cause first touch at zero reaction.'},
    {kind:'number',label:'Upward reaction',unit:'kN',value:1.5,abs:.003,prompt:'A released support point would move 8 mm downward. The structure has flexibility 3 mm/kN there. A stop with stiffness 1 kN/mm acts after 2 mm of travel. Find its upward reaction.',
      hint:'The motion left after closing the gap is shared between beam recovery and stop compression.',slips:[{value:2,feedback:'This corresponds to a rigid stop. Include the compliance of the spring.'}],
      solution:[{text:'The 6 mm excess displacement is R × (3 + 1) mm/kN, where R is expressed in kN.'},{text:'Dividing by the total 4 mm/kN gives 1.50 kN.'}],check:'The beam moves 8 − 4.5 = 3.5 mm. The stop surface moves to 2 + 1.5 = 3.5 mm.'},
  ],
  assignment:{title:'Specify a spring beneath a loaded shelf',brief:'A 2.0 m cantilever with constant EI = 40000 N·m² carries 600 N/m downward over its full length. An upward spring of stiffness 30 N/mm sits below the tip with a 6 mm gap. The spring can only push. Ignore shear deformation. Use downward displacement as positive.',
    deliverables:['Derive the free tip travel and flexibility using moment diagrams. Determine the load intensity at first contact.','Find the engaged reaction, travel and clamp reactions. Verify compatible displacements on each side of the contact.','A revised specification permits only 12 mm of tip motion at full load. Find the minimum spring stiffness at the original gap and explain why changing stiffness cannot cause earlier first touch.'],
    review:[
      {text:'The released tip motion is wL⁴/(8EI) = 30 mm and f = L³/(3EI) = 0.066667 mm/N. Free travel first reaches 6 mm at 120 N/m.'},
      {text:'The engaged reaction is 24/(0.066667 + 1/30) = 240 N. Beam displacement is 30 − 16 = 14 mm. The contact surface reaches 6 + 8 = 14 mm.'},
      {text:'The clamp supplies 960 N upward and a counterclockwise couple of 1200(1) − 240(2) = 720 N·m for a beam extending rightward.'},
      {text:'At the 12 mm limit the beam must recover 30 − 12 = 18 mm. This requires R = 18/f = 270 N. The spring compresses by 12 − 6 = 6 mm, so k must be at least 270/6 = 45 N/mm. Before first contact, stiffness contributes no force regardless of its value.'},
    ]},
  readings:[
    {title:'MIT 2.001, energy methods',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec24/',lookFor:'Watch how a trial force selects a displacement through a partial derivative.'},
    {title:'MIT 2.001, superposition and redundant supports',url:'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/resources/lec21/',lookFor:'Check which support can be released while the remaining beam stays stable.'},
  ],
} satisfies Week
