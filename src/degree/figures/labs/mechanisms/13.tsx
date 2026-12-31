import {drawing,ink,gray,paper,wash,red,path,circle,label,axis} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("One bearing through a transfer cycle",
  "The shaft turns forward, pauses under load and turns in reverse. The bearing is shown end-on. Its basic dynamic rating C is 12 kN. The motion arrows indicate direction alone.",269,<>
    {circle(115,117,94,paper,ink,2.1)}
    {circle(115,117,90,wash,ink,.95)}
    {Array.from({length:84},(_,i)=><g key={i} transform={'rotate('+(i*360/84)+' 115 117)'}>
      {path('M114 28 L118 35',.85,gray)}
    </g>)}
    {circle(115,117,81,paper,ink,1.75)}
    {circle(115,117,67,paper,gray,.95)}
    {circle(115,117,53,wash,ink,1.75)}
    {circle(115,117,41,paper,ink,1.6)}
    {axis(82,117,148,117)}{axis(115,84,115,150)}
    {Array.from({length:12},(_,i)=>{
      const a=i*Math.PI/6,x=115+67*Math.cos(a),y=117+67*Math.sin(a)
      return <g key={i}>
        {circle(x,y,14,paper,ink,1.55)}
        {path('M'+(x-4)+' '+(y+10)+'q14 3 15 -13',.95,gray)}
        {path('M'+(x+1)+' '+(y+8)+'q8 -1 8 -8',.8,gray)}
      </g>
    })}
    {label(115,246,'ball bearing',ink,'middle',17)}
    {path('M269 73 A36 36 0 0 1 341 73',2,red)}
    {tip(341,73,90)}
    {label(305,96,'forward',red,'middle',17)}
    {path('M240 117 H370 M240 159 H370',.9,gray)}
    {label(305,144,'loaded dwell',ink,'middle',17)}
    {path('M269 195 A36 36 0 0 0 341 195',2,red)}
    {tip(341,195,-90)}
    {label(305,182,'reverse',red,'middle',17)}
    {label(303,257,'C = 12 kN',ink,'middle',17)}
  </>)
