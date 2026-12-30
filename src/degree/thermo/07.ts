import figures from '../figures/thermo/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Turbines, compressors, nozzles and valves',
  question:'A turbine, nozzle and throttle can all reduce pressure. Where does the available energy go in each device?',
  goals:['Reduce the steady-flow balance using physical features of a device.','Distinguish shaft power from enthalpy flow and jet kinetic energy.','Determine an outlet state after throttling from compatible property data.'],
  needs:['The steady-flow energy balance.','Saturated and superheated property tables.'],workshop:'09-03',
  sections:[
    s('Look for a shaft',
      t('A turbine delivers shaft power. A compressor receives it. If a steady one-inlet, one-outlet device is adiabatic and the speed and height changes are small, the signed shaft power by the system equals the enthalpy decrease per kilogram times the mass rate.',String.raw`\dot W_{\rm shaft}=\dot m(h_1-h_2)`),
      t('Compressor data are often reported as positive input magnitudes. With heat leaking out, some input replaces that loss. With negligible speed and elevation changes the shaft input equals the mass rate times the specific enthalpy rise, plus the heat loss rate.'),
      t('For a reversible adiabatic pump with negligible port speed and height changes, the shaft input per kilogram is the enthalpy rise. For an ideal incompressible liquid the temperature and internal energy remain fixed in this process. From h = u + pv, the rise is v times the pressure increase. The actual drive must also cover losses. Compare the fluid boundary with the motor boundary before quoting input power.')),
    s('Look for a jet',
      t('A nozzle redirects a drop in specific enthalpy into directed kinetic energy. A diffuser slows a stream to recover static enthalpy and often pressure. For steady adiabatic flow with no shaft and negligible elevation change, their common relation is',String.raw`h_1+\frac{C_1^2}{2}=h_2+\frac{C_2^2}{2}`),
      t('When using speeds in m/s, put enthalpy in J/kg. The quantity on either side is the stagnation enthalpy. It can stay constant even when friction reduces the stagnation pressure.'),
      t('For a proposed outlet state compute the indicated speed squared. A negative result means the specified enthalpy rise requires more kinetic energy than is available under these assumptions. Check the data before taking a square root.')),
    {title:'Which housing is rejecting the heat?',steps:[
      {text:'At steady state a compressor package draws 30 kW electrically. Gas flows at 0.40 kg/s, with static enthalpy rising from 300 to 357 kJ/kg and speed from 25 to 125 m/s at equal elevations. The compressor casing rejects 1.2 kW. The motor and compressor lose heat separately. Only the shaft connects them.'},
      {text:'Surround the package first. Include the increase in jet power. Divide the difference of squared speeds by 2000 to obtain kJ/kg.',
        math:'\\dot E_{\\rm stream}=0.40\\left[357-300+\\frac{125^2-25^2}{2000}\\right]=25.8\\ \\mathrm{kW}'},
      {text:'The package must reject 4.2 kW. Subtract the casing loss to identify the motor loss. Then move the boundary to the motor alone.',
        math:'\\dot Q_{\\rm motor,out}=4.2-1.2=3.0\\ \\mathrm{kW},\\qquad \\eta_m=\\frac{30-3}{30}=0.90'},
      {text:'Check from the compressor side. The shaft supplies 27 kW, covering 25.8 kW gained by the gas and 1.2 kW lost at the casing.'}
    ]},
    s('Look downstream of the restriction',
      t('Choose throttle ports far enough from the local jet that changes in bulk kinetic energy are small. For an insulated valve with no work connection and negligible elevation change the steady balance reduces to h₂ ≈ h₁.'),
      t('The lower exit pressure and this enthalpy together determine the outlet state. An ideal gas at fixed composition retains its temperature in this model. A real fluid can cool, warm or flash into a two-phase mixture.'),
      t('A pressure drop by itself does not fix a work output. In a throttle, irreversible dissipation reduces the opportunity to extract work. In a turbine an external load receives power through the shaft.'))
  ],
  worked:[
    ex('Check the motor rating calculation','A compressor passes 0.30 kg/s. Specific enthalpy rises from 290 to 430 kJ/kg and the housing rejects 6 kW. Ignore speed and height changes. Find shaft input.',[
      t('The stream gains 0.30 × 140 = 42 kW. The housing loses an additional 6 kW.'),
      t('The required input is 48 kW. Under the convention of work by the device, Ẇ = −48 kW.')],
      'An energy balance drawn around the electric motor as well would need motor losses.'),
    ex('Recover the inlet speed term','A steady adiabatic nozzle has no work connection and equal inlet and outlet heights. The inlet speed is 80 m/s and the static enthalpy drop is 40 kJ/kg. Find its exit speed.',[
      t('Write C₂² = 80² + 2 × 40,000 = 86,400 m²/s².'),
      t('The positive speed is 293.94 m/s. Dropping the inlet term would give only 282.84 m/s.')],
      'Check that the kinetic energy gain is 40,000 J/kg.'),
    ex('Predict flash vapor','Liquid with enthalpy 260 kJ/kg flows steadily into an insulated throttle. Assume no shaft work. At the lower pressure a teaching table gives hf = 200 and hg = 400 kJ/kg. Neglect speed and height changes. At equilibrium downstream, what fraction of the mass is vapor?',[
      t('No shaft work crosses the valve. Outlet enthalpy is 260 kJ/kg, between the saturated endpoints.'),
      t('The mass fraction of vapor is (260 − 200)/(400 − 200) = 0.30.')],
      'Vapor formation is possible even though heat transfer through the valve is negligible.')
  ],
  practice:[
    num('A steady turbine carries 0.75 kg/s from h = 760 to 580 kJ/kg. The casing loses 8 kW. Neglect speed and elevation changes. Find output.','Shaft output','kW',127,.05,'Reduce the stream energy drop by the casing loss.',[
      t('The stream releases 135 kW. With 8 kW leaving as heat, the shaft delivers 127 kW.')],
      'The power is below the adiabatic estimate at those same endpoints.',[[143,'Heat loss leaves the turbine alongside the output.']]),
    num('A steady adiabatic nozzle with no work connection and negligible height change receives gas at 30 m/s. Static enthalpy drops by 60 kJ/kg. Find outlet speed.','Exit speed','m/s',Math.sqrt(120900),.05,'Convert the drop to J/kg before adding the inlet speed squared.',[
      t('The squared exit speed is 900 + 120,000. Its square root gives 347.71 m/s.')],
      'The inlet kinetic energy is small but included.'),
    decide('A fixed-composition ideal gas with positive specific heat flows steadily through an insulated throttle with no shaft work. Neglect changes in speed and elevation. What happens to the temperature?',[
      ['It falls in proportion to pressure.','That would require constant specific volume.'],['It stays constant at fixed enthalpy.','This result uses the ideal-gas model.'],['It rises during the throttle process.','Dissipation alone does not set the endpoint temperature.']],1,'Use the steady-flow balance first and the property model second.',[
      t('The throttle conserves enthalpy in this model. The ideal-gas h(T) relation then fixes the same temperature at both ports.')],
      'For a real gas the conclusion may change.'),
    num('A reversible adiabatic pump handles liquid of constant v = 0.0010 m³/kg through a pressure rise of 5.0 MPa. Ignore port kinetic and potential changes. Find ideal work input per kilogram.','Specific input','kJ/kg',5,.005,'Express pressure rise in kPa before multiplying by v.',[
      t('Multiply 5000 kPa by 0.0010 m³/kg to obtain 5.0 kJ/kg.')],
      'This is a positive input magnitude.')
  ],
  assignment:assignment('Identify an unlabeled pressure reducer','A steady insulated device passes 0.20 kg/s at equal port elevations. Inlet conditions are 480 kJ/kg and 40 m/s. Measured exit conditions are 440 kJ/kg and 240 m/s at lower pressure. Both enthalpy readings are reported as static values. Treat the flows as uniform at the measurement sections. The log calls the reducer a nozzle with no work connection. Use the stated values as exact.',
    ['Check the no-shaft claim using both kinetic-energy terms.','Calculate either the missing shaft output under insulation or the heat rate required if the shaft truly is absent.','Predict outlet speed if both the insulation and no-shaft claims hold with the recorded enthalpies. State what to inspect next.'],
    [t('The kinetic energy gain is (240² − 40²)/2000 = 28.0 kJ/kg, while enthalpy falls by 40 kJ/kg. Each kilogram loses 12 kJ of total stream energy.'),
     t('At 0.20 kg/s the imbalance is 2.40 kW. Under insulation this would be shaft output. If there is no shaft, the signed heat input must be −2.40 kW.'),
     t('With neither transfer, C₂ = √(1600 + 80,000) = 285.66 m/s. Inspect the port stations, speed profiles and whether the reported enthalpies are static or stagnation values before proposing hidden work.')]),
  readings:[reading("Engineering thermodynamics · 5.3 Applications of the mass and energy conservation equations in steady flow devices","https://pressbooks.bccampus.ca/thermo1/chapter/5-5-application-of-the-mass-and-energy-conservation-equations-in-steady-flow-devices/",'Compare the terms retained for a nozzle, turbine and throttling valve.'),reading("Engineering thermodynamics · 2.4 Thermodynamic tables","https://pressbooks.bccampus.ca/thermo1/chapter/thermodynamic-tables/",'Use the two outlet properties after throttling to select a phase.'),reading("Engineering thermodynamics · 6.10 Applications of the second law of thermodynamics in open systems","https://pressbooks.bccampus.ca/thermo1/chapter/applications-of-the-second-law-of-thermodynamics-in-open-systems/",'Inspect the limiting work for an ideal liquid pump.')]
} satisfies Week
