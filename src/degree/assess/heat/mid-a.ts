import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Heat and mass transfer · Midterm A', minutes:100,
  description:'Reconcile surface losses with stored energy. Set up conduction and fin balances, choose a stable transient step and interpret an external cooling test.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A flat electrically heated coupon has one exposed face of area 0.060 m². The other face and edges are insulated. At steady state its exposed surface is at 360 K, air at 300 K and large black surroundings at 290 K. Surface emissivity is 0.80 and h = 15 W/(m²·K). Assume diffuse gray exchange and view factor one. Find electrical heating power. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴).',
      label:'Electrical power', unit:'W', value:.06*(15*60+.8*5.67e-8*(360**4-290**4)), abs:0.03,
      slips:[
        {value:54,feedback:'That is the convective contribution. The cooler surrounding surfaces receive net radiation as well.'},
        {value:.06*(15*60+.8*5.67e-8*(360**4-300**4)),feedback:'The radiant environment and the air have different temperatures. Use the surrounding surface temperature in the fourth powers.'},
      ],
      hint:'Draw separate arrows from the exposed face to the air and to the surrounding surfaces.',
      solution:[
        {text:'The heat rates use two different reference temperatures.',math:String.raw`q''=h(T_s-T_\infty)+\epsilon\sigma(T_s^4-T_{\rm sur}^4)`},
        {text:'At steady state with all other faces insulated the electrical input equals the sum of the two outward rates.',math:String.raw`P=0.060[15(60)+0.80(5.67\times10^{-8})(360^4-290^4)]=80.46\ \mathrm W`},
      ],
      check:'The required input exceeds the 54 W convective loss because radiation is outward as well.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A steady guarded specimen of area 0.020 m² has two solid layers, 4 mm at 0.80 W/(m·K) and 3 mm at 0.30 W/(m·K). The outer solid surface temperatures differ by 42 K while a heater supplies 48 W through the layers. Ignore edge losses and internal generation. Infer the single area-specific contact resistance between the layers in m²·K/W.',
      label:'Contact resistance', unit:'m²·K/W', value:0.0025, abs:0.000003,
      slips:[
        {value:0.125,feedback:'That is the contact resistance in K/W. Multiply by the active area to obtain the area-specific quantity.'},
        {value:0.0175,feedback:'That is the complete stack resistance per unit area. Remove both solid contributions.'},
      ],
      hint:'Express the measured temperature change per heat flux and compare it with the layer resistances.',
      solution:[
        {text:'The flux is 48/0.020 = 2400 W/m². The measured temperature difference includes the contact drop.',math:String.raw`R''_{\rm total}=42/2400=0.0175\ \mathrm{m^2 K/W}`},
        {text:'Subtract series resistances per unit area.',math:String.raw`R''_c=0.0175-0.004/0.80-0.003/0.30=0.00250\ \mathrm{m^2 K/W}`},
      ],
      check:'The contact accounts for 6 K and the two solids account for the other 36 K.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A uniformly heated slab with constant positive conductivity is in one-dimensional steady conduction. The left face is insulated, and the right face is kept at a prescribed temperature. Volumetric generation is positive everywhere. Where is the maximum temperature and what is its local slope?',
      correct:0,
      options:[
        {text:'At the insulated face with zero slope',feedback:'The slope starts at zero and the negative curvature makes it negative toward the cooled boundary.'},
        {text:'At the center plane with zero slope',feedback:'Symmetry would require equivalent boundary conditions on the two faces.'},
        {text:'At the maintained-temperature face with a positive slope',feedback:'The heat generated throughout the slab must leave through this face, so the slope there is negative for x increasing to the right.'},
        {text:'At the insulated face with positive slope',feedback:'Insulation at finite conductivity imposes zero normal derivative.'},
      ],
      hint:'Take x positive to the right. Use the sign of the second derivative and the insulating condition.',
      solution:[
        {text:'With no energy storage the local equation is a balance between generation and conducted heat.',math:String.raw`T''=-\dot q'''/k<0,\qquad T'(0)=0`},
        {text:'For uniform generation the derivative decreases linearly from zero.',math:String.raw`T'(x)=-\dot q'''x/k\le0`},
      ],
      check:'All generated heat must leave the right face. Its heat flux equals volumetric generation times slab thickness.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A rectangular straight fin has cross-sectional area 20 mm², exposed perimeter 24 mm and length 50 mm. Use k = 150 W/(m·K) and h = 50 W/(m²·K). Assume steady one-dimensional conduction, an insulated tip, uniform base temperature above uniform ambient and negligible radiation. What percentage of the isothermal-fin heat rate does it actually transfer?',
      math:String.raw`m=\sqrt{hP/(k A_c)}`,
      label:'Fin efficiency', unit:'%', value:100*Math.tanh(1), abs:0.03,
      slips:[
        {value:100,feedback:'An insulated tip does not imply an isothermal fin. Heat is transferred along the sides.'},
        {value:100/Math.cosh(1),feedback:'That is the tip excess temperature ratio. Efficiency uses the area-averaged excess.'},
      ],
      hint:'Compare the insulated-tip fin solution to the limiting rate hPL times the base excess.',
      solution:[
        {text:'An isothermal fin holds every point at the base excess temperature. With an insulated tip, only the lateral area PL exchanges heat. The real fin has less temperature excess away from the base, so its efficiency must be smaller than one.',math:String.raw`\dot Q_{\rm iso}=hPL\theta_b,\qquad \dot Q_{\rm fin}=k A_c m\theta_b\tanh(mL)`},
        {text:'Use SI lengths. The parameter is 20 m⁻¹ so mL = 1.',math:String.raw`\eta_f=\frac{\sqrt{hPkA_c}\,\theta_b\tanh(mL)}{hPL\theta_b}=\frac{\tanh(mL)}{mL}`},
        {text:'Insert the dimensionless length and express the ratio in percent.',math:'\\eta_f=\\tanh(1)\\approx76.16\\%'},
      ],
      check:'At these conditions the tip has about 65% of the base excess temperature. The mean excess must lie between tip and base values.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A thermally lumped component obeys the stated balance after a constant load is applied. Its initial temperature is below a specified upper threshold. Under exactly what condition is the threshold reached in finite positive time? Assume positive constants C, G and P.',
      math:String.raw`C\dot T=P-G(T-T_\infty)`,
      correct:3,
      options:[
        {text:'The applied heat rate satisfies P > 0.',feedback:'The equilibrium may still lie below the threshold.'},
        {text:'The limiting temperature T∞ + P/G equals the threshold.',feedback:'Exponential approach to the limiting value does not reach it in finite time from below.'},
        {text:'The thermal time constant C/G is less than one second.',feedback:'The time constant controls pace. The limiting temperature determines whether the threshold can be reached.'},
        {text:'The limiting temperature T∞ + P/G exceeds the threshold.',feedback:'The solution moves toward equilibrium without overshoot. A threshold between initial temperature and equilibrium is crossed once.'},
      ],
      hint:'First solve for the temperature where heat production equals rejection.',
      solution:[
        {text:'The equilibrium and time constant govern different aspects of the solution.',math:String.raw`T_e=T_\infty+P/G,\qquad T=T_e+(T_i-T_e)e^{-Gt/C}`},
        {text:'For an upward crossing at finite time, the exponential must lie strictly between zero and one.',math:String.raw`0<(T_e-T_{\rm lim})/(T_e-T_i)<1`},
      ],
      check:'As equilibrium approaches the threshold from above the crossing time grows without bound.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A one-dimensional explicit conduction grid uses spacing 2.0 mm, diffusivity 1.2 × 10⁻⁵ m²/s and conductivity 12 W/(m·K). At a convecting boundary h = 1800 W/(m²·K), the surface half-cell uses the update below. Interior nodes require Fo ≤ 1/2. Find the largest time step that keeps all update weights nonnegative. Assume the other boundary is fixed.',
      math:String.raw`T_s^{n+1}=[1-2Fo(1+Bi_\Delta)]T_s^n+2Fo\,T_1^n+2Fo\,Bi_\Delta T_\infty,\quad Bi_\Delta=h\Delta x/k,\quad Fo=\alpha\Delta t/\Delta x^2`,
      label:'Maximum time step', unit:'s', value:.002**2/(2*1.2e-5*1.3), abs:0.0002,
      slips:[
        {value:.002**2/(2*1.2e-5),feedback:'The interior restriction alone leaves a negative surface weight.'},
        {value:.002**2/(1.2e-5*1.3),feedback:'The half-cell balance supplies a factor of two in the surface weight.'},
      ],
      hint:'Identify the coefficient that decreases as the time step grows.',
      solution:[
        {text:'The new surface temperature is a weighted average of the surface, neighbor and air temperatures if the coefficients are nonnegative. The neighbor and air terms already are. Check the remaining weight as the step grows.',math:String.raw`1-2Fo(1+Bi_\Delta)\ge0,\qquad Bi_\Delta=\frac{1800(0.002)}{12}`},
        {text:'The surface grid Biot number is 0.30. The old surface value receives nonnegative weight at or below the following limit.',math:String.raw`Fo\leq\frac{1}{2(1+0.30)}=\frac5{13}`},
        {text:'This is stricter than the interior bound. Convert Fourier number back to seconds.',math:String.raw`\Delta t_{\max}=\frac5{13}\frac{(0.002)^2}{1.2\times10^{-5}}=\frac5{39}\ \mathrm s\approx0.12821\ \mathrm s`},
      ],
      check:'At the exact limit the old surface weight vanishes. If setting the step to five decimal places, use 0.12820 s or less. Rounding the bound up to 0.12821 s makes the old surface weight negative. Accuracy still needs a separate check.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A flat wall at 70 °C is exposed to a stream at 25 °C. The measured near-wall fluid temperature profile below uses y in meters directed away from the surface. Use fluid conductivity 0.030 W/(m·K). Find the local convection coefficient at this station.',
      math:String.raw`T(y)=25+45e^{-1500y}\quad (^\circ\mathrm C)`,
      label:'Local coefficient', unit:'W/(m²·K)', value:45, abs:0.03,
      slips:[
        {value:2025,feedback:'That is the heat flux at the wall. Divide by the wall-to-stream temperature difference.'},
        {value:-45,feedback:'The negative temperature slope produces an outward positive heat flux by Fourier’s law.'},
      ],
      hint:'Differentiate the fluid profile at the wall and equate its conductive flux there to the convection definition.',
      solution:[
        {text:'At the wall a stationary fluid layer transports heat in the normal direction by conduction. The reported convection coefficient describes that very same heat flux relative to the wall-to-stream temperature difference.',math:String.raw`q''_s=-k_f\left.\frac{dT}{dy}\right|_{0}=h_x(T_s-T_\infty)`},
        {text:'The wall gradient is −67,500 K/m. The flux into the fluid is positive.',math:String.raw`q''_s=-k_f T'(0)=0.030(45)(1500)=2025\ \mathrm{W/m^2}`},
        {text:'Use the wall and free-stream temperatures defining this local h.',math:String.raw`h_x=2025/(70-25)=45\ \mathrm{W/(m^2 K)}`},
      ],
      check:'The same surface temperature difference appears in the wall gradient and the convection law. It cancels for this normalized profile.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two solids of distinct positive conductivities kA and kB meet at a perfect stationary plane interface without storage or generation. Coordinate x runs from A to B. Which condition holds for steady, nonzero one-dimensional heat flow?',
      correct:2,
      options:[
        {text:'Temperature jumps across the interface and the two slopes match.',feedback:'A temperature jump at nonzero flux requires an interfacial resistance outside the perfect-contact assumption.'},
        {text:'The change of conductivity forces the slope to vanish on each side.',feedback:'Different conductivities can carry a common nonzero flux by developing different gradients.'},
        {text:'The slopes differ, with matching temperatures and matching heat fluxes.',feedback:'Perfect contact removes the jump while conservation balances conducted heat on both sides.'},
        {text:'Heat flux changes across the interface by the factor kB/kA.',feedback:'That assumes equal gradients. An unbalanced flux would require energy accumulation or a source at the interface.'},
      ],
      hint:'Draw a thin control volume straddling the boundary.',
      solution:[
        {text:'The interface has no temperature jump by the perfect-contact condition.',math:String.raw`T_A(0^-)=T_B(0^+)`},
        {text:'Energy conservation imposes equality of the two fluxes using one common x direction.',math:String.raw`-k_A T'_A(0^-)=-k_B T'_B(0^+)`},
      ],
      check:'At equal flux the lower-conductivity material needs the steeper temperature gradient.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A steady finite-volume node represents a small block generating 15 W. It connects conductively to neighbors at 60 and 30 °C by conductances of 2 and 3 W/K respectively. It also exchanges heat with ambient at 20 °C through conductance 1 W/K. No other path carries heat. Find the nodal temperature.',
      label:'Node temperature', unit:'°C', value:245/6, abs:0.005,
      slips:[
        {value:230/6,feedback:'That balances conduction and convection with no internal heating. Add the 15 W source.'},
        {value:45,feedback:'That excludes the ambient path, which removes energy at the calculated block temperature.'},
      ],
      hint:'Write all incoming heat rates as conductance times neighbor temperature minus node temperature.',
      solution:[
        {text:'At steady state the net heat rate into the node is zero.',math:String.raw`2(60-T)+3(30-T)+(20-T)+15=0`},
        {text:'Collect the six watts per kelvin of total conductance.',math:String.raw`T=(120+90+20+15)/6=40.833^\circ\mathrm C`},
      ],
      check:'The hot neighbor and source together deliver about 53.33 W. The cooler neighbor and ambient remove that same rate.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two uniform parallel conduction paths of equal length carry heat between isothermal faces at different temperatures. Path A occupies one quarter of the total face area and has four times the conductivity of path B. Path B occupies the other three quarters. Neglect edge losses, contact resistance and lateral flow. What fraction of total heat rate passes through A?',
      correct:1,
      options:[
        {text:'One quarter',feedback:'The conductivity of each path affects its conductance.'},
        {text:'Four sevenths',feedback:'The fourfold conductivity advantage more than offsets A’s smaller area. Its conductance is four thirds that of B.'},
        {text:'Four fifths',feedback:'The two paths have unequal areas. Weight each conductivity by its active area.'},
        {text:'Three quarters',feedback:'The fraction follows the ratio of parallel conductances to their sum.'},
      ],
      hint:'Compute kA/L for each path before comparing heat rates.',
      solution:[
        {text:'The two paths span the same temperature difference. Under one-dimensional conduction each path carries heat in proportion to its conductivity times its own cross section because the two lengths match.',math:String.raw`\dot Q_i=\frac{k_i A_i}{L}\Delta T,\qquad \frac{\dot Q_A}{\dot Q_B}=\frac{k_A}{k_B}\frac{A_A}{A_B}`},
        {text:'Normalize total area to one and kB to one. Both paths share the same temperature difference.',math:String.raw`G_A:G_B=4(1/4):1(3/4)=4:3`},
        {text:'Divide the first conductance by the total.',math:String.raw`\dot Q_A/\dot Q=4/(4+3)=4/7`},
      ],
      check:'The high-conductivity path carries slightly more than half the total heat despite occupying only a quarter of the face.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A lumped battery mock-up has heat capacity 900 J/K and total conductance to ambient of 6.0 W/K. It begins at the ambient temperature of 25 °C. A constant internal source of 180 W starts at t = 0. Assuming no other loads and constant properties, how long until the model first reaches 45 °C?',
      label:'Time to threshold', unit:'s', value:150*Math.log(3), abs:0.06,
      slips:[
        {value:100,feedback:'That estimate ignores losses during warm-up. The heating rate falls as the temperature rises.'},
        {value:150*Math.log(1.5),feedback:'The remaining temperature difference to equilibrium is one third of its initial value. Use the remaining fraction.'},
      ],
      hint:'Shift the temperature origin to the new steady state.',
      solution:[
        {text:'Power enters at 180 W while heat loss grows with temperature rise. The rise stops growing when that loss reaches 180 W. Subtract this equilibrium temperature to obtain a simple decay law for the remaining gap.',math:String.raw`900\dot T=180-6(T-25),\qquad \frac{d}{dt}(T-55)=-\frac{T-55}{150}`},
        {text:'The steady temperature is 55 °C and the time constant is 150 s.',math:String.raw`T(t)=55-30e^{-t/150}`},
        {text:'At 45 °C the remaining difference is 10 K.',math:String.raw`t=150\ln(30/10)=164.79\ \mathrm s`},
      ],
      check:'The source still exceeds the 120 W loss at the crossing, so the temperature is rising there.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A constant-temperature plate of length 0.80 m and width 0.30 m is exposed on one face to a stream 25 K cooler than the plate. The local coefficient follows the supplied expression from the leading edge, using x in meters. Treat the leading-edge idealization as an integrable limit and ignore radiation. Find total convective heat from that face.',
      math:String.raw`h_x=12x^{-1/2}\ \mathrm{W/(m^2 K)}`,
      label:'Convective heat rate', unit:'W', value:180*Math.sqrt(.80), abs:0.05,
      slips:[
        {value:90*Math.sqrt(.8),feedback:'Applying the trailing-edge coefficient uniformly underestimates transfer upstream.'},
        {value:360*Math.sqrt(.8),feedback:'Only one face is exposed. Integrate over that face once.'},
      ],
      hint:'Integrate the local flux over strips of width 0.30 m.',
      solution:[
        {text:'A strip of streamwise length dx transfers h(x) times the excess temperature times its area.',math:String.raw`\dot Q=0.30(25)\int_0^{0.80}12x^{-1/2}\,dx`},
        {text:'The integral has a finite value at the lower endpoint.',math:String.raw`\dot Q=180\sqrt{0.80}=161.00\ \mathrm W`},
      ],
      check:'For this profile the mean coefficient is twice the trailing-edge value. The leading-edge singularity has finite area under the curve.',
    }},
  ],
} satisfies Assessment
