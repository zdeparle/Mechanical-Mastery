import figures from '../figures/chemistry/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Intermolecular forces and phase changes',
  question:'A temperature trace stays flat while a heater delivers power. Where is the energy going?',
  goals:['Relate molecular attractions to vapor pressure and boiling.','Read a pressure–temperature path across phase boundaries.','Balance sensible and latent energy on a heating curve.'],
  needs:['Molecular polarity.','Enthalpy and heat capacity.'],workshop:'11-04',
  sections:[
    s('From a molecule to its neighbors',
      t('A molecule can leave a liquid only if it escapes the attraction of neighbors. Fluctuations of the electron distribution induce correlated dipoles even in nonpolar species. These London dispersion interactions tend to strengthen with increasing polarizability and close contact area.'),
      t('Permanent dipoles also interact. A hydrogen bonded to an electronegative atom such as O can interact strongly with a lone pair on a nearby molecule. Vaporization of water separates neighbors while preserving most individual H₂O molecules. The energy cost differs dramatically from splitting the O–H bonds within them.'),
      t('In a closed space over a liquid, molecules continually enter and return from the vapor. At equilibrium the rates match. Holding temperature fixed and adding more liquid leaves the equilibrium vapor pressure unchanged as long as both phases remain and the vapor has room.')),
    s('Follow a path on the phase diagram',
      t('In a pure-substance pressure–temperature diagram each region shows a stable phase. A coexistence curve marks conditions at which two phases can persist together in equilibrium. At a triple point three phases coexist. To read a heating path at fixed pressure, follow the same pressure value toward higher temperatures and list the boundaries crossed. Below the triple-point pressure a solid can pass directly to vapor without a stable liquid interval. The liquid–vapor boundary ends at the critical point.'),
      t('For a pure liquid below the critical temperature, the equilibrium boiling condition is equality of the vapor pressure and the surrounding pressure at the bubble. Use absolute pressure. Surface tension, the depth of the bubble and delays in bubble formation can matter in an actual experiment. Lowering the external pressure generally lowers the boiling temperature. Evaporation from a surface can occur well below the boiling point.'),
      t('With positive latent heat L and a larger specific volume on the warm side, the equilibrium pressure increases with temperature along the boundary. In the Clapeyron relation, number the phases in the direction of heat absorption. Use positive latent heat per unit mass, the corresponding specific volumes and absolute temperature. A change in volume per kilogram requires heat per kilogram on the same basis. Specific volume means volume per mass, the reciprocal of density. At a nonzero local slope, divide a small pressure change by that slope to estimate the signed temperature change along the boundary. A negative volume change on melting reverses the sign.',String.raw`\frac{dp_{\rm sat}}{dT}=\frac{L}{T(v_2-v_1)}`)),
    s('Account for what the thermometer misses',
      t('Away from a boundary at constant pressure, integrate heat capacity over temperature. For a pure substance undergoing a single equilibrium phase change at fixed pressure, heat changes the phase fractions at a common temperature. Use net heat received, with only pressure–volume work and negligible changes in kinetic and gravitational energy.',String.raw`Q=m\int_{T_i}^{T_f}c_p(T)\,dT+mL\,\Delta x`),
      t('Here x is the mass fraction in the higher-enthalpy phase. For a path through multiple phases, evaluate each sensible integral separately with the appropriate property. The latent term has units kg times J/kg.'),
      t('Follow a cooling curve in the same order as time. For a liquid starting above its freezing point, first subtract the heat needed to cool it to that point from the available heat removal. Compare the remainder with mass times latent heat per unit mass. If only part freezes, Δx is negative and the thermometer stays at the boundary. If all of it freezes, use the solid heat capacity for the remaining cooling.'),
      t('Given constant net thermal power, each time interval equals its energy requirement divided by power. A flat trace can also come from heat loss matching input or a sensor limit. Look for independent evidence of a phase change.'))
  ],
  worked:[
    ex('Time a plateau','A simulated 0.200 kg sample starts melting at constant pressure. Take L = 150 kJ/kg and net heat input 100 W. How long does complete melting take?',[
      t('There is no temperature rise in the equilibrium melting interval. Multiply 0.200 kg by 150 kJ/kg to get 30.0 kJ.'),
      t('The net power is 0.100 kJ/s, so melting takes 300 s.')],
      'Doubling the mass doubles the plateau time at the same net power.'),
    ex('Stop partway through','A 0.500 kg solid starts 10 K below melting. Use c = 2.00 kJ/(kg·K), L = 100 kJ/kg and 30.0 kJ of net heat supplied at fixed pressure. Assume equilibrium. What liquid mass fraction is reached, and where is the final temperature relative to melting?',[
      t('Reaching the transition takes 0.500 × 2.00 × 10 = 10.0 kJ. The remaining 20.0 kJ can melt 0.200 kg.'),
      t('The liquid mass fraction is 0.200/0.500 = 0.400. Both phases remain at the melting temperature.')],
      'Full melting would have required 60.0 kJ from the initial state.'),
    ex('Read a boundary slope','At a supplied coexistence point T = 400 K, L = 800 kJ/kg and the vapor-minus-liquid volume difference is 0.50 m³/kg. Estimate the local slope.',[
      t('Insert the values into Clapeyron. The slope is 800/(400 × 0.50) = 4.0 kJ/(m³·K).'),
      t('Since 1 kJ/m³ equals 1 kPa, this is 4.0 kPa/K. A 2 K rise suggests about 8 kPa locally.')],
      'The properties change along the boundary. A single slope covers only a small interval.')
  ],
  practice:[
    num('A 0.300 kg sample is entirely solid at its melting point. Its latent heat of fusion is 180 kJ/kg. What net heat melts it completely at fixed pressure?','Heat','kJ',54,.05,'Use the latent term alone.',[
      t('Multiply 0.300 by 180 to get 54.0 kJ.')],
      'No heat capacity is required for this interval.'),
    decide('A pure liquid and its vapor are at equilibrium. Temperature stays fixed as the available vapor volume grows slightly. Liquid remains. What is the new equilibrium vapor pressure?',[
      ['Lower than before expansion','That would keep the number of vapor molecules fixed.'],['Higher than before expansion','Evaporation supplies the extra space at the same saturation pressure.'],['The same as before expansion','Temperature fixes the coexistence pressure for this substance.']],2,'Allow molecules to change phase.',[
      t('At fixed temperature the two-phase equilibrium pressure is a property of the pure substance. The larger vapor space holds more vapor at that pressure, supplied by evaporation of some of the liquid. A slow expansion can remain arbitrarily close to equilibrium throughout.')],
      'The answer could change if the last liquid disappeared.'),
    num('Only melting occurs. An initially solid 2.00 kg sample at its melting point absorbs 90 kJ with L = 150 kJ/kg. Find the liquid mass fraction as a percentage.','Liquid fraction','%',30,.05,'Divide melt mass by total mass.',[
      t('The liquid mass is 90/150 = 0.600 kg. This is 30.0% of 2.00 kg.')],
      'The other 70% remains solid.',[[60,'0.600 is the number of kilograms melted. Divide by the full mass.']]),
    num('A net 250 W reaches a 0.400 kg sample for a 200 s plateau. The entire mass changes phase, with no sensible heating. Infer L.','Latent heat','kJ/kg',125,.1,'Integrate the net power and divide by mass.',[
      t('The energy is 50,000 J or 50 kJ. Divide by 0.400 kg to find 125 kJ/kg.')],
      'Multiplying by mass must give the energy delivered.')
  ],
  assignment:assignment('Identify a thermal buffer','A hypothetical 0.800 kg buffer warms from 15 to 25 °C in 160 s, remains at 25 °C for 960 s while melting completely, then reaches 30 °C in 120 s. Assume 100 W net input throughout, constant pressure and negligible container capacity.',
    ['Sketch the heating curve and label all three intervals.','Infer solid and liquid heat capacities per kilogram and the latent heat.','Predict when half of the mass is liquid and describe an independent check of the plateau interpretation.'],
    [t('The interval energies are 16, 96 and 12 kJ. Divide the first by 0.800 × 10 to get 2.00 kJ/(kg·K) and the last by 0.800 × 5 for 3.00 kJ/(kg·K).'),
     t('The middle energy gives L = 96/0.800 = 120 kJ/kg. The total is 124 kJ, consistent with 1240 s at 0.100 kJ/s.'),
     t('Half-melt occurs at 160 + 480 = 640 s. The model predicts 25% liquid at 160 + 0.25(960) = 400 s and 75% at 880 s. Comparing those fractions with independently measured liquid mass fractions at the same times tests the constant-power melting interpretation. A saturated thermometer alone cannot establish melting.')]),
  readings:[reading('OpenStax Chemistry 2e · Intermolecular forces','https://openstax.org/books/chemistry-2e/pages/10-1-intermolecular-forces','Explain a boiling-point trend by identifying the interactions that change.'),reading('OpenStax Chemistry 2e · Phase transitions','https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions','Mark where to use each term in the energy balance.'),reading('OpenStax Chemistry 2e · Phase diagrams','https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams','Trace a constant-pressure heating path and a path below the triple-point pressure.')]
} satisfies Week
