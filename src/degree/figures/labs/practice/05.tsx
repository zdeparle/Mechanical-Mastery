import {drawing,ink,gray,paper,wash,red,path,rect,label} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("The two cells over four years",
  "The compact machine A has one pallet and machine B has two. The common time line starts at year zero. A separate disposal receipt falls at the same year-four mark as the final operating flow.",266,<>
    {[102,315].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      {label(0,24,i?'B · twin pallet':'A · compact',ink,'middle',17)}
      {path('M-56 108 V48 H37 V63 H-40 V108Z',1.7,ink,wash)}
      {rect(-13,63,26,16,paper)}
      {path('M-7 79v8h14v-8 M0 87v6',1.35)}
      {(i?[0,58]:[0]).map(u=><g key={u}>
        {rect(u-25,96,50,12,paper,ink,1)}
        {path('M'+(u-15)+' 99v4 M'+(u-5)+' 99v4 M'+(u+5)+' 99v4 M'+(u+15)+' 99v4',1,gray)}
      </g>)}
      {section([[-67,108],[i?89:67,108],[i?89:67,121],[-67,121]],7)}
    </g>)}
    <g transform="translate(0 12)">
    {path('M23 175 H394',1.5)}
    {[0,1,2,3,4].map(n=><g key={n}>
      {path('M'+(34+86*n)+' 166 V184',1.5)}
      {label(34+86*n,205,String(n),n===4?red:ink,'middle',17)}
    </g>)}
    {label(210,158,'year-end flows',ink,'middle',17)}
    {path('M378 166 V143 H327',1.15,red)}
    {label(371,135,'disposal',red,'end')}
    {label(34,229,'today',gray)}
    {label(380,229,'year',gray)}
    </g>
  </>)
