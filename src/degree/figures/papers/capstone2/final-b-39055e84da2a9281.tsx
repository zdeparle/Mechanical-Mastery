import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Angular speed during illumination",
    "Angular speed increases linearly from 12 to 30 degrees per second in the first half of the 12 ms exposure. It then falls linearly to 24 degrees per second at the end. The projected edge radius is 250 mm.",184,<>
    {arrow(47,137,47,13,ink,true,1.4)}{arrow(47,137,398,137,ink,true,1.4)}
    {path('M47 26H201V137 M47 48.2H355V137',1,gray,'none','4 5')}
    {path('M47 92.6L201 26L355 48.2',2.3,inside)}
    {[[47,92.6],[201,26],[355,48.2]].map(([x,y],i)=><g key={x}>
     {circle(x,y,4,paper,inside)}
     {label(36,y+5,String([12,30,24][i]),ink,'end',15)}
     {label(x,162,['0','Middle','12 ms'][i])}
    </g>)}
    {label(65,25,'°/s',ink,'start',15)}
    {label(326,31,'R250 mm',gray)}
  </>),
  6:drawing("Measured spindle position",
    "The circular zone has diameter 0.34 mm. The measured point lies 0.09 mm east and 0.12 mm north of its center. Only the measured location is plotted. Radial error is bounded by 0.025 mm.",224,<>
    {circle(179,114,88.4,paper,ink)}
    {arrow(62,114,323,114,ink,true,1.4)}{arrow(179,209,179,8,ink,true,1.4)}
    {label(337,119,'East',ink,'start')}{label(125,19,'North')}
    {path('M179 51.6H225.8V114',1,gray,'none','4 4')}{circle(225.8,51.6,4,red,red)}
    {circle(179,114,2.7,ink)}
    {path('M232 51.6H285',1,red)}{label(292,57,'Reading',red,'start')}
    {label(331,82,'(+0.09, +0.12)',ink,'middle',15)}
    {path('M110 169L77 190H40',1,gray)}
    {label(74,213,'Ø0.34 mm')}
    {label(334,187,'mm',gray)}
  </>),
  15:drawing("Sample phase and extinction delay",
    "The controller samples every 15 ms. Loss occurs at an unknown time between samples. At the first out-of-range reading the controller requests darkness. Extinction takes at most 9 ms more. The onset marker is illustrative.",159,<>
    {arrow(22,87,401,87,ink,true,1.35)}
    {circle(52,87,4,ink,ink)}{circle(232,87,4,ink,ink)}
    {span(52,232,45,79,'15 ms')}{span(232,340,45,79,'≤9 ms')}
    {path('M137 78V103 M340 78V103',1.7,red)}
    {label(52,119,'Sample',ink)}{label(137,119,'Loss ?',red)}
    {label(232,119,'Request')}{label(349,119,'Dark',red)}
    {label(212,149,'Example phase only',gray,'middle',14)}
  </>),
  19:drawing("Bracket and projected edge",
    "The loaded bracket moves relative to its translating support. A +0.30 mm support translation is common to both tests. The measured edge error changes from +1.20 to +0.78 mm as the bracket stiffness changes from k to 2.5k. Deflections are not scaled.",200,<>
    {[82,291].map((x,i)=><g key={x}>
      {hatch(x-34,123,68,11)}
      {path(`M${x} 120V48h52`,5,ink)}
      {rect(x+42,38,24,20,wash,ink,2)}
      {arrow(x-25,151,x+50,151,motion,true)}
      {label(x+14,177,'+0.30 mm',motion)}
      {label(x-13,96,i?'2.5k':'k',inside,'end')}
      {label(x+51,25,i?'+0.78 mm':'+1.20 mm',red)}
    </g>)}
    {path('M204 12V182',1,gray,'none','3 4')}
  </>),
} satisfies Record<number,Drawing>
