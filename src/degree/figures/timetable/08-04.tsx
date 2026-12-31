import {drawing,arrow,circle,hub,label,path,rect,gray,inside,motion,paper,wash} from '../Ink'

const dim=(x:number,b:number,y:number,ext:number,t:string)=><>
  {path('M'+x+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+b+' '+ext+' V'+(y+(y<ext?-6:6))+' M'+x+' '+y+' H'+b,1,gray)}
  {path('M'+x+' '+y+'l9 -3v6Z M'+b+' '+y+'l-9 -3v6Z',1,gray,gray)}
  {label((x+b)/2,y-7,t)}
</>

export default drawing("Straight reference pose",
  "The shoulder, elbow and tip lie along the positive x direction in the commanded pose. A separate vertical callout marks the reported tip error on an enlarged scale. No rotation is assigned to either joint.",221,<>
  {dim(50,274,39,97,'280 mm')}{dim(274,370,39,97,'120 mm')}
  {rect(50,106,224,15,wash)}{rect(274,106,96,15,paper)}
  {hub(50,113.5,14)}{hub(274,113.5,14)}
  {circle(370,113.5,6,paper,inside,2)}
  {label(54,153,'Shoulder')}{label(274,153,'Elbow')}{label(370,153,'Tip')}
  {arrow(383,113.5,383,65,motion,true)}
  {label(319,83,'0.36 mm',motion)}
  {arrow(112,193,169,193,gray,true,1.5)}{arrow(112,193,112,145,gray,true,1.5)}
  {label(188,199,'+x')}{label(133,150,'+y')}
  {label(316,198,'Error enlarged')}
</>)
