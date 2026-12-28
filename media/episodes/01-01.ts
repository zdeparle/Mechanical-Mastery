import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'
import { arrow, box, colors as C, dot, field, header, label, mix, opacity, path, shape, smooth, ticks, value, withState } from '../art/pen'
import { result } from '../art/general'

const bad={speed:.6,seconds:3,sensor:0}
const meters={...bad,sensor:1}
const milli={...bad,sensor:2}
const proof={speed:.5,seconds:2,sensor:0}
const unit:Episode={
  id:'01-01', title:'The impossible delivery', poster:[0,.32],
  checks:[
    {set:bad,expect:{x:1.8,raw:1800,display:1800,t:3}},
    {set:bad,t:1/3,expect:{x:.6,raw:600,t:1}},
    {set:meters,expect:{x:1.8,display:1.8}},
    {set:milli,expect:{x:1.8,display:1800}},
    {set:proof,expect:{x:1,raw:1000}},
  ],
  scenes:[
    {
      title:'A parcel on a short belt',
      description:'A carton travels from zero to the last few divisions of a two-meter tape. A red pointer below its center meets the tape. The encoder display reports 1,800 m.',
      shots:[machine(0,bad),diagram(2,bad,1,1)],
      lines:[
        {text:'Follow the red mark under that carton.',pause:.83},
        {text:'Stop the belt there.',pause:.54},
        say('The panel says 1,800 m.','The panel says eighteen hundred meters.'),
        'Would that trip fit on this bench?',
        say('The motor ran for 3 s at a belt speed of 0.60 m/s.', 'The motor ran for three seconds at a belt speed of six tenths of a meter per second.'),
        {text:'Before you change a setting, estimate where the carton ought to be.',pause:.52},
      ], decision:ask('predict','About how far should the center travel on this belt in three seconds?',bad,'diagram')
    },
    {
      title:'One second at a time',
      description:'Three adjacent 0.60 m strips build up the three-second trip. They end 0.20 m short of the two-meter mark. Each interval is the same because speed is constant.',
      shots:[diagram(0,bad,0,1/3),detail(2,'seconds',bad)],
      lines:[
        'Start the clock as the center crosses zero.',
        say('In 1 s the belt moves 0.60 m.','In one second the belt moves six tenths of a meter.'),
        'For this run, the drive holds a steady speed and the carton grips the belt.',
        {text:'Mark off a second strip of that length. Then a third.',pause:.51},
        say('The end falls just short of 2 m.','The end falls just short of two meters.'),
      ],
    },
    {
      title:'The slope of the trace',
      description:'Displacement grows along a straight line. Its rise over one second is 0.60 m. Multiplying a rate of 0.60 m/s by three seconds gives 1.80 m.',
      shots:[trace(0,0,bad),detail(2,'product',bad)],
      lines:[
        'On this graph, read time across the bottom and distance up the side.',
        'Equal steps in time give equal rises.',
        'That makes the slope constant.',
        say('Multiply 0.60 m/s by 3 s.','Multiply zero point six meters per second by three seconds.',.91),
        {text:'The seconds cancel. We’re left with a distance.',pause:.45},
        say('Exactly 1.80 m in this model.','Exactly one point eight meters in this model.'),
      ],
    },
    {
      title:'Where the number comes from',
      description:'A schematic encoder wheel turns. A magnified section of the tape subdivides 10 mm into ten single-millimeter marks. The new scale expresses the same travel with a larger number.',
      shots:[detail(0,'encoder',bad),diagram(4,milli)],
      lines:[
        'Now look at the drive roller.',
        'The encoder counts increments of rotation.',
        'Its calibration assigns one millimeter of belt travel to each count.',
        say('There are 1,000 of those little steps in a meter.','There are a thousand of those little steps in a meter.'),
        say('So 1.80 m gives us 1,800 counts.','So one point eight meters gives us eighteen hundred counts.'),
        'The panel put the wrong unit after a perfectly good number.',
      ],
    },
    {
      title:'Repair the display',
      description:'One panel retains the raw count and labels it mm. Another divides by 1,000 and labels the quotient m. Both cartons cross the center mark together.',
      shots:[detail(0,'units',bad),pair(2,'display','Millimeters',milli,'Meters',meters,'diagram')],
      lines:[
        'If the operator wants meters, write the conversion this way up.',
        say('One meter on top. 1,000 mm underneath.','One meter on top. A thousand millimeters underneath.'),
        'Both lengths are equal, so this fraction is worth one.',
        'Watch the two versions side by side.',
        'Changing the display leaves the stop in precisely the same place.',
      ],
    },
    {
      title:'An independent check',
      description:'A fresh run uses 0.50 m/s and two seconds. At rest both indicators start at zero. This alone does not test their scale.',
      shots:[machine(0,proof,0,0),diagram(2,proof,0,0)],
      lines:[
        'Reset both readings to zero.',
        'Even the faulty panel passes that check.',
        say('Set the speed to 0.50 m/s. Give it 2 s.','Set the speed to half a meter per second. Give it two seconds.'),
        'What should the raw count be when you stop?',
      ], decision:ask('calculate','How many raw counts should this two-second run produce?',proof,'diagram'),
    },
    {
      title:'What if the roller slips?',
      description:'The one-meter check ends at 1,000 counts. A separate sketch then shows the roller moving while a jammed belt stays put. A mark on the belt would expose this new fault.',
      shots:[diagram(0,{...proof,sensor:2}),detail(2,'slip')],
      lines:[
        say('1,000 counts for exactly 1 m.','One thousand counts for exactly one meter.'),
        'A mark on the belt gives you an independent check.',
        {text:'Suppose the roller spins against a jammed belt.',pause:.4},
        'The encoder can keep counting while the carton stands still.',
        'If you saw that, where would you put a second sensor?',
        'Mount a light gate at the delivery point. A carton must cross it to count.',
      ],
    },
  ],
  illustrations:{
    seconds(c,p,rig,v){
      field(c);header(c,'Constant belt speed','One length for each second')
      const scale=540,left=96,progress=smooth(p,.07,.77)
      const x=result(rig,v,'x',progress).value
      const pos=(a:number)=>left+scale*a
      for(let i=0;i<3;i++){
        const w=scale*Math.max(0,Math.min(.6,x-.6*i))
        const x0=pos(.6*i)
        if(w)box(c,x0,293,w,76,[C.warm,C.teal,C.violet][i])
        opacity(c,smooth(w,100,240),()=>label(c,'0.60 m',x0+162,331,36,C.paper,'center','mono'))
        opacity(c,smooth(w,75,140),()=>label(c,'Second '+(i+1),x0+162,237,34,C.ink,'center','display'))
      }
      path(c,[[left,398],[pos(2),398]],C.ink,3)
      ticks(c,left,398,scale*2,20,C.ink)
      for(let i=0;i<=4;i++)label(c,value(i*.5,1),pos(i*.5),459,33,C.ink,'center','mono')
      path(c,[[pos(x),276],[pos(x),414]],C.ink,3,[5,4])
      arrow(c,[left,535],[pos(x),535],C.warm,'dimension',3,17)
      label(c,x.toFixed(2)+' m',Math.max(170,pos(x/2)),588,38,C.warm,'center','mono')
    },
    product(c,p){
      field(c);header(c,'Distance traveled','Keep the units in view')
      const y=350
      label(c,'0.60',123,y,87,C.ink,'left','mono')
      label(c,'m',416,285,74,C.teal,'center','mono')
      path(c,[[355,y],[477,y]],C.ink,3)
      label(c,'s',416,406,74,C.warm,'center','mono')
      opacity(c,smooth(p,.15,.33),()=>{
        label(c,'× 3',535,y,86,C.ink,'left','mono')
        label(c,'s',741,y,75,C.warm,'left','mono')
      })
      const q=smooth(p,.4,.57)
      for(const [x0,y0] of [[386,438],[732,384]])if(q>0)path(c,[[x0,y0],[x0+60*q,y0-68*q]],C.ink,5)
      opacity(c,smooth(p,.73,.9),()=>{
        label(c,'= 1.80',843,y,78,C.ink,'left','mono')
        label(c,'m',1154,y,74,C.teal,'left','mono')
      })
      label(c,'Speed',267,554,42,C.ink,'center','display')
      label(c,'Time',670,554,42,C.ink,'center','display')
      opacity(c,smooth(p,.73,.9),()=>label(c,'Distance',1014,554,42,C.ink,'center','display'))
    },
    encoder(c,p){
      field(c);header(c,'Encoder   /   Schematic rotation','One count per millimeter')
      const turn=smooth(p,.06,.75),x=276,y=367
      box(c,53,165,445,18,C.ink)
      withState(c,()=>{
        c.translate(x,y);c.rotate(turn*Math.PI*.5)
        for(const [r,fill]of [[184,C.ink],[180,C.paper],[157,C.ink],[154,C.paper],[74,C.ink],[69,C.paper],[41,C.grey],[35,C.paper]])dot(c,0,0,r as number,fill as string)
        for(let i=0;i<40;i++){
          path(c,[[0,157],[0,180]],C.ink,4)
          if(!(i%5)){
            dot(c,0,118,16,C.ink)
            dot(c,0,118,12,C.paper)
            path(c,[[0,106],[0,130]],C.ink,2)
          }
          c.rotate(Math.PI/20)
        }
        box(c,-8,-184,16,139,C.action)
      })
      shape(c,[[x-16,161],[x,177],[x+16,161]],C.warm)
      const left=597,y0=330,width=555
      path(c,[[left,y0],[left+width,y0]],C.ink,4)
      for(let i=0;i<=10;i++){
        const x0=left+width*i/10
        path(c,[[x0,y0],[x0,y0+(i%5===0?58:31)]],C.ink,3)
        if(i%5===0)label(c,i+' mm',x0,y0+104,31,C.ink,'center','mono')
      }
      const end=left+width*turn
      arrow(c,[left,264],[end,264],C.warm,'dimension',3,22)
      path(c,[[end,216],[end,y0+58]],C.warm,4)
      label(c,Math.floor(turn*10)+(Math.floor(turn*10)===1?' count':' counts'),875,537,56,C.warm,'center','display')
    },
    units(c,p){
      field(c);header(c,'Two ways to label the stop','Keep the same physical length')
      label(c,'1,800 mm',75,345,59,C.ink,'left','mono')
      label(c,'×',421,345,65,C.ink,'center','display')
      opacity(c,smooth(p,.2,.41),()=>label(c,'1 m',654,281,58,C.teal,'center','mono'))
      path(c,[[484,347],[827,347]],C.ink,3)
      opacity(c,smooth(p,.44,.63),()=>label(c,'1,000 mm',654,406,58,C.ink,'center','mono'))
      const q=smooth(p,.6,.72)
      for(const [x,y] of [[279,375],[715,437]])if(q)path(c,[[x,y],[x+85*q,y-61*q]],C.warm,4)
      opacity(c,smooth(p,.72,.89),()=>label(c,'= 1.80 m',887,346,58,C.teal,'left','mono'))
    },
    slip(c,p){
      field(c);header(c,'Failure case','The encoder still counts')
      const x=631,y=412,r=159
      box(c,116,215,1052,37,C.ink)
      for(let x0=116;x0<1160;x0+=37)box(c,x0,217,3,32,C.paper)
      box(c,x-8,189,16,63,C.action)
      label(c,'Belt mark',x-54,189,33,C.warm,'right','display')
      for(const [d,color] of [[0,C.ink],[4,C.paper],[21,C.ink],[24,C.paper],[114,C.ink],[120,C.paper]] as const)dot(c,x,y,r-d,color)
      withState(c,()=>{
        c.translate(x,y);c.rotate(mix(0,Math.PI*4,p))
        for(let i=0;i<8;i++){
          dot(c,98,0,19,C.ink);dot(c,98,0,15,C.paper)
          path(c,[[87,0],[109,0]],C.ink,2)
          c.rotate(Math.PI/4)
        }
        box(c,-8,-r,16,108,C.action)
      })
      opacity(c,smooth(p,.2,.36),()=>{
        path(c,[[790,408],[884,408],[933,365]],C.ink,2)
        label(c,'Rotating',973,361,36,C.ink,'left','display')
        label(c,'roller',973,410,36,C.ink,'left','display')
      })
    },
  }
}
export default unit
