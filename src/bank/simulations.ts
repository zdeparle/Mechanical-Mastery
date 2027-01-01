/** Answer controls are validated by grade.ts before evaluating these pure models.
 * Display quantities come from SI converters in the shared rig and rail models. */
import { filmR } from './relations'
import { shaft, joint, pumpIntersection } from '../rigs/physics'
import { beam } from '../rail/model'
import type { Readout } from './types'

function meter(label: string, value: number, unit: string): Readout {
  if (!Number.isFinite(value)) throw new RangeError('Model outside its domain.')
  return {label,value,unit}
}

export function evaluate(name: string, params: number[], controls: number[]) {
  switch (name) {
    case 'rail': {
      const [area,load,span,sagLimit,stressLimit,minWidth] = params
      const [height] = controls
      const width = area/height
      const {sag,stress} = beam(width,height,span/2,load,span)
      return {
        meters:[meter('Width',width,'mm'),meter('Sag',sag,'mm'),meter('Peak stress',stress,'MPa')],
        // Version 1 saved drawings predate the minimum seating width.
        checks:[sag<=sagLimit,stress<=stressLimit,...(minWidth===undefined?[]:[width>=minWidth])],
        clues:['Check the vertical error at the camera, even when the metal stays elastic.','Check outer-fiber stress separately from deflection.','The seating surface is too narrow. Reduce the depth so the same area covers more width.']
      }
    }
    case 'film': {
      const [power,air,limit,area,base,fins] = params
      const [h] = controls
      const temperature=air+power*filmR(h,area)
      const checks=[temperature<=limit+1e-9,h===Math.ceil(power/(area*(limit-air)))]
      // On the fin tasks, a live thermometer would answer the question
      // without requiring any estimate of fin performance. Show two bench
      // capacities instead. Earlier four-parameter records keep their meters.
      if(base!==undefined&&fins!==undefined){
        const flux=h*(limit-air)
        return {
          meters:[meter('Exposed base at the limit',flux*base,'W'),meter('Ideal fins at the limit',flux*fins,'W')],
          checks,
          clues:['The cooler falls short at the specified temperature. Check how much of the ideal fin output to count.',
            'This setting carries the load. Try reducing the coefficient and check both heat rates again.']
        }
      }
      return {
        meters:[meter('Surface',temperature,'°C'),meter('Conductance',h*area,'W/K')],
        checks,
        clues:['The surface is too hot. Increase the coefficient and compare the new temperature with the limit.','The surface passes. Reduce h to the lowest whole-number setting that still passes.']
      }
    }
    case 'triangle': {
      const [distance,cap]=params
      const [duration]=controls
      const peak=2*distance/duration
      return {
        meters:[meter('Peak speed',peak,'m/s'),meter('Travel',distance,'m')],
        checks:[peak<=cap,duration===Math.ceil(2*distance/cap)],
        clues:['The peak crosses the drive limit. Lengthen the command.','Try a shorter duration and compare its peak speed with the cap.']
      }
    }
    case 'shaft': {
      const [torque,length,G,twistLimit,stressLimit]=params
      const [diameter]=controls
      const check=(d:number)=>shaft(torque,length,G*1e9,d/1000)
      const current=check(diameter), smaller=check(diameter-1)
      const twist=current.twist*180/Math.PI, stress=current.stress/1e6
      const nextFails = smaller.twist*180/Math.PI>twistLimit || smaller.stress/1e6>stressLimit
      return {
        meters:[meter('Twist',twist,'°'),meter('Rim shear',stress,'MPa')],
        checks:[twist<=twistLimit,stress<=stressLimit,twist<=twistLimit&&stress<=stressLimit&&nextFails],
        clues:['The angular error is too large. Increase diameter to raise torsional stiffness.','The outside shear exceeds the limit. Increase the diameter.','Both measurements fit. Try the next smaller diameter before accepting this much stock.']
      }
    }
    case 'mount': {
      const [load,share,variation,minimumClamp,boltLimit]=params
      const [nominal]=controls
      const low=joint(1000*nominal*(1-variation),share,1000*load)
      const high=joint(1000*nominal*(1+variation),share,1000*load)
      return {
        meters:[meter('Least clamp',low.clamp/1000,'kN'),meter('Greatest tension',high.bolt/1000,'kN')],
        checks:[low.clamp>=minimumClamp*1000-1e-8,high.bolt<=boltLimit*1000+1e-8],
        clues:['The low end of the preload range leaves too little compression under load. Raise the nominal setting.','The high end of the preload range puts too much tension in the bolt. Lower the nominal setting.']
      }
    }
    case 'pump': {
      // The original chapter drawings used one fixed pair of curves.
      const [lift,flowMin,headMax,shutoff=16,fall=.04,rise=.06]=params
      const [speed]=controls
      const scale=60000**2
      const {flow,head}=pumpIntersection(shutoff*(speed/100)**2,fall*scale,lift,rise*scale)
      return {
        meters:[meter('Flow',flow*60000,'L/min'),meter('Head',head,'m')],
        checks:[flow*60000>=flowMin-1e-8,head<=headMax+1e-8],
        clues:['The flow at the curve crossing is too small. Raise speed to shift the pump curve upward.','The operating head exceeds its limit. Reduce speed and recheck flow.']
      }
    }
    default: throw new RangeError('Unknown design task.')
  }
}
