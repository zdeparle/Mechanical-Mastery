import figures from '../figures/chemistry/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Chemical equilibrium',
  question:'A closed mixture looks unchanged for hours. Could both the forward and reverse reactions still be running?',
  goals:['Write a dimensionless reaction quotient.','Predict the net direction by comparing Q and K.','Solve an equilibrium material balance and reject impossible roots.'],
  needs:['Reaction extent, gas mixtures and concentrations.','Quadratic equations and logarithms.'],
  onPaper: {
    after: 'Constrain the algebra by the inventory',
    title: 'Counting product after dilution',
    ask: 'Can the amount of B rise while its concentration falls? An ideal solution at equilibrium for A ⇌ 2B contains 0.25 mol A and 0.50 mol B in 1.00 L. Double its volume with inert solvent at fixed temperature. Assume complete mixing before appreciable reaction. Use activities equal to concentrations divided by 1 mol/L and assume no other reaction.',
    steps: [
      {
        text: 'Initially K = 0.50²/0.25 = 1. Dilution halves both concentrations before any reaction. The immediate quotient falls below K, so the reaction produces more B.',
        math: 'Q=\\frac{0.25^2}{0.125}=0.50',
      },
      {
        text: 'Each A unit can supply two B units. Twice the amount of A plus the amount of B stays at 1 mol, now spread over 2 L. Let a and b denote the numerical concentrations in mol/L after equilibration.',
        math: '2a+b=0.50,\\qquad \\frac{b^2}{a}=1',
      },
      {
        text: 'Substitute a = b² and keep the positive root. The new B concentration is about 0.309 mol/L. In 2 L this represents 0.618 mol.',
        math: '2b^2+b-0.50=0,\\qquad b=\\frac{\\sqrt5-1}{4}',
      },
    ],
    verify:
      'The amount of A drops by about 0.059 mol. The gain of 0.118 mol B is twice that loss, as required by the reaction.',
  },
  sections:[
    s('Balance the rates',
      t('In a reversible system at equilibrium, forward and reverse rates match. Molecules still interchange. The net rate and macroscopic concentration changes vanish. An unchanging reading can also come from slow kinetics or a steady flow with balanced inputs and outputs.'),
      t('For a specified reaction, form a quotient Q from dimensionless activities. Positive stoichiometric powers put products in the numerator. Negative powers put reactants in the denominator. At equilibrium Q takes the value K for that reaction and temperature.',String.raw`Q=\prod_i a_i^{\nu_i},\qquad Q_{\rm eq}=K(T)`),
      t('For ideal gases use partial pressures divided by a standard pressure. In dilute solution use concentration divided by a standard concentration as an approximation. A present pure solid or liquid in its standard reference state contributes activity one. Whether that phase remains present still matters. For reactions added at the same temperature with consistent reference states, the signed powers add, so multiply the quotients and equilibrium constants. Multiplying every coefficient by one half takes the positive square root of K.')),
    s('Calculate the direction after a disturbance',
      t('For positive activities, Q below K favors net forward change. Q above K favors reverse change. First calculate the immediate changes caused by a disturbance. Only then allow the chemical composition to readjust.'),
      t('For ideal A(g) ⇌ 2B(g), halving volume at constant temperature doubles both partial pressures at the instant of compression. The quotient multiplies by four in its numerator and by two in its denominator. Starting at equilibrium, the new quotient is twice K, favoring A.',String.raw`Q=\frac{(p_B/p^\circ)^2}{p_A/p^\circ}`),
      t('An inert ideal gas added at fixed volume and temperature changes the total pressure while leaving each reacting partial pressure unchanged. A catalyst changes the approach rate. Neither operation changes K at that temperature. A temperature change can change K.')),
    s('Constrain the algebra by the inventory',
      t('In a constant-volume dilute solution, use an extent per litre x. Begin with initial concentrations, add signed stoichiometric changes and write every final concentration in terms of x. Determine the feasible interval before solving.'),
      t('For A ⇌ B + C starting with only c₀ of A, the products each reach x and A falls to c₀ − x. The concentration standard c° makes the quotient dimensionless.',String.raw`K=\frac{x^2}{(c_0-x)c^\circ},\qquad 0\le x\le c_0`),
      t('If products are already present, allow changes in either direction. For A + 2B ⇌ C in a fixed volume, starting concentrations a, b and c become a − x, b − 2x and c + x. Each must be nonnegative. A negative x means net dissociation.',String.raw`-c\le x\le \min(a,b/2)`),
      t('Check the combinations that the reaction cannot change. A plus C and B plus twice C stay constant on a concentration basis at fixed volume. Across a dilution, keep the same balances in moles and divide by the new volume before evaluating the quotient.'),
      t('Substitute each candidate into the concentrations. A negative concentration rules out a root even if it solves the polynomial. Then calculate Q from the surviving root as a check. For a small-change approximation, check the size of the ignored term afterward. If c₀ − x was replaced by c₀, compare x/c₀ with the required accuracy and recalculate Q using the full concentrations. A denominator that changes appreciably can invalidate the approximation.'))
  ],
  worked:[
    ex('Resolve a split','In a fixed volume let A ⇌ B + C with c° = 1 mol/L and K = 0.50. Start with 1.00 mol/L A and no products. Use ideal concentration ratios for this model. Find all three equilibrium concentrations.',[
      t('With numerical concentrations in mol/L the equation is x² = 0.50(1 − x). Factoring gives (x − 0.50)(x + 1) = 0.'),
      t('Reject −1 because the products would be negative. The surviving concentrations are 0.50 mol/L for each species.')],
      'Substitution gives 0.50²/0.50 = 0.50.'),
    ex('Reverse a written reaction','A ⇌ B has K = 9.0. What constant describes 2B ⇌ 2A at the same temperature?',[
      t('Reversal takes the reciprocal because reactants and products exchange places. Doubling both coefficients squares the quotient.'),
      t('The requested constant is (1/9)² = 1/81 ≈ 0.01235.')],
      'A small reverse constant is consistent with an original preference for B.'),
    ex('Withdraw product','For A ⇌ B take K = 4.00 and ideal activities with c° = 1 mol/L. The equilibrium activities are 0.10 for A and 0.40 for B. Half of B is selectively withdrawn at unchanged volume and temperature. No A is removed. Find the immediate quotient, the direction of change and the new equilibrium concentrations.',[
      t('The immediate quotient falls from 4.00 to 0.20/0.10 = 2.00. Net forward change follows.'),
      t('Immediately after removal the concentrations are 0.10 and 0.20 mol/L. The reaction interconverts one mole of A and one of B at fixed volume. The new balance is A + B = 0.30 in mol/L, with B = 4A at equilibrium. Thus A = 0.060 and B = 0.240 mol/L.')],
      'Some B returns but the original total inventory has changed.')
  ],
  practice:[
    num('For A + B ⇌ C the activities are 0.20, 0.50 and 0.030 respectively. Find Q.','Quotient','',.3,.001,'Put the product activity over both reactant activities.',[
      t('Q = 0.030/(0.20 × 0.50) = 0.300.')],
      'All activities and the quotient are dimensionless.'),
    decide('An ideal A(g) ⇌ 2B(g) mixture is at equilibrium. A nonreacting ideal gas is added at fixed temperature and fixed volume. What follows?',[
      ['Net change toward A','Total pressure alone cannot tell you the reacting partial pressures.'],['No net reaction shift','The reacting amounts, volume and temperature are unchanged.'],['Net change toward B','The reacting gases still occupy the same volume.']],1,'Write each reacting partial pressure as nRT/V.',[
      t('Neither reacting partial pressure changes. The quotient stays equal to K.')],
      'At fixed total pressure, adding gas can expand the volume and produce a different outcome.'),
    num('For ideal A ⇌ B, K = 3.00. The equilibrium concentrations sum to 0.800 mol/L. Find B.','Equilibrium B','mol/L',.6,.001,'Write B = 3A and combine with the sum.',[
      t('Four parts make 0.800 mol/L. B occupies three parts or 0.600 mol/L.')],
      'B/A = 0.600/0.200 = 3.00.'),
    num('A ⇌ 2B has K = 0.25. Find K for the reverse reaction 2B ⇌ A at the same temperature.','Reverse constant','',4,.001,'Reversal exchanges numerator and denominator.',[
      t('The reverse constant is 1/0.25 = 4.')],
      'Multiplying the two constants gives one.')
  ],
  assignment:assignment('Predict the response to dilution','For A ⇌ B + C take K = 0.20 and c° = 1 mol/L. Use ideal concentration ratios and a fixed volume during each equilibration. Initially 0.400 mol A and no products occupy 1.00 L. After the first equilibrium, pure solvent doubles the volume at the same temperature. Model mixing as complete before appreciable reaction occurs. No A, B or C enters or leaves.',
    ['Solve the first equilibrium and check its material balances.','Evaluate Q immediately after dilution.','Solve for the new concentration of B and compare its amount in moles with the earlier state.'],
    [t('Using numerical concentrations in mol/L gives x² = 0.20(0.400 − x). The feasible root is 0.200. Each species has 0.200 mol/L, with A + B and A + C both conserved at 0.400 mol.'),
     t('All concentrations immediately halve to 0.100 mol/L. Q = 0.100²/0.100 = 0.100, so the net change is forward.'),
     t('After dilution the conserved concentration A + B is 0.200 mol/L and B = C. Let y be the new equilibrium concentration of B in mol/L. The equation y² = 0.20(0.200 − y) gives y = (−0.20 ± √0.20)/2. Reject the negative root. The positive root gives B = C ≈ 0.12361 and A ≈ 0.07639 mol/L. Using the unrounded value of y, B now totals 2y ≈ 0.24721 mol. Its concentration fell while its amount increased.')]),
  readings:[reading('OpenStax Chemistry 2e · Equilibrium constants','https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants','Check how reversing or scaling a reaction transforms K.'),reading('OpenStax Chemistry 2e · Shifting equilibria','https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle','Compare a volume change with addition of an inert gas at constant volume.')]
} satisfies Week
