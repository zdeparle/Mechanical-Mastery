import {reported} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Mechanics of materials · Final A', minutes:160,
  description:'State the support conditions on your scratch diagram and mark which quantities are signed. Treat failure criteria as separate model checks. Use linear elasticity and small deflections where applicable.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A simply supported span of length 2 m has constant EI = 30 kN·m². An applied end couple acts directly on the beam at the left support. With upward displacement positive and x measured from the left support, the measured bending moment is given below. Find the signed slope at the left support in radians. Both support elevations are zero.',
      math:String.raw`EIy''=M(x),\qquad M(x)=3(1-x/2)\ \mathrm{kN\,m}\quad (x\ \text{in m})`,
      label:'Left slope', unit:'rad', value:-1/15, abs:0.00012,
      slips:[
        {value:0.1,feedback:'The integral of curvature gives the change in slope. The slope at each individual support depends on the end elevations.'},
        {value:-0.05,feedback:'Equal and opposite end slopes would follow from symmetric curvature. Here curvature is greater at the left.'},
      ],
      hint:'Integrate twice. A simple support fixes a displacement while allowing rotation.',
      solution:[
        {text:'A simple support fixes elevation while allowing rotation. Positive curvature makes the slope increase along the beam. Returning to the same elevation therefore requires a negative starting slope.',math:String.raw`y'(x)=y'(0)+\int_0^x \frac{M(t)}{EI}\,dt,\qquad y(0)=y(2)=0`},
        {text:'Measure x and y in meters. The left displacement fixes the additive constant in y.',math:String.raw`y'=0.1(x-x^2/4)+C,\qquad y=0.1(x^2/2-x^3/12)+Cx`},
        {text:'Enforce the other support elevation. The coefficient C is the initial slope.',math:String.raw`0=y(2)=0.1(2-8/12)+2C,\quad C=-1/15=-0.06667\ \mathrm{rad}`},
      ],
      check:'The right slope is +0.03333 rad. Their difference is the area 0.10 rad under the curvature diagram.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A cantilever tip initially sits 0.80 mm above a frictionless stop. Under its assigned downward loading, the released beam would descend 0.55 mm at the tip. Its tip flexibility is 0.10 mm/kN. The stop can only push up. What is the consistent solution?',
      correct:3,
      options:[
        {text:'A 2.5 kN upward force closes the gap.',feedback:'An upward force would decrease the downward movement and make the gap larger.'},
        {text:'A 2.5 kN downward force holds the tip against the stop.',feedback:'Such a solution satisfies equality of positions but would require a tension connection.'},
        {text:'A 5.5 kN upward reaction holds the tip at its initial height.',feedback:'That reaction presumes zero clearance and contact from the beginning.'},
        {text:'No reaction develops and a gap of 0.25 mm remains.',feedback:'The free deflection never reaches the stop. A zero reaction with positive clearance satisfies both contact conditions.'},
      ],
      hint:'Test the released displacement against the available clearance before enforcing equality.',
      solution:[
        {text:'On the contact branch, a positive upward force R reduces the computed downward movement.',math:String.raw`0.80=0.55-0.10R\quad\Rightarrow\quad R=-2.5\ \mathrm{kN}`},
        {text:'That sign violates the stop constraint. Release the stop and evaluate remaining clearance.',math:String.raw`R=0,\qquad g=0.80-0.55=0.25\ \mathrm{mm}`},
      ],
      check:'A positive remaining gap requires zero reaction. If the stop were glued to the beam the admissible force directions would differ.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'An inclined seam has outward normal n and tangent s as given below. Compute the signed tangential traction along s for the indicated plane stress tensor. Column vectors use the x,y order.',
      math:String.raw`\boldsymbol\sigma=\begin{bmatrix}85&-20\\-20&25\end{bmatrix}\ \mathrm{MPa},\quad n=(3,4)^T/5,\quad s=(-4,3)^T/5`,
      label:'Tangential traction', unit:'MPa', value:-23.2, abs:0.03,
      slips:[
        {value:23.2,feedback:'Check the supplied tangent direction. Turning it around reverses the reported sign.'},
        {value:27.4,feedback:'This is the normal projection. The tangential traction uses the other direction vector.'},
      ],
      hint:'Form the traction vector by matrix multiplication before projecting onto either direction.',
      solution:[
        {text:'Apply the stress tensor to the specified unit normal.',math:String.raw`t=\boldsymbol\sigma n=(35,8)^T\ \mathrm{MPa}`},
        {text:'Project the result on the tangent as written.',math:String.raw`\tau_{ns}=s^Tt=(-4\cdot35+3\cdot8)/5=-23.2\ \mathrm{MPa}`},
      ],
      check:'The squared length 35² + 8² equals 27.4² + 23.2² when the traction is resolved in the seam basis.',
    }},
    {week:'11',task:reported({
      kind:'number',
      prompt:'Three strain grids at 0°, −45° and 90° from x read +420, +370 and −80 microstrain. The axes are right-handed with positive angle counterclockwise in the plane. What is the engineering shear strain γxy? A common additive offset may be present in all three readings.',
      label:'Engineering shear strain', unit:'με', value:-400, abs:0.8,
      slips:[
        {value:400,feedback:'The diagonal grid points at minus 45 degrees. Its shear term enters with a minus sign.'},
        {value:-200,feedback:'That is the off-diagonal strain tensor entry. Engineering shear is twice this component.'},
      ],
      hint:'Insert the signed grid angle into the transformation for normal strain. Form a combination that cancels a common reading shift.',
      solution:[
        {text:'The minus-diagonal grid reads the mean normal strain minus half the engineering shear.',math:String.raw`\varepsilon_{-45}=(\varepsilon_x+\varepsilon_y-\gamma_{xy})/2`},
        {text:'Subtract twice the diagonal reading from the sum of the two axial readings. The coefficient sum of any offset is zero.',math:String.raw`\gamma_{xy}=420-80-2(370)=-400\ \mu\varepsilon`},
      ],
      check:'A diagonal grid at +45° with the same offset would read −30 microstrain. The difference of the diagonal readings is −400 microstrain.',
    },'length ratio')},
    {week:'01',task:{
      kind:'choice',
      prompt:'A tensile strip contains a small transverse through-hole. A report multiplies a tabulated concentration factor based on gross section stress by the larger net section stress. Both nominal stresses refer to the same load. How should the report be interpreted in the stated linear elastic model?',
      correct:1,
      options:[
        {text:'Matching axial resultants makes it exact.',feedback:'The reference stress forms the denominator in the definition of the concentration factor.'},
        {text:'It overstates the predicted peak by the gross-to-net area ratio.',feedback:'Using the smaller area raises the nominal stress by that ratio without changing the stated factor.'},
        {text:'It understates the predicted peak by the net-to-gross area ratio.',feedback:'Using net area raises the computed stress under the same applied force.'},
        {text:'It is exact only when the hole lies on the symmetry line.',feedback:'Symmetry can influence the value of the concentration, but it does not reconcile the two base areas.'},
      ],
      hint:'Write a separate peak-stress expression for the correct calculation and the reported one using the same tabulated factor.',
      solution:[
        {text:'Use the gross area in the reference stress specified by the table.',math:String.raw`\sigma_{\max}=K_g P/A_g,\qquad \sigma_{\rm report}=K_g P/A_n`},
        {text:'Take the ratio. With material removed, the gross area exceeds the net area.',math:String.raw`\sigma_{\rm report}/\sigma_{\max}=A_g/A_n>1`},
      ],
      check:'An equivalent factor using the net section would equal the gross-based factor times the net-to-gross area ratio.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A thin closed cylinder of mean radius 150 mm and wall thickness 3 mm has internal pressure 1.4 MPa above the surroundings. A set of external ties carries 40% of the pressure end thrust. A separate 18 kN axial compressive load passes entirely through the wall. Find the net axial membrane stress far from end effects. Use mean-radius thin-wall areas.',
      label:'Axial membrane stress', unit:'MPa', value:21-20/Math.PI, abs:0.025,
      slips:[
        {value:21,feedback:'The wall also carries the separate axial compression. Superpose it with the residual pressure tension.'},
        {value:35-20/Math.PI,feedback:'The ties remove part of the end thrust before the remaining axial force enters the wall.'},
      ],
      hint:'Write the total end thrust on the circular opening and then balance the forces carried by the ties and the wall.',
      solution:[
        {text:'The pressure thrust acts over the inner disk in the thin-wall approximation. Only sixty percent reaches the wall.',math:String.raw`N_z=0.60(1.4)\pi(150)^2-18000\ \mathrm N`},
        {text:'The axial resisting area is circumference times thickness.',math:String.raw`\sigma_z=\frac{N_z}{2\pi(150)(3)}=21-\frac{20}{\pi}=14.63\ \mathrm{MPa}`},
      ],
      check:'The hoop stress is still 70 MPa in this membrane model. The longitudinal ties change the end-force path.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Two elastic readings on a freely contracting, isotropic coupon are shown below. The strain channels may each contain a different constant zero offset. Stress is uniaxial along x and temperature stays fixed. Use increments to infer the shear modulus.',
      math:String.raw`\begin{array}{c|rr}\sigma_x\ (\mathrm{MPa})&\varepsilon_x\ (\mu\varepsilon)&\varepsilon_y\ (\mu\varepsilon)\\\hline 25&160&-20\\145&960&-220\end{array}`,
      label:'Shear modulus', unit:'GPa', value:60, abs:0.1,
      slips:[
        {value:150,feedback:'The stress increment divided by axial strain increment gives Young’s modulus. Use the lateral response as well.'},
        {value:100,feedback:'The lateral strain change is negative here. Poisson’s ratio has a minus sign in its definition.'},
      ],
      hint:'Find the slope of each gauge against stress. A fixed intercept drops out of a difference.',
      solution:[
        {text:'Both differences refer to the same 120 MPa change in applied stress.',math:String.raw`E=\frac{120}{800(10^{-6})}\ \mathrm{MPa}=150\ \mathrm{GPa},\qquad\nu=-\frac{-200}{800}=0.25`},
        {text:'Use the isotropic elastic relation between Young’s modulus and the shear modulus.',math:String.raw`G=\frac{E}{2(1+\nu)}=\frac{150}{2.50}=60.0\ \mathrm{GPa}`},
      ],
      check:'The ratio E/G is 2.5 for the measured positive Poisson ratio. The initial zero offsets do not enter.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'Two smooth uniaxial coupons have identical geometry, strength and positive peak stress of 200 MPa. One cycles from 0 to 200 MPa and the other from 100 to 200 MPa. Compare their linear Goodman utilizations using target-life fully reversed strength 160 MPa and ultimate strength 640 MPa. Ignore residual stress.',
      correct:2,
      options:[
        {text:'The utilizations agree because nominal peak stress is identical.',feedback:'Goodman’s two terms weight cyclic amplitude and tensile mean differently.'},
        {text:'The 100 to 200 MPa cycle has higher utilization because its mean is higher.',feedback:'The rise in mean comes with a drop of the same size in amplitude. The amplitude denominator is smaller.'},
        {text:'The 0 to 200 MPa cycle has higher utilization because the amplitude penalty dominates.',feedback:'Its amplitude is 50 MPa larger, weighted by a denominator only one quarter of the mean-stress denominator.'},
        {text:'The 0 to 200 MPa cycle has lower utilization because its load ratio is zero.',feedback:'The lower minimum raises the stress range. Evaluate both mean and alternating parts.'},
      ],
      hint:'Separate the mean from half the range in each history. Compare the weights on those two terms.',
      solution:[
        {text:'Compute mean and alternating components in MPa.',math:String.raw`(\sigma_m,\sigma_a)_1=(100,100),\qquad(\sigma_m,\sigma_a)_2=(150,50)`},
        {text:'The utilization sums the two normalized stresses.',math:String.raw`u_1=100/160+100/640=0.78125,\qquad u_2=50/160+150/640=0.546875`},
      ],
      check:'This compares a target-life screen under two histories. It does not predict the exact number of cycles to fracture.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A 1.2 m long tension member has a smoothly varying cross section. Its axial rigidity increases exponentially from 24 MN to 72 MN. It carries a constant 18 kN tension at uniform temperature. Neglect local stress concentrations. Find the extension in millimeters.',
      math:String.raw`EA(x)=24(10^6)\,3^{x/L}\ \mathrm N,\qquad 0\le x\le L`,
      label:'Extension', unit:'mm', value:.6/Math.log(3), abs:0.0009,
      slips:[
        {value:0.45,feedback:'Using the mean of the two endpoint rigidities skips the integration of reciprocal stiffness.'},
        {value:0.6,feedback:'That is the trapezoidal estimate from the endpoint strains. The strain varies exponentially.'},
      ],
      hint:'Extension is the area under the strain diagram. Use the dimensionless coordinate x divided by L.',
      solution:[
        {text:'The force is constant, so section strain varies inversely with rigidity. Use L = 1200 mm.',math:String.raw`\delta=\frac{18000(1200)}{24(10^6)}\int_0^1 3^{-s}\,ds`},
        {text:'Integrate the exponential and retain the logarithmic scale factor.',math:String.raw`\delta=0.900\frac{1-1/3}{\ln3}=\frac{0.600}{\ln3}=0.5461\ \mathrm{mm}`},
      ],
      check:'The true value is less than the endpoint trapezoid estimate of 0.600 mm because the strain graph is convex.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An ideal long column has principal inertias I₁ = 12,000 mm⁴ and I₂ = 27,000 mm⁴. The effective length for bending about axis 2 stays at 1.8 m. A brace changes only the effective length for bending about axis 1. What effective length about axis 1 would give equal ideal elastic Euler loads? Assume a common modulus and ignore all other modes.',
      label:'Required effective length', unit:'mm', value:1200, abs:1,
      slips:[
        {value:800,feedback:'Inertia enters linearly but effective length is squared. Take a square root after equating loads.'},
        {value:2700,feedback:'The smaller inertia needs a shorter effective length to reach the same critical load.'},
      ],
      hint:'Cancel all common terms in the two Euler loads before computing a length.',
      solution:[
        {text:'For equal critical loads the inertia over effective length squared must agree.',math:String.raw`\frac{I_1}{L_{e1}^2}=\frac{I_2}{L_{e2}^2}`},
        {text:'Take the positive root for the length and convert to millimeters.',math:String.raw`L_{e1}=1800\sqrt{12000/27000}=1200\ \mathrm{mm}`},
      ],
      check:'Bracing axis 1 even more closely leaves axis 2 as the lower of the two ideal flexural modes.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two straight elastic ties start stress-free between rigid parallel plates. The plates can translate axially while staying parallel. A would expand more freely than B during uniform heating. There is no external axial resultant. Both ties can carry compression without buckling. What follows?',
      correct:0,
      options:[
        {text:'A is in compression and B in tension, at equal force magnitudes.',feedback:'The shared extension falls between the two free extensions. Axial equilibrium forces the two internal resultants to cancel.'},
        {text:'A and B are unloaded because the plates can move apart.',feedback:'The common separation cannot realize two different free extensions at once.'},
        {text:'A is in tension and B in compression, at equal stress magnitudes.',feedback:'A grows more when released. The bond constraint reduces that growth. Equal forces would also require equal areas to imply equal stresses.'},
        {text:'A and B develop the same compressive strain as the plates stay parallel.',feedback:'Preventing relative rotation prescribes the same total extension. Thermal strains differ and net compression would need a reaction.'},
      ],
      hint:'Represent each force as stiffness times common extension minus free growth. Use a zero force sum.',
      solution:[
        {text:'For positive stiffnesses and free growths g, the common extension d is a weighted mean.',math:String.raw`k_A(d-g_A)+k_B(d-g_B)=0,\quad d=\frac{k_Ag_A+k_Bg_B}{k_A+k_B}`},
        {text:'Since gA exceeds gB, the common extension falls strictly between them. A carries compression and B tension.'},
      ],
      check:'Unequal cross sections may have unequal stress magnitudes even though the forces balance.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A straight beam has a perfectly joined change in flexural rigidity from EI on the left to 3EI on the right. A concentrated downward force acts exactly there. The internal moment is nonzero and no external couple is applied at the junction. In Euler–Bernoulli theory, which change occurs across it?',
      correct:3,
      options:[
        {text:'Rotation jumps. The two curvatures match.',feedback:'The connection has no hinge or break in the tangent. A jump in rigidity affects curvature at fixed moment.'},
        {text:'Moment jumps. Displacement and rotation both jump.',feedback:'A point force gives a shear jump. A moment jump would need a concentrated couple.'},
        {text:'Shear is continuous. Curvature on the right is triple that on the left.',feedback:'The force changes shear. Higher rigidity reduces curvature under the same moment.'},
        {text:'Shear jumps. Slope is continuous. Curvature on the right is a third of that on the left.',feedback:'The point force makes shear jump. The intact beam keeps a common slope and moment. Tripling EI takes curvature on the right to one third of the left value.'},
      ],
      hint:'Write local equilibrium for a vanishingly short part around the change. Apply the moment–curvature law on each side.',
      solution:[
        {text:'The force creates a finite shear jump but has no finite lever arm as the interval shrinks.',math:String.raw`M_R=M_L,\qquad |V_R-V_L|=P`},
        {text:'Perfect connection preserves displacement and slope. The constitutive relation then fixes the one-sided curvatures.',math:String.raw`\kappa_R=M_R/(3EI)=\kappa_L/3`},
      ],
      check:'Continuous slope can have different one-sided derivatives. It is those derivatives that measure curvature here.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'The first 0.40 m of a circular transmission shaft carries +120 N·m of internal torque, the next 0.60 m carries −80 N·m. Both have GJ = 2400 N·m². How much elastic torsional energy is stored in the two spans combined? Ignore localized effects near applied couples.',
      label:'Stored energy', unit:'J', value:2, abs:0.004,
      slips:[
        {value:0,feedback:'Opposite twists cancel in the end rotation, but the strain energy is nonnegative in each span.'},
        {value:4,feedback:'For a linear elastic shaft the torque rises from zero during loading. Retain the one-half in the energy expression.'},
      ],
      hint:'Calculate the work to load each span from zero elastically. Keep the local torque paired with its own relative twist.',
      solution:[
        {text:'For each unloaded-to-loaded elastic span, half the torque times its twist gives its stored energy.',math:String.raw`U_i=\tfrac12 T_i\phi_i=\frac{T_i^2L_i}{2GJ_i}`},
        {text:'The signs disappear when torques are squared.',math:String.raw`U=\frac{120^2(0.40)+80^2(0.60)}{2(2400)}=1.20+0.80=2.00\ \mathrm J`},
      ],
      check:'The spans twist by +0.020 and −0.020 rad. A measurement of overall rotation alone would miss the stored energy.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A cantilever of length 2 m and constant EI = 48 kN·m² carries a uniform downward load of 0.30 kN/m on its outermost 1 m only. Find downward tip deflection in millimeters by bending energy or virtual work. Measure x from the clamp. Ignore shear deformation.',
      label:'Tip deflection', unit:'mm', value:1000*5.125/480, abs:0.018,
      slips:[
        {value:1000*.30*2**4/(8*48),feedback:'This is the result of extending the distributed load all the way to the clamp.'},
        {value:1000*.30*1.5**2*(6-1.5)/(6*48),feedback:'A point resultant at the load centroid preserves the clamp moment but changes the bending diagram within the loaded region.'},
      ],
      hint:'For a downward unit tip load, the moment influence is −(2 − x). Split the real bending moment at the start of the loaded region.',
      solution:[
        {text:'Measure x in meters and M in kN·m. Before the load begins, use the resultant at x = 1.5. Within the load only the portion to the right acts.',math:String.raw`M(x)=\begin{cases}-0.30(1.5-x)&0\le x\le1,\\-0.15(2-x)^2&1\le x\le2.\end{cases}`},
        {text:'Apply a virtual unit force downward at the tip. Its moment per unit force is the negative distance to the tip. Use that same virtual diagram across both parts of the span.',math:String.raw`m(x)=-(2-x),\qquad \delta_{\downarrow}=\int_0^2\frac{M(x)m(x)}{EI}\,dx`},
        {text:'Multiply the real and unit-load moments before integrating. The product is positive on both intervals.',math:String.raw`\delta=\frac{0.30\int_0^1(1.5-x)(2-x)\,dx+0.15\int_1^2(2-x)^3\,dx}{48}=\frac{0.475+0.0375}{48}=0.010677\ \mathrm m`},
        {text:'Multiply by 1000 mm per meter to obtain 10.677 mm downward.'},
      ],
      check:'A full-span load would give 12.5 mm. Removing the inner half reduces deflection by much less than half because its moment arms are short.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'At a point in a thin sheet under plane stress the in-plane principal stresses are +135 and +45 MPa. Which pair gives peak in-plane shear magnitude followed by maximum shear magnitude over all plane orientations?',
      correct:2,
      options:[
        {text:'In-plane 45 MPa, overall 45 MPa',feedback:'The free thickness direction adds a third principal stress of zero below both in-plane values.'},
        {text:'In-plane 90 MPa, overall 135 MPa',feedback:'These are principal differences. Maximum shear magnitudes are half the corresponding differences.'},
        {text:'In-plane 45 MPa, overall 67.5 MPa',feedback:'The in-plane range is 90 MPa. Including the zero thickness stress increases the largest principal difference to 135 MPa.'},
        {text:'In-plane 67.5 MPa, overall 90 MPa',feedback:'The in-plane extremes are both positive. Neither the thickness direction nor the in-plane mean defines their difference.'},
      ],
      hint:'List all three principal stresses, including the value required by the traction-free faces.',
      solution:[
        {text:'The circle for in-plane rotations uses 135 and 45 MPa as its endpoints.',math:String.raw`\tau_{\rm in}=(135-45)/2=45\ \mathrm{MPa}`},
        {text:'The three-dimensional range instead extends from zero to 135 MPa.',math:String.raw`\tau_{\rm abs}=(135-0)/2=67.5\ \mathrm{MPa}`},
      ],
      check:'If the in-plane stresses straddled zero, the thickness stress would lie within their range and both maxima would agree.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A plane-stress rosette on an isotropic plate has already been corrected for temperature and instrument offsets. The normal strains at 0°, +45° and 90° are 500, 600 and −100 microstrain. With E = 104 GPa and ν = 0.30, find the greatest in-plane principal stress.',
      label:'Principal stress', unit:'MPa', value:104000*.0002/.7+40, abs:0.08,
      slips:[
        {value:104000*.0007,feedback:'That multiplies a principal strain by E alone. The transverse mechanical strain also contributes under plane stress.'},
        {value:104000*.0002/.7+40000*Math.hypot(.0003,.0008)*2,feedback:'In the strain circle, half the engineering shear enters the radius.'},
      ],
      hint:'Find the strain mean and radius. Convert the mean to mean stress with E/(1 − ν) and the radius with E/(1 + ν).',
      solution:[
        {text:'Use microstrain units in the rosette calculation. The engineering shear is twice the diagonal reading minus the two axial readings.',math:String.raw`\bar\varepsilon=200,\quad\gamma_{xy}=800,\quad R_\varepsilon=\sqrt{300^2+400^2}=500`},
        {text:'The principal strains are the mean plus or minus the strain-circle radius. In the principal axes plane stress couples the two readings. Substituting those strains separates the mean and radius terms.',math:String.raw`\sigma_1=\frac{E(\varepsilon_1+\nu\varepsilon_2)}{1-\nu^2}=E\left(\frac{\bar\varepsilon}{1-\nu}+\frac{R_\varepsilon}{1+\nu}\right)`},
        {text:'For isotropic plane stress the mean and deviatoric parts scale differently. Convert microstrain to strain.',math:String.raw`\sigma_1=104000(10^{-6})\left(\frac{200}{0.70}+\frac{500}{1.30}\right)=69.71\ \mathrm{MPa}`},
      ],
      check:'The two principal strains are +700 and −300 microstrain. Using them in the coupled plane-stress law gives the same greater stress.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A symmetric sandwich beam 50 mm wide has a 20 mm core of modulus 4 GPa. Two identical 2 mm skins of modulus 80 GPa cover the top and bottom. The bond is perfect. Under uniform bending with curvature 0.030 m⁻¹ about the horizontal centroidal axis, find the magnitude of the moment carried by the full section.',
      label:'Moment', unit:'N·m', value:(4e3*50*20**3/12+2*80e3*(50*8/12+100*121))*3e-8, abs:0.045,
      slips:[
        {value:(4e3*50*20**3/12+2*80e3*50*8/12)*3e-8,feedback:'Each skin is far from the neutral axis. Include its parallel-axis term.'},
        {value:80e3*50*24**3/12*3e-8,feedback:'The core is less stiff than the skins. Use the actual modulus of each layer.'},
      ],
      hint:'Use symmetry to locate the neutral axis. The centroid of each skin lies 11 mm from that axis.',
      solution:[
        {text:'Symmetry puts the neutral axis halfway through the core. Each skin center is 10 + 1 = 11 mm from that axis. Include this offset when accumulating the bending rigidity.',math:String.raw`I_{\rm skin}=\frac{bt^3}{12}+bt(11\ \mathrm{mm})^2`},
        {text:'Each layer contributes its modulus times its section inertia about the common bending axis. Units of rigidity are N·mm².',math:String.raw`D=4000\frac{50(20)^3}{12}+2(80000)\left[\frac{50(2)^3}{12}+100(11)^2\right]=2.07467(10^9)`},
        {text:'Curvature is 0.000030 per mm. Convert N·mm to N·m.',math:String.raw`M=D\kappa=62240\ \mathrm{N\,mm}=62.24\ \mathrm{N\,m}`},
      ],
      check:'The core alone contributes 4.00 N·m. Most of the moment is carried by the widely separated skins.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A beam seam carries a positive shear flow that increases steadily along the beam. A calculation assigns each connector the flow at its own station times the tributary pitch. For a linearly increasing flow and an interior connector exactly centered between the two tributary boundaries, how does this estimate compare with integrating the flow?',
      correct:1,
      options:[
        {text:'The full load is underestimated because the flow rises ahead of the connector.',feedback:'The station value underestimates the contribution ahead. It overestimates the contribution behind by the same amount for this linear profile.'},
        {text:'The estimate is exact because the station flow equals the mean over the pitch.',feedback:'The varying part is odd about the connector and integrates to zero over the symmetric interval.'},
        {text:'The full load is overestimated because the estimate includes flow behind the connector.',feedback:'The assigned region extends to both sides. The higher flow ahead of the connector offsets the lower flow behind it.'},
        {text:'The error in the full load depends on the width of the seam.',feedback:'Shear flow already represents total force per unit length. Width would be needed to recover stress.'},
      ],
      hint:'Center a local coordinate at the connector. Integrate a constant plus a linear term between equal and opposite limits.',
      solution:[
        {text:'Write the flow as the center value plus its signed slope times local distance.',math:String.raw`q(z)=q_0+kz,\qquad -s/2\le z\le s/2`},
        {text:'The integral of the slope contribution vanishes, leaving just center flow times pitch.',math:String.raw`F=\int_{-s/2}^{s/2}(q_0+kz)\,dz=q_0s`},
      ],
      check:'The equality requires a centered interval for nonzero slope. An end connector with a one-sided interval needs a different average.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A plate contains a single edge crack of depth 2.5 mm. Under a peak remote tension of 140 MPa an elastic residual field adds 4 MPa√m to the opening intensity. Use Y = 1.12, a constant toughness of 24 MPa√m and linear superposition with small-scale yielding. Holding the crack and residual field fixed, by what factor could the applied tension be multiplied to reach the model’s fracture threshold?',
      label:'Applied load multiplier', unit:'', value:20/(1.12*140*Math.sqrt(Math.PI*.0025)), abs:0.003,
      slips:[
        {value:24/(1.12*140*Math.sqrt(Math.PI*.0025)),feedback:'Reserve some of the toughness for the residual intensity.'},
        {value:24/(1.12*140*Math.sqrt(Math.PI*.0025)+4),feedback:'That scales the fixed residual contribution with the applied load. Only the remote stress changes.'},
      ],
      hint:'Write total intensity as a multiple of the applied contribution plus a fixed offset. Take crack depth in meters.',
      solution:[
        {text:'The applied intensity at the stated peak is proportional to the remote stress.',math:String.raw`K_P=1.12(140)\sqrt{\pi(0.0025)}\approx13.896\ \mathrm{MPa}\sqrt{\mathrm m}`},
        {text:'Only this term changes with the multiplier λ. Solve for equality with the stated toughness.',math:String.raw`\lambda K_P+4=24,\qquad\lambda=20/K_P\approx1.439`},
      ],
      check:'At a multiplier of 1.439 the total intensity is just below the toughness. At 1.440 it is above. This fixed-crack calculation gives a fracture threshold. It cannot establish a permissible operating load or a cyclic lifetime.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A pin-ended elastic column has a stress-free first-mode bow. A midheight gauge is zeroed after installation with no axial force. It then shows 0.45 mm additional outward motion under 6 kN compression. In the single-mode model the Euler load is 18 kN. Find the total midheight offset from the straight chord at 12 kN compression.',
      label:'Total offset', unit:'mm', value:2.7, abs:0.004,
      slips:[
        {value:1.8,feedback:'That is the additional deflection at 12 kN. Include the stress-free bow for total offset.'},
        {value:1.35,feedback:'The first gauge reading is an increment above an unknown initial bow. It is not the unloaded offset.'},
      ],
      hint:'Express the first reading as amplified offset minus initial offset. Infer the unloaded bow before applying the second load.',
      solution:[
        {text:'Let e denote the initial midheight bow and y the total offset there. Only y − e changes the stress-free curvature. The axial force acts through the full offset y.',math:String.raw`P_{\rm cr}(y-e)=Py,\qquad y=\frac{e}{1-P/P_{\rm cr}}`},
        {text:'The total offset is the initial bow e divided by the remaining load fraction. The gauge measures the difference.',math:String.raw`0.45=e\left(\frac{1}{1-6/18}-1\right)=e/2\quad\Rightarrow\quad e=0.90\ \mathrm{mm}`},
        {text:'At two thirds of the ideal Euler load, the total offset is three times the unloaded bow.',math:String.raw`y=\frac{0.90}{1-12/18}=2.70\ \mathrm{mm}`},
      ],
      check:'At the first load the total offset is 1.35 mm, which exceeds the initial bow by the measured 0.45 mm.',
    }},
  ],
} satisfies Assessment
