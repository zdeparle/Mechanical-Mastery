import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "callister",
    "section": "2.2",
    "page": 19,
    "end": 19,
    "viewer": 47,
    "focus": "Keep the element name attached to each mole count. Independent measurements in grams and moles can test one formula.",
    "ask": "Two records describe the same pure Al₂O₃ sample. One lists 0.30 mol of oxygen atoms and the other 8.1 g of aluminum. Taking the molar mass of aluminum as 27 g/mol, can both be correct?",
    "explain": "The oxygen count corresponds to 0.30/3 = 0.10 mol of oxide formula units. That requires 0.20 mol of aluminum atoms, or 5.4 g. The second record implies 0.30 mol of aluminum atoms, so the two reports cannot describe this same pure oxide."
  },
  {
    "week": "02",
    "book": "callister",
    "section": "2.4",
    "page": 26,
    "end": 27,
    "viewer": 54,
    "focus": "Compare an atom’s tendency to attract electrons in a bond with the charge assigned to an ion. They describe different things.",
    "ask": "A materials note claims that fluorine and chlorine must attract shared electrons equally because either can form a singly negative ion. Which atom should pull more strongly in a bond between the two according to the periodic trend?",
    "explain": "Fluorine lies above chlorine in the same group and has higher electronegativity. Shared electrons are drawn toward fluorine. A formal charge of −1 in separate ionic compounds does not measure that attraction."
  },
  {
    "week": "03",
    "book": "callister",
    "section": "2.7",
    "page": 38,
    "end": 38,
    "viewer": 66,
    "focus": "Separate the dipole of one molecule from the average dipole of a group. Consider one molecule turning around without changing any bonds.",
    "ask": "In a film model, each identical molecule has a permanent dipole of 2.0 D, where D denotes debye. Half point along +x and half along −x. Does a zero mean dipole prove the molecules are nonpolar, and what mean would a 60% to 40% split favoring +x give?",
    "explain": "With equal populations the opposite vectors cancel in the average while each molecule retains its own dipole. Reorientation changes that balance. With the new split the mean x component is 0.60(2.0) − 0.40(2.0) = +0.40 D per molecule."
  },
  {
    "week": "04",
    "book": "moran",
    "section": "13.1",
    "page": 504,
    "end": 504,
    "viewer": 518,
    "focus": "Follow one chemical element through a reaction balance. The total number of molecules need not be conserved.",
    "ask": "A model lets solid metal M and oxygen form only M₂O₃. Starting with 6 mol of M atoms and 5 mol of O₂, can all the oxygen be consumed if the limiting reactant reacts completely?",
    "explain": "Balancing atoms gives 4M + 3O₂ → 2M₂O₃. The metal can bind 6 × 3/4 = 4.5 mol of O₂, leaving 0.5 mol. Counting each oxygen molecule as one oxygen atom would change the verdict."
  },
  {
    "week": "05",
    "book": "moran",
    "section": "12.2",
    "page": 462,
    "end": 462,
    "viewer": 476,
    "focus": "In Dalton’s model, assign each gas the entire container volume. Identify what sets a component’s partial pressure.",
    "ask": "An ideal mixture in a rigid tank has total absolute pressure 225 kPa and 20 mol% argon. Pure helium is admitted until the total reaches 360 kPa at the original temperature. No argon escapes. Does its partial pressure rise?",
    "explain": "Initially argon contributes 0.20 × 225 = 45 kPa. Its amount, temperature and available volume are unchanged, so it still contributes 45 kPa. The new argon mole fraction is 45/360 = 0.125."
  },
  {
    "week": "06",
    "book": "moran",
    "section": "13.2.1",
    "page": 512,
    "end": 512,
    "viewer": 526,
    "focus": "Follow the reference chosen for each element through a balanced reaction. Find the terms that cancel under a common change of energy zero.",
    "ask": "For the conversion 2XY → X₂Y₂ at one temperature and pressure, a ledger puts XY at −23 kJ/mol and X₂Y₂ at −78 kJ/mol on a common enthalpy scale. Another ledger shifts each entry up by 6 kJ per mole of Y atoms in that species. Does this change the enthalpy of the conversion?",
    "explain": "The first ledger gives −78 − 2(−23) = −32 kJ per mole of reaction. The second uses −17 for XY and −66 kJ/mol for X₂Y₂, giving −66 − 2(−17) = −32 kJ again. The number of Y atoms is conserved, so both sides acquire the same shift."
  },
  {
    "week": "07",
    "book": "callister",
    "section": "2.7",
    "page": 39,
    "end": 39,
    "viewer": 67,
    "focus": "Identify the particular bond that allows a molecule to donate a hydrogen bond. An elemental formula can hide its location.",
    "ask": "A solvent comparison treats CH₃CH₂OH and CH₃OCH₃ as identical because their formulas and molar masses agree. Which liquid can form a network of conventional O–H···O hydrogen bonds between its own molecules?",
    "explain": "Ethanol has an O–H donor and an oxygen that can accept a hydrogen bond. Dimethyl ether has an oxygen acceptor but all its hydrogen atoms are attached to carbon. Only ethanol supplies both roles in the pure liquid."
  },
  {
    "week": "08",
    "book": "callister",
    "section": "5.6",
    "page": 157,
    "end": 158,
    "viewer": 185,
    "focus": "Choose the denominator for a composition specification. The atom fraction of a solute can differ sharply from its mass fraction.",
    "ask": "A coating contains 12 g of element A and 48 g of B. Their molar masses are 24 and 96 g/mol, respectively. An analysis requires at least 40 atom% A. Does the layer qualify?",
    "explain": "The mass fraction of A is only 12/60 = 0.20. Yet both elements contribute 0.50 mol of atoms, so A accounts for 50 atom%. The coating qualifies on the requested basis."
  },
  {
    "week": "09",
    "book": "callister",
    "section": "6.5",
    "page": 195,
    "end": 195,
    "viewer": 223,
    "focus": "Recognize the same activated temperature dependence in diffusion and reaction rates. Check the temperature scale and what cancels in a ratio.",
    "ask": "A diffusion coefficient follows D = D₀ exp(−6000 K/T) with constant prefactor and unchanged solid phase. Heating from 500 to 600 K is supposed to increase D tenfold. Does the model support that claim?",
    "explain": "The natural log ratio is 6000(1/500 − 1/600) = 2. Thus D increases by a factor of e², about 7.39, below the claimed factor. Subtracting temperatures directly misses the reciprocal dependence."
  },
  {
    "week": "10",
    "book": "moran",
    "section": "14.3.1",
    "page": 562,
    "end": 563,
    "viewer": 576,
    "focus": "Separate the pressure powers in an equilibrium expression from the total number of gas molecules. An unchanged total pressure need not imply equilibrium.",
    "ask": "The ideal gas reaction A + B ⇌ 2C is at equilibrium with all three species present. At fixed volume and temperature, half the B is replaced by an equal number of inert molecules before any appreciable reaction. Which way does the net reaction then proceed?",
    "explain": "The total pressure is unchanged, but the partial pressure of B falls by half. The quotient pC²/(pA pB) doubles to 2K. Net reaction consumes C and replenishes A and B."
  },
  {
    "week": "11",
    "book": "callister",
    "section": "10.2",
    "page": 382,
    "end": 382,
    "viewer": 410,
    "focus": "Locate the solubility limit on a mass-percent basis. After a solid separates, distinguish the solution mass from the total batch mass.",
    "ask": "At a specified temperature a nonreacting salt saturates water at 20% salt by mass of solution. A closed sample contains 25 g of salt and 80 g of water. At equilibrium, how much solid remains if no water enters the crystals?",
    "explain": "Let m be the dissolved salt in grams. Saturation requires m/(80 + m) = 0.20, giving m = 20 g. The remaining 5 g is solid, outside the denominator for the liquid composition."
  },
  {
    "week": "12",
    "book": "moran",
    "section": "14.1",
    "page": 557,
    "end": 557,
    "viewer": 571,
    "focus": "Choose the appropriate thermodynamic potential for fixed temperature and pressure. Distinguish a possible spontaneous direction from its speed.",
    "ask": "A closed sample at fixed temperature and pressure can adopt states A, B or C, with Gibbs energies 0, −8 and −5 kJ on one reference scale. Only pressure-volume work is allowed. Starting in C, which state is favored at equilibrium among these choices?",
    "explain": "B has the lowest Gibbs energy, 3 kJ below C. That makes B the equilibrium choice among the three states. The energies alone do not say how quickly a barrier between C and B can be crossed."
  },
  {
    "week": "13",
    "book": "callister",
    "section": "16.2",
    "page": 714,
    "end": 714,
    "viewer": 742,
    "focus": "Connect oxidation and reduction by the total number of electrons transferred. Avoid assuming equal numbers of ions on each side.",
    "ask": "An electrically isolated corrosion model has just two half-reactions. Each metal atom lost yields three electrons and each dissolved ion reduced consumes two. In one interval 0.40 mmol of metal is lost and 0.50 mmol of ions are reduced. Is this consistent with no charge accumulation?",
    "explain": "Oxidation releases 1.20 mmol of electrons, while reduction consumes only 1.00 mmol. The model needs 0.60 mmol of reduced ions to account for all the electrons. One reading or the two-reaction assumption needs another look."
  },
  {
    "week": "14",
    "book": "callister",
    "section": "17.4",
    "page": 763,
    "end": 763,
    "viewer": 791,
    "focus": "Compare a material property with the resistance of a finished component. Geometry enters the steady conduction rate as well.",
    "ask": "Two spacers of the same area conduct heat steadily in one dimension between the same temperatures. A is 6 mm thick with conductivity 90 W/(m·K), and B is 2 mm thick with conductivity 40 W/(m·K). Ignoring contacts, which passes less heat?",
    "explain": "Compare conductivity divided by thickness. A gives 15,000 W/(m²·K) and B gives 20,000 W/(m²·K). Despite its higher conductivity, A passes only 75% as much heat per second under these conditions."
  }
] satisfies ReadingCheck[]
