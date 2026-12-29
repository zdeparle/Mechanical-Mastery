import figures from '../figures/thermo/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Closed-system paths and energy accounting',
  question:'Two gas samples reach the same final pressure and volume. Can one deliver more work along the way?',
  goals:['Derive work for isothermal and polytropic paths.','Relate constant-pressure heat to enthalpy under stated assumptions.','Diagnose incompatible endpoint and path specifications.'],
  needs:['The first law with work by the system positive.','Integrals of powers and 1/V.'],workshop:'09-02',
  sections:[
    s('Eliminate work before choosing a heat capacity',
      t('Take a fixed mass of gas in a closed system at rest. Neglect changes in elevation and let boundary work be the only work. The first law gives Q = ΔU + Wb. The path determines the second term.'),
      t('During rigid heating Wb = 0. During quasistatic heating at constant pressure Wb = p(V₂ − V₁). Adding this to ΔU gives ΔH because H = U + pV.',String.raw`Q_V=\Delta U,\qquad Q_p=\Delta H\quad\text{under the stated conditions}`),
      t('For an ideal gas these changes can be found from integrals of cv and cp. A shaft or electrical connection changes the heat balance even if the wall stays fixed. Determine the boundary transfers before choosing a shortcut.')),
    s('Integrate the path rather than averaging endpoints',
      t('For a quasistatic ideal gas at constant temperature, p = mRT/V. Substituting this hyperbola into the work integral gives a logarithm. A straight chord between the endpoints lies above the curve during expansion.',String.raw`W_b=mRT\ln\frac{V_2}{V_1},\qquad \Delta U=0`),
      t('A more general empirical path has pVⁿ = C with a fixed exponent n. Integrating CV⁻ⁿ gives the endpoint expression below. It requires that both endpoint pairs satisfy the same path law.',String.raw`W_b=\frac{p_2V_2-p_1V_1}{1-n}\qquad(n\ne1)`),
      t('At n = 1 integrate separately to recover the logarithm. For n close to one, write p₂V₂ = p₁V₁ exp[(1 − n) ln(V₂/V₁)]. Since (exp z − 1)/z tends to one, the limiting work is p₁V₁ ln(V₂/V₁). Direct subtraction of nearby values can lose precision. Check that the result approaches the logarithmic limit smoothly.')),
    {title:'When could a constant-load stroke have changed over?',steps:[
      {text:'A gas expands quasistatically from 30 to 80 L. Its pressure falls from 350 to 210 kPa absolute. A work meter reports 14.5 kJ delivered. Could a regulator have held the initial pressure for part of the expansion before letting it fall linearly with volume?'},
      {text:'A straight line over the entire stroke would average 280 kPa. It would give only 14.0 kJ since a kilopascal times a liter is one joule.',
        math:'W_{\\rm chord}=\\tfrac12(350+210)(80-30)=14{,}000\\ \\mathrm J'},
      {text:'Let a be the liters swept under constant pressure. The remaining 50 − a liters still average 280 kPa. Solve for the changeover using the two areas.',
        math:'350a+280(50-a)=14{,}500,\\qquad a=7.14\\ \\mathrm L\\ \\text{approximately}'},
      {text:'The switch near 37.14 L falls inside the stroke. At 55 L this path predicts about 291.7 kPa. A sensor there could reject this candidate. The measured work alone cannot confirm the regulator history.'}
    ]},
    s('Separate the thermal condition from the path fit',
      t('Adiabatic means zero heat transfer. For a fixed mass of ideal gas with constant heat capacities, an internally reversible adiabatic process with only pressure work obeys pVᵏ = constant, with k = cp/cv.'),
      t('To obtain the relation, combine mcv dT = −p dV with the ideal equation. Divide by mcvT and integrate. Since R/cv = k − 1, the volume and temperature ratios satisfy',String.raw`\frac{T_2}{T_1}=\left(\frac{V_1}{V_2}\right)^{k-1}`),
      t('A fitted exponent alone cannot establish that insulation is effective or that losses are negligible. Check the energy balance with independent measurements. During a rapid irreversible compression a uniform gas pressure may be unavailable for the work integral.'))
  ],
  worked:[
    ex('Compare two paths with common endpoints','Start at 300 kPa and 0.10 m³ and finish at 150 kPa and 0.20 m³. A fixed mass of ideal gas follows one of two quasistatic paths. One is isothermal. The other starts with expansion at 300 kPa followed by rigid cooling. With only boundary work and negligible kinetic and potential energy changes, find Q and W for each path.',[
      t('Both endpoint pV products are 30 kJ. The endpoint temperatures therefore match and ΔU = 0 for either path.'),
      t('The isothermal route delivers 30 ln 2 = 20.79 kJ. The constant-pressure stroke delivers 300 × 0.10 = 30 kJ and rigid cooling adds no work. Net heat in equals work out for each route.')],
      'The second route receives more net heat and delivers 9.21 kJ more work.'),
    ex('Recover a path exponent','A quasistatic polytropic expansion doubles the volume from 0.20 m³ to 0.40 m³ as absolute pressure falls from 400 to 100 kPa. Find n and W.',[
      t('The ratio 400/100 equals 2ⁿ, hence n = 2. The products pV are 80 and 40 kJ.'),
      t('The work is (40 − 80)/(1 − 2) = +40 kJ.')],
      'The implied mean pressure of 200 kPa lies between the endpoints.'),
    ex('Estimate a compression temperature','An ideal gas with k = 1.40 is compressed adiabatically and reversibly to one fifth of its initial volume. It starts at 290 K. Estimate final temperature at constant heat capacities.',[
      t('The temperature ratio is 5 to the power 0.40, about 1.904.'),
      t('Multiplying by 290 K gives about 552 K. A property table can check how much k varies over that range.')],
      'The work supplied raises internal energy while no heat crosses.')
  ],
  practice:[
    num('A 0.80 kg ideal gas expands isothermally and quasistatically at 300 K to 1.50 times its volume. Use R = 0.287 kJ/(kg·K). Find work by the gas.','Work','kJ',.8*.287*300*Math.log(1.5),.01,'Use the natural logarithm of the volume ratio.',[
      t('The constant mRT is 68.88 kJ. Multiplying by ln(1.5) gives about 27.93 kJ.')],
      'With only boundary work, the same amount enters as heat.'),
    num('A quasistatic stroke follows pV¹·⁴ = constant. Endpoint products p₁V₁ and p₂V₂ are 60 and 48 kJ. Find signed work by the gas.','Work','kJ',30,.01,'Subtract initial pV from final pV and divide by 1 − n.',[
      t('Work is (48 − 60)/(1 − 1.4) = +30 kJ.')],
      'A decrease in pV for this exponent is consistent with expansion.',[[-30,'Use the same order for both endpoint differences.']]),
    decide('A rigid closed system receives electrical work through wires and loses heat through the walls. Changes in kinetic and potential energy are negligible. With heat input positive, is ΔU equal to Q?',[
      ['Yes, because the volume is fixed.','Fixed volume removes boundary work only.'],['Yes, because the current ultimately heats the gas.','The crossing at the wire is electrical work.'],['No, the electrical input also contributes to ΔU.','The electrical transfer remains when the boundary is rigid.']],2,'List every interaction crossing the boundary.',[
      t('Electrical work input has negative sign as work by the system. It adds to signed heat when computing stored energy.')],
      'The result depends on where the wires cross the chosen boundary.'),
    num('A stationary closed ideal gas of mass 0.50 kg is heated through 100 K at constant pressure with only quasistatic boundary work. Take cv = 0.718 and R = 0.287 kJ/(kg·K). Find heat input.','Heat input','kJ',50.25,.01,'Combine the change in internal energy with the expansion work.',[
      t('Use cp = cv + R = 1.005 kJ/(kg·K). The heat is 0.50 × 1.005 × 100 = 50.25 kJ.')],
      'Of this amount, 35.90 kJ increases internal energy.',[[35.9,'The gas also does 14.35 kJ of expansion work.']])
  ],
  assignment:assignment('Challenge the isothermal label','An ideal gas starts at 400 kPa absolute and 0.030 m³ and ends at 200 kPa absolute and 0.060 m³. A calibrated boundary-work measurement shows 9.00 kJ delivered. Treat the numbers as exact. The report labels the stroke quasistatic and isothermal. Assume fixed mass, negligible kinetic and potential changes and no other work.',
    ['Check the endpoint temperatures and the reported work against the claimed path.','Construct another quasistatic pressure law that matches both endpoints and the measured work.','Find net heat and specify an intermediate observation that would distinguish the two proposed paths.'],
    [t('Both pV products are 12.0 kJ. Endpoint temperatures agree. An isothermal path would give 12 ln 2 = 8.318 kJ, which disagrees with 9.00 kJ.'),
     t('A straight line from 400 to 200 kPa has mean pressure 300 kPa and sweep 0.030 m³, giving precisely 9.00 kJ. For example, adding a small sinusoidal pressure term starting at zero and completing exactly one full period across the volume interval leaves the endpoints and total area unchanged. The work reading alone cannot identify the path.'),
     t('The endpoint internal energies agree, so net heat input is 9.00 kJ. At V = 0.045 m³ the straight path predicts 300 kPa and the isothermal path 266.7 kPa. A synchronized pressure and displacement sample could separate them.')]),
  readings:[reading("Engineering thermodynamics · 4.3 Work","https://pressbooks.bccampus.ca/thermo1/chapter/4-3-work/",'Recover the two work formulas from the pressure integral.'),reading("Engineering thermodynamics · 4.4 The first law of thermodynamics for closed systems","https://pressbooks.bccampus.ca/thermo1/chapter/4-5-the-first-law-for-closed-system/",'State the restrictions behind Q = ΔU.'),reading("Engineering thermodynamics · 5.1 Enthalpy","https://pressbooks.bccampus.ca/thermo1/chapter/5-1-enthalpy/",'Use H = U + pV to explain constant-pressure heating.')]
} satisfies Week
