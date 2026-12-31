import {drawing,ink,gray,paper,red,path,rect,label,span} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Separate delivery windows",
  "Two release windows each have room for up to three shifts. A shift can complete 24 scans. The blank boxes show available bookings, with a break between windows. No shift is assigned yet.",227,<>
    {label(111,25,'one release',ink,'middle',17)}
    {label(309,25,'next release',ink,'middle',17)}
    {path('M210 23 V155',1.4,gray,'none','5 4')}
    {[26,224].map(x=><g key={x}>
      {path('M'+x+' 47h170 M'+x+' 122h170',1.5)}
      {[0,1,2].map(i=><g key={i}>
        {rect(x+4+55*i,59,51,51,paper,ink,2)}
        {section([[x+4+55*i,59],[x+55+55*i,59],[x+55+55*i,70],[x+4+55*i,70]],6)}
        {path('M'+(x+14+55*i)+' 96h30',.9,gray)}
      </g>)}
      {span(x,x+170,160,125,'window')}
    </g>)}
    {label(210,196,'one box = one shift',red,'middle',17)}
    {label(210,218,'up to 24 scans',ink,'middle',17)}
  </>)
