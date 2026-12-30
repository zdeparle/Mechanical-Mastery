import figures from '../figures/thermo/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Phase regions, quality and property tables',
  question:'A sight glass shows almost nothing but vapor. How could most of the water still be liquid by mass?',
  goals:['Select a property table using pressure, temperature and phase.','Infer vapor quality from a specific property and distinguish it from a volume fraction.','Interpolate within a single phase and reject inconsistent data.'],
  needs:['Specific volume and absolute pressure.','Linear interpolation and weighted averages.'],workshop:'09-01',
  onPaper: {
    after:"Use a mass fraction to combine properties",
    title:"Does a warmer vessel always contain more vapor?",
    ask:"A rigid 2.60 L vessel holds 2.00 kg of a fictional pure fluid. At the initial saturated state its liquid and vapor specific volumes are 1.00 and 101.00 L/kg. At a warmer saturated state they are 1.20 and 41.20 L/kg. Both phases remain in equilibrium and the vessel is sealed. Which state contains more vapor by mass? Find the fixed specific volume that would give equal qualities at these two temperatures.",
    steps:[
      {text:"The total specific volume stays at 1.30 L/kg. It lies between the two endpoints in each row. Use the distances from the liquid endpoints.",
        math:"x_1=\\frac{1.30-1.00}{101-1.00}=0.0030,\\qquad x_2=\\frac{1.30-1.20}{41.20-1.20}=0.0025"},
      {text:"Vapor mass falls from 6.0 g to 5.0 g. The expanding liquid leaves less volume for vapor. The change in vapor density does not fully compensate."},
      {text:"Set the two qualities equal, keeping the same specific volume v in both rows. Above the crossing the second quality increases faster with v.",
        math:"\\frac{v-1.00}{100}=\\frac{v-1.20}{40}\\quad\\Rightarrow\\quad v=\\tfrac43\\ \\mathrm{L/kg}"},
    ],
    verify:"At the warmer state, 1.995 kg of liquid occupies 2.394 L and 0.005 kg of vapor occupies 0.206 L. Together they fill the same 2.60 L.",
  },
  sections:[
    s('Locate the state before reading an entry',
      t('Imagine heating liquid water at fixed pressure below the critical pressure and above the triple-point pressure. The temperature rises to saturation. Once boiling starts, energy can convert liquid into vapor without a temperature rise. After the last liquid disappears, continued heating raises the vapor temperature.'),
      t('Compare a measured temperature with the saturation temperature at the same absolute pressure. Below it, in the liquid range, choose a compressed-liquid table. Above it, use a superheated-vapor table. At equality a sample can be saturated liquid, saturated vapor or a mixture.'),
      t('The saturation table lists endpoint properties. Subscript f denotes saturated liquid, g saturated vapor and fg the difference g minus f. Pressure and temperature at saturation cannot tell you how much of either phase is present.')),
    s('Use a mass fraction to combine properties',
      t('Quality x is the mass of vapor divided by the total mass of the liquid and vapor. To find the volume, multiply each mass by its own specific volume and add. Divide that total by mass to get the mixture relation.',String.raw`x=\frac{m_g}{m_f+m_g},\qquad v=(1-x)v_f+xv_g=v_f+xv_{fg}`),
      t('The same mass weighting works for specific internal energy u, enthalpy h and entropy s. For example, total enthalpy is liquid mass times hf plus vapor mass times hg. Divide by total mass and solve for quality to get x = (h − hf)/(hg − hf). For density, first find mixture specific volume and invert. A mass-weighted average of the two densities would give the wrong volume.'),
      t('Vapor occupies the fraction xvg/v of the total volume. When vapor is far less dense than liquid, even a small x can fill most of a vessel. A sight glass gives geometric information that needs interpretation before it becomes a mass measurement.')),
    s('Keep the interpolation inside the right region',
      t('If a table brackets a single-phase state in temperature at a fixed pressure, estimate a property y from the fraction of the interval traversed. Hold the other coordinate fixed and carry units on each column.',String.raw`y\simeq y_a+\frac{T-T_a}{T_b-T_a}(y_b-y_a)`),
      t('For two off-grid coordinates, interpolate along rows and then between the results only when the selected rectangle lies within the same smooth region. A line joining subcooled liquid to superheated vapor can skip the latent change entirely.'),
      t('An inferred quality outside zero to one is a diagnostic. Revisit phase, units, table reference and measurement error. If specific volume has an uncertainty Δv and the table values are exact, the corresponding quality uncertainty is Δv/(vg − vf). Near the critical point the denominator shrinks. At the critical point there are no distinct liquid and vapor endpoints to invert.')),
    {title:'Does a table lookup settle the outlet temperature limit?',steps:[
      {text:'A cooler should deliver a liquid at or below 70 °C. At 1.8 MPa the measured outlet enthalpy is 221 ± 1 kJ/kg. A teaching table gives enthalpies at 40 and 80 °C. At 1 MPa they are 160 and 240 kJ/kg. At 3 MPa they are 162 and 241.5 kJ/kg. Treat this single-phase rectangle as bilinear and the stated uncertainty as a bound.'},
      {text:'Move 40% of the way across the pressure interval at each temperature. The two results now bracket the measurement along one pressure line.',
        math:'h_{40}=160.8,\\qquad h_{80}=240.6\\quad(\\mathrm{kJ/kg})'},
      {text:'Invert the temperature interpolation. The central reading suggests a slight exceedance.',
        math:'T=40+40\\frac{221-160.8}{240.6-160.8}\\approx70.18\\ ^\\circ\\mathrm C'},
      {text:'At the 70 °C limit the same table gives 220.65 kJ/kg. The possible readings span 220 to 222 kJ/kg. Both outcomes fit, so a tighter measurement is needed.'}
    ]}
  ],
  worked:[
    ex('Interpret a nearly full sight glass','At 100 kPa use rounded water values Tsat = 99.61 °C, vf = 0.001043 m³/kg and vg = 1.694 m³/kg. A tank contains 1.00 kg at saturation with x = 0.010. What fraction of the volume is vapor?',[
      t('The vapor occupies 0.010 × 1.694 = 0.01694 m³. The liquid occupies 0.990 × 0.001043 = 0.001033 m³.'),
      t('Divide the first volume by their sum to get 0.9425. About 94% of the volume holds only 1% of the mass.')],
      'Both phase volumes must be positive and sum to the total.'),
    ex('Read the enthalpy column','For saturated water at 100 kPa take hf = 417.5 kJ/kg and hg = 2675.0 kJ/kg. Find mixture enthalpy at x = 0.40.',[
      t('The difference hfg is 2257.5 kJ/kg. Multiply the enthalpy difference by the vapor mass fraction. Add that enthalpy increment to the saturated-liquid baseline.'),
      t('The result is 417.5 + 0.40 × 2257.5 = 1320.5 kJ/kg.')],
      'At x = 1 the expression recovers hg. Multiplying x by hg alone would omit the liquid contribution.'),
    ex('Reject an impossible quality','At a fixed pressure a table gives vf = 0.001 and vg = 0.800 m³/kg. A sample has v = 0.900 m³/kg. Can it be represented as a saturated mixture?',[
      t('Inverting the saturated formula gives (0.900 − 0.001)/(0.800 − 0.001) ≈ 1.125.'),
      t('That exceeds one. With trustworthy data for a pure fluid below critical pressure, the larger specific volume points toward superheated vapor. Use its table to resolve temperature.')],
      'Clipping the number to one would discard useful evidence about the phase.')
  ],
  practice:[
    num('At saturation vf = 0.001 and vg = 0.801 m³/kg. A mixture has v = 0.401 m³/kg. Find the vapor mass fraction.','Quality','',.5,.0005,'Subtract the liquid endpoint before dividing by the difference.',[
      t('The location within the interval is (0.401 − 0.001)/(0.801 − 0.001) = 0.50.')],
      'At the midpoint of the specific-volume range, the masses are equal.'),
    num('A fictional fluid has hf = 400 and hg = 2600 kJ/kg at the selected pressure. Find specific enthalpy when 65% of its mass is vapor.','Specific enthalpy','kJ/kg',1830,.1,'Add 65% of the enthalpy difference to hf.',[
      t('Use 400 + 0.65 × 2200 = 1830 kJ/kg.')],
      'This is closer to the vapor endpoint.',[[1430,'That is the increment above saturated liquid. Include the baseline.']]),
    decide('Pure water is in liquid–vapour equilibrium below its critical temperature. Accurate readings give its saturation temperature and pressure. Which additional measurement determines the vapour mass fraction?',[
      ['A second absolute pressure reading at the same point.','It repeats an existing property.'],['The total mass alone.','The phase split still depends on how much volume is available.'],['The occupied volume per unit total mass.','Specific volume locates the mixture between the two saturated endpoints.']],2,'Which intensive property changes as vaporization proceeds at constant pressure?',[
      t('Pressure and temperature stay linked at saturation. Specific volume changes with the mass split and fixes x away from the critical point.')],
      'Both endpoint volumes must come from the same pressure row.'),
    num('A single-phase teaching table at fixed pressure lists 2800 kJ/kg at 150 °C and 2900 kJ/kg at 200 °C. Estimate h at 175 °C by linear interpolation.','Specific enthalpy','kJ/kg',2850,.1,'Find the fraction of the temperature interval.',[
      t('The requested 175 °C is halfway from 150 to 200 °C. Add half the 100 kJ/kg increase to the lower value of 2800 kJ/kg. The interpolated enthalpy is 2850 kJ/kg.')],
      'A midpoint must give the average of the two tabulated values under a linear model.')
  ],
  assignment:assignment('Reconcile the level sensor and the scale','An equilibrium vessel contains only liquid water and water vapor at 100 kPa absolute. Internal volume is 0.340 m³ and net fluid mass is 2.00 kg. At that pressure take vf = 0.001043 m³/kg, vg = 1.694 m³/kg, hf = 417.5 kJ/kg and hg = 2675.0 kJ/kg. The level sensor reports that liquid occupies 0.55% of vessel volume.',
    ['Use the scale to find quality and the mass of each phase.','Predict the liquid volume fraction and compare it with the reported percentage.','Find total enthalpy and explain why the volume reading alone would give a poor mass weighting.'],
    [t('The overall v is 0.170 m³/kg. Quality is (0.170 − 0.001043)/(1.694 − 0.001043) ≈ 0.09980. This gives about 0.1996 kg vapor and 1.8004 kg liquid.'),
     t('Liquid occupies roughly 1.8004 × 0.001043 = 0.001878 m³. That is 0.552% of the total, consistent with the displayed 0.55% after rounding.'),
     t('Total enthalpy is 2[417.5 + x(2257.5)] ≈ 1286 kJ. The sensor can still supply a mass check. Its indicated liquid volume is 0.0055(0.340) = 0.00187 m³. Dividing by vf gives about 1.79 kg of liquid. Using 0.55% directly as the liquid mass fraction would instead assign almost all the mass to vapor and greatly overstate enthalpy.')]),
  readings:[reading("Engineering thermodynamics · 2.3 Phase diagrams","https://pressbooks.bccampus.ca/thermo1/chapter/phase-diagrams/",'Follow the constant-pressure heating path across the saturation dome.'),reading("Engineering thermodynamics · 2.4 Thermodynamic tables","https://pressbooks.bccampus.ca/thermo1/chapter/thermodynamic-tables/",'Locate the saturated-liquid, difference and saturated-vapor columns.'),reading("Engineering thermodynamics · Appendix A: Thermodynamic Properties of Water","https://pressbooks.bccampus.ca/thermo1/back-matter/thermodynamic-properties-of-water/",'Find the row at 100 kPa and repeat the sight-glass calculation with its precision.')]
} satisfies Week
