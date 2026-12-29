import {Accumulation,Saddle,Combination,DifferenceField,Root,Distribution,RingDown,Samples,CashFlow} from './draw/Mathematics'
import {Shaft,Mesh,MeshPlate,Datum,Scanner} from './draw/Machines'
import {Ballistics,Lens,Frame,Section,Crank,Circuit,Calibration} from './draw/Mechanics'
import {Flow,Piston,Rotor,Fins,Foil} from './draw/Transport'
import {Crystal,Cell,Crack,Turning} from './draw/Materials'
import {Arm,Positioner,Feedback} from './draw/Control'
import type {volumes} from './volumes'

// One decorative drawing per course. No problem data or solutions live here.
const plates={
  calc2:Accumulation,physics1:Ballistics,computing:Samples,graphics:Datum,
  calc3:Saddle,linear:Combination,chemistry:Crystal,statics:Frame,
  diffeq:DifferenceField,physics2:Lens,solids:Section,materials:Cell,
  dynamics:Crank,thermo:Piston,numerical:Root,circuits:Circuit,statistics:Distribution,
  fluids:Flow,mechanisms:Mesh,measure:Calibration,manufacture:Turning,
  heat:Fins,vibrations:RingDown,controls:Feedback,machine:Shaft,
  fea:MeshPlate,mechatronics:Positioner,energy:Rotor,practice:CashFlow,
  capstone1:()=> <Scanner/>,robotics:Arm,aero:Foil,fracture:Crack,capstone2:()=> <Scanner trial/>
} satisfies Record<keyof typeof volumes,()=>React.JSX.Element>
export function Frontispiece({subject}:{subject:string}){
  const Drawing=plates[subject as keyof typeof plates]
  return <svg viewBox="0 0 400 260" width="400" height="260" fill="none" stroke="currentColor"
    strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" focusable="false" aria-hidden="true">
    <Drawing/>
  </svg>
}
