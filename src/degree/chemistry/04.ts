import figures from '../figures/chemistry/04'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'04', title:'Reaction balances and limiting reactants',
  question:'An aluminum coupon gains mass as it oxidizes. How can a heavier coupon contain less metallic aluminum?',
  goals:['Balance atoms and net charge without changing species.','Find the feasible extent of a reaction and the limiting reactant.','Distinguish conversion, product recovery and mass gain.'],
  needs:['Molar mass and formula units.','Simultaneous linear equations.'],
  sections:[
    s('Choose species before solving for coefficients',
      t('Write one column for each species and one row for each element. A coefficient multiplies a whole column. For aluminum and oxygen forming Al₂O₃, equal numbers of aluminum and oxygen atoms must appear on each side. The oxygen subscripts 2 and 3 suggest a common total of six.'),
      t('Use three O₂ and two Al₂O₃, then balance the four Al atoms. A proposed AlO product would describe another composition. Changing a subscript changes the chemical question.',String.raw`4\,\mathrm{Al}+3\,\mathrm{O_2}\longrightarrow 2\,\mathrm{Al_2O_3}`),
      t('For equations with ions, add an overall charge row. In Ca²⁺ + CO₃²⁻ → CaCO₃ the positive and negative charges cancel. Balancing just the atom counts would miss a wrong charge on one ion. A half-reaction keeps electrons on the ledger. An electron contributes −1 to the charge row and zero to every atom row. If an ion becomes less positive without changing its atoms, include electrons on the reactant side until the two charge sums agree.')),
    s('Give every species one progress variable',
      t('For one reaction all species share the same progress variable ξ. Use signed stoichiometric numbers ν, negative for reactants and positive for products. In the aluminum reaction above, 0.010 mol of progress consumes 0.040 mol Al and 0.030 mol O₂ while forming 0.020 mol Al₂O₃. The extent ξ in moles counts how many times the reaction as written has occurred on a molar basis. Dividing every coefficient by two doubles the value of ξ for the same physical change. Each product νᵢξ remains fixed.',String.raw`n_i=n_{i,0}+\nu_i\xi`),
      t('For one forward reaction in a closed batch, every reactant inventory must stay nonnegative. Each starting amount divided by its consumption coefficient gives a candidate upper bound. The first bound reached sets the maximum possible extent.',String.raw`0\leq \xi\leq \min_{\nu_i<0}\frac{n_{i,0}}{-\nu_i}`),
      t('Total mass can stay fixed while the number of particles changes. Sum the species balances over the entire closed inventory. In A₂ → 2A each mole of progress adds one mole to the species total, while the number of A atoms is unchanged. If the signed coefficients sum to zero, a total mole count alone tells you nothing about progress.',String.raw`\Delta n_{\rm total}=\xi\sum_i\nu_i`),
      t('A stoichiometric ceiling says nothing about how fast the reaction proceeds. A protective surface layer, a competing reaction or equilibrium can stop the measured change well short of that ceiling.')),
    s('Make the weighing boundary explicit',
      t('A coupon that keeps all its oxide gains precisely the mass of oxygen incorporated, provided nothing else enters or leaves. The oxide mass includes some metal that was already on the balance. If scale flakes off, the final weighing alone cannot recover the oxygen uptake.'),
      t('Conversion tracks the fraction of a named reactant consumed. A common percent yield compares isolated desired product to the theoretical maximum from the feed. Isolation losses, byproducts and incomplete conversion all affect that yield. With no initial product or competing source, the amount collected sets a lower bound on the amount formed. If recovery is unknown, compare that lower bound with the feed ceiling before claiming a single value of conversion.',String.raw`X_A=\frac{n_{A,0}-n_A}{n_{A,0}},\qquad Y_{\%}=100\,\frac{m_{\rm isolated}}{m_{\rm theoretical}}`),
      t('For several reactions, give each one its own extent and sum their contributions. One observed mass change generally cannot identify two independent extents. Add a second measurement sensitive to a different combination.'))
  ],
  worked:[
    ex('Compare two inventories','Use 4Al + 3O₂ → 2Al₂O₃. Starting with 0.800 mol Al and 0.450 mol O₂, how much oxide is possible?',[
      t('Al allows 0.800/4 = 0.200 mol extent. Oxygen allows 0.450/3 = 0.150 mol. Oxygen limits the reaction.'),
      t('Twice 0.150 gives 0.300 mol Al₂O₃. Aluminum remaining is 0.800 − 4(0.150) = 0.200 mol.')],
      'The oxide holds 0.900 mol oxygen atoms, exactly the initial oxygen inventory.'),
    ex('Recover metal consumed','A dry coupon retains all its Al₂O₃ and gains 0.480 g from oxygen alone. Use 16.0 g/mol for O and 27.0 for Al. Find metallic Al consumed.',[
      t('Divide by 16.0 to count 0.0300 mol O atoms. Three O atoms per unit give 0.0100 mol oxide.'),
      t('Two Al atoms per unit mean consumption of 0.0200 mol Al or 0.540 g. The oxide mass is 1.020 g.')],
      'The retained oxide mass minus the metal it replaced equals the measured gain.'),
    ex('Separate reaction and collection','A one-to-one reaction has a theoretical maximum of 25.0 g product. Only 80% of the limiting feed reacts and the separator captures 90% of product formed. Assume no byproducts. How much product forms, how much is recovered, and what is the isolated yield?',[
      t('With one reaction and no byproducts the product mass scales with that conversion, giving 0.80 × 25.0 = 20.0 g. The separator delivers 0.90 × 20.0 = 18.0 g.'),
      t('The isolated yield is 18.0/25.0 = 72%. There are 2.0 g of uncollected product.')],
      'The feed shortfall and collection shortfall act on different bases.')
  ],
  practice:[
    discrete(num('Ethanol burns completely in oxygen. Balance C₂H₅OH + O₂ → CO₂ + H₂O with the smallest positive whole numbers. What coefficient belongs on O₂?','Oxygen coefficient','',3,0,'Start with one mole of ethanol. Balance carbon and hydrogen before counting oxygen atoms.',[
      t('Two carbon atoms require 2 CO₂ and six hydrogen atoms require 3 H₂O. The products contain seven oxygen atoms. Ethanol supplies one. The remaining six come from O₂, so its coefficient is 6/2 = 3.')],
      'The balance C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O conserves all three elements.'),{count:['coefficient']}),
    num('In 2A + 3B → C, a closed batch starts with 0.80 mol A, 1.05 mol B and no C. Assuming this is the only reaction, find the theoretical maximum amount of C.','Product','mol',.35,.0005,'Find the product each reactant could supply if the other were in excess.',[
      t('Each mole of C consumes 2 mol A and 3 mol B. The A inventory allows 0.80/2 = 0.40 mol C.'),
      t('B can supply only 1.05/3 = 0.35 mol C. At that point B runs out and production stops.')],
      'Forming 0.35 mol C consumes 0.70 mol A, leaving 0.10 mol A.',[[.4,'That extent would require 1.20 mol B. Compare it with the starting inventory.']]),
    decide('Oxide flakes leave a coupon during exposure. Within the balance resolution its mass is unchanged. What does this observation establish?',[
      ['No further metal oxidized during exposure.','Oxygen uptake could be offset by mass leaving.'],['Loss matched gain within the resolution.','The scale measures the net change.'],['All the original metal converted to oxide.','Net mass alone cannot establish a conversion.']],1,'Draw the boundary around what goes on the balance.',[
      t('A mass gain from oxygen and a loss of fragments can cancel. Collecting and analyzing the fragments would give another balance.')],
      'Account for all streams crossing the weighing boundary.'),
    num('Theoretical oxide production is 0.250 mol with M = 102 g/mol. Dry, pure oxide recovered is 20.4 g. Report isolated yield.','Yield','%',80,.05,'Convert the theoretical product to grams.',[
      t('The maximum is 25.5 g. Divide 20.4 by 25.5 and express the ratio as 80.0%.')],
      'A yield here does not identify the separator efficiency.')
  ],
  assignment:assignment('Explain a coupon mass gain','A hypothetical closed record begins with 5.40 g Al and 3.20 g O₂, with 4Al + 3O₂ → 2Al₂O₃ the only reaction. The coupon keeps all formed oxide and gains 2.40 g. Use 27.0 g/mol Al and 32.0 g/mol O₂.',
    ['Calculate the limiting species, maximum extent and maximum oxide mass.','Recover actual extent and final masses of each species.','Report conversion of both reactants and close the mass balance on the whole system.'],
    [t('Initially there are 0.200 mol Al and 0.100 mol O₂. The limits are 0.0500 and 0.03333 mol extent. Oxygen limits production to 2(0.100/3) ≈ 0.06667 mol of oxide. Each mole contains 2(27.0) + 3(32.0/2) = 102.0 g. The maximum oxide mass is 6.80 g.'),
     t('The gain consumes 2.40/32.0 = 0.0750 mol O₂. Divide by three for 0.0250 mol extent. That extent consumes 4(0.0250) = 0.100 mol Al and produces 2(0.0250) = 0.0500 mol oxide. The metallic aluminum left weighs (0.200 − 0.100)(27.0) = 2.70 g. The oxide weighs 0.0500(102.0) = 5.10 g and the gas left weighs (0.100 − 0.0750)(32.0) = 0.800 g.'),
     t('Al conversion is 50.0% and O₂ conversion 75.0%. The coupon weighs 7.80 g and the gas 0.800 g. Their total of 8.60 g matches the starting mass.')]),
  readings:[reading('OpenStax Chemistry 2e · Balancing chemical equations','https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations','Check atom and charge balances in an ionic equation.'),reading('OpenStax Chemistry 2e · Reaction yields','https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields','Recompute a limiting reactant example on an extent basis.')]
} satisfies Week
