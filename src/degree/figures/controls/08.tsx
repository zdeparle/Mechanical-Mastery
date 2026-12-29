import {drawing,arrow,axis,circle,label,gray,inside,paper,type Figures} from '../Ink'

export default {
  'example-2':drawing("Plant phase and lead at the same frequency",
    "Two unit direction vectors mark a plant phase of −155° and lead contribution of +36° relative to positive real. Magnitudes 0.20 and 2 are labeled independently. Both refer to 6 rad/s.",218,<>
    {[106,314].map((x,i)=>{
     const a=(i?36:-155)*Math.PI/180
     return <g key={i}>
       {circle(x,94,62,paper,gray,1)}
       {axis(x-86,94,x+86,94)}{axis(x,20,x,164)}
       {arrow(x,94,x+62*Math.cos(a),94-62*Math.sin(a),inside,false,1.9)}
       {label(x,188,i?'Lead · 2':'Plant · 0.20')}
       {label(x+(i?-25:26),i?73:126,i?'+36°':'−155°',inside)}
     </g>
    })}
    {label(210,209,'Unit directions at 6 rad/s',gray,'middle',14)}
  </>),
} satisfies Figures
