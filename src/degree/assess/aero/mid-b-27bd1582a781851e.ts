import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Applied aerodynamics · Midterm B', minutes:100,
  description:'Compare two model scales and reconstruct forces, circulation and moment from independent classroom tunnel data. Use radians where required by the supplied laws.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A balance resolves force along an airfoil chord and its upward normal. At positive incidence α the chord slopes down toward the trailing edge. Take A positive toward that edge along the chord and N positive toward the upper surface. What is the upward vertical lift component?',
      correct:3,
      options:[
        {text:'N cos α + A sin α',feedback:'Positive axial force along the descending chord contributes downward, so it reduces lift.'},
        {text:'N sin α + A cos α',feedback:'These are the downstream projections under the supplied convention.'},
        {text:'N cos α alone',feedback:'The tilted chord has a vertical projection. Axial force contributes unless it or the incidence vanishes.'},
        {text:'N cos α − A sin α',feedback:'The upper normal contributes upward and the axial force contributes downward.'},
      ],
      hint:'Form vertical components from the signed unit vectors of the two balance axes.',
      solution:[
        {text:'The chord direction is (cos α, −sin α) and the normal is (sin α, cos α).',math:String.raw`\mathbf F=A(\cos\alpha,-\sin\alpha)+N(\sin\alpha,\cos\alpha)`},
        {text:'Take the second component of the vector sum. Its value is the lift for the stated horizontal stream.'},
      ],
      check:'At α = 0, the entire normal force becomes lift and the axial reading has no vertical component.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A large teaching model has chord 0.80 m, speed 18 m/s and kinematic viscosity 1.6 × 10⁻⁵ m²/s. A smaller model has chord 0.25 m and available fluid kinematic viscosity 1.0 × 10⁻⁵ m²/s. What smaller-model speed matches the chord Reynolds number?',
      label:'Required speed', unit:'m/s', value:36, abs:0.02,
      slips:[
        {value:57.6,feedback:'This scales the chord at fixed viscosity. The second fluid has a lower kinematic viscosity.'},
        {value:92.16,feedback:'The viscosity ratio is inverted. A lower kinematic viscosity requires a lower speed at a fixed Reynolds number and length.'},
      ],
      hint:'Equate speed times length divided by kinematic viscosity for the two records.',
      solution:[
        {text:'Compute the larger model’s Reynolds number.',math:String.raw`Re=18(0.80)/(1.6\cdot10^{-5})=900\,000`},
        {text:'Solve for the speed in the second fluid.',math:String.raw`U_m=900\,000(1.0\cdot10^{-5})/0.25=36\ \mathrm{m/s}`},
      ],
      check:'Both Reynolds numbers are 900 000. The calculation does not assert that compressibility or surface effects also match.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A section pressure survey reports lower-minus-upper pressure coefficient at the normalized chord locations below. Interpolate linearly between taps. Find the normal pressure coefficient by direct panel integration.',
      math:String.raw`\begin{array}{c|rrrr}x/c&0&0.20&0.70&1.0\\ \hline\Delta C_p&0.4&1.2&0.6&0\end{array}`,
      label:'Normal coefficient', unit:'', value:0.7, abs:0.0005,
      slips:[
        {value:0.55,feedback:'This averages tap values with equal weights. The chordwise panels have unequal widths.'},
        {value:0.86,feedback:'A left-end rectangle rule gives excess weight to the high middle reading. Use the mean of each pair of endpoints.'},
      ],
      hint:'For each normalized panel multiply its width by the average of its endpoints.',
      solution:[
        {text:'The panel widths are 0.20, 0.50 and 0.30.',math:String.raw`C_N=0.20(0.8)+0.50(0.9)+0.30(0.3)`},
        {text:'Add their integrated contributions.',math:String.raw`C_N=0.16+0.45+0.09=0.70`},
      ],
      check:'The middle panel contributes more than half the result because it spans half the chord and has high pressure jump.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A uniform stream U along +x is superposed with a doublet to model a circular cylinder of radius a. For the potential below, what value of B makes the cylinder surface impermeable for every angle?',
      math:String.raw`\phi=(Ur+B/r)\cos\theta`,
      correct:1,
      options:[
        {text:'B = −Ua²',feedback:'The radial derivative contains −B/r². A negative B would add to the uniform radial term.'},
        {text:'B = Ua²',feedback:'At r = a the radial derivative vanishes for all θ. Tangential flow is still permitted.'},
        {text:'B = Ua',feedback:'The doublet coefficient in B/r must have dimensions of speed times length squared.'},
        {text:'B = 0',feedback:'Uniform flow alone crosses the circular boundary except at isolated points.'},
      ],
      hint:'Differentiate the potential normal to the boundary. Do not impose a no-slip condition.',
      solution:[
        {text:'The radial velocity is',math:String.raw`u_r=\partial_r\phi=(U-B/r^2)\cos\theta`},
        {text:'For this to vanish everywhere at r = a, the parenthesis must vanish and B equals Ua².'},
      ],
      check:'At the top of the circle the tangential surface velocity is −2U. This is compatible with no penetration in the inviscid model.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'At a circular cylinder of radius 0.08 m in a uniform +x stream at 15 m/s, a superposed ideal vortex gives the surface velocity below. A measurement at θ = 90° is −34 m/s, with positive tangential direction counterclockwise. Infer the signed circulation.',
      math:String.raw`u_\theta=-2U\sin\theta+\Gamma/(2\pi a)`,
      label:'Circulation', unit:'m²/s', value:-2*Math.PI*.08*4, abs:0.002,
      slips:[
        {value:-2*Math.PI*.08*34,feedback:'The measurement contains the noncirculating flow contribution as well as the vortex.'},
        {value:2*Math.PI*.08*4,feedback:'The measured velocity is more negative than the zero-circulation value, so the added circulation is negative.'},
      ],
      hint:'Subtract the predicted surface velocity without the vortex at this angular location.',
      solution:[
        {text:'At the upper point the noncirculating contribution is −30 m/s.',math:String.raw`g=-34-(-30)=-4\ \mathrm{m/s}`},
        {text:'A full circuit accumulates no circulation from the sine term because the positive and negative halves cancel. The uniform tangential offset survives everywhere around the circumference. Its negative sign indicates clockwise circulation.',math:String.raw`\oint u_\theta\,a\,d\theta=a\int_0^{2\pi}(-30\sin\theta+g)\,d\theta=2\pi a g`},
        {text:'Multiply the excess tangent speed by the circumference.',math:String.raw`\Gamma=2\pi(0.08)(-4)=-2.011\ \mathrm{m^2/s}`},
      ],
      check:'At the bottom the model predicts +30 − 4 = +26 m/s. A second reading there tests the same inferred circulation.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A thin cambered section has constant nonzero quarter-chord pitching moment over a small linear lift range. At an incidence near zero lift, a spreadsheet reports a center of pressure many chords away. Which interpretation is justified under the thin-section force model?',
      correct:0,
      options:[
        {text:'The force arm becomes very sensitive near zero normal force.',feedback:'A finite couple cannot be represented by moving a vanishing single force to a finite point.'},
        {text:'The aerodynamic center must physically leave the section as lift falls.',feedback:'The aerodynamic center concerns moment sensitivity, different from the line of action of the net force.'},
        {text:'The reported value proves that the wing has stalled.',feedback:'An attached linear model with nonzero reference moment already produces this behavior near zero normal force.'},
        {text:'The quarter-chord moment must be reset to zero before calculating the force arm.',feedback:'Zeroing the actual couple changes the physical wrench.'},
      ],
      hint:'Use the moment transfer equation to solve for a zero-moment location and inspect its denominator.',
      solution:[
        {text:'With nose-up positive moment and normalized location h,',math:String.raw`0=C_{m,1/4}+(h-1/4)C_N\quad\Rightarrow\quad h=1/4-C_{m,1/4}/C_N`},
        {text:'Small or uncertain normal force creates a large or uncertain center coordinate whenever the reference couple remains finite.'},
      ],
      check:'At exactly zero normal force and nonzero moment there is no finite line of action for a single normal resultant.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An untwisted finite model has aspect ratio 6. Use the uniform-downwash relation below with section slope 2π per radian and zero-lift angle −2°. Find the whole-wing lift coefficient at geometric incidence +4°. Assume attached flow.',
      math:String.raw`C_L=a_0\left(\alpha-\alpha_{L=0}-\frac{C_L}{\pi AR}\right)`,
      label:'Whole-wing lift coefficient', unit:'', value:1.5*Math.PI*Math.PI/30, abs:0.0005,
      slips:[
        {value:2*Math.PI*Math.PI/30,feedback:'This is the two-dimensional prediction before the downwash correction.'},
        {value:1.5*Math.PI*4*Math.PI/180,feedback:'The incidence relative to zero lift is 6°, not 4°.'},
      ],
      hint:'Move the term involving lift to the left and convert the incidence difference to radians.',
      solution:[
        {text:'The downwash term contains the unknown lift coefficient. Move it to the left, leaving only the geometric incidence measured from zero lift on the right. Use radians with the supplied section slope.',math:String.raw`C_L\left(1+\frac{a_0}{\pi AR}\right)=a_0(\alpha-\alpha_{L=0})`},
        {text:'The finite-wing slope is reduced by the induced angle.',math:String.raw`a=\frac{2\pi}{1+2\pi/(6\pi)}=1.5\pi\ \mathrm{rad}^{-1}`},
        {text:'Use the geometric angle relative to zero lift.',math:String.raw`C_L=1.5\pi(6\pi/180)=0.49348`},
      ],
      check:'The induced angle C_L/(6π) is 1.5°. The remaining 4.5° effective angle gives the same lift under the section law.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'The nose-up moment about the leading edge of a tunnel section is −1.6 N·m. The normal force is +24 N upward from the chord. Find the signed moment coefficient at a reference 0.10 m aft of the leading edge using q = 500 Pa, reference area 0.20 m² and reference chord 0.25 m. Use positive nose-up.',
      label:'Moment coefficient', unit:'', value:0.032, abs:0.0001,
      slips:[
        {value:-0.064,feedback:'That is the coefficient about the original leading edge. Shift the reference using the normal force.'},
        {value:-0.16,feedback:'Moving the reference aft increases the nose-up coefficient with this positive normal load.'},
      ],
      hint:'Transfer the dimensional moment first, then divide by the stated force and length scale.',
      solution:[
        {text:'Use the nose-up moment convention.',math:String.raw`M_{\rm new}=-1.6+24(0.10)=+0.8\ \mathrm{N\,m}`},
        {text:'Normalize at the given chord.',math:String.raw`C_m=0.8/[500(0.20)(0.25)]=0.032`},
      ],
      check:'The zero-moment point is about 0.0667 m aft of the leading edge. Moving beyond it changes the sign of the moment.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A low-speed balance reduction uses a directly measured freestream dynamic pressure q and a measured force F to form C = F/(qS). Speed is also displayed by computing U = √(2q/ρ). A reviewer proposes adding an independent speed-uncertainty term from that display to the direct-q coefficient uncertainty. What is the issue?',
      correct:2,
      options:[
        {text:'Count the displayed speed uncertainty twice in the square.',feedback:'The coefficient uses the direct pressure measurement. The speed display is algebraically derived from that same quantity.'},
        {text:'Omit pressure uncertainty whenever displayed speed looks stable.',feedback:'Display stability cannot remove calibration error or other uncertainty in q.'},
        {text:'The displayed speed already carries the pressure uncertainty.',feedback:'Using both pressure and its derived speed as independent inputs counts the same measurement variation twice.'},
        {text:'Force and dynamic pressure have equal fractional uncertainty.',feedback:'The problem gives no connection that would force their uncertainties to agree.'},
      ],
      hint:'Trace the displayed channels back to the underlying measured quantities.',
      solution:[
        {text:'Write the coefficient as a function of its actual inputs.',math:String.raw`C(F,q,S)=F/(qS)`},
        {text:'A derived speed carries the same pressure information. Reparameterize consistently or use the original channels and their relevant covariance.'},
      ],
      check:'An independently measured speed could provide a cross-check, with its own calibration and dependency analysis.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'In steady inviscid, incompressible, circulation-free flow outside a circular cylinder of radius a, calculate pressure coefficient at r = 2a and θ = 90°. Use the supplied polar velocity components and a common upstream stagnation pressure.',
      math:String.raw`u_r/U=(1-a^2/r^2)\cos\theta,\qquad u_\theta/U=-(1+a^2/r^2)\sin\theta`,
      label:'Pressure coefficient', unit:'', value:-0.5625, abs:0.0002,
      slips:[
        {value:-3,feedback:'This is the top surface value at r = a. Use the off-surface radius 2a.'},
        {value:-0.25,feedback:'Bernoulli uses the square of the local speed ratio.'},
      ],
      hint:'Determine the local speed ratio from both components at the specified angle.',
      solution:[
        {text:'At 90° radial velocity vanishes and tangential speed magnitude is 1.25U.',math:String.raw`|\mathbf V|/U=1+1/4=1.25`},
        {text:'Compare local and upstream stagnation pressures at the same elevation. Subtract upstream static pressure and divide by upstream dynamic pressure. Local speed greater than U then produces a negative pressure coefficient.',math:String.raw`p+\tfrac12\rho |\mathbf V|^2=p_\infty+\tfrac12\rho U^2,\qquad C_p=\frac{p-p_\infty}{\tfrac12\rho U^2}`},
        {text:'Apply the incompressible Bernoulli relation.',math:String.raw`C_p=1-(1.25)^2=-0.5625`},
      ],
      check:'The speed is above the freestream value and below the top-surface speed of 2U, consistent with a moderate suction coefficient.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A thin-airfoil calculation gives the first two cosine coefficients A₁ = 0.060 and A₂ = −0.010. At the test angle c_l = 0.48. Use the supplied relations and find the nose-up-positive moment coefficient about the leading edge.',
      math:String.raw`c_{m,c/4}=\frac{\pi}{4}(A_2-A_1),\qquad c_{m,{\rm LE}}=c_{m,c/4}-c_l/4`,
      label:'Leading-edge coefficient', unit:'', value:-.07*Math.PI/4-.12, abs:0.0002,
      slips:[
        {value:-.07*Math.PI/4,feedback:'This is the moment about the quarter chord. Move to the leading edge using the lift lever arm.'},
        {value:-.07*Math.PI/4+.12,feedback:'The positive lift acts aft of the leading edge. Its moment contribution is nose-down.'},
      ],
      hint:'Use the signed cosine-coefficient difference to obtain the reference moment, then transfer it.',
      solution:[
        {text:'The quarter-chord moment is negative.',math:String.raw`c_{m,c/4}=(\pi/4)(-0.010-0.060)=-0.05498`},
        {text:'Move the reference forward by one quarter chord.',math:String.raw`c_{m,\rm LE}=-0.05498-0.48/4=-0.17498`},
      ],
      check:'Transferring the result back aft by one quarter chord adds 0.12 and recovers the first coefficient.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'At fixed lift and dynamic pressure, two planar wings have spans 1.2 and 1.5 m. Their assigned span efficiencies are 0.90 and 0.80, respectively. Using classical induced drag, by what percentage does the second wing reduce induced drag relative to the first?',
      label:'Induced drag reduction', unit:'%', value:28, abs:0.01,
      slips:[
        {value:36,feedback:'That is the saving from span change alone. The second wing has a lower span efficiency.'},
        {value:72,feedback:'This is the percentage of original induced drag retained. The question asks for the reduction.'},
      ],
      hint:'Cancel common lift and pressure factors before comparing the two e times span-squared products.',
      solution:[
        {text:'Induced drag is inversely proportional to e b² on this basis.',math:String.raw`D_{i,2}/D_{i,1}=\frac{0.90(1.20)^2}{0.80(1.50)^2}=0.72`},
        {text:'Express the reduction relative to the first wing.',math:String.raw`100(1-0.72)=28\%`},
      ],
      check:'The greater span overcomes the drop in span efficiency. This comparison omits changes in profile drag and structure.',
    }},
  ],
} satisfies Assessment
