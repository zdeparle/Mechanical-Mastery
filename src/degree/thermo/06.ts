import figures from '../figures/thermo/06'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'06', title:'Flow work and the control-volume balance',
  question:'A moving belt can carry an object through a doorway. What carries a fluid element across the inlet of a compressor, and where does that energy appear?',
  goals:['Derive the pressure term that combines with internal energy in a flowing stream.','Apply mass and energy balances with several crossings.','Check whether a steady-flow approximation is supported by the record.'],
  needs:['Mass conservation and average velocity.','Energy balances for closed systems.'],workshop:'09-03',
  onPaper: {
    after:"Count what passes through a section",
    title:"What would a mean-speed meter miss?",
    ask:"A steady liquid stream enters a mixing section through two equal strips of 2.00 cm² each, at uniform normal speeds of 5.00 and 15.0 m/s. It leaves through the same total area with uniform speed. Take density 1000 kg/m³ throughout. Find the inlet and outlet kinetic energy rates and the difference missed by using the inlet area-average speed. Assume both streams point downstream.",
    steps:[
      {text:"The two strips carry different mass rates despite equal areas. Add those rates to find the uniform exit speed.",
        math:"\\dot m_1=1.00,\\quad\\dot m_2=3.00\\quad(\\mathrm{kg/s}),\\qquad C_e=\\frac{4}{1000(4\\times10^{-4})}=10\\ \\mathrm{m/s}"},
      {text:"Each kilogram in the faster strip carries nine times the kinetic energy of a kilogram in the other strip. Three times as much mass passes through it per second.",
        math:"\\dot K_i=\\tfrac12[1(5^2)+3(15^2)]=350\\ \\mathrm W"},
      {text:"At the exit all 4 kg/s move at 10 m/s. The area-average shortcut assigns that speed to the inlet as well, concealing a 150 W decrease.",
        math:"\\dot K_e=\\tfrac12(4)(10^2)=200\\ \\mathrm W"},
    ],
    verify:"Without changing area or mass rate, replace both inlet speeds by 10 m/s. The actual kinetic energy decrease then vanishes. A mass balance cannot distinguish these two profiles.",
  },
  sections:[
    s('Count what passes through a section',
      t('Draw a fixed boundary across each pipe in a device. In a short interval dt, a uniform stream of normal speed C sweeps a prism of length C dt. Its mass is density times area times that length. Treat the inlet and outlet rates as positive magnitudes in their respective sums.',String.raw`\dot m=\rho A C,\qquad \frac{dm_{\rm cv}}{dt}=\sum_{\rm in}\dot m-\sum_{\rm out}\dot m`),
      t('Nonuniform flow requires an integral of density times normal speed over each section. The algebraic form above assumes a representative uniform state. The flux of kinetic energy weights each element of mass flow by half its speed squared. For flow normal to the port, this means integrating ρC³/2 over area. Cubing the area-average speed can miss a nonuniform profile.'),
      t('Steady operation means the properties at each location are time independent. Inlet and outlet states can differ. Equal total mass rates guarantee zero net mass accumulation, but a vessel with constant mass can still warm up.')),
    s('Price the push at a port',
      t('To inject a small slug, upstream fluid exerts force pA while the face moves a distance dx. The work pA dx equals p times the volume of the slug. Divide by its mass to obtain pv, the flow work per kilogram.'),
      t('A stream already carries specific internal energy u. Combining the two terms gives enthalpy h. Include kinetic and gravitational potential energy to describe the entire transported energy per unit mass.',String.raw`h=u+pv,\qquad \theta=h+\frac{C^2}{2}+gz`),
      t('Use joules per kilogram for every term or divide both mechanical terms by 1000 when the enthalpy table uses kJ/kg. Do not add a separate pressure-work term after using h. A motor connection still belongs in the nonflow work term.')),
    s('Keep storage on the left',
      t('Sum heat input, subtract work delivered apart from the pressure work already in h, and add each incoming energy rate before subtracting each outgoing rate. The remainder changes the energy stored inside the boundary.',String.raw`\frac{dE_{\rm cv}}{dt}=\dot Q-\dot W+\sum_{\rm in}\dot m\theta-\sum_{\rm out}\dot m\theta`),
      t('For a receiver, count the mass already inside at its own specific internal energy. Flow work enters the balance at the ports. Include any macroscopic kinetic and potential energy as well. Enthalpy arises in the stream terms. This distinction matters when a receiver fills.'),
      t('For one inlet and one outlet at steady state, the two mass rates agree. If the working fluid loses enthalpy, the difference can appear as shaft output, heat loss or a faster or higher exiting stream. Check all three before assigning it to useful power.')),
    {title:'Can two unknown outlet rates both be positive?',steps:[
      {text:'A steady device takes in 2 kg/s, delivers 44 kW of shaft power and loses 16 kW of heat. The inlet carries 440 kJ/kg. Outlet streams A and B carry 360 and 460 kJ/kg respectively. Each value includes enthalpy and any kinetic and gravitational terms on one common basis.'},
      {text:'Find the energy rate left for the outlets. Dividing by total outflow turns this into the average each exiting kilogram must carry.',
        math:'\\dot E_{\\rm out}=2(440)-44-16=820\\ \\mathrm{kW},\\qquad \\bar\\theta=410\\ \\mathrm{kJ/kg}'},
      {text:'Start with all flow through B. Each kilogram per second redirected to A reduces the outgoing energy rate by 100 kW.',
        math:'\\dot m_A=\\frac{2(460)-820}{460-360}=1\\ \\mathrm{kg/s},\\qquad \\dot m_B=1\\ \\mathrm{kg/s}'},
      {text:'Suppose shaft output rose to 160 kW with all port properties and the heat loss fixed. The required average would fall to 352 kJ/kg, below either outlet value. Rebalancing the flows alone cannot achieve it.'}
    ]}
  ],
  worked:[
    ex('Evaluate an inlet','Air at a uniform section has density 1.15 kg/m³, area 0.020 m² and normal speed 30 m/s. Find mass flow and kinetic-energy rate.',[
      t('The volume rate is 0.020 × 30 = 0.600 m³/s. Multiplication by density gives 0.690 kg/s.'),
      t('Specific kinetic energy is 450 J/kg. Multiplying by 0.690 kg/s gives 310.5 W.')],
      'For fixed area and density, doubling speed multiplies the kinetic-energy rate by eight.'),
    ex('Reconstruct enthalpy','A stream has u = 420 kJ/kg, p = 250 kPa absolute and v = 0.60 m³/kg. Find h and the rate carried as enthalpy at 0.20 kg/s.',[
      t('Pressure work is 250 × 0.60 = 150 kJ/kg. Add 420 to obtain 570 kJ/kg.'),
      t('Enthalpy flow is 0.20 × 570 = 114 kW. Of this, 30 kW comes from the pv term.')],
      'Adding 30 kW to 114 kW would count the pressure work twice.'),
    ex('Apply both balances','A steady separator receives 3.0 kg/s at h = 500 kJ/kg. It sends 2.0 kg/s out at 400 kJ/kg. A second exit carries the rest. The device loses 30 kW of heat and has no shaft. Neglect speed and height changes. Find the second exit enthalpy.',[
      t('The remaining rate is 3.0 − 2.0 = 1.0 kg/s. The total enthalpy rate available to both exits is 1500 − 30 = 1470 kW.'),
      t('The first exit carries 800 kW. The other carries 670 kW, which gives 670 kJ/kg at 1.0 kg/s.')],
      'The two streams together carry 30 kW less enthalpy than the inlet.')
  ],
  practice:[
    num('At a pipe section u = 650 kJ/kg, p = 500 kPa absolute and v = 0.400 m³/kg. Find h.','Specific enthalpy','kJ/kg',850,.1,'Add the pressure work per kilogram.',[
      t('The flow-work term is 200 kJ/kg, giving h = 850 kJ/kg.')],
      'A pressure in kPa times m³/kg produces kJ/kg.'),
    num('A uniform stream crosses a normal section of area 0.025 m² at 50 m/s and density 1.2 kg/m³. Find mass flow.','Mass flow','kg/s',1.5,.001,'First compute swept volume per second.',[
      t('The stream sweeps 1.25 m³/s. Multiply by 1.2 kg/m³ to get 1.50 kg/s.')],
      'The density converts volume rate to mass rate.',[[1.25,'That is the volume flow in m³/s. Include the density.']]),
    decide('An insulated rigid receiver has a single inlet and no exit. Which quantities appear during filling if speed, height and shaft work are negligible?',[
      ['Stored internal energy and incoming enthalpy.','The inlet push comes with the stream, while the stored gas occupies the fixed receiver.'],['Stored enthalpy and incoming internal energy.','The stream would be missing the flow-work term.'],['Equal enthalpy rates in and out.','There is no exit, and mass is accumulating.']],0,'Identify the fluid that crosses a port and the fluid that stays behind.',[
      t('Energy stored in the fixed tank changes by U₂ − U₁. Each entering kilogram brings its internal energy plus the flow work needed to push it through the inlet. Together these give h at entry, so the change in storage is the integral of inlet enthalpy over the mass admitted.')],
      'A fixed volume does not imply a fixed mass.'),
    num('A steady expander passes 1.50 kg/s. Inlet and outlet h are 450 and 330 kJ/kg. Speed rises from 40 to 100 m/s. Heat loss is 12 kW. Ignore height change. Find shaft output.','Power out','kW',161.7,.05,'Subtract the gain in stream kinetic energy and the heat loss from the enthalpy rate drop.',[
      t('Enthalpy falls at 180 kW. Kinetic energy increases by 4.2 kJ/kg or 6.3 kW. The shaft receives 180 − 6.3 − 12 = 161.7 kW.')],
      'Removing the speed change would raise the prediction to 168 kW.',[[168,'The faster jet carries away some of the available energy.']])
  ],
  assignment:assignment('Test whether a bench is steady','Two inlets deliver 0.40 kg/s at 160 kJ/kg and 0.60 kg/s at 340 kJ/kg. One exit carries 0.98 kg/s at 270 kJ/kg. A heater supplies 4 kW electrically. Heat leaves at 1 kW. Treat all rates as exact and constant for 50 s. Use a common enthalpy reference for this one fluid. Neglect kinetic and potential contributions in storage and at the ports. Electrical input is the only work interaction.',
    ['Compute changes in stored mass and energy over the interval.','Determine the exit mass rate and specific enthalpy required for both balances to be steady with all inlet and transfer data unchanged.','Explain why correcting one instrument to close the mass balance need not close the energy balance.'],
    [t('Mass accumulates at 0.02 kg/s, adding 1.00 kg. Incoming enthalpy rate is 64 + 204 = 268 kW. Add 3 kW of net energy input and subtract 0.98 × 270 = 264.6 kW. On the supplied property reference, stored energy increases by 6.4 kW × 50 s = 320 kJ. Because mass also accumulates, this alone gives neither the sign of the temperature change nor the change in specific internal energy.'),
     t('For steady operation the exit must carry 1.00 kg/s and 271 kW, requiring h = 271 kJ/kg.'),
     t('Adjusting only the indicated flow to 1.00 kg/s with h = 270 kJ/kg still leaves 1 kW accumulating. Compare inventory, temperature history and instrument uncertainty before treating a residual as a calibration error.')]),
  readings:[reading("Engineering thermodynamics · 5.1 Enthalpy","https://pressbooks.bccampus.ca/thermo1/chapter/5-1-enthalpy/",'Derive pv using a displacement of one fluid slug.'),reading("Engineering thermodynamics · 5.2 Mass and energy conservation equations in a control volume","https://pressbooks.bccampus.ca/thermo1/chapter/5-2-steady-flow-and-transient-flow/",'Locate the storage terms in the unsteady balances.'),reading("Engineering thermodynamics · 5.3 Applications of the mass and energy conservation equations in steady flow devices","https://pressbooks.bccampus.ca/thermo1/chapter/5-5-application-of-the-mass-and-energy-conservation-equations-in-steady-flow-devices/",'Mark the approximations used at each port of a steady device.')]
} satisfies Week
