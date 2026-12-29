import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Heat and mass transfer · Final B', minutes:160,
  description:'Investigate a network of mixed heat paths, a condensing exchanger and a drying surface. Use energy conservation to challenge model inputs and acceptance claims.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'At steady state a stream enters a circular tube at 20 °C. The wall is maintained at 80 °C. Stream heat capacity rate is 84 W/K and the product of convective coefficient and heated perimeter is 28 W/(m·K), constant along the tube. Ignore axial conduction and work. How much heated length is needed to raise the bulk temperature to 65 °C?',
      label:'Heated length', unit:'m', value:3*Math.log(4), abs:0.004,
      slips:[
        {value:2.25,feedback:'Using the inlet temperature difference throughout overstates the local heat rate downstream.'},
        {value:3*Math.log(80/65),feedback:'The decaying quantity is the wall-to-bulk difference. Compare the inlet and outlet gaps.'},
      ],
      hint:'A slice receives heat in proportion to its local distance below the wall temperature.',
      solution:[
        {text:'Balance a slice of length dx. The heat rate entering through the wall is proportional to the local difference between the wall temperature and the bulk temperature.',math:String.raw`84\,dT_b=28(80-T_b)\,dx`},
        {text:'As the liquid warms, the local driving difference shrinks. Separate variables and integrate from the inlet to the requested outlet.',math:String.raw`\int_{20}^{65}\frac{dT_b}{80-T_b}=\int_0^L\frac{28}{84}\,dx,\qquad \ln\frac{80-20}{80-65}=\frac{L}{3}`},
        {text:'The target leaves a quarter of the initial wall-to-bulk difference.',math:String.raw`L=3\ln(60/15)=4.159\ \mathrm m`},
      ],
      check:'One half of this length would halve the initial 60 K gap. A second half halves it again.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A vertical surface warmer than still air produces an upward buoyant boundary layer. An externally driven parallel stream can be directed either upward or downward at the same speed. A screening calculation gives |Ri| near one for both. Which interpretation is justified?',
      correct:0,
      options:[
        {text:'Allow different rates. Buoyancy assists the upward stream and opposes the downward stream.',feedback:'The magnitude only establishes comparable forcing scales. It does not encode the relative direction.'},
        {text:'Use equal rates. Matching speed gives the two boundary layers the same Reynolds number.',feedback:'At comparable buoyant and forced scales the orientation relative to gravity matters.'},
        {text:'Set the downward rate to zero. The opposing contributions cancel at unit Richardson number.',feedback:'The ratio compares scales. It is not an exact pointwise cancellation of velocity or heat flux.'},
        {text:'Use free convection for both rates. Heating a vertical plate makes buoyancy the dominant force.',feedback:'The imposed stream has comparable strength according to the given screen.'},
      ],
      hint:'Compare each stream direction with the motion expected from buoyancy alone.',
      solution:[
        {text:'Heating reduces the adjacent air density in the stated model. Buoyancy drives it upward along the plate. The externally driven flow can add to or oppose this direction.',math:String.raw`|Ri|=g\beta|\Delta T|L/V^2`},
        {text:'Squaring V erases its sign. At comparable forcing scales, select evidence or correlations accounting for aiding and opposing configurations.'},
      ],
      check:'Reversing the fan in otherwise matched trials directly tests the direction effect.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'Two very large parallel opaque diffuse gray plates face only one another at 500 and 300 K. Their emissivities are 0.80 and 0.50. Ignore edge effects and other modes. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Find net exchange per unit area from the hotter plate to the cooler one using the supplied relation.',
      math:String.raw`q''=\sigma(T_h^4-T_c^4)/(\epsilon_h^{-1}+\epsilon_c^{-1}-1)`,
      label:'Net radiative flux', unit:'W/m²', value:5.67e-8*(500**4-300**4)/2.25, abs:0.2,
      slips:[
        {value:.8*5.67e-8*(500**4-300**4),feedback:'The receiving plate has emissivity 0.50. Include its radiation resistance.'},
        {value:.4*5.67e-8*(500**4-300**4),feedback:'Multiplying emissivities does not account for repeated reflection between gray surfaces.'},
      ],
      hint:'Compute the black-surface exchange and the separate denominator accounting for both emissivities.',
      solution:[
        {text:'Evaluate fourth powers using absolute temperatures.',math:String.raw`q''_{\rm black}=\sigma(500^4-300^4)=3084.48\ \mathrm{W/m^2}`},
        {text:'With two finite emissivities, divide by the supplied surface factor.',math:String.raw`q''=3084.48/(1.25+2-1)=1370.88\ \mathrm{W/m^2}`},
      ],
      check:'The result is positive, below the black-plate limit and below the exchange with a black receiver at the same temperature.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A solid occupies x ≥ 0. The surface at x = 0 is warmer than the adjacent fluid and loses heat by convection only. The fluid is on the negative-x side. Which signed boundary condition represents that heat loss with the solid conductivity k?',
      correct:2,
      options:[
        {text:'−k T′(0) = h(Ts − T∞)',feedback:'This equates the positive x flux to an outward flux through the negative x face.'},
        {text:'T′(0) = 0',feedback:'Insulation would eliminate the given outward convection.'},
        {text:'k T′(0) = h(Ts − T∞)',feedback:'The left-face outward normal points along −x. The outward flux is the negative of the signed +x conduction flux.'},
        {text:'T(0) = T∞ at any finite positive h',feedback:'A finite excess is needed to drive the stated outward heat rate.'},
      ],
      hint:'Write the outward normal vector before applying Fourier’s law.',
      solution:[
        {text:'For the left face, the outward normal is opposite the positive coordinate direction.',math:String.raw`q''_{\rm out}=(-k\nabla T)\cdot(-\mathbf e_x)=kT'(0)`},
        {text:'Set this outward flux equal to the convective loss.',math:String.raw`kT'(0)=h(T_s-T_\infty)>0`},
      ],
      check:'Temperature increases as one moves into the solid from its cooled face, consistent with a positive derivative.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A condenser receives saturated vapor at 0.030 kg/s. Vapor enters at 95 °C, condenses completely and exits as liquid at 85 °C. Assume condensation at a constant pressure with saturation temperature 95 °C. Take latent heat 2280 kJ/kg and liquid heat capacity 4.2 kJ/(kg·K). Cooling water gains 12 K, with specific heat 4.18 kJ/(kg·K). Assume steady operation and no external losses, work or appreciable changes in kinetic or potential energy. Find coolant mass flow.',
      label:'Coolant mass flow', unit:'kg/s', value:.03*(2280+42)/(4.18*12), abs:0.001,
      slips:[
        {value:.03*2280/(4.18*12),feedback:'The condensate also cools below saturation before it leaves.'},
        {value:.03*(2280-42)/(4.18*12),feedback:'Subcooling releases additional energy to the coolant. It increases the heat transferred.'},
      ],
      hint:'Add the heat released in each phase of the hot-stream path before balancing the coolant.',
      solution:[
        {text:'Saturated vapor first releases latent heat at 95 °C. The resulting liquid then cools by 10 K. Both heat rates go to the coolant, so a calculation based only on latent heat would underestimate the required flow.',math:String.raw`\dot Q_{\rm latent}=0.030(2280)=68.4\ \mathrm{kW},\quad \dot Q_{\rm liquid}=0.030(4.2)(10)=1.26\ \mathrm{kW}`},
        {text:'Condensation removes the latent heat and subsequent liquid cooling removes another 42 kJ/kg.',math:String.raw`\dot Q=0.030[2280+4.2(95-85)]=69.66\ \mathrm{kW}`},
        {text:'The cooling water gains 50.16 kJ/kg.',math:String.raw`\dot m_c=69.66/[4.18(12)]=1.389\ \mathrm{kg/s}`},
      ],
      check:'At this flow the coolant energy rise exceeds the 68.4 kW latent duty alone by 1.26 kW.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A report describes a passive parallel-flow exchanger with equal inlet positions. The hot stream cools from 120 to 65 °C and the cold stream warms from 30 to 80 °C. Both have positive heat capacity rates. Assume steady single-phase flow, constant positive conductance and no external heat or work. What is the most direct inconsistency?',
      correct:1,
      options:[
        {text:'The cold outlet at 80 °C is below the hot inlet at 120 °C.',feedback:'That ordering is expected in many passive exchangers.'},
        {text:'The cold outlet at 80 °C is above the hot outlet at 65 °C.',feedback:'The positive inlet difference in parallel flow decays toward zero without changing sign.'},
        {text:'The cold stream gains 50 °C while the hot stream drops 55 °C.',feedback:'Different heat capacity rates allow unequal temperature changes at equal heat transfer.'},
        {text:'The exchanger needs a larger UA to achieve the reported outlet pair.',feedback:'Increasing conductance approaches equality in the parallel-flow limit without reversing the sign.'},
      ],
      hint:'Use the sign of the local hot-minus-cold temperature difference along a common flow axis.',
      solution:[
        {text:'In parallel flow the overall balance gives a decaying positive temperature gap for positive heat capacity rates.',math:String.raw`\Delta T_o=\Delta T_i\exp[-UA(1/C_h+1/C_c)]`},
        {text:'The recorded inlet and outlet gaps have opposite signs.',math:String.raw`\Delta T_i=90\ \mathrm K,\qquad\Delta T_o=65-80=-15\ \mathrm K`},
      ],
      check:'Confirm flow directions and sensor labels before using a logarithmic mean. Counterflow pairs the end temperatures differently.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A heated instrument is connected to a cold frame by one ceramic pad plus an unknown interface resistance, in parallel with a metal mounting path of resistance 6.0 K/W. Steady heat flow is 18 W at a measured instrument-to-frame difference of 36 K. The pad alone contributes 1.25 K/W. With no other paths, infer the total additional interface resistance in series with the pad.',
      label:'Interface resistance', unit:'K/W', value:1.75, abs:0.003,
      slips:[
        {value:0.75,feedback:'That subtracts the pad resistance from the combined network value. First remove the bypass heat rate.'},
        {value:3,feedback:'That is the entire pad branch resistance. Subtract the known ceramic contribution.'},
      ],
      hint:'Use the measured temperature difference to compute heat conducted by the metal path.',
      solution:[
        {text:'The mount conducts 36/6 = 6 W. The pad branch carries the other 12 W.',math:String.raw`R_{\rm branch}=36/(18-6)=3.0\ \mathrm{K/W}`},
        {text:'Series resistances along the pad path add.',math:String.raw`R_{\rm interface}=3.0-1.25=1.75\ \mathrm{K/W}`},
      ],
      check:'The two complete path resistances of 3 and 6 K/W have parallel equivalent 2 K/W, reproducing 36 K at 18 W.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A coating and a stagnant external film resist transport of a dilute vapor. The coating is 0.40 mm thick, diffusivity 2.0 × 10⁻⁶ m²/s. The external mass transfer coefficient is 0.010 m/s. The upstream-to-bulk concentration difference is 3.0 mol/m³ over area 0.050 m². Assume steady one-dimensional diffusion, unit partition coefficient and no reaction. Find molar transfer rate.',
      label:'Molar rate', unit:'mmol/s', value:0.5, abs:0.001,
      slips:[
        {value:0.75,feedback:'That neglects the external film resistance. The interface concentration differs from the bulk value.'},
        {value:1.5,feedback:'The coating consumes part of the driving concentration difference. Include its thickness divided by diffusivity.'},
      ],
      hint:'Write the same molar flux through both resistances, then add their concentration drops.',
      solution:[
        {text:'The coating and external film carry the same steady molar flux. With unit partition coefficient there is no concentration jump at the interface. Add the concentration drops across the two regions to eliminate the unknown interface value.',math:String.raw`\Delta c=N_A\frac{\delta}{D}+N_A\frac{1}{k_m}`},
        {text:'The coating and outer film resistances on a concentration basis are 200 and 100 s/m.',math:String.raw`N_A=(3.0)/(0.00040/(2.0\times10^{-6})+1/0.010)=0.010\ \mathrm{mol/(m^2 s)}`},
        {text:'The total rate is the flux multiplied by area.',math:String.raw`\dot n_A=0.010(0.050)=0.00050\ \mathrm{mol/s}=0.50\ \mathrm{mmol/s}`},
      ],
      check:'The coating accounts for a 2 mol/m³ drop and the external film for 1 mol/m³, adding to the stated difference.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A steady plane wall with internal heat generation has computed outward heat fluxes 1.2 and 1.8 kW/m² at the two faces. The integrated source is 3.5 kW per square meter of face area. Every lateral boundary is insulated. Which assessment follows when these values are treated as exact?',
      correct:3,
      options:[
        {text:'Accept the model. The 1.2 and 1.8 kW/m² fluxes both carry heat out.',feedback:'The direction is plausible, but total heat rejection also needs to match the source.'},
        {text:'Accept the model. The 1.8 kW/m² flux exceeds half the 3.5 kW/m² source.',feedback:'A local split condition cannot replace the full energy balance.'},
        {text:'Reject the model. The two outward fluxes give a net loss of 0.6 kW/m².',feedback:'Both reported values already use their respective outward normals. They add in a whole-wall balance.'},
        {text:'Reject the model. The source exceeds the outward heat loss by 0.5 kW/m².',feedback:'The source exceeds total outward flux, leaving a positive residual.'},
      ],
      hint:'Use one control volume around the entire wall. The face signs are already outward.',
      solution:[
        {text:'Every internal face cancels when conservative cell balances are summed.',math:String.raw`q''_{\rm out,tot}=1.2+1.8=3.0\ \mathrm{kW/m^2}`},
        {text:'The source leaves a residual that would correspond to energy storage in a transient model.',math:String.raw`3.5-3.0=+0.5\ \mathrm{kW/m^2}`},
      ],
      check:'Refine or correct the source and boundary equations before using temperatures from the model. A closed global balance alone would still leave local accuracy to verify.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A lumped electronics case has heat capacity 1200 J/K and effective linear conductance 4.0 W/K to 25 °C surroundings. An internal package sends a constant 120 W through a 0.15 K/W junction-to-case resistance into this case. Assume negligible package heat capacity, no other losses and initial case temperature 25 °C. Find the first time after switch-on that the junction reaches 65 °C.',
      label:'Time to junction limit', unit:'s', value:300*Math.log(30/8), abs:0.2,
      slips:[
        {value:300*Math.log(30/12),feedback:'The remaining case temperature gap is measured from its 55 °C equilibrium to the case temperature at the junction limit.'},
        {value:220,feedback:'That linear estimate assumes no heat leaves while the case warms. Include the external conductance.'},
      ],
      hint:'Convert the junction limit to a case temperature, then solve the case energy balance.',
      solution:[
        {text:'The internal steady drop in this negligible-capacity package is 18 K. The case must reach 47 °C. Its equilibrium is 55 °C and time constant 300 s.',math:String.raw`T_c=55-30e^{-t/300}`},
        {text:'At the crossing the remaining case excess relative to equilibrium has magnitude 8 K.',math:String.raw`t=300\ln(30/8)=396.53\ \mathrm s`},
      ],
      check:'The idealized junction initially jumps to 43 °C and approaches 73 °C, so the requested threshold lies between the two.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A fin has constant cross section, negligible tip heat flow and m = 25 m⁻¹. Its base is at 100 °C and air at 20 °C. The measured tip temperature is 60 °C. Infer the effective length under the supplied steady one-dimensional profile.',
      math:String.raw`\frac{T(x)-T_\infty}{T_b-T_\infty}=\frac{\cosh[m(L-x)]}{\cosh(mL)},\qquad x=0\ \text{at base}`,
      label:'Effective length', unit:'mm', value:1000*Math.acosh(2)/25, abs:0.02,
      slips:[
        {value:1000*Math.log(2)/25,feedback:'That is the exponential decay profile of an infinitely long fin. The tip here has zero axial flux.'},
        {value:1000*Math.acosh(100/60)/25,feedback:'Take the ratio of temperature excesses above ambient, rather than raw Celsius readings.'},
      ],
      hint:'Evaluate the supplied profile at x = L. What remains in its numerator?',
      solution:[
        {text:'The measured tip-to-base excess ratio is one half.',math:String.raw`\frac{60-20}{100-20}=\frac1{\cosh(25L)}=0.50`},
        {text:'The positive length requires the positive inverse hyperbolic cosine.',math:String.raw`L=\frac{\ln(2+\sqrt3)}{25}=0.05268\ \mathrm m`},
      ],
      check:'The inferred profile falls monotonically from 100 to 60 °C while its slope reaches zero at the tip.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A natural-convection model for a vertical wall specifies Ra = gβΔTL³/(να) and Nu = CRa¹ᐟ⁴, with constant properties, positive fixed temperature difference and a common range of validity. A second wall has the same width but twice the height. With vertical height as L for both, which scaling follows?',
      correct:1,
      options:[
        {text:'Multiply mean h by 2 and heat rate by 4.',feedback:'Increasing height raises Nu but also increases the length in h = kNu/L.'},
        {text:'Multiply mean h by 2⁻¹ᐟ⁴ and heat rate by 2³ᐟ⁴.',feedback:'The dimensionless coefficient grows with L to the three-quarter power while area grows linearly.'},
        {text:'Multiply mean h by 2³ᐟ⁴ and heat rate by 2⁷ᐟ⁴.',feedback:'This treats the dimensionless Nusselt number itself as h. Divide by the new length.'},
        {text:'Multiply mean h by 1 and heat rate by 2.',feedback:'The stated natural-convection correlation retains a length dependence at fixed properties.'},
      ],
      hint:'Track the power of L through Rayleigh number, Nusselt number, coefficient and area in order.',
      solution:[
        {text:'The model gives Ra proportional to L³. The definition of Nu supplies one inverse power of length in h.',math:String.raw`\bar h=k\,C\,Ra^{1/4}/L\propto L^{-1/4}`},
        {text:'With fixed width and temperature difference, multiply the coefficient by an area proportional to L.',math:String.raw`\dot Q\propto L^{3/4}`},
      ],
      check:'The taller wall transfers more heat in total but less heat per unit area when the given correlation applies to both.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A uniform thermal block is initially at ambient. A 100 W internal heat input starts and stays constant. The initial measured warming rate is 0.25 K/s. At equilibrium the block is 20 K above ambient. For a lumped model with linear heat loss and no other heat path, infer the time constant.',
      label:'Time constant', unit:'s', value:80, abs:0.02,
      slips:[
        {value:400,feedback:'That is the heat capacity in J/K obtained from initial slope. Divide by thermal conductance to obtain seconds.'},
        {value:5,feedback:'That is the conductance in W/K from the equilibrium rise. Combine it with the heat capacity.'},
      ],
      hint:'Use the initial instant to identify heat capacity and the limiting state to identify heat loss.',
      solution:[
        {text:'Initially the thermal loss is zero. At equilibrium it equals the full source.',math:String.raw`C=100/0.25=400\ \mathrm{J/K},\qquad G=100/20=5\ \mathrm{W/K}`},
        {text:'The time constant is the ratio of the two parameters.',math:String.raw`\tau=C/G=80\ \mathrm s`},
      ],
      check:'A first-order rise with this time constant and 20 K final excess has initial slope 20/80 = 0.25 K/s.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A small opaque diffuse gray sensor with emissivity between zero and one, excluding both endpoints, sees only a larger isothermal black enclosure. Assume a transparent gap. Which statement is correct?',
      correct:2,
      options:[
        {text:'The sensor sees the entire enclosure, and the enclosure directs its entire output to the sensor.',feedback:'The concave enclosure can see itself. Reciprocity also accounts for unequal areas.'},
        {text:'The enclosure irradiates the sensor at its blackbody emissive power multiplied by sensor emissivity.',feedback:'The incident irradiation is set by the enclosure. Sensor absorptivity acts after radiation arrives.'},
        {text:'The sensor sees the enclosure with factor one. The reverse factor is sensor area divided by enclosure area.',feedback:'This satisfies area-weighted reciprocity and leaves the remainder for enclosure self-view.'},
        {text:'The sensor receives the enclosure’s blackbody irradiation reduced by the sensor-to-enclosure area ratio.',feedback:'The sensor faces the full enclosing field. The small reverse view controls the fraction leaving the enclosure toward the sensor.'},
      ],
      hint:'Apply reciprocity with the view factor specified from the sensor side.',
      solution:[
        {text:'The sensor view closes on the enclosure. Area weighting fixes the reverse fraction.',math:String.raw`F_{se}=1,\qquad F_{es}=A_s F_{se}/A_e=A_s/A_e`},
        {text:'The remaining enclosure view terminates on the enclosure itself.',math:String.raw`F_{ee}=1-A_s/A_e`},
      ],
      check:'With equal temperatures the net exchange vanishes, even though the two view factors differ.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A thick solid initially at 100 °C is suddenly held at 20 °C on its plane surface. Use a semi-infinite model with diffusivity 4.0 × 10⁻⁶ m²/s. The tabulated similarity value is erf(0.50) = 0.5205. Find the temperature 10 mm below the surface at 25 s.',
      math:String.raw`\frac{T(x,t)-T_s}{T_i-T_s}=\operatorname{erf}\!\left(\frac{x}{2\sqrt{\alpha t}}\right)`,
      label:'Interior temperature', unit:'°C', value:61.64, abs:0.02,
      slips:[
        {value:58.36,feedback:'That uses the complementary fraction in the supplied temperature ratio. Check which temperature is subtracted.'},
        {value:41.64,feedback:'That is the excess above the cooled surface. Add the surface temperature.'},
      ],
      hint:'Evaluate the nondimensional depth before using the tabulated value.',
      solution:[
        {text:'For the stated diffusivity and time the denominator of the similarity coordinate is 20 mm.',math:String.raw`\eta=0.010/(2\sqrt{4.0\times10^{-6}(25)})=0.50`},
        {text:'Recover the local temperature from the normalized excess.',math:String.raw`T=20+(100-20)(0.5205)=61.64^\circ\mathrm C`},
      ],
      check:'At the surface the error function is zero, giving 20 °C. Far inside it approaches one and restores 100 °C.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'Two vertical condenser plates have equal width and identical wall subcooling. A prescribed laminar film model gives local h(x) = Cx⁻¹ᐟ⁴ from the upper edge. One plate is 0.40 m high and removes 6.0 kW. The other is 1.20 m high. Assume the same C and regime throughout and negligible edge effects. Find the second plate’s heat rate.',
      label:'Second heat rate', unit:'kW', value:6*3**.75, abs:0.006,
      slips:[
        {value:18,feedback:'The local coefficient decreases as the film grows. Total heat transfer grows more slowly than height.'},
        {value:6*3**(-.25),feedback:'That ratio describes the average coefficient. The taller plate also has greater area.'},
      ],
      hint:'Integrate the local coefficient from the upper edge to each lower edge.',
      solution:[
        {text:'Width, subcooling and C are shared. The integral of the prescribed local profile is proportional to length to the three-quarter power.',math:String.raw`\dot Q=W\Delta T C\int_0^L x^{-1/4}dx=\tfrac43W\Delta T C L^{3/4}`},
        {text:'Apply the ratio of lengths to this power.',math:String.raw`\dot Q_2=6.0(1.20/0.40)^{3/4}=13.677\ \mathrm{kW}`},
      ],
      check:'The second plate has triple the area but less than triple the duty because the condensate film thickens downstream.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A rectangular plate of constant width is heated uniformly in temperature. The local law Nuₓ = 0.332 Reₓ¹ᐟ² Pr¹ᐟ³ is valid from the leading edge with fixed properties. A report uses h at x = L for the entire exposed face at constant wall excess temperature. What correction is needed?',
      correct:0,
      options:[
        {text:'Double the rate because mean h is twice h at L.',feedback:'The local coefficient falls with x to the negative one-half power. Its integral gives the factor two.'},
        {text:'Halve the rate because the second plate face is shielded.',feedback:'The given rate already uses the intended one-face area. The problem is spatial averaging.'},
        {text:'Keep the rate because the trailing edge has the highest Nusselt number.',feedback:'The conversion from Nuₓ to hₓ divides by x. The trailing edge has the lowest h in this model.'},
        {text:'Multiply the rate by the length because the Nusselt number is dimensionless.',feedback:'The report has already converted to h. Multiplying power by another length changes its units.'},
      ],
      hint:'Recover the x dependence of hₓ before averaging it over a face of constant width.',
      solution:[
        {text:'At fixed properties the local Reynolds number is proportional to x and hₓ = kNuₓ/x.',math:String.raw`h_x=B x^{-1/2}`},
        {text:'Integrate this coefficient along the plate and divide by length.',math:String.raw`\bar h=L^{-1}\int_0^L B x^{-1/2}dx=2B/\sqrt L=2h_L`},
      ],
      check:'The correction assumes the same local laminar law over the whole face. A transition would require a different integral.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A tube is heated uniformly around a 25 mm inner diameter over 1.20 m. The heat flux entering the liquid at the wall is 12 kW/m². Mass flow is 0.040 kg/s and heat capacity is 3.6 kJ/(kg·K). Inlet bulk temperature is 18 °C. The local outlet coefficient is 1500 W/(m²·K). Neglect losses and axial conduction. Find the outlet inner-wall temperature.',
      label:'Outlet wall temperature', unit:'°C', value:18+12000*Math.PI*.025*1.20/(.040*3600)+8, abs:0.01,
      slips:[
        {value:18+12000*Math.PI*.025*1.20/(.040*3600),feedback:'That is the outlet bulk temperature. A positive inward heat flux requires the wall to be warmer.'},
        {value:26,feedback:'That applies the local wall excess to the inlet bulk temperature. Account for all upstream heating.'},
      ],
      hint:'The integrated heat input determines the outlet bulk value. The local flux determines wall excess there.',
      solution:[
        {text:'Heated area equals circumference times length. Divide its total heat by the stream capacity rate.',math:String.raw`T_{b,o}=18+\frac{12000\pi(0.025)(1.20)}{0.040(3600)}=25.854^\circ\mathrm C`},
        {text:'Apply the local outlet convection relation.',math:String.raw`T_{w,o}=T_{b,o}+12000/1500=33.854^\circ\mathrm C`},
      ],
      check:'The interface is 8 K above local bulk. The 7.854 K stream rise has a different origin in the full heated length.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A wetted test plate evaporates 0.025 g/s of water steadily over 0.080 m². The water-vapor mass concentration falls from 0.024 kg/m³ at the surface to 0.009 kg/m³ in the free stream. Use the dilute-film law with mass concentration as the driving variable. Find the effective mass transfer coefficient.',
      label:'Mass transfer coefficient', unit:'m/s', value:.025e-3/(.080*.015), abs:0.00002,
      slips:[
        {value:.025e-3/.015,feedback:'That is the transfer coefficient times area. Use the measured evaporation rate per unit surface area.'},
        {value:.025e-3/(.080*.024),feedback:'The ambient vapor concentration reduces the available driving difference.'},
      ],
      hint:'Compute the mass flux in kg/(m²·s) and divide by the mass concentration difference.',
      solution:[
        {text:'Convert the mass rate to kilograms before distributing over area.',math:String.raw`j=0.025\times10^{-3}/0.080=3.125\times10^{-4}\ \mathrm{kg/(m^2s)}`},
        {text:'Use the difference between surface and bulk concentrations.',math:String.raw`h_m=j/(0.024-0.009)=0.02083\ \mathrm{m/s}`},
      ],
      check:'The units reduce to length per time. A coefficient defined with mass fraction or partial pressure could use a different scale.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A sealed module has a measured steady case temperature of 61.0 °C with bounded error ±1.0 K. The entire source power, indicated as 30.0 W with bounded error ±2.0 W, passes through an internal junction-to-case thermal path. The junction must not exceed 85 °C. Treat the error bounds as simultaneously attainable. Find the largest nonnegative path resistance consistent with guaranteed compliance under this model.',
      label:'Maximum path resistance', unit:'K/W', value:23/32, abs:0.0003,
      slips:[
        {value:0.8,feedback:'That uses nominal temperature and power. The rule must cover both adverse errors.'},
        {value:23/30,feedback:'Include the highest admissible power as well as the hottest admissible case reading.'},
      ],
      hint:'For a positive resistance, decide which extreme of each measured input produces the highest junction temperature.',
      solution:[
        {text:'The maximum case reading is 62 °C and the largest through-path rate is 32 W.',math:String.raw`T_{j,\max}=62+32R_{jc}`},
        {text:'Limit the internal rise to the remaining 23 K margin.',math:String.raw`R_{jc,\max}=(85-62)/32=0.71875\ \mathrm{K/W}`},
      ],
      check:'At that resistance the simultaneous upper extremes reach exactly 85 °C. The result relies on the assumed heat path and bounded data.',
    }},
  ],
} satisfies Assessment
