import figures from '../figures/energy/09'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'09', title:'Vapor compression and refrigerant states',
  question:'If the expansion valve makes a liquid colder without removing heat, where does the cooling capacity of a refrigerator come from?',
  goals:['Reconstruct a vapor-compression cycle from four property states.','Distinguish a pressure drop through a valve from an expansion that produces work.','Test whether a change in subcooling reduces compressor input for the same refrigeration duty.'],
  needs:['Enthalpy and entropy of a pure substance.','Steady flow energy balances and isentropic efficiency.'],workshop:'09-03',
  sections:[
    s('Follow the refrigerant once around the loop',
      t('A cabinet warms when heat leaks through its walls. Refrigerant entering a cold coil absorbs that heat as some of the liquid evaporates. A compressor lifts the vapor to a pressure where the fluid can reject heat to the warmer room.'),
      t('Number the compressor inlet 1, discharge 2, condenser outlet 3 and valve outlet 4. Use a simple steady loop with no branching, negligible pipe losses and negligible velocity and elevation changes. Keep one reference for all refrigerant enthalpies.'),
      t('Solve the ideal discharge at the measured high pressure and inlet entropy. An irreversible insulated compressor needs more work than the reversible adiabatic comparison at the same discharge pressure. The two coincide in the reversible limit. Motor losses lie outside this fluid balance.',String.raw`s_{2s}=s_1,\qquad h_2=h_1+\frac{h_{2s}-h_1}{\eta_c}`)),
    s('Find the liquid still available to boil',
      t('In a small insulated valve the shaft work is zero. Equating the enthalpy flows gives h₄ = h₃. The pressure falls. At the lower pressure some of the liquid can vaporize, taking energy from the rest of the stream.'),
      t('Look up saturated liquid and vapor enthalpies at the evaporator pressure. Inside the two-phase region the vapor mass fraction x follows from the mixture enthalpy. The remaining liquid provides latent cooling as it boils.',String.raw`h_4=h_3,\qquad x_4=\frac{h_4-h_f}{h_g-h_f},\quad h_f\le h_4\le h_g`),
      t('A value outside that interval calls for a single-phase property lookup. For a pure fluid in equilibrium, pressure and temperature alone cannot determine the fraction of vapor at saturation.')),
    s('Put the meters on the drawing',
      t('If the evaporator outlet coincides with state 1, its heat uptake per kilogram is h₁ − h₄. The idealized loop gives a cooling coefficient of performance and a corresponding heat rejection.',String.raw`{\rm COP}_R=\frac{h_1-h_4}{h_2-h_1},\qquad \dot Q_H=\dot m(h_2-h_3)=\dot Q_L+\dot W_c`),
      t('If a warm suction pipe lies between the cold space and compressor, subtract heat picked up there from the credit to the cabinet. Include motor losses, fans and controls when comparing electricity bills.'),
      t('Subcooling liquid below its condensing temperature reduces h₃ at fixed pressure. With the other states held fixed this increases cooling per kilogram. Creating that subcooling may require another fan or a separate refrigeration stage. Charge it to the same comparison.')),
    {title:'Why can the same circulation fan appear in two balances?',steps:[
      {text:'A cold room needs 50 kW of cooling for product and envelope loads. A 2 kW circulation fan inside releases all of its input there as heat. A steady refrigerant loop removes 180 kJ/kg in the room and needs 45 kJ/kg of shaft work. The 90% efficient motor is outside. Ignore other loads.'},
      {text:'The coil must remove 52 kW. Match this larger duty before computing electrical input.',
        math:'\\dot m=52/180\\approx0.2889\\ \\mathrm{kg/s},\\qquad \\dot W_{\\rm shaft}=(52/180)(45)=13\\ \\mathrm{kW}'},
      {text:'The electrical meter includes the fan too. Use the original useful load to compare two installations serving the same room.',
        math:'P_{\\rm site}=13/0.90+2\\approx16.44\\ \\mathrm{kW},\\qquad {\\rm COP}_{\\rm useful}=50/P_{\\rm site}\\approx3.04'},
      {text:'A remote motor draws 2.2 kW for the same circulation. Only its 1.1 kW shaft output heats the room. At unchanged refrigerant states site input falls to 16.39 kW. Check the motor heat path carefully before crediting a 0.05 kW saving.'}
    ]}
  ],
  worked:[
    ex('Infer discharge from a comparison state','For a synthetic fluid h₁ = 390 and h₂s = 430 kJ/kg. Compressor isentropic efficiency is 0.80. Find the actual discharge enthalpy and the shaft power needed at 0.080 kg/s.',[
      t('Reversible work is 40 kJ/kg. Actual work is 40/0.80 = 50 kJ/kg.'),
      t('The outlet is at 440 kJ/kg. A flow of 0.080 kg/s would require 4.0 kW of shaft power.')],
      'The efficiency divides the change in enthalpy. Dividing the entire outlet enthalpy would make the result depend on the arbitrary reference.'),
    ex('Estimate flash gas','Liquid enters a valve at 240 kJ/kg. Low-side saturation endpoints are 180 and 380 kJ/kg. Find the evaporator inlet quality and cooling to saturated vapor.',[
      t('Quality is (240 − 180)/(380 − 180) = 0.30. Each kilogram contains 0.70 kg liquid.'),
      t('It can absorb 0.70 × 200 = 140 kJ before reaching saturated vapor.')],
      'The same duty follows by subtracting 240 from 380. Additional superheat would require a separate enthalpy increment.'),
    ex('Account for a suction line','Refrigerant flows at 0.20 kg/s. Enthalpies in kJ/kg are 235 at valve exit, 375 leaving the cabinet, 385 entering the compressor and 430 at discharge. Find the cabinet COP based on shaft power.',[
      t('The cabinet supplies 0.20 × (375 − 235) = 28 kW. The suction line adds 2 kW after the cabinet.'),
      t('Compression takes 0.20 × 45 = 9 kW. Cabinet COP is 28/9 ≈ 3.11.')],
      'Throttling leaves the enthalpy unchanged, so the condenser outlet is also at 235 kJ/kg. Its duty is 0.20(430 − 235) = 39 kW. That includes 28 from the cabinet, 2 from the line and 9 from compression.')
  ],
  practice:[
    num('Vapor enters an insulated compressor at 410 kJ/kg. Isentropic compression to the discharge pressure would leave it at 438 kJ/kg. With an isentropic efficiency of 0.80, what is its actual discharge enthalpy? Neglect changes in speed and elevation.','Discharge enthalpy','kJ/kg',445,.02,'Apply efficiency to the reversible enthalpy rise.',[
      t('The ideal rise is 438 − 410 = 28 kJ/kg. Dividing by 0.80 gives a rise of 35 kJ/kg. The discharge enthalpy is 410 + 35 = 445 kJ/kg.')],
      'The actual rise exceeds the ideal rise by 7 kJ/kg.',[[432.4,'Multiplying the reversible rise by efficiency understates required work.']]),
    decide('A pure fluid equilibrates downstream of a steady throttle at a known subcritical saturation pressure and temperature. What further check can determine its vapor quality?',[
      ['Repeat the temperature reading with more digits.','Liquid and vapor share an equilibrium temperature at this pressure.'],['Verify that outlet enthalpy equals a known inlet value.','The flow balance gives downstream enthalpy, which can be compared to both saturation limits.'],['Set the exit entropy equal to inlet entropy.','Throttling generates entropy in the usual adiabatic valve.']],1,'Which property follows from a steady energy balance with negligible heat and work?',[
      t('With negligible kinetic and potential changes the inlet and outlet enthalpies agree. Saturated endpoints at the outlet pressure then fix quality.')],
      'An independent energy measurement can resolve states with identical pressure and temperature.'),
    num('Liquid enters a steady insulated throttle at 250 kJ/kg. After equilibration, the outlet pressure corresponds to saturated enthalpies of 190 and 390 kJ/kg. Neglect work and changes in speed and height. Find the equilibrium vapor mass percentage.','Vapor share','%',30,.01,'Locate 250 between the two saturation endpoints.',[
      t('The vapor fraction is 60/200 = 0.30. Report 30%.')],
      'The liquid mass fraction is 0.70.',[[70,'That is the liquid percentage.']]),
    num('A coil receives 0.20 kg/s at 220 kJ/kg. Outlet enthalpy is 380 kJ/kg. How much heat does the refrigerant absorb per second?','Cooling rate','kW',32,.01,'Multiply mass rate by the enthalpy rise inside the coil.',[
      t('Use a steady coil with no shaft work and negligible changes in kinetic and potential energy. The refrigerant gains 380 − 220 = 160 kJ/kg. At 0.20 kg/s the heat input is 32 kW.')],
      'The coil alone sets this cooling credit.')
  ],
  assignment:assignment('Price the last degree of subcooling','A 60 kW cold store has h₁ = 400, h₂ = 450 and h₃ = 250 kJ/kg. Assume lossless lines and insulated throttling. A proposed cooler lowers h₃ to 230 at the same pressures and leaves h₁ and h₂ unchanged. Motor efficiency is 0.90. An added outdoor fan draws 3.0 kW. Its losses are outside the cold space. Ignore other auxiliaries.',
    ['Determine both mass flows and compressor electrical inputs.','Find the greatest added fan input that would still break even.','Recommend a configuration and specify one measurement that could overturn it.'],
    [t('The baseline flow is 60/150 = 0.400 kg/s. The cooler needs 60/170 ≈ 0.35294 kg/s. Shaft inputs are 20 and 17.647 kW.'),
     t('Electrical inputs before the fan are 22.222 and 19.608 kW. The difference is 2.614 kW, the break-even fan input.'),
     t('The new total of 22.608 kW exceeds baseline by about 0.386 kW. Retain the existing arrangement under these assumptions. Measure condenser pressure and compressor input at matched duty because greater airflow could also change the pressure ratio.')]),
  readings:[reading("Northwestern · Design of vapor-compression refrigeration cycles","https://qrg.northwestern.edu/thermo/design-library/refrig/refrig.html",'Sketch each pressure level and locate the energy transfers along the loop.'),reading("Purdue ME 418 · Vapor compression equipment","https://www.purdue.edu/freeform/me418/wp-content/uploads/sites/30/2024/10/ME-418-Vapor-Compression-Equipment-I.pdf",'Connect the idealized four states to the components and lines that separate them.'),reading("MIT Unified Engineering · 3.4 Refrigerators and Heat Pumps","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node25.html",'Check heating and cooling performance on consistent boundaries.')]
} satisfies Week
