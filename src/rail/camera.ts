import {type Ctx, paint, pi} from './paint'

export function screw(c:Ctx,x:number,y:number,r:number) {
  const {vert,disc,line}=paint(c)
  disc(x,y+.7,r+.5,'#081017','#5c6c72',.55)
  disc(x,y,r,vert(y-r,r*2,'#fcf5df','#a5aeb1','#51616b'))
  disc(x,y,r*.61,'#192731')
  line([x-r*.38,y+r*.4,x+r*.38,y-r*.4],'#0a1215',.8)
}

/** Camera datum (0,0) is the wheel contact on the top surface. */
export function camera(c:Ctx,scale:number=1,ghost=false){
  c.save()
  c.scale(scale,scale)
  const {vert,horiz,glow,box,disc,poly,line,label}=paint(c)
  const metal=(y:number,h:number)=>vert(y,h,'#b9cad1','#fdf4df','#8a9da7','#394957','#637683')
  if(ghost){
    c.strokeStyle='#e0eaf28c';c.lineWidth=1.4;c.setLineDash([6,5])
    c.beginPath();c.roundRect(-84,-139,128,99,12);c.roundRect(46,-121,90,74,7);c.roundRect(-85,-29,170,27,6);c.stroke()
    c.restore();return
  }
  // Undercarriage with three running wheels and a bolted sliding plate.
  box(-91,-3,182,3,'#1e273075',1)
  for(const x of [-60,0,60]){
    disc(x+4,-10,10,'#0b1921')
    disc(x,-10,9.8,metal(-20,20),'#051015',1.5)
    disc(x,-10,7,'#293843','#e9f1e3',.7)
    screw(c,x,-10,4)
  }
  box(-86,-29,177,12,'#0f1c23',3)
  poly([-87,-27,-76,-35,92,-35,82,-27],metal(-35,10),'#151f27')
  poly([82,-27,92,-35,92,-20,82,-11],'#354853','#0b1920')
  box(-87,-28,170,17,vert(-28,17,'#f7edda','#aab6b8','#677884','#394c5b'),2,'#101e26',1.5)
  line([-85,-25,82,-25],'#f6f0da',1.4)
  box(-84,-21,163,2,'#253948')
  for(const x of [-75,-45,45,75])screw(c,x,-20,3.3)
  box(-29,-26,58,12,'#1c2c36',1)
  box(-25,-23,49,3,'#ff8048',1)
  for(let j=0;j<9;j++)line([-18+j*4.4,-19,-18+j*4.4,-16],'#849395',.8)
  box(-67,-43,126,10,metal(-43,12),2,'#10202a')
  box(-61,-47,106,9,'#172331',2)
  box(28,-51,41,14,'#112230',3)
  // Folded handle and knurled dial.
  box(-59,-168,83,34,'#0c1820',7,'#7b8b90')
  box(-48,-159,57,21,'#314957',3)
  box(-58,-168,79,5,metal(-168,6),2)
  for(let x=-43;x<8;x+=4)box(x,-166,2,6,'#17232d')
  box(-69,-145,25,10,'#172630',2,'#5c757f')
  box(-68,-150,21,5,'#fa8151',2)
  box(16,-146,24,9,'#0b151c',1,'#6b8086')
  for(let x=18;x<39;x+=3)box(x,-145,1,6,'#627986')
  // Battery pack, side socket and braided cable.
  c.beginPath();c.moveTo(-65,-127);c.bezierCurveTo(-142,-156,-103,-77,-80,-76)
  c.strokeStyle='#0a1822';c.lineWidth=5;c.stroke()
  c.strokeStyle='#63818b';c.lineWidth=.8;c.stroke()
  box(-101,-122,30,68,'#0d1b26',5,'#637986')
  box(-104,-116,24,56,vert(-116,56,'#435762','#263540','#15212c'),4,'#0b171c')
  for(let x=-101;x<-90;x+=3)box(x,-109,1.2,43,'#0d1a24')
  box(-98,-118,7,2,'#69dfc0')
  // Enamel outer case. Warm key light from the left.
  box(-84,-139,129,98,vert(-139,98,'#fff4da','#e4e3d7','#bdc4bd','#798c96'),9,'#0a1922',2)
  poly([35,-137,48,-143,61,-134,61,-54,40,-42,40,-128],horiz(38,24,'#76878e','#374b56'))
  line([-77,-136,36,-136,44,-130],'#fff9e6',2)
  box(-80,-131,114,84,vert(-131,84,'#ff9b60','#ef6431','#c14c23'),5,'#fbf2df',1.4)
  box(-73,-124,86,70,vert(-124,70,'#3b4b50','#17242d','#1f2e37'),5,'#943e23',1.5)
  line([-68,-122,7,-122],'#75888a',1)
  box(-68,-118,76,58,'#13212c',3,'#09151c')
  box(-63,-112,65,27,'#24333a',2,'#4b6065')
  label('M / 01',-32,-99,13,'#ece7d4','center',700)
  for(let x=-61;x<0;x+=5)box(x,-79,2.7,14,'#091419',.9,'#384951',.6)
  for(const x of [-76,27])for(const y of [-128,-51])screw(c,x,y,2.4)
  disc(21,-111,3.7,'#6b2816','#ffb56c')
  disc(21,-111,2.6,'#fff4ba')
  disc(21,-111,11,glow(21,-111,11,'#ffb04780','#ffb04700'))
  box(-90,-96,9,23,metal(-96,24),2)
  screw(c,-86,-89,2.8);screw(c,-86,-80,2.8)
  // Offset elliptical lens barrel, ribbed focus ring and aperture blades.
  const cy=-87
  function barrel(start:number,end:number,r:number,colors:string[],ribs=0){
    const fill=vert(cy-r,2*r,...colors)
    disc(start,cy,r,fill,'#08141b',1.6,.49)
    box(start,cy-r,end-start,2*r,fill)
    if(ribs)for(let i=0;i<ribs;i++){
      const x=start+(i+.5)*(end-start)/ribs
      // Each rib has an elliptical silhouette in projection.
      c.beginPath();c.ellipse(x,cy,(r-1)*.49,r-1,0,pi*.5,pi*1.5)
      c.strokeStyle=i%2?'#06131bc7':'#e3ecf539';c.lineWidth=.96;c.stroke()
    }
    disc(end,cy,r,fill,'#101b21',1.1,.49)
  }
  const black=['#172b37','#53646a','#233542','#0b1722','#030d13','#1f303a']
  const silver=['#e4ebdf','#9aadb2','#4b6570','#293846','#79868b']
  barrel(52,58,38,silver)
  barrel(61,81,35,black,15)
  barrel(82,88,36,['#ffd49e','#ff9154','#f6602b','#ab3517','#79371f'])
  barrel(89,110,38,black,13)
  barrel(111,117,40,silver)
  barrel(117,131,42,black,4)
  disc(131,cy,41,'#18232b','#6f868e',1,.49)
  disc(131,cy,36,'#050d16','#0a141c',2,.49)
  disc(131,cy,32,'#193440','#7e8f8c',1,.49)
  c.save();c.translate(131,cy);c.scale(.49,1)
  disc(0,0,29,glow(10,-10,40,'#528687','#192634','#081320','#184151'))
  for(let i=0;i<8;i++){
    c.rotate(pi/4)
    poly([-5,-12,10,-10,21,-14,10,-25,-2,-24],'#729fa724','#82b3b837',.6)
  }
  disc(0,0,16,'#051220','#79c4c5',1)
  disc(2,0,10,glow(4,1,12,'#367b8c','#060f21','#081326'))
  disc(-8,-14,6,'#bdfff7aa');disc(1,-10,3,'#fdf9e7')
  c.beginPath();c.arc(0,0,24,.4,1.6);c.strokeStyle='#60cbbc';c.lineWidth=2;c.stroke()
  c.restore()
  c.restore()
}
