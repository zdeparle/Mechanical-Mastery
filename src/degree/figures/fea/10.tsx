import {drawing,arrow,axis,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Keeping a sampling point fixed as h changes",
    "Three local mesh sketches halve the spacing twice. Each point load stays in the same place relative to a sampled point 5 mm away. Dot spacing represents the fixed offset, independent of mesh refinement.",211,<>
    {[0,1,2].map(i=>{
     const n=2**(i+2)
     return <g key={i} transform={`translate(${18+136*i} 0)`}>
      {rect(0,61,112,84)}
      {Array.from({length:n-1},(_,j)=><g key={j}>
        {path(`M${112*(j+1)/n} 61v84 M0 ${61+84*(j+1)/n}h112`,.85,gray)}
      </g>)}
      {arrow(28,16,28,60)}{circle(84,103,4,inside,inside)}
      {label(56,172,['h','h/2','h/4'][i])}
     </g>
    })}
    {label(210,201,'Same 5 mm offset on each mesh',inside,'middle',15)}
  </>),
  'example-3':drawing("Local axes on a sheet bond",
    "An interface rises leftward. Its unit normal points up and right with components 0.6 and 0.8. The tangent points up and left with components −0.8 and 0.6. Sheet A occupies the lower-left region and B the upper-right.",264,<>
    {rect(74,24,272,204,paper)}
    {path('M74 24L346 228H74Z',1.55,ink,wash)}
    {path('M74 24L346 228',2,ink)}
    {arrow(210,126,261,58,inside,true)}
    {path('M210 126L142 75',6,paper)}
    {arrow(210,126,142,75,inside,true)}
    {circle(210,126,3.5,inside,inside)}
    {label(267,49,'n',inside)}{label(135,64,'t',inside)}
    {label(145,173,'A')}{label(145,199,'65 GPa')}
    {label(295,108,'B')}{label(295,132,'145 GPa')}
    {arrow(24,224,63,224,gray,true,1.25)}{arrow(24,224,24,185,gray,true,1.25)}
    {label(55,245,'x',gray)}{label(24,174,'y',gray)}
  </>),
  'problem-4':drawing("Remote field around a free bore",
    "An unbounded sheet with a circular hole is pulled horizontally from both sides. The arrows depict the remote 35 MPa stress. The hole boundary carries no applied force. Broken edges show continuation.",197,<>
    {path('M73 42H183L192 34L209 50L218 42H347V83L355 92L339 101L347 110V158H221L212 150L203 166L194 158H73V110L65 101L81 92L73 83Z',1.45,ink,wash)}
    {circle(210,100,33)}
    {axis(159,100,261,100)}{axis(210,54,210,146)}
    {[51,73,127,149].map(y=><g key={y}>{arrow(73,y,19,y,red,false,1.5)}{arrow(347,y,401,y,red,false,1.5)}</g>)}
    {label(51,26,'35 MPa',red)}{label(369,26,'35 MPa',red)}
    {label(210,188,'Unbounded sheet · schematic',gray,'middle',14)}
  </>),
} satisfies Figures
