import { quantityText, type Trial } from './trial'

export interface Quantity {
  prompt: string
  target: number
  unit: string
  tolerance: number
  method: string
}
type Formula = (b: Trial) => Quantity
const problem = (
  prompt: string,
  target: number,
  unit: string,
  tolerance: number,
  method: string,
): Quantity => ({ prompt, target, unit, tolerance, method })
const n = (x: number) => quantityText(x, '', 5)

/** Quantitative checks are always on proposal B, including a failing B. They
 * use the full experiment, independent of the current scrub position. Every
 * applied limit is named so a failed trial still has a well-posed calculation. */
export const calculations: Record<string, [Formula, Formula]> = {
  '01-04': [
    (b) =>
      problem(
        'When the parcel reaches tray height, how far left of the 2.85 m edge is the tray center? Use a negative sign if the center is to its right.',
        100 - 1000 * b.read('miss'),
        'mm',
        0.1,
        'The chute center is 2.75 m from zero. Subtract the signed tray error of ' +
          n(1000 * b.read('miss')) +
          ' mm from 100 mm. A positive margin puts the center to the left of the right edge.',
      ),
    (b) =>
      problem(
        'When the parcel reaches tray height, how far right of the 2.65 m edge is the tray center? Use a negative sign if the center is to its left.',
        100 + 1000 * b.read('miss'),
        'mm',
        0.1,
        'A positive tray error places the center farther right. Add the signed error of ' +
          n(1000 * b.read('miss')) +
          ' mm to the 100 mm half-width.',
      ),
  ],
  '02-04': [
    (b) =>
      problem(
        'How much of the 0.70 m/s² ramp allowance remains after the steepest ramp?',
        0.7 - b.read('acceleration'),
        'm/s²',
        0.0005,
        'Divide each of the four absolute velocity changes by ' +
          n(b.values.duration / 4) +
          ' s. Subtract the largest slope, ' +
          n(b.read('acceleration')) +
          ' m/s², from 0.70 m/s².',
      ),
    (b) =>
      problem(
        'How much speed allowance remains at the fastest point of the take?',
        0.85 - b.read('peak'),
        'm/s',
        0.0005,
        'The speed maximum is the largest absolute marker value, ' +
          n(b.read('peak')) +
          ' m/s. Subtract it from the revised 0.85 m/s cap.',
      ),
  ],
  '03-04': [
    (b) =>
      problem(
        'How much of the 0.52 m buffer remains when the sled stops?',
        520 - 1000 * b.read('stroke'),
        'mm',
        0.1,
        'Subtract the distance under the velocity curve from 520 mm. This pulse uses ' +
          n(1000 * b.read('stroke')) +
          ' mm.',
      ),
    (b) =>
      problem(
        'What force margin remains below the 90 N peak limit?',
        90 - b.read('peak'),
        'N',
        0.01,
        'The mean magnitude is ' +
          n(b.read('mean')) +
          ' N. The pulse shape sets a peak of ' +
          n(b.read('peak')) +
          ' N. Subtract that peak from 90 N.',
      ),
  ],
  '04-04': [
    (b) =>
      problem(
        'Ignoring sliding for this one calculation, how much push above 300 N would bring the left normal to zero?',
        b.read('tip') - 300,
        'N',
        0.01,
        'Balance moments about the right foot. The stabilizing moment divided by the push height gives ' +
          n(b.read('tip')) +
          ' N. Subtract 300 N, even if sliding would intervene.',
      ),
    (b) =>
      problem(
        'How much extra push above 300 N is available before either contact limit?',
        Math.min(b.read('slide'), b.read('tip')) - 300,
        'N',
        0.01,
        'Compare ' +
          n(b.read('slide')) +
          ' N for slip with ' +
          n(b.read('tip')) +
          ' N for lift. Subtract 300 N from the smaller. The limiting value itself is excluded.',
      ),
  ],
  '05-04': [
    (b) =>
      problem(
        'At the entered torque, how much of the 2° angle allowance remains?',
        2 - b.read('twist'),
        '°',
        0.001,
        'Convert TL/(GJ) to degrees. The coupling lag is ' + n(b.read('twist')) + '°. Subtract that from 2°.',
      ),
    (b) =>
      problem(
        'How much of the 2.70 kg mass budget is left? Give the result in grams or an equivalent unit.',
        2700 - 1000 * b.read('mass'),
        'g',
        0.2,
        'Multiply the annular area by the span and 7,800 kg/m³. The shaft uses ' +
          n(b.read('mass')) +
          ' kg. Subtract this from 2.70 kg and convert to grams.',
      ),
  ],
  '06-04': [
    (b) =>
      problem(
        'How far above the required 1.5 times 3.0 kN is the weaker Euler threshold?',
        b.read('critical') - 4.5,
        'kN',
        0.001,
        'Use the smaller centroidal second moment. Subtract 4.50 kN from the resulting threshold of ' +
          n(b.read('critical')) +
          ' kN.',
      ),
    (b) =>
      problem(
        'What is the largest service load allowed by the 1.5 ratio alone? Ignore the 1.0 kN operating request for this calculation.',
        (b.read('critical') * 1000) / 1.5,
        'N',
        1,
        'At the limit, 1.5 times the service load equals the critical load. Divide ' +
          n(b.read('critical') * 1000) +
          ' N by 1.5.',
      ),
  ],
  '07-04': [
    (b) =>
      problem(
        'How much of the 6 µm corner allowance remains after the final command?',
        6 - b.read('residual') * 1000,
        'µm',
        0.01,
        'The envelope bounds every later peak. Subtract ' +
          n(b.read('residual') * 1000) +
          ' µm from 6 µm. A single corner sample can be near zero while the envelope is large.',
      ),
    (b) =>
      problem(
        'How much of the 25 µm periodic allowance remains? Use steady amplitude, measured from the mean.',
        25 - b.read('steady') * 1000,
        'µm',
        0.01,
        'The periodic test gives ' +
          n(b.read('steady') * 1000) +
          ' µm amplitude. Subtract this from 25 µm. Peak-to-peak travel would count the excursion twice.',
      ),
  ],
  '08-04': [
    (b) =>
      problem(
        'At the lowest preload and highest pull, how far is the clamping force above the 0.50 kN minimum?',
        b.read('clamp') - 0.5,
        'kN',
        0.001,
        'The low preload leaves ' +
          n(b.read('clamp')) +
          ' kN compression at peak pull. Subtract 0.50 kN. Compression cannot fall below zero when contact opens.',
      ),
    (b) =>
      problem(
        'At the highest preload, how far is the peak tensile stress below 360 MPa?',
        360 - b.read('peak'),
        'MPa',
        0.01,
        'Divide the largest tensile force by 58 mm². Subtract that stress of ' +
          n(b.read('peak')) +
          ' MPa from 360 MPa. The cycle mean omits the alternating component.',
      ),
  ],
  '09-04': [
    (b) =>
      problem(
        'At the calculated work output, how much more external heat input per cycle could the engine take and still reach 42% efficiency?',
        b.read('cycle') / 0.42 - b.read('heatIn'),
        'J',
        0.01,
        'Divide ' +
          n(b.read('cycle')) +
          ' J of work by 0.42 to get the largest heat input. Subtract ' +
          n(b.read('heatIn')) +
          ' J already supplied.',
      ),
    (b) =>
      problem(
        'How far below 220 kPa absolute is the highest pressure in the cycle?',
        220 - b.read('peak'),
        'kPa',
        0.01,
        'At the end of heating the gas is hot and confined to 1.20 L. Subtract its absolute pressure of ' +
          n(b.read('peak')) +
          ' kPa from 220 kPa.',
      ),
  ],
  '10-04': [
    (b) =>
      problem(
        'At the selected speed, how much branch head remains above the larger of the two cooler requirements? Use ΔH = KQ² for each cooler.',
        b.read('branch') - Math.max(36 * b.values.lossA, 16 * b.values.lossB),
        'm',
        0.001,
        'At 6 and 4 L/min the cooler drops required are ' +
          n(36 * b.values.lossA) +
          ' and ' +
          n(16 * b.values.lossB) +
          ' m. Subtract the larger from the shared branch drop of ' +
          n(b.read('branch')) +
          ' m. Exclude the common line loss.',
      ),
    (b) =>
      problem(
        'How much flow does the restricted cooler receive above its 4 L/min minimum?',
        b.read('B') - 4,
        'L/min',
        0.001,
        'Take the square root of the shared branch drop divided by resistance B. Subtract 4 L/min from ' +
          n(b.read('B')) +
          ' L/min. The total meter includes two other paths.',
      ),
  ],
  '11-04': [
    (b) =>
      problem(
        'For the 60 K starting excess, what initial temperature slope would convection alone produce? Use a negative sign for cooling.',
        -60 / b.read('tau'),
        'K/s',
        0.002,
        'For convection alone the initial slope is minus the starting excess divided by the convection time. Divide −60 K by ' +
          n(b.read('tau')) +
          ' s.',
      ),
    (b) =>
      problem(
        'At the end of this timed run, how fast is the case temperature changing? Use a positive sign for warming and C = 60 J/K.',
        b.read('net') / 60,
        'K/s',
        0.0002,
        'Subtract both outward heat rates from the input. The stored power of ' +
          n(b.read('net')) +
          ' W divided by 60 J/K gives the end slope. A positive slope means the case is still warming.',
      ),
  ],
  '12-04': [
    (b) =>
      problem(
        'How far above the 0.10 mm running limit is the smallest service gap? Use the chosen production expansion range.',
        1000 * b.read('min') - 100,
        'µm',
        0.01,
        'Use the tightest pair over the full service range. Subtract 100 µm from the minimum gap of ' +
          n(1000 * b.read('min')) +
          ' µm. The fixture residual belongs to a separate check.',
      ),
    (b) =>
      problem(
        'At 20 °C, how much width remains in each minimum wall beyond four 0.40 mm path pitches?',
        1000 * b.read('wall') - 1600,
        'µm',
        0.01,
        'Subtract the centered pocket from the smallest finished width and divide by two. Each minimum wall is ' +
          n(1000 * b.read('wall')) +
          ' µm thick. Four paths need 1,600 µm per wall.',
      ),
  ],
}
