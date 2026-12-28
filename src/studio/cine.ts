import * as T from 'three'
import {batch,bolt,box,disc,extrusion,group,mesh,print,rad,ring,tau,tube,turned,type Metals} from './parts'

/** A skeleton handle cut from a plate with lightening bores, in side elevation. */
function handle(parent:T.Group,m:Metals){
  const strap=group(parent,0,0,-17,'Cage • grip')
  strap.rotation.y=-Math.PI/2
  const profile=new T.Shape()
  profile.moveTo(-58,0);profile.lineTo(-58,12);profile.lineTo(-71,27)
  profile.quadraticCurveTo(-76,35,-69,42);profile.lineTo(-64,48)
  profile.lineTo(66,48);profile.quadraticCurveTo(72,48,72,42)
  profile.lineTo(72,32);profile.lineTo(66,26);profile.lineTo(64,0)
  profile.lineTo(52,0);profile.lineTo(52,24);profile.quadraticCurveTo(51,30,46,30)
  profile.lineTo(-44,30);profile.lineTo(-49,26);profile.lineTo(-43,16)
  profile.lineTo(-43,0);profile.closePath()
  for(let i=0;i<8;i++){
    const hole=new T.Path()
    hole.absarc(-57+16.5*i,39,5,0,tau,true)
    profile.holes.push(hole)
  }
  extrusion(strap,profile,23,m.graphite,1.35)
  for(let i=0;i<7;i++){
    disc(strap,4.8,.8,-49+16.5*i,49.33,0,m.socket,'y')
    ring(strap,5,.6,-49+16.5*i,49.6,0,m.ash,'y')
  }
  for(const x of [-51,58]){
    box(strap,29,8,43,x,0,0,m.black,1.5)
    bolt(strap,m,x,4,16,3.4,'top')
    bolt(strap,m,x,4,-16,3.4,'top')
  }
}
function body(parent:T.Group,m:Metals){
  const root=group(parent,0,0,0,'Camera • imaging block')
  box(root,126,116,147,0,64,-20,m.black,8)
  box(root,115,108,59,0,64,33,m.graphite,7)
  box(root,145,10,167,0,5,-21,m.gun,3)
  box(root,145,11,167,0,126,-21,m.graphite,2)
  box(root,107,4,158,0,133,-21,m.gun,2)
  box(root,104,4,155,0,136,-21,m.black,1.5)
  // Cage pillars and top holes.
  for(const s of [-1,1]){
    for(const z of [-98,53]){
      const x=s*65
      box(root,18,128,22,x,64,z,m.graphite,4)
      for(let j=0;j<6;j++){
        const y=19+18*j
        if(j===0||j===5)bolt(root,m,x+s*9,y,z,4.9,s<0?'left':'right',m.black)
        else {
          disc(root,5.8,1,x+s*9,y,z,m.socket,'x')
          ring(root,5.9,.65,x+s*9.3,y,z,m.gun,'x')
        }
      }
      bolt(root,m,x,131.5,z,5.2,'top',m.black)
    }
    for(let i=0;i<7;i++){
      const z=-74+18*i
      disc(root,4,.5,s*60,131.7,z,m.socket,'y')
      ring(root,4,.45,s*60,131.95,z,m.ash,'y')
    }
    box(root,8,106,119,s*62,65,-22,m.gun,4)
    box(root,5,99,114,s*66,65,-22,m.black,4)
    box(root,4,94,108,s*69,65,-22,m.graphite,4)
    for(const y of [23,107])for(const z of [-66,22])bolt(root,m,s*71,y,z,3.3,s<0?'left':'right',m.black)
    // Long heat sink, inset focus dial with concentric grooves and stop.
    box(root,2,65,47,s*72,65,-43,m.black,1)
    for(let j=0;j<13;j++)box(root,2.5,57,1.64,s*73.4,65,-64+j*3.5,m.ash,.51)
    for(const [y,z,r] of [[50,5,18],[90,7,10],[92,-48,5]]){
      disc(root,r+1.75,3,s*72,y,z,m.ash,'x')
      disc(root,r,6.2,s*75,y,z,m.black,'x')
      ring(root,r-2,.9,s*78,y,z,m.steel,'x')
      disc(root,r*.72,3,s*79,y,z,m.graphite,'x')
      ring(root,r*.47,.76,s*80.51,y,z,m.ash,'x')
      disc(root,r*.34,1,s*81,y,z,m.black,'x')
    }
    box(root,1.8,9,28,s*72,74,4,m.ash,.91)
    for(const z of [-5,3,12])disc(root,2.56,1.5,s*73.5,74,z,z===-5?m.copper:m.socket,'x')
    for(let i=0;i<3;i++)box(root,2,1.4,27,s*72,29-2.5*i,-38,m.socket,.5)
  }
  const badge=print(root,'MM  •  06',23,5,-74.2,23,0,'#ede1cb')
  badge.rotation.y=-Math.PI*.5
  // Rear heat exchanger and battery lock.
  box(root,107,106,20,0,64,-106,m.rubber,5)
  for(let i=0;i<12;i++)box(root,5.5,85,20,-44+i*8,65,-115,m.graphite,1)
  box(root,95,83,27,0,65,-129,m.black,5)
  box(root,81,66,4,0,64,-141,m.matte,3)
  for(const v of [-1,1]){
    bolt(root,m,33*v,43,-143,3,'back')
    bolt(root,m,33*v,84,-143,3,'back')
  }
  box(root,64,4,3,0,105,-140,m.ash,.6)
  tube(root,[[-49,108,-120],[-62,112,-135],[-74,91,-145],[-74,58,-136],[-65,46,-113]],2.8,m.rubber)
  // Lens flange.
  disc(root,59,13,0,64,66,m.black)
  disc(root,54,6,0,64,74,m.steel)
  ring(root,53.5,1.2,0,64,78,m.ash)
  for(let i=0;i<10;i++)bolt(root,m,54*Math.cos(i*tau/10),64+54*Math.sin(i*tau/10),77,2.3)
  disc(root,44,4,0,64,79,m.socket)
  disc(root,31,1.8,0,64,81,m.glass)
  const grip=group(root,0,140,0)
  handle(grip,m)
  for(const x of [-38,38]){
    disc(root,11,6,x,140,-42,m.graphite,'y')
    for(let i=0;i<20;i++)box(root,1.3,5,1.3,x+11*Math.cos(i*tau/20),140,-42+11*Math.sin(i*tau/20),m.ash,.42)
    bolt(root,m,x,143,-42,3.9,'top')
  }
  return batch(root)
}
function lens(parent:T.Group,m:Metals){
  const root=group(parent,0,0,0,'Prime • focus, iris & hood')
  const anodized=m.graphite
  disc(root,46,16,0,0,6,m.black)
  disc(root,51,9,0,0,13,m.gun)
  disc(root,55,72,0,0,54,anodized)
  for(const [z,length,r,ribs] of [[24,11,57,84],[49,24,60,122],[82,14,62,118]]){
    disc(root,r,length,0,0,z,m.black)
    for(const sign of [-1,1])ring(root,r-.5,1,0,0,z+sign*length/2,m.graphite)
    for(let i=0;i<ribs;i++){
      const a=i*tau/ribs
      const rib=box(root,1.9,2.8,length-.4,Math.sin(a)*r,Math.cos(a)*r,z,m.rubber)
      rib.rotation.z=-a
    }
  }
  disc(root,56.5,4,0,0,34,m.ash)
  for(let i=0;i<52;i++){
    const a=i*tau/52
    const tick=box(root,.7,.8,i%4?4:7,Math.sin(a)*55,Math.cos(a)*55,67,m.steel)
    tick.rotation.z=-a
  }
  ring(root,57.7,.9,0,0,73,m.ash)
  disc(root,62,14,0,0,97,m.graphite)
  for(let i=0;i<32;i++){
    const t=tau*i/32
    const bar=box(root,.63,.85,i%4===0?7:3,Math.sin(t)*62,Math.cos(t)*62,95,m.copper)
    bar.rotation.z=-t
  }
  for(const [i,str] of ['2.8','4','5.6','8','11','16','22'].entries()){
    const a=(i-3)*.31
    const mark=print(root,str,12,5.4,-Math.cos(a)*64.15,Math.sin(a)*64.15,111,'#fff4dd')
    mark.rotation.order='ZXY'
    mark.rotation.set(0,-Math.PI/2,-a)
  }
  // Hollow front with stepped inner reflections and multi-coating.
  turned(root,[[61,88],[63,89],[64,91],[64,115],[63.6,117],[62,118],[56,118],[55,117],[55,99],[61,88]],m.graphite)
  ring(root,61.4,.67,0,0,118.25,m.ash)
  ring(root,55,1.1,0,0,117,m.black)
  for(let i=0;i<6;i++)ring(root,50+i*.8,1.4,0,0,104+i*2.2,m.rubber)
  disc(root,52,2,0,0,104,m.socket)
  disc(root,48,1.6,0,0,105.9,m.glass)
  const lensGlass=new T.ShaderMaterial({
    vertexShader:`varying vec3 n,eye;varying vec2 p;
      void main(){n=normalize(normalMatrix*normal);p=position.xy/48.;vec4 v=modelViewMatrix*vec4(position,1.);eye=-v.xyz;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec3 n,eye;varying vec2 p;
      void main(){
        float r=length(p);
        vec3 e=normalize(eye);vec3 ref=reflect(-e,normalize(n));
        float phi=atan(p.y,p.x);
        float stops=fract((phi+.74*r)*1.61);
        vec3 col = vec3(.001,.002,.003);
        col+=vec3(.009,.012,.010)*(.64+.36*sin(r*23.0))*smoothstep(.36,.43,r);
        col+=vec3(.014,.022,.018)*stops*smoothstep(.34,.35,r)*(1.-smoothstep(.49,.5,r));
        col+=vec3(.018,.032,.024)*pow(r,2.)*(.45+.55*cos(phi+2.1));
        col+=vec3(.11,.24,.14)*exp(-abs(r-.74)*95.)*max(.0,cos(phi+1.9));
        col+=vec3(.06,.09,.10)*exp(-abs(r-.94)*85.);
        vec2 v=p+ref.xy*.37;
        col+=vec3(.016,.044,.039)*exp(-dot(v-vec2(-.26,.34),v-vec2(-.26,.34))*13.);
        col+=vec3(.011,.009,.014)*exp(-dot(v-vec2(.41,-.44),v-vec2(.41,-.44))*18.);
        col+=vec3(.16,.21,.19)*exp(-pow(abs(v.y-.58+.15*v.x),2.)*750.)*(1.-smoothstep(.05,.42,abs(v.x+.18)));
        col+=vec3(.044,.073,.062)*exp(-dot(v-vec2(-.39,.31),v-vec2(-.39,.31))*340.);
        col+=vec3(.039,.07,.05)*exp(-abs(r-.36)*110.);
        col+=vec3(.05,.06,.07)*exp(-abs(r-.56)*178.);
        col+=vec3(.035,.097,.071)*exp(-abs(r-.82)*26.)*max(0.,sin(phi+.45));
        col+=vec3(.011,.018,.014)*smoothstep(.36,.4,r);
        col*=1.-smoothstep(.93,1.,r);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  lensGlass.userData.ink=.02
  const lensSurface=new T.SphereGeometry(129,64,18,0,tau,0,Math.asin(48/129))
  lensSurface.rotateX(Math.PI*.5)
  mesh(root,lensSurface,lensGlass,0,0,-13)
  const led=new T.MeshBasicMaterial({color:'#fe412b',toneMapped:false})
  disc(root,2.1,1.4,-55,0,32,led,'x')
  return batch(root)
}
function sled(parent:T.Group,m:Metals){
  const root=group(parent,0,0,0,'Carriage • bogie')
  box(root,247,14,83,0,39,0,m.gun,3)
  box(root,112,8,76,0,49,0,m.black,2)
  disc(root,42,8,0,56,0,m.gun,'y')
  disc(root,38,5,0,62,0,m.steel,'y')
  disc(root,44,4,0,66,0,m.graphite,'y')
  for(const side of [-1,1])box(root,238,17,10,0,29,35*side,m.ash,3)
  for(const x of [-108,108]){
    // A narrow running band fits the 10 mm edge. Outer discs retain the axle.
    disc(root,24,9,x,24,0,m.rubber)
    disc(root,7,91,x,24,0,m.gun)
    for(const s of [-1,1]){
      disc(root,23,8,x,24,44*s,m.graphite)
      disc(root,20.9,2,x,24,48*s,m.steel)
      ring(root,15.6,1,x,24,49*s,m.black)
      ring(root,12.6,.7,x,24,49*s,m.gun)
      disc(root,9,4,x,24,50*s,m.gun)
      bolt(root,m,x,24,52*s,5.7,s>0?'front':'back',m.steel)
    }
    for(const z of [-23,23]){
      disc(root,4,15,x,52,z,m.steel,'y')
      disc(root,9,5,x,61,z,m.graphite,'y')
      for(let i=0;i<16;i++)box(root,1.1,4,1.1,x+9*Math.cos(i*tau/16),61,z+9*Math.sin(i*tau/16),m.ash)
    }
  }
  for(const x of [-50,50])bolt(root,m,x,30,40,4.4)
  box(root,14,12,5,0,40,40,m.fastener,1.25)
  box(root,2,8,1,0,40,43,m.white,.2)
  return batch(root)
}
export function cine(parent:T.Group,m:Metals){
  const frame=group(parent,0,0,0,'Cinema carriage')
  const gimbal=group(frame,0,0,0,'Level head • pan')
  const carriage=sled(frame,m),block=body(gimbal,m),objective=lens(gimbal,m)
  block.scale.setScalar(1.46);objective.scale.setScalar(1.46)
  const level=group(gimbal,0,0,0,'Sliding leveling plate')
  disc(level,41,18,0,59,0,m.black,'y')
  for(let i=0;i<5;i++)ring(level,40.8,.62,0,66-i*3,0,m.ash,'y')
  disc(level,44,4,0,68,0,m.graphite,'y')
  const screws=group(gimbal,0,0,0,'Shoulder screws')
  for(const x of [-24,24])for(const z of [-24,24]){
    const s=group(screws,x,0,z)
    // Captive vertical bolts at the four corner recesses of the saddle.
    bolt(s,m,0,0,0,4.3,'top',m.ash)
    disc(s,2.8,17,0,-8.5,0,m.gun,'y')
    for(let j=0;j<7;j++)ring(s,2.83,.3,0,-16+j*1.4,0,m.ash,'y')
    disc(level,3.7,.85,x,70.1,z,m.socket,'y')
    ring(level,4.1,.65,x,70.1,z,m.steel,'y')
  }
  batch(level);batch(screws)
  function update(explode:number,swivel=0,trim=15){
    level.position.y=trim
    gimbal.rotation.y=swivel*rad
    gimbal.position.y=explode*55
    carriage.position.y=explode*55
    screws.position.y=70+trim+explode*60
    block.position.set(0,70+trim+explode*134,-2)
    objective.position.set(0,70+trim+64*1.46+explode*134,80*1.46-2+explode*57)
  }
  update(0)
  return {frame,carriage,level,gimbal,block,objective,update}
}
