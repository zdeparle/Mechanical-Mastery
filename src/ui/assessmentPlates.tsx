import type {Figure} from '../bank'
import {
  drawing,rect,circle,arrow,axis,label,path,span,hub,hatch,ink,paper,wash,gray,red,motion,type Drawing
} from '../degree/figures/Ink'

type Table=Extract<Figure,{kind:'table'}>

// Work from the table on the issued paper, including a resumed paper.
// No answer or live simulation can supply a missing observation. Leave
// an unfamiliar record to the ordinary table reader.
export function assessmentPlate(f:Table,values:number[]):Drawing|undefined{
  const [a,b,c,d,e]=values
  const matches=(...names:string[])=>names.length===f.rows.length&&
    names.every((name,i)=>f.rows[i][0]===name)
  const desc=[f.alt,...f.rows.map(([what,value])=>what+' = '+value+'.')].join(' ')
  switch(f.apparatus){
    case 'drop':{
      if(!matches('A released from rest (s)','B launch time (s)','B downward launch speed (m/s)')||
        a!==0||b<=0||b>=1||c<=0||c>=10)return
      // Two separate instants. No position at a common later time is drawn.
      return drawing('The instant each marker leaves its guide',desc,246,<>
        {label(116,22,'A · '+a+' s')}{label(305,22,'B · '+b+' s')}
        {path('M211 12V226',1,gray,'none','3 6')}
        {[116,305].map((x,i)=><g key={x} transform={`translate(${x} 0)`}>
          {hatch(-59,34,118,9)}
          {[-47,47].map(dx=><g key={dx}>
            {rect(dx-4,43,8,152,wash)}
            {path('M'+dx+' 44v148',.8,gray)}
            {rect(dx-9,43,18,6)}
            {path(`M${dx-10} 190l20-8M${dx-10} 196l20-8`,1.3,ink)}
          </g>)}
          {rect(-35,43,70,9,paper)}
          {i?<>{rect(-19,52,38,39,wash,ink,3)}{rect(-10,91,20,16,paper)}
            {rect(-23,107,46,8)}
            {path('M-16 62H16M-16 67H16M-16 72H16M-16 77H16',1,gray)}
            {path('M19 58H34V51M19 64H40V44',1.2)}
          </>:<>
            {rect(-7,52,14,39,paper)}
            {path('M-18 105V88H18V105L7 113H-7Z',1.5,ink,wash)}
            {path('M-9 92H9M-10 97H10M-9 102H9',1,gray)}
            {path('M-32 126l7-16 12-10m45 26-7-16-12-10',2)}
          </>}
          {axis(0,34,0,195)}
          {circle(0,131,16,paper)}
          {path('M-11 133Q-8 143 3 143M-9 124Q-7 120-3 120',1.3,gray)}
          {circle(0,131,1.8,ink)}
          {i?arrow(0,151,0,192,motion,true):path('M-24 131H-17M17 131H24',1,gray)}
        </g>)}
        {arrow(25,151,25,83,gray,true,1.5)}{label(25,72,'Up',gray)}
        {label(116,218,'At rest')}{label(305,218,c+' m/s down',motion)}
        {label(210,241,'One ground clock · separate releases',gray,'middle',15)}
      </>)
    }
    case 'datum':{
      if(!matches('Force line, x (m)','New point P, x (m)','New point P, y (m)')||
        a!==4||![-2,0,1,6].includes(b)||![0,2].includes(c)||(!b&&!c))return
      const x=(v:number)=>134+v*32,y=(v:number)=>156-v*32
      return drawing('The two reporting points',desc,226,<>
        {Array.from({length:10},(_,i)=><g key={i}>
          {path(`M${x(i-2)} 38V175`,.7,'var(--rule)','none','1 4')}
          {path(`M${x(i-2)} 152v8`,1,gray)}
        </g>)}
        {[1,2,3].map(i=><g key={i}>
          {path(`M40 ${y(i)}H365`,.7,'var(--rule)','none','1 4')}
          {path(`M130 ${y(i)}h8`,1,gray)}
        </g>)}
        {arrow(34,y(0),393,y(0),gray,true,1.5)}{arrow(x(0),179,x(0),23,gray,true,1.5)}
        {label(152,24,'y (m)',gray,'start')}{label(391,145,'x (m)',gray,'end')}
        {axis(x(a),43,x(a),168)}
        {arrow(x(a),y(0),x(a),43,red,false,2.8)}
        {circle(x(a),y(0),3.5,red,red)}
        {label(x(a),25,'Upward force',red)}
        {label(x(a),190,'x = '+a+' m',red)}
        {circle(x(0),y(0),4,ink)}
        {label(x(0)-11,y(0)+22,'O',ink,'end')}
        {circle(x(b),y(c),5,paper,ink,2)}
        {label(x(b)+(c?14:0),y(c)+(c?5:35),'P ('+b+', '+c+')',ink,c?'start':'middle')}
        {label(210,219,'Coordinates in meters',gray,'middle',15)}
      </>)
    }
    case 'drum':{
      if(!matches('Original shaft diameter (mm)','Replacement diameter (mm)','Drum radius (mm)')||
        !(a>=16&&b>a&&b<=36&&c>=50&&c<=300))return
      const r=83
      return drawing('Drive shaft and label drum',desc,258,<>
        {path('M157 13V242',1,gray,'none','3 6')}
        {[a,b].map((diameter,i)=><g key={i} transform={`translate(77 ${i?182:65})`}>
          {label(0,-40,i?'Replacement':'Original')}
          {circle(0,0,diameter,paper)}
          {Array.from({length:9},(_,j)=>{
            const u=(j-4)*diameter/5
            const cut=Math.sqrt(diameter**2-u*u)
            return <g key={j} transform="rotate(-45)">{path(`M${u} ${-cut}V${cut}`,.9,gray)}</g>
          })}
          {axis(-43,0,43,0)}{axis(0,-34,0,34)}
          {label(0,53,'Ø '+diameter+' mm')}
        </g>)}
        <g transform="translate(288 128)">
          {circle(0,0,r,wash,ink,2)}
          {circle(0,0,r-6,paper)}
          {circle(0,0,r-15,wash,gray,1)}
          {circle(0,0,r-21,paper)}
          {Array.from({length:6},(_,j)=><g key={j} transform={`rotate(${j*60+10})`}>
            {circle(49,0,5,wash)}
            {circle(49,0,2,ink)}
            {path('M-4 -68H4M0-68v-8',1,gray)}
          </g>)}
          {hub(0,0,26)}
          {axis(-99,0,100,0)}{axis(0,-103,0,100)}
          {path('M-4 -83v12H4v-12',2,red)}
          {arrow(0,0,65.4,51.1,red,true,1.7)}
          {path('M65.4 51.1L90 70V98H0',1,red)}
        </g>
        {path('M288 45H398M288 39H398',1.5,ink)}
        {path('M354 26V31H310V39',1,gray)}
        {label(336,21,'Label web',gray)}
        {label(288,247,'R = '+c+' mm',red)}
      </>)
    }
    case 'ripple':{
      if(!matches('Speed (mm/s)','Crest spacing (mm)','First crest height (mm)','Complete cycles between readings','Last crest height (mm)')||
        !(a>0&&b>0&&c>e&&e>0&&[2,3].includes(d)))return
      // A plan view gives spacing and the observed end heights. Inventing
      // the intermediate heights would remove the inference being tested.
      const first=113,last=334,pitch=(last-first)/d
      return drawing('Crest locations along the print path',desc,260,<>
        {label(72,27,'Travel',motion,'end')}{arrow(88,22,276,22,motion,true)}
        {label(345,28,a+' mm/s',motion)}
        {path('M25 65H63V100Q63 113 77 113H397V159H72Q25 159 25 115Z',1.6,ink,wash)}
        {[0,1,2,3,4].map(i=><g key={i}>
          {path(`M${29+7*i} 66V104Q${29+7*i} ${155-7*i} 78 ${155-7*i}H396`,.8,gray)}
        </g>)}
        {Array.from({length:d+1},(_,i)=><g key={i} transform={`translate(${first+i*pitch} 0)`}>
          {path('M-5 113Q-12 136-5 159H5Q-2 136 5 113Z',1.3,ink,paper)}
          {path('M0 115Q-6 136 0 157',1.7,gray)}
          {i===0||i===d?<>{path('M-3 129V82',1,red)}{circle(-3,129,3,red,red)}</>:null}
        </g>)}
        {label(first,58,'First crest')}{label(first,78,c+' mm',red)}
        {label(last,58,'Last crest')}{label(last,78,e+' mm',red)}
        {span(first,first+pitch,196,164,b+' mm')}
        {span(first,last,237,204,d+' full cycles')}{path(`M${last} 164V203`,1,gray)}
        {label(44,184,'Corner',gray)}
      </>)
    }
    case 'radiator':{
      const clean=f.rows[4]?.[0]==='Clean fin efficiency (%)'
      if(!matches('Air temperature (°C)','Base limit (°C)','Exposed base (m²)','Fin surface (m²)',clean?'Clean fin efficiency (%)':'Fin efficiency (%)')||
        !(a>0&&a<b&&b<100&&c>0&&d>0&&c<1&&d<1&&e>0&&e<=100))return
      return drawing('Fins and exposed base',desc,252,<>
        {arrow(29,24,240,24,motion,true)}
        {label(269,29,'Air at '+a+' °C',motion,'start')}
        {path('M24 177l31-24H225L194 177Z',1.6,ink,wash)}
        {path('M194 177l31-24v24l-31 24Z',1.5,ink,wash)}
        {hatch(24,177,170,24)}
        {Array.from({length:6},(_,i)=><g key={i} transform={`translate(${29+i*30} 0)`}>
          {path('M0 177V76l31-24H41V153L10 177Z',1.55,ink,wash)}
          {rect(0,76,10,101,paper)}
          {path('M10 76L41 52M4 80V173',.9,gray)}
          {path('M14 81l23-18m-23 24 23-18m-23 24 23-18',.8,gray)}
        </g>)}
        {path('M203 94H250L268 78',1.3,gray)}{circle(203,94,2.5,ink)}
        {label(271,69,'Fin area, total',gray,'start')}
        {label(271,92,d+' m²',ink,'start')}
        {clean&&label(271,115,'Clean fins',gray,'start')}
        {label(271,clean?135:120,'Efficiency '+e+'%',ink,'start')}
        {path('M168 174L239 143H272',1.3,gray)}{circle(168,174,2.5,ink)}
        {label(271,164,'Exposed base',gray,'start')}
        {label(271,187,c+' m²',ink,'start')}
        {path('M110 194V220H201',1.2,red)}{circle(110,194,2.6,red,red)}
        {label(209,226,'Base limit '+b+' °C',red,'start')}
      </>)
    }
  }
}
