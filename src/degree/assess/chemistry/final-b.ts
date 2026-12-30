import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Chemistry for engineers · Final B', minutes:160,
  description:'State the material balance and the reference state before using a logarithm. Use only the supplied data and idealizations. The material comparisons are analytical exercises under stated constraints.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A sealed binary liquid solution warms without evaporation, reaction or phase separation. Its volume rises by 2%, while the solute and solvent masses are unchanged. Which pair of changes follows from the definitions of molarity and molality?',
      correct:3,
      options:[
        {text:'Molarity falls. Molality falls by the same fraction.',feedback:'Molality uses solvent mass, which did not change. Only a concentration per unit solution volume follows this change in density.'},
        {text:'Molarity stays fixed. Molality falls.',feedback:'The volume increases while mass stays fixed. Check which denominator belongs to each concentration.'},
        {text:'Molarity stays fixed. Molality stays fixed.',feedback:'A fixed solute amount still occupies a larger solution volume.'},
        {text:'Molarity falls. Molality stays fixed.',feedback:'The amount per solution volume falls. The amount per kilogram of solvent is unchanged.'},
      ],
      hint:'Write both amounts per denominator. Mark which denominator is measured in liters and which is measured in kilograms.',
      solution:[
        {text:'The sealed system preserves the solute amount n and solvent mass m. The solution volume changes.',math:String.raw`c_f=n/(1.02V_i)=c_i/1.02`},
        {text:'A fixed solvent mass keeps molality constant.',math:String.raw`b_f=n/m=b_i`},
      ],
      check:'The solute mass fraction is also unchanged. The volume-based concentration can still change at fixed composition.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'Three initial-rate records for a homogeneous model conversion are shown. Assume a power law with constant coefficient k. Use the measured orders to predict the rate in a fourth record with [A] = 0.300 mol/L and [B] = 0.400 mol/L.',
      math:String.raw`\begin{array}{ccc}[\mathrm A]\ (\mathrm{mol/L})&[\mathrm B]\ (\mathrm{mol/L})&r\ (\mathrm{mmol/(L\,s)})\\\hline0.100&0.200&2.0\\0.200&0.200&8.0\\0.200&0.600&24.0\end{array}`,
      label:'Initial rate', unit:'mmol/(L·s)', value:36, abs:0.045,
      slips:[
        {value:12,feedback:'This uses first order in both species. Doubling A at fixed B multiplies the rate by four.'},
        {value:18,feedback:'This accounts for the factor of nine from A relative to record one. B is also twice its original value.'},
      ],
      hint:'Compare two rows that change only A, then two that change only B. Scale from one known row.',
      solution:[
        {text:'Doubling A quadruples the rate and tripling B triples it. The empirical law is second order in A and first in B.',math:String.raw`r=k[\mathrm A]^2[\mathrm B]`},
        {text:'Use ratios relative to the first measurement to keep the output in the same units.',math:String.raw`r_4=2.0(0.300/0.100)^2(0.400/0.200)=36.0\ \mathrm{mmol/(L\,s)}`},
      ],
      check:'From record three the factor is 1.5² times two thirds. Applying it to 24 gives 36 again.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'An idealized blend of two anhydrous compounds contains 0.150 mol of Al₂O₃ and 0.350 mol of SiO₂. Use rounded molar masses Al = 27, Si = 28 and O = 16 g/mol. Find the oxygen mass percentage of the entire blend.',
      label:'Oxygen mass percentage', unit:'%', value:100*18.4/36.3, abs:0.06,
      slips:[
        {value:100*1.15/(1.15+.30+.35),feedback:'That is the oxygen atom fraction. Each element contributes a different mass per mole of atoms.'},
        {value:50*(48/102+32/60),feedback:'That gives equal weight to the two pure-compound mass fractions. The actual compound masses differ.'},
      ],
      hint:'Count oxygen moles from both formula units. Use the actual total mass of the blend as the denominator.',
      solution:[
        {text:'The formula amounts contain 1.150 mol of oxygen atoms, with mass 18.40 g.',math:String.raw`m_{\rm O}=16[3(0.150)+2(0.350)]=18.40\ \mathrm g`},
        {text:'The two compound masses add to 36.30 g. Convert the oxygen mass fraction to a percentage.',math:'\\frac{18.40}{0.150(102)+0.350(60)}=\\frac{18.40}{36.30}\\approx50.689\\%'},
      ],
      check:'The oxygen percentage lies between the pure-compound values 47.06% and 53.33%.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'At one temperature the model reaction 2A ⇌ B has dimensionless equilibrium constant 9, while B ⇌ C has equilibrium constant 4. Find the equilibrium constant for the combined reaction written below.',
      math:String.raw`\tfrac12\,\mathrm C\rightleftharpoons\mathrm A`,
      label:'Equilibrium constant', unit:'', value:1/6, abs:0.0003,
      slips:[
        {value:1/36,feedback:'This reverses the combined reaction without halving its coefficients.'},
        {value:6,feedback:'The square root corresponds to A forming half a C. The requested direction is reversed.'},
      ],
      hint:'First eliminate B to obtain a whole-number reaction. Apply reversal and coefficient scaling separately.',
      solution:[
        {text:'Add the first two reactions. Their quotients multiply and the intermediate activity cancels.',math:String.raw`2\mathrm A\rightleftharpoons\mathrm C,\quad K=\frac{a_B}{a_A^2}\frac{a_C}{a_B}=9(4)=36`},
        {text:'Reverse and halve the entire reaction. The activities change exponents accordingly.',math:String.raw`K_{\rm target}=36^{-1/2}=1/6=0.16667`},
      ],
      check:'Squaring and inverting the result recovers the overall forward constant of 36.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'An ideal aqueous record for a 1-to-1 model salt MX gives an initial ion product one quarter of Ksp. No undissolved solid is present. A concentration step at the same temperature reduces volume to one third while retaining all solute. Assume equilibrium can be attained and no other reactions occur. What follows?',
      correct:0,
      options:[
        {text:'The no-precipitation trial gives 2.25 Ksp, so some solid forms.',feedback:'Tripling each concentration multiplies the ion product by nine. At equilibrium with solid, the product returns to Ksp.'},
        {text:'The trial gives 0.75 Ksp, so the salt stays dissolved.',feedback:'Both ion activities rise, each by a factor of three. Include both factors in the product.'},
        {text:'The trial remains at 0.25 Ksp with the same ion counts.',feedback:'Before precipitation the fixed counts occupy one third of the volume, so both ion concentrations rise.'},
        {text:'At 2.25 Ksp the entire dissolved amount precipitates.',feedback:'A supersaturated trial can relax to saturation with finite dissolved ion concentrations.'},
      ],
      hint:'Test the hypothetical endpoint with no precipitation first. Use the concentration factor once for each ion entering the product.',
      solution:[
        {text:'The ion activities would both triple if no salt left solution.',math:String.raw`Q_f=(3a_M)(3a_X)=9Q_i=2.25K_{\rm sp}`},
        {text:'At the same temperature Ksp is unchanged. The trial exceeds it, so precipitation removes some ions until the saturated solution satisfies equality.'},
      ],
      check:'For an ideal salt with both ions present in solution the equilibrium product remains positive. A zero dissolved inventory could not satisfy it.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A model optical marker absorbs 480 nm photons. On average, 0.80 photons at 640 nm leave the marker per photon absorbed. The marker returns to its original energy state and has no other radiative channels. What percentage of the absorbed energy leaves through nonradiative channels? Use vacuum wavelengths and neglect recoil.',
      label:'Nonradiative energy share', unit:'%', value:40, abs:0.06,
      slips:[
        {value:20,feedback:'A photon count deficit alone misses the energy lost when the emitted wavelength is longer.'},
        {value:25,feedback:'The wavelength ratio gives the energy loss in cycles that emit a photon. Include the cycles with no emitted photon.'},
      ],
      hint:'Use a basis of one absorbed photon. Divide the mean radiated energy per absorption by the energy that arrived.',
      solution:[
        {text:'An emitted photon carries a smaller energy because its wavelength is longer. Multiply by the mean count emitted per absorption.',math:String.raw`\frac{E_{\rm light,out}}{E_{\rm in}}=0.80\,\frac{hc/640}{hc/480}=0.60`},
        {text:'The marker stores no net energy over the full cycle. The rest leaves by other channels.',math:'1-0.60=0.40=40.0\\%'},
      ],
      check:'For every 100 absorbed photons the marker emits 80 photons on average. Each carries three quarters of the energy of an absorbed photon. That leaves the energy of 40 incident photons for nonradiative transfer.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A model material of constant heat capacity 150 J/K warms from 300 to 360 K by contact with an ideal reservoir at 360 K. The pair is isolated from everything else. There are no phase changes or other work interactions. What entropy is generated by the process?',
      label:'Entropy generation', unit:'J/K', value:150*Math.log(1.2)-25, abs:0.005,
      slips:[
        {value:150*Math.log(1.2),feedback:'This is the material’s entropy increase alone. Include the entropy change of the hot reservoir.'},
        {value:5,feedback:'The material does not stay at 300 K. Its entropy increase requires an integral over its changing temperature.'},
      ],
      hint:'Find the energy transferred and the entropy changes of both bodies. A reversible comparison path can give the material’s entropy change.',
      solution:[
        {text:'The material warms over a temperature range. Compute its entropy change along an imagined reversible path between the same states. The reservoir itself remains at one temperature during the real heat transfer.',math:String.raw`dS_m=C\,dT/T,\qquad\Delta S_{\rm res}=-Q/T_{\rm res}`},
        {text:'Heat capacity gives 9000 J transferred. Integrate the material entropy change over its temperature range.',math:String.raw`\Delta S_m=\int_{300}^{360}\frac{150}{T}\,dT=150\ln(360/300)=27.348\ \mathrm{J/K}`},
        {text:'The reservoir stays at 360 K and loses the same heat. Add both entropy changes.',math:String.raw`S_{\rm gen}=27.348-9000/360=2.348\ \mathrm{J/K}`},
      ],
      check:'The entropy generated is positive, as expected for heat transfer across a finite temperature difference. Energy is conserved by the pair.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A proposed structural drawing shows two equivalent outer oxygen atoms attached to a central atom. A single Lewis contributor places a single bond and a negative formal charge on the left oxygen, and a double bond and zero formal charge on the right. A second equally weighted contributor swaps these assignments. Use both drawings to represent a single delocalized electronic state with equivalent oxygen sites. What follows?',
      correct:1,
      options:[
        {text:'Bond orders one and two exchange sites for equal periods of time.',feedback:'Resonance contributors describe one electronic state. Their weights do not prescribe switching in time.'},
        {text:'Each bond has formal average order 1.5 in the two-contributor model.',feedback:'The arithmetic average for either site is one half of one plus two. The equivalent sites share the electronic distribution.'},
        {text:'The single bond in the first drawing remains longer in the real ion.',feedback:'Both drawings have equal weight and the sites are equivalent. No measurement distinguishes a permanently single-bonded site.'},
        {text:'The two contributors give zero average net charge on the oxygen pair.',feedback:'Changing the location of the negative formal charge does not alter its total.'},
      ],
      hint:'Exchange the labels on the equivalent sites. Average the bond counts while preserving the full charge of the species.',
      solution:[
        {text:'Each of the two connections receives equal weight as a single and as a double bond.',math:String.raw`\bar b_L=\bar b_R=\tfrac12(1+2)=1.5`},
        {text:'The representation gives two equivalent bonds in a single electronic state. The total negative charge contributed by the two oxygen formal assignments remains one elementary charge.'},
      ],
      check:'Equivalent bond lengths are consistent with the description. A formal fractional assignment does not uniquely determine a measured atomic charge.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'An ideal model cell transfers two electrons per written reaction. At one temperature E° = 0.420 V and RT/F = 0.0250 V. A reversible reading under specified activities is 0.395 V. Infer the dimensionless reaction quotient for the reaction as written.',
      label:'Reaction quotient', unit:'', value:Math.exp(2), abs:0.009,
      slips:[
        {value:Math.exp(-2),feedback:'The measured voltage is below its standard value. The quotient must therefore be above one in this convention.'},
        {value:Math.E,feedback:'The logarithmic correction includes the number of electrons transferred in the written reaction.'},
      ],
      hint:'Rearrange the Nernst expression for the natural logarithm of the quotient before exponentiating.',
      solution:[
        {text:'The 25 mV fall in potential corresponds to the logarithmic term.',math:String.raw`E=E^\circ-\frac{RT}{2F}\ln Q,\qquad \ln Q=\frac{2(0.420-0.395)}{0.0250}=2`},
        {text:'Use the natural exponential to undo the logarithm.',math:String.raw`Q=e^2\approx7.389`},
      ],
      check:'Inserting Q into the voltage relation subtracts 0.0125 × 2 V from 0.420 V and reproduces the reading.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A monatomic cubic solid has the same element and the same measured lattice edge as a reference model. The fully occupied reference has an atom at every corner and at every face center. A second hypothetical lattice instead occupies every corner and one body-center site. Ignore differences in porosity and vacancies. How does its density compare to the reference?',
      correct:2,
      options:[
        {text:'One seventh as large because the two drawings contain 2 and 14 atoms.',feedback:'The atoms at faces and corners are shared across neighboring cells. Use effective site counts consistently in both structures.'},
        {text:'Unchanged because both lattices have the same cell edge.',feedback:'Equal cell volume still permits different numbers of atoms inside each conventional cell.'},
        {text:'One half as large because the effective counts are two and four per cell.',feedback:'Each cell contributes one full atom from its corners. The new cell has one extra center, while the reference has three effective face atoms.'},
        {text:'Twice as large because a body-centered atom belongs to only one cell.',feedback:'One complete body-center atom contributes less mass than the six shared face-center atoms combined.'},
      ],
      hint:'Count each corner as one eighth and each face as one half. Hold both atomic mass and cell volume fixed.',
      solution:[
        {text:'The common corner contribution is one atom. The body center adds one, while six face centers add three.',math:String.raw`n_{\rm body}=8/8+1=2,\qquad n_{\rm face}=8/8+6/2=4`},
        {text:'The density ratio then depends only on those counts.',math:String.raw`\rho_{\rm body}/\rho_{\rm face}=2/4=0.50`},
      ],
      check:'If the atomic radius were fixed in a hard-sphere contact model, the lattice edge would generally differ. This comparison explicitly fixes the edge instead.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A closed inventory follows only A + 2B → 3C. The initial C amount is 0.50 mol. The ledger records 2.30 mol C at the end and 0.40 mol B still unreacted. What percentage of the initial B was converted?',
      label:'B conversion', unit:'%', value:75, abs:0.09,
      slips:[
        {value:25,feedback:'This is the fraction left unreacted. The conversion counts the amount consumed.'},
        {value:100*(2*2.3/3)/(2*2.3/3+.4),feedback:'Use the increase in C. The starting 0.50 mol C did not have to be produced by this reaction.'},
      ],
      hint:'Use the change in C to infer extent. Recover the initial B inventory from the amount consumed and the amount left.',
      solution:[
        {text:'The amount of C increases by 1.80 mol. Each extent adds three C and consumes two B.',math:String.raw`\xi=(2.30-0.50)/3=0.60\ \mathrm{mol},\qquad n_{B,\rm used}=2\xi=1.20\ \mathrm{mol}`},
        {text:'B began at 1.60 mol including the final 0.40 mol unreacted.',math:'X_B=\\frac{1.20}{1.20+0.40}=0.750=75.0\\%'},
      ],
      check:'Multiplying the initial 1.60 mol by the unconverted fraction of 0.25 restores the final 0.40 mol.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A model aqueous solution contains 0.400 mol of a neutral solute per liter of solution. The solute molar mass is 125 g/mol and the solution density is 1.030 g/mL. In the ideal dilute model take Kf = 1.86 K·kg/mol and one dissolved particle per solute molecule. Find the positive magnitude of freezing-point depression.',
      label:'Temperature depression', unit:'ΔK', value:1.86*.4/.98, abs:0.001,
      slips:[
        {value:1.86*.4/1.03,feedback:'The 1.030 kg in one liter includes solute. Remove its mass to find the mass of solvent.'},
        {value:0.744,feedback:'The given amount is per liter of solution. The freezing-point model uses amount per kilogram of solvent.'},
      ],
      hint:'Choose one liter of solution as a basis. Convert density to total mass and then subtract the dissolved mass before using molality.',
      solution:[
        {text:'A liter has mass 1030 g. It contains 50 g of solute and hence 980 g of solvent.',math:String.raw`m_{\rm solvent}=1030-0.400(125)=980\ \mathrm g`},
        {text:'The freezing-point relation uses moles per kilogram of solvent. The chosen one-liter basis gives the solute amount directly. The denominator excludes the solute’s own mass.',math:String.raw`b=\frac{n_{\rm solute}}{m_{\rm solvent}}=\frac{0.400\ \mathrm{mol}}{0.980\ \mathrm{kg}}`},
        {text:'The molality is about 0.4082 mol/kg. Multiply by the specified freezing-point constant.',math:String.raw`\Delta T_f=1(1.86)(0.400/0.980)=0.7592\ \mathrm K`},
      ],
      check:'Less than one kilogram of solvent is present per liter of solution. Molality therefore has a slightly larger numerical value than molarity in this example.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A flexible chamber holds a binary ideal gas mixture. Add as many moles of an inert third gas as the total initially present. No gas escapes or reacts. At the same total pressure and temperature, what happens to the first gas’s partial pressure for any initial mixture ratio?',
      correct:1,
      options:[
        {text:'It stays fixed because the first gas neither enters nor leaves.',feedback:'A fixed amount at fixed temperature gives constant partial pressure only at fixed volume.'},
        {text:'It halves because that gas spreads through twice the volume.',feedback:'The gas law makes volume proportional to total amount at these conditions. Each original gas then has half its previous concentration.'},
        {text:'It doubles because the gas inventory doubles.',feedback:'The amount of the first gas is fixed and its available volume grows. The total amount governs volume here.'},
        {text:'It becomes one third of the total pressure because there are now three species.',feedback:'The number of species alone gives no equality of mole fractions. The added gas accounts for half the final amount.'},
      ],
      hint:'Write the total ideal gas relation before and after the addition. Then apply the individual relation to just the first gas.',
      solution:[
        {text:'The total amount increases by a factor of two at fixed temperature and pressure.',math:String.raw`V_f/V_i=n_{\rm total,f}/n_{\rm total,i}=2`},
        {text:'The original amount n₁ is unchanged. Its partial pressure is inversely proportional to the new volume.',math:String.raw`p_{1,f}=n_1RT/(2V_i)=p_{1,i}/2`},
      ],
      check:'The new gas supplies half of the total pressure. The two initial gases together supply the remaining half.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A sealed ideal solution at equilibrium contains the monomer A and its dimer A₂. Total concentration counted in monomer units is 0.375 mol/L. For 2A ⇌ A₂ the dimensionless equilibrium constant is 5.00 using activities c/(1 mol/L). What concentration of A₂ is present?',
      label:'Dimer concentration', unit:'mol/L', value:0.1125, abs:0.00015,
      slips:[
        {value:0.15,feedback:'This is the equilibrium free monomer concentration. Convert it to dimer concentration through the equilibrium relation.'},
        {value:0.1875,feedback:'This would put every monomer unit into dimers. A finite equilibrium constant requires a nonzero monomer concentration.'},
      ],
      hint:'Let x be the free monomer concentration in mol/L. Express the dimer concentration through x and count monomer units in both forms.',
      solution:[
        {text:'The equilibrium relation gives a dimer concentration of 5x² in the specified concentration scale. The material balance counts each dimer twice.',math:String.raw`x+2(5x^2)=0.375`},
        {text:'The nonnegative root gives x = 0.150. Substitute into the dimer expression.',math:String.raw`x=\frac{-1+\sqrt{16}}{20}=0.150,\qquad [\mathrm{A_2}]=5(0.150)^2=0.1125\ \mathrm{mol/L}`},
      ],
      check:'The free monomer contributes 0.150 mol/L and the dimers contribute 2 × 0.1125 mol/L in monomer units, giving 0.375 mol/L altogether.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An insulated thermal model brings a 100 g sample at 360 K into contact with 200 g of liquid at 300 K. A container initially at 300 K has heat capacity 100 J/K. The liquid heat capacity is 4.00 J/(g·K). At equilibrium all three are at 306 K. With constant capacities, no reaction, no work and no phase change, infer the sample’s specific heat capacity.',
      label:'Sample heat capacity per mass', unit:'J/(g·K)', value:1, abs:0.002,
      slips:[
        {value:800*6/(100*54),feedback:'The container also warms by 6 K and absorbs energy from the sample.'},
        {value:0.9,feedback:'The sample cools only to 306 K. Its temperature drop differs from the initial temperature gap.'},
      ],
      hint:'The liquid and container start together. Treat them as one cold body and balance their energy gain against the sample loss.',
      solution:[
        {text:'The liquid and container together have capacity 900 J/K. Their total gain is 5400 J.',math:String.raw`Q_c=[200(4.00)+100](306-300)=5400\ \mathrm J`},
        {text:'The 100 g sample cools by 54 K.',math:String.raw`c_s=\frac{5400}{100(360-306)}=1.00\ \mathrm{J/(g\,K)}`},
      ],
      check:'The total cold capacity is nine times that of the sample. Its temperature rise is one ninth of the sample’s drop.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A reaction at fixed temperature and pressure has standard reaction Gibbs energy below zero. The current activity quotient Q exceeds its equilibrium constant K. Under unconstrained infinitesimal chemical change, which net direction lowers Gibbs energy at this composition?',
      correct:0,
      options:[
        {text:'Reverse. The reaction Gibbs energy at the stated composition is positive.',feedback:'With Q/K above one, RT ln(Q/K) is positive. A negative extent increment lowers G.'},
        {text:'Forward. The standard reaction Gibbs energy is negative.',feedback:'The standard value describes unit activities. The current quotient changes the driving force.'},
        {text:'Neither. The standard and composition terms cancel at this composition.',feedback:'Cancellation occurs at Q = K. The premise places the composition above that value.'},
        {text:'Forward. The equilibrium constant exceeds one.',feedback:'A large K may favor products at equilibrium, but Q is even larger at this composition.'},
      ],
      hint:'Combine the standard-state expression with the equilibrium relation to obtain a single logarithm involving the present quotient.',
      solution:[
        {text:'The standard value sets K. Substitution removes the standard term from the current reaction value.',math:String.raw`\Delta_rG=\Delta_rG^\circ+RT\ln Q=RT\ln(Q/K)>0`},
        {text:'A negative extent change lowers the Gibbs energy locally, so the thermodynamic direction is reverse.',math:String.raw`dG=\Delta_rG\,d\xi<0\quad\text{when }d\xi<0`},
      ],
      check:'This predicts a thermodynamic direction. Reaction rate depends on additional kinetic information.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'For a short interval near its boiling point, a pure model fluid obeys a constant latent heat of vaporization of 900 kJ/kg. At 350 K its vapor-minus-liquid specific volume is 0.750 m³/kg. Using a first-order expansion of the phase boundary, estimate the signed boiling-temperature change for a pressure decrease of 6.0 kPa.',
      label:'Temperature change', unit:'ΔK', value:-1.75, abs:0.003,
      slips:[
        {value:1.75,feedback:'Boiling temperature falls under a pressure decrease because this boundary has positive slope.'},
        {value:-6*900/(350*.75),feedback:'You need temperature change per pressure change. Invert the pressure-versus-temperature slope.'},
      ],
      hint:'Use the Clapeyron slope at the given state. The pressure change is signed and one kilojoule per cubic meter is one kilopascal.',
      solution:[
        {text:'The local boundary slope in kPa per kelvin is positive.',math:String.raw`\frac{dp}{dT}=\frac{900}{350(0.750)}=3.42857\ \mathrm{kPa/K}`},
        {text:'Linearize the change in temperature using the reciprocal slope.',math:String.raw`\Delta T\approx(-6.0)/3.42857=-1.75\ \mathrm K`},
      ],
      check:'The new boiling temperature is about 348.25 K. Larger pressure changes could require a varying slope.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A concentration falls from 100 to 60 units in one hour, then from 60 to 36 units in the next hour at the same temperature. Another record at a different temperature shows the same hourly fraction remaining. Only these records are available. What claim is supported?',
      correct:3,
      options:[
        {text:'The two records identify a unimolecular elementary reaction.',feedback:'A first-order trend can arise from several mechanisms. Few measurements cannot establish an elementary step.'},
        {text:'The first three concentrations fit a zero-order rate law.',feedback:'The absolute loss in the second hour is 24 units while the first hour loses 40. A zero-order law would require equal losses.'},
        {text:'The two records show zero activation energy for each step.',feedback:'An equal fractional loss does not identify the activation energies or prefactors of individual steps.'},
        {text:'The first three concentrations fit a first-order rate law.',feedback:'Both equal time intervals have the same fractional loss. This supports a first-order fit without uniquely identifying the mechanism.'},
      ],
      hint:'Compare absolute and fractional changes over equal times. Then separate a rate law that fits from an explanation of its mechanism.',
      solution:[
        {text:'Both hourly ratios equal 0.60. A constant first-order coefficient reproduces the measured points.',math:String.raw`c(t)=100e^{-kt},\quad k=-\ln(0.60)\ \mathrm{h^{-1}}`},
        {text:'Equal hourly losses as a fraction of current concentration at two temperatures do not by themselves determine the mechanism or prove a microscopic activation energy.'},
      ],
      check:'Another observation at an intermediate time would test the fitted trajectory. A third-hour prediction of 21.6 is an extrapolation.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An ideal buffer record starts with 24 mmol of conjugate base A⁻ and 12 mmol of weak acid HA with pKa = 5.20. In the written material balance 8 mmol of strong-acid equivalents convert A⁻ to HA. Ignore volume change and use the buffer-ratio approximation. Find the new pH.',
      label:'Final pH', unit:'pH', value:5.2+Math.log10(.8), abs:0.003,
      slips:[
        {value:5.2+Math.log10(2),feedback:'This uses the ratio before the acid equivalents changed the two inventories.'},
        {value:5.2+Math.log10(16/12),feedback:'Consuming 8 mmol of conjugate base also creates 8 mmol of HA.'},
      ],
      hint:'Account for the reaction before calculating the base-to-acid ratio. One conjugate base becomes one weak acid per added equivalent.',
      solution:[
        {text:'Both forms remain present, with a small excess of the weak acid.',math:String.raw`n_{A^-}=24-8=16,\qquad n_{HA}=12+8=20\quad(\mathrm{mmol})`},
        {text:'The common volume cancels in the concentration ratio.',math:String.raw`\mathrm{pH}=5.20+\log_{10}(16/20)=5.103`},
      ],
      check:'The pH has fallen by log₁₀(2/0.8) ≈ 0.398, consistent with a 2.5-fold increase in hydronium activity.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A one-dimensional model for a ceramic spacer gives area 0.0060 m², conductivity 30 W/(m·K) and density 3000 kg/m³. Both interfaces together contribute 0.010 K/W. The paper design limits are mass at most 90 g and temperature drop at most 3.0 K at steady 120 W. What is the greatest thickness satisfying both conditions? Ignore other constraints.',
      label:'Maximum thickness', unit:'mm', value:2.7, abs:0, context:'length limit',
      limitFeedback:{
        below:"More thickness is available under both constraints. Find a separate ceiling from mass and from the temperature budget left after the interfaces.",
        above:"The allowable temperature drop is exceeded. Remove the drop across both interfaces before solving for the maximum thickness of ceramic."
      },
      slips:[
        {value:5,feedback:'This is the largest thickness allowed by mass alone. The thermal constraint also applies.'},
        {value:4.5,feedback:'That permits the whole temperature drop in the ceramic. The two interfaces already consume part of it.'},
      ],
      hint:'Convert the temperature-drop budget into allowable total resistance. Subtract the combined contact term before finding the bulk thickness limit.',
      solution:[
        {text:'The density constraint limits thickness to 5 mm. The total resistance limit leaves 0.015 K/W for the bulk.',math:String.raw`L_m=\frac{0.090}{3000(0.0060)}=0.0050\ \mathrm m,\qquad R_b=3.0/120-0.010=0.015\ \mathrm{K/W}`},
        {text:'The bulk thermal resistance is L/(kA). Take the smaller thickness limit.',math:String.raw`L_T=0.015(30)(0.0060)=0.00270\ \mathrm m,\qquad L_{\max}=2.70\ \mathrm{mm}`},
      ],
      check:'At that thickness the mass is 48.6 g. The interface and ceramic account for 1.2 K and 1.8 K of drop respectively.',
    }},
  ],
} satisfies Assessment
