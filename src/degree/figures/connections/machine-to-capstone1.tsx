import {drawing,axis,hatch,label,path,rect,gray,ink,inside,paper,wash,type PairDrawings} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default {
  a:drawing("Nominal support heights",
    "The microscope carriage rests on two separate spacers and supports. The hatched flat base is common to both. The two spacer allowances and the single base thickness allowance are shown without selecting error signs.",223,<>
    {rect(48,23,324,30)}
    {label(210,44,'Microscope carriage')}
    {rect(76,53,57,46,paper)}{rect(287,53,57,46,paper)}
    {rect(68,99,73,15,wash,inside)}{rect(279,99,73,15,wash,inside)}
    {hatch(33,114,354,26,9)}
    {path('M141 106.5H167V89 M279 106.5H253V89',1.2,inside)}
    {label(169,79,'±8 μm',inside)}{label(251,79,'±12 μm',inside)}
    {path('M210 140V156',1.2,gray)}
    {label(210,176,'Common flat base')}{label(210,200,'Thickness error ±30 μm')}
  </>),
  b:drawing("Loaded carriage and probe",
    "A vertical reference line runs through the scale at the left of the carriage. The probe at the right reads the sample on a different vertical line. The indicated separation is horizontal in the pitch plane.",248,<>
    {dim(85,332,34,65,'Horizontal separation')}
    {rect(46,74,326,30)}
    {label(211,95,'Pitch ±0.35 mrad')}
    {rect(68,64,34,60,paper)}
    {path('M68 72H82 M68 79H76 M68 86H82 M68 93H76 M68 100H82 M68 107H76 M68 114H82',1,gray)}
    {rect(315,65,34,68,paper)}
    {path('M323 133V150L332 161L341 150V133',1.6,ink,wash)}
    {rect(277,161,110,18)}
    {axis(85,56,85,180)}{axis(332,56,332,151)}
    {label(85,206,'Scale line')}{label(85,231,'±15 μm',inside)}
    {label(332,206,'Sample')}{label(332,231,'Probe ±9 μm',inside)}
  </>)
} satisfies PairDrawings
