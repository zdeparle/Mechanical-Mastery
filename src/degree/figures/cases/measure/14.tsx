import {circle,drawing,gray,hatch,ink,label,paper,path,rect,red,type Drawing} from '../../Ink'

function pair(y:number,swap:boolean){
  return [194,333].map((x,i)=><g key={x} transform={'translate('+x+' '+y+')'}>
    {hatch(-37,0,74,12)}
    {rect(-7,-19,14,19,paper)}
    {path('M0 -19V-30H-40',1.6,gray)}
    {circle(0,-5,3,red,red)}
    {label(-14,-12,Boolean(i)===swap?'P':'Q',red,'end')}
  </g>)
}
export default {
  transfer:drawing('Probe identities on one module',
    'Rows show the same module before and after the exchange. Probe P starts on the original design and Q on the revision. Now Q measures the original and P the revision. Columns always refer to the same designs. The sensing locations are schematic.',202,<>
      {label(194,27,'Original')}
      {label(333,27,'Revised')}
      {path('M17 39H403 M17 111H403',1,gray)}
      {label(18,84,'First',ink,'start')}
      {pair(87,false)}
      {label(18,158,'Repeat',ink,'start')}
      {pair(160,true)}
    </>)
} satisfies {transfer:Drawing}
