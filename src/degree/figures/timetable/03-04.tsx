import {drawing,label,path,arrow,rect,hatch,coil,ink,red,gray,wash} from '../Ink'

export default drawing(
  'Starting gap at the sensor',
  'Both springs support the same upper plate. The force points toward the opposite plate. The marked 1 mm gap is the starting separation before the force is applied.',
  213,<>
    {hatch(62,12,207,11)}
    {[93,238].map(x=><g key={x} transform={'translate('+x+' 23) rotate(90)'}>{coil(0,0,78,5,10)}</g>)}
    {rect(47,101,237,10,wash)}
    {rect(47,174,237,10,wash)}
    {hatch(62,184,207,11)}
    {arrow(166,32,166,100,red,false,2.4)}
    {label(155,67,'2 N',red,'end',22)}
    {path('M291 111H344 M291 174H344 M332 111V174',1,gray)}
    {path('M329 120l3 -9 3 9Z M329 165l3 9 3 -9Z',1,gray,gray)}
    {label(344,149,'1 mm',ink,'start',22)}
    {label(166,151,'initial gap',ink,'middle',22)}
  </>
)
