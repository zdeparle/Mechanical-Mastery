import type {Ctx} from './paint'
import {paint,rng} from './paint'
import {city} from './city'
import {projection} from './model'

/** A model cornice sliding across an optical test frame, 300 mm from the entrance pupil. */
export function nightFrame(c:Ctx,w:number,h:number,drop:number,position:number,scale:number,compare:boolean,clean=false){
  const {box,line,vert,disc,glow,horiz,label}=paint(c)
  const field=1000/scale
  const y=h*.438,edge=y+projection(drop,w,field)
  const unit=w/field
  const shift=(.5-position)*1000*unit
  const random=rng(48)
  c.save()
  c.beginPath();c.rect(0,0,w,h);c.clip()
  // Distant painted city at 30 m and the foreground miniature are distinct planes.
  c.save()
  c.translate(-w*.06+shift*.01,projection(drop,w,field,30000))
  city(c,w*1.12,h*.87,true,0,0)
  c.restore()
  box(0,0,w,h,vert(0,h,'#0016376e','#18386115','#132f4255'))
  for(let i=0;i<16;i++){
    const cx=random()*w,cy=h*(.31+.18*random()),r=h*(.006+random()*.022)
    disc(cx,cy,r,glow(cx,cy,r,'#f9da9977','#ffaf6c34','#ee791200'))
  }
  // Overhanging copper coping, masonry courses and the model's recessed glazing.
  const u=Math.max(unit,w/180)
  box(0,edge,w,h,vert(edge,h*.6,'#49535b','#202b36','#101621'))
  const step=u*13
  const start=(shift%step)-step
  for(let x=start;x<w+step;x+=step){
    const sy=edge+u*6.4
    box(x,sy,step*.84,h,vert(sy,h*.46,'#0d141f','#324657','#0c1725'))
    box(x+u*.8,sy+u,step*.68,h,horiz(x+u*.8,step*.68,'#ad6841','#f9bd64','#ffde9e','#e29843','#c57736'))
    box(x+u*.8,sy+u,step*.68,h,vert(sy,h*.41,'#13182411','#5e341a55','#0b1726ee'))
    box(x+u*.38,sy+u*.43,step*.77,h,vert(sy,u*9,'#000713da','#080f2120'))
    box(x+step*.41,sy,u*.52,h,'#232734')
    for(let j=0;j<3;j++){
      box(x,sy+u*(6+11*j),step*.86,u*.6,'#191d26')
      box(x,sy+u*(6+11*j),step*.86,.9,'#f6bf7644')
    }
    box(x+step*.87,sy-u*1.8,step*.14,h,horiz(x+step*.87,step*.14,'#846749','#4d4644','#312d31','#1d252c'))
  }
  box(0,edge,w,5.4*u,vert(edge,5.4*u,'#efaf67','#79533f','#332633','#785442','#2b2830','#20232b'))
  box(0,edge+1.3*u,w,u*.36,'#f4aa5b')
  box(0,edge+3.3*u,w,u*.22,'#bf8a63')
  for(let x=start;x<w+step;x+=step*.25){
    box(x,edge+1.9*u,u*.26,1.2*u,'#381f22cc')
    box(x+u*.26,edge+1.9*u,.6,1.2*u,'#efb067bb')
  }
  line([0,edge,w,edge],'#ffe8b8',Math.max(1.3,u*.24))
  box(0,0,w,h,vert(0,h,'#0208107a','#040a1200','#06111c16','#010614bd'))
  // Registration is fixed in sensor coordinates, independent of the moving target.
  const a=Math.min(w,h)*.075
  for(let i=0;i<4;i++){
    c.save();c.translate(i%2?w:0,i>=2?h:0);c.scale(i%2?-1:1,i>=2?-1:1)
    line([a,a*1.9,a,a,1.9*a,a],'#f8f6efcd',Math.min(2,w*.006));c.restore()
  }
  line([w*.09,y,w*.91,y],'#191a18ce',3.8)
  line([w*.09,y,w*.91,y],'#ffeab4',1.6,[w*.016,w*.008])
  line([w/2,y-a*.54,w/2,y+a*.54],'#fff4da',1.6)
  if(compare){
    const original=y+projection(3.125,w,field)
    line([w*.1,original,w*.9,original],'#ff846c',1.9,[w*.005,w*.005])
  }
  if(!clean && w>=340){
    const size=Math.max(11,Math.min(19,w/44))
    box(w*.09,y+size*.42,size*9.3,size*1.59,'#081526db',1.2)
    label('Reference',w*.09+size*.67,y+size*1.24,size,'#ffefc7','left')
    box(w*.1,h*.82-size,w*.8,size*2,'#081526ab',1.2)
    label('Field '+Number(field.toFixed(1))+' mm  ·  Target 300 mm away',w*.5,h*.82,size,'#f9f5ed')
  }
  c.restore()
}
