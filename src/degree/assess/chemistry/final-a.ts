import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Chemistry for engineers · Final A', minutes:160,
  description:'Follow one species and one energy basis through each calculation. Use the supplied idealizations and dimensionless activities. Treat performance and corrosion limits as screening assumptions for this paper.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A 10.0 L tank contains 0.240 mol/L of a dissolved nonvolatile tracer. On a flow diagram, 2.0 L of representative solution is removed and replaced by an equal volume of a 0.040 mol/L feed. The contents mix completely. The same exchange then occurs once more. Neglect reaction and assume additive volumes. Find the tracer concentration after both exchanges.',
      label:'Final concentration', unit:'mol/L', value:0.168, abs:0.00025,
      slips:[
        {value:0.16,feedback:'That replaces 4 L of the original solution in one operation. The second withdrawal has a different concentration.'},
        {value:0.1536,feedback:'This treats the replacement as pure solvent. Each feed contributes dissolved tracer.'},
      ],
      hint:'Update moles after each exchange, accounting for the concentration at the moment of withdrawal.',
      solution:[
        {text:'Each exchange leaves four fifths of the old inventory and adds tracer in the incoming 2 L.',math:String.raw`c_1=0.8(0.240)+0.2(0.040)=0.200\ \mathrm{mol/L}`},
        {text:'The second withdrawal samples this updated concentration.',math:String.raw`c_2=0.8(0.200)+0.2(0.040)=0.168\ \mathrm{mol/L}`},
      ],
      check:'The difference from the feed concentration fell by a factor of 0.8 at each exchange, from 0.200 to 0.128 mol/L.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'In a model material a marker concentration decays by a first-order law. A record begins after an unknown period of aging. From 15 to 55 minutes on this record the concentration falls from 6.0 to 2.4 mmol/L. If the rate coefficient stays constant, what concentration should appear at 75 minutes?',
      label:'Concentration at 75 min', unit:'mmol/L', value:2.4*Math.sqrt(.4), abs:0.003,
      slips:[
        {value:0.6,feedback:'This continues the same absolute loss per minute. First-order decay has a constant fractional rate.'},
        {value:0.96,feedback:'The measured fraction 0.4 applies over 40 minutes. The next interval is only half as long.'},
      ],
      hint:'Form the concentration ratio over the known interval. Use equal multiplicative factors over equal time spans.',
      solution:[
        {text:'The measured forty-minute factor determines the twenty-minute factor without knowing the original age.',math:String.raw`e^{-40k}=2.4/6.0=0.4,\qquad e^{-20k}=\sqrt{0.4}`},
        {text:'Apply one twenty-minute factor to the most recent concentration.',math:String.raw`c(75)=2.4\sqrt{0.4}=1.518\ \mathrm{mmol/L}`},
      ],
      check:'One more equal interval would bring the value to 0.960 mmol/L at minute 95. Concentrations stay positive under this model.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'An ideal gas mixture is at chemical equilibrium. Double its volume, then consider a uniform state at the original temperature before composition changes appreciably. How does the reaction quotient compare with K and which way does the net reaction start?',
      math:String.raw`2\,\mathrm{A(g)}\rightleftharpoons \mathrm{B(g)}`,
      correct:1,
      options:[
        {text:'Q equals half K and the net direction is forward.',feedback:'The numerator halves, but the denominator contains the square of the A activity and falls to one quarter.'},
        {text:'Q equals twice K and the net direction is reverse.',feedback:'Both partial pressures halve. The quotient rises above its original equilibrium value and the mixture produces more A.'},
        {text:'Q remains equal to K at fixed temperature.',feedback:'Constant temperature preserves K. The partial pressures entering Q still change.'},
        {text:'Q equals twice K and the net direction is forward.',feedback:'A quotient above K means excess product relative to equilibrium, favoring reverse reaction.'},
      ],
      hint:'Scale each partial-pressure activity by the inverse volume factor. Keep the stoichiometric powers in the quotient.',
      solution:[
        {text:'Each ideal partial pressure halves. The equilibrium constant stays fixed at the stated temperature.',math:String.raw`Q'=\frac{a_B/2}{(a_A/2)^2}=2\frac{a_B}{a_A^2}=2K`},
        {text:'A reverse shift lowers Q through loss of B and production of A.'},
      ],
      check:'The reverse direction also increases the number of gas particles, countering the expansion’s pressure drop.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'An ideal solution contains 4.00 mmol/L of free X⁻ with nonreacting counterions. At this concentration it is at the threshold of saturation with a possible solid MX₂ containing M²⁺. At this temperature Ksp = 3.20 × 10⁻⁹. Neglect ion pairing and use each concentration divided by 1 mol/L as activity. What dissolved M²⁺ concentration corresponds to the threshold?',
      label:'Threshold concentration', unit:'mmol/L', value:0.2, abs:0.0004,
      slips:[
        {value:0.0008,feedback:'For each formula unit two X⁻ ions appear. Square the X⁻ activity in the product.'},
        {value:1000*Math.cbrt(3.2e-9/4),feedback:'This is the pure-water solubility. X⁻ already has a specified total concentration at the threshold.'},
      ],
      hint:'Use the total free ion concentrations at the stated condition. Convert millimolar X⁻ to a dimensionless activity before squaring it.',
      solution:[
        {text:'Dissolution of one formula unit releases one metal ion and two anions. The coefficient two determines the exponent on anion activity. Its free concentration at saturation is already given.',math:String.raw`\mathrm{MX}_2(s)\rightleftharpoons \mathrm M^{2+}+2\mathrm X^-,\qquad Q=a_M a_X^2`},
        {text:'At saturation the ion product equals the solubility product.',math:String.raw`a_M a_X^2=K_{\rm sp},\qquad a_X=4.00(10^{-3})`},
        {text:'Solve for the activity of M²⁺ and convert to the requested amount concentration.',math:String.raw`a_M=\frac{3.20(10^{-9})}{(0.00400)^2}=2.00(10^{-4}),\qquad c_M=0.200\ \mathrm{mmol/L}`},
      ],
      check:'Doubling the free X⁻ concentration would cut this threshold M²⁺ concentration by a factor of four at the same temperature.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Two bins contain the same total mass of dry powder. Bin A is 70% by mass X₂Y, of molar mass 140 g/mol. Bin B is 80% by mass XY₂, of molar mass 160 g/mol. The other components contain no X. How do the numbers of X atoms compare?',
      correct:3,
      options:[
        {text:'Bin B has more X atoms because its listed purity is greater.',feedback:'Purity fixes compound mass. Molar mass and X count per formula unit also matter.'},
        {text:'Bin B has twice as many X atoms as A.',feedback:'The subscript two belongs to Y in bin B. It belongs to X in bin A.'},
        {text:'The bins have equal X atom counts because their amounts of compound match.',feedback:'One mole of X₂Y supplies two moles of X atoms, while one mole of XY₂ supplies one.'},
        {text:'Bin A has twice as many X atoms as B.',feedback:'Per gram of powder both contain 0.005 mol of the listed compound, but A supplies two X per formula unit.'},
      ],
      hint:'Consider one gram from each bin. Convert the active compound masses to moles and then count X atoms.',
      solution:[
        {text:'Take a basis of 1 g of each powder. The active compound amounts agree.',math:String.raw`n_A=0.70/140=0.005,\qquad n_B=0.80/160=0.005\quad(\mathrm{mol})`},
        {text:'Multiply each amount by its number of X atoms per formula unit. The common Avogadro factor cancels in the ratio.',math:String.raw`\frac{N_{X,A}}{N_{X,B}}=\frac{2n_A}{n_B}=2`},
      ],
      check:'The two compound masses are also mutually consistent with model atomic masses X = 40 and Y = 60 g/mol.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'For a model reaction at 320 K the standard molar enthalpy change is +12.0 kJ/mol and the standard molar entropy change is +25.0 J/(mol·K). Use R = 8.314 J/(mol·K). At what dimensionless reaction quotient would the actual reaction Gibbs energy vanish?',
      label:'Reaction quotient at equilibrium', unit:'', value:Math.exp(-4000/(8.314*320)), abs:0.00045,
      slips:[
        {value:Math.exp(4000/(8.314*320)),feedback:'A positive standard Gibbs change implies an equilibrium constant below one in the stated direction.'},
        {value:1,feedback:'A quotient of one gives the standard Gibbs change. That standard change is nonzero here.'},
      ],
      hint:'First compute the standard Gibbs change at 320 K with matching energy units. Then solve for the logarithm of the equilibrium quotient.',
      solution:[
        {text:'Entropy contributes 8000 J/mol at this temperature.',math:String.raw`\Delta_r G^\circ=12000-320(25)=4000\ \mathrm{J/mol}`},
        {text:'At equilibrium the composition term cancels this positive standard value.',math:String.raw`0=4000+8.314(320)\ln Q,\quad Q=\exp[-4000/(8.314\cdot320)]\approx0.2224`},
      ],
      check:'The small equilibrium quotient is consistent with a positive standard Gibbs change. A still smaller quotient could drive the reaction forward.',
    }},
    {week:'02',task:{
      kind:'number',unitWords:'v1',
      prompt:'A model optical detector records a 2.40 eV photon absorbed by each of 0.500 μmol of identical centers. One photon is absorbed per center. Use 1 eV = 1.602 × 10⁻¹⁹ J and Avogadro constant 6.022 × 10²³ mol⁻¹. Find the total absorbed energy in millijoules.',
      label:'Absorbed energy', unit:'mJ', value:2.4*1.602e-19*.5e-6*6.022e23*1e3, abs:0.14,
      slips:[
        {value:2.4*1.602e-19*6.022e23*1e-3,feedback:'This is the energy per micromole in mJ. The record covers only half a micromole.'},
        {value:2.4*1.602e-19*.5e-6*6.022e23,feedback:'That numerical result is in joules. Convert to millijoules or give the explicit joule suffix.'},
      ],
      hint:'Convert the amount of centers to a photon count and the energy of one photon to joules. Multiply before changing the final unit.',
      solution:[
        {text:'The number of absorbed photons equals the number of centers.',math:String.raw`N=0.500(10^{-6})\,6.022(10^{23})=3.011(10^{17})`},
        {text:'The quoted energy belongs to one photon. Use the electronvolt conversion once per photon and the photon count once for the full sample. Reserve the millijoule conversion for the end.',math:String.raw`E_\gamma=(2.40\ \mathrm{eV})\frac{1.602\times10^{-19}\ \mathrm J}{\mathrm{eV}}`},
        {text:'Each photon supplies 3.8448 × 10⁻¹⁹ J.',math:String.raw`E=3.011(10^{17})\,3.8448(10^{-19})=0.11577\ \mathrm J=115.77\ \mathrm{mJ}`},
      ],
      check:'A full mole of these photons would carry about 231.5 kJ. Scaling that basis by half a micromole gives the same energy.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'The half-reactions below are listed as reductions under the same standard conditions. The proposed cell reduces A ions and oxidizes solid B. Which pair gives the standard reversible cell voltage and the smallest positive whole-number electron count in the balanced overall reaction?',
      math:String.raw`\begin{array}{rl}\mathrm{A}^{3+}+3e^-\rightarrow\mathrm{A(s)} & +0.36\ \mathrm V\\ \mathrm{B}^{2+}+2e^-\rightarrow\mathrm{B(s)} & -0.24\ \mathrm V\end{array}`,
      correct:2,
      options:[
        {text:'Cell voltage +0.12 V, transfer 6 e⁻',feedback:'The anode entry is written as a reduction. Reverse its sign when using it for oxidation.'},
        {text:'Cell voltage +1.44 V, transfer 6 e⁻',feedback:'Scaling the half-reaction scales its charge and free energy together. Voltage remains intensive.'},
        {text:'Cell voltage +0.60 V, transfer 6 e⁻',feedback:'Subtract the tabulated anode reduction potential. Two A ions accept the electrons released by three B atoms.'},
        {text:'Cell voltage +0.60 V, transfer 5 e⁻',feedback:'The electron transfers must match on both sides. Adding two and three does not balance them.'},
      ],
      hint:'Use the least common multiple of the electron counts. Keep potential differences separate from the amount of charge moved.',
      solution:[
        {text:'Two A reductions consume six electrons. Three B oxidations release six.',math:String.raw`2\mathrm A^{3+}+3\mathrm B\rightarrow2\mathrm A+3\mathrm B^{2+}`},
        {text:'The reversible potential is the difference of reduction potentials at the two electrodes.',math:String.raw`E^\circ_{\rm cell}=0.36-(-0.24)=0.60\ \mathrm V`},
      ],
      check:'Doubling the written cell reaction doubles the electron count and the free-energy change but leaves the reversible voltage the same.',
    }},
    {week:'03',task:discrete({
      kind:'number',
      prompt:'A model ion has formula XO₃⁻. In a proposed Lewis drawing the central X contributes seven valence electrons as a neutral atom and has one lone pair, one X–O single bond and two X=O double bonds. Each outer oxygen has an octet. What is the formal charge of X in units of positive elementary charge?',
      label:'Formal charge in elementary units', unit:'count', value:0, abs:0.001,
      slips:[
        {value:-1,feedback:'The whole ion carries −1. Determine which atom carries that formal charge in the drawing.'},
        {value:2,feedback:'Count both electrons in the lone pair as belonging to the central atom.'},
      ],
      hint:'Formal charge assigns half the shared electrons and all nonbonding electrons to the atom.',
      solution:[
        {text:'The bond orders around X sum to five. Ten bonding electrons contribute five to its assigned electron count.',math:String.raw`N_{\rm assigned}=2+\tfrac12(2+4+4)=7`},
        {text:'Subtract the assigned count from the neutral atom valence count.',math:String.raw`\mathrm{FC}(X)=7-7=0`},
      ],
      check:'Each doubly bonded oxygen is formally neutral and the singly bonded oxygen is −1. Their sum with X reproduces the ion charge.',
    },{count:['e','elementary charge','elementary charges']})},
    {week:'14',task:{
      kind:'choice',
      prompt:'A report attributes a large increase in the total thermal resistance of a laminated heat spreader to poorer bulk conduction after aging. Independent measurements show that the thickness, area and bulk conductivity of every layer are unchanged. Use a steady one-dimensional series model with identical external boundary conditions. What further evidence most directly tests the report?',
      correct:0,
      options:[
        {text:'Measure each interface temperature drop per unit heat rate in the two states.',feedback:'The fixed bulk terms leave interface resistance as the variable series contribution. A jump divided by heat rate measures that contribution.'},
        {text:'Estimate each new conductivity from layer density in the aged state.',feedback:'Density alone does not determine thermal transport. Bulk conductivity has already been measured.'},
        {text:'Compare outer-face temperature differences at unknown heat rates in the two states.',feedback:'A temperature difference alone cannot distinguish resistance changes from heat-rate changes or locate the added drop.'},
        {text:'Rank the two states by classifying each layer as metallic or ionic.',feedback:'A bonding model can suggest trends but cannot locate an added resistance inside an otherwise unchanged stack.'},
      ],
      hint:'Write the sum of each layer’s thickness over conductivity times area. Identify which additional terms can still change.',
      solution:[
        {text:'The series model separates bulk and interface drops.',math:String.raw`R_{\rm total}=\sum_i L_i/(k_iA)+\sum_jR_{c,j}`},
        {text:'With fixed bulk terms, measuring each interface temperature jump and the common heat rate tests any increase in contact resistance.',math:String.raw`R_{c,j}=\Delta T_j/\dot Q`},
      ],
      check:'If the jumps also stay fixed, examine the one-dimensional assumption and measurement boundaries before assigning a cause.',
    }},
    {week:'04',task:{
      kind:'number',unitWords:'v1',
      prompt:'An accounting record for the sole reaction 2X + Y₂ → 2XY starts with 8.0 mol X and 6.0 mol Y₂. The final mass of the entire inventory is unchanged. The total count of moles of molecular or atomic species falls from 14.0 to 10.8 mol. Find the remaining amount of X.',
      label:'Remaining X', unit:'mol', value:1.6, abs:0.004,
      slips:[
        {value:4.8,feedback:'Each mole of progress removes two moles of X. The total species count falls by only one mole per mole of progress.'},
        {value:6.4,feedback:'That is the amount of X consumed. Subtract it from the initial amount to find what remains.'},
      ],
      hint:'Calculate the change in total species count for one extent of the reaction. Mass conservation does not enforce a constant number of particles.',
      solution:[
        {text:'Let ξ denote the moles of reaction. Keep a column for each species. Adding the three final amounts shows why the number of moles can fall while the total mass stays fixed.',math:String.raw`n_X=8-2\xi,\quad n_{Y_2}=6-\xi,\quad n_{XY}=2\xi`},
        {text:'The net stoichiometric change is 2 − 2 − 1 = −1 mole per mole of reaction. Thus the inventory drop fixes the extent.',math:String.raw`\xi=(14.0-10.8)/1=3.2\ \mathrm{mol}`},
        {text:'Each extent consumes two X.',math:String.raw`n_X=8.0-2(3.2)=1.60\ \mathrm{mol}`},
      ],
      check:'The other remaining reactant is 2.8 mol Y₂ and 6.4 mol XY has formed. Together with 1.6 mol X these sum to 10.8 mol.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'Two ideal, dilute aqueous solutions have the same freezing-point depression. In one, a neutral solute stays molecular. In the other, each formula unit dissociates completely into three ions, with no ion pairing. Both contain the same mass of solvent. What must hold for their dissolved formula amounts?',
      correct:3,
      options:[
        {text:'The two formula amounts are equal.',feedback:'Equal depression fixes an effective particle count per solvent mass. Formula units need not produce equal numbers of particles.'},
        {text:'The ionic solution contains three times as many formula units.',feedback:'Each formula unit already supplies three particles. A larger amount would increase the predicted depression further.'},
        {text:'The ratio depends on the two solute molar masses even when comparing amounts in moles.',feedback:'Molar mass converts between grams and moles. Here the comparison is directly in amounts.'},
        {text:'The ionic solution contains one third as many formula units.',feedback:'Three ions per formula unit give the same effective particle count with a third of the formula amount.'},
      ],
      hint:'Use the ideal relation for depression with solvent mass as the common denominator.',
      solution:[
        {text:'The same solvent gives the same freezing-point constant. Equate the particle molalities.',math:String.raw`\Delta T_f=iK_f n/m_{\rm solvent},\quad 1\,n_{\rm molecular}=3\,n_{\rm ionic}`},
        {text:'The ionic amount is one third of the molecular amount under the specified dissociation model.'},
      ],
      check:'Ion pairing or other departures from ideal dilution would change the effective particle factor and hence the inferred amount ratio.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A sealed ideal mixture of noncondensable carrier gas and water vapor starts at 330 K and 120 kPa absolute. Water contributes 18 kPa. The rigid vessel cools to 300 K, where equilibrium water vapor pressure is 3.50 kPa. Neglect liquid volume and gas dissolution. Find the final total absolute pressure.',
      label:'Final pressure', unit:'kPa', value:102*300/330+3.5, abs:0.11,
      slips:[
        {value:120*300/330,feedback:'That conserves all gas-phase water. Compare its trial partial pressure with saturation at 300 K.'},
        {value:105.5,feedback:'The carrier pressure also changes on cooling. Use its conserved gas inventory.'},
      ],
      hint:'Track the two ideal partial pressures separately. Allow water to condense only if the trial vapor pressure exceeds saturation.',
      solution:[
        {text:'A fixed gas inventory in a rigid volume has pressure proportional to absolute temperature.',math:String.raw`p_c=(120-18)(300/330)=92.727\ \mathrm{kPa},\quad p_{w,\rm trial}=18(300/330)=16.36\ \mathrm{kPa}`},
        {text:'Water partially condenses, fixing the final vapor pressure at saturation. Add the unchanged carrier inventory’s new partial pressure.',math:String.raw`p_f=92.727+3.50=96.227\ \mathrm{kPa}`},
      ],
      check:'Both cooling and condensation reduce total pressure. The answer lies below the 109.09 kPa all-gas trial.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'In a model with one Arrhenius regime, a measured rate coefficient triples between 300 K and 330 K. Take the prefactor and activation energy constant over 300–360 K. What is the ratio k(360 K) divided by k(300 K)?',
      label:'Coefficient ratio', unit:'', value:3**(11/6), abs:0.009,
      slips:[
        {value:9,feedback:'Equal temperature increments give unequal changes in reciprocal temperature. The second 30 K increment has less effect.'},
        {value:3**(5/6),feedback:'That is the rate ratio over only the second interval. The requested reference temperature is 300 K.'},
      ],
      hint:'Divide two logarithmic rate ratios to eliminate the activation energy and gas constant.',
      solution:[
        {text:'Divide two Arrhenius expressions to cancel the unknown prefactor. Take a logarithm. Comparing changes from the same reference temperature also removes the common activation energy.',math:String.raw`\ln\frac{k_T}{k_{300}}=\frac{E_a}{R}\left(\frac1{300}-\frac1T\right)`},
        {text:'The slope of ln k against reciprocal temperature is constant. Use the ratio of the two reciprocal-temperature spans.',math:String.raw`\frac{\ln(k_{360}/k_{300})}{\ln3}=\frac{1/300-1/360}{1/300-1/330}=\frac{11}{6}`},
        {text:'Exponentiate the resulting logarithm.',math:String.raw`k_{360}/k_{300}=3^{11/6}\approx7.494`},
      ],
      check:'At positive activation energy the ratio exceeds three. It is below nine because the Arrhenius slope against ordinary temperature becomes less steep in logarithmic coordinates.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A reaction ledger uses standard formation enthalpy for liquid water among its products, but the written target reaction instead produces two moles of water vapor per mole of reaction at the same temperature. The supplied vaporization enthalpy is +42 kJ/mol. All other entries agree. How should the original molar reaction enthalpy change?',
      correct:2,
      options:[
        {text:'Decrease by 84 kJ/mol of reaction.',feedback:'Vaporizing a product raises its enthalpy at the same temperature. The correction adds to the product sum.'},
        {text:'Increase by 42 kJ/mol of reaction.',feedback:'The phase change occurs for two moles of product per mole of reaction.'},
        {text:'Increase by 84 kJ/mol of reaction.',feedback:'The missing step vaporizes two moles of liquid water. Add its positive enthalpy to the original reaction.'},
        {text:'Remain unchanged at fixed chemical formula.',feedback:'Enthalpy depends on physical state. Equal atom counts do not make liquid and vapor enthalpies equal.'},
      ],
      hint:'Add a separate step converting the two liquid products into the requested vapor products. Cancel the intermediate liquid.',
      solution:[
        {text:'For each mole of reaction the phase correction is endothermic for two moles of water.',math:String.raw`2\mathrm{H_2O(l)}\rightarrow2\mathrm{H_2O(g)},\qquad\Delta H=2(42)=84\ \mathrm{kJ}`},
        {text:'Add this step to the original reaction so that its liquid product cancels. The requested molar reaction enthalpy increases by 84 kJ/mol.'},
      ],
      check:'If the water were a reactant instead, changing it from liquid to vapor would lower the reaction enthalpy by the same amount.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A model association A + B ⇌ C occurs at fixed temperature in a constant-volume solution. Initially [A] = 0.50, [B] = 0.30 and [C] = 0.10 mol/L. Assume ideal activities using 1 mol/L as standard concentration. The dimensionless equilibrium constant is 4.00. Find the equilibrium concentration of C.',
      label:'Equilibrium C', unit:'mol/L', value:0.1+(4.2-Math.sqrt(9.64))/8, abs:0.00045,
      slips:[
        {value:(4.2-Math.sqrt(9.64))/8,feedback:'This is the concentration increment in C. Add the C present initially.'},
        {value:0.1+(4.2+Math.sqrt(9.64))/8,feedback:'This algebraic root consumes more A and B than were supplied. Check the feasible range of the extent.'},
      ],
      hint:'Write each equilibrium concentration in terms of an increase x in C in mol/L. Keep only roots with nonnegative inventories.',
      solution:[
        {text:'The initial quotient is below the equilibrium value. Let x be the positive numerical increase of C in mol/L. Each reactant falls by x and B sets its maximum feasible value.',math:String.raw`Q_0=\frac{0.10}{(0.50)(0.30)}=\frac23<4,\qquad 0<x<0.30`},
        {text:'In units of the standard concentration, the quotient becomes a rational function of x.',math:String.raw`4=\frac{0.10+x}{(0.50-x)(0.30-x)}\quad\Rightarrow\quad 4x^2-4.2x+0.50=0`},
        {text:'The larger root exceeds the available B. The smaller root gives the increase in C.',math:String.raw`x=\frac{4.2-\sqrt{9.64}}{8}\approx0.1369,\qquad [C]_{\rm eq}=0.2369\ \mathrm{mol/L}`},
      ],
      check:'Initially Q is about 0.667, so the net reaction must increase C. At the selected root the calculated ratio is four.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A pure sample of mass 0.400 kg is heated at constant pressure from 270 K, completely melts at 290 K and reaches 305 K. Its solid heat capacity is 1.6 kJ/(kg·K), liquid heat capacity is 2.4 kJ/(kg·K) and latent heat is 110 kJ/kg. The total energy delivered by the source is 80.0 kJ. What percentage of this source energy did the sample absorb?',
      label:'Energy absorbed', unit:'%', value:89, abs:0.1,
      slips:[
        {value:55,feedback:'The melting interval accounts for only the latent part. Count sensible heating in both phases.'},
        {value:11,feedback:'That is the fraction delivered elsewhere if the rest is absorbed by the sample.'},
      ],
      hint:'Compute the three energy contributions on the same sample mass basis before comparing with the source input.',
      solution:[
        {text:'The two sensible changes span 20 K as a solid and 15 K as a liquid.',math:String.raw`Q_s=0.4(1.6)(20)=12.8,\quad Q_l=0.4(2.4)(15)=14.4\quad(\mathrm{kJ})`},
        {text:'Complete melting adds 44.0 kJ. Compare total absorption with the source record.',math:'\\eta=\\frac{12.8+44.0+14.4}{80.0}=0.890=89.0\\%'},
      ],
      check:'The sample absorbs 71.2 kJ. The remaining 8.8 kJ must be outside the sample energy balance.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two samples contain the same weak acid HA and conjugate base A⁻. P is 20 mL with 0.20 mol/L of each form. Q is 60 mL with 0.10 mol/L of each. Add 5.0 mmol of H⁺ from a strong monoprotic acid to each sample at fixed temperature with negligible volume change. Let H⁺ react with A⁻ until either runs out. Before further equilibration, which sample still has both forms available for a buffer estimate, and what is its amount ratio A⁻/HA?',
      options:[
        {text:'P alone, with ratio 1/9', feedback:'P starts with only 4 mmol of base. Taking the absolute value of a negative remainder hides excess strong acid.'},
        {text:'Q alone, with ratio 1/11', feedback:'The 6 mmol of base in Q supply the needed 5 mmol. The remaining 1 mmol shares the solution with 11 mmol of HA.'},
        {text:'Q alone, with ratio 1/6', feedback:'That denominator is Q’s initial acid amount. Each mole of A⁻ neutralized produces a mole of HA.'},
        {text:'Both samples, with ratio 1/11', feedback:'Equal starting ratios give equal starting estimates at fixed temperature. The available base amounts are different.'},
      ],
      correct:1,
      hint:'Convert each starting concentration to millimoles in its own sample. Identify a limiting reactant first.',
      solution:[
        {text:'Use mol/L times mL to obtain mmol. P has 4 mmol of each form. Q has 6 mmol of each.', math:'n_{P}=20(0.20)=4,\\qquad n_{Q}=60(0.10)=6'},
        {text:'In P, consuming 4 mmol of base leaves 1 mmol of strong acid in excess. In Q, transfer 5 mmol from the base inventory to the acid inventory.', math:'\\frac{n_{\\mathrm{A^-}}}{n_{\\mathrm{HA}}}=\\frac{6-5}{6+5}=\\frac{1}{11}'},
      ],
      check:'The two forms in Q still sum to 12 mmol. Dividing both by the same sample volume keeps their ratio unchanged.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A hypothetical current history represents anodic dissolution and a parallel process. The current increases linearly from 2.0 to 8.0 mA in 600 s. Only 70% of the charge belongs to M → M³⁺ + 3e⁻. With molar mass 54.0 g/mol and F = 96,500 C/mol, what mass of metal is lost during this interval?',
      label:'Metal loss', unit:'mg', value:2.1*54000/(3*96500), abs:0.0006,
      slips:[
        {value:3*54000/(3*96500),feedback:'Only 70% of the integrated charge is assigned to this dissolution step.'},
        {value:2.1*54000/96500,feedback:'Three electrons leave per metal atom. Divide electron amount by the charge number before calculating metal mass.'},
      ],
      hint:'Integrate the current trace in amperes. Assign the specified fraction of charge to dissolution before converting charge to lost atoms.',
      solution:[
        {text:'The mean current is 5.0 mA and the total charge is 3.00 C. Of this, 2.10 C contributes to metal loss.',math:String.raw`Q_M=0.70\left(\frac{2+8}{2}\right)10^{-3}(600)=2.10\ \mathrm C`},
        {text:'Faraday’s constant converts charge to the amount of electrons. Each metal atom contributes three electrons, so the amount of metal lost is one third as large.',math:String.raw`n_e=\frac{Q_M}{F},\qquad n_M=\frac{n_e}{3}`},
        {text:'Convert electron moles to metal moles using the coefficient three. The metal molar mass is 54,000 mg/mol.',math:String.raw`m=\frac{2.10(54000)}{3(96500)}=0.3917\ \mathrm{mg}`},
      ],
      check:'The total dissolved mass places no unique bound on peak penetration without a model or measurement of its spatial distribution.',
    }},
    {week:'14',task:{
      kind:'number',unitWords:'v1',
      prompt:'An ideal, fully occupied monatomic body-centered cubic solid has mass density 7.50 g/cm³ and molar mass 60.0 g/mol. Adopt a hard-sphere contact model along the body diagonal and Avogadro constant 6.022 × 10²³ mol⁻¹. Infer the atomic radius in nanometers.',
      label:'Model radius', unit:'nm', value:Math.sqrt(3)/4*Math.cbrt(120/(7.5*6.022e23))*1e7, abs:0.00025,
      slips:[
        {value:.5*Math.cbrt(120/(7.5*6.022e23))*1e7,feedback:'Atoms touch along the body diagonal in this model. The cube edge is not one diameter.'},
        {value:Math.sqrt(3)/4*Math.cbrt(60/(7.5*6.022e23))*1e7,feedback:'Include the body-center atom as well as the combined contribution of the eight corners.'},
      ],
      hint:'Recover the cubic cell volume from its mass and density. Relate edge length to the touching line across the cube.',
      solution:[
        {text:'One conventional cell contains its own center atom plus one eighth of each corner atom. Convert molar mass to the mass of those atoms. Dividing by bulk density gives volume per cell.',math:String.raw`m_{\rm cell}=\left(1+\frac88\right)\frac{M}{N_A},\qquad a^3=m_{\rm cell}/\rho`},
        {text:'Eight shared corners contribute one atom per cell, with another at its center. Use centimeters in the density equation.',math:String.raw`a^3=\frac{2(60.0)}{7.50(6.022\times10^{23})}\ \mathrm{cm^3},\qquad a\approx0.2984\ \mathrm{nm}`},
        {text:'The body diagonal spans two corner radii and one center diameter.',math:String.raw`4r=\sqrt3a,\qquad r\approx0.1292\ \mathrm{nm}`},
      ],
      check:'A simple cubic model would change both the number of atoms per cell and the direction of contact. Both assumptions affect the inferred radius.',
    }},
  ],
} satisfies Assessment
