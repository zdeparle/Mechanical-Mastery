import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Finite element analysis · Final A', minutes:160,
  description:'Check an element mapping, a thermal model and a contact active set. Use convergence and energy evidence to evaluate a structural result.',
  questions:[
    {week:'08',task:reported({
      kind:'number',
      prompt:'One linear triangle has nodes (0,0), (40,10) and (10,30) in mm. The x displacements at these nodes are 0, 0.075 and 0.005 mm. Find the constant normal strain along x in microstrain. Use small strains.',
      label:'Normal strain', unit:'με', value:2000, abs:1,
      slips:[
        {value:1875,feedback:'That quotient follows an inclined edge. Eliminate the contribution from the y gradient.'},
        {value:-500,feedback:'This is the derivative along y. The requested strain involves the x derivative.'},
      ],
      hint:'Fit a plane to the three x-displacement values.',
      solution:[
        {text:'With zero displacement at the origin, solve for two coefficients.',math:String.raw`u=ax+by,\qquad 40a+10b=0.075,\quad 10a+30b=0.005`},
        {text:'Eliminate b using the second equation.',math:String.raw`110a=0.220,\quad \varepsilon_x=a=0.002`},
        {text:'The coefficient a is the x derivative at fixed y. It is a length ratio in mm/mm. Express it in microstrain by multiplying by one million.',math:String.raw`\varepsilon_x=0.002\ \mathrm{mm/mm}=2000\ \mu\varepsilon`},
      ],
      check:'The recovered y gradient is −0.0005. Substituting both gradients reproduces the displacement at each corner.',
    },'length ratio')},
    {week:'09',task:{
      kind:'choice',
      prompt:'A bilinear square element uses one point at its center for stiffness integration. Its corner order runs around the perimeter. Alternating horizontal displacements +d, −d, +d, −d are imposed with all vertical displacements zero. What explains a computed zero energy for d ≠ 0?',
      correct:3,
      options:[
        {text:'The nodal pattern gives rigid rotation throughout the square.',feedback:'Opposite corner motions in a rigid rotation would be opposite, and a rotation also needs vertical motion.'},
        {text:'The nodal pattern gives uniform shear throughout the square.',feedback:'There is no single affine function with these four alternating values.'},
        {text:'The mapping has a zero Jacobian determinant at the center.',feedback:'A regular square has a finite constant determinant. The issue here is the sampled strain.'},
        {text:'The deformation has zero strain at the integration point.',feedback:'The product of the two parent coordinates has both derivatives zero at the center.'},
      ],
      hint:'Reconstruct the bilinear displacement in parent coordinates.',
      solution:[
        {text:'Up to a sign the field is a product.',math:String.raw`u=d\,\xi\eta,\quad (u_{,\xi},u_{,\eta})=d(\eta,\xi)`},
        {text:'A central sample sees zero gradient. Samples away from the axes detect deformation and strain energy.'},
      ],
      check:'Extra zero-energy modes can contaminate a solution even when support conditions remove all rigid motion.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'For a smooth elastic problem the computed strain energies are 4.62, 4.89 and 4.98 J on three similar meshes with sizes h, h/2 and h/4, respectively. Assume the leading error is a single power of mesh size. Find the estimated magnitude of the remaining error on the finest mesh.',
      label:'Estimated error', unit:'J', value:0.045, abs:0.0005,
      slips:[
        {value:0.09,feedback:'The last change includes the error removed between the last two meshes. Estimate the tail beyond the finest.'},
        {value:0.03,feedback:'That is the predicted next change. Smaller changes continue on later refinements.'},
      ],
      hint:'Use the observed reduction factor in successive energy increments.',
      solution:[
        {text:'Infer the geometric decay from the two changes.',math:String.raw`r=(4.98-4.89)/(4.89-4.62)=1/3`},
        {text:'If the same power law continues, each refinement adds one third as much as the last. The first unobserved change is 0.03 J. Sum the changes beyond the finest mesh to estimate the remaining error.',math:String.raw`E_\infty-E_f\approx0.03+0.01+\frac{0.01}{3}+\cdots\quad\text{in J}`},
        {text:'Sum the predicted changes after the last observation.',math:String.raw`e_f=0.09\,r/(1-r)=0.045\ \mathrm J`},
      ],
      check:'The extrapolated limit is 5.025 J. This estimate depends on maintaining the same dominant error law.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'At a steady thermal node, one link of conductance 2 W/K leads to a fixed temperature of 18 °C. A film on 0.10 m² exchanges heat with air at 28 °C with h = 30 W/(m²·K). A heater adds 36 W at the node. Find its temperature. Ignore other heat paths.',
      label:'Node temperature', unit:'°C', value:31.2, abs:0.02,
      slips:[
        {value:24,feedback:'That is the conductance-weighted temperature without the heater. Include the positive heat input.'},
        {value:36,feedback:'This assumes all 36 W flows toward the fixed-temperature link. The film shares the removal.'},
      ],
      hint:'Assign outward heat rates to both links using a single unknown node temperature.',
      solution:[
        {text:'Convert the film to a conductance and write the residual.',math:String.raw`G_f=hA=3\ \mathrm{W/K},\qquad 2(T-18)+3(T-28)-36=0`},
        {text:'Combine the diagonal terms.',math:String.raw`T=(36+36+84)/5=31.2\,^\circ\mathrm C`},
      ],
      check:'The two heat rates leaving are 26.4 and 9.6 W. Together they carry the full heater input.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A thin cantilever strip has a short patch of load adjacent to a free edge. A beam model already predicts total tip motion well. The new output is the transverse variation of surface strain beneath and beside the patch. Which next model can directly test this variation?',
      correct:0,
      options:[
        {text:'A plate or shell with elements spanning the load footprint.',feedback:'The requested quantity can vary across the width as well as along the span.'},
        {text:'A beam line with shorter elements along its axis.',feedback:'Additional axial nodes do not create an independent transverse coordinate.'},
        {text:'A beam with the patch resultant applied at its centroid.',feedback:'That reduction conserves a resultant while discarding the footprint.'},
        {text:'An axial spring matched to the measured tip compliance.',feedback:'Matching one global displacement does not identify a local strain field.'},
      ],
      hint:'List the spatial coordinates needed to report the requested result.',
      solution:[
        {text:'A line model carries only section information and cannot resolve a general patch across the width.'},
        {text:'Retain both surface coordinates, apply the finite patch and compare refined strain paths. Check the thickness assumptions separately if through-thickness stress matters.'},
      ],
      check:'A correct total force and tip deflection can coexist with a poorly predicted local strain.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'The symmetric pair of moving nodes shown has two equal masses. Find the lower undamped natural frequency in Hz. K is in N/m and M in kg. No other coordinates remain.',
      math:String.raw`K=\begin{bmatrix}5000&-1800\\-1800&5000\end{bmatrix},\qquad M=\begin{bmatrix}2&0\\0&2\end{bmatrix}`,
      label:'Lower frequency', unit:'Hz', value:40/(2*Math.PI), abs:0.005,
      slips:[
        {value:40,feedback:'The square root of the generalized eigenvalue gives angular frequency in rad/s. Convert to cycles per second.'},
        {value:Math.sqrt(3400)/(2*Math.PI),feedback:'The opposite-motion mode stretches the coupling and has the higher frequency.'},
      ],
      hint:'Test equal and opposite components before expanding a determinant.',
      solution:[
        {text:'The equal-motion mode uses the row sum.',math:String.raw`K[1,1]^T=3200[1,1]^T,\qquad \omega^2=3200/2=1600`},
        {text:'The other eigenvalue is 6800/2. Convert the smaller square root.',math:String.raw`f_1=40/(2\pi)=6.366\ \mathrm{Hz}`},
      ],
      check:'The coupling spring does no work in the lower mode, so only the ground stiffness enters.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A linear structural solve has known displacements u = (0.2, 0.1, 0) mm. The first displacement is prescribed. Using the original first stiffness row in N/mm and an applied +9 N at that support, find the signed force exerted by the support on the structure.',
      math:String.raw`K_{1,:}=\begin{bmatrix}250&-120&-130\end{bmatrix}`,
      label:'Support force', unit:'N', value:29, abs:0.05,
      slips:[
        {value:38,feedback:'The original row includes all required external action. Remove the load already applied.'},
        {value:47,feedback:'The applied load contributes in the positive direction. It reduces the additional support force.'},
      ],
      hint:'Call the applied and support forces two distinct terms in the first equation.',
      solution:[
        {text:'Find the nodal force required to sustain the solution.',math:String.raw`(Ku)_1=250(0.2)-120(0.1)-130(0)=38\ \mathrm N`},
        {text:'Remove the applied part.',math:String.raw`R_1=38-9=29\ \mathrm N`},
      ],
      check:'A common translation adds nothing to this row because its coefficients sum to zero.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A rigid stop limits displacement to u ≤ 0.8 mm. A linear spring exerts −100u N with u in mm. Apply +55 N from the unloaded state. A static active-set iteration proposes u = 0.8 mm. What should happen?',
      correct:2,
      options:[
        {text:'Retain contact with 25 N compressive reaction.',feedback:'A compressive upper stop opposes positive motion. At the stop another positive force would be needed.'},
        {text:'Retain contact with zero reaction.',feedback:'At zero reaction the proposed motion leaves a 25 N imbalance.'},
        {text:'Release contact and solve at 0.55 mm.',feedback:'The trial reaction would be tensile. The open solution lies inside the allowed interval.'},
        {text:'Increase the penalty until the solution reaches 0.8 mm.',feedback:'The unloaded gap remains partly open under this load. The stop cannot pull the body across it.'},
      ],
      hint:'Check the sign of the force the stop would have to exert at the trial position.',
      solution:[
        {text:'Let R be the nonnegative magnitude opposing the applied load.',math:String.raw`55-100(0.8)-R=0\ \Longrightarrow\ R=-25\ \mathrm N`},
        {text:'Release the inadmissible active constraint.',math:String.raw`R=0,\qquad u=55/100=0.55\ \mathrm{mm}`},
      ],
      check:'The 0.25 mm gap and zero contact force satisfy complementarity.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A fixed-left bar is 500 mm long with constant EA = 2000 kN. An axial end force of +4 kN and a uniform axial line load of −0.004 kN/mm act simultaneously. Use one linear displacement element with consistent loading. Find signed free-end motion.',
      label:'Free-end displacement', unit:'mm', value:0.75, abs:0.001,
      slips:[
        {value:0.5,feedback:'This uses the entire distributed resultant at the free node. Weight it by the free shape function.'},
        {value:1,feedback:'That motion comes from the end force alone. Include the leftward line load.'},
      ],
      hint:'Choose a unit virtual displacement at the free node and zero at the fixed node.',
      solution:[
        {text:'Integrate the work coefficient of the linear virtual shape.',math:String.raw`f_2=4-0.004\int_0^{500}x/500\,dx=3\ \mathrm{kN}`},
        {text:'Use the element stiffness.',math:String.raw`u_2=f_2 L/(EA)=3(500)/2000=0.75\ \mathrm{mm}`},
      ],
      check:'The exact tensile force varies from 2 to 4 kN. Its average gives the same extension for constant EA.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A bolted base simulation predicts 0.83 mm deflection under a service load. Two finer meshes give 0.84 and 0.845 mm. The 0.90 mm limit applies to the installed assembly. Bolt support stiffness has not been measured and was treated as infinite. Which conclusion is supported?',
      correct:1,
      options:[
        {text:'The three passing meshes establish compliance for the installed assembly.',feedback:'All three share a support assumption that could bias total compliance.'},
        {text:'The mesh trend describes the fixed base and leaves bolt motion unknown.',feedback:'The numerical trend and the support-model uncertainty answer different questions.'},
        {text:'The unknown bolt stiffness invalidates the fixed-base mesh comparison.',feedback:'Refinement can still inform the numerical error under the specified restraint.'},
        {text:'The final mesh increment bounds the added displacement from bolt motion.',feedback:'Numerical changes under a fixed constraint do not measure real support compliance.'},
      ],
      hint:'Identify which physical parameter was held fixed across all three solves.',
      solution:[
        {text:'The last two increments are 0.01 and 0.005 mm. If that trend persists, the fixed-base limit is about 0.85 mm.'},
        {text:'A support motion of order 0.05 mm would use the remaining margin. A measured stiffness range or assembly test can constrain that effect.'},
      ],
      check:'The extrapolation describes a numerical sequence. It does not certify the support condition.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'Two linear edge nodes on x = 0 and x = 0.4 m receive a transverse upward line load q = 600(x/L) N/m with L = 0.4 m. Find the counterclockwise moment of the consistent nodal forces about a point at x = 0.1 m on the edge.',
      label:'Moment', unit:'N·m', value:20, abs:0.05,
      slips:[
        {value:32,feedback:'That moment is about x = 0. Shift the reference by 0.1 m.'},
        {value:12,feedback:'Equal nodal shares would place the resultant at midspan. The rising load shifts its centroid right.'},
      ],
      hint:'A linear virtual rotation about the requested point is reproduced exactly on this edge.',
      solution:[
        {text:'Use the triangular resultant and its position.',math:String.raw`F=\tfrac12(600)(0.4)=120\ \mathrm N,\qquad \bar x=2L/3`},
        {text:'Shift the moment to the specified origin.',math:String.raw`M=120(2(0.4)/3-0.1)=20\ \mathrm{N\,m}`},
      ],
      check:'Consistent end shares of 40 and 80 N give −4 + 24 = 20 N·m.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A developer wants to test whether an irregular mesh of linear triangles reproduces a constant-strain state in a homogeneous solid. Which experiment exercises both interpolation and assembled equilibrium?',
      correct:3,
      options:[
        {text:'Prescribe a rigid translation throughout and check total energy.',feedback:'A rigid translation has zero strain and does not exercise a nonzero stress state.'},
        {text:'Prescribe affine motion throughout and check element strains.',feedback:'This tests interpolation but leaves no free interior equation for the solver.'},
        {text:'Apply a point load and check for uniform element stresses.',feedback:'A concentrated load generally produces a nonuniform field.'},
        {text:'Apply affine boundary motion and check stresses after solving the interior.',feedback:'Constant stress should balance along internal edges, leaving an affine interior solution.'},
      ],
      hint:'Decide which coordinates the algorithm must predict rather than receive as data.',
      solution:[
        {text:'Use several independent affine boundary fields including shear. Each linear triangle can represent them exactly.'},
        {text:'Solving the free interior tests assembly and equilibrium as well as the local derivatives. Compare reactions with the corresponding boundary tractions.'},
      ],
      check:'A patch pass supports consistency for affine fields. It cannot establish accuracy for a singular load.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two bars connect a free joint to fixed anchors. Their axial stiffnesses and direction cosines toward the joint are given. Find the signed global coefficient coupling a positive vertical displacement to the horizontal force required at that joint.',
      math:String.raw`k_1=20,\ \mathbf n_1=(0.6,0.8),\qquad k_2=10,\ \mathbf n_2=(-0.8,0.6)\quad [k]=\mathrm{kN/mm}`,
      label:'Coupling coefficient', unit:'kN/mm', value:4.8, abs:0.005,
      slips:[
        {value:14.4,feedback:'The two bars lean opposite ways. Preserve the sign of the second direction product.'},
        {value:13.6,feedback:'That is the direct horizontal stiffness from squared x components. Use both coordinates for coupling.'},
      ],
      hint:'Apply unit vertical displacement and project each axial force back onto the horizontal axis.',
      solution:[
        {text:'Extension per unit vertical travel is the vertical direction cosine.',math:String.raw`K_{xy}=\sum_i k_i n_{ix}n_{iy}`},
        {text:'Combine the signed products.',math:String.raw`K_{xy}=20(0.6)(0.8)+10(-0.8)(0.6)=4.8\ \mathrm{kN/mm}`},
      ],
      check:'The same coefficient relates vertical force to horizontal travel because the element energies are quadratic.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A mapped quadrilateral uses dimensionless parent coordinates ξ and η on the square [−1, 1] × [−1, 1]. Its physical coordinates below are in mm. At ξ = 0.5, η = −0.5 find the positive Jacobian determinant converting parent area to physical area.',
      math:String.raw`x=20+20\xi+4\xi\eta,\qquad y=10+10\eta+2\xi`,
      label:'Jacobian determinant', unit:'mm²', value:176, abs:0.05,
      slips:[
        {value:180,feedback:'This uses just the diagonal product. Include the two mixed derivatives in the determinant.'},
        {value:200,feedback:'The mapping varies with position. Use the specified integration point.'},
      ],
      hint:'Differentiate both physical coordinates with respect to both parent coordinates.',
      solution:[
        {text:'A small step in ξ traces one physical edge vector. A step in η traces another. Their signed parallelogram area gives the factor multiplying the parent area. The off-diagonal entries matter because the mapping skews these directions.',math:String.raw`dA_{\rm signed}=(x_{,\xi}y_{,\eta}-x_{,\eta}y_{,\xi})\,d\xi\,d\eta`},
        {text:'Evaluate the derivative matrix.',math:String.raw`J=\begin{bmatrix}20+4\eta&4\xi\\2&10\end{bmatrix}=\begin{bmatrix}18&2\\2&10\end{bmatrix}`},
        {text:'Take its signed area multiplier.',math:String.raw`\det J=18(10)-2(2)=176\ \mathrm{mm^2}`},
      ],
      check:'The determinant stays positive over the parent square because its minimum is 152 mm².',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A frame solver tests an ideal internal pin between two planar members before applying any supports. Both ends meet at one point, with no offsets. In common global axes, the left member end receives the virtual increment (2, −1, 3). Entries are horizontal and vertical displacement in mm, then counterclockwise rotation in mrad. Which right-end increment satisfies the pin constraint and would be rejected by a rigid connection?',
      options:[
        {text:'(2, −1, 3)', feedback:'The increments match in all three components. A rigid connection would accept that motion too.'},
        {text:'(2, 1, −3)', feedback:'Opposite vertical increments separate the member ends by 2 mm. A pin constrains that displacement and can transmit vertical force.'},
        {text:'(2, −1, −3)', feedback:'The two ends move to the same point but turn through different angles. A rigid connection would block that relative turn.'},
        {text:'(−2, −1, 3)', feedback:'The horizontal increments differ by 4 mm. The pin constrains horizontal separation even when the rotations match.'},
      ],
      correct:2,
      hint:'Test compatibility first. Then ask whether imposing equal end rotations would change the outcome of the test.',
      solution:[
        {text:'Coincident ends cannot slide apart at the pin. Both translations must match in the same axes.', math:'\\delta u_R=2\\ \\mathrm{mm},\\qquad \\delta v_R=-1\\ \\mathrm{mm}'},
        {text:'A rigid connection would also require the right end to turn by +3 mrad. The pair with a right turn of −3 mrad tests a relative rotation that a pin permits.', math:'\\delta\\theta_R-\\delta\\theta_L=-6\\ \\mathrm{mrad}'},
      ],
      check:'Equal rotations could occur in a pinned structure under a particular load. A test with equal rotations alone cannot distinguish these two joint models.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'At a stepped tie carrying 2.4 kN in tension, two linear elements have areas 30 and 20 mm² and lengths 30 and 10 mm respectively. A postprocessor displays stress at their common node by weighting each adjacent element stress by the length of its support interval. Find the displayed value.',
      label:'Recovered stress', unit:'MPa', value:90, abs:0.05,
      slips:[
        {value:100,feedback:'That arithmetic mean gives equal weight to elements of unequal support length.'},
        {value:110,feedback:'Check which stress belongs to the longer interval.'},
      ],
      hint:'Integrate the piecewise stress over the specified patch and divide by the total length.',
      solution:[
        {text:'The element stresses are 2400/30 = 80 MPa and 2400/20 = 120 MPa. Accumulate stress times support length.',math:String.raw`I=80(30)+120(10)=3600\ \mathrm{MPa\,mm}`},
        {text:'Normalize by the support length.',math:String.raw`\sigma^*=3600/(30+10)=90\ \mathrm{MPa}`},
      ],
      check:'The recovered number is closer to 80 MPa. Smoothing can conceal a real jump in stress at a change of area.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A thin isotropic sheet is in plane stress. With E = 70 GPa and Poisson ratio 0.25, measured in-plane strains are +500 and −100 microstrain along x and y. Find the signed normal stress in y.',
      label:'Normal stress', unit:'MPa', value:70000*.000025/.9375, abs:0.005,
      slips:[
        {value:-7,feedback:'Applying a uniaxial law to the y strain alone discards the coupling to x.'},
        {value:1.75,feedback:'You formed the coupled strain but still need the plane-stress stiffness multiplier.'},
      ],
      hint:'Use the normal block of the plane-stress constitutive law.',
      solution:[
        {text:'Form the y combination using the measured x strain.',math:String.raw`\varepsilon_y+\nu\varepsilon_x=(-100+0.25(500))10^{-6}=25(10^{-6})`},
        {text:'Apply the correct modulus.',math:String.raw`\sigma_y=\frac{70\,000}{1-0.25^2}(25)(10^{-6})=1.867\ \mathrm{MPa}`},
      ],
      check:'A free lateral contraction from the x strain alone would be −125 microstrain. Restricting it to −100 requires tension.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A steady uniform slab generates heat at a positive constant volumetric rate. Both thickness faces are held at 20 °C and the sides are insulated. One linear element spans the thickness with exact consistent heat loads. What can the model show?',
      correct:0,
      options:[
        {text:'The reactions balance generation. The interpolated field stays at 20 °C.',feedback:'The sum of the two consistent loads equals the generated heat, yet both nodal temperatures are fixed.'},
        {text:'The reactions balance generation. The interpolated peak reaches the exact value.',feedback:'The interior depends on curvature, which a single linear temperature field cannot represent.'},
        {text:'The interpolation stays at 20 °C. The recovered end reactions vanish.',feedback:'Include the imposed heat-generation vector in each reaction. A flux from the element gradient alone misses it.'},
        {text:'The exact heat loads give a parabolic interpolation through the thickness.',feedback:'Exact integration computes the equations for the selected field. It cannot add missing curvature.'},
      ],
      hint:'Separate the prescribed temperature interpolation from the residual at each constrained row.',
      solution:[
        {text:'The interpolated field is constant. With uniform generation the exact solution is curved and reaches a maximum inside the slab.'},
        {text:'For an element generating Q watts, the consistent vector assigns Q/2 to each node. A zero gradient contribution leaves reactions of −Q/2 at both ends.'},
      ],
      check:'Add an interior temperature degree of freedom or a suitable quadratic field before reporting the peak.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A spring of stiffness 250 N/mm moves toward a stop with an initial gap of 0.4 mm. A 130 N load closes the gap. Use a linear penalty force kₚ times the penetration with kₚ = 2750 N/mm. Calculate the penetration of the penalty solution.',
      label:'Penetration', unit:'μm', value:10, abs:0.01,
      slips:[
        {value:120,feedback:'That is travel beyond the gap with no contact force. The penalty spring shares the excess load.'},
        {value:30000/2750,feedback:'The original spring also carries an increment of force during penetration.'},
      ],
      hint:'At first touch the ordinary spring already carries a part of the applied load.',
      solution:[
        {text:'Find the load above first touch.',math:String.raw`P_{\rm extra}=130-250(0.4)=30\ \mathrm N`},
        {text:'Once contact starts, an extra penetration p stretches the ordinary spring by p and compresses the penalty spring by p. The two stiffnesses see the same incremental motion and share the extra load.',math:String.raw`130=250(0.4+p)+2750p\quad\text{in N with }p\text{ in mm}`},
        {text:'Solve for penetration and convert to micrometres.',math:String.raw`p=\frac{30}{250+2750}=0.010\ \mathrm{mm}=10\ \mu\mathrm m`},
      ],
      check:'The contact force is 27.5 N and the ordinary spring carries 102.5 N, for a total of 130 N.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An initially unloaded linear fixture is loaded proportionally by two final actions. A 2 kN force acts right with final displacement 0.7 mm right. A 40 N·m counterclockwise couple acts where the final rotation is 0.005 rad clockwise. Fixed supports do no work. The solver reports 0.63 J strain energy. Find the absolute discrepancy as a percentage of the external work.',
      label:'Relative discrepancy', unit:'%', value:5, abs:0.01,
      slips:[
        {value:100*.03/.63,feedback:'The computed strain energy is the denominator here. Use the external work as the specified reference.'},
        {value:21.25,feedback:'Positive couple work would add energy here. Its location rotates in the opposite direction.'},
      ],
      hint:'Evaluate each final generalized force against its own signed displacement. Use the proportional loading path.',
      solution:[
        {text:'Use counterclockwise as positive for both moment and rotation. The moment acts against the measured rotation, so that pair contributes negative work. Under proportional loading in a linear fixture, both generalized forces rise from zero to their final values.',math:String.raw`W=\int_0^1\lambda\,(Fu+M\theta)\,d\lambda=\tfrac12(Fu+M\theta)`},
        {text:'Include the opposing rotational contribution.',math:String.raw`W=\tfrac12[2000(0.0007)+40(-0.005)]=0.60\ \mathrm J`},
        {text:'Use the stated reference for the percentage.',math:'\\frac{|0.63-0.60|}{0.60}=0.05=5\\%'},
      ],
      check:'A fixed-support linear elastic solution with exactly these loads should balance work and strain energy. Check omitted actions, output conventions and signs.',
    }},
  ],
} satisfies Assessment
