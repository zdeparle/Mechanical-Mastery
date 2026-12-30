import figures from '../figures/thermo/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Systems, properties and state',
  question:'The gauge on an air spring reads zero. Is the chamber empty, and would the answer change if the piston moved?',
  goals:['Choose a boundary and identify mass and energy crossings.','Convert between gauge and absolute pressure and between total and specific quantities.','Count independent properties before evaluating a state.'],
  needs:['Free-body diagrams and pressure as force per area.','Mass, volume and absolute temperature.'],workshop:'09-01',
  sections:[
    s('Draw a line around the material you mean',
      t('Follow the air trapped inside a sealed cylinder. Its boundary moves with the piston. No air crosses the boundary, so this is a closed system even while the volume changes. Heat can cross the wall and mechanical work can cross the moving face.'),
      t('Now draw a fixed boundary around a filling port and cylinder. Air crossing the inlet carries energy with it. This control volume can accumulate mass. A control volume can also operate steadily, with streams crossing while the amounts inside stay constant.'),
      t('An isolated system exchanges neither mass nor energy with its surroundings. Insulation suppresses heat transfer. It still allows shaft work, moving boundaries or flow if the apparatus permits them. Start each calculation with a sketch and a list of permitted crossings.')),
    s('Audit the instruments',
      t('A vented pressure gauge compares a local pressure with the atmosphere at its reference port. A zero reading means equality with that reference. A vacuum gauge often displays the positive magnitude by which pressure falls below atmosphere.',String.raw`p_{\rm abs}=p_{\rm atm}+p_{\rm gauge}=p_{\rm atm}-p_{\rm vacuum}`),
      t('Gas laws use absolute pressure and an absolute temperature scale. For a frictionless vertical piston in static equilibrium with gas beneath it, the gas supplies an upward force equal to absolute gas pressure times area. It balances atmospheric pressure times that same area plus the piston weight and any downward load. The load per area contributes the pressure difference.'),
      t('For a fluid at rest with uniform density, pressure increases downward by ρg times the depth. A sensor at the bottom of a liquid column may therefore read above the pressure at the free surface. Specify the height and reference of each reading.')),
    {title:'Did the gas pressure rise when the dial doubled?',steps:[
      {text:'A test chamber encloses a sealed vessel. Its lower tap lies 0.75 m below the surface of a stationary liquid of density 800 kg/m³. The gas above the liquid has uniform pressure. A differential sensor reads tap pressure minus chamber pressure. Take g = 9.81 m/s².'},
      {text:'Initially the sensor reads +9 kPa. Chamber pressure is 12 kPa above room air at 101 kPa absolute. Trace the pressure references from the room to the tap, then up through the liquid.',
        math:'p_{\\rm gas}=101+12+9-\\frac{800(9.81)(0.75)}{1000}=116.114\\ \\mathrm{kPa}'},
      {text:'Later the sensor reads +18 kPa. The chamber is 5 kPa above room air at 99 kPa absolute. Liquid depth and density are unchanged.',
        math:'p_{\\rm tap}=99+5+18=122\\ \\mathrm{kPa}'},
      {text:'Both tap pressures are 122 kPa absolute, so the inferred gas pressures agree. The chamber pressure fell by 9 kPa. The larger dial reading alone gives no evidence that the gas warmed.'}
    ]},
    s('Ask what doubles when you duplicate the cylinder',
      t('Mass, volume and total internal energy double for two identical cylinders considered together. These extensive quantities scale with the amount. At a common uniform equilibrium state, temperature and pressure remain unchanged. They are intensive.'),
      t('Dividing an extensive quantity by mass gives a specific property. Density and specific volume are reciprocals, so measuring both gives only one independent fact.',String.raw`v=\frac{V}{m}=\frac{1}{\rho},\qquad u=\frac{U}{m}`),
      t('A simple compressible pure substance in equilibrium generally needs two independent intensive properties to fix its state. For a pure liquid–vapor mixture at equilibrium, saturation pressure fixes the temperature. Two cylinders can share those readings even if one holds much more vapor per unit mass. A specific volume measurement can distinguish them. A rapidly moving piston can also leave gradients that defeat a single uniform-state description.'))
  ],
  worked:[
    ex('Read an air spring','A vented gauge reads 220 kPa at a location where atmospheric pressure is 96 kPa. Find absolute pressure and the net pressure force on a piston of area 0.004 m² exposed to that atmosphere.',[
      t('The absolute pressure is 96 + 220 = 316 kPa. The outside face carries 96 kPa in the opposite direction.'),
      t('The net pressure force is 220,000 × 0.004 = 880 N toward the outside.')],
      'Absolute pressure belongs in a gas law. The pressure difference belongs in this force balance.'),
    ex('Locate a pressure port','A tank contains a stationary liquid with density 920 kg/m³. A sensor reads 110 kPa absolute at 0.75 m below the surface. Find surface pressure with g = 9.81 m/s².',[
      t('Moving up 0.75 m reduces the pressure by 920 × 9.81 × 0.75 ≈ 6769 Pa.'),
      t('Surface pressure is about 110 − 6.77 = 103.23 kPa absolute.')],
      'A deeper port would read higher at the same surface pressure.'),
    ex('Account for a divided vessel','Two sealed compartments each hold 0.40 kg of the same fluid at a common equilibrium state. Each occupies 60 L. Find total volume and specific volume.',[
      t('The combined volume is 120 L = 0.120 m³ and mass is 0.80 kg.'),
      t('Specific volume is 0.120/0.80 = 0.150 m³/kg. One compartment gives exactly the same value.')],
      'Duplicating the contents leaves density unchanged.')
  ],
  practice:[
    num('A vacuum instrument displays 28 kPa below the local atmosphere of 99 kPa. Find the absolute pressure.','Absolute pressure','kPa',71,.01,'Express the instrument reading as a signed gauge pressure.',[
      t('Gauge pressure is −28 kPa. Adding it to 99 kPa gives 71 kPa absolute.')],
      'Absolute pressure is positive and below the local atmosphere.',[[127,'The instrument reports the magnitude of a pressure deficit.']]),
    decide('A rigid, sealed cylinder is insulated. A shaft turns a paddle inside the gas. The system contains gas and paddle, and its boundary cuts the shaft. Which transfer is possible?',[
      ['Mass transfer only.','The seals prevent a mass crossing.'],['Shaft work only.','The rotating shaft transmits energy through the boundary.'],['No transfer of any kind.','Insulation addresses heat only.']],1,'Identify the connection that can transmit torque through an angle.',[
      t('The system is closed and adiabatic. The external drive can still deliver work through the shaft.')],
      'A closed adiabatic system can change internal energy.'),
    num('A gas sample has mass 60 g and occupies 18 L. Find specific volume.','Specific volume','m³/kg',.3,.0005,'Convert both quantities to SI first.',[
      t('The volume is 0.018 m³ and the mass is 0.060 kg. Dividing gives 0.300 m³/kg.')],
      'The density is its reciprocal, about 3.33 kg/m³.'),
    num('A vertical piston in static equilibrium has area 30 cm². Gas below supports a total downward weight and applied load of 120 N in addition to an upper atmosphere of 102 kPa. Neglect friction and any support stops. Find absolute gas pressure.','Absolute gas pressure','kPa',142,.02,'Draw the forces on both piston faces.',[
      t('Convert 30 cm² to 0.0030 m². The load adds (120 N)/(0.0030 m²) = 40000 Pa, or 40 kPa. The absolute pressure is 102 + 40 = 142 kPa.')],
      'Removing the load would bring a freely moving massless piston to atmospheric pressure.',[[40,'That is the pressure difference across the piston.']])
  ],
  assignment:assignment('Audit the log from a filling station','A rigid 24 L vessel initially contains 0.040 kg of air at 45 kPa gauge. After filling and settling it holds 0.100 kg at 260 kPa gauge. A local barometer reads 98 kPa throughout. The valve is shut at both recorded states. Assume well-mixed equilibrium at the endpoints and no outlet or leaks.',
    ['Tabulate mass, volume, specific volume and absolute pressure at each endpoint.','Choose a boundary for filling and another for the subsequent cooling with valves shut. Identify the mass crossing and possible energy transfers in each interval.','Explain which observations establish that a state changed and whether the log determines the heat transfer.'],
    [t('The total volume stays at 0.024 m³. At 0.040 kg the specific volume is 0.600 m³/kg and absolute pressure 143 kPa. At 0.100 kg the corresponding values are 0.240 m³/kg and 358 kPa.'),
     t('A fixed boundary cutting the inlet admits 0.060 kg, together with its carried energy. Heat can also cross the vessel wall. With the valve shut the same region contains fixed mass. Rigid walls eliminate moving-wall work in both intervals.'),
     t('Both specific volume and absolute pressure changed. The endpoint log cannot separate energy arriving with the inlet from heat through the wall. For a tank with no work connections, the change in stored energy equals heat entering plus all energy brought through the inlet. To isolate heat, a property model must give the change in stored energy and the inlet record must give the energy carried by the added air. A temperature record alone would still leave the inlet history to check.')]),
  readings:[reading("Engineering thermodynamics · 1.2 System and surroundings","https://pressbooks.bccampus.ca/thermo1/chapter/system-and-surroundings/",'Trace the boundary around the filling port and name each interaction.'),reading("Engineering thermodynamics · 1.3 Extensive and intensive properties","https://pressbooks.bccampus.ca/thermo1/chapter/extensive-and-intensive-properties/",'Repeat the two-cylinder test for enthalpy and specific enthalpy.'),reading("Engineering thermodynamics · 1.4 State, process, and cycle","https://pressbooks.bccampus.ca/thermo1/chapter/state-process-and-cycle/",'Distinguish an equilibrium state from a path between two measured states.')]
} satisfies Week
