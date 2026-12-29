import {drawing,label,path,circle,ink,gray,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A record with a reversal',
    'The five positions 18, 22, 27, 25 and 19 mm are plotted at 10 ms intervals. Straight segments connect successive points. Both the starting and ending position are above the lower plotted limit of 16 mm.',256,<>
    {path('M63 30V203H381')}
    {path('M63 147H367M63 91H367M63 35H367',1,gray,'none','3 5')}
    {path('M63 175L139 119L215 49L291 77L367 161',1.8,inside)}
    {[175,119,49,77,161].map((y,i)=><g key={i}>
      {path('M'+(63+76*i)+' '+y+'V203',1,gray,'none','3 5')}
      {circle(63+76*i,y,4,inside,inside)}
      {label(63+76*i,228,String(10*i))}
    </g>)}
    {[16,20,24,28].map(z=><g key={z}>{label(46,208-14*(z-16),String(z),gray,'end')}</g>)}
    {label(113,21,'x (mm)')}{label(311,21,'Time (ms)')}
  </>),
  'example-3':drawing('Two unequal lidar intervals',
    'Positions 0, 0.12 and 0.36 m are plotted at 0, 10 and 50 ms with straight lines between them. The second interval occupies four times as much horizontal space as the first.',259,<>
    {path('M86 20V200H386')}
    {path('M86 146H142V200M86 38H366V200',1,gray,'none','3 5')}
    {path('M86 200L142 146L366 38',2,inside)}
    {circle(86,200,4,inside,inside)}{circle(142,146,4,inside,inside)}{circle(366,38,4,inside,inside)}
    {label(67,43,'0.36',gray,'end')}{label(67,151,'0.12',gray,'end')}{label(67,205,'0',gray,'end')}
    {label(86,226,'0')}{label(142,226,'10')}{label(366,226,'50')}
    {label(122,24,'x (m)')}{label(259,228,'Time (ms)')}
  </>),
  assignment:drawing('Time stamps on the original encoder clock',
    'Five signed counts on an uneven time grid start at 10, rise to 18 and 21, then fall to 13 and 9. The times are 0, 0.2, 0.5, 0.6 and 1.0 s. Segments are the assumed linear interpolation. The vertical scale starts at 8 counts.',274,<>
    {path('M57 28V207H391')}
    {path('M57 163H377M57 119H377M57 75H377',1,gray,'none','3 5')}
    {path('M57 185L121 97L217 64L249 152L377 196',2,inside)}
    {[0,.2,.5,.6,1].map((t,i)=>{
      const x=57+t*320, y=[185,97,64,152,196][i]
      return <g key={t}>
        {path('M'+x+' '+y+'V207',1,gray,'none','3 5')}
        {circle(x,y,4,inside,inside)}
        {label(x,233,t===0?'0':t.toFixed(1),ink,'middle',15)}
      </g>
    })}
    {[8,12,16,20].map(z=><g key={z}>{label(42,212-11*(z-8),String(z),gray,'end')}</g>)}
    {label(96,27,'Counts')}{label(214,261,'Time (s)')}
  </>)
} satisfies Figures
