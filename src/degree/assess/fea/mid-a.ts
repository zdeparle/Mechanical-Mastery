import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Finite element analysis · Midterm A', minutes:100,
  description:'Choose degrees of freedom, assemble element contributions and check work and force balance. Use linear small-strain models and the stated coordinate conventions.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A straight slender link has ideal pins at both ends and only two equal, opposite, collinear end loads. The analyst wants change in pin-to-pin distance under small tensile loading. Local bearing stress and lateral instability are outside this question. Which initial model is sufficient for that output in a uniform prismatic link?',
      correct:1,
      options:[
        {text:'A rigid link free to translate and rotate as a body',feedback:'The end separation is fixed in a rigid model, so tensile compliance is absent.'},
        {text:'An axial bar using the link length, area and elastic modulus',feedback:'Axial extension can be benchmarked by the uniform one-dimensional strain field.'},
        {text:'A local spring at one pin with an arbitrary stiffness',feedback:'The target is compliance between both endpoints. The model needs a physical or measured stiffness relation.'},
        {text:'A solid model confined to contact stresses around one pin',feedback:'The limited output and two-force assumptions allow a simpler axial benchmark. Local pin behavior is a separate question.'},
      ],
      hint:'Identify the deformation contributing to the requested output under the exact load path.',
      solution:[
        {text:'A two-force member under centered tension has constant axial resultant in this model.',math:String.raw`\epsilon=N/(EA),\qquad\Delta L=NL/(EA)`},
        {text:'A two-node axial element can reproduce the corresponding linear displacement. Add joint or contact compliance only when the output boundary includes such effects.'},
      ],
      check:'The same idealization would be inadequate for stress around the bore or bending caused by eccentricity.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Three collinear spring nodes have displacements u₁, u₂ and u₃ positive to the right. A 120 N/mm spring joins 1 to 2 and a 180 N/mm spring joins 2 to 3. Prescribe u₁ = 0 and u₃ = +0.50 mm. Apply a nodal force of −30 N at 2 with no other loads. Find the signed reaction exerted by the support at 3 on the model.',
      label:'Reaction at node 3', unit:'N', value:54, abs:0.02,
      slips:[
        {value:90,feedback:'Node 2 is free to move. Use the displacement difference across the right spring.'},
        {value:-54,feedback:'That is the force of the spring on the support. Report the support reaction on the model.'},
      ],
      hint:'Assemble the equation at the free node with both prescribed displacements retained, then recover the constrained row.',
      solution:[
        {text:'The right spring pulls node 2 toward the prescribed displacement. Write the signed spring forces on that free node before collecting terms. A prescribed displacement can produce a force even with no applied load at its own node.',math:String.raw`-120u_2+180(0.50-u_2)-30=0`},
        {text:'The free equation includes the imposed right displacement.',math:String.raw`(120+180)u_2=-30+180(0.50)\quad\Rightarrow\quad u_2=0.20\ \mathrm{mm}`},
        {text:'The constrained equation at 3 gives support reaction because no applied point force acts there.',math:String.raw`R_3=180(0.50-0.20)=+54.0\ \mathrm N`},
      ],
      check:'The left reaction is −24 N. Together the two reactions and −30 N applied load sum to zero.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A linear two-node bar spans x = 0 to 300 mm. Its area increases linearly from 50 to 100 mm² while E = 210 GPa is constant. Use linear displacement interpolation and exact integration. Find the positive element entry K₁₁ in kN/mm. The question concerns this approximation rather than exact continuum compliance.',
      math:String.raw`K_{ij}=\int_0^L E A(x)N_i'(x)N_j'(x)\,dx`,
      label:'Element stiffness entry', unit:'kN/mm', value:52.5, abs:0.01,
      slips:[
        {value:35,feedback:'That uses only the smaller end area. Integrate area over the element.'},
        {value:210*50/(300*Math.log(2)),feedback:'That evaluates the exact continuum end stiffness for a linear taper. The specified single linear displacement element has constant axial strain.'},
      ],
      hint:'For linear displacement interpolation the derivative of N₁ is constant. Only area varies within the integral.',
      solution:[
        {text:'Both derivative factors are −1/L in this entry. The average of the linear area field is 75 mm².',math:String.raw`K_{11}=\frac{E}{L^2}\int_0^L A(x)\,dx=\frac{E(75)}L`},
        {text:'With E = 210 kN/mm² the resulting coefficient is a force per displacement.',math:String.raw`K_{11}=210(75)/300=52.50\ \mathrm{kN/mm}`},
      ],
      check:'A single translation of both nodes leaves the element unstrained. The other entry in the first row must be −52.50 kN/mm.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A two-node axial element has length 0.60 m and a distributed axial load that varies linearly from −300 N/m at its left end to +900 N/m at its right end. Positive load acts toward increasing x. Find the consistent force assigned at the right node by linear virtual displacement interpolation.',
      label:'Right nodal force', unit:'N', value:150, abs:0.03,
      slips:[
        {value:90,feedback:'Equal sharing preserves total force but fails the virtual work for a displacement that varies linearly.'},
        {value:180,feedback:'That is the net applied load. The left shape function also contributes a nonzero share.'},
      ],
      hint:'Multiply the signed load by the right shape function before integrating.',
      solution:[
        {text:'Give just the right node a unit virtual displacement. The left node stays fixed. A linear bar then moves at each point by the fraction x/L, giving loads near the right end a larger share of the virtual work.',math:String.raw`\delta W=f_R\,\delta u_R=\int_0^L q(x)\frac{x}{L}\,\delta u_R\,dx`},
        {text:'Use ξ = x/L, so the right shape function is ξ and the load is −300 + 1200ξ.',math:String.raw`f_R=0.60\int_0^1\xi(-300+1200\xi)\,d\xi`},
        {text:'Keep the opposing contributions during integration.',math:String.raw`f_R=0.60(-150+400)=150\ \mathrm N`},
      ],
      check:'The left contribution is 30 N. The sum 180 N matches the loading integral and the nodal pair gives the same first moment as the continuum load.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A free planar truss node connects to two fixed anchors through two bars with positive axial stiffness. With no initial axial force, the unit direction vectors of the bars become nearly parallel. In the geometrically linear model, which change is expected?',
      correct:0,
      options:[
        {text:'Transverse stiffness tends to zero as the bars align.',feedback:'The two rank-one contributions approach the same direction, leaving the perpendicular direction poorly restrained.'},
        {text:'Transverse stiffness tends to the sum of both axial stiffnesses.',feedback:'A perpendicular displacement has almost no projection onto either bar axis.'},
        {text:'Each bar provides stiffness along two independent directions.',feedback:'An axial bar supplies one directional stiffness contribution at the free node.'},
        {text:'The weak transverse response indicates a compression buckling mode.',feedback:'The model has no prestress. This mechanism comes from geometry and support directions.'},
      ],
      hint:'Inspect strain energy for a trial displacement perpendicular to the common limiting direction.',
      solution:[
        {text:'The free-node stiffness is a sum of two directional outer products.',math:String.raw`K=k_1n_1n_1^\mathsf T+k_2n_2n_2^\mathsf T`},
        {text:'Its determinant tends to zero as the angle between the bars tends to zero or π.',math:String.raw`\det K=k_1k_2\sin^2(\theta_2-\theta_1)`},
      ],
      check:'Refining each straight bar into more axial elements would not create the missing transverse restraint in this initial linear model.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A planar Euler–Bernoulli cantilever element runs from a fixed end at x = 0 to a free end at L = 1.20 m. End degrees of freedom are prescribed for a field reconstruction. At the free end, transverse displacement is +6.0 mm and slope is +0.0040 rad. Using the supplied cubic shape functions, find displacement at x = L/2. Both fixed-end degrees of freedom are zero.',
      math:String.raw`v=(3\xi^2-2\xi^3)v_2+L(\xi^3-\xi^2)\theta_2,\qquad\xi=x/L`,
      label:'Midspan displacement', unit:'mm', value:2.4, abs:0.001,
      slips:[
        {value:3,feedback:'That omits the slope contribution. The rotation shape function is negative at midspan.'},
        {value:3.6,feedback:'For a positive derivative convention the right slope basis is ξ³ − ξ². Check its sign.'},
      ],
      hint:'Evaluate the displacement and rotation shape functions at ξ = 1/2 before inserting the end values.',
      solution:[
        {text:'The right-end shape coefficients are 0.50 and −L/8. Express L in millimeters.',math:String.raw`v(L/2)=0.50 v_2-(1200/8)\theta_2`},
        {text:'The slope contribution subtracts 0.60 mm.',math:String.raw`v(L/2)=3.0-0.60=2.40\ \mathrm{mm}`},
      ],
      check:'The reconstructed field vanishes with zero slope at the clamp and reproduces both prescribed values at the free end.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A thin plate is represented by a plane-stress model with physical thickness 6 mm. On one straight 120 mm element edge the outward applied traction acts in +x and rises linearly from 2 to 5 MPa. Find the total applied x force on that edge before distributing it to nodes.',
      label:'Applied edge force', unit:'kN', value:2.52, abs:0.001,
      slips:[
        {value:0.42,feedback:'The traction is per physical area. Multiply the integrated edge traction by thickness.'},
        {value:3.6,feedback:'That uses the peak traction over the entire edge. Integrate the linear distribution.'},
      ],
      hint:'Convert stress to a line load through the thickness. Integrate along the edge.',
      solution:[
        {text:'The mean traction is 3.5 N/mm² and the loaded area is 120(6) mm².',math:String.raw`F_x=tL(p_1+p_2)/2`},
        {text:'Combine the values and convert newtons to kilonewtons.',math:String.raw`F_x=6(120)(3.5)=2520\ \mathrm N=2.52\ \mathrm{kN}`},
      ],
      check:'For linear edge interpolation the consistent nodal force contributions are 1.08 and 1.44 kN. Their sum recovers the integrated load.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A two-node axial bar has matrix k[[1, −1], [−1, 1]] with k > 0. No displacements are prescribed. Equal and opposite end loads are applied. Which statement best describes the static linear system?',
      correct:3,
      options:[
        {text:'The end loads admit no equilibrium displacement field.',feedback:'Self-balanced loads lie in the range of the rank-one bar matrix. The absolute position remains free.'},
        {text:'Both end displacements and the extension are uniquely determined.',feedback:'Force compatibility does not remove the rigid translation mode.'},
        {text:'Both end displacements vanish, leaving zero extension.',feedback:'The forces act at different nodes. A nonzero extension is required to balance them.'},
        {text:'The extension is determined while common translation remains free.',feedback:'The null vector is (1, 1) and the applied load vector is orthogonal to it.'},
      ],
      hint:'Separate changes of length from motion that leaves the strain zero.',
      solution:[
        {text:'The matrix annihilates a common translation, so constraints must supply a datum for unique coordinates.',math:String.raw`K[1,1]^\mathsf T=0`},
        {text:'The nonzero relative equation fixes the difference for end loads (−P, P).',math:String.raw`u_2-u_1=P/k`},
      ],
      check:'An unbalanced load would present a different issue. No static equilibrium would exist for the unsupported body.',
    }},
    {week:'03',task:reported({
      kind:'number',
      prompt:'A prismatic bar is fixed at x = 0, free at x = L and carries uniform axial line load q = 800 N/m toward +x. Take L = 1.0 m and EA = 2.0 MN. One linear axial element uses the consistent nodal load. Find the signed error in its strain at x = L/4, defined as element strain minus exact continuum strain.',
      label:'Strain error', unit:'με', value:-100, abs:0.1,
      slips:[
        {value:100,feedback:'The requested sign is element minus continuum. The one-element strain is smaller at this location.'},
        {value:0,feedback:'The tip displacement happens to be exact, but the constant element strain cannot follow the varying continuum force.'},
      ],
      hint:'Compute the exact force by cutting the bar at x. Compare with the constant force represented by the element strain.',
      solution:[
        {text:'Cut the continuum bar at x and balance the load to its right. The axial force then varies along the bar. A two-node element with linear displacement can supply only one constant strain, determined here by its free-end equation.',math:String.raw`N(x)=\int_x^Lq\,ds,\qquad f_R=\int_0^L(x/L)q\,dx`},
        {text:'The exact force is q(L − x) = 600 N at one quarter of the length. The element’s free nodal contribution is qL/2 = 400 N.',math:String.raw`\epsilon_{\rm exact}=600/(2\times10^6),\qquad\epsilon_h=400/(2\times10^6)`},
        {text:'Subtract in the requested order and report microstrain.',math:'\\epsilon_h-\\epsilon_{\\rm exact}=\\frac{400-600}{2\\times10^6}=-10^{-4}=-100\\ \\mu\\varepsilon'},
      ],
      check:'At midspan the two strains coincide. Agreement at one point cannot resolve the gradient along the element.',
    },'length ratio')},
    {week:'04',task:{
      kind:'choice',
      prompt:'A uniform positive temperature increase acts on an initially stress-free, constant-area linear bar with both longitudinal end displacements fixed at zero. Positive α and E are constant. Which element result follows when free thermal strain is included?',
      correct:2,
      options:[
        {text:'Zero stress with both end displacements fixed.',feedback:'The elastic strain is total strain minus thermal strain. The thermal part is nonzero.'},
        {text:'Tensile stress +EαΔT with opposing end reactions.',feedback:'The restraints prevent growth and the mechanical strain is negative.'},
        {text:'Compressive stress −EαΔT with opposing end reactions.',feedback:'The imposed extension vanishes, so elastic strain cancels the free positive thermal strain.'},
        {text:'Zero stress with a free extension of αΔTL.',feedback:'That would require a free end or another means to accommodate expansion.'},
      ],
      hint:'Split total strain into thermal and stress-producing parts.',
      solution:[
        {text:'Both end motions vanish, so total axial strain is zero.',math:String.raw`\epsilon_{\rm el}=(u_2-u_1)/L-\alpha\Delta T=-\alpha\Delta T`},
        {text:'Hooke’s law gives a negative normal stress under the tension-positive convention.',math:String.raw`\sigma=-E\alpha\Delta T,\qquad |R|=EA\alpha\Delta T`},
      ],
      check:'Releasing one axial end would allow free extension and remove this stress under uniform heating.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A planar truss bar runs from (0, 0) to (600, 800) mm. Nodal displacements at its ends are (+0.10, −0.05) and (+0.24, −0.08) mm. Use the original direction for small displacements, area 100 mm² and E = 200 GPa. Find axial force with tension positive.',
      label:'Axial force', unit:'kN', value:1.2, abs:0.002,
      slips:[
        {value:20*Math.hypot(.14,.03),feedback:'The norm of relative motion includes a perpendicular component that causes no first-order extension.'},
        {value:2.16,feedback:'The relative y motion is negative. Keep its sign during projection.'},
      ],
      hint:'Subtract the first nodal motion before projecting the relative displacement along the bar.',
      solution:[
        {text:'The original direction is (0.60, 0.80) and length is 1000 mm.',math:String.raw`\delta=0.60(0.14)+0.80(-0.03)=0.060\ \mathrm{mm}`},
        {text:'The bar rate is 20 kN/mm. A positive extension gives tension.',math:String.raw`N=(200)(100)(0.060)/1000=1.20\ \mathrm{kN}`},
      ],
      check:'Adding equal translation to both nodes leaves the relative displacement and recovered axial force unchanged.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A frame element has length 2 m and uniform downward load 900 N/m. Take transverse displacement positive upward and rotation positive for increasing upward slope. Its left and right translations and rotations are fixed at zero. Find the signed external moment reaction exerted by the left clamp on the element. Use the supplied consistent external load vector and no other loads.',
      math:String.raw`f_e=-\frac{qL}{12}[6,\ L,\ 6,\ -L]^\mathsf T,\qquad q=900\ \mathrm{N/m}`,
      label:'Left clamp moment', unit:'N·m', value:300, abs:0.05,
      slips:[
        {value:-300,feedback:'That is the signed applied nodal load in the left rotation row. A fixed-end reaction opposes it.'},
        {value:0,feedback:'Reaction recovery uses Ku − f. Even zero displacement can have a nonzero reaction under distributed load.'},
      ],
      hint:'Use the rotation row of the residual with the consistent applied load retained.',
      solution:[
        {text:'The equivalent external left moment is negative under the stated slope convention.',math:String.raw`f_{\theta1}=-qL^2/12=-900(2)^2/12=-300\ \mathrm{N\,m}`},
        {text:'All element degrees of freedom are zero, so the support reaction equals minus this component.',math:String.raw`R_{\theta1}=(K_eu_e-f_e)_{\theta1}=+300\ \mathrm{N\,m}`},
      ],
      check:'The opposite clamp moment is −300 N·m and the two upward reactions of 900 N each balance the distributed weight.',
    }},
  ],
} satisfies Assessment
