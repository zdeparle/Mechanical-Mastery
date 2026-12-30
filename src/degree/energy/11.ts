import figures from '../figures/energy/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Moist air, coils and ventilation loads',
  question:'Why can two streams of air at the same temperature place very different loads on a cooling coil?',
  goals:['Convert partial pressure to humidity ratio at a specified total pressure.','Mix two streams on a dry-air basis and check saturation.','Account for the mass and enthalpy that leave through a drain.'],
  needs:['Ideal gas mixtures and partial pressure.','Mass and energy balances on a steady control volume.'],workshop:'09-03',
  sections:[
    s('Choose a mass that stays in the duct',
      t('A cooling coil can remove water as liquid. The dry air passing through it remains in the gas stream if there is no leakage. Use one kilogram of dry air as the accounting unit and call the vapor mass per unit dry air ω.'),
      t('Model water vapor and dry air as ideal gases at a common temperature. Dividing their ideal gas masses cancels the common volume and temperature. The ratio of molar masses is approximately 0.622.',String.raw`\omega=0.622\frac{p_v}{p-p_v},\qquad p_v=\phi p_{\rm sat}(T)`),
      t('Relative humidity φ is a fraction in this expression. Use the same pressure units everywhere. Cooling at constant total pressure with no condensation preserves ω and raises relative humidity as saturation pressure falls. The dew point satisfies psat(Tdp) = pv.')),
    s('Mix the streams before reading a temperature',
      t('A useful low-pressure approximation takes liquid water at 0°C as the water enthalpy reference. With T in °C, h in kJ per kilogram dry air and ω in kg/kg, the vapor term accounts for both vaporization and sensible energy.',String.raw`h\simeq 1.006T+\omega(2501+1.86T)`),
      t('Suppose a fraction f of the dry-air flow comes from outdoors and the remainder returns from the room. At steady state with negligible heat exchange, work and motion effects and no liquid formation, both h and ω are flow-weighted averages.',String.raw`\omega_m=f\omega_o+(1-f)\omega_r,\quad h_m=fh_o+(1-f)h_r,\quad T_m=\frac{h_m-2501\omega_m}{1.006+1.86\omega_m}`),
      t('Check the resulting vapor pressure against saturation at the mixture temperature. Supersaturation signals that the assumed all-vapor outlet needs revision. Averaging relative humidities can obscure this problem.')),
    s('Include the drain in the energy balance',
      t('For a coil receiving dry air at rate ṁa, a fall in humidity ratio sets the condensate rate. Assume steady flow, no fan inside the boundary and condensate leaving as liquid at Td in °C.',String.raw`\dot m_d=\dot m_a(\omega_i-\omega_o),\qquad h_d\simeq 4.18T_d`),
      t('Both the conditioned air and liquid carry energy out. Express heat removed as a positive magnitude. The last term prevents liquid enthalpy from being counted as heat transferred to the coolant.',String.raw`\dot Q_{\rm removed}=\dot m_a(h_i-h_o)-\dot m_d h_d`),
      t('The correction can be small with this reference. If the reference changes, use it consistently for both vapor and liquid. To see the cancellation, shift the water reference by c kJ/kg. The air-side enthalpy difference then gains (ωᵢ − ωₒ)c per kilogram of dry air. Subtracting the drain term cancels exactly the same contribution. Dropping the drain would make the answer depend on the reference.')),
    {title:'Which mass belongs in the coil calculation?',steps:[
      {text:'Two moist streams enter an insulated mixer at 0.765 and 1.515 kg/s total. Their humidity ratios are 0.020 and 0.010 kg/kg dry air. Their enthalpies are 85 and 50 kJ/kg dry air. No liquid forms during mixing. A steady coil delivers air at humidity ratio 0.008 and enthalpy 36 kJ/kg dry air. Use drain enthalpy 42 kJ/kg liquid on the same reference. Ignore work and external losses.'},
      {text:'Each kilogram of dry air brings ω kilograms of vapor. Strip off that extra mass before weighting either inlet property.',
        math:'\\dot m_{a,1}=0.765/1.020=0.75,\\qquad\\dot m_{a,2}=1.515/1.010=1.50\\quad(\\mathrm{kg/s})'},
      {text:'Use dry-air weights of one third and two thirds. The mixed enthalpy is 61.667 kJ/kg dry air. Water removal follows from a separate species balance.',
        math:'\\dot m_d=0.75(0.020)+1.50(0.010)-2.25(0.008)=0.012\\ \\mathrm{kg/s}'},
      {text:'The air enthalpy rate drops by 57.75 kW. The drain carries 0.504 kW away. A coil with only 55 kW available cannot meet the resulting 57.246 kW duty.'}
    ]}
  ],
  worked:[
    ex('Convert a humidity measurement','At 100 kPa total pressure a sensor reads 60% relative humidity. At the sensor temperature saturation pressure is 3.00 kPa. Find the humidity ratio.',[
      t('The vapor partial pressure is 0.60 × 3.00 = 1.80 kPa. Dry air contributes 98.20 kPa.'),
      t('The ratio is 0.622 × 1.80/98.20 ≈ 0.01140 kg/kg, or 11.40 g/kg.')],
      'A reported 60% relative humidity corresponds here to only about 11 grams of vapor per kilogram of dry air.'),
    ex('Predict a mixed state','Outdoor air supplies 0.40 kg/s dry air at h = 80 kJ/kg and ω = 0.018. Return air supplies 1.20 kg/s at h = 44 and ω = 0.008. At 100 kPa, find the mixed humidity ratio, specific enthalpy and temperature. Check whether an all-vapor outlet is plausible using 3.4 kPa as the approximate saturation pressure near the mixed state.',[
      t('Outdoor fraction is one quarter. Mixed h = 53 kJ/kg and ω = 0.0105 kg/kg.'),
      t('Temperature is (53 − 2501 × 0.0105)/(1.006 + 1.86 × 0.0105) ≈ 26.07°C. Vapor pressure is 100 × 0.0105/(0.622 + 0.0105) ≈ 1.66 kPa.')],
      'The vapor pressure lies below saturation, so the assumed gas outlet is plausible.'),
    ex('Read a condensate meter','A coil handles 2 kg/s dry air. Humidity ratio falls from 15 to 9 g/kg. Enthalpy drops by 25 kJ/kg dry air. Liquid leaves through the drain at 10 °C. Find its mass rate and the heat removal rate at the coolant boundary.',[
      t('Liquid flow is 2 × 0.006 = 0.012 kg/s. On the moist-air enthalpy datum, take liquid water at 0 °C as zero. At 10 °C its specific enthalpy is about 4.18 × 10 = 41.8 kJ/kg. The drain carries 0.012 × 41.8 = 0.5016 kW.'),
      t('The coil removes 50 − 0.5016 ≈ 49.50 kW.')],
      'An independent water collection over one hour should approach 43.2 kg if the drain has reached steady flow.')
  ],
  practice:[
    num('Total pressure is 102 kPa and vapor partial pressure is 2 kPa. Use the molar mass ratio 0.622 to find humidity ratio per kilogram dry air.','Humidity ratio','kg/kg',.01244,.000002,'Dry air contributes the remaining partial pressure.',[
      t('The denominator is 102 − 2 = 100 kPa. The ratio is 0.622 × 2/100 = 0.01244 kg/kg.')],
      'This is also 12.44 g/kg.',[[.0121960784,'Use the dry-air pressure in the denominator.']]),
    decide('A sealed parcel of air with nonzero water vapor cools at constant total pressure while staying above its dew point. What happens?',[
      ['Both humidity ratio and relative humidity fall.','The mass of each gas stays fixed.'],['Humidity ratio rises and relative humidity stays constant.','The saturation pressure changes as the parcel cools.'],['Humidity ratio stays fixed and relative humidity increases.','At fixed composition and total pressure the vapor pressure stays fixed as saturation pressure falls.']],2,'Compare a ratio of masses with a ratio of pressures.',[
      t('The vapor and dry-air masses remain unchanged. With a lower saturation pressure, the same vapor pressure occupies a larger fraction of saturation.')],
      'At the dew point the assumptions must be reconsidered before further cooling.'),
    num('A stream contains 1.5 kg/s dry air. Cooling reduces humidity ratio from 16 to 8 g/kg. Find condensate collected per hour in steady operation.','Condensate','kg/h',43.2,.01,'Convert the difference to kg/kg and seconds to hours.',[
      t('Collection is 1.5 × 0.008 × 3600 = 43.2 kg/h.')],
      'Only the change in water content collects in the drain.',[[.012,'That is the numerical value in kilograms per second.']]),
    num('A coil processes 1.5 kg/s dry air with a 20 kJ/kg dry-air enthalpy drop. Condensate flows at 0.006 kg/s with enthalpy 50 kJ/kg on the same reference. Find heat removed.','Coil duty','kW',29.7,.005,'Subtract the enthalpy flow leaving in the drain.',[
      t('Air loses 30 kW. Liquid carries away 0.30 kW, leaving 29.70 kW for the coil.')],
      'The two outgoing energy paths add to 30 kW.',[[30,'Include the liquid energy flow.'],[30.3,'The condensate leaves the control volume.']])
  ],
  assignment:assignment('Check the outdoor-air damper','A teaching air handler carries 4 kg/s dry air. Outdoor air has h = 85 kJ/kg and ω = 0.020. Return air has h = 45 and ω = 0.008. Coil outlet targets are h = 35 and ω = 0.007. The drain enthalpy is 42 kJ/kg liquid. Assume unsaturated mixing, no leakage or fan heat, and fixed inlet conditions. The coil can remove 90 kW.',
    ['Find duty and condensate at 25% outdoor dry-air fraction.','Repeat at 40% and check the duty limit.','Solve for the limiting outdoor fraction under this model. Explain what additional decision this calculation leaves open.'],
    [t('At one quarter the mixture is at h = 55 and ω = 0.011. Drain flow is 0.016 kg/s and required duty is 80 − 0.672 = 79.328 kW.'),
     t('At 40% the mixture is at h = 61 and ω = 0.0128. Drain flow is 0.0232 kg/s and duty is 104 − 0.9744 = 103.0256 kW. The coil cannot meet both outlet targets.'),
     t('For fraction f, duty is 4(10 + 40f) − 168(0.001 + 0.012f) = 39.832 + 157.984f kW. The limiting fraction is f = (90 − 39.832)/157.984 ≈ 0.317551. With a setting increment of 0.0001, 0.3175 stays below 90 kW but 0.3176 would demand about 90.008 kW. The ventilation requirement is an independent constraint. Check whether a larger coil or upstream treatment is needed to meet it.')]),
  readings:[reading("Cornell · Psychrometrics","https://es.aap.cornell.edu/ESCourseReader/psychrometrics.html",'Trace constant humidity ratio and dew point on a psychrometric chart.'),reading("Purdue ME 418 · Psychrometric applications","https://www.purdue.edu/freeform/me418/wp-content/uploads/sites/30/2024/09/me-418-Psychrometric-Applications_Completed-1.pdf",'Set up a mixing or dehumidifying control volume using dry-air flow.'),reading("MIT Unified Engineering · 18.5 Heat Exchangers","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node131.html",'Compare thermal duties on opposite sides of an exchanger.')]
} satisfies Week
