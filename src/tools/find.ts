import {hits} from '../course/handbook'
import type {toolIds} from './schema'

type Shortcut={id:typeof toolIds[number],name:string,keywords:string,related:string[],byLesson?:Record<string,string>}
export const shortcuts:Shortcut[]=[
  {id:'converter',name:'Unit converter',keywords:'SI customary torque volume viscosity density temperature length pressure units conversion US mm inches psi MPa flow gallons meters',related:['01-01','06-02','12-01']},
  {id:'beam',name:'Beam bending',keywords:'camera rail sag point uniform distributed load cantilever simply supported deflection reactions moment stress position',related:['04-02','06-01','06-02','06-03']},
  {id:'stress',name:'Axial stress and factor of safety',keywords:'bar yield safety strain length extension compression',related:['05-01','05-02','05-03']},
  {id:'torsion',name:'Shaft torque and twist',keywords:'power torsion speed shear stress rpm driveshaft rotation',related:['05-04','07-01','07-02','08-01']},
  {id:'gas',name:'Ideal gas law',keywords:'PV nRT gas law ideal gas mole volume amount pressure temperature',related:['09-01','09-02']},
  {id:'process',name:'Ideal gas processes',keywords:'isothermal isobaric isochoric adiabatic energy change work heat piston',related:['09-02','09-03','09-04']},
  {id:'pipe',name:'Pipe flow and pressure loss',keywords:'pipe head Darcy water Reynolds viscosity pump friction flow drop air laminar turbulent',related:['10-01','10-02','10-03','10-04']},
  {id:'heat',name:'Heat transfer and cooling',keywords:'thermal physics conduction convection radiation capacitance transient cooling time contact resistance lumped temperature',related:['11-01','11-02','11-03','11-04'],byLesson:{'11-01':'conduction','11-02':'convection','11-03':'radiation','11-04':'cooling'}},
  {id:'projectile-calc',name:'Projectile motion',keywords:'velocity gravity launch acceleration trajectory apex range flight angle free fall',related:['01-02','01-03','01-04']}
]
export const relatedPath=(tool:Shortcut,id:string)=>{
  const setup=tool.byLesson?.[id]
  return '/tools/'+tool.id+(setup?'?case='+setup:'')
}
export const matchingTools=(q:string)=>shortcuts.filter(t=>hits([t.id,t.name,t.keywords,...t.related].join(' '),q))
