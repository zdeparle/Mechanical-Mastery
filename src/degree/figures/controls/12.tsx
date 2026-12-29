import {drawing,arrow,circle,label,path,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Which reading sets the held input?",
    "The same three intervals are shown for immediate and one-sample-late feedback. At interval k, the first uses the reading at k and the second the preceding reading. Both loops have hK equal to 1.2.",252,<>
    {label(216,26,'Input computed from sample',gray,'middle',15)}
    {[129,217,305,393].map((x,i)=><g key={x}>
     {path(`M${x} 65V213`,1,gray,'none','3 5')}
     {label(x,55,['k','k+1','k+2','k+3'][i])}
    </g>)}
    {['Immediate','Late'].map((s,row)=><g key={row}>
     {label(110,107+76*row,s,ink,'end',15)}
     {[0,1,2].map(i=><g key={i}>
       <g transform={`translate(${129+i*88} ${83+76*row})`}>{path('M0 19L5 0H83L88 19L83 38H5Z',1.5,i===row?inside:ink,i===row?wash:paper)}</g>
       {label(173+i*88,107+76*row,['k−1','k','k+1','k+2'][i+1-row],i===row?inside:ink)}
     </g>)}
    </g>)}
    {arrow(173,122,261,157,inside,true,1.5)}
    {span(129,217,240,208,'h')}
    {label(330,236,'hK = 1.2',gray)}
  </>),
  'example-3':drawing("A fast cosine sampled every 10 milliseconds",
    "A continuous 65 Hz cosine starts at its positive peak. At intervals of 10 ms the filled dots show samples. The continuous trace between samples comes from the given input only.",214,<>
    {path('M40 22V162 M40 92H400',1.2,gray)}
    {label(25,39,'1')}{label(25,97,'0')}{label(23,155,'−1')}
    {Array.from({length:7},(_,i)=><g key={i}>
     {path(`M${40+58*i} 23V161`,.9,gray,'none','3 5')}
     {label(40+58*i,181,String(10*i))}
    </g>)}
    {path(Array.from({length:349},(_,j)=>(j?'L':'M')+(40+j)+' '+(92-58*Math.cos(2*Math.PI*65*j/5800))).join(''),1.6)}
    {Array.from({length:7},(_,i)=><g key={i}>{circle(40+58*i,92-58*Math.cos(2*Math.PI*.65*i),4.5,inside,inside)}</g>)}
    {label(210,204,'Sample time, ms',gray,'middle',15)}
  </>),
} satisfies Figures
