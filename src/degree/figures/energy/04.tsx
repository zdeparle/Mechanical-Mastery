import {drawing,arrow,label,path,gray,ink,inside,motion,type Figures} from '../Ink'
function wheelHeads(base:number,rise:number,last:number,scale:number){
  const x=(q:number)=>53+330*q/last,y=(head:number)=>234-scale*head
  return <>
    {path('M53 28V234H398',1.35,gray)}
    {label(21,23,'m',gray)}
    {[0,10,20,30,40,50].filter(n=>n<=base+4).map(n=><g key={n}>
      {path(`M48 ${y(n)}H386`,.8,gray,'none','3 5')}
      {label(40,y(n)+5,String(n),gray,'end',15)}
    </g>)}
    {Array.from({length:Math.floor(last/2)+1},(_,i)=><g key={i}>
      {path(`M${x(2*i)} 234v5`,1.3,gray)}
      {label(x(2*i),256,String(i*2),gray,'middle',15)}
    </g>)}
    {path(`M53 ${y(base)} Q218 ${y(base)} 383 ${y(base-.20*last**2)}`,2.35,inside)}
    {path(`M53 ${y(rise)} Q218 ${y(rise)} 383 ${y(rise+.10*last**2)}`,2,ink,'none','6 3')}
    {label(128,y(base)-11,'Pump',inside)}
    {label(130,y(rise)+24,'Circuit',ink)}
    {label(223,280,'Flow, L/s',gray)}
  </>
}

export default {
  'example-1':drawing("Tangential components at two stations",
    "Inlet and outlet blade speeds and absolute swirl components all point in the positive direction of rotation. The lengths use one velocity scale. No axial or radial component is shown.",256,<>
    {label(219,22,'Positive with rotation',gray)}
    {[62,161].map((y,i)=><g key={y}>
      {path(`M96 ${y-17}v75`,1,gray)}
      {label(15,y+5,i?'Outlet':'Inlet',ink,'start')}
      {label(78,y+44,'Vθ',inside,'end')}
      {arrow(96,y,96+1.48*(i?160:80),y,motion,true)}
      {arrow(96,y+39,96+1.48*(i?110:20),y+39,inside,true)}
      {label(110+1.48*(i?160:80),y+5,i?'U 160':'U 80',motion,'start')}
      {label(110+1.48*(i?110:20),y+44,i?'110':'20',inside,'start')}
    </g>)}
    {label(213,242,'Tangential velocity, m/s',gray)}
  </>),
  'example-3':drawing("Pump and circuit at the same flow",
    "Head in metres is plotted against flow in litres per second. The solid pump curve falls from 42 m and the dashed system curve rises from 12 m. The equilibrium coordinates remain unlabeled.",296,<>
    {wheelHeads(42,12,13,4.2)}
  </>),
  'assignment':drawing("Head curves at the original speed",
    "The solid head curve is the pump at nominal speed. The dashed circuit curve starts at 20 m and rises quadratically with flow. No reduced-speed curve or operating coordinates have been added.",296,<>
    {wheelHeads(50,20,15,3.75)}
  </>),
} satisfies Figures
