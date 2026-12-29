import figures from '../figures/thermo/03'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'03', title:'Ideal gases, real gases and specific heats',
  question:'A test engineer weighs more gas in a bottle than the ideal-gas law predicts. Which measurements could distinguish a sensor offset from real-gas behavior?',
  goals:['Use a consistent mass or mole basis in an equation of state.','Interpret a compressibility factor and the sign of a density error.','Integrate a temperature-dependent specific heat to obtain a property change.'],
  needs:['Absolute temperature and pressure.','Definite integrals and molecular mass.'],workshop:'09-02',
  sections:[
    s('Keep track of what the gas constant counts',
      t('For a dilute gas the pressure, volume and temperature are related through the number of molecules. You can count the amount in moles or weigh the same gas in kilograms. Dividing the universal gas constant by molar mass gives the constant for one unit of mass.',String.raw`pV=nR_uT=mRT,\qquad R=\frac{R_u}{M}`),
      t('Choose a coherent set of units. A kilopascal times a cubic metre is a kilojoule, so R = 0.287 kJ/(kg·K) is convenient for dry air when pressure is in kPa and mass is in kg. Use an absolute scale for ratios of thermodynamic temperatures. Temperature differences have the same numerical size in kelvins and degrees Celsius.'),
      t('The equation relates equilibrium states. For two equilibrium states of one fixed-composition ideal gas sample, dividing pV = mRT by T gives p₁V₁/T₁ = p₂V₂/T₂. The ratio in each state is mR. A leak or composition change invalidates that cancellation.')),
    s('Measure the departure from ideal behavior',
      t('Define a compressibility factor from the measured specific volume. Z is dimensionless and approaches one in the dilute-gas limit. At a specified pressure and temperature, values below one correspond to smaller specific volume and greater density than the ideal estimate.',String.raw`Z=\frac{pv}{RT},\qquad m=\frac{pV}{ZRT}`),
      t('For a known pure gas, reduced pressure and temperature divide the absolute values by the corresponding critical properties. A generalized chart can supply a first estimate. Use an appropriate property model where accuracy matters, especially near saturation or the critical region.'),
      t('A measured departure can also come from using gauge pressure, an inaccurate volume, an incorrect gas composition or a temperature probe that has yet to equilibrate. Repeat at several densities and verify the instruments before interpreting the trend.')),
    s('Use a second model for energy',
      t('For an ideal gas, specific internal energy and enthalpy depend only on temperature. The pressure–volume law does not supply their numerical values. Supply heat capacities as constants over a narrow interval, as functions, or through property tables.',String.raw`\Delta u=\int_{T_1}^{T_2}c_v(T)\,dT,\qquad \Delta h=\int_{T_1}^{T_2}c_p(T)\,dT`),
      t('Specific enthalpy is h = u + pv. Substitution of pv = RT and differentiation give cp − cv = R on the same mass basis. These ideal-gas property relations hold between the endpoints even when the actual path changes both pressure and volume.'),
      t('For a linear heat-capacity model the arithmetic mean of endpoint values gives the exact integral after multiplying by the temperature difference. For a curved relation use integration or a table. Extending a fitted heat capacity beyond its stated interval needs justification.')),
    {title:'Which temperature is consistent with the energy record?',steps:[
      {text:'A sealed rigid bottle holds 1.50 kg of ideal gas at 300 K and 180 kPa absolute. Its internal energy rises by 93 kJ. Between 300 and 450 K, use R = 0.28 and cₚ = 0.88 + 0.0004(T − 300) in kJ/(kg·K), with T in kelvin.'},
      {text:'Divide the energy rise by mass. For internal energy subtract R from cₚ before integrating. Let y be the temperature rise in kelvins.',
        math:'62=\\int_0^y(0.60+0.0004z)\\,dz=0.60y+0.0002y^2'},
      {text:'The roots are +100 and −3100. Positive heat capacity makes internal energy strictly increasing on the fitted interval. Only 400 K fits the record.',
        math:'0.0002(y-100)(y+3100)=0'},
      {text:'As an independent instrument check, the rigid bottle fixes the gas density. Absolute pressure should scale with kelvin temperature, giving 180 × 400/300 = 240 kPa after settling.'}
    ]}
  ],
  worked:[
    ex('Switch to a mass basis','A model gas has molar mass 28.0 kg/kmol. Use Ru = 8.314 kJ/(kmol·K). Find R and the pressure of 0.50 kg in 0.25 m³ at 320 K under the ideal model.',[
      t('Divide 8.314 by 28.0 to obtain R = 0.29693 kJ/(kg·K).'),
      t('The pressure is 0.50 × 0.29693 × 320/0.25 = 190.0 kPa absolute.')],
      'The gas amount is 0.50/28 kmol. Using that with Ru gives the same pressure.'),
    ex('Correct a bottle inventory','An ideal calculation predicts 12.6 kg. A validated property table gives Z = 0.90 for the actual pressure and temperature. Estimate mass and report ideal error relative to corrected mass.',[
      t('Divide the ideal result by 0.90 to get 14.0 kg. A smaller volume per kilogram means more kilograms fit.'),
      t('The signed relative error is (12.6 − 14.0)/14.0 = −10%.')],
      'Relative to the ideal estimate, the increase is 11.1%. Specify the denominator.'),
    ex('Integrate a fitted heat capacity','Between 300 and 600 K take cp = 0.90 + 0.00040T in kJ/(kg·K), with T in K, and R = 0.28 kJ/(kg·K). Find changes in h and u for this ideal gas.',[
      t('The endpoints give 1.02 and 1.14 kJ/(kg·K). The average is 1.08, so Δh = 324 kJ/kg.'),
      t('Subtract RΔT = 84 kJ/kg to obtain Δu = 240 kJ/kg.')],
      'The internal-energy rise is smaller than the enthalpy rise when this ideal gas warms.')
  ],
  practice:[
    num('Dry air modeled as ideal occupies 0.250 m³ at 172.2 kPa absolute and 300 K. Take R = 0.287 kJ/(kg·K). Find the mass.','Air mass','kg',.5,.0005,'Use pV in kJ and RT in kJ/kg.',[
      t('The quotient 43.05/86.1 gives 0.500 kg.')],
      'The corresponding density is 2.00 kg/m³.'),
    num('A measured gas state has p = 450 kPa absolute, v = 0.180 m³/kg, T = 300 K and R = 0.300 kJ/(kg·K). Find Z.','Compressibility factor','',.9,.0005,'Use measured pv in the numerator.',[
      t('The measured product is 81 kJ/kg. The ideal value is 90 kJ/kg. The ratio is 0.900.')],
      'At this state the measured density exceeds the ideal prediction.'),
    decide('A fixed-composition ideal gas changes from 320 K to 500 K over two different paths. Why are its specific internal-energy changes equal?',[
      ['Specific internal energy depends on temperature alone.','The temperature endpoints determine the integral of cv.'],['The two paths receive identical amounts of heat.','Different paths can exchange different amounts of heat and work.'],['The two paths follow the same constant volume.','The property relation applies even when the volume varies.']],0,'Separate a state property from a boundary transfer.',[
      t('Integrating cv(T) between the two temperatures gives the same Δu for either path.')],
      'Equal property changes can accompany different work transfers.'),
    num('An ideal gas warms from 300 to 500 K. Its cv in kJ/(kg·K) is 0.70 + 0.00050T with T in K. Find Δu.','Specific energy change','kJ/kg',180,.05,'Integrate cv or average the two endpoint values.',[
      t('The endpoint values are 0.85 and 0.95 kJ/(kg·K). The average 0.90 times 200 K gives 180 kJ/kg.')],
      'A constant value from the cold endpoint underestimates the integral.',[[170,'That uses only the initial heat capacity. Include its rise with temperature.']])
  ],
  assignment:assignment('Test a compressibility claim','A 0.100 m³ bottle holds a gas with R = 0.300 kJ/(kg·K) at 300 K. Two separate equilibrated runs show 180 kPa absolute at 0.200 kg and 900 kPa absolute at 1.10 kg. The scale has a possible constant additive offset. Treat all other readings as exact for the first comparison.',
    ['Find Z at both points.','Compute the scale offset required at each point to reconcile the readings with ideal behavior. Can one constant correction explain both?','Describe a discriminating follow-up with a third point and state a limitation of this inference.'],
    [t('Use pV/(mRT). The first ratio is 18/18 = 1.000 and the second is 90/99 = 0.9091.'),
     t('The ideal masses are 0.200 kg and 1.000 kg. Define offset as indicated mass minus actual mass. Under the ideal-gas hypothesis the two inferred offsets are 0 and +0.100 kg respectively. To correct an indication, subtract its offset. No single additive offset accounts for both under the stated assumptions.'),
     t('Check the empty tare and span with independent reference masses. At 540 kPa absolute and 300 K the ideal model predicts 0.600 kg. The two proposed offsets predict uncorrected scale readings of 0.600 and 0.700 kg. Compare the raw reading with both. Then apply the independent calibration and compare the corrected mass with the fluid-specific prediction of 0.600/Z kg. A nonlinear scale error or a thermal gradient could also produce a varying discrepancy.')]),
  readings:[reading("Engineering thermodynamics · 3.1 Ideal gas and ideal gas equation of state","https://pressbooks.bccampus.ca/thermo1/chapter/3-1-ideal-gas-and-ideal-gas-equation-of-state/",'Reconcile mass and molar forms of the gas constant.'),reading("Engineering thermodynamics · 3.2 Real gas and compressibility factor","https://pressbooks.bccampus.ca/thermo1/chapter/3-2-real-gas-and-compressibility-factor/",'Find the reduced variables used to locate a state on a compressibility chart.'),reading("Engineering thermodynamics · 4.1 Internal energy in a system","https://pressbooks.bccampus.ca/thermo1/chapter/4-1-internal-energy/",'Identify where an internal-energy change needs heat-capacity data.')]
} satisfies Week
