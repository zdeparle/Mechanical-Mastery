import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Heat and mass transfer · Final A', minutes:160,
  description:'Compare heat and mass transport across films, walls and flowing streams. Check phase-change limits and test a proposed thermal enclosure at its worst specified condition.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A long circular tube contains hydrodynamically and thermally fully developed laminar flow with constant properties. Heat flux into the fluid is uniform along the wall and positive. Neglect axial conduction, viscous dissipation and heat loss. What happens to bulk temperature and the wall-to-bulk temperature difference downstream?',
      correct:3,
      options:[
        {text:'Both remain constant because the flow is fully developed.',feedback:'Constant shape of a normalized temperature profile still allows a rising temperature level.'},
        {text:'Bulk temperature rises while the wall remains at a fixed temperature.',feedback:'The prescribed boundary is uniform positive heat flux. A fixed wall temperature would generally produce a changing heat flux.'},
        {text:'The wall-to-bulk difference grows without bound as the heated length increases.',feedback:'The fully developed coefficient and imposed heat flux are constant, fixing the difference.'},
        {text:'Bulk temperature rises linearly and the wall-to-bulk difference stays fixed.',feedback:'Constant heat addition per length gives a constant bulk slope, and constant h relates the fixed flux to the temperature difference.'},
      ],
      hint:'Apply an energy balance to a slice and then use the local heat flux law separately.',
      solution:[
        {text:'The wall supplies the same power per unit tube length everywhere.',math:String.raw`\frac{dT_b}{dx}=\frac{q''P}{\dot m c_p}`},
        {text:'The fully developed constant-property model gives constant h under this wall condition.',math:String.raw`T_w-T_b=q''/h`},
      ],
      check:'The wall temperature rises at the same rate as the bulk temperature. Holding it constant would change the physical boundary condition.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A heated vertical panel is in a parallel stream of speed V. Use the stated mixed-convection screening parameter. Take β = 0.0032 K⁻¹, panel excess 30 K, vertical length 0.60 m and g = 9.81 m/s². Find the lowest speed that makes Ri no greater than 0.10.',
      math:String.raw`Ri=\frac{g\beta |T_s-T_\infty|L}{V^2}`,
      label:'Threshold speed', unit:'m/s', value:Math.sqrt(9.81*.0032*30*.60/.10), abs:0.003,
      slips:[
        {value:9.81*.0032*30*.6/.10,feedback:'That quantity is the square of speed. Take the positive square root.'},
        {value:Math.sqrt(9.81*.0032*30*.6),feedback:'That speed produces Ri = 1. The specified ratio is ten times smaller.'},
      ],
      hint:'Isolate the square of the stream speed. Compare the direction of the inequality as speed grows.',
      solution:[
        {text:'The buoyancy velocity scale squared is fixed by the panel and thermal conditions.',math:String.raw`g\beta\Delta T L=0.565056\ \mathrm{m^2/s^2}`},
        {text:'For positive speed Ri falls monotonically as V grows.',math:String.raw`V_{\min}=\sqrt{0.565056/0.10}=2.377\ \mathrm{m/s}`},
      ],
      check:'Doubling speed at the threshold would reduce Ri to 0.025. This screen classifies the regime without quantifying the error of a particular correlation.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A resistive strip 0.20 m long has uniform cross-sectional area 40 mm². Its volumetric heat generation varies along length as shown, with x in meters measured from one end. During a transient trial the measured total heat leaving all surfaces is 36 W. Find the signed rate of increase of stored thermal energy. Ignore mechanical work and other inputs.',
      math:String.raw`\dot q'''(x)=4.0\times10^6(1+x/0.20)\ \mathrm{W/m^3}`,
      label:'Storage rate', unit:'W', value:12, abs:0.01,
      slips:[
        {value:48,feedback:'That is the internally generated power. The surfaces are losing energy at the same time.'},
        {value:-4,feedback:'The left-end source strength alone underestimates the length average. Integrate the profile.'},
      ],
      hint:'Integrate the distributed source over the strip volume before balancing thermal energy.',
      solution:[
        {text:'The linear source rises from 4 to 8 MW/m³. Its volume average is 6 MW/m³.',math:String.raw`\dot Q_g=40\times10^{-6}\int_0^{0.20}\dot q'''(x)\,dx=48\ \mathrm W`},
        {text:'Subtract the complete outward loss.',math:String.raw`dU/dt=48-36=+12\ \mathrm W`},
      ],
      check:'Energy is accumulating even though heat leaves the strip. The incoming generation exceeds the outgoing rate.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A three-surface radiative enclosure contains a flat emitter 1 of area 0.30 m² and a flat receiver 2 of area 0.50 m². Surface 3 closes the enclosure. From surface 1 the view factor to 3 is 0.40. Assume diffuse exchange and no intervening obstruction. Find the fraction of radiation leaving 2 directly toward 3.',
      label:'View factor from 2 to 3', unit:'', value:0.64, abs:0.001,
      slips:[
        {value:0.36,feedback:'That is F₂₁. The question asks for the remaining view from 2 toward 3.'},
        {value:0.4,feedback:'Reciprocal views of two surfaces of unequal area generally differ. Use the area-weighted identity.'},
      ],
      hint:'Close the first surface’s view-factor row, then apply reciprocity to obtain the missing term in the second row.',
      solution:[
        {text:'The plane surfaces have zero self-view. Surface 1 sees surface 2 with fraction 0.60.',math:String.raw`F_{21}=(A_1/A_2)F_{12}=(0.30/0.50)(0.60)=0.36`},
        {text:'The unassigned view from 2 belongs to the third surface.',math:String.raw`F_{23}=1-F_{21}-F_{22}=0.64`},
      ],
      check:'The exchanged geometric factors agree in both directions, 0.30(0.60) = 0.50(0.36) = 0.18 m².',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'An idealized boiling curve plots heat flux removed by liquid against wall superheat. A prescribed heat input intersects a segment where removal decreases as wall temperature increases. The wall has positive heat capacity, no other heat path and constant input power. How does the model respond to a small positive wall-temperature disturbance?',
      correct:1,
      options:[
        {text:'It returns because a hotter wall always transfers more heat.',feedback:'The problem specifies a local decrease in removal at higher superheat.'},
        {text:'The wall heats further because removal falls below the unchanged input.',feedback:'The heat imbalance reinforces the disturbance on this negative-slope segment.'},
        {text:'The temperature disturbance persists unchanged because the original powers matched.',feedback:'Power balance held at the original temperature. The perturbed removal has changed.'},
        {text:'The input power automatically falls to maintain temperature.',feedback:'The heating condition is fixed input power, with no temperature regulator in the model.'},
      ],
      hint:'Compare heat in and heat out immediately after the positive perturbation.',
      solution:[
        {text:'Write wall energy storage and linearize at the equilibrium temperature.',math:String.raw`C_w\dot T=P-Q(T),\qquad C_w\delta\dot T=-Q'(T_e)\delta T`},
        {text:'For a negative removal slope the coefficient of the perturbation is positive.',math:String.raw`-Q'(T_e)/C_w>0`},
      ],
      check:'This local result depends on the fixed-power boundary. A prescribed-temperature experiment imposes a different condition.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Heat can pass between two isothermal nodes through two separate paths. The first has a contact resistance 0.40 K/W in series with a solid resistance 1.60 K/W. The second has resistance 3.0 K/W. A shared upstream interface adds 0.25 K/W before the flow divides. Total heat rate is 24 W. Find the temperature difference from before the shared interface to the common cold node.',
      label:'Temperature drop', unit:'ΔK', value:34.8, abs:0.02,
      slips:[
        {value:28.8,feedback:'That is the drop across the parallel section. The full heat rate first crosses the shared interface.'},
        {value:126,feedback:'The two branches carry different portions of the heat. Combine their conductances in parallel.'},
      ],
      hint:'Find the temperature drop common to the two branches and add the drop across the upstream element.',
      solution:[
        {text:'The first path totals 2 K/W. Combining the two parallel paths gives 1.2 K/W.',math:String.raw`R_{\parallel}=\left(\frac1{0.40+1.60}+\frac1{3.0}\right)^{-1}=1.20\ \mathrm{K/W}`},
        {text:'The upstream interface contributes its full series resistance.',math:String.raw`\Delta T=24(0.25+1.20)=34.8\ \mathrm K`},
      ],
      check:'The branch rates are 14.4 and 9.6 W. Their sum recovers the specified total.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A steady single-pass counterflow exchanger cools a hot stream from 150 to 90 °C while heating a cold stream from 30 to 110 °C. The hot stream capacity rate is 1.60 kW/K. Assume no heat loss, constant overall conductance and no phase change. Determine UA in W/K.',
      label:'Overall conductance', unit:'W/K', value:96000*Math.log(60/40)/20, abs:0.7,
      slips:[
        {value:1920,feedback:'An arithmetic mean of end differences is close here. Use the logarithmic mean for the distributed temperature driving force.'},
        {value:96000/120,feedback:'The hot and cold inlets are at opposite ends. Pair temperatures at each physical end.'},
      ],
      hint:'Sketch counterflow arrows and list the two temperatures at each end before computing a mean.',
      solution:[
        {text:'The duty is 1.60(150 − 90) = 96 kW. The paired gaps are 40 and 60 K, both positive.',math:String.raw`\Delta T_{\rm lm}=(60-40)/\ln(60/40)=49.326\ \mathrm K`},
        {text:'Divide duty by the logarithmic mean difference.',math:String.raw`UA=96000/\Delta T_{\rm lm}=1946.2\ \mathrm{W/K}`},
      ],
      check:'The cold outlet exceeds the hot outlet but stays below the hot inlet. The two streams maintain positive local driving differences in counterflow.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A steady one-dimensional finite-volume model has no internal heat generation. Adjacent control volumes share a face between two solids of different conductivity. Their center-to-face distances are d₁ and d₂ and the common area is A. Assume perfect contact. Which face law conserves heat and represents the two half-cell resistances?',
      correct:2,
      options:[
        {text:'Use the arithmetic mean of conductivity times A divided by d₁ + d₂ for every interface.',feedback:'That does not in general reproduce the temperature drops of dissimilar layers in series.'},
        {text:'Let each cell conduct across the full distance using its own conductivity.',feedback:'Two different rates at one face violate local conservation without an interfacial source.'},
        {text:'Use A divided by (d₁/k₁ + d₂/k₂) as the conductance and apply the rate with opposite signs.',feedback:'The same heat crosses both half cells in series.'},
        {text:'Use the larger conductivity alone so that the finer cell controls the rate.',feedback:'A low-conductivity region can dominate the resistance even when its thickness is small.'},
      ],
      hint:'Introduce an unknown face temperature and demand one common rate through the two half cells.',
      solution:[
        {text:'The two temperature drops add and both have the same rate.',math:String.raw`T_1-T_2=\dot Q[d_1/(k_1 A)+d_2/(k_2 A)]`},
        {text:'Eliminate the face temperature and apply equal and opposite source contributions to the adjacent cells.',math:String.raw`G_f=A/(d_1/k_1+d_2/k_2)`},
      ],
      check:'When the conductivities match, this reduces to kA/(d₁ + d₂) as for a homogeneous material.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'At one location the molar concentration of vapor A is 0.80 mol/m³. It decreases along +x at 120 mol/m⁴. The molar-average mixture velocity is +0.0060 m/s. Take a constant binary diffusivity of 2.0 × 10⁻⁵ m²/s and constant total molar concentration. Find the total signed molar flux of A in the laboratory frame.',
      math:String.raw`N_A=c_A v_m-D_{AB}\,dc_A/dx`,
      label:'Total molar flux', unit:'mol/(m²·s)', value:0.0072, abs:0.000003,
      slips:[
        {value:0.0024,feedback:'That is only the diffusive flux relative to the molar-average velocity. Include the mixture motion.'},
        {value:0.0048,feedback:'That includes only convection. A falling concentration produces positive diffusive flux here.'},
      ],
      hint:'Distinguish movement relative to the mixture from transport by the mixture itself.',
      solution:[
        {text:'The signed concentration gradient is negative. Both contributions therefore point along +x.',math:String.raw`J_A=-(2\times10^{-5})(-120)=0.00240\ \mathrm{mol/(m^2s)}`},
        {text:'Add the bulk contribution on the same molar basis.',math:String.raw`N_A=0.80(0.0060)+0.00240=0.00720\ \mathrm{mol/(m^2s)}`},
      ],
      check:'If the mixture velocity vanished while this gradient persisted, the diffusive contribution would remain.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'An enclosure model rejects heat to cooler air by convection and to cooler walls by thermal radiation. An internal source dissipates fixed power. Both external paths are active and independent of case temperature except through their temperature driving terms. A prototype passes a case-temperature limit, but the specified limit is on the source junction. What evidence is needed to infer junction compliance from that case reading?',
      correct:0,
      options:[
        {text:'A bound on the source-to-case temperature drop under the test load, combined with the measured case temperature and error bounds',feedback:'An internal resistance can place the junction above the case even at steady state.'},
        {text:'Only the larger of the external convection and radiation rates',feedback:'Those rates describe heat rejection from the case. They leave the internal temperature drop undetermined.'},
        {text:'Only the ambient air temperature and case color',feedback:'The internal thermal path and heat rate also affect junction temperature.'},
        {text:'The arithmetic mean of air and wall temperatures',feedback:'That average represents neither a measured junction temperature nor a bound on its internal rise.'},
      ],
      hint:'Locate the measured temperature and the required temperature on the thermal path.',
      solution:[
        {text:'If all source heat crosses a resistance R to the measured case point, the steady drop is PR.',math:String.raw`T_j=T_c+P R_{jc}`},
        {text:'For nonnegative bounded inputs a conservative upper check uses their joint admissible maximum or valid individual upper bounds.',math:String.raw`T_j\le T_{c,\max}+P_{\max}R_{jc,\max}`},
      ],
      check:'A separate junction measurement can test whether the assumed path and case location represent the actual component.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A finned plate has an available front area of 0.025 m² before fins are attached. Each of ten fins replaces a footprint of 0.00030 m² and adds 0.0060 m² of exposed fin area at efficiency 0.75. Use h = 30 W/(m²·K) over all exposed surfaces and a uniform base temperature 40 K above the air. Find the net increase in convection relative to the bare front plate. Ignore all other faces.',
      label:'Extra heat rejection', unit:'W', value:50.4, abs:0.02,
      slips:[
        {value:54,feedback:'That counts the fins alone. They replace part of the bare plate that was already transferring heat.'},
        {value:80.4,feedback:'That is the full rate after adding fins. The question asks for the increase over the bare plate.'},
      ],
      hint:'For every fin subtract the old convection from the base area it covers.',
      solution:[
        {text:'The effective new surface associated with a fin is efficiency times exposed area. Deduct the lost base area.',math:String.raw`\Delta A_{\rm eff}=10[0.75(0.0060)-0.00030]=0.042\ \mathrm{m^2}`},
        {text:'At common h and base excess temperature, multiply by hΔT.',math:String.raw`\Delta\dot Q=30(40)(0.042)=50.4\ \mathrm W`},
      ],
      check:'The bare front rejects 30 W. The uncovered base plus ten fins rejects 80.4 W.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A tube traverse splits the area into equal halves. The hot core moves at twice the mean speed of the cooler outer half. Treat each half as uniform, with the same density and heat capacity. Which statement about bulk temperature is correct?',
      correct:1,
      options:[
        {text:'It is the arithmetic average because the areas are equal.',feedback:'Energy transport also depends on the velocity through each area.'},
        {text:'It is two parts core temperature to one part outer temperature because the core transports twice the mass.',feedback:'For fixed specific heat the enthalpy rate weights each temperature by mass flow.'},
        {text:'It gives four times the weight to the core because energy flux uses speed squared.',feedback:'The bulk temperature represents transported sensible enthalpy. Speed enters through mass flux once.'},
        {text:'It is the outer temperature because heat crosses the wall there.',feedback:'The wall driving temperature and the mixed outlet temperature answer different questions.'},
      ],
      hint:'Consider an insulated mixing chamber downstream that brings the two halves to one temperature.',
      solution:[
        {text:'The core mass rate is double the outer mass rate under the stated geometry and density.',math:String.raw`\dot m_c/\dot m_o=2`},
        {text:'A sensible enthalpy balance gives the bulk temperature.',math:String.raw`T_b=(2T_c+T_o)/3`},
      ],
      check:'The bulk value lies closer to the hotter, faster core than the equal-area average.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A lumped component has heat capacity 1800 J/K and begins at a uniform 60 °C. The surroundings remain at 20 °C. In a passive cooldown with constant conductance G, it reaches 35 °C after 90 s. Estimate G, ignoring all other thermal loads.',
      label:'Overall conductance', unit:'W/K', value:20*Math.log(40/15), abs:0.02,
      slips:[
        {value:20,feedback:'That assigns the elapsed time as the time constant. The remaining excess fraction is 15/40.'},
        {value:20*Math.log(60/35),feedback:'Subtract ambient temperature before forming the transient ratio.'},
      ],
      hint:'Fit the exponential decay of temperature excess, using the time constant C/G.',
      solution:[
        {text:'The temperature excess falls from 40 to 15 K.',math:String.raw`15/40=\exp[-90G/1800]`},
        {text:'Take logarithms and retain a positive conductance.',math:String.raw`G=(1800/90)\ln(40/15)=19.617\ \mathrm{W/K}`},
      ],
      check:'The inferred time constant is about 91.76 s. After 90 s the remaining excess is just above 1/e of its initial value.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A diffuse opaque gray surface at 400 K receives uniform irradiation of 1000 W/m². The emissivity and absorptivity are both 0.60. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Find the total outgoing radiative flux, including reflection.',
      label:'Radiosity', unit:'W/m²', value:1270.912, abs:0.2,
      slips:[
        {value:870.912,feedback:'That is emission alone. The opaque surface also reflects the unabsorbed share of the irradiation.'},
        {value:270.912,feedback:'That is the net outward exchange after subtracting incoming irradiation. Report total outgoing flux.'},
      ],
      hint:'Separate what the surface emits from what it reflects.',
      solution:[
        {text:'For an opaque surface the reflected fraction is 1 − α.',math:String.raw`J=\epsilon\sigma T^4+(1-\alpha)G`},
        {text:'The emitted and reflected contributions both leave the surface.',math:String.raw`J=0.60(5.67\times10^{-8})(400)^4+0.40(1000)=1270.912\ \mathrm{W/m^2}`},
      ],
      check:'The net outward exchange is 270.912 W/m². It also equals emission minus absorbed irradiation.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'The same semi-infinite solid initially at a uniform temperature experiences the same sudden constant surface temperature in two trials. A specified temperature fraction occurs 3 mm below the face at 5 s in the first trial. At what time will the same fraction occur 9 mm below the face? Assume constant diffusivity and an effectively deep solid.',
      correct:2,
      options:[
        {text:'15 s because the depth triples',feedback:'Diffusion length grows with the square root of time.'},
        {text:'5/9 s because the deeper point has a larger temperature gradient',feedback:'The deeper point takes longer to reach the same nontrivial temperature fraction.'},
        {text:'45 s because the depth ratio must equal the square root of the time ratio',feedback:'Matching the similarity coordinate requires nine times the original time.'},
        {text:'The time cannot be determined without the numerical diffusivity.',feedback:'The common diffusivity cancels on comparing equal similarity coordinates.'},
      ],
      hint:'Hold the similarity variable fixed when comparing the two depths.',
      solution:[
        {text:'The temperature fraction is a monotone function of x divided by twice the diffusion length.',math:String.raw`x_1/(2\sqrt{\alpha t_1})=x_2/(2\sqrt{\alpha t_2})`},
        {text:'Solve for time after squaring the depth ratio.',math:String.raw`t_2=5(9/3)^2=45\ \mathrm s`},
      ],
      check:'This scaling depends on the same material and boundary history. A nearby rear boundary would introduce another length scale.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A steady low-pressure boiler receives liquid 15 K below saturation. The stream leaves as a saturated mixture with vapor mass fraction 0.65 at the same pressure. Flow is 0.080 kg/s. Use liquid specific heat 4.2 kJ/(kg·K) and latent heat 2200 kJ/kg, ignoring losses and kinetic energy changes. Find the heat rate delivered to the stream.',
      label:'Heat rate', unit:'kW', value:119.44, abs:0.03,
      slips:[
        {value:114.4,feedback:'That is the latent contribution only. Heat all inlet liquid to saturation first.'},
        {value:181.04,feedback:'That includes full vaporization. Only 65% of the mass leaves as vapor.'},
      ],
      hint:'Split the path into warming all the liquid and evaporating the specified mass fraction.',
      solution:[
        {text:'The sensible rise is 63 kJ/kg. The latent contribution is 0.65 times the full latent heat.',math:String.raw`\Delta h=4.2(15)+0.65(2200)=1493\ \mathrm{kJ/kg}`},
        {text:'Multiply the specific enthalpy gain by mass flow.',math:String.raw`\dot Q=0.080(1493)=119.44\ \mathrm{kW}`},
      ],
      check:'The result lies between the all-liquid saturation duty of 5.04 kW and full vaporization duty of 181.04 kW.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A plate correlation prescribes a constant-temperature laminar boundary layer with local coefficient proportional to x⁻¹ᐟ². Two equal streamwise strips span 0 to L/2 and L/2 to L from the leading edge. Width and temperature excess are uniform. Which strip removes more heat?',
      correct:0,
      options:[
        {text:'The upstream strip removes about 71% of the total.',feedback:'The integral from zero to half-length scales with the square root of half-length.'},
        {text:'The downstream strip removes about 71% of the total.',feedback:'The growing thermal boundary layer reduces the local coefficient downstream.'},
        {text:'Each strip removes half because the areas match.',feedback:'The local coefficient differs throughout the two equal-area strips.'},
        {text:'The upstream strip removes all heat because the correlation diverges at zero.',feedback:'The leading-edge divergence is integrable. The downstream region still has finite positive transfer.'},
      ],
      hint:'Use an integral for each strip rather than comparing h at a single endpoint.',
      solution:[
        {text:'The total power from the beginning through any station X is proportional to √X.',math:String.raw`\dot Q(0,X)\propto\int_0^Xx^{-1/2}\,dx=2\sqrt X`},
        {text:'Compare the half-plate integral with the total.',math:String.raw`\dot Q(0,L/2)/\dot Q(0,L)=1/\sqrt2\approx0.707`},
      ],
      check:'The downstream half still carries about 29% of the heat. The result depends on the prescribed local coefficient law.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A vertical isothermal test plate in still fluid is 0.40 m high and 0.30 m wide with one exposed face 20 K above the fluid. Use Ra based on full height equal to 6.25 × 10⁸, k = 0.028 W/(m·K) and the given applicable mean correlation. Neglect radiation. Find the heat removed by natural convection.',
      math:String.raw`\overline{Nu}_L=0.59Ra_L^{1/4}`,
      label:'Natural convection rate', unit:'W', value:.59*(6.25e8)**.25*.028/.40*.4*.3*20, abs:0.008,
      slips:[
        {value:.59*(6.25e8)**.25*.028/.40,feedback:'That is the mean coefficient. Multiply by exposed area and temperature difference.'},
        {value:.59*(6.25e8)**.25*.028/.40*.4*.3*40,feedback:'The stated test exposes only one plate face.'},
      ],
      hint:'Convert the mean dimensionless coefficient to h using the same length that defines Rayleigh number.',
      solution:[
        {text:'The mean correlation gives a dimensionless result.',math:String.raw`\overline{Nu}_L=0.59(6.25\times10^8)^{1/4}=93.29`},
        {text:'Use vertical length to find h and the face area to recover the rate.',math:String.raw`\dot Q=\overline{Nu}_L\frac{0.028}{0.40}(0.40)(0.30)(20)=15.67\ \mathrm W`},
      ],
      check:'The implied coefficient is about 6.53 W/(m²·K). Using plate width for L with the same Rayleigh number would mix length conventions.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'An ideal counterflow heat exchanger has equal hot and cold capacity rates of 2.0 kW/K. The two inlet temperatures are 115 and 25 °C. Installed UA is 3.0 kW/K. Ignore external losses and take properties constant. Using the equal-capacity effectiveness limit, find cold outlet temperature.',
      math:String.raw`\epsilon=\frac{NTU}{1+NTU},\qquad NTU=UA/C_{\min}`,
      label:'Cold outlet', unit:'°C', value:79, abs:0.02,
      slips:[
        {value:54,feedback:'That is the cold-stream temperature rise. Add the inlet temperature.'},
        {value:61,feedback:'That is the hot outlet. The cold stream warms from 25 °C.'},
      ],
      hint:'Determine the fraction of the maximum possible heat transfer before computing the cold-stream temperature change.',
      solution:[
        {text:'NTU is 1.5, so the effectiveness equals 0.60. With equal capacity rates both temperature changes have equal magnitude.',math:String.raw`\dot Q=0.60(2.0)(115-25)=108\ \mathrm{kW}`},
        {text:'Use the cold-side energy balance.',math:String.raw`T_{c,o}=25+108/2.0=79^\circ\mathrm C`},
      ],
      check:'The hot outlet is 61 °C. Both counterflow end differences are 36 K, independently giving 3.0(36) = 108 kW.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An electronics case with exposed area 0.12 m² rejects 40 W at steady state to air and large surrounding surfaces, both at 300 K. Junction-to-case resistance is 0.50 K/W for all 40 W. The junction limit is 350 K. The case is isothermal and coated with emissivity 0.75. Assume view factor one, σ = 5.67 × 10⁻⁸ W/(m²·K⁴) and a uniform convection coefficient. Find the minimum coefficient meeting the limit.',
      label:'Minimum coefficient', unit:'W/(m²·K)', value:(40/.12-.75*5.67e-8*(330**4-300**4))/30, abs:0.005,
      slips:[
        {value:40/.12/30,feedback:'Radiation rejects part of the heat in parallel with convection.'},
        {value:(40/.12-.75*5.67e-8*(350**4-300**4))/50,feedback:'The radiating and convecting surface runs cooler than the junction. Include the internal resistance first.'},
      ],
      hint:'Convert the junction limit into a case limit before evaluating external heat rejection.',
      solution:[
        {text:'The case can reach at most 330 K because the internal path adds 20 K. Its radiative flux at that limit is fixed.',math:String.raw`q''_r=0.75\sigma(330^4-300^4)=159.86\ \mathrm{W/m^2}`},
        {text:'External rejection rises with case temperature. At the minimum h, rejection just equals the source at the limiting case temperature.',math:String.raw`h_{\min}=\frac{40/0.12-q''_r}{330-300}=5.782\ \mathrm{W/(m^2 K)}`},
      ],
      check:'At the limit the surface radiates about 19.2 W. Convection must reject the remaining 20.8 W.',
    }},
  ],
} satisfies Assessment
