import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Heat and mass transfer · Midterm B', minutes:100,
  description:'Use symmetry, radial area and transient depth to check thermal models. Compare a real fin with a limiting design and distinguish local from average transfer.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A solid slab has identical cooling conditions on both faces, a symmetric uniform initial temperature above ambient and symmetric internal heating. Material and geometry are symmetric about the central plane. For a transient half-slab model, what boundary condition applies on that plane?',
      correct:1,
      options:[
        {text:'The plane remains at its initial temperature.',feedback:'Its temperature can evolve with the energy balance even when no heat crosses it.'},
        {text:'The normal temperature gradient vanishes at all times.',feedback:'The two mirror halves have equal temperatures at equal distances, giving zero slope at the plane.'},
        {text:'The plane receives the same convection law as each exposed face.',feedback:'The center plane is an internal symmetry cut without contact with ambient.'},
        {text:'Generation is zero on the plane.',feedback:'A nonzero symmetric source is compatible with zero local heat flux across the cut.'},
      ],
      hint:'Imagine reflecting the temperature field through the central plane at a fixed time.',
      solution:[
        {text:'Take x = 0 at the center. Symmetry gives an even temperature field for each instant.',math:String.raw`T(-x,t)=T(x,t)`},
        {text:'The derivative of a smooth even function is odd and vanishes at the origin.',math:String.raw`T_x(0,t)=0,\qquad q''_x(0,t)=-kT_x(0,t)=0`},
      ],
      check:'With different face histories the reflection argument may fail, even for the same slab material.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A straight insulated line of length 2.0 m has measured inner and outer insulation surface temperatures 90 and 30 °C. The insulation spans radius 10 to 35 mm and has constant conductivity 0.055 W/(m·K). Assume steady radial conduction with negligible end loss and no generation. Find heat loss through this length.',
      label:'Heat loss', unit:'W', value:2*Math.PI*2*.055*60/Math.log(3.5), abs:0.02,
      slips:[
        {value:2*Math.PI*.055*60/Math.log(3.5),feedback:'Two different estimates fall near 16.57. A rate per metre still needs the line length. A flat-wall estimate using the inner area misses the increasing circumference. Check both steps.'},
        {value:.055*2*Math.PI*.010*2*60/.025,feedback:'The inner circumference gives the smallest area on the path. As radius grows, the same heat rate crosses more area and the temperature gradient relaxes.'},
      ],
      hint:'At radius r the conduction area is 2πrL. Integrate the radial gradient at constant heat rate.',
      solution:[
        {text:'Take heat flow outward as positive. With no internal heat source or end loss, every coaxial shell carries the same watts. The area of a shell at radius r grows with r.',math:String.raw`\dot Q=-k(2\pi rL)\frac{dT}{dr}\quad\Longrightarrow\quad -dT=\frac{\dot Q}{2\pi kL}\frac{dr}{r}`},
        {text:'Fourier’s law gives the same total rate at every radius in this steady annulus.',math:String.raw`T_i-T_o=\frac{\dot Q}{2\pi k L}\ln(r_o/r_i)`},
        {text:'Use the ratio of radii and the measured surface-to-surface temperature difference.',math:String.raw`\dot Q=\frac{2\pi(0.055)(2.0)(60)}{\ln(3.5)}=33.10\ \mathrm W`},
      ],
      check:'An outer-area plane-wall estimate would exceed this result, while an inner-area estimate would be smaller.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A plane slab with uniform volumetric generation 2.0 MW/m³ and conductivity 4.0 W/(m·K) is 20 mm thick. The face at x = 0 is held at 30 °C and the face at x = 20 mm at 50 °C. Assume steady one-dimensional conduction. Locate the maximum temperature measured from the 30 °C face.',
      label:'Maximum location', unit:'mm', value:12, abs:0.01,
      slips:[
        {value:10,feedback:'The faces are at different temperatures, which tilts the profile toward the warmer boundary.'},
        {value:8,feedback:'That is the distance from the warmer face. Measure from x = 0 as specified.'},
      ],
      hint:'Integrate the equation for temperature twice, imposing both face temperatures before setting the slope to zero.',
      solution:[
        {text:'For length L the generated parabola adds to the linear boundary interpolation.',math:String.raw`T=30+20x/L+\frac{\dot q'''}{2k}x(L-x)`},
        {text:'Differentiate the temperature field. Net heat flux vanishes where the heat leaving to the left changes direction and begins flowing right. The 20 K face difference adds a positive slope, shifting this point toward the warmer side.',math:String.raw`x_{\max}=\frac L2+\frac{k(20)}{\dot q'''L}=0.012\ \mathrm m=12\ \mathrm{mm}`},
        {text:'The curvature is negative. The zero of its first derivative lies inside the wall.',math:String.raw`x_{\max}=\frac L2+\frac{k(20)}{\dot q'''L}=0.012\ \mathrm m`},
      ],
      check:'The maximum lies 12 mm from the cooler face and 8 mm from the warmer one. Each side discharges the heat generated on its side of that point, giving 24 and 16 kW/m², respectively.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A straight fin with insulated tip is replaced by one twice as long, with the same cross section, material and positive base temperature excess. The new uniform convection coefficient is one quarter of the original. Use the steady one-dimensional fin model shown. How do heat rate and fin efficiency compare with the original values?',
      math:String.raw`m=\sqrt{\frac{hP}{kA_c}},\quad \eta_f=\frac{\tanh(mL)}{mL},\quad \dot Q=\eta_f hPL(T_b-T_\infty)`,
      correct:2,
      options:[
        {text:'Heat rate doubles and efficiency stays fixed.',feedback:'The area doubles, but its convection coefficient falls to one quarter. Include both factors in the heat rate.'},
        {text:'Heat rate halves and efficiency halves.',feedback:'The rate does halve. The efficiency depends on mL, which includes the reduction in h as well as the extra length.'},
        {text:'Heat rate halves and efficiency stays fixed.',feedback:'The length increase cancels the fall in m. The remaining product of h and exposed area falls by half.'},
        {text:'Heat rate stays fixed and efficiency doubles.',feedback:'The unchanged value of mL preserves the efficiency. Doubling it would incorrectly offset the change in exposed conductance.'},
      ],
      hint:'Track the change in mL before comparing the actual heat rates. The efficiency is normalized by the heat rate of an isothermal fin.',
      solution:[
        {text:'At fixed perimeter, section and conductivity, m scales with the square root of h. Doubling length preserves the argument of the efficiency function.',math:String.raw`m_2=m_1/2,\qquad m_2L_2=m_1L_1,\qquad \eta_2=\eta_1`},
        {text:'The isothermal reference rate changes with h and lateral area. The actual rate scales by the same factor.',math:String.raw`\frac{\dot Q_2}{\dot Q_1}=\frac{\eta_2}{\eta_1}\frac{h_2}{h_1}\frac{L_2}{L_1}=1\left(\frac14\right)2=\frac12`},
      ],
      check:'The same temperature profile stretched over twice the length has half the base temperature gradient. With unchanged k and cross section, base conduction also halves.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A solid spherical sensor has conductivity 0.60 W/(m·K) and uniform external coefficient 75 W/(m²·K). A screening rule permits a lumped model only if Bi = h(V/A)/k is at most 0.050. What maximum sphere diameter passes this rule? Use the entire outer surface area.',
      label:'Maximum diameter', unit:'mm', value:2.4, abs:0, context:'length limit',
      limitFeedback:{
        below:"This sphere passes the Biot screen with room to spare. Increase its diameter until the ratio of volume to outer area reaches the allowed length.",
        above:"This diameter fails the Biot screen. Divide the sphere’s volume by its entire outer area. Express that length in metres with the given conductivity."
      },
      slips:[
        {value:1.2,feedback:'This is the limiting sphere radius. The question asks for diameter.'},
        {value:0.4,feedback:'That is the limiting ratio V/A. For a sphere this equals one sixth of diameter.'},
      ],
      hint:'Use volume and external area of the same sphere to construct its characteristic length.',
      solution:[
        {text:'The volume-to-area ratio is smaller than the sphere radius.',math:String.raw`L_c=\frac{\pi D^3/6}{\pi D^2}=D/6`},
        {text:'At the threshold the Biot number fixes D.',math:String.raw`D_{\max}=6k(0.050)/h=0.00240\ \mathrm m=2.40\ \mathrm{mm}`},
      ],
      check:'The result is a model-selection screen under the given coefficient. It does not set the sensor time constant without heat capacity.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A 6 mm thick wall is initially uniform. At t = 0 the front face is stepped to a new temperature while the back face is insulated. For the requested time, the diffusion scale 2√(αt) is 15 mm. What concern applies to using a semi-infinite solid solution?',
      correct:0,
      options:[
        {text:'Heat diffuses far enough for the insulated back face to affect this estimate.',feedback:'A finite-wall treatment is needed unless a separate error estimate justifies the approximation.'},
        {text:'The insulated back face makes a semi-infinite solution exact here.',feedback:'The unbounded medium permits heat penetration beyond the location where this wall imposes zero flux.'},
        {text:'With such a large diffusion scale the wall retains its initial temperature.',feedback:'A longer diffusion scale increases the region influenced by the front boundary.'},
        {text:'A short wall makes the semi-infinite assumption more accurate at fixed time.',feedback:'Moving the back boundary closer increases its potential influence.'},
      ],
      hint:'Compare the distance over which the boundary change diffuses to the distance to the back face.',
      solution:[
        {text:'The characteristic penetration measure is several times the thickness.',math:String.raw`2\sqrt{\alpha t}/L=15/6=2.5`},
        {text:'At the back face the semi-infinite similarity coordinate is small enough for a significant response.',math:String.raw`\eta_L=L/(2\sqrt{\alpha t})=0.40`},
      ],
      check:'At earlier times the same wall might behave as effectively deep. The approximation depends on the evaluation time.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A plate of length 0.50 m and exposed width 0.25 m sits in a stream at 4.0 m/s. Surface temperature exceeds free stream by 40 K. Use ν = 1.60 × 10⁻⁵ m²/s, k = 0.028 W/(m·K) and Pr = 0.729. The supplied smooth-plate relation is applicable to this laminar case. Neglect radiation. Find heat transfer from one face.',
      math:String.raw`\overline{Nu}_L=0.664\,Re_L^{1/2}Pr^{1/3}`,
      label:'Heat transfer', unit:'W', value:.664*Math.sqrt(125000)*.9*.028/.5*.5*.25*40, abs:0.02,
      slips:[
        {value:.664*Math.sqrt(125000)*.9*.028/.5*.5*.25*40/2,feedback:'The supplied coefficient already averages over the whole plate. A local trailing-edge relation would be smaller.'},
        {value:.664*Math.sqrt(125000)*.028/.5*.5*.25*40,feedback:'The cube root of Pr is 0.90 and remains part of the correlation.'},
      ],
      hint:'Use the length in the flow direction in both Reynolds and Nusselt numbers.',
      solution:[
        {text:'The stated properties give Re = 125,000 and Pr to the one-third power of 0.90.',math:String.raw`\bar h=(0.028/0.50)(0.664)\sqrt{125000}(0.90)=11.83\ \mathrm{W/(m^2K)}`},
        {text:'Multiply by exposed area and excess temperature.',math:String.raw`\dot Q=\bar h(0.50)(0.25)(40)=59.16\ \mathrm W`},
      ],
      check:'The same h on both faces would double the rate. This measurement boundary includes one face.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'An insulated cylindrical cable has a fixed inner surface temperature above ambient. Its external insulation radius r is initially below k/h, where k is insulation conductivity and h is a constant outer convection coefficient. For a small increase in r that stays below k/h, what happens to steady heat loss per length in this ideal model?',
      correct:3,
      options:[
        {text:'Loss falls. The added conduction resistance outweighs the change in convection.',feedback:'The additional area decreases the convection term. Evaluate the net change.'},
        {text:'Loss stays fixed. The decrease in convection resistance offsets the added insulation.',feedback:'They balance in the derivative at only one critical radius.'},
        {text:'Loss falls. Greater outer area raises the resistance to convection at fixed h.',feedback:'Increasing area reduces the exterior convection resistance at fixed h.'},
        {text:'Loss rises. The decrease in convection resistance exceeds the added conduction resistance.',feedback:'The total resistance has negative derivative on this side of its minimum.'},
      ],
      hint:'Differentiate total resistance per length with respect to outer radius.',
      solution:[
        {text:'Keep the inner radius fixed and combine radial conduction with outer convection.',math:String.raw`R'=\frac{\ln(r/r_i)}{2\pi k}+\frac1{2\pi rh}`},
        {text:'Only the sign of the derivative matters at fixed driving temperature difference.',math:String.raw`\frac{dR'}{dr}=\frac{hr-k}{2\pi khr^2}<0\quad(r<k/h)`},
      ],
      check:'The conclusion can change if h depends strongly on size, or if radiation is appreciable.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'For a straight fin with insulated tip, fixed base excess and m = 38 m⁻¹, the maximum possible heat rate as length increases is 9.0 W. How long must the fin be at minimum to transfer 8.10 W in the same convection environment?',
      math:String.raw`\dot Q/\dot Q_\infty=\tanh(mL)`,
      label:'Minimum length', unit:'mm', value:1000*Math.atanh(.90)/38, abs:0.03,
      slips:[
        {value:23.684,feedback:'The linear approximation tanh x ≈ x is too crude at 90% of the limiting heat rate.'},
        {value:1000*Math.atan(.9)/38,feedback:'Invert the hyperbolic tangent rather than the circular tangent.'},
      ],
      hint:'Form a heat-rate ratio and invert the monotonic fin solution.',
      solution:[
        {text:'The requested fraction of the long-fin limit is 0.90.',math:String.raw`mL=\operatorname{atanh}(0.90)=\tfrac12\ln(1.90/0.10)`},
        {text:'Divide by m and convert to millimeters.',math:String.raw`L_{\min}=\frac{\ln 19}{2(38)}\ \mathrm m\approx38.74262\ \mathrm{mm}`},
      ],
      check:'The target is 90% of the infinite-fin rate. A 38.74 mm fin falls slightly short of 8.10 W. If length is specified in 0.01 mm steps, 38.75 mm is the first length that meets the model target.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Two plane walls cool by one-dimensional diffusion with constant properties and no generation. Dimensionless initial and boundary conditions, including Biot number, match. The half-thickness of wall B is 1.5 times that of A, and its thermal diffusivity is 60% of A’s. Wall A reaches a specified center temperature ratio in 40 s. At what time does B reach that same ratio?',
      label:'Time for B', unit:'s', value:150, abs:0.03,
      slips:[
        {value:90,feedback:'That includes the thickness change only. The lower diffusivity also delays the response.'},
        {value:54,feedback:'The time at fixed Fourier number varies inversely with diffusivity.'},
      ],
      hint:'Match Fourier numbers at the two geometrically corresponding center points.',
      solution:[
        {text:'With the same dimensionless boundary and initial conditions, the equal response occurs at equal Fourier number.',math:String.raw`\alpha_A t_A/L_A^2=\alpha_B t_B/L_B^2`},
        {text:'Scale time with thickness squared and inverse diffusivity.',math:String.raw`t_B=40(1.5)^2/0.60=150\ \mathrm s`},
      ],
      check:'Both the longer diffusion distance and reduced diffusivity make B respond more slowly.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A constant-temperature plate transfers 64 W by forced convection from one face at stream speed 2.0 m/s. A supplied laminar correlation gives mean Nusselt number proportional to the square root of Reynolds number. Geometry and fluid properties are unchanged. In a second run stream speed is 4.5 m/s and surface excess temperature is 75% of its original value. Both runs satisfy this correlation. Predict heat transfer.',
      label:'Heat transfer', unit:'W', value:72, abs:0.03,
      slips:[
        {value:96,feedback:'That accounts for the speed change while leaving the driving temperature difference fixed.'},
        {value:108,feedback:'Reynolds number grows with speed, but the heat-transfer coefficient follows its square root.'},
      ],
      hint:'Form the coefficient ratio first. Multiply by the separate driving-temperature ratio.',
      solution:[
        {text:'The length and properties stay fixed, so taking the Nusselt ratio gives the coefficient ratio.',math:String.raw`\bar h_2/\bar h_1=\sqrt{4.5/2.0}=1.50`},
        {text:'The exposed area cancels from the rate ratio.',math:String.raw`\dot Q_2=64(1.50)(0.75)=72\ \mathrm W`},
      ],
      check:'The higher coefficient more than compensates for the smaller temperature difference. The net increase is 12.5%.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A 10 mm thick plate generates heat uniformly at 1.2 MW/m³ in steady one-dimensional operation. The left surface rejects 4.0 kW/m². Conductivity is 40 W/(m·K). With x directed left to right and no other source, find the signed temperature gradient at the right surface inside the solid in K/m.',
      label:'Temperature gradient', unit:'K/m', value:-200, abs:0.1,
      slips:[
        {value:200,feedback:'Rightward heat flux is positive. Fourier’s law makes the corresponding temperature gradient negative.'},
        {value:-300,feedback:'Part of the generated heat leaves from the left. Use only the rightward exit flux at the right surface.'},
      ],
      hint:'Use generation per unit surface area to determine the fraction leaving on the right.',
      solution:[
        {text:'Take a square metre of slab and use +x for signed heat flux. The left face loses heat toward negative x. The right-face flux must exceed that signed left-face flux by the generation within this column.',math:String.raw`q''_x(0)=-4000\ \mathrm{W/m^2},\qquad q''_x(L)-q''_x(0)=\dot q'''L`},
        {text:'Energy balance requires the two outward face fluxes to sum to the source strength times thickness.',math:String.raw`q''_R=1.2\times10^6(0.010)-4000=8000\ \mathrm{W/m^2}`},
        {text:'The outward normal on the right points along +x.',math:String.raw`T'_R=-q''_R/k=-8000/40=-200\ \mathrm{K/m}`},
      ],
      check:'At the left surface the signed flux is −4000 W/m² and slope is +100 K/m. The slope falls by 300 K/m across the slab.',
    }},
  ],
} satisfies Assessment
