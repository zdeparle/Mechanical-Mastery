import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Finite element analysis · Final B', minutes:160,
  description:'Review strain recovery, integration order, modal extraction and reaction forces. Identify which claims are supported by the given verification records.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'Neighboring linear triangles of the same material in a coarse bending mesh share an edge and both edge nodes. Recovered integration-point strains differ. Which statement follows for a standard displacement formulation without additional constraints?',
      correct:1,
      options:[
        {text:'The two strains must coincide along the edge once the global residual is small.',feedback:'A small residual enforces the discrete equations. Element gradients need not match.'},
        {text:'Displacement along the edge is continuous, but the derivative normal to it can jump.',feedback:'Both elements interpolate the same edge values. Nodes off the edge contribute to the normal derivative.'},
        {text:'The triangles can separate at the edge midpoint while matching both endpoints.',feedback:'Each displacement on the straight edge is fixed by its two endpoint values.'},
        {text:'Tractions must agree pointwise because both triangles have constant stress.',feedback:'Weak nodal equilibrium includes contributions from all adjoining elements and applied loads.'},
      ],
      hint:'Restrict each element’s affine field to the shared line.',
      solution:[
        {text:'Two linear functions on a line that agree at both endpoints agree throughout that edge.'},
        {text:'Changing the motion of a third node alters the normal gradient without changing edge motion. Constant stresses can therefore differ.'},
      ],
      check:'Compare the response on refined meshes. A smoothed plot can hide these element-to-element differences.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'For a rectangular four-node element use the mapping and corner shape below. Evaluate the signed derivative of N with respect to physical y at ξ = −0.5 and η = 0.2. The dimensions are in mm.',
      math:String.raw`x=24(1+\xi),\quad y=8(1+\eta),\quad N=(1-\xi)(1-\eta)/4`,
      label:'Physical derivative (per mm)', unit:'', value:-1.5/32, abs:0.00005,
      slips:[
        {value:-0.375,feedback:'This derivative is with respect to η. Convert it to the physical length coordinate.'},
        {value:-1.5/96,feedback:'The vertical scale is 8 mm per parent coordinate, independent of the horizontal scale.'},
      ],
      hint:'Hold physical x fixed and use the chain rule for y.',
      solution:[
        {text:'At fixed ξ, differentiate the factor containing η.',math:String.raw`N_{,\eta}=-(1-\xi)/4=-0.375`},
        {text:'Divide by the vertical mapping derivative.',math:String.raw`N_{,y}=N_{,\eta}/8=-0.046875\ \mathrm{mm^{-1}}`},
      ],
      check:'The shape decreases as y increases. Across 16 mm its value falls by 0.75 at this ξ.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A structural frame simulation predicts 0.420 mm motion under 6 kN. An unloaded measurement gives a zero offset of +0.020 mm and the reading at that load is +0.470 mm. Assume the offset is constant and force exact. Find the signed prediction error as a percentage of the corrected measured travel, using prediction minus measurement.',
      label:'Relative error', unit:'%', value:-100*.03/.45, abs:0.01,
      slips:[
        {value:-100*.05/.47,feedback:'The full reading contains a zero offset. Correct it before forming both difference and denominator.'},
        {value:100*.03/.45,feedback:'That magnitude describes an underprediction. Preserve the specified subtraction order.'},
      ],
      hint:'Establish a measured change from unloaded to loaded before comparing the model.',
      solution:[
        {text:'Correct the reference.',math:String.raw`\Delta_{\rm test}=0.470-0.020=0.450\ \mathrm{mm}`},
        {text:'Compute the signed fraction.',math:String.raw`100(0.420-0.450)/0.450=-6.667\%`},
      ],
      check:'The model is stiffer in this loading direction. A single scalar error does not locate the source of that bias.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'An integrated support load computed on three geometrically similar meshes with sizes h, h/3 and h/9 is 116, 108 and 107 kN. Under a single dominant power error, find the observed order p to two decimal places.',
      math:String.raw`Q(h)=Q_\infty+c h^p`,
      label:'Observed order', unit:'', value:Math.log(8)/Math.log(3), abs:0.006,
      slips:[
        {value:3,feedback:'This assumes a factor-of-two mesh change. Use the actual ratio of consecutive element sizes.'},
        {value:8,feedback:'That is the ratio of successive differences. Convert the ratio to an exponent.'},
      ],
      hint:'Subtract adjacent values so that the unknown limit disappears.',
      solution:[
        {text:'The difference ratio is independent of c and the unknown limit.',math:String.raw`\frac{116-108}{108-107}=3^p=8`},
        {text:'Take logarithms using the actual refinement ratio.',math:String.raw`p=\ln 8/\ln 3=1.893`},
      ],
      check:'The extrapolated result is about 106.857 kN. Another refinement can test whether the ratio persists.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A steady thermal model uses only prescribed heat fluxes on its outer boundary. Internal heaters supply 60 W and the specified net outward boundary flow is 55 W. Material conductivity is positive. What should a reviewer conclude?',
      correct:0,
      options:[
        {text:'A steady solution cannot balance these data. Even balanced pure-flux data require a temperature reference for uniqueness.',feedback:'The net input is 5 W and adding a constant to any temperature field would leave its gradients unchanged.'},
        {text:'Only a reference temperature is missing. A passive change of temperature origin removes the imbalance.',feedback:'A passive offset changes no heat rate. A prescribed-temperature node could supply an extra reaction and change the problem.'},
        {text:'The finite element method can place the remaining 5 W in a steady internal energy term.',feedback:'A stored-energy rate requires a transient balance.'},
        {text:'Refinement will lower total generation from 60 to 55 W.',feedback:'The prescribed integrated input and output are incompatible independently of the mesh.'},
      ],
      hint:'Sum the equations of the full mesh before eliminating any temperature.',
      solution:[
        {text:'At steady state total input must equal outward flow.',math:String.raw`\dot Q_{\rm in}-\dot Q_{\rm out}=60-55=5\ \mathrm W`},
        {text:'Correct the physical heat balance first. With only flux data the solution of the balanced model still admits an arbitrary constant.'},
      ],
      check:'A temperature clamp that removes the excess 5 W is an added physical heat sink.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'For three axial degrees of freedom with u₁ = 0, an element of stiffness 60 N/mm joins 1 to 2, another of 40 N/mm joins 2 to 3, and an independent spring of 20 N/mm connects 3 to ground. Forces of +10 and +18 N act at 2 and 3 respectively. Find u₃ positive in the loading direction.',
      label:'Displacement', unit:'mm', value:0.5, abs:0.0005,
      slips:[
        {value:0.3,feedback:'This holds node 2 fixed. Include both its own load and movement through the connecting spring.'},
        {value:0.45,feedback:'This is the extension of a 40 N/mm spring under 18 N alone. At node 3 the ground spring shares the load.'},
      ],
      hint:'Keep the off-diagonal contributions when assembling the two free rows.',
      solution:[
        {text:'Collect the endpoint stiffnesses at each free node.',math:String.raw`100u_2-40u_3=10,\qquad -40u_2+60u_3=18`},
        {text:'Substitute the first row into the second.',math:String.raw`u_2=0.1+0.4u_3,\qquad 44u_3=22\ \Rightarrow\ u_3=0.50\ \mathrm{mm}`},
      ],
      check:'The first spring carries 18 N and the ground spring carries 10 N, balancing the 28 N applied.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'One uniform two-node bar has total mass 12 kg and both axial nodes free. Use consistent mass. For the mode vector shown, find the generalized mass without renormalizing the vector.',
      math:String.raw`M=\frac{m}{6}\begin{bmatrix}2&1\\1&2\end{bmatrix},\qquad \phi=\begin{bmatrix}1\\-1\end{bmatrix}`,
      label:'Generalized mass', unit:'kg', value:4, abs:0.005,
      slips:[
        {value:12,feedback:'That would be the mass of rigid translation or the result with a diagonal lumped matrix.'},
        {value:2,feedback:'This is the scalar eigenvalue of M on the given vector. The final projection contributes its squared norm.'},
      ],
      hint:'Find the coefficient of one half the squared generalized velocity in the kinetic energy.',
      solution:[
        {text:'Multiply the matrix by the unscaled mode.',math:String.raw`M\phi=[2,-2]^T\ \mathrm{kg}`},
        {text:'Project onto the original shape.',math:String.raw`m_\phi=\phi^T M\phi=2+2=4\ \mathrm{kg}`},
      ],
      check:'The interpolated speed vanishes at midspan. Integrating the squared linear mode gives one third of the total mass.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A virtual-work derivation for an axial bar uses tensile force N(x), positive distributed load q in +x and an applied right-end force T. The left end is fixed. Which weak statement applies to all admissible virtual displacements w?',
      correct:3,
      options:[
        {text:'∫Nw dx = ∫qw′ dx + T w(L)',feedback:'The internal work requires the virtual strain. A distributed force acts through displacement.'},
        {text:'∫Nw′ dx = ∫qw dx − T w(L)',feedback:'At the right end a positive traction does positive work through positive end motion.'},
        {text:'∫Nw′ dx = ∫qw dx with w(L) = 0',feedback:'Restricting the loaded end removes the variation needed to enforce its natural boundary condition.'},
        {text:'∫Nw′ dx = ∫qw dx + T w(L) with w(0) = 0',feedback:'The fixed-end variation vanishes and the applied force retains its work term.'},
      ],
      hint:'Start from local force balance and integrate the force derivative by parts.',
      solution:[
        {text:'Use equilibrium and the natural end condition.',math:String.raw`N'+q=0,\qquad N(L)=T`},
        {text:'Transfer the derivative to w and eliminate the fixed-end work.',math:String.raw`\int_0^L N w'\,dx=\int_0^L q w\,dx+T w(L)`},
      ],
      check:'Taking w proportional to x recovers the correct consistent right-end force for a uniform load.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A nonlinear spring with positive displacement u in mm satisfies the following residual equation in N. Start a Newton solve at u = 1.0 mm and give the updated displacement after one full step using the consistent tangent.',
      math:String.raw`R(u)=80u+20u^3-156`,
      label:'Updated displacement', unit:'mm', value:1.4, abs:0.0005,
      slips:[
        {value:1.56,feedback:'Using the secant stiffness at the current point misses the derivative of the cubic term.'},
        {value:0.4,feedback:'This is the correction. Add it to the current displacement.'},
      ],
      hint:'Linearize the residual about the supplied starting point.',
      solution:[
        {text:'Evaluate both the imbalance and local slope.',math:String.raw`R(1)=-56,\qquad R'(1)=80+60=140\ \mathrm{N/mm}`},
        {text:'Go to the zero of the tangent line.',math:String.raw`u_1=1-(-56)/140=1.4\ \mathrm{mm}`},
      ],
      check:'The nonlinear residual there is +10.88 N. Another iteration is required for a tight force tolerance.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'Two candidate replacements for a distributed edge traction have the same total force. The analysis is intended to reproduce the work under arbitrary infinitesimal rigid translations and rotations. What further condition must the replacement satisfy?',
      correct:2,
      options:[
        {text:'Match the peak value of the original traction.',feedback:'A peak says little about where the force acts.'},
        {text:'Match the total sum of squared nodal forces.',feedback:'A force norm depends on how many nodes receive the load. Rigid rotation couples to position.'},
        {text:'Match the signed moment vector about one common reference point.',feedback:'The virtual rotation couples to the resultant moment about the chosen point.'},
        {text:'Use equal weights on every boundary node.',feedback:'Equal shares move the center of force on uneven meshes or nonuniform tractions.'},
      ],
      hint:'Decompose a rigid virtual motion into a shift and a rotation about a chosen origin.',
      solution:[
        {text:'Use the work of a nodal force distribution.',math:String.raw`\delta W=\delta\mathbf a\cdot\sum\mathbf F_i+\delta\boldsymbol\theta\cdot\sum(\mathbf r_i\times\mathbf F_i)`},
        {text:'Matching the two resultants makes these terms equal for every rigid motion. With equal forces, changing the common origin preserves moment equality.'},
      ],
      check:'Matching rigid work alone does not guarantee the right work for local deformation.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A two-node bar has constant EA = 1500 kN and expansion coefficient 16 microstrain per kelvin. Temperature rise is quadratic along the bar. Find the signed right component of the equivalent thermal load vector on the right-hand side of Kd = f + fₜ. Positive x points right.',
      math:String.raw`\Delta T=60(x/L)^2\ \mathrm K`,
      label:'Right component', unit:'N', value:480, abs:0.2,
      slips:[
        {value:720,feedback:'A linear ramp would average 30 K. Integrate the specified quadratic profile.'},
        {value:-480,feedback:'The equivalent thermal load on the right node drives expansion. The reaction from a fixed right support has the opposite sign.'},
      ],
      hint:'Use the free shape derivative and integrate the initial strain against it.',
      solution:[
        {text:'The right shape derivative is 1/L, so the temperature factor becomes the spatial mean.',math:String.raw`\frac1L\int_0^L60(x/L)^2\,dx=20\ \mathrm K`},
        {text:'Multiply by the axial rigidity and thermal coefficient.',math:String.raw`f_{T,2}=1.5(10^6)\cdot16(10^{-6})\cdot20=480\ \mathrm N`},
      ],
      check:'The left thermal component is −480 N. The assembled pair has zero net force.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'For a linear triangle in plane stress, the derivative column for one x displacement, element area, thickness and elastic matrix are supplied in mm and MPa units. Compute the corresponding diagonal stiffness entry in kN/mm.',
      math:String.raw`b=(0.02,0,-0.01)^T\ \mathrm{mm}^{-1},\quad A=600\ \mathrm{mm^2},\ t=2\ \mathrm{mm},\quad D=10^3\begin{bmatrix}100&20&0\\20&100&0\\0&0&40\end{bmatrix}\ \mathrm{MPa}`,
      label:'Diagonal stiffness', unit:'kN/mm', value:52.8, abs:0.05,
      slips:[
        {value:48,feedback:'The x displacement also generates shear through its derivative with respect to y.'},
        {value:26.4,feedback:'This omits the thickness multiplier when integrating over volume.'},
      ],
      hint:'The requested entry is twice the element energy for a unit motion of this degree of freedom.',
      solution:[
        {text:'Evaluate the local quadratic form.',math:String.raw`b^TDb=10^3[100(0.02)^2+40(0.01)^2]=44\ \mathrm{N/mm^4}`},
        {text:'Integrate the constant value through the element.',math:String.raw`K_{ii}=44(600)(2)=52\,800\ \mathrm{N/mm}`},
      ],
      check:'The entry is positive and doubles with thickness. There is no coupling term from the zero y-normal component.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A pin-jointed two-bar node connects to fixed anchors along two distinct unit directions. The model retains only axial material stiffness with positive stiffness in both members. Which statement about the free 2 × 2 stiffness is valid even if the two directions are opposite?',
      correct:3,
      options:[
        {text:'Two positive axial stiffnesses ensure two positive eigenvalues.',feedback:'Both may act along the same line and supply no transverse stiffness.'},
        {text:'The smaller eigenvalue equals the smaller member stiffness in all geometries.',feedback:'A transverse mode can be much softer when directions almost coincide.'},
        {text:'A negative direction cosine permits a negative strain energy mode.',feedback:'Each projected elongation enters the energy squared.'},
        {text:'The matrix is positive semidefinite and becomes singular if the two directions are collinear.',feedback:'A displacement perpendicular to both directions is then in its null space.'},
      ],
      hint:'Express the joint energy as a sum of two squared projections.',
      solution:[
        {text:'For an arbitrary motion v the quadratic form is nonnegative.',math:String.raw`\mathbf v^T K\mathbf v=\sum k_i(\mathbf n_i\cdot\mathbf v)^2\ge0`},
        {text:'The form vanishes for a nonzero motion only when both projections vanish. A common perpendicular exists in the plane for collinear bars.'},
      ],
      check:'Opposite unit vectors give the same directional stiffness matrix because the sign is used twice.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'In a refinement study a stress at the same physical point changes from 164 to 172 MPa when the mesh size is halved. Independent smooth-region studies support second-order convergence for this output. Find the signed Richardson estimate of the limiting stress.',
      label:'Limit estimate', unit:'MPa', value:172+8/3, abs:0.01,
      slips:[
        {value:180,feedback:'Adding the full last increment assumes first-order convergence with halved mesh size.'},
        {value:170,feedback:'The trend rises as the mesh is refined. Check which sign and which power ratio enter the correction.'},
      ],
      hint:'Represent both errors as the same coefficient times the square of mesh size.',
      solution:[
        {text:'The coarse error is four times the fine error.',math:String.raw`164-Q_*=4(172-Q_*)`},
        {text:'Recover the limiting value.',math:String.raw`Q_*=172+(172-164)/(4-1)=174.667\ \mathrm{MPa}`},
      ],
      check:'The correction of 2.667 MPa is smaller than the last change. This estimate would be unreliable for an unresolved singular peak.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A planar frame member has a rigidly connected left end and a released right end. End translations are fixed for a local check, the left rotation is prescribed as +0.006 rad, and there is no member load. For the supplied slope submatrix, find the left end moment required when the right end is moment free. Use EI = 18 kN·m² and L = 3 m.',
      math:String.raw`\begin{bmatrix}M_i\\M_j\end{bmatrix}=\frac{EI}{L}\begin{bmatrix}4&2\\2&4\end{bmatrix}\begin{bmatrix}\theta_i\\\theta_j\end{bmatrix}`,
      label:'Left end moment', unit:'N·m', value:108, abs:0.05,
      slips:[
        {value:144,feedback:'Setting the right rotation to zero clamps it. Its reaction moment must vanish instead.'},
        {value:72,feedback:'The coupling coefficient alone describes the other end with zero additional rotation. Enforce the release first.'},
      ],
      hint:'Use the zero moment row before recovering the remaining reaction.',
      solution:[
        {text:'Allow the right end to rotate into equilibrium.',math:String.raw`0=2\theta_i+4\theta_j\quad\Rightarrow\quad\theta_j=-0.003`},
        {text:'Substitute into the left row.',math:String.raw`M_i=(18/3)[4(0.006)+2(-0.003)]=0.108\ \mathrm{kN\,m}`},
      ],
      check:'Releasing a rotation reduces the effective slope stiffness from 4EI/L to 3EI/L.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A straight ideal column model returns a positive load multiplier of 2.4 on a 5 kN reference compression. The first eigenvector has a maximum lateral component printed as 1 mm. What is the defensible reading?',
      correct:0,
      options:[
        {text:'The ideal critical load is 12 kN, and the listed vector supplies a scaled mode shape.',feedback:'The eigenvalue multiplies the reference load. Shape amplitude requires another analysis or normalization.'},
        {text:'The column will deform exactly 1 mm under 12 kN compression.',feedback:'An eigenvector may be rescaled without changing its eigenvalue.'},
        {text:'The reference load must be divided by 2.4 to predict buckling.',feedback:'The stated multiplier scales the reference load upward to the ideal instability.'},
        {text:'The installed part has a verified capacity of 12 kN with imperfections.',feedback:'The ideal calculation gives no bound on unmodeled imperfections or material nonlinearity.'},
      ],
      hint:'Determine what can change when the same eigenvector is multiplied by ten.',
      solution:[
        {text:'Scale the specified load case.',math:String.raw`P_{\rm cr}=2.4(5)=12\ \mathrm{kN}`},
        {text:'A linear homogeneous eigenproblem leaves mode amplitude undetermined. Predicting deformation requires a load path, imperfections and a suitable response model.'},
      ],
      check:'A physical capacity claim needs a separate check of the real supports, imperfections and material response.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A prismatic part has a plane-strain state in x and y with zero longitudinal strain in z. The isotropic material has Poisson ratio 0.28. In-plane normal stresses are −80 and +30 MPa. Recover the signed normal stress in z, tensile positive.',
      label:'Longitudinal stress', unit:'MPa', value:-14, abs:0.01,
      slips:[
        {value:0,feedback:'A zero longitudinal strain may require a nonzero reaction stress.'},
        {value:14,feedback:'The in-plane sum is compressive. Check the sign when solving the zero-strain equation.'},
      ],
      hint:'Set the third normal strain in three-dimensional Hooke’s law to zero.',
      solution:[
        {text:'Write the constrained normal component.',math:String.raw`0=\varepsilon_z=[\sigma_z-\nu(\sigma_x+\sigma_y)]/E`},
        {text:'Isolate the stress.',math:String.raw`\sigma_z=0.28(-80+30)=-14\ \mathrm{MPa}`},
      ],
      check:'Compression in the plane would tend to expand the part along z. Additional compression suppresses that expansion.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A bilinear quadrilateral is ordered around the boundary. The Jacobian determinant is positive at the four interior Gauss points but negative at one corner. What is the appropriate next step for a physical area calculation and stiffness analysis?',
      correct:1,
      options:[
        {text:'Use the absolute determinant at all quadrature points and keep the element.',feedback:'Taking an absolute value can hide a folded mapping that represents a region more than once.'},
        {text:'Reject the folded map and repair the geometry or connectivity before reintegrating.',feedback:'The sign change forces a zero determinant somewhere inside the element.'},
        {text:'Use a single center point so the negative corner is not sampled.',feedback:'Reduced quadrature cannot restore one-to-one geometry.'},
        {text:'Reverse the whole node order to guarantee a positive map.',feedback:'A uniform reversal flips the signs on both sides. A sign change would remain.'},
      ],
      hint:'Trace a continuous line between the offending corner and any positive sample.',
      solution:[
        {text:'A continuous determinant of opposite signs passes through zero along this line. The inverse mapping derivative fails there.'},
        {text:'Check node ordering, corner locations and edge geometry. Remesh until the map has a consistent positive orientation.'},
      ],
      check:'A uniformly negative orientation may be repaired by reversing the order. A map with mixed signs needs closer inspection.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A cooling strip between two prescribed temperatures consists of two uniform linear conduction elements in series. Their conductances are 6 W/K from 65 °C to the shared node and 4 W/K from the node to 15 °C. The first element generates 60 W uniformly and the second has no generation. Calculate the nodal temperature using consistent heat inputs.',
      label:'Shared temperature', unit:'°C', value:48, abs:0.02,
      slips:[
        {value:51,feedback:'Only half of the first element’s uniform generation enters the shared-node row.'},
        {value:45,feedback:'The prescribed temperatures alone set this value. Include the generation vector.'},
      ],
      hint:'Write the interior row using the original element temperature gradients and the consistent source term.',
      solution:[
        {text:'Assign the interior share of the source by linear interpolation.',math:String.raw`f_2=60/2=30\ \mathrm W`},
        {text:'Balance conductive rates against the assigned source.',math:String.raw`6(T-65)+4(T-15)=30\ \Rightarrow\ T=48\,^\circ\mathrm C`},
      ],
      check:'The hot end adds 72 W after its own 30 W source share is accounted for. The cold end removes 132 W.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A flat tie resists 24 kN axial tension. The governing nominal-stress rule for this exercise divides total force by net area through the two holes in one transverse row. Width 90 mm, thickness 5 mm and hole diameters 12 and 18 mm are exact. A converged model gives 184 MPa peak tensile stress. What concentration factor follows from the stipulated net nominal stress?',
      label:'Net-section factor', unit:'', value:2.3, abs:0.002,
      slips:[
        {value:3.45,feedback:'That factor uses gross area. Remove both diameters from the section width first.'},
        {value:2.76,feedback:'That denominator removes only the larger hole. Both lie on the specified cut.'},
      ],
      hint:'Keep the reference stress convention explicit throughout the comparison.',
      solution:[
        {text:'Form the reference section on the actual cut.',math:String.raw`A_n=(90-12-18)(5)=300\ \mathrm{mm^2},\quad \sigma_n=24\,000/300=80\ \mathrm{MPa}`},
        {text:'Divide the reported local stress by this nominal value.',math:String.raw`K_n=184/80=2.30`},
      ],
      check:'The gross reference gives a higher factor for the same peak. Quoting the reference area is essential when comparing models.',
    }},
  ],
} satisfies Assessment
