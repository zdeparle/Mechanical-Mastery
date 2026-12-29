import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Finite element analysis · Midterm B', minutes:100,
  description:'Compare bar, truss and beam idealizations with exact motions and independent reactions. Separate model error, mesh error and numerical solution error.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A uniform tensile coupon has gauge length 160 mm, area 40 mm² and modulus 80 GPa. An assembly test at 2 kN records 0.16 mm between machine grips. The rest of the load path acts as one series spring. What stiffness should that spring have to reconcile the elastic bar model with the record?',
      label:'Additional stiffness', unit:'kN/mm', value:2/.06, abs:0.05,
      slips:[
        {value:12.5,feedback:'That stiffness describes the entire path. Remove the extension of the coupon first.'},
        {value:20,feedback:'The gauge section already has that stiffness. Its extension uses part of the measured travel.'},
      ],
      hint:'Draw the two displacements along the common force path.',
      solution:[
        {text:'The grips span two compliant parts. Both carry the same force in series, so displacements add. Only the travel left after subtracting the coupon stretch can be assigned to the rest of the load path.',math:String.raw`\frac{\delta_{\rm grip}}P=\frac{L}{EA}+\frac1{k_s}`},
        {text:'Predict the extension in the measured material.',math:String.raw`\delta_b=PL/(EA)=2(160)/(80\cdot40)=0.10\ \mathrm{mm}`},
        {text:'Assign the remaining travel to the series element.',math:String.raw`k_s=2/(0.16-0.10)=33.33\ \mathrm{kN/mm}`},
      ],
      check:'The sum of the compliances is 0.080 mm/kN, which returns the observed travel.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A constrained solve uses this assembled system in N and mm. Motion at node 1 is prescribed to the right. Which free equation preserves both the applied load and the imposed support motion?',
      math:String.raw`K=\begin{bmatrix}80&-30\\-30&50\end{bmatrix},\qquad u_1=0.4,\quad f_2=-7`,
      correct:3,
      options:[
        {text:'50u₂ = −7',feedback:'Zeroing the support column alone discards the effect of the imposed motion.'},
        {text:'50u₂ = −19',feedback:'Move the off-diagonal term to the opposite side before inserting the prescribed displacement.'},
        {text:'20u₂ = −7',feedback:'That row sum would apply if the two displacements were the same unknown.'},
        {text:'50u₂ = 5',feedback:'The known motion contributes −12 N on the left of the free equation.'},
      ],
      hint:'Retain the original second row on paper while eliminating the prescribed coordinate.',
      solution:[
        {text:'Insert only what is known.',math:String.raw`-30(0.4)+50u_2=-7`},
        {text:'Isolate the free term.',math:String.raw`50u_2=-7+12=5`},
      ],
      check:'Substitution gives −12 + 5 = −7 N at node 2. Recover the support force separately using row 1.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A two-node bar of length 250 mm has constant EA = 15 MN. Its solved axial displacements are −0.08 and +0.12 mm. For a virtual motion of +0.02 and −0.03 mm in the same global direction convention, find the signed internal virtual work.',
      label:'Virtual work', unit:'J', value:-0.6, abs:0.001,
      slips:[
        {value:0.6,feedback:'The virtual motion shortens a member held in tension. Check the sign of its relative motion.'},
        {value:-0.3,feedback:'The one-half factor belongs to stored energy, not the first variation.'},
      ],
      hint:'Separate the extension that sets the force from the virtual extension that receives work.',
      solution:[
        {text:'Recover the constant tensile force.',math:String.raw`T=EA(u_2-u_1)/L=12\,000\ \mathrm N`},
        {text:'Take its work through the virtual change in length.',math:String.raw`\delta W_i=T(\delta u_2-\delta u_1)=12\,000(-0.05)=-600\ \mathrm{N\,mm}`},
        {text:'The first calculation used millimetres for the virtual motion. Convert that product to joules by replacing each millimetre with one thousandth of a metre.',math:String.raw`-600\ \mathrm{N\,mm}=-600(10^{-3})\ \mathrm{N\,m}=-0.600\ \mathrm J`},
      ],
      check:'A common virtual translation gives zero. This virtual motion shortens a bar in tension, so its internal virtual work is negative. The chosen test motion tells us nothing about the actual loading history.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A constant-area bar has E = 120 GPa, area 60 mm² and length 400 mm. The supports prescribe an increase of 0.1 mm in end separation while uniform heating gives a free strain of 600 microstrain. Find the signed axial force, tensile positive. Assume small elastic deformation.',
      label:'Axial force', unit:'kN', value:-2.52, abs:0.005,
      slips:[
        {value:1.8,feedback:'This force would produce the prescribed displacement in the unheated bar. Include the free expansion.'},
        {value:-4.32,feedback:'That compressive force would fully suppress expansion. The supports allow some travel.'},
      ],
      hint:'Express both imposed and free changes as strains before applying the material law.',
      solution:[
        {text:'Subtract the thermal part from the total strain.',math:String.raw`\varepsilon_e=0.1/400-600(10^{-6})=-350(10^{-6})`},
        {text:'Use the elastic part to recover stress and force.',math:String.raw`N=EA\varepsilon_e=120(60)(-0.00035)=-2.52\ \mathrm{kN}`},
      ],
      check:'Free expansion would be 0.24 mm. The smaller allowed movement makes the result compressive.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'Reverse both element connectivity and local axis direction for a two-node elastic truss member. Keep physical node locations, motions and material fixed. What changes when the results are assembled in the original global node order?',
      correct:1,
      options:[
        {text:'Elongation and stress reverse sign. The assembled stiffness stays fixed.',feedback:'The nodal difference and its projection axis both reverse.'},
        {text:'Elongation and stress stay fixed. The assembled stiffness stays fixed.',feedback:'Both reversals cancel in the extension and the force is scattered to its original physical points.'},
        {text:'Elongation and stress stay fixed. The assembled coupling terms reverse sign.',feedback:'Each coupling term contains two direction factors, which reverse together.'},
        {text:'Elongation and stress stay fixed. The assembled axial stiffness becomes negative.',feedback:'The length in the stiffness is a positive distance. Connectivity places the two ends.'},
      ],
      hint:'Write the scalar projection before and after changing both labels.',
      solution:[
        {text:'Project the reversed difference.',math:String.raw`(-\mathbf n)\cdot(\mathbf u_i-\mathbf u_j)=\mathbf n\cdot(\mathbf u_j-\mathbf u_i)`},
        {text:'The strain energy is the same function of the global motions. Its first and second derivatives give the same forces and stiffness.'},
      ],
      check:'A rigid translation contributes zero extension in either ordering.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'One 2 m Euler–Bernoulli beam element spans two pins. Deflections at the pins vanish. With upward displacement and counterclockwise slope positive, the solved slopes are −0.0015 and +0.0015 rad. A 1.8 kN/m uniform load acts down. Use the supplied local row and consistent load to find the left upward reaction. EI = 400 kN·m².',
      math:String.raw`(K d)_1=\frac{EI}{L^3}(12v_i+6L\theta_i-12v_j+6L\theta_j),\qquad f_1=-wL/2`,
      label:'Left reaction', unit:'kN', value:1.8, abs:0.005,
      slips:[
        {value:0,feedback:'The displacement contribution vanishes here. Include the equivalent nodal load in the residual.'},
        {value:-1.8,feedback:'The equivalent load acts down. Subtract it to recover the support action on the beam.'},
      ],
      hint:'Reactions are residuals of the original equations at the constrained coordinates.',
      solution:[
        {text:'The displacement term in a constrained row accounts for internal elastic forces. The distributed load also has a consistent force at that support. Recover the reaction from the original equilibrium row, including both.',math:String.raw`Kd=f+R,\qquad R_1=(Kd)_1-f_1`},
        {text:'Evaluate the displacement term.',math:String.raw`(K d)_1=\frac{6EI}{L^2}(\theta_i+\theta_j)=0`},
        {text:'Restore the applied element vector.',math:String.raw`R_1=(K d)_1-f_1=0-(-1.8)=1.8\ \mathrm{kN}`},
      ],
      check:'Symmetry gives an equal right reaction. Together they balance 3.6 kN.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A long isotropic elastic solid has uniform transverse loading along its length z. End restraints enforce zero longitudinal strain in the interior and out-of-plane shear strains vanish. What two-dimensional model applies for Poisson ratio 0.3?',
      correct:0,
      options:[
        {text:'Plane strain, allowing longitudinal normal stress.',feedback:'A longitudinal reaction stress can maintain the prescribed zero strain.'},
        {text:'Plane stress, allowing longitudinal strain.',feedback:'A stress-free longitudinal direction would generally develop strain through Poisson coupling.'},
        {text:'Plane strain with the longitudinal stress set to zero.',feedback:'Imposing both quantities would restrict the allowed in-plane deformation.'},
        {text:'Plane stress with Poisson ratio reset to zero.',feedback:'Changing the material to avoid coupling also changes its in-plane response.'},
      ],
      hint:'Distinguish the kinematic restriction from the reaction needed to maintain it.',
      solution:[
        {text:'Insert the known condition in the three-dimensional law.',math:String.raw`0=\varepsilon_z=(\sigma_z-\nu(\sigma_x+\sigma_y))/E`},
        {text:'Retain the stress that enforces it.',math:String.raw`\sigma_z=0.3(\sigma_x+\sigma_y)`},
      ],
      check:'Pure in-plane shear can give zero longitudinal stress under both laws. Test the distinction with a normal load.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'An elastic mesh predicts the same end displacement as a closed-form beam expression to 0.1%. The measured displacement is 18% larger. Both the expression and the model use a fixed root. Which next comparison would test a specific physical explanation for the discrepancy?',
      correct:2,
      options:[
        {text:'Tighten the equation tolerance and compare the tip result with this test.',feedback:'Tolerance must control equation error. It is not a physical compliance parameter.'},
        {text:'Use the beam expression to validate the model against this test.',feedback:'Both descriptions share a boundary assumption that the experiment might violate.'},
        {text:'Measure root compliance separately and predict motion under another load.',feedback:'Independent support data and a separate prediction can test the missing-compliance hypothesis.'},
        {text:'Fit the modulus to this record and use the fit to verify the model.',feedback:'A fitted modulus could compensate for root flexibility and would need an independent check.'},
      ],
      hint:'Ask which measurement could distinguish a moving support from a flexible beam.',
      solution:[
        {text:'Resolve the potential contributions at small rotation.',math:String.raw`v_{\rm tip}\approx v_{\rm bend}+L\theta_{\rm root}`},
        {text:'Identify the restraint compliance from separate root data, then test its effect away from the fitting condition.'},
      ],
      check:'A constant shift in compliance can survive arbitrarily fine mesh refinement.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'On a bar of length 300 mm use the quadratic displacement field shown. Axial rigidity EA is 900 kN everywhere. Find the strain energy of this trial field. The coordinate s runs from 0 to 1.',
      math:String.raw`u(s)=0.3s^2\ \mathrm{mm},\qquad s=x/L`,
      label:'Energy', unit:'J', value:0.18, abs:0.0005,
      slips:[
        {value:0.135,feedback:'That is the energy of a linear interpolant joining the ends. The given field has a varying strain.'},
        {value:0.36,feedback:'Integrate one half of stress times strain for loading from the unloaded state.'},
      ],
      hint:'Differentiate with respect to physical distance before forming the energy integral.',
      solution:[
        {text:'Transform both the derivative and the length measure.',math:String.raw`u_{,x}=0.6s/300,\qquad dx=300\,ds\ \mathrm{mm}`},
        {text:'Integrate the square of the strain.',math:String.raw`U=\tfrac12(900)(300)(0.002)^2\int_0^1s^2\,ds=0.18\ \mathrm{kN\,mm}`},
      ],
      check:'One kN·mm equals one joule. The varying strain gives greater energy than the constant strain with the same average.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A three-node quadratic line element spans 1.2 m. Find the consistent force at the middle node for the given linearly falling axial load, positive to the right. The coordinate s is distance from the left divided by length.',
      math:String.raw`N_m=4s(1-s),\qquad q=800(1-s)\ \mathrm{N/m}`,
      label:'Middle component', unit:'N', value:320, abs:0.3,
      slips:[
        {value:160,feedback:'Equal thirds conserve the total force but miss the work of the quadratic middle shape.'},
        {value:480,feedback:'This is the whole element resultant. The end shapes also receive load.'},
      ],
      hint:'Apply a virtual unit displacement at the middle node with the end nodes fixed.',
      solution:[
        {text:'Multiply loading by the resulting virtual field.',math:String.raw`f_m=1.2(800)\int_0^1 4s(1-s)^2\,ds`},
        {text:'Integrate the three terms.',math:String.raw`f_m=3840(1/2-2/3+1/4)=320\ \mathrm N`},
      ],
      check:'The remaining 160 N belongs to the left end. This load gives zero right-end component by consistent integration.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two truss bars run from separate fixed points to one free joint. Their unit directions toward the joint are (1,0) and (0.6,0.8). Both have axial stiffness 10 kN/mm. A vertical 4 kN force acts upward at the joint. Find its horizontal displacement, positive right, using small-motion stiffness.',
      label:'Horizontal motion', unit:'mm', value:-0.3, abs:0.0005,
      slips:[
        {value:0,feedback:'A vertical applied force can cause horizontal motion through the shared oblique member.'},
        {value:0.3,feedback:'A tensile diagonal pulls the joint toward its support. The horizontal member must shorten.'},
      ],
      hint:'Find the bar forces in equilibrium first or keep the mixed terms of the joint stiffness.',
      solution:[
        {text:'The given unit vectors point toward the joint. A bar in tension pulls the joint back toward its anchor. With positive tension, each bar therefore exerts a force opposite to its stated unit vector.',math:String.raw`-T_1(1,0)-T_2(0.6,0.8)+(0,4)=(0,0)\quad\text{in kN}`},
        {text:'Balance the vertical load and then the horizontal forces using tensile forces positive.',math:String.raw`0.8T_2=4,\qquad T_1=-0.6T_2=-3\ \mathrm{kN}`},
        {text:'The horizontal member measures the requested component directly.',math:String.raw`u_x=T_1/k=-3/10=-0.30\ \mathrm{mm}`},
      ],
      check:'The oblique extension is +0.50 mm, compatible with an upward displacement of 0.85 mm.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An isotropic plane element has E = 84 GPa and Poisson ratio 0.2. With x, y, u and v in mm, find the signed shear stress on a positive x face in the positive y direction for the affine displacement field.',
      math:String.raw`u=0.001x-0.0008y,\quad v=0.0014x+0.0002y`,
      label:'Shear stress', unit:'MPa', value:21, abs:0.03,
      slips:[
        {value:10.5,feedback:'The off-diagonal strain tensor entry is half the engineering shear used with G.'},
        {value:77,feedback:'A difference of the cross derivatives describes rotation. Use their signed sum for shear.'},
      ],
      hint:'Track the angle change of two initially perpendicular sides.',
      solution:[
        {text:'Two initially perpendicular material lines turn under the cross derivatives. Their loss of right angle is engineering shear strain. The shear component of the small-strain tensor is half that amount, so use the matching constitutive relation.',math:String.raw`\varepsilon_{xy}=\tfrac12(u_{,y}+v_{,x}),\qquad \tau_{xy}=2G\varepsilon_{xy}=G\gamma_{xy}`},
        {text:'Use the engineering convention.',math:String.raw`\gamma_{xy}=u_{,y}+v_{,x}=-0.0008+0.0014=0.0006`},
        {text:'Apply the shear modulus.',math:String.raw`\tau_{xy}=\frac{84\,000}{2(1+0.2)}(0.0006)=21\ \mathrm{MPa}`},
      ],
      check:'Adding rigid rotation contributes equal and opposite cross derivatives and leaves this stress unchanged.',
    }},
  ],
} satisfies Assessment
