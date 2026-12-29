import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'
import { arrow, box, colors as C, dot, field, header, label, mix, opacity, path, smooth, withState, type Point } from '../art/pen'
import { result } from '../art/general'
import { Plate } from '../../src/rigs/plate'
import { wrenchDrawing } from '../../src/rigs/stand'
import { radians } from '../../src/rigs/physics'

const grip={force:100,angle:30,length:.3,couple:0}
const across={...grip,angle:90}
const inverse={...grip,angle:150}
const counter={...grip,couple:-15}
const wrench:Episode={
  id:'04-01', title:'Where the pull acts', poster:[0,.79],
  checks:[
    {set:across,expect:{M:30,arm:.3}},
    {set:grip,expect:{M:15,arm:.15,perpendicular:50,parallel:86.60254}},
    {set:inverse,expect:{M:15,arm:.15,perpendicular:50,parallel:-86.60254}},
    {set:{angle:-30},expect:{M:-15,arm:.15}},
    {set:{angle:0},expect:{M:0,parallel:100,arm:0}},
    {set:counter,expect:{M:0,pull:15,arm:.15,parallel:86.60254,perpendicular:50}},
  ],
  scenes:[
    {
      title:'The same spring scale',
      description:'A socket holds the left end of a wrench still. A pull of 100 N at the other end points first straight up and then 30° above the handle. Its magnitude and attachment point stay fixed.',
      shots:[machine(0,across),machine(1,across,1,1),detail(2,'tilt',grip)],
      lines:[
        'The socket holds this wrench still. Pull straight up at the hole.',
        say('With 100 N, you get 30 N·m of turning effect.', 'With a hundred newtons, you get thirty newton meters of turning effect.',.92),
        'That turning effect about a point is called a moment.',
        'Keep the same tension, and lower the line of pull.',
        say('At 30°, how much of the original moment remains?', 'At thirty degrees, how much of the original moment remains?'),
      ],decision:ask('predict','What fraction of the straight-up turning effect survives at 30°?',grip),
    },
    {
      title:'Aim through the socket',
      description:'As the pull rotates into line with the handle, its infinite line of action crosses the socket center. The turning moment then falls to zero while the horizontal force stays at 100 N.',
      shots:[sweep(0,'angle','M',30,0),diagram(2,{angle:0},1,1)],
      lines:[
        'Take that change all the way.',
        'Aim along the handle and trace the force line backward through the socket.',
        {text:'You could pull hard enough to stretch the handle.',pause:.31},
        'Yet the turning effect about the socket is zero.',
        'The direction has to enter the calculation somewhere.',
      ],
    },
    {
      title:'Resolve the pull',
      description:'A right triangle resolves the 100 N pull into a component along the handle and a 50 N component perpendicular to it. A curved arrow shows positive rotation counterclockwise around the socket.',
      shots:[detail(0,'triangle',grip),diagram(4,grip,1,1)],
      lines:[
        say('Come back to 30°.','Come back to thirty degrees.'),
        'Split the force into one part along the wrench and one across it.',
        'Only the part across the wrench gives a moment here.',
        say('Its size is 100 N times the sine of 30°.','Its size is one hundred newtons times the sine of thirty degrees.'),
        say('That gives 50 N upward on a 0.30 m handle.', 'That gives fifty newtons upward on a thirty centimeter handle.'),
        say('The product is positive 15 N·m, counterclockwise.', 'The product is positive fifteen newton meters, counterclockwise.',.92),
      ],
    },
    {
      title:'The shortest arm',
      description:'The full force line extends behind the grip. The perpendicular dropped from the socket meets that line 0.15 m from the socket. Using this distance with the full 100 N gives the same 15 N·m.',
      shots:[detail(0,'arm',grip),diagram(4,grip,1,1)],
      lines:[
        'Here’s a useful check when you can see the line of pull.',
        'Extend that line past the hand.',
        {text:'From the socket, draw the shortest path to it.',pause:.49},
        say('This perpendicular distance is the moment arm, 0.15 m.', 'This perpendicular distance is the moment arm, fifteen centimeters.'),
        'Because the arm already accounts for the angle, use the full force.',
        'Using half the force again would count the angle twice.',
      ],
    },
    {
      title:'Pull back toward the socket',
      description:'The horizontal component flips to the left at 150°. The upward component stays the same. Reflecting across the vertical may preserve a moment even when the pull changes direction.',
      shots:[diagram(0,grip,1,1),detail(1,'mirror',inverse)],
      lines:[
        'Keep the hook in that hole.',
        say('Swing the pull over to 150°, measured from the right.', 'Swing the pull over to a hundred and fifty degrees, measured from the right.'),
        'The horizontal component has reversed.',
        'What happens to the sign and size of the moment?',
      ],decision:ask('calculate','What signed moment does the 150° pull produce about the left socket?',inverse,'diagram'),
    },
    {
      title:'Two settings that work',
      description:'Two diagrams show the same positive moment. Moving below the handle makes the moment negative. The plot crosses zero when the pull passes through the socket.',
      shots:[pair(0,'M','30° above right',grip,'150° from right',inverse,'diagram'),diagram(3,{angle:-30},1,1),trace(4,0,grip)],
      lines:[
        'The vertical component still points up.',
        say('Both settings give positive 15 N·m.', 'Both settings give positive fifteen newton meters.'),
        'An inverse problem can have two valid angles.',
        'To reverse the turning direction, put the pull below the handle.',
        'That portion of the curve lies below zero.',
      ],
    },
    {
      title:'Cancel the moment',
      description:'Two equal and opposite parallel forces, offset by 0.30 m, create a clockwise couple of 15 N·m. It cancels the pull moment. The socket still has to balance the net force.',
      shots:[detail(0,'couple'),machine(3,counter,1,1)],
      lines:[
        'Now apply a pair of equal and opposite forces on separate parallel lines.',
        'They cancel as forces, but both turn the wrench clockwise.',
        {text:'That pair is a couple.',pause:.64},
        say('A couple of minus 15 N·m cancels our original turning effect.', 'A couple of minus fifteen newton meters cancels our original turning effect.'),
        'The hand still pulls. What force must the socket supply to hold the wrench?',
        say('At O, the socket pushes back with 100 N. The two force lines are 0.15 m apart.', 'At the pivot, the socket pushes back with a hundred newtons. The two force lines are fifteen centimeters apart.'),
        'Moment balance and force balance are separate checks.',
      ],
    }
  ],
  illustrations:{
    tilt(c,p,rig,v){
      withState(c,()=>{
        const plate=new Plate(c,1280,720,{})
        wrenchDrawing(plate,147,298,566)
        plate.dim(147,433,566,433,'0.30 m')
      })
      const a=mix(90,v.angle,smooth(p,.21,.66))
      const o:Point=[566*4/3,298*4/3]
      const reach=242
      const vec=(l:number,d:number):Point=>[o[0]+l*Math.cos(radians(d)),o[1]-l*Math.sin(radians(d))]
      path(c,[o,vec(323,0)],C.grey,2,[10,8])
      path(c,Array.from({length:36},(_,i)=>vec(148,a*i/35)),C.ink,2.5)
      arrow(c,o,vec(reach,a),C.warm,'load',6,25)
      label(c,result(rig,v,'perpendicular').value>0?'Same pull':'',59,94,56,C.ink,'left','display')
      label(c,'100 N',vec(276,a)[0],vec(276,a)[1]-27,42,C.warm,'center','mono')
      const [x,y]=vec(209,a*.5)
      label(c,Math.round(a)+'°',x,y,31,C.ink,'center','mono')
    },
    triangle(c,p,rig,v){
      field(c);header(c,'Resolve the force','Which component turns the wrench?')
      const x=489,y=473,len=457
      const endX=x+len*result(rig,v,'parallel').value/v.force
      const endY=y-len*result(rig,v,'perpendicular').value/v.force
      path(c,[[99,y],[x,y]],C.ink,12)
      dot(c,99,y,24,C.ink);dot(c,99,y,18,C.paper)
      path(c,[[x,y],[endX+31,y]],C.grey,2,[11,7])
      arrow(c,[x,y],[endX,endY],C.warm,'load',5.5,24)
      label(c,'100 N',628,320,37,C.warm,'center','mono')
      label(c,'30°',721,421,33,C.ink,'center','mono')
      opacity(c,smooth(p,.15,.29),()=>{
        arrow(c,[x,y],[endX,y],C.grey,'load',5,23)
        label(c,'Along',685,533,35,C.grey,'center','display')
      })
      opacity(c,smooth(p,.28,.42),()=>{
        arrow(c,[endX,y],[endX,endY],C.teal,'load',5.5,23)
        path(c,[[endX-22,y],[endX-22,y-22],[endX,y-22]],C.ink,2)
        label(c,'Across',928,322,42,C.teal,'left','display')
      })
      opacity(c,smooth(p,.69,.86),()=>{
        label(c,'100 sin 30°',920,386,36,C.teal,'left','mono')
        label(c,'= 50 N',920,444,42,C.teal,'left','mono')
      })
    },
    arm(c,p,rig,v){
      field(c);header(c,'Geometry check','Drop a perpendicular')
      const x=141,y=248,span=585,u=Math.cos(radians(v.angle)),s=Math.sin(radians(v.angle))
      const gx=x+span,dx=gx-span*u*u,dy=y+span*s*u
      path(c,[[x,y],[gx,y]],C.ink,12)
      dot(c,x,y,23,C.ink);dot(c,x,y,16,C.paper)
      label(c,'Socket',112,195,31,C.ink,'center','display')
      arrow(c,[gx,y],[gx+155*u,y-155*s],C.warm,'load',6,23)
      label(c,'100 N',877,176,35,C.warm,'left','mono')
      const a=smooth(p,.13,.35),b=smooth(p,.37,.58)
      path(c,[[gx,y],[mix(gx,dx-120*u,a),mix(y,dy+120*s,a)]],C.warm,3,[11,7])
      path(c,[[x,y],[mix(x,dx,b),mix(y,dy,b)]],C.teal,5)
      opacity(c,b,()=>{
        path(c,[[dx-23*s,dy-23*u],[dx+23*(u-s),dy-23*(u+s)],[dx+23*u,dy-23*s]],C.ink,2.5)
        dot(c,dx,dy,8,C.teal)
      })
      opacity(c,smooth(p,.62,.79),()=>{
        label(c,result(rig,v,'arm').value.toFixed(2)+' m',480,478,48,C.teal,'left','mono')
        arrow(c,[452,460],[dx+15,dy-10],C.grey,'reaction',3,17)
      })
      opacity(c,smooth(p,.78,.95),()=>label(c,'100 N × 0.15 m',747,546,45,C.ink,'center','display'))
    },
    mirror(c,p,rig,v){
      field(c);header(c,'Fixed attachment point','Which component changed sign?')
      const x=651,y=451,a=mix(30,v.angle,smooth(p,.06,.58))
      const end=(angle:number):Point=>[x+393*Math.cos(radians(angle)),y-393*Math.sin(radians(angle))]
      path(c,[[65,y],[x,y]],C.ink,11)
      dot(c,65,y,19,C.ink);dot(c,65,y,14,C.paper)
      path(c,[[x,171],[x,521]],C.grey,2,[10,7])
      path(c,[[x,y],end(30)],C.grey,3,[10,7])
      path(c,[[x,y],[1082,y]],C.grey,2.5,[10,7])
      const e=end(a)
      path(c,[e,[x,e[1]],[x,y]],C.teal,3,[7,7])
      arrow(c,[x,y],e,C.warm,'load',6,24)
      dot(c,x,y,7,C.warm)
      label(c,Math.round(a)+'°',x,574,48,C.ink,'center','mono')
      opacity(c,smooth(p,.54,.66),()=>label(c,result(rig,v,'parallel').value.toFixed(1)+' N',475,211,35,C.teal,'center','mono'))
    },
    couple(c,p){
      field(c);header(c,'Couple   /   Clockwise','Two forces, no resultant force')
      const y=348
      path(c,[[210,y],[682,y]],C.ink,17)
      for(const i of [0,1]){
        const x=i?682:210,d=i?1:-1
        const q=smooth(p,.03+.14*i,.24+.14*i)
        arrow(c,[x,y],[x,y+d*148*q],C.warm,'load',6,26)
        label(c,'50 N',x+38,y+d*129,37,C.warm,'left','mono')
      }
      arrow(c,[210,563],[682,563],C.ink,'dimension',3.5,23)
      label(c,'0.30 m',446,518,35,C.ink,'center','mono')
      opacity(c,smooth(p,.42,.72),()=>{
        label(c,'−50 × 0.30',877,297,45,C.ink,'left','mono')
        label(c,'−15 N·m',877,379,53,C.violet,'left','mono')
      })
    }
  }
}
export default wrench
