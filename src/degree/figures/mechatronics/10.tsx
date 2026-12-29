import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Transfer from a manual current",
    "The manual branch supplies 1.20 A. The automatic branch adds feedforward, the proportional term and the stored integral contribution z. A selector transfers one of the two requests to a drive. The value of z remains open.",249,<>
    {rect(23,25,144,46,wash)}
    {label(95,54,'Manual 1.20 A',ink,'middle',15)}
    {path('M167 48H262 M226 151H262',1.75)}
    {circle(262,48,4)}{circle(262,151,4)}
    {path('M266 51L322 98',1.9)}
    {arrow(322,98,399,98,ink,true,1.6)}
    {circle(322,98,4,paper)}
    {label(365,79,'Drive')}
    {circle(207,151,19,paper)}{label(207,157,'+')}
    {arrow(151,151,188,151,ink,true,1.6)}
    {arrow(207,92,207,132,ink,true,1.6)}
    {arrow(207,212,207,170,inside,true,1.6)}
    {label(207,81,'0.10 A')}
    {rect(18,117,133,69,wash)}
    {label(84,138,'Kp × e',inside,'middle',15)}
    {label(84,159,'2 A/mm',ink,'middle',15)}
    {label(84,179,'+0.30 mm',ink,'middle',15)}
    {label(207,233,'z ?',inside)}
    {label(327,177,'Selector',gray)}
  </>),
  'example-3':drawing("Two places to read the limited command",
    "The requested current q passes through a ±3 A software limiter. A separate drive limits the first three outputs to ±1.20 A. Circles mark the two sampling points for u. No update state or delivered sample is evaluated.",225,<>
    {arrow(15,74,79,74,ink,true,1.55)}
    {label(40,60,'q')}
    {rect(79,43,90,62)}
    {label(124,67,'Software',ink,'middle',15)}
    {label(124,91,'±3 A',inside)}
    {arrow(169,74,239,74,ink,true,1.6)}
    {rect(239,43,90,62)}
    {label(284,67,'Drive')}{label(284,91,'±1.20 A',inside)}
    {arrow(329,74,405,74,ink,true,1.6)}
    {[197,357].map((x,i)=><g key={x}>
     {circle(x,74,3,inside,inside)}
     {path(`M${x} 74V149`,1.5,inside)}
     {circle(x,149,4,paper,inside)}
     {label(x,177,i?'Delivered':'Software',inside)}
    </g>)}
    {label(286,24,'Samples 1–3 only',gray,'middle',15)}
    {label(210,211,'Possible signals for u',gray)}
  </>),
} satisfies Figures
