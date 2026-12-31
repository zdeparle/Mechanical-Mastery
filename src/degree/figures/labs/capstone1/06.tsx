import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,arrow} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("Three routes for a scanned sheet",
  "One scanner serves three alternative file paths. Path 1 sends the scan directly. Path 2 stages a local copy. Path 3 compresses the image. Each route must be assessed under both network conditions.",259,<>
    {label(68,59,'scanner',ink,'middle',17)}
    {rect(20,84,96,64,paper,ink,1)}
    {rect(26,90,84,52,paper,gray)}
    {path('M27 130 H109 M79 130 V141 M96 130 V141',1,gray)}
    {rect(15,76,106,8,wash)}
    {rect(15,148,106,8,wash)}
    {section([[46,73],[60,73],[60,159],[46,159]],6)}
    {rect(40,101,26,28,wash,ink,2)}
    {circle(53,115,7)}
    {path('M126 116 H145 M145 45 V187',1.5)}
    {circle(145,116,3,ink)}
    {[45,116,187].map((y,i)=><g key={i}>
      {path('M145 '+y+' H317',1.35,gray)}
      {circle(173,y,14,paper,red,1.65)}
      {label(173,y+6,String(i+1),red,'middle',17)}
      {label(250,y+5,['direct','local copy','compress'][i],ink,'middle',16)}
      {arrow(306,y,347,y,ink,false,1.5)}
    </g>)}
    {path('M350 45 H384 V187 H350 M349 116 H384',1.5)}
    {label(210,239,'network · quiet or busy',ink,'middle',17)}
    {path('M384 187 V218 H328',1,gray)}
  </>)
