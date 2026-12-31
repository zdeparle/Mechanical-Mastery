import {circle,drawing,ink,label,paper,path,red,type Drawing} from '../../Ink'

function supply(x:number){
  return <g transform={'translate('+x+' 138)'}>
    {circle(0,0,18)}
    {path('M-5 -7H5 M0 -12V-2 M-5 8H5',1.45)}
  </g>
}
function resistor(x:number,y:number,degrees=0){
  return <g transform={'translate('+x+' '+y+') rotate('+degrees+')'}>
    {path('M-36 0h6 l5 -8 10 16 10 -16 10 16 10 -16 10 16 5 -8h6',1.8)}
  </g>
}
function network(clamped:boolean){
  return <>
    {path('M36 52 H70 M142 52 H282 M354 52H385V120 M385 156 V204H36V156',1.6)}
    {resistor(106,52)}{resistor(318,52)}
    {label(106,32,'2.40 kΩ')}{label(318,32,'8.20 kΩ')}
    {supply(385)}
    {label(348,106,'5.00 V')}
    {path('M153 52V122 M153 134V204 M254 52V92 M254 164V204',1.6)}
    {path('M133 122H173 M133 134H173',2.7)}
    {resistor(254,128,90)}
    {label(202,108,clamped?'C':'47.0 µF')}
    {label(306,135,'3.30 kΩ')}
    {path('M204 52V30H216',1.6)}
    {circle(218,30,2.5,paper)}
    {label(231,35,'X',red)}
    {[153,204,254].map(x=><g key={x}>{circle(x,52,3,ink)}</g>)}
    {[153,254].map(x=><g key={x}>{circle(x,204,3,ink)}</g>)}
    {path('M204 204V216 M189 216H219 M194 221H214 M199 226H209',1.7)}
    {circle(204,204,3,ink)}
    {clamped?<>{path('M36 52V156',2.2,red)}
      {circle(36,52,3,red,red)}
      {label(51,100,'0 V',red,'start')}
      {label(51,121,'clamp',red,'start')}</>:<>
      {supply(36)}
      {path('M36 120V97 M36 97L60 60',2,red)}
      {circle(36,52,3,paper,red)}
      {circle(36,97,3,paper,red)}
      {label(68,93,'Open',red,'start')}
      {label(68,147,'9.60 V',ink,'start')}
    </>}
  </>
}
export default {
  main:drawing('Logger just after the branch opens',
    'The 9.60 V source was connected through 2.40 kΩ to X until its switch opened at time zero. The 5.00 V source still reaches X through 8.20 kΩ. A 47.0 µF capacitor and 3.30 kΩ resistor each join X to common ground. The logger draws no current.',241,network(false)),
  transfer:drawing('Ground clamp after switching',
    'The left terminal now goes directly to ground at time zero, leaving 2.40 kΩ connected to X. The 5.00 V supply through 8.20 kΩ and the 3.30 kΩ shunt are unchanged. C is a design variable.',241,network(true))
} satisfies {main:Drawing,transfer:Drawing}
