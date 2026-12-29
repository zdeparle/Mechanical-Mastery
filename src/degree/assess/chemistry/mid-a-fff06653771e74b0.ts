import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Chemistry for engineers · Midterm A', minutes:100,
  description:'Use the stated model data as a paper exercise. Show the entity or reaction extent that each amount refers to. Keep temperature absolute in gas and phase relations and record energy signs from the system’s viewpoint.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A 10.00 g dry powder on a mass ledger consists only of MgO and MgCO₃. The Mg atoms in those two compounds account for 4.80 g in total. For this model take molar masses Mg = 24.0, MgO = 40.0 and MgCO₃ = 84.0 g/mol. Find the mass of MgO in the powder.',
      label:'Oxide mass', unit:'g', value:40*(.2*84-10)/44, abs:0.008,
      slips:[
        {value:8,feedback:'That assigns all the magnesium to MgO. The carbonate also carries one Mg per formula unit.'},
        {value:84*(10-.2*40)/44,feedback:'This mass belongs to the carbonate fraction. Return to the requested oxide mass.'},
      ],
      hint:'Both formula units contain one Mg. Use the total amount of Mg to fix the sum of their amounts, then use the total sample mass.',
      solution:[
        {text:'Each formula unit contains one magnesium atom. Counting those atoms fixes the combined amount of the two compounds. Their unequal molar masses let the separate mass reading distinguish them.',math:String.raw`n_{\rm Mg}=n_{\rm MgO}+n_{\rm MgCO_3}`},
        {text:'Let x and y denote moles of oxide and carbonate. Count Mg atoms first, then weigh the compounds.',math:String.raw`x+y=4.80/24.0=0.200,\qquad 40x+84y=10.00`},
        {text:'Eliminate y. Convert the recovered oxide amount to grams.',math:String.raw`x=\frac{84(0.200)-10}{84-40}=0.15455\ \mathrm{mol},\qquad m_{\rm MgO}=40x=6.182\ \mathrm g`},
      ],
      check:'The remaining 3.818 g of carbonate supplies about 1.091 g of Mg. The oxide supplies the other 3.709 g.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An excited model atom returns to its initial ground state in two photon emissions of wavelengths 600 and 900 nm in vacuum. Neglect recoil. What single photon wavelength would carry the same total energy? Assume the direct transition is allowed.',
      label:'Direct wavelength', unit:'nm', value:360, abs:0.4,
      slips:[
        {value:1500,feedback:'Photon energies add in the cascade. Wavelengths are inversely proportional to those energies.'},
        {value:1800,feedback:'Subtracting the two photon energies would compare their energy gaps. Both steps here release energy.'},
      ],
      hint:'Express each photon energy with the same constant hc. The direct transition spans both drops in energy.',
      solution:[
        {text:'Conservation of energy gives the sum of two inverse wavelengths after canceling hc.',math:String.raw`\frac{1}{\lambda}=\frac{1}{600\ \mathrm{nm}}+\frac{1}{900\ \mathrm{nm}}`},
        {text:'Invert only after adding the two contributions.',math:String.raw`\lambda=\frac{600(900)}{600+900}\ \mathrm{nm}=360\ \mathrm{nm}`},
      ],
      check:'The direct photon carries more energy than either cascade photon. Its wavelength must be shorter than 600 nm.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Consider an ideal neutral molecule whose central atom has four equivalent single bonds to identical outer atoms and no lone pairs. A second molecule has three such bonds and one lone pair on its center. All bonds are polar with equal dipole magnitudes within each molecule. Using a tetrahedral domain model and adding only bond dipoles, what prediction follows?',
      correct:2,
      options:[
        {text:'Both molecules are nonpolar since all outer atoms are identical.',feedback:'Identical bonds cancel only if their directions close as vectors. The missing fourth bond matters.'},
        {text:'Both molecules retain net dipoles from their polar bonds.',feedback:'Four equal dipoles along the four tetrahedral directions sum to zero.'},
        {text:'The four-bond case has zero net dipole and the three-bond case has a nonzero one.',feedback:'A complete regular tetrahedron cancels vectorially. The three bond directions form a pyramid and leave a component on its symmetry axis.'},
        {text:'The three-bond case is planar and cancels, while the four-bond case is polar.',feedback:'The central lone pair occupies a fourth domain, taking the three bonds out of a common plane through the center.'},
      ],
      hint:'Place four equal arrows along a regular tetrahedron. Compare the sum before and after removing one arrow.',
      solution:[
        {text:'Symmetry gives a vanishing sum for four equivalent tetrahedral directions.',math:String.raw`\mathbf d_1+\mathbf d_2+\mathbf d_3+\mathbf d_4=\mathbf 0`},
        {text:'For three bonds, the vector sum in the ideal geometry is the negative of the missing fourth vector. A lone pair does not supply a fourth bond in this model.'},
      ],
      check:'Real lone pairs can change bond angles and electron distribution. The ideal argument predicts cancellation by symmetry without fixing the measured dipole magnitude.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A bookkeeping model uses the balanced conversion 2A + B → 2C. Initial inventories are 0.80 mol A, 0.30 mol B and 0.10 mol C. The reaction reaches 75% of the maximum feasible extent. An accounting step retains 80% of the total C then present. How much C appears in the retained inventory?',
      label:'Retained C', unit:'mol', value:0.44, abs:0.0006,
      slips:[
        {value:0.36,feedback:'That retains only newly made C. Include the C present at the start before applying the recovery fraction.'},
        {value:0.55,feedback:'That is the amount of C available before the 80% retention step.'},
      ],
      hint:'Separate the maximum possible extent, actual extent, product inventory and retained amount.',
      solution:[
        {text:'The unit extent consumes two A and one B. B limits the amount of progress.',math:String.raw`\xi_{\max}=\min(0.80/2,0.30)=0.30\ \mathrm{mol},\qquad \xi=0.75(0.30)=0.225\ \mathrm{mol}`},
        {text:'At this extent, add two C per unit extent to the original C and apply the retention fraction.',math:String.raw`n_{C,\rm retained}=0.80[0.10+2(0.225)]=0.440\ \mathrm{mol}`},
      ],
      check:'The remaining reactants are 0.35 mol A and 0.075 mol B, both nonnegative. The remaining unretained C is 0.110 mol.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An ideal gas inventory is separated between two rigid compartments at 300 K. A 2.0 L side contains only helium at 180 kPa absolute. A 3.0 L side contains only neon at 80 kPa absolute. The partition is removed in the model, with no leaks. The final uniform temperature is 350 K. Find the final helium partial pressure.',
      label:'Helium partial pressure', unit:'kPa', value:84, abs:0.08,
      slips:[
        {value:72,feedback:'This expands helium into the full volume at the original temperature. Its final temperature is higher.'},
        {value:140,feedback:'That is the final mixture pressure. Separate the helium inventory from the neon inventory.'},
      ],
      hint:'Each gas occupies the whole final volume. Follow only the number of helium atoms between the two ideal states.',
      solution:[
        {text:'The helium amount is conserved. Equate its initial and final ideal gas expressions.',math:String.raw`\frac{180(2.0)}{R(300)}=\frac{p_{\rm He}(5.0)}{R(350)}`},
        {text:'Both the occupied volume and absolute temperature change.',math:String.raw`p_{\rm He}=180(2.0/5.0)(350/300)=84.0\ \mathrm{kPa}`},
      ],
      check:'Neon contributes 56.0 kPa at the new temperature. The sum of the two partial pressures is 140 kPa.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'The two entries below give enthalpy changes for conversions between model phases at the same reference temperature and pressure. What is the enthalpy change per mole of A for A(s) → A(g)?',
      math:String.raw`\begin{array}{rl}2\,\mathrm{A(s)}\rightarrow2\,\mathrm{A(l)} &+18\ \mathrm{kJ}\\ 3\,\mathrm{A(g)}\rightarrow3\,\mathrm{A(l)} &-84\ \mathrm{kJ}\end{array}`,
      label:'Molar enthalpy change', unit:'kJ/mol', value:37, abs:0.04,
      slips:[
        {value:-19,feedback:'The gas-to-liquid step is written in the opposite direction. Reverse the enthalpy sign when reversing the conversion.'},
        {value:102,feedback:'The entries use two and three moles respectively. Normalize each to one mole before adding.'},
      ],
      hint:'Build a one-mole path from solid through liquid to gas. The intermediate phase must cancel.',
      solution:[
        {text:'Melting absorbs 18 kJ per two moles. Reversing the other process gives vaporization for the same material.',math:String.raw`\Delta H_{s\to l}=18/2=9,\quad\Delta H_{l\to g}=-(-84)/3=28\quad(\mathrm{kJ/mol})`},
        {text:'The liquid cancels from the summed conversion and the step enthalpies add.',math:String.raw`\Delta H_{s\to g}=9+28=+37\ \mathrm{kJ/mol}`},
      ],
      check:'The reverse path deposits gas as solid and releases 37 kJ per mole at these reference conditions.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'The equilibrium melting curve of a pure model material has a negative slope on a diagram of pressure versus absolute temperature. Melting absorbs heat. Within a small neighborhood of this point, what conclusion follows about the two phases and a small increase in pressure?',
      correct:0,
      options:[
        {text:'The liquid is denser and the melting temperature decreases.',feedback:'The negative slope requires a smaller specific volume on melting. Increasing pressure lowers the coexistence temperature.'},
        {text:'The liquid is denser and the melting temperature increases.',feedback:'A negative pressure-versus-temperature slope means that higher pressure pairs with lower melting temperature locally.'},
        {text:'The liquid is less dense and the melting temperature decreases.',feedback:'With positive latent heat and absolute temperature, a negative slope needs a negative change in specific volume.'},
        {text:'The liquid is less dense and the melting temperature increases.',feedback:'That sign combination would produce a positive melting-curve slope for positive latent heat.'},
      ],
      hint:'In the Clapeyron relation inspect the signs of latent heat, temperature and the volume change. Density is the reciprocal of specific volume.',
      solution:[
        {text:'For melting the higher-enthalpy phase is the liquid. A negative slope then fixes the sign of its volume change.',math:String.raw`\frac{dp}{dT}=\frac{L_f}{T(v_l-v_s)}<0\quad\Rightarrow\quad v_l<v_s`},
        {text:'A smaller specific volume means greater density. The reciprocal slope dT/dp is also negative, so higher pressure lowers the local melting temperature.'},
      ],
      check:'At a fixed temperature on the old boundary, increasing pressure favors the phase that takes up less volume.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Model atoms X, Y and Z have atomic numbers 9, 11 and 12 respectively. Compare X⁻, Y⁺ and Z²⁺ in a simple isoelectronic radius model. Which ordering from smallest radius to largest has the right physical basis?',
      correct:3,
      options:[
        {text:'X⁻, Y⁺, Z²⁺ because higher atomic number adds occupied shells',feedback:'The ions each have ten electrons. No new shell appears in this comparison.'},
        {text:'Y⁺, Z²⁺, X⁻ because a singly charged ion binds electrons most closely',feedback:'The magnitude of the net ionic charge alone does not determine the attraction on an electron. Compare nuclear charges at equal electron count.'},
        {text:'All three are equal because they have the same electron configuration',feedback:'Equal electron counts allow a useful comparison of nuclear attraction. Different proton counts still matter.'},
        {text:'Z²⁺, Y⁺, X⁻ because more protons attract the same ten electrons',feedback:'Each ion contains ten electrons. The higher nuclear charge draws the comparable electron cloud inward.'},
      ],
      hint:'Count electrons after ionization. Check whether shell occupation or nuclear charge changes across the set.',
      solution:[
        {text:'The negative ion gains one electron and the positive ions lose one and two respectively.',math:String.raw`9+1=11-1=12-2=10`},
        {text:'For comparable shielding and equal shell occupation, the larger proton count tends to contract the electron cloud.',math:String.raw`r(\mathrm{Z}^{2+})<r(\mathrm{Y}^{+})<r(\mathrm{X}^{-})`},
      ],
      check:'An ordering for neutral atoms would need to account for the different occupied shells. The ionic comparison holds that factor fixed.',
    }},
    {week:'03',task:discrete({
      kind:'number',
      prompt:'A model tetrahedral anion has a central X atom with 5 valence electrons and four identical O atoms with 6 each. The net charge is −3. A proposed drawing has four X–O single bonds, no X lone pairs and complete octets. How many lone pairs are present in the full drawing?',
      label:'Total lone pairs', unit:'count', value:12, abs:0.005,
      slips:[
        {value:16,feedback:'This counts every valence electron pair, including the four shared bond pairs.'},
        {value:9,feedback:'A negative charge adds electrons to the neutral-atom sum. Subtracting three would omit six electrons relative to the anion.'},
      ],
      hint:'Count total valence electrons with the signed charge correction. Subtract electrons already placed into bonds before pairing the rest.',
      solution:[
        {text:'Count valence electrons for neutral atoms, then account for the ion. A negative charge means extra electrons. Each single bond contains a pair shared by two atoms and enters the inventory only once.',math:String.raw`N_{\rm valence}=\sum_i N_i-q/e,\qquad q/e=-3`},
        {text:'Four single bonds use eight of the available electrons.',math:String.raw`N_e=5+4(6)+3=32,\qquad N_{\rm nonbond}=32-8=24`},
        {text:'The remaining electrons form twelve pairs, with three on each outer atom.',math:String.raw`N_{\rm lone}=24/2=12`},
      ],
      check:'Formal charges are +1 on the central atom and −1 on each oxygen. Their sum is the required −3.',
    },{count:['pair','pairs','lone pair','lone pairs']})},
    {week:'04',task:{
      kind:'choice',
      prompt:'For A + 2B → C, start with 0.50 mol A, 0.80 mol B and no C. Only this reaction occurs. Recovery gives 0.28 mol C, with an unknown collection fraction of at most one. What is the full feasible range of reaction extent?',
      correct:1,
      options:[
        {text:'It is exactly 0.28 mol because product and extent have the same coefficient.',feedback:'That equality also requires complete collection of everything produced.'},
        {text:'It lies between 0.28 and 0.40 mol, including both endpoints.',feedback:'Recovery gives a lower bound. Initial B gives an upper bound on reaction extent.'},
        {text:'It is exactly 0.40 mol because the limiting reactant is known.',feedback:'The limiting inventory caps possible progress. It need not have been completely consumed.'},
        {text:'It lies between 0.28 and 0.50 mol inclusive, with both endpoints feasible.',feedback:'An extent of 0.50 mol would require a full mole of B, more than the initial supply.'},
      ],
      hint:'Distinguish how much product had to exist for collection from how much could ever have been made.',
      solution:[
        {text:'With collection fraction r, recovered C is r times the extent. Since r cannot exceed one, at least 0.28 mol extent was required.',math:String.raw`0.28=r\xi,\qquad 0<r\le1`},
        {text:'Initial inventories place a separate upper bound.',math:String.raw`\xi\le\min(0.50,0.80/2)=0.40\ \mathrm{mol}`},
      ],
      check:'Complete collection at 0.28 mol and 70% collection at 0.40 mol both reproduce the reported amount.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A closed model system releases 2.60 kJ as heat while its volume shrinks from 4.2 to 1.2 L under constant external pressure of 150 kPa. There is no other work. Find the change in internal energy of the system.',
      label:'Internal-energy change', unit:'kJ', value:-2.15, abs:0.004,
      slips:[
        {value:-3.05,feedback:'Compression transfers work into the system. It offsets part of the heat loss.'},
        {value:-2.6,feedback:'Heat alone would give the internal-energy change at fixed volume with no other work. The volume changes here.'},
      ],
      hint:'Choose signs for heat into the system and work done on it. One kPa·L equals one joule.',
      solution:[
        {text:'Heat release makes q negative. Compression gives positive work on the system.',math:String.raw`w_{\rm on}=-150(1.2-4.2)=450\ \mathrm J=0.450\ \mathrm{kJ}`},
        {text:'Add the two transfers with their signs.',math:String.raw`\Delta U=q+w_{\rm on}=-2.60+0.450=-2.15\ \mathrm{kJ}`},
      ],
      check:'The system loses less internal energy than it releases as heat. The difference is the mechanical energy input.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A phase-change block of mass 0.60 kg starts as liquid at 333 K. At constant pressure it freezes at 313 K with latent heat 120 kJ/kg. Use constant heat capacities 2.50 kJ/(kg·K) in the liquid and 1.50 kJ/(kg·K) in the solid. In an equilibrium cooling calculation exactly 111 kJ leaves the block. Find its final temperature.',
      label:'Final temperature', unit:'K', value:303, abs:0.18,
      slips:[
        {value:313,feedback:'Check whether the withdrawn energy exceeds the sum required to cool to freezing and finish freezing.'},
        {value:307,feedback:'After the block solidifies, use the solid heat capacity for any further temperature drop.'},
      ],
      hint:'Budget the energy for liquid cooling and for complete freezing. Determine which heat capacity applies to the remaining energy.',
      solution:[
        {text:'The block releases 30 kJ to reach 313 K and a further 72 kJ on solidification.',math:String.raw`Q_{\rm liquid}=0.60(2.50)(20)=30,\quad Q_f=0.60(120)=72\quad(\mathrm{kJ})`},
        {text:'The remaining 9 kJ comes from the solid, whose heat capacity is 0.90 kJ/K.',math:String.raw`T_f=313-\frac{111-30-72}{0.60(1.50)}=303\ \mathrm K`},
      ],
      check:'The 10 K solid cooling interval releases 9 kJ. Adding that energy back to the other two stages recovers the specified 111 kJ.',
    }},
  ],
} satisfies Assessment
