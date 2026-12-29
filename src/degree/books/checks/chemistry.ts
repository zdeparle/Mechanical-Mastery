import type {ReadingCheck} from '../editions'

export default [
  {
    "week": "01",
    "book": "callister",
    "section": "2.2",
    "page": 19,
    "end": 19,
    "viewer": 47,
    "focus": "Separate a mole of formula units from a mole of atoms of one constituent. Keep the counted entity attached to each mass conversion.",
    "ask": "An inventory requires 0.30 mol of aluminum atoms bound in an oxide. Does a 17.0 g batch of pure Al₂O₃ meet the requirement if its molar mass is 102 g/mol?",
    "explain": "The batch contains 17/102 = 1/6 mol of oxide formula units. Each contains two aluminum atoms, so the inventory is 1/3 mol of aluminum atoms. This exceeds the requested 0.30 mol."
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
    "focus": "Look for asymmetry in the charge distribution of the entire molecule. Individual bond dipoles have directions.",
    "ask": "A molecular model has three coplanar bond dipoles pointing outward 120° apart. Two have magnitude 1.0 D and one has magnitude 1.4 D. With no other contributions, does the model predict a permanent dipole?",
    "explain": "Three equal 1.0 D vectors would close a triangle. The extra 0.4 D on the stronger bond remains as the net dipole along that bond. The geometry alone cannot make unequal contributions cancel here."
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
    "focus": "Keep the reference state attached to a formation enthalpy. When two phases share a formula, their enthalpies can still differ.",
    "ask": "At the reference temperature and pressure a compound has formation enthalpies −180 kJ/mol as liquid and −148 kJ/mol as vapor. A reaction producing 0.50 mol was calculated with liquid product. How must its enthalpy change be corrected if vapor actually leaves at the same conditions?",
    "explain": "The vapor lies 32 kJ/mol above the liquid on the common reference scale. Add 0.50 × 32 = 16 kJ to the calculated reaction enthalpy. For an exothermic run this means less heat available to transfer out."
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
    "ask": "The ideal gas reaction A + B ⇌ 2C is at equilibrium. At constant volume and temperature, a separator removes half the B and replaces it with an equal number of inert molecules. Which way does reaction then proceed?",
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
    "ask": "A corrosion model has only two half-reactions. Each metal atom lost yields three electrons, while each dissolved ion reduced consumes two. A record shows 0.40 mmol of metal lost and 0.50 mmol of ions reduced. Is that consistent with no charge accumulation?",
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
