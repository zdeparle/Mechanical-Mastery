import {drawing,circle,label,path,rect,gray,inside,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Reading a normalized step",
    "A first-order rise approaches its final level from below. Horizontal guides mark 10 and 90 percent of the change. A narrow band straddles the final level. The horizontal axis gives no time readings.",293,<>
    {rect(62,41,337,8,wash,gray)}
    {path('M62 28V245H405',1.3,gray)}
    {[.1,.9].map(p=>{
      const x=62-62*Math.log(1-p),y=245-200*p
      return <g key={p}>
       {path(`M62 ${y}H${x}V245`,1.1,inside,'none','4 4')}
       {circle(x,y,3,inside,inside)}{label(52,y+5,Math.round(p*100)+'%',inside,'end')}
      </g>
    })}
    {path(Array.from({length:85},(_,i)=>(i?'L':'M')+(62+4*i)+' '+(45+200*Math.exp(-4*i/62))).join(''),2.1)}
    {label(52,49,'100%',gray,'end',15)}
    {label(52,255,'0',gray,'end')}
    {label(317,26,'±2% band',gray)}
    {label(255,164,'τ = 0.20 s')}
    {label(386,270,'Time',gray)}
  </>),
  'assignment':drawing("Two tests on the same position loop",
    "At left, a normalized command step sits below its upper overshoot limit. At right, two parallel lines show a tolerance of 0.40 mm on either side of a command ramp with slope 2 mm per second. No actual response is drawn.",256,<>
    {label(105,28,'Step')}{label(313,28,'Ramp · steady')}
    {path('M37 49V193H196 M243 49V193H405',1.2,gray)}
    {path('M37 193H68V93H192',1.9)}
    {path('M68 81H192',1.6,inside,'none','5 4')}
    {label(130,68,'+12%',inside)}
    {label(121,116,'Command',gray,'middle',14)}
    {path('M261 193L391 69',1.9)}
    {path('M284 153.06L391 51 M284 189.06L391 87',1.5,inside,'none','5 4')}
    {label(304,80,'+2 mm/s')}
    {label(323,215,'±0.40 mm',inside)}
    {label(210,245,'Limits only · separate time scales',gray,'middle',14)}
  </>),
} satisfies Figures
