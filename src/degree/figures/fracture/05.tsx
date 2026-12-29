import {drawing,circle,label,path,gray,inside,red,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two nominal stress cycles",
    "Two representative closed waveforms use one stress scale. The first spans −160 to +160 MPa. The second spans −40 to +280 MPa. The wave shapes are illustrative. Only the extrema are given.",252,<>
    <g transform="translate(0 10)">
    {path('M56 138H398 M223 21V205',1.1,gray,'none','4 5')}
    {[0,1].map(i=><g key={i}>
      {path(Array.from({length:121},(_,j)=>(j?'L':'M')+(61+180*i+1.225*j)+' '+(138-.4*(i*120+160*Math.sin(j*Math.PI/60)))).join(''),2.2,inside)}
      {label(98+180*i,62-i*48,i?'+280':'+160',inside)}
      {label(171+180*i,221-i*48,i?'−40':'−160',inside)}
    </g>)}
    {label(39,143,'0',gray)}
    {label(294,225,'MPa · schematic',gray,'middle',14)}
    </g>
  </>),
  'example-2':drawing("Life data on logarithmic axes",
    "A straight line on log scales connects 400 MPa at ten thousand cycles to 200 MPa at one million cycles. A guide marks 250 MPa. There is no marked life at that stress.",235,<>
    {path('M84 32V177H397',1.4,gray)}
    {path('M84 47H107L367 161H84',1,gray,'none','4 4')}
    {path('M107 47L367 161',1.85,inside)}
    {path('M84 124.3H390',1.25,red,'none','5 4')}
    {circle(107,47,4.5,inside,inside)}{circle(367,161,4.5,inside,inside)}
    {label(68,52,'400',inside,'end')}{label(68,166,'200',inside,'end')}{label(68,129,'250',red,'end')}
    {label(72,21,'MPa',gray)}
    {[4,5,6].map((n,i)=><g key={n}>
     {path(`M${107+130*i} 176v6`,1,gray)}
     {label(107+130*i,203,['10⁴','10⁵','10⁶'][i])}
    </g>)}
    {label(228,226,'Cycles · both axes logarithmic',gray,'middle',14)}
  </>),
} satisfies Figures
