import {drawing,arrow,label,path,gray,ink,inside,type PairDrawings} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default {
  b:drawing("Light source on the new mount",
    "The input to the backing plate switches between an illuminated interval of 6 s and a dark interval of 14 s. A second powered interval shows the repeating pattern. Only input power is plotted.",218,<>
    {label(22,27,'Power to plate',ink,'start')}
    {arrow(56,143,413,143,gray,true,1.4)}
    {arrow(56,143,56,40,gray,true,1.4)}
    {path('M56 143V61H134V143H316V61H394V143',2.6,inside)}
    {label(96,51,'18 W',inside)}
    {label(225,132,'No input',inside)}
    {label(395,164,'Time',ink,'end')}
    {dim(56,134,194,150,'6 s')}{dim(134,316,194,150,'14 s')}
  </>)
} satisfies PairDrawings
