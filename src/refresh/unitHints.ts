import {quantityParts, unitDetails} from '../bank/units'

// A wrong dimension can identify an intermediate reading. Only offer the
// distinction when its unit is recognized, and never change the grading unit.
const detours: Record<string, [string,string][]> = {
  '02-02': [
    ['m/s','This is a velocity unit. Divide the change in velocity by the elapsed time in seconds to get m/s².'],
  ],
  '03-04': [
    ['N·s','Impulse includes time. Divide the total signed impulse by the full duration to find the mean force in N.'],
  ],
  '04-01': [
    ['N·m','A moment includes the force. The shortest distance to the line of pull is a length. Report it in cm or another length unit.'],
  ],
  '05-01': [
    ['mm','A length has one factor of distance. An area has two. Use a square unit such as mm² or type mm^2.'],
  ],
  '06-02': [
    ['mm³','Area times height gives a first moment in cubic units. Divide by the remaining area to get a height in mm.'],
  ],
  '06-03': [
    ['cm²','A second moment of area weights each patch of area by a squared distance. The result needs four length factors. Use cm⁴ or type cm^4.'],
  ],
  '07-01': [
    ['Hz','Hertz counts cycles per second. Angular velocity also needs an angle per turn and a sign. Use rad/s or enter a signed rate in rpm.'],
  ],
  '07-03': [
    ['ms','Time per cycle is the period. Express it in seconds and take its reciprocal to report cycles per second in Hz.'],
    ['rad/s','An oscillation sweeps 2π radians of phase per cycle. Express the angular frequency in rad/s, then divide by 2π to get Hz.'],
  ],
  '07-04': [
    ['ms','A time delay still needs a period for comparison. Convert the remaining part of one cycle to an angle in degrees.'],
  ],
  '09-01': [
    ['K','A temperature reading still has units. Divide the two absolute temperatures to obtain a dimensionless ratio.'],
  ],
  '09-02': [
    ['L','The liters cancel in the volume ratio. Take its natural logarithm and enter the result without a volume unit.'],
  ],
  '09-04': [
    ['J','Energy is measured in joules. For each reservoir divide the signed energy received by its own absolute temperature. Add the changes in J/K.'],
  ],
  '10-02': [
    ['L','A volume alone leaves out the collection time. Report the volume per minute in L/min or give another unit of flow.'],
  ],
  '11-01': [
    ['W/K','Watts per kelvin measure conductance. Invert the combined conductance to report the resistance in K/W.'],
    ['J/K','A joule per kelvin measures energy per degree. This resistance compares a temperature difference with a rate of heat transfer. Use K/W.'],
  ],
  '11-02': [
    ['cm','Weighting a fin by its efficiency leaves an area. Enter a square unit such as cm² or type cm^2.'],
  ],
  '12-04': [
    ['ppm','A strain alone has no temperature interval. The fitted slope reports strain per kelvin, for example in ppm/K.'],
  ],
}

export function unitHint(id: string, raw: string) {
  const options = detours[id]
  if (!options) return undefined
  const parts = quantityParts(raw)
  if ('error' in parts || !parts.suffix) return undefined
  const dim = unitDetails(parts.suffix)?.dimension
  if (dim) return options.find(([unit])=>unitDetails(unit)?.dimension===dim)?.[1]
}
