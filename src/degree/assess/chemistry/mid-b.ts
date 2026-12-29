import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Chemistry for engineers · Midterm B', minutes:100,
  description:'Track atoms, charge and energy across the stated boundaries. Assume ideal gas behavior only where indicated. Rounded constants and model species are supplied for these written calculations.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A mass ledger records 5.000 g of a pure oxide X₂O₃ as containing 3.500 g of X. Take M(O) = 16.00 g/mol. Infer the molar mass of X in this idealized dataset.',
      label:'Molar mass of X', unit:'g/mol', value:56, abs:0.06,
      slips:[
        {value:112,feedback:'That is the contribution of both X atoms per mole of formula units. Divide by the X subscript.'},
        {value:160,feedback:'This is the molar mass of X₂O₃. Subtract the oxygen contribution and account for the two X atoms.'},
      ],
      hint:'Determine the oxygen mass by difference. Each formula unit contains three oxygen atoms and two X atoms.',
      solution:[
        {text:'The sample contains 1.500 g of oxygen. Account for the formula subscripts.',math:String.raw`n_{\rm O}=1.500/16=0.09375\ \mathrm{mol},\qquad n_{\rm X}=\tfrac23 n_{\rm O}=0.06250\ \mathrm{mol}`},
        {text:'Divide the given mass of X by the inferred amount of X atoms.',math:String.raw`M_{\rm X}=3.500/0.06250=56.00\ \mathrm{g/mol}`},
      ],
      check:'With this mass, the formula mass is 160 g/mol and the fraction due to X is 112/160 = 0.700.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two neutral model atoms have electron configurations [Ne]3s¹ and [Ar]4s¹. The core symbols represent filled shells. In the usual shielding model, which prediction best compares removal of the first electron?',
      correct:1,
      options:[
        {text:'The 4s atom is harder to ionize because its nucleus contains more protons.',feedback:'The deeper filled core and larger valence shell also change the effective attraction felt by the outer electron.'},
        {text:'The 4s electron is generally easier to remove because it occupies a more distant, shielded shell.',feedback:'The outer occupation is similar. Extra layers of core electrons and larger typical distance weaken binding down this group.'},
        {text:'One valence electron each gives equal ionization energies.',feedback:'The number of valence electrons leaves their occupied shell and binding energy unspecified.'},
        {text:'The 3s electron is easier to remove because a smaller atom has less core shielding.',feedback:'Weaker shielding at smaller distance generally strengthens attraction and increases removal energy.'},
      ],
      hint:'Compare the principal shell of the outer electron and the intervening core before using the proton count.',
      solution:[
        {text:'In each case first ionization removes a single outer s electron and restores a closed core.',math:String.raw`[\mathrm{Ne}]3s^1\rightarrow[\mathrm{Ne}],\qquad [\mathrm{Ar}]4s^1\rightarrow[\mathrm{Ar}]`},
        {text:'Moving from the third shell to the fourth places the outer electron beyond another filled shell. The model therefore predicts weaker binding for the 4s electron in this comparison.'},
      ],
      check:'This is a trend for similar neutral atoms within a group. A precise ionization energy would require additional information.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A bent triatomic model has bond dipoles of unequal lengths 2.0 and 3.0 in the same arbitrary dipole unit. The arrows both point away from the central atom and are separated by 120°. Neglect all other contributions. What is the magnitude of the molecular dipole in those units?',
      label:'Dipole magnitude in model units', unit:'', value:Math.sqrt(7), abs:0.004,
      slips:[
        {value:Math.sqrt(13),feedback:'The two directions are not perpendicular. Keep their dot product when squaring the sum.'},
        {value:Math.sqrt(19),feedback:'The cosine of 120° is negative. The cross term reduces the squared magnitude.'},
      ],
      hint:'Align one bond with +x, then resolve the other along and across that direction.',
      solution:[
        {text:'The x components nearly cancel. The transverse component comes from the second bond alone.',math:String.raw`d_x=2+3\cos120^\circ=0.5,\qquad d_y=3\sin120^\circ=3\sqrt3/2`},
        {text:'Compute the length of the resultant vector.',math:String.raw`|\mathbf d|=\sqrt{0.5^2+27/4}=\sqrt7\approx2.646`},
      ],
      check:'The resultant must lie between 1 and 5 by the triangle inequality. Exact cancellation would require equal and opposite dipoles.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A written inventory follows the sole model reaction A₂ + 3B₂ → 2AB₃. It starts with 90 mmol A₂ and 180 mmol B₂, with no product. Analysis reports 84 mmol AB₃ in the entire closed inventory. What percentage of the initial B₂ remains unreacted?',
      label:'Unreacted fraction', unit:'%', value:30, abs:0.04,
      slips:[
        {value:70,feedback:'This is the percentage of B₂ consumed. The question asks how much remains.'},
        {value:100*(180-84)/180,feedback:'The product and B₂ coefficients differ. Convert product amount to extent before finding reactant loss.'},
      ],
      hint:'Use the amount of product to recover actual extent. Compare remaining B₂ with its own initial amount.',
      solution:[
        {text:'Two product units form per extent. Three B₂ units disappear per extent.',math:String.raw`\xi=84/2=42\ \mathrm{mmol},\quad n_{B_2}=180-3(42)=54\ \mathrm{mmol}`},
        {text:'The reference for this percentage is the initial B₂ inventory.',math:String.raw`100(54/180)=30.0\%`},
      ],
      check:'The maximum feasible extent was 60 mmol. An actual extent of 42 mmol leaves both reactants present.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An ideal-gas calculation for a closed, rigid volume initially containing dry air and water vapor predicts, after cooling, a dry-air partial pressure of 76 kPa and a water partial pressure of 4.0 kPa if no condensation occurs. The equilibrium vapor pressure of pure water at the final temperature is 2.5 kPa. Assume equilibrium, negligible liquid volume and no dissolution. Which final state follows?',
      correct:3,
      options:[
        {text:'Total pressure 80 kPa and no liquid',feedback:'The trial water partial pressure exceeds its equilibrium vapor pressure at this temperature.'},
        {text:'Total pressure 76 kPa and all water condensed',feedback:'Some vapor remains at equilibrium over the liquid. The given vapor pressure is positive.'},
        {text:'Total pressure 78.5 kPa and no liquid',feedback:'Reducing the vapor inventory at fixed temperature and volume requires water to go somewhere within the closed system.'},
        {text:'Total pressure 78.5 kPa and some liquid water',feedback:'Water condenses until its vapor pressure is 2.5 kPa. The dry-air contribution remains 76 kPa.'},
      ],
      hint:'Compare each vapor’s trial partial pressure with its saturation constraint before adding the contributions.',
      solution:[
        {text:'Water would be supersaturated in the all-vapor trial. At equilibrium some water must leave the vapor phase.',math:String.raw`p_w=\min(4.0,2.5)=2.5\ \mathrm{kPa}`},
        {text:'Dry air remains in the gas and occupies essentially the same volume. Add its contribution at the final temperature.',math:String.raw`p_{\rm total}=76+2.5=78.5\ \mathrm{kPa}`},
      ],
      check:'At fixed final volume and temperature, the fraction of the original water remaining as vapor is 2.5/4.0 = 0.625.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A constant-pressure calorimeter model has vessel capacity 95 J/K, plus 120 g of liquid at 3.75 J/(g·K). A reaction of extent 0.0250 mol occurs while an independent source delivers 110 J directly to those surroundings. The vessel and liquid warm by 2.00 K. With no other energy exchange and only expansion work by the reaction, find its molar enthalpy change.',
      label:'Molar reaction enthalpy', unit:'kJ/mol', value:-39.2, abs:0.06,
      slips:[
        {value:-43.6,feedback:'This assigns all the warming to the reaction. Some heat came from the independent source.'},
        {value:39.2,feedback:'The positive energy received by the surroundings from the reaction is lost by the reaction itself.'},
      ],
      hint:'Calculate total energy gained by vessel and liquid. Subtract the contribution of the separate source before assigning the sign to the reaction.',
      solution:[
        {text:'Put the vessel and liquid on one side of an energy ledger. Both warm through the same interval. The reaction and the separate source each contribute to that warming.',math:String.raw`(C_{\rm vessel}+mc)\Delta T=-q_{\rm rxn}+Q_{\rm source}`},
        {text:'The surroundings gain energy from two distinct inputs.',math:String.raw`q_{\rm surr}=[95+120(3.75)](2.00)=1090\ \mathrm J,\qquad q_{\rm from\ reaction}=1090-110=980\ \mathrm J`},
        {text:'At constant pressure with only expansion work, the heat lost by the reacting system gives its enthalpy change. Express it per mole of extent.',math:String.raw`\Delta_r H=\frac{-0.980}{0.0250}=-39.2\ \mathrm{kJ/mol}`},
      ],
      check:'The reaction contributes 0.980 kJ and the other source 0.110 kJ. Their sum predicts the observed temperature rise.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'At 360 K on a model liquid–vapor coexistence curve the measured local slope is 3.2 kPa/K. Specific volumes are 0.0010 m³/kg in the liquid and 0.4010 m³/kg in the vapor. Use the Clapeyron relation to infer the specific enthalpy of vaporization.',
      label:'Specific enthalpy of vaporization', unit:'kJ/kg', value:460.8, abs:0.22,
      slips:[
        {value:3.2*360*.401,feedback:'The exact relation uses the volume change. Both specific volumes were supplied here.'},
        {value:3.2*360/.4,feedback:'Solving the slope relation for latent heat requires multiplication by the volume difference.'},
      ],
      hint:'Isolate the latent heat from the local slope relation. A kilopascal times a cubic meter is a kilojoule.',
      solution:[
        {text:'The specific volume gain is the vapor value minus the liquid value.',math:String.raw`\Delta v=0.4010-0.0010=0.4000\ \mathrm{m^3/kg}`},
        {text:'Multiply the boundary slope by absolute temperature and the change in specific volume.',math:String.raw`L=T\Delta v\frac{dp}{dT}=360(0.4000)(3.2)=460.8\ \mathrm{kJ/kg}`},
      ],
      check:'The positive slope and volume increase give positive latent heat, consistent with heat absorption on vaporization.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'Elemental analysis gives a pure molecular compound an empirical formula CH₂O. Rounded molar masses in g/mol are C = 12, H = 1 and O = 16. Which additional measurement is sufficient by itself to show that its molecular formula is C₃H₆O₃?',
      correct:2,
      options:[
        {text:'A carbon mass fraction of 40%',feedback:'Every whole-number multiple of the empirical formula has the same elemental mass fractions.'},
        {text:'An atom ratio H to O of two to one',feedback:'That ratio is already fixed by the empirical formula. It does not count empirical units per molecule.'},
        {text:'A molecular molar mass of 90 g/mol',feedback:'One empirical unit has molar mass 30 g/mol. The independent molecular mass fixes the multiplier at three.'},
        {text:'A mass of 30 g for one mole of empirical units',feedback:'That follows from the supplied empirical formula. The number of such units in a molecule remains unknown.'},
      ],
      hint:'List two different molecular formulas with the given ratios. Look for a measurement that changes when all subscripts double.',
      solution:[
        {text:'Any molecular candidate has a positive integer multiplier n on the empirical unit.',math:String.raw`(\mathrm{CH_2O})_n,\qquad M=30n\ \mathrm{g/mol}`},
        {text:'An independent molecular molar mass of 90 g/mol fixes n = 3. Ratios and mass percentages cancel the same multiplier.'},
      ],
      check:'Knowing the molecular formula alone still leaves the order and connectivity of atoms unspecified.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A model spectrum contains a photon emitted when a bound electron falls from −1.40 eV to −4.50 eV. Use hc = 1240 eV·nm and neglect recoil. Find its vacuum wavelength.',
      label:'Wavelength', unit:'nm', value:400, abs:0.45,
      slips:[
        {value:1240/4.5,feedback:'Use the gap between the two levels. The lower binding energy alone would be the gap from zero.'},
        {value:1240/5.9,feedback:'Both energies have the same reference and are negative. The transition spans their difference in magnitude.'},
      ],
      hint:'Draw both energies below zero and find the energy lost by the atom. The photon energy is positive.',
      solution:[
        {text:'Subtract final energy from initial energy.',math:String.raw`E_\gamma=(-1.40)-(-4.50)=3.10\ \mathrm{eV}`},
        {text:'Use consistent electronvolt units in hc and in the energy denominator.',math:String.raw`\lambda=\frac{1240\ \mathrm{eV\,nm}}{3.10\ \mathrm{eV}}=400\ \mathrm{nm}`},
      ],
      check:'The photon carries less energy than would be released by a fall from zero to the final level, so its wavelength is longer than 276 nm.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A paper proposes this ionic bookkeeping equation for a metal changing oxidation state. The metal atoms balance. Which edit also conserves net charge while preserving the stated metal ions?',
      math:String.raw`3\,\mathrm{M}^{2+}\longrightarrow3\,\mathrm{M}^{3+}`,
      correct:0,
      options:[
        {text:'Add three electrons on the right.',feedback:'The initial charge is +6. Three electrons lower the right-side total from +9 to +6.'},
        {text:'Add three electrons on the left.',feedback:'That would decrease the initial net charge to +3 while the right stays +9.'},
        {text:'Add one electron on the right.',feedback:'Each of three ions changes by one positive charge unit. One electron accounts for just one ion.'},
        {text:'Replace the coefficient of M³⁺ with two.',feedback:'That balances charge alone but loses a metal atom from the written inventory.'},
      ],
      hint:'Add the signed charges on each side including the coefficients. An electron contributes −1 in these units.',
      solution:[
        {text:'The metal count is already fixed, while the products have three extra positive charge units.',math:String.raw`Q_L/e=3(2)=6,\qquad Q_R/e=3(3)=9`},
        {text:'Include the three electrons lost by the metals on the right.',math:String.raw`3\,\mathrm M^{2+}\longrightarrow3\,\mathrm M^{3+}+3e^-`},
      ],
      check:'This is a half-reaction. In a full balance another process would account for the released electrons.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A model gas mixture contains only helium and neon. At 300 K and 124.71 kPa absolute the measured density is 0.680 g/L. Treat both as ideal. With R = 8.314 kPa·L/(mol·K) and molar masses 4.00 and 20.00 g/mol respectively, what is the neon mole percentage?',
      label:'Neon mole percentage', unit:'%', value:60, abs:0.09,
      slips:[
        {value:40,feedback:'That is the mole percentage of helium. Neon is the heavier species in this pair.'},
        {value:100*12/13.6,feedback:'This is neon’s share of total mass. Molar composition counts particles.'},
      ],
      hint:'Obtain the mean molar mass from density and the ideal gas relation. In an ideal mixture that mean is linear in mole fraction.',
      solution:[
        {text:'For the whole ideal mixture, divide its mass by the total amount of gas. Replace amount per volume with the ideal-gas value. The liter units cancel against those in density.',math:String.raw`\bar M=\frac{m/V}{n/V}=\frac{\rho}{p/(RT)}`},
        {text:'A mole occupies 20 L under these conditions. Its mass gives the mixture molar mass.',math:String.raw`\bar M=\rho RT/p=0.680(8.314)(300)/124.71=13.60\ \mathrm{g/mol}`},
        {text:'Let x be the neon mole fraction. Solve the two-component weighted mean.',math:String.raw`13.60=4(1-x)+20x,\quad x=0.600=60.0\%`},
      ],
      check:'One mole of mixture contains 12.0 g of neon and 1.60 g of helium. Their sum recovers the inferred mass.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A model thermal store of total mass 1.50 kg is initially a solid–liquid mixture at its melting temperature. Removing 96 kJ at constant pressure leaves a fully solid store 12 K below melting. Use latent heat 160 kJ/kg and solid heat capacity 2.0 kJ/(kg·K). Neglect heat exchange with hardware and any supercooling. What mass was liquid initially?',
      label:'Initial liquid mass', unit:'kg', value:0.375, abs:0.0007,
      slips:[
        {value:0.6,feedback:'The final solid has also cooled by 12 K. Only part of the 96 kJ corresponds to freezing.'},
        {value:0.25,feedback:'This is the initial liquid mass fraction. Multiply by the full store mass to find kilograms.'},
      ],
      hint:'Work backward from the final solid. First bring all of it back to the melting temperature in an energy ledger.',
      solution:[
        {text:'Separate the two stages. Only the liquid still present must freeze, but the entire store then cools through 12 K as a solid. Those two energy terms therefore use different masses.',math:String.raw`Q_{\rm removed}=m_{l,0}L_f+m_{\rm total}c_s\Delta T_{\rm drop}`},
        {text:'Cooling the fully solid store releases sensible energy. The rest comes from the initial liquid fraction freezing.',math:String.raw`Q_s=1.50(2.0)(12)=36\ \mathrm{kJ},\qquad Q_f=96-36=60\ \mathrm{kJ}`},
        {text:'Each kilogram of freezing liquid releases 160 kJ.',math:String.raw`m_l=60/160=0.375\ \mathrm{kg}`},
      ],
      check:'One quarter of the store was initially liquid. That fraction lies between zero and one, as required for the proposed mixture.',
    }},
  ],
} satisfies Assessment
