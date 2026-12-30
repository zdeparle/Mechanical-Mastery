import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Heat and mass transfer · Final B', minutes:160,
  description:'Investigate a network of mixed heat paths, a condensing exchanger and a drying surface. Use energy conservation to challenge model inputs and acceptance claims.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A liquid cools steadily in a tube whose wall stays at 25.0 °C. Its bulk temperature falls from 95.0 to 60.0 °C in the first 3.60 m. Perimeter, heat transfer coefficient and heat capacity rate stay constant along the entire tube. Ignore phase change, axial conduction and other heat paths. How much additional length is needed to reach 40.0 °C?',
      label:'Additional cooling length', unit:'m', value:4.400612716811213, abs:0.004,
      slips:[
        {value:8.000612716811213, feedback:'This is the entire length starting at 95 °C. The first 3.60 m already exists.'},
        {value:2.057142857142857, feedback:'A constant rate of temperature drop per meter would give this length. The wall-to-liquid temperature gap shrinks along the cooling path.'},
        {value:3.6, feedback:'Another identical length halves the remaining gap from 35 to 17.5 K. That leaves the stream at 42.5 °C.'},
      ],
      hint:'Use the measured section to identify the fraction of the temperature gap remaining after 3.60 m. Start the extension with the gap at 60 °C.',
      solution:[
        {text:'At a fixed wall temperature the bulk gap decays exponentially. Use the first section to identify the rate per unit length k.', math:'e^{-3.60k}=\\frac{60-25}{95-25}=\\frac12,\\qquad k=\\frac{\\ln 2}{3.60}\\ \\mathrm{m^{-1}}'},
        {text:'The extension must reduce the remaining 35 K to 15 K. Use its own inlet condition when solving for length.', math:'e^{-kL}=\\frac{15}{35},\\qquad L=3.60\\frac{\\ln(35/15)}{\\ln2}\\approx4.401\\ \\mathrm m'},
      ],
      check:'The extension must remove slightly more than half the remaining gap. A length just over 3.60 m is consistent with that requirement.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A vertical wall is cooler than an air stream flowing parallel to it. Density increases on cooling, and the magnitude of the Richardson number is near one for either flow direction at the same speed. What can be inferred about upward flow and downward flow before choosing a mixed convection correlation?',
      correct:0,
      options:[
        {text:'Upward flow opposes buoyancy. The heat rate need not vanish.',feedback:'The denser air next to the wall tends to descend. Opposing motion alters the boundary layer without imposing zero heat flux.'},
        {text:'Upward flow opposes buoyancy. The heat rate must vanish at unit magnitude of Ri.',feedback:'A ratio of momentum scales gives no cancellation rule for heat flux. Even a stagnant layer can conduct heat.'},
        {text:'Downward flow opposes buoyancy. The heat rate need not vanish.',feedback:'Cooling makes the near-wall air denser. Its natural direction is downward, so a downward stream assists it.'},
        {text:'Neither direction matters. Equal speed fixes the same heat rate in both cases.',feedback:'Equal speed gives equal Reynolds number, but the buoyant acceleration relative to the imposed flow changes sign.'},
      ],
      hint:'Follow a small parcel cooled at the wall. Then separate the comparison of momentum scales from any conclusion about the temperature gradient.',
      solution:[
        {text:'At the same pressure, cooled air is denser than the outer stream. Its buoyant motion is downward, assisting downward flow and opposing upward flow.'},
        {text:'A Richardson number of order one calls for both effects in the momentum balance. It cannot determine the wall temperature gradient, which sets the heat flux.',math:String.raw`|Ri|=\frac{|Gr|}{Re^2}\sim 1,\qquad q''_w=-k\left.\frac{\partial T}{\partial n}\right|_w`},
      ],
      check:'A wall-normal temperature gradient can persist even where streamwise velocity is zero. Flow reversal alone supplies no numerical heat rate.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A simulated heater keeps one large plate at 550 K opposite a second plate at 350 K. The surfaces are opaque, diffuse and gray, with unit mutual view factor. The cooler plate has emissivity 0.40. Changing the hot face coating raises its emissivity from 0.50 to 0.80. A reservoir holds the cooler plate at 350 K. Radiation across the gap is the only loss from the heated plate. Find the signed change in heater power per unit area of the hot face, new minus original. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴).',
      math:'q\'\'=\\frac{\\sigma(T_h^4-T_c^4)}{1/\\epsilon_h+1/\\epsilon_c-1}',
      label:'Change in heater flux', unit:'W/m²', value:337.9909090909091, abs:0.2,
      slips:[
        {value:1577.290909090909, feedback:'That is the new total flux. The heater was already supplying power before the coating changed.'},
        {value:-337.9909090909091, feedback:'This subtracts in the reverse order. Increasing the hot emissivity reduces the exchange resistance, so maintaining 550 K requires more heat.'},
        {value:1301.265, feedback:'Multiplying just by the hot emissivity change assumes a black opposing surface. The cooler plate reflects part of the radiation.'},
      ],
      hint:'The numerator remains fixed. Compute both exchange denominators before subtracting the two heater loads.',
      solution:[
        {text:'At steady temperature the heater replaces the net energy radiated away. The common black-surface flux difference is', math:'\\sigma(550^4-350^4)=4337.55\\ \\mathrm{W/m^2}'},
        {text:'The cooler surface contributes the same resistance in both cases. Its emissivity enters through the reciprocal.', math:'D_{\\rm old}=2+2.5-1=3.50,\\qquad D_{\\rm new}=1.25+2.5-1=2.75'},
        {text:'Subtract the original demand from the revised demand.', math:'\\Delta q\'\'=4337.55\\left(\\frac1{2.75}-\\frac1{3.50}\\right)\\approx+337.99\\ \\mathrm{W/m^2}'},
      ],
      check:'The two heating fluxes are 1239.30 and 1577.29 W/m². Both are below the black-surface exchange at these temperatures.',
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
        {text:'The positive length requires the positive inverse hyperbolic cosine.',math:String.raw`L=\frac{\ln(2+\sqrt3)}{25}\ \mathrm m\approx52.678\ \mathrm{mm}`},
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
      prompt:'A uniform semi-infinite solid starts at 23.0 °C. At time zero its plane surface rises abruptly to a constant unknown temperature. A probe 18.0 mm below that face reads 38.0 °C after 36.0 s. Assume one-dimensional conduction, diffusivity 4.00 × 10⁻⁶ m²/s and no internal heating or probe lag. Infer the imposed surface temperature. Use erf(0.75) = 0.711156.',
      math:'\\frac{T(x,t)-T_s}{T_i-T_s}=\\operatorname{erf}\\!\\left(\\frac{x}{2\\sqrt{\\alpha t}}\\right)',
      label:'Surface temperature', unit:'°C', value:74.93114622425946, abs:0.02,
      slips:[
        {value:44.092418541079596, feedback:'The error function measures remaining distance to the new surface temperature. The rise from the initial state uses its complement.'},
        {value:27.33266, feedback:'This attenuates the already measured rise a second time. Inverting the response requires a larger surface rise.'},
        {value:38, feedback:'The probe is inside the material. A finite diffusion time separates its reading from the sudden boundary change.'},
      ],
      hint:'Write the probe rise above 23 °C as a fraction of the unknown surface rise. Which fraction tends to zero very deep in the solid?',
      solution:[
        {text:'Use depth in meters. The penetration scale is 24 mm, placing this probe at the tabulated argument.', math:'\\frac{0.018}{2\\sqrt{4.00\\times10^{-6}(36)}}=0.75'},
        {text:'Subtract the supplied ratio from one. The probe has covered only part of the imposed step.', math:'\\frac{T(x,t)-T_i}{T_s-T_i}=1-0.711156=0.288844'},
        {text:'A 15 K probe rise requires a larger surface change.', math:'T_s=23+\\frac{38-23}{0.288844}\\approx74.93\\ ^\\circ\\mathrm C'},
      ],
      check:'The surface must be hotter than 38 °C. Using the recovered value in the original ratio gives approximately 0.711156.',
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
      prompt:'A 1.20 m tube of inner diameter 25 mm heats a steady liquid stream. The inner wall supplies 12 kW/m² uniformly. Mass flow is 0.040 kg/s and specific heat is 3.6 kJ/(kg·K). Inlet bulk temperature is 18 °C. The local outlet coefficient is 1500 W/(m²·K). Neglect losses and axial conduction. Find the outlet inner-wall temperature.',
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
      label:'Maximum path resistance', unit:'K/W', value:23/32, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Even the hottest allowed case and highest allowed power leave thermal margin. Raise the resistance until that combination reaches the junction limit.",
        above:"The junction could run too hot. Test the highest allowed power and case temperature together before dividing the available temperature rise by power."
      },
      slips:[
        {value:0.8,feedback:'That uses nominal temperature and power. The rule must cover both adverse errors.'},
        {value:23/30,feedback:'Include the highest admissible power as well as the hottest admissible case reading.'},
      ],
      hint:'For a positive resistance, decide which extreme of each measured input produces the highest junction temperature.',
      solution:[
        {text:'The maximum case reading is 62 °C and the largest through-path rate is 32 W.',math:String.raw`T_{j,\max}=62+32R_{jc}`},
        {text:'Limit the internal rise to the remaining 23 K margin.',math:String.raw`R_{jc,\max}=(85-62)/32=0.71875\ \mathrm{K/W}`},
      ],
      check:'At 0.71875 K/W the simultaneous upper extremes reach exactly 85 °C. A reported approximation of 0.719 K/W would put the modeled junction at 85.008 °C. Use the unrounded bound to judge a proposed setting.',
    }},
  ],
} satisfies Assessment
