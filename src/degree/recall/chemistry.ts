import figures03 from '../figures/returns/chemistry/03'
import figures07 from '../figures/returns/chemistry/07'
import figures08 from '../figures/returns/chemistry/08'
import figures14 from '../figures/returns/chemistry/14'
import {withWords} from '../unitWords'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Convert sample mass to the amount of a constituent using formula subscripts.",
    checks:[
      withWords(numerical("A dry 30.0 g sample is 85.0% Al₂O₃ by mass. The remaining material contains no aluminum. Use 102 g/mol for Al₂O₃. How many moles of aluminum atoms are in the sample?",
        "Aluminum amount", "mol", .5, .0005,
        "First isolate the mass of oxide. Each formula unit contains more than one aluminum atom.", [
          text("The oxide mass is 0.850 × 30.0 = 25.5 g. Dividing by 102 g/mol gives 0.250 mol of formula units."),
          text("Each unit contains two Al atoms. Their amount is 2 × 0.250 = 0.500 mol."),
        ], "The corresponding oxygen amount is 0.750 mol, preserving the 2 to 3 atom ratio.",
        [[.25, "This is the amount of Al₂O₃ formula units. Each supplies two aluminum atoms."]])),
      decide("A formula unit of a salt contains two metal atoms and three identical X groups. Each X group contains four oxygen atoms. How many moles of oxygen atoms accompany one mole of metal atoms?", [
          ["12 mol","This many oxygen atoms occur per formula unit, which also has two metal atoms."],
          ["6 mol","Twelve oxygen atoms accompany two metal atoms in each unit."],
          ["4 mol","Four counts a single X group. The formula contains three such groups."],
        ], 1, "Count both elements in a complete formula unit.", [
          text("Three groups with four oxygen atoms each give twelve oxygen atoms per unit."),
          text("Divide by the two metal atoms to get six oxygen atoms per metal atom. The ratio also holds for molar amounts."),
        ], "Half a mole of formula units supplies one mole of metal atoms and six moles of oxygen atoms."),
    ]
  },
  {
    week:"02", anchor:1, objective:"Infer an isotopic atom fraction from a weighted mean mass.",
    checks:[
      decide("An idealized element has two isotopes at 20 and 24 atomic mass units. Its mean atomic mass in a batch is 21 units. Which atom fraction is correct?", [
          ["Half the atoms have mass 24.","Equal counts would put the mean at 22."],
          ["Three quarters have mass 24.","That would put the mean at 23, near the heavy isotope."],
          ["One quarter have mass 24.","The mean is one quarter of the way from 20 to 24."],
        ], 2, "Each heavy atom adds four mass units compared with a light atom.", [
          text("With heavy fraction f the mean is 20(1 − f) + 24f = 20 + 4f."),
          text("Setting this equal to 21 gives f = 0.25."),
        ], "Three atoms at 20 and one at 24 average to 21."),
      numerical("A two-isotope sample has a mean molar mass of 64.70 g/mol. Use isotope molar masses 63.0 and 65.0 g/mol. What percentage of the atoms are the lighter isotope?",
        "Light atom fraction", "%", 15, .01,
        "Measure how far the mean sits below the heavier endpoint.", [
          text("Replacing a heavy atom by a light atom changes the molar-mass contribution by 2.0 g/mol times its atom fraction."),
          text("The mean lies 0.30 g/mol below 65.0. The light fraction is 0.30/2.0 = 0.15, or 15%."),
        ], "The complementary 85% heavy fraction gives 0.15 × 63 + 0.85 × 65 = 64.70 g/mol.",
        [[85, "This is the fraction of heavier atoms. The requested fraction counts the lighter isotope."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:4, objective:"Combine equal bond dipoles as vectors using the molecular geometry.",
    checks:[
      numerical("In a planar dipole model two equal vectors of magnitude 2D point at +60° and −60° from +x. A third vector of magnitude 2.6D points along −x. Here D is a positive reference magnitude. What is the magnitude of the total dipole divided by D?",
        "Relative magnitude", "", 0.6, 0.001,
        "Combine the mirror pair first. Does the third vector reinforce their sum or oppose it?", [
          text("The vertical parts cancel. Each of the first two vectors contributes 2D cos 60° = D along +x."),
          text("The horizontal sum is 2D − 2.6D = −0.6D. It points left, so its magnitude divided by D is 0.6."),
        ],
        "If the third vector had magnitude 2D, all three would cancel. The extra 0.6D is the residual.",
        [[-0.6, "The negative sign describes the horizontal component. A magnitude is nonnegative."]]),
      decide("Four equal bond dipoles point from a center toward the corners of a square in one plane. If only one dipole doubles in magnitude, what is the direction of the net dipole?", [
          ["Along the strengthened bond","The original four cancel. Only the added contribution survives."],
          ["Opposite the strengthened bond","The opposite bond still cancels just the original part of that dipole."],
          ["There is no net dipole","The opposite pairs no longer both have equal magnitudes."],
        ], 0, "Separate the change from the original symmetric arrangement.", [
          text("Before the change, each vector has an equal opposite. Their vector sum is zero."),
          text("Doubling one adds another vector in its direction, so the resultant follows that strengthened bond."),
        ], "The new magnitude equals one original bond dipole, even though the strongest bond now has twice that magnitude."),
    ]
  },
  {
    week:"04", anchor:2, objective:"Use stoichiometric coefficients to find reaction extent, product amount and leftover reactant.",
    checks:[
      decide("A closed ideal batch follows 3A + B → 2C to completion with no side reaction. It starts with 1.5 mol A, 0.8 mol B and no C. Which amount remains?", [
          ["0.7 mol A","Subtracting equal amounts assumes a one-to-one reaction."],
          ["0.3 mol B","All A reacts, using one third that amount of B."],
          ["0.2 mol B","The amount of B consumed is fixed by the 3 to 1 ratio and the available A."],
        ], 1, "Compare the available amounts divided by their reaction coefficients.", [
          text("A permits 1.5/3 = 0.5 mol of reaction extent. B permits 0.8 mol, so A is limiting."),
          text("The reaction consumes 0.5 mol B. The remaining B is 0.8 − 0.5 = 0.3 mol."),
        ], "The 1.0 mol C produced equals twice the reaction extent."),
      {...numerical("In an ideal closed batch the only conversion is A + 3B → 4C. Begin with 0.90 mol A and 1.80 mol B. No C is initially present. What maximum amount of C can be produced with this reaction alone?",
        "Product amount", "mol", 2.4, 0,
        "Find how many reaction units each starting material could support.", [
          text("A permits 0.90 mol of extent. B permits 1.80/3 = 0.60 mol. The smaller amount controls."),
          text("Multiply 0.60 mol by the product coefficient four. The maximum output is 2.40 mol C."),
        ],
        "Producing that amount leaves 0.30 mol A and no B. Any extra C would require more B.",
        [[3.6, "The supply of A alone could produce 3.60 mol C, but that would demand 2.70 mol B."]]),context:"specified limit",
        limitFeedback:{
          below:"Some of both reactants could still be consumed. Divide the available amounts by their coefficients to find the first one to run out.",
          above:"This output would use more reactant than the batch holds. Back-calculate the required moles of B from the proposed moles of C.",
        }},
    ]
  },
  {
    week:"05", anchor:4, objective:"Recover a gas component’s partial pressure using absolute pressure and a clearly specified composition basis.",
    checks:[
      numerical("An ideal sample contains only water vapor, argon and nitrogen at 160 kPa absolute. Argon accounts for 20% of the dry gas by mole and has partial pressure 29 kPa. Find the nitrogen partial pressure.",
        "Nitrogen pressure", "kPa", 116, 0.01,
        "Compare the amounts of the two dry gases. Their ratio also gives the ratio of their partial pressures.", [
          text("The dry gas contains four times as much nitrogen as argon. Their partial pressures are in the same 80 to 20 ratio."),
          text("The nitrogen contributes 4 × 29 = 116 kPa. The wet total would give the wrong basis for the dry fraction."),
        ],
        "The two dry pressures sum to 145 kPa. Water accounts for the 15 kPa difference from the full sample.",
        [[128, "This assigns 80% of the wet pressure to nitrogen. Water vapor contributes to the wet total but is excluded from the dry basis."]]),
      decide("A rigid vessel holds two nonreacting ideal gases at fixed temperature. Extra gas B is then introduced without removing gas A. The final volume and temperature equal their starting values. How does A’s partial pressure change?", [
          ["It rises with total pressure.","The rise belongs to the additional B molecules. The amount of A is unchanged."],
          ["It falls with A’s mole fraction.","The total pressure also changes, offsetting that decrease in fraction."],
          ["It stays fixed while total pressure rises.","For A, the amount, temperature and volume in its own pressure relation all stay fixed."],
        ], 2, "Write the ideal pressure relation using only the amount of A.", [
          text("For a component in an ideal mixture, pₐ = nₐRT/V. Each factor on the right is unchanged."),
          text("Adding B increases total pressure and lowers A’s mole fraction, leaving their product unchanged."),
        ], "Doubling the total amount at fixed temperature and volume would halve A’s fraction and double total pressure."),
    ]
  },
  {
    week:"06", anchor:3, objective:"Separate the heat gained by the surroundings from the signed reaction enthalpy per mole.",
    checks:[
      decide("At constant pressure a reaction warms its surroundings by 3 K. The combined surroundings heat capacity is 2 kJ/K. There is no external heat leak and the reaction does only expansion work. What is the enthalpy change of this reaction batch?", [
          ["−6 kJ","The surroundings gained 6 kJ supplied by the reacting system."],
          ["+6 kJ","The positive sign belongs to the surroundings, which warmed."],
          ["−1.5 kJ","Dividing a temperature change by heat capacity does not produce energy."],
        ], 0, "State which side of the energy balance gains heat.", [
          text("The surroundings gain 2 × 3 = 6 kJ. The reaction therefore transfers −6 kJ as heat."),
          text("At constant pressure with only expansion work, the reaction enthalpy change equals this signed heat."),
        ], "Doubling the heat capacity would halve the temperature rise for the same heat transfer."),
      numerical("A constant-pressure reaction consumes 0.080 mol of A and cools its surroundings by 1.6 K. Their combined heat capacity is 1.5 kJ/K. Ignore external losses and work other than expansion. What is the signed enthalpy change per mole of A consumed?",
        "Molar change", "kJ/mol", 30, .01,
        "A temperature drop means the surroundings release heat.", [
          text("The surroundings lose 1.5 × 1.6 = 2.4 kJ, so the batch absorbs 2.4 kJ."),
          text("At constant pressure divide +2.4 kJ by 0.080 mol to obtain +30 kJ/mol of A."),
        ], "A batch consuming half as much A at the same molar change would absorb 1.2 kJ.",
        [[-30, "The negative change describes the surroundings per mole reacted. The reaction absorbs the released heat."]]),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:3, objective:"Track sensible heating separately from energy available for a phase change.",
    checks:[
      numerical("A sealed movable-piston cell holds 0.80 kg of a pure substance at its melting temperature. Initially 20% of its mass is liquid. At fixed pressure the cell receives 52 kJ as heat and loses 12 kJ to the room. Use a latent heat of fusion of 125 kJ/kg. Assume equilibrium, no other transitions, negligible container heat capacity and only pressure–volume work. What percentage of the mass is liquid at the end?",
        "Final liquid fraction", "%", 60, 0.01,
        "Count liquid already present, then find how much more the net heat could melt.", [
          text("The net heating is 52 − 12 = 40 kJ. It melts 40/125 = 0.32 kg, less than the 0.64 kg of solid available."),
          text("Initially 0.16 kg was liquid. The final fraction is (0.16 + 0.32)/0.80 = 0.60, or 60%."),
        ],
        "Both phases remain, so the temperature stays fixed. The remaining 0.32 kg of solid would require another 40 kJ to melt.",
        [[40, "This gives the share newly melted. Some liquid was present before heating began."]]),
      decide("A pure substance is part liquid and part solid in equilibrium at fixed pressure. A small amount of heat is removed, leaving both phases present. Which change follows for positive latent heat of fusion?", [
          ["The liquid fraction increases at constant temperature.","Melting would require added heat."],
          ["The solid fraction increases at constant temperature.","Freezing releases heat while both phases remain at their common transition temperature."],
          ["Both phases cool with unchanged proportions.","Coexistence of these phases at the fixed pressure sets the temperature."],
        ], 1, "Which direction of phase change releases energy?", [
          text("Solidification lowers the enthalpy by the latent heat times the mass that freezes."),
          text("The temperature stays at the coexistence value while the solid fraction grows."),
        ], "Once the last liquid freezes, further heat removal can cool the solid."),
    ]
  },
  {
    drawings:figures08,
    week:"08", anchor:3, objective:"Update dissolved amount and total volume independently through withdrawal and replacement.",
    checks:[
      decide("A well-mixed tank contains a dissolved nonvolatile salt. Only solvent evaporates until the measured solution volume is three quarters of its initial value. No salt reacts or precipitates. How does the concentration in mol/L change?", [
          ["It rises by one third.","The same dissolved amount occupies three quarters of the original volume, so the concentration becomes four thirds of its initial value."],
          ["It rises by one quarter.","The volume falls by one quarter. Concentration varies inversely with the remaining volume fraction."],
          ["It stays the same.","Draining well-mixed solution could preserve concentration. Here the vapor carries away no salt."],
        ], 0, "Keep a separate account of moles of salt and liters of solution.", [
          text("Let n be the dissolved amount and V the original volume. The final concentration is n/(0.75V) = (4/3)(n/V)."),
          text("Subtract the original concentration to get an increase of (1/3)(n/V), or one third of the initial concentration."),
        ], "For example, 6 mol in 4 L gives 1.5 mol/L. The same 6 mol in 3 L gives 2 mol/L."),
      numerical("A well-mixed 20 L tank holds 0.60 mol/L of dissolved salt. Remove 5 L, replace it with pure water to 20 L and mix. Repeat the same withdrawal and refill once more. Assume no reaction or precipitation. Find the final concentration.",
        "Concentration", "mol/L", .3375, .0005,
        "The second withdrawal acts on a more dilute solution.", [
          text("Each withdrawal removes one quarter of the current salt. Refilling restores the original volume without adding salt."),
          text("The concentration after two cycles is 0.60 × 0.75² = 0.3375 mol/L."),
        ], "The tank starts with 12 mol. It loses 3 mol first and then 2.25 mol, leaving 6.75 mol in 20 L.",
        [[.3, "Removing 10 L at the original concentration ignores dilution before the second withdrawal."]]),
    ]
  },
  {
    week:"09", anchor:3, objective:"Distinguish a constant fractional decay from a constant absolute loss.",
    checks:[
      numerical("A dissolved tracer obeys first-order loss at fixed temperature. Its concentration drops from 36 to 12 mmol/L in 20 min. With the same conditions throughout, what concentration is expected after a further 10 min?",
        "Concentration", "mmol/L", 12/Math.sqrt(3), .005,
        "Two equal ten-minute decay factors multiply to the twenty-minute factor.", [
          text("A 20 min interval leaves one third of the starting amount. First-order decay repeats its fractional change over equal time intervals."),
          text("The 10 min factor is the positive square root of 1/3. The prediction is 12/√3 ≈ 6.93 mmol/L."),
        ], "At 40 min the prediction would be 4 mmol/L. The 30 min value lies between 12 and 4.",
        [[6, "Halving the concentration assumes a ten-minute half-life. Two such halves would have left a quarter after 20 min."]]),
      decide("At fixed volume and temperature a species’ concentration at four equally spaced times is 40, 30, 22.5 and 16.875 mmol/L. Treat values as exact. Which observed pattern supports a first-order loss model?", [
          ["A constant loss of 10 mmol/L per interval","The losses are 10, 7.5 and 5.625 mmol/L."],
          ["A constant increment of reciprocal concentration","The reciprocal increments grow as the concentrations fall."],
          ["A constant remaining fraction of 0.75 per interval","Each value is three quarters of its predecessor, as expected for exponential decay."],
        ], 2, "Divide each concentration by the one immediately before it.", [
          text("The ratios 30/40, 22.5/30 and 16.875/22.5 all equal 0.75."),
          text("The first-order model predicts this fixed ratio for equal time differences. The observations support it without establishing a unique molecular mechanism."),
        ], "At a new starting concentration, the model predicts the same ratio over one interval at this temperature."),
    ]
  },
  {
    week:"10", anchor:1, objective:"Compare a dimensionless reaction quotient with its equilibrium constant to predict the initial net direction.",
    checks:[
      decide("For 2A ⇌ B at fixed temperature, K = 3. The dimensionless activities are 0.40 for A and 0.60 for B. Which initial net direction is thermodynamically favored?", [
          ["Reverse, toward A","The quotient is 3.75, above K. Converting B back to A reduces it."],
          ["Forward, toward B","Using only one factor of A gives 1.5, but the reactant coefficient is two."],
          ["Neither, because K exceeds one","The direction depends on the current quotient compared with K."],
        ], 0, "Use each stoichiometric coefficient as a power of the corresponding activity.", [
          text("The quotient is 0.60/(0.40)² = 3.75. It exceeds the equilibrium value of 3."),
          text("Reaction toward A lowers the numerator and raises the denominator. This drives the quotient toward equilibrium."),
        ], "At the same A activity, a B activity of 0.48 would give equilibrium."),
      numerical("For A + 2B ⇌ C the equilibrium constant at a stated temperature is 8. At equilibrium the dimensionless activities of A and B are 0.20 and 0.25. Find the activity of C.",
        "Activity", "", .1, .0001,
        "The activity of B enters the quotient twice.", [
          text("At equilibrium, rearrange the activity quotient to solve for the product.", String.raw`K=\frac{a_C}{a_Aa_B^2}\quad\Longrightarrow\quad a_C=K a_Aa_B^2`),
          text("Multiply 8 × 0.20 × 0.25² = 0.100."),
        ], "Substituting the result gives 0.100/0.0125 = 8, matching the equilibrium constant.",
        [[.4, "A single factor of B would correspond to A + B ⇌ C. Here its coefficient is two."]]),
    ]
  },
  {
    week:"11", anchor:4, objective:"Compute equilibrium solubility from an ion product with the correct stoichiometric powers.",
    checks:[
      numerical("A sparingly soluble salt MX₂ dissolves as M²⁺ and two X⁻ ions. Excess solid is present in pure water. With ideal dilute activities based on 1 mol/L, Ksp = 3.2 × 10⁻⁸, and no other reactions, find the molar solubility.",
        "Solubility", "mol/L", .002, .000005,
        "Let s be the amount of salt dissolved per liter. How much X⁻ appears?", [
          text("The ion concentrations in mol/L are s for M²⁺ and 2s for X⁻. The product is s(2s)² = 4s³."),
          text("Thus s³ = 8 × 10⁻⁹ and s = 0.0020 mol/L."),
        ], "The X⁻ concentration is 0.0040 mol/L. Multiplying its square by 0.0020 recovers the stated constant.",
        [[.004, "This is the anion concentration. Each mole of dissolved salt gives two moles of that ion."]]),
      decide("A 1-to-1 salt MX dissolves as M⁺ and X⁻ in pure water. Excess solid is present at equilibrium. Add a small amount of fully soluble NaX at fixed temperature and negligible volume change. Treat M⁺ and Na⁺ as distinct. Assume ideal dilute behavior and no other reactions. What happens as the system settles?", [
          ["More MX dissolves to restore the old ion ratio.","The equilibrium condition fixes a product, so the ion concentrations need not remain equal."],
          ["Some MX precipitates and dissolved M⁺ decreases.","The added common ion initially raises the ion product above its equilibrium value."],
          ["The original M⁺ level stays fixed because Ksp is fixed.","With more X⁻ in solution, the same product requires less M⁺."],
        ], 1, "Compare the ion product immediately before and after the addition.", [
          text("The initial saturated product equals Ksp. Raising only the X⁻ concentration makes the product too large."),
          text("Precipitation removes equal amounts of both ions until the product again equals Ksp. The new M⁺ concentration is lower."),
        ], "The extra dissolved X⁻ from the added salt leaves X⁻ more abundant than M⁺ at the new equilibrium."),
    ]
  },
  {
    week:"12", anchor:2, objective:"Distinguish a standard free-energy crossover from the actual direction at a specified composition.",
    checks:[
      decide("A reaction has ΔH° > 0 and ΔS° > 0, treated as constant over the temperature range of interest. At a temperature above ΔH°/ΔS°, which conclusion is justified without a reaction quotient?", [
          ["The forward rate must be rapid.","Neither an energy sign nor a temperature threshold fixes the kinetic barrier."],
          ["Every possible mixture favors the forward reaction.","The actual driving force also contains a composition term."],
          ["The standard reaction Gibbs energy is negative.","The standard entropy term TΔS° exceeds the positive standard enthalpy."],
        ], 2, "Separate the standard-state expression from the correction for the actual mixture.", [
          text("In consistent units, ΔG° = ΔH° − TΔS°. The stated inequality makes this difference negative."),
          text("For a particular mixture ΔG = ΔG° + RT ln Q. A sufficiently large Q can reverse the sign."),
        ], "At equilibrium ΔG is zero even when ΔG° is negative."),
      {...numerical("Use constant values ΔH° = +27.0 kJ/mol and ΔS° = +75.0 J/(mol·K) for a reaction from 290 to 420 K. At what temperature in that range does the standard reaction Gibbs energy vanish?",
        "Crossover temperature", "K", 360, 0,
        "Convert both energy terms to the same units. At the crossing, which two terms balance?", [
          text("Setting ΔG° = ΔH° − TΔS° to zero gives TΔS° = ΔH°. The positive entropy term grows with temperature."),
          text("Use 27,000 J/mol for ΔH°. Dividing by 75.0 J/(mol·K) gives 360 K."),
        ],
        "At 290 K the standard change is +5.25 kJ/mol. At 420 K it is −4.50 kJ/mol, placing the crossing inside the stated range.",
        [[0.36, "The enthalpy uses kilojoules and the entropy uses joules. Reconcile the factor of 1000 before dividing."]]),context:"specified limit",
        limitFeedback:{
          below:"At this lower temperature the standard entropy term is too small. Check that enthalpy and entropy use the same energy unit.",
          above:"Here the standard entropy term already exceeds the enthalpy. Locate their balance on the absolute temperature scale.",
        }},
    ]
  },
  {
    week:"13", anchor:4, objective:"Convert electrochemical charge to dissolved metal while accounting for electron count and current efficiency.",
    checks:[
      numerical("A metal forms M³⁺ ions. Of 965 C of measured anodic charge, 75% goes to this dissolution reaction. Use F = 96,500 C/mol of electrons and molar mass 54 g/mol. How much metal dissolves?",
        "Mass loss", "g", .135, .0001,
        "Separate the charge due to dissolution and count three electrons per atom.", [
          text("The useful charge corresponds to 0.75 × 965/96,500 = 0.0075 mol electrons."),
          text("Three electrons leave each metal atom, so 0.0025 mol metal dissolves. Multiplying by 54 g/mol gives 0.135 g."),
        ], "At full current efficiency the mass loss would be 0.180 g. The stated efficiency gives three quarters of that.",
        [[.405, "This multiplies moles of electrons directly by the metal molar mass. Each mole of metal supplies three moles of electrons."]]),
      decide("Two specimens of equal molar mass dissolve under equal anodic charge, entirely through metal dissolution. One forms singly charged positive ions, the other doubly charged positive ions. Which mass loss is greater?", [
          ["The singly charged case loses twice as much mass.","Equal electron amounts remove twice as many singly charged atoms."],
          ["The doubly charged case loses twice as much mass.","Supplying twice as many electrons per atom reduces the number of atoms needed for the charge."],
          ["The losses are equal.","Equal charge fixes the electron count. The number of atoms also depends on valence."],
        ], 0, "Compare the metal atoms that supply two electrons in each reaction.", [
          text("The metal amount dissolved equals charge divided by F and by the electrons per ion."),
          text("The singly charged material loses twice as many moles. Equal molar masses preserve that ratio for mass."),
        ], "Changing the molar masses would require comparing mass per mole of electrons."),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:2, objective:"Count fractional sites in a cubic cell and use the actual material content to calculate density.",
    checks:[
      decide("A crystal repeats a cubic cell with an A atom at every corner and a B atom at every face center. All these sites are fully occupied and there are no other atoms. What is the bulk ratio of A atoms to B atoms?", [
          ["4 to 3","Counting eight corners and six faces as whole sites counts shared atoms repeatedly. Corner and face sites have different sharing factors."],
          ["1 to 3","The corners supply one A atom per cell and the face centers supply three B atoms per cell."],
          ["1 to 6","The corner count accounts for sharing. Each face atom also belongs to a neighboring cell."],
        ], 1, "How many cells meet at a corner? How many meet at a face?", [
          text("Each of the eight corner sites contributes one eighth of an A atom to a cell. Together they give one A."),
          text("Each of the six face sites contributes one half of a B atom. The cell contains three B on average for every one A."),
        ], "Count the sites of one cell with periodic boundaries. Only one corner is distinct, and the three pairs of opposite faces supply three distinct centers."),
      numerical("In a model cubic crystal every corner site is occupied. There is one interior site per cell, vacant in 25% of the cells. All atoms are identical and no other sites exist. Use edge 0.250 nm, molar mass 30.0 g/mol and 6.00 × 10²³ atoms/mol. Neglect surface effects and changes of edge with occupancy. Find the bulk density in g/cm³.",
        "Density", "g/cm³", 5.6, 0.005,
        "Average the interior count over many cells. Fractional sharing at corners has a different cause.", [
          text("Eight shared corners supply one atom per cell. The interior contributes another 0.75 on average, giving 1.75 atoms."),
          text("The edge is 2.50 × 10⁻⁸ cm. Use the mass per cell and cube the edge.", String.raw`\rho=\frac{1.75(30.0)/(6.00\times10^{23})}{(2.50\times10^{-8})^3}\ \mathrm{g/cm^3}=5.60\ \mathrm{g/cm^3}`),
        ],
        "Four cells contain seven atoms on average. Fully occupied cells would contain eight at the same volume, giving 6.40 g/cm³.",
        [[6.4, "That value counts an atom at every interior site. A quarter of those sites are vacant."]]),
    ]
  },
] satisfies RecallPair[]
