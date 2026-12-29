import type {Bridge} from './author'
import {decide} from '../teaching'

export default [
  {
    id:'10-01',
    title:'How much tank depth belongs to the gauge tubing?',
    scene:'A vented tank has a pressure tap in its wall. A water-filled sensing line runs down to a gauge 0.75 m below the tap. The gauge reads 24.525 kPa above room pressure. Is the tap at least 2 m below the free surface? Use still water at 1,000 kg/m³ and g = 9.81 m/s². Ignore air pressure variation.',
    estimate:'The gauge sits deeper than the tap. Its pressure includes the weight of water in the sensing line.',
    steps:[
      'Each meter of water adds 1,000 × 9.81 = 9,810 Pa. The reading corresponds to 24,525/9,810 = 2.50 m below the surface.',
      'That depth locates the gauge diaphragm. Move up 0.75 m to the tap. Its depth is 1.75 m, short of the required 2 m.',
    ],
    check:'Running the tube sideways in a coil changes its length but leaves both endpoint elevations unchanged.',
    pivot:decide(
      'Move the gauge to 0.25 m above the same tap. Keep the line full and the water level fixed. What does the gauge now read?',
      '14.715 kPa gauge.',
      '17.168 kPa gauge.',
      'The diaphragm now sits 1.50 m below the surface, one meter higher than before. The pressure falls by 9.810 kPa. A diaphragm level with the tap would read about 17.168 kPa.',
      'Locate the diaphragm relative to the surface before converting depth to pressure.',
    ),
    source:{label:'OpenStax University Physics I §14.1, pressure variation with depth',url:'https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure'},
  },
  {
    id:'10-02',
    title:'Does the duct remove enough air despite reverse flow?',
    scene:'A steady airflow crosses a 0.040 m² duct opening. Three quarters of the area carries air outward at 3 m/s. Along one edge the remaining quarter carries air inward at 1 m/s. Speeds are uniform within each region and perpendicular to the opening. Does the net exhaust reach 0.090 m³/s?',
    estimate:'Take outward flow as positive. The fast region alone just meets the requirement.',
    steps:[
      'The outward patch contributes 0.030 m² × 3 m/s = +0.090 m³/s.',
      'The return patch contributes 0.010 m² × (−1 m/s) = −0.010 m³/s.',
      'The net flow is 0.080 m³/s, short of the target. The signed mean velocity is 0.080/0.040 = 2 m/s outward.',
    ],
    check:'Adding magnitudes gives 0.100 m³/s. That counts every crossing in either direction. It overstates the air removed.',
    pivot:decide(
      'A baffle blocks the inward patch completely. Suppose the outward flow over the remaining area keeps its original speed. Does exhaust increase or decrease?',
      'It increases to 0.090 m³/s.',
      'It decreases to 0.060 m³/s.',
      'The baffle removes a negative contribution. The remaining 0.030 m² carries air at 3 m/s. Getting 0.060 m³/s would require the old mean of 2 m/s on that smaller area. Recheck the speed after fitting the baffle.',
      'Which signed term disappears from the sum?',
    ),
    source:{label:'CLP Vector Calculus §3.4, flux through an oriented surface',url:'https://clp.math.uky.edu/clp4/sec_fluxIntegrals.html'},
    connection:'01-03',
  },
  {
    id:'10-03',
    title:'Did a pipe contraction dissipate the full pressure drop?',
    scene:'Water flows steadily through a level contraction. Ideal Pitot-static probes report static and stagnation gauge pressures of 120 and 122 kPa upstream, then 108 and 120 kPa downstream. Use uniform section speeds and density 1,000 kg/m³. No machine adds or extracts work. Is the mechanical loss within a 3 kPa allowance?',
    estimate:'The smaller passage accelerates the water. Some static pressure can become kinetic energy per unit volume.',
    steps:[
      'At each station subtract static pressure from stagnation pressure. The dynamic pressure ½ρv² rises from 2 to 12 kPa.',
      'The static pressure falls by 12 kPa. Of that, 10 kPa appears as increased dynamic pressure. The loss is 2 kPa, within the allowance.',
    ],
    check:'At equal elevation the stagnation pressure drop gives the same loss directly, 122 − 120 = 2 kPa.',
    pivot:decide(
      'The downstream station is actually 0.50 m higher. With g = 9.81 m/s², could all four readings still be right for this passive contraction?',
      'No. They would imply a mechanical energy gain.',
      'Yes. The loss is still the 2 kPa stagnation pressure drop.',
      'Elevation adds ρgΔz = 4.905 kPa downstream. It outweighs the 2 kPa drop and implies a gain of 2.905 kPa. Recheck elevations and pressure references. The direct subtraction assumed level taps.',
      'Compare stagnation pressure plus ρgz at the two stations.',
    ),
    source:{label:'NASA Glenn, Pitot-static measurements and dynamic pressure',url:'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/pitot-static-tube-speedometer/'},
    connection:'10-01',
  },
  {
    id:'10-04',
    title:'Can the transfer pump slow down and still fill the upper tank?',
    scene:'A pump lifts water between open tanks. At speed fraction s its head is 20s² − 0.05Q². The line requires 8 + 0.07Q². Both curves give meters with Q entered in L/min. Take the steady forward intersection. Can 75% speed deliver at least 6 L/min?',
    estimate:'At lower speed the pump has less head available, but the 8 m elevation rise remains.',
    steps:[
      'Equate the two heads. Moving the flow terms together gives 0.12Q² = 20s² − 8.',
      'At full speed, Q = √(12/0.12) = 10 L/min. At s = 0.75 the pump has only 11.25 − 8 = 3.25 m left for the quadratic terms.',
      'The reduced flow is √(3.25/0.12) = 5.20 L/min. The fill requirement fails.',
    ],
    check:'At 6 L/min and reduced speed, the pump supplies 9.45 m while the line requires 10.52 m. Flow must fall.',
    pivot:decide(
      'Bring both free surfaces to the same elevation and keep the quadratic terms unchanged. What fraction of this revised system’s full-speed flow remains at 75% speed?',
      'Exactly 75%.',
      'About 52%, as before.',
      'With zero static lift, 0.12Q² = 20s². Taking the positive square root makes flow proportional to speed. The earlier 52% came from subtracting a fixed lift before taking that root.',
      'Remove only the elevation term. How does the remaining right side depend on speed?',
    ),
    source:{label:'Purdue ME 308, pump and system head curves at the operating point',url:'https://engineering.purdue.edu/~wassgren/teaching/ME30800/NotesAndReading/Pumps_OperatingPoint_Reading.pdf'},
    connection:'10-03',
  },
] satisfies Bridge[]
