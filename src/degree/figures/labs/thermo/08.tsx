import {drawing,ink,paper,wash,gray,green,path,circle,label,arrow} from '../../Ink'

export default drawing('Gas and wall in a rigid receiver',
  'The cutaway shows a receiver with a single inlet, a gas space and a solid wall. The wall and gas have separate temperatures in the simulation. Only the inlet has a flow arrow.',227,<>
    {path('M24 77 H139 Q143 33 193 33 H335 Q386 33 386 84 V149 Q386 197 335 197 H193 Q139 197 139 149 V133 H24 Z',1.8,ink,wash)}
    {path('M23 94 H159 V85 Q159 52 194 52 H333 Q366 52 366 84 V149 Q366 178 333 178 H193 Q159 178 159 149 V116 H23',1.6,ink,paper)}
    {path('M196 37 L185 48 M213 37 L202 48 M230 37 L219 48 M247 37 L236 48 M264 37 L253 48 M281 37 L270 48 M298 37 L287 48 M315 37 L304 48 M332 37 L321 48',1,gray)}
    {arrow(35,105,121,105,green)}
    {label(74,61,'inlet',green,'middle',18)}
    {label(271,117,'gas',ink,'middle',19)}
    {path('M100 184 H134 L149 157',1.2,gray)}
    {circle(149,157,2.3,ink)}
    {label(71,190,'wall',ink,'middle',18)}
    {label(260,218,'rigid receiver',ink,'middle',17)}
  </>)
