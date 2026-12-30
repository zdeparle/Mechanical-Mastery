import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Fluid mechanics · Final B', minutes:160,
  description:'Interrogate a velocity traverse, a viscosity measurement and a supply loop. Decide which operating claims survive changes in scale, branch flow and absolute pressure.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A constant-density Newtonian liquid flows steadily in a horizontal circular pipe. In a long laminar fully developed region the pressure decreases linearly with downstream distance x. Which description is consistent with momentum balance and no slip?',
      correct:0,
      options:[
        {text:'The nonzero wall shear is consistent with zero particle acceleration.',feedback:'Pressure and viscous forces balance at each radius.'},
        {text:'The pressure drop speeds up fluid particles as they travel downstream.',feedback:'The velocity along each streamline is independent of x. Viscous stresses also enter the momentum balance.'},
        {text:'The fluid speed and shear stress both vanish at the stationary wall.',feedback:'The wall gradient sets wall shear, while no slip sets the velocity itself.'},
        {text:'The fixed pressure gradient keeps shear stress uniform across the section.',feedback:'Pressure force on a core scales with its area, while shear acts on its circumference.'},
      ],
      hint:'Balance axial forces on a cylindrical fluid core of variable radius.',
      solution:[
        {text:'With fully developed axial speed and no radial flow, particle acceleration vanishes.',math:String.raw`a_x=u\partial_x u=0`},
        {text:'Over length L, balance pressure on the end faces against resisting shear on the cylindrical surface.',math:String.raw`|\tau(r)|=\frac{(-dp/dx)\pi r^2L}{2\pi rL}=-\frac r2\,dp/dx`},
      ],
      check:'The shear goes to zero on the axis and reaches its largest magnitude at the wall.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A periodically shedding wake is tested with a 0.060 m model at 15 m/s. The same characteristic dimension on the full-size component is 0.30 m, with speed 9 m/s. Experiments establish the same Strouhal number for both operating regimes. A model sensor reports 42 Hz. Predict the corresponding full-size frequency.',
      label:'Full-size frequency', unit:'Hz', value:5.04, abs:0.005,
      slips:[
        {value:8.4,feedback:'The length scale changes by five, but the speed also changes.'},
        {value:25.2,feedback:'That uses the speed ratio alone. Account for the longer full-size component.'},
      ],
      hint:'Compare nondimensional periods using the time for flow to pass one component length.',
      solution:[
        {text:'The measured dimensionless shedding frequency uses the model speed and dimension.',math:String.raw`St=f_m L_m/V_m=42(0.060)/15=0.168`},
        {text:'Use the same Strouhal number on the full-size body.',math:String.raw`f_p=0.168(9)/0.30=5.04\ \mathrm{Hz}`},
      ],
      check:'The larger component and lower speed both lengthen a shedding period.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A calibration sample of 240 mL has mass 204 g after the container tare is removed. Its kinematic viscosity at the same temperature is 46 mm²/s. Infer dynamic viscosity.',
      label:'Dynamic viscosity', unit:'mPa·s', value:39.1, abs:0.03,
      slips:[
        {value:46,feedback:'The numerical values in these viscosity units coincide only at a density of 1 g/mL.'},
        {value:46/.85,feedback:'Kinematic viscosity is dynamic viscosity divided by density. Solve for the product with density.'},
      ],
      hint:'Compute density in SI and convert square millimeters to square meters before multiplying.',
      solution:[
        {text:'The liquid mass and volume give its density.',math:String.raw`\rho=0.204/(240\times10^{-6})=850\ \mathrm{kg/m^3}`},
        {text:'Apply the dynamic–kinematic viscosity relation.',math:String.raw`\mu=850(46\times10^{-6})=0.0391\ \mathrm{Pa\,s}=39.1\ \mathrm{mPa\,s}`},
      ],
      check:'The density is below that of water at ordinary room conditions, so the value in mPa·s is lower than the value in mm²/s.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A steady two-dimensional incompressible wake is surveyed where static pressure has recovered to the upstream value. The undisturbed speed is U = 20 m/s, density is 1.25 kg/m³ and the span represented is 0.60 m. Across |y| ≤ 0.10 m the velocity has the profile below, with u = U outside. Use the stated momentum-deficit approximation and ignore sidewall effects. Find drag.',
      math:String.raw`\frac{u}{U}=0.7+0.3\frac{|y|}{0.10},\qquad D=\rho b\int_{-\infty}^\infty u(U-u)\,dy`,
      label:'Wake drag', unit:'N', value:7.2, abs:0.01,
      slips:[
        {value:3.6,feedback:'That integrates only one half of the symmetric wake.'},
        {value:9,feedback:'Replacing u by U in the mass-flux weight overestimates the deficit.'},
      ],
      hint:'Use symmetry and scale the half-width coordinate to run from zero to one.',
      solution:[
        {text:'Use symmetry about the wake centerline. On the positive side set s = y/0.10 and write the normalized speed as v. A strip contributes v times its velocity deficit because only the local mass flux carries that deficit.',math:String.raw`v=0.7+0.3s,\qquad u(U-u)=U^2 v(1-v),\qquad dy=0.10\,ds`},
        {text:'Let s = y/0.10 on the positive half. Integrate the speed fraction times the fractional deficit.',math:String.raw`\int_0^1(0.7+0.3s)(0.3-0.3s)\,ds=0.12`},
        {text:'Restore the two half-widths and the dimensional factors.',math:String.raw`D=1.25(0.60)(20^2)(0.20)(0.12)=7.20\ \mathrm N`},
      ],
      check:'The result lies below the 9 N obtained by weighting the whole deficit at full free-stream speed.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A contraction has K = 0.45 based on downstream mean speed. The downstream diameter is half the upstream diameter. Steady nonzero incompressible flow passes without branching. What coefficient gives the same loss when based on upstream mean speed?',
      correct:2,
      options:[
        {text:'0.1125',feedback:'A smaller reference speed requires a larger coefficient for the same loss.'},
        {text:'1.80',feedback:'Speed changes by four, and the loss definition uses speed squared.'},
        {text:'7.20',feedback:'The new coefficient absorbs a sixteenfold change in squared reference speed.'},
        {text:'0.45',feedback:'A K value is tied to the stated reference speed. The speed differs on these two sides.'},
      ],
      hint:'Preserve head loss while changing only its velocity basis.',
      solution:[
        {text:'Area scales with diameter squared, so continuity fixes the speed ratio.',math:String.raw`V_2/V_1=(D_1/D_2)^2=4`},
        {text:'Set both expressions for the same head loss equal.',math:String.raw`K_1=K_2(V_2/V_1)^2=0.45(16)=7.20`},
      ],
      check:'Using the larger speed with the larger coefficient would count the contraction ratio twice.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A submarine sensor reads 210 kPa gauge in stagnant water at depth 21 m. An upper freshwater layer has density 1000 kg/m³. Below it a salt layer has density 1050 kg/m³. At the free surface pressure is atmospheric, equal to the gauge reference. Both layers have uniform density and g = 9.81 m/s². Find the thickness of the upper layer. Treat the reading as exact.',
      label:'Upper-layer thickness', unit:'m', value:(1050*21-210000/9.81)/50, abs:0.015,
      slips:[
        {value:(210000/9.81-1000*21)/50,feedback:'That is the lower, denser thickness. Subtract it from the total depth.'},
        {value:210000/(1050*9.81),feedback:'A uniform salt column would need a shorter total depth. Both layers contribute here.'},
      ],
      hint:'Compare the measured pressure to the pressure for a full column of the denser liquid.',
      solution:[
        {text:'If h meters are fresh, the remaining 21 − h meters are saline.',math:String.raw`210000=9.81[1000h+1050(21-h)]`},
        {text:'Each meter changed from salt to fresh reduces the pressure by 50g Pa.',math:String.raw`h=\frac{1050(21)-210000/9.81}{50}=12.87\ \mathrm m`},
      ],
      check:'The gauge value lies between the full freshwater and full saltwater column pressures. Small density contrast makes the inferred height sensitive to pressure error.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'The suction flange of a pump lies above a large open water reservoir. Atmospheric pressure is 91 kPa absolute and vapor pressure is 12 kPa absolute. At the design flow the suction pipe loses 1.60 m of head. The pump requires 3.20 m net positive suction head, with a specified additional margin of 0.80 m. Use water density 980 kg/m³ and g = 9.81 m/s². Find the maximum flange elevation above the free surface. Use total suction head at the flange.',
      label:'Maximum suction lift', unit:'m', value:79000/(980*9.81)-5.6, abs:0.005,
      slips:[
        {value:79000/(980*9.81)-4.8,feedback:'Include the additional margin after covering the pump requirement.'},
        {value:91000/(980*9.81)-5.6,feedback:'Vapor pressure reduces the available suction head. Use the absolute pressure difference.'},
      ],
      hint:'Write the available total head above vapor pressure starting at the reservoir surface.',
      solution:[
        {text:'At the suction flange subtract vapor-pressure head from the total absolute pressure head. Between the surface and the flange, elevation and pipe friction consume available head. The kinetic term stays in the flange total.',math:String.raw`\frac{p_f}{\rho g}+\frac{V_f^2}{2g}=\frac{p_{\rm atm}}{\rho g}-z-h_L,\qquad \mathrm{NPSH}_a=\frac{p_f-p_v}{\rho g}+\frac{V_f^2}{2g}`},
        {text:'Apply the energy balance from the slow free surface to the flange at lift z.',math:String.raw`NPSH_a=\frac{91000-12000}{980(9.81)}-z-1.60`},
        {text:'At the limiting elevation the available head is 4.00 m.',math:String.raw`z_{\max}=\left[\frac{79000}{980(9.81)}-1.60-4.00\right]\ \mathrm m\approx2.61735\ \mathrm m`},
      ],
      check:'The total head already includes velocity head. At 2.62 m of lift the available head is only 3.99735 m. With lift adjustable in millimeters, 2.617 m is the highest setting that meets this model’s margin.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A rigid sealed sensor pod is fully submerged in a large static liquid of uniform density. It is lowered a further 4 m without changing its external volume or orientation. Ignore any support displacement and surface effects. What changes in the fluid resultant on the pod?',
      correct:3,
      options:[
        {text:'The force grows by the pressure increment times the top area.',feedback:'The pressure on the bottom and sides rises too. Include the entire closed surface.'},
        {text:'The force falls under the extra pressure on the top surface.',feedback:'The same increment appears below the pod. The pressure gradient remains unchanged.'},
        {text:'The force stays fixed and its line shifts toward the top surface.',feedback:'With fixed external geometry, the centroid of displaced fluid is unchanged relative to the pod.'},
        {text:'The force stays fixed and its line stays in place on the pod.',feedback:'The displaced volume and its centroid are fixed in pod coordinates.'},
      ],
      hint:'Resolve the new pressure into the original distribution and a uniform increment over a closed surface.',
      solution:[
        {text:'Archimedes’ result fixes the magnitude from displaced volume.',math:String.raw`B=\rho gV_{\rm disp}`},
        {text:'The uniform pressure increment gives no net force or couple. The buoyant force still passes through the centroid of displaced liquid.',math:String.raw`\mathbf r_B=V_{\rm disp}^{-1}\int_{V_{\rm disp}}\mathbf r\,dV`},
      ],
      check:'Local compressive loading on the shell does increase even though the resultant stays fixed.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'In an adiabatic air stream the stagnation temperature is 342 K and the static temperature is 300 K. Assume a calorically perfect gas with γ = 1.40, gas constant R = 287 J/(kg·K) and no shaft work. Find flow speed.',
      label:'Air speed', unit:'m/s', value:Math.sqrt(2*1.4*287/.4*42), abs:0.2,
      slips:[
        {value:Math.sqrt(1.4*287*300),feedback:'That is the local sound speed. The Mach number is below one.'},
        {value:Math.sqrt(2*287*42),feedback:'Use constant-pressure specific heat for the enthalpy difference. R alone is smaller.'},
      ],
      hint:'Identify the energy difference between the moving state and adiabatic rest.',
      solution:[
        {text:'For a calorically perfect gas, stagnation enthalpy includes kinetic energy.',math:String.raw`c_p=\gamma R/(\gamma-1)=1004.5\ \mathrm{J/(kg\,K)}`},
        {text:'Solve for the positive speed from the temperature rise at rest.',math:String.raw`V=\sqrt{2c_p(T_0-T)}=\sqrt{2(1004.5)(42)}=290.48\ \mathrm{m/s}`},
      ],
      check:'The temperature ratio gives M² = 0.70. Multiplying its square root by the local sound speed gives the same speed.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A loop acceptance rule requires at least 0.65 L/s in a branch and a measured liquid temperature rise of at most 4.0 K, both under the same prescribed steady load. The reported flow is 0.68 L/s with a bounded error of ±0.04 L/s. The reported rise is 3.7 K with a bounded error of ±0.2 K. No tighter relation between errors is available. What follows if the whole uncertainty interval must meet each limit?',
      correct:1,
      options:[
        {text:'The central values establish a pass on both limits.',feedback:'The rule is based on the least favorable values within the bounded intervals.'},
        {text:'The rise meets its limit and flow remains unresolved.',feedback:'The flow interval extends to 0.64 L/s, below the minimum. The rise stays within its limit.'},
        {text:'Flow meets its limit and the rise remains unresolved.',feedback:'The maximum rise is 3.9 K. Compare the minimum possible flow to its lower limit.'},
        {text:'The flow interval establishes a violation of the minimum.',feedback:'The interval includes both passing and failing true flows.'},
      ],
      hint:'For each requirement identify which end of the uncertainty interval is unfavorable.',
      solution:[
        {text:'A lower flow limit is tested with the lower endpoint.',math:String.raw`q_{\min}=0.68-0.04=0.64\ \mathrm{L/s}`},
        {text:'An upper rise limit is tested with the upper endpoint.',math:String.raw`\Delta T_{\max}=3.7+0.2=3.9\ \mathrm K`},
      ],
      check:'At the same indicated flow, reducing the error bound to 0.03 L/s would put the entire interval at or above 0.65 L/s.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A local velocity reconstruction is given in Cartesian coordinates with x and y in meters and velocity in m/s. At x = 0.50 m, y = 0.25 m find the signed instantaneous angular velocity of an infinitesimal fluid element about +z. Use positive counterclockwise in the x–y plane.',
      math:String.raw`u=3x-4y,\qquad v=2x^2-3y`,
      label:'Local spin', unit:'rad/s', value:3, abs:0.002,
      slips:[
        {value:6,feedback:'That is the z component of vorticity. The local mean spin is one half of it.'},
        {value:-1,feedback:'That halves the sum of the cross derivatives. Spin uses their difference.'},
      ],
      hint:'Compare the instantaneous rotation rates of two perpendicular material line elements.',
      solution:[
        {text:'Evaluate the off-diagonal entries of the velocity gradient.',math:String.raw`v_x=4x=2\ \mathrm{s^{-1}},\qquad u_y=-4\ \mathrm{s^{-1}}`},
        {text:'The average signed rotation rate comes from the antisymmetric part.',math:String.raw`\Omega_z=(v_x-u_y)/2=3\ \mathrm{rad/s}`},
      ],
      check:'Both a line initially along +x and one along +y rotate counterclockwise, at rates 2 and 4 rad/s respectively.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'An oil of dynamic viscosity 0.080 Pa·s and density 900 kg/m³ passes through two horizontal capillaries in series. The first is 0.50 m long with internal diameter 4.0 mm. The second is 0.25 m long with internal diameter 2.0 mm. The total pressure loss is 90 kPa. Assume fully developed laminar flow in each and idealize entrance and junction losses as negligible. Find volume flow.',
      math:String.raw`\Delta p=\frac{128\mu LQ}{\pi D^4}`,
      label:'Volume flow', unit:'mL/s', value:90000*Math.PI*1e6/(128*.08*(.50/.004**4+.25/.002**4)), abs:0.002,
      slips:[
        {value:90000*Math.PI*1e6*.002**4/(128*.08*.25),feedback:'This assigns the full pressure budget to the narrower capillary. Both resistances contribute.'},
        {value:90000*Math.PI*1e6*.004**4/(128*.08*.5),feedback:'The second, smaller capillary contributes most of the pressure drop.'},
      ],
      hint:'Compare each length divided by diameter to the fourth power before allocating pressure drop.',
      solution:[
        {text:'Both carry the same flow. The second resistance relative to the first is (0.25/0.50)(4/2)⁴ = 8.',math:String.raw`\Delta p_1=90000/(1+8)=10000\ \mathrm{Pa}`},
        {text:'Use the first capillary with its own pressure share.',math:String.raw`Q=\frac{10000\pi(0.004)^4}{128(0.080)(0.50)}=1.571\ \mathrm{mL/s}`},
      ],
      check:'The mean speed in the smaller tube is 0.50 m/s, giving Reynolds number about 11.3. Laminar flow is consistent with the result.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A constant-area duct has steady nonzero gas flow from section 1 to 2 without leakage. Density at section 2 is 80% of density at section 1. Velocities at both sections are uniform and normal to the cuts. What follows from mass conservation?',
      correct:2,
      options:[
        {text:'At fixed speed the density drop reduces mass flow by 20%.',feedback:'A steady closed-wall duct cannot accumulate the missing mass between cuts.'},
        {text:'Steady flow preserves volume flow and therefore speed.',feedback:'Gas volume flow can change along a steady duct when density changes.'},
        {text:'Volume flow and speed each rise by 25% as density falls.',feedback:'Each unit mass occupies 1/0.80 times its original volume.'},
        {text:'Volume flow and speed each rise by 20% as density falls.',feedback:'Use the reciprocal of 0.80 when the reduced density multiplies the unknown speed.'},
      ],
      hint:'Write the mass rates on the two equal areas.',
      solution:[
        {text:'At steady state the section mass fluxes must agree.',math:String.raw`\rho_1 V_1 A=0.80\rho_1 V_2 A`},
        {text:'At fixed area the velocity ratio and volume-flow ratio coincide.',math:String.raw`Q_2/Q_1=V_2/V_1=1/0.80=1.25`},
      ],
      check:'The product of the density ratio and speed ratio returns one.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A fairing and balance give signed readings of 7.32 N at 12 m/s and 15.00 N at 20 m/s in air of density 1.20 kg/m³. An unknown constant zero offset adds to both readings. Treat the fairing coefficient as unchanged and neglect all other loads. Find its drag coefficient based on frontal area 0.100 m². The wetted area is 0.400 m².',
      label:'Frontal drag coefficient', unit:'', value:0.5, abs:0.001,
      slips:[
        {value:0.625, feedback:'This treats the reading at 20 m/s as fairing drag alone. Both readings include the balance offset.'},
        {value:0.125, feedback:'This normalizes the recovered load by the wetted area. Use the frontal area named in the question.'},
        {value:2, feedback:'The change in squared speed is 20² − 12². Squaring the speed difference gives a different quantity.'},
      ],
      hint:'Write one force balance per speed. Subtract them before dividing by any reference area.',
      solution:[
        {text:'Let z denote the common offset. It disappears from the difference.', math:'F_2-F_1=\\tfrac12\\rho A C_D(V_2^2-V_1^2)'},
        {text:'The difference in readings is 7.68 N. The difference in reference forces is 15.36 N.', math:'C_D=\\frac{15.00-7.32}{0.5(1.20)(0.100)(400-144)}=0.500'},
      ],
      check:'The inferred aerodynamic loads are 4.32 and 12.00 N. The same 3.00 N offset explains both records.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A stationary manifold receives a steady flow of 5.0 kg/s axially through its centerline with zero swirl. Two opposed outlets at radius 0.30 m each discharge half the mass flow to atmosphere at absolute tangential velocity +12 m/s about the same +z axis. Assume no external torque on the fluid except from the manifold. Find the signed torque exerted by the fluid on the manifold about +z.',
      label:'Fluid torque', unit:'N·m', value:-18, abs:0.02,
      slips:[
        {value:18,feedback:'That is the torque on the fluid. Reverse it to get the load on the manifold.'},
        {value:0,feedback:'Opposite jet directions cancel linear momentum, but the two signed angular momentum fluxes add.'},
      ],
      hint:'Use a common axis and signed tangential components for both outlets.',
      solution:[
        {text:'Each stream leaves with the same positive specific angular momentum despite opposite Cartesian velocities.',math:String.raw`\dot L_{\rm out}=2(2.5)(0.30)(12)=18\ \mathrm{N\,m}`},
        {text:'The fluid gains this angular momentum per second. The equal and opposite reaction acts on the manifold.',math:String.raw`T_{\rm fluid\ on\ body}=-18\ \mathrm{N\,m}`},
      ],
      check:'A holding torque of +18 N·m would balance the fluid reaction on an otherwise unloaded manifold.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A centrifugal pump in a single steady line operates at the unique intersection of a strictly falling head curve and a rising system curve. A delivery valve is partly closed, adding positive resistance proportional to flow squared. Assume the pump curve is unchanged and the new intersection has positive flow. What follows?',
      correct:1,
      options:[
        {text:'Flow falls and the pump delivers less head.',feedback:'The new working point moves toward smaller flow on a falling pump curve.'},
        {text:'Flow falls and the pump delivers more head.',feedback:'At the old flow, the system would require more head than the pump supplies.'},
        {text:'Flow stays fixed and the pump delivers more head.',feedback:'At fixed flow the unchanged pump curve gives the same head.'},
        {text:'The added resistance raises hydraulic power.',feedback:'Flow decreases as head rises. Their product needs a quantitative comparison.'},
      ],
      hint:'At the former operating point compare available head and required head after throttling.',
      solution:[
        {text:'The added resistance makes the net head residual negative at the old flow.',math:String.raw`H_p(Q_o)-H_{s,\rm new}(Q_o)=-KQ_o^2<0`},
        {text:'The residual decreases strictly with flow. Its new zero is to the left on the pump curve.',math:String.raw`Q_n<Q_o,\qquad H_p(Q_n)>H_p(Q_o)`},
      ],
      check:'A conclusion about shaft input would also require efficiency as a function of operating point.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An ideal Pitot–static probe in a steady low-speed air stream connects to a differential water manometer. Both probe ports are at the same elevation. The water interface difference is 24 mm. Use water density 998 kg/m³, air density 1.20 kg/m³, and g = 9.81 m/s². Include the air columns. Neglect probe losses, capillarity and compressibility. Find air speed.',
      label:'Air speed', unit:'m/s', value:Math.sqrt(2*(998-1.2)*9.81*.024/1.2), abs:0.015,
      slips:[
        {value:Math.sqrt((998-1.2)*9.81*.024/1.2),feedback:'Bernoulli gives a dynamic pressure of ρV²/2. Restore the factor of two before taking the square root.'},
        {value:Math.sqrt(2*9.81*.024),feedback:'The manometer liquid and the flowing gas have different densities.'},
      ],
      hint:'Convert the column difference to pascals before comparing static and stagnation pressure.',
      solution:[
        {text:'Subtract the density of air displaced by the water level difference.',math:String.raw`p_0-p=(998-1.20)(9.81)(0.024)=234.69\ \mathrm{Pa}`},
        {text:'This difference is the air dynamic pressure.',math:String.raw`V=\sqrt{2(p_0-p)/1.20}=19.78\ \mathrm{m/s}`},
      ],
      check:'The speed is far below the usual acoustic speed of air, consistent with neglecting compressibility for this estimate.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'For a steady incompressible pipe pressure-drop correlation, the only dimensional variables admitted are Δp, density ρ, dynamic viscosity μ, speed V, length L, diameter D and roughness height ε. These span mass, length and time. Which set contains the correct number of independent dimensionless groups?',
      correct:0,
      options:[
        {text:'Use all four groups Δp/(ρV²), ρVD/μ, L/D, ε/D.',feedback:'The four groups account for response, Reynolds number, aspect ratio and relative roughness.'},
        {text:'Use all three groups Δp/(ρV²), ρVD/μ, ε/D.',feedback:'Changing pipe length leaves these three inputs without an independent length ratio.'},
        {text:'Use all five groups Δp/(ρV²), ρVD/μ, L/D, ε/D, ε/L.',feedback:'The last ratio follows from two of the others, so the set is redundant.'},
        {text:'Use all four groups Δp/(ρV), ρVD/μ, L/D, ε/D.',feedback:'The first combination retains velocity dimensions.'},
      ],
      hint:'Use dimensional rank and then test for an algebraic dependency among candidate ratios.',
      solution:[
        {text:'Seven variables span three independent base dimensions.',math:String.raw`n-r=7-3=4`},
        {text:'Take ρ, V and D as repeating variables. Each of the four other variables enters one separate group.',math:String.raw`\Pi=\left\{\frac{\Delta p}{\rho V^2},\frac{\rho VD}{\mu},\frac{L}{D},\frac{\varepsilon}{D}\right\}`},
      ],
      check:'The familiar factor of one half in a pressure coefficient does not alter dimensional independence.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'Two straight pipes in series carry steady incompressible flow. Their diameters are 60 and 30 mm, lengths 6 and 3 m, and Darcy factors 0.020 and 0.025, respectively. A junction loss coefficient 0.50 uses the smaller-pipe speed. At the stated flow the larger-pipe speed is 0.80 m/s. Take g = 9.81 m/s². Find total dissipative head loss, excluding reversible kinetic head changes.',
      label:'Head loss', unit:'m', value:(2*.8**2+3*3.2**2)/(2*9.81), abs:0.003,
      slips:[
        {value:5*.8**2/(2*9.81),feedback:'The smaller pipe carries the same flow through one quarter of the area. Its speed is higher.'},
        {value:(2*.8**2+2.5*3.2**2)/(2*9.81),feedback:'The junction has its own loss referenced to the smaller diameter.'},
      ],
      hint:'Assign the proper velocity to each length and to the junction before adding head losses.',
      solution:[
        {text:'The smaller pipe has speed 3.2 m/s. The two distributed loss coefficients are 2 and 2.5.',math:String.raw`V_2=0.80(60/30)^2=3.20\ \mathrm{m/s}`},
        {text:'Group only terms with the same velocity basis.',math:String.raw`h_L=\frac{2(0.80)^2+(2.5+0.50)(3.2)^2}{2(9.81)}=1.631\ \mathrm m`},
      ],
      check:'The smaller pipe dominates the loss even though it is shorter.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A cooler has two parallel branches with head loss 8q₁² and 18q₂² respectively. Branch 1 must carry at least 0.90 L/s, and branch 2 at least 0.70 L/s. Common piping consumes 2Q², where Q is total flow. The pump delivers H₀ − Q². All heads are in meters and all flows in L/s. Neglect static lift. Find the smallest shutoff head H₀ meeting both minima with no balancing valves.',
      label:'Minimum shutoff head', unit:'m', value:18.0075, abs:0, context:'length limit',
      limitFeedback:{
        below:"At least one branch would run short. Match the branch head drops, check both flow minima and then add the loss in the common pipe.",
        above:"The pump has excess head at the smallest feasible flow split. Use total flow for the common pipe and pump, then include the drop through just one parallel branch."
      },
      slips:[
        {value:8.82,feedback:'That is the necessary head across the parallel paths. Add the common resistance and compensate for pump curve droop.'},
        {value:16.5,feedback:'Using the sum of the two minima as total flow would require a different split than the resistances allow.'},
      ],
      hint:'Find the common branch head that meets the stricter requirement. Recompute both branch flows at that head.',
      solution:[
        {text:'The common branch head must reach the larger of the two threshold values.',math:String.raw`h=\max(8\cdot0.90^2,18\cdot0.70^2)=8.82\ \mathrm m`},
        {text:'The two branches connect the same headers. Their minimum flows require different heads, so at the limiting head one branch carries extra flow. Recover each actual flow before evaluating shared losses and pump head.',math:String.raw`q_1=\sqrt{8.82/8}=1.05,\qquad q_2=\sqrt{8.82/18}=0.70\quad\text{in L/s}`},
        {text:'At this head branch 1 takes 1.05 L/s and branch 2 takes 0.70 L/s. Add the pump and shared-line terms.',math:String.raw`H_0=8.82+3(1.75)^2=18.0075\ \mathrm m`},
      ],
      check:'A lower shutoff head would reduce the common branch head and leave branch 2 below its required flow.',
    }},
  ],
} satisfies Assessment
