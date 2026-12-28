import {paint, rng} from '../rail/paint'

/** Original scenic flat. The same silhouette and window plan appear on the
 * title page, in the studio and in the handoff from the moving picture. */
export function dusk(c:CanvasRenderingContext2D,w:number,h:number){
  const {box,line,disc,poly,glow,horiz,vert}=paint(c)
  const rnd=rng(6118),sat=(v:number)=>Math.max(0,Math.min(1,v)),pale=['#ffb370','#ff923c','#fff8d3','#ffda97','#91bcdf','#a0bdcd']
  const noise=Float32Array.from({length:65536},()=>rnd())
  const lerp=(x:number,y:number,u:number)=>x+u*(y-x)
  const s=(x:number)=>x*x*(3-2*x)
  const at=(x:number,y:number)=>noise[(x&255)+((y&255)<<8)]
  function perlin(x:number,y:number){
    let u=Math.floor(x),v=Math.floor(y),a=s(x-u),b=s(y-v)
    return lerp(lerp(at(u,v),at(u+1,v),a),lerp(at(u,v+1),at(u+1,v+1),a),b)
  }
  function field(x:number,y:number){
    let sum=0,weight=.51
    for(let i=0;i<7;i++){
      sum+=weight*perlin(x,y)
      const dx=x*1.84+y*.86
      y=y*1.84-x*.86+8.37;x=dx;weight*=.50
    }
    return sum
  }
  const sky=document.createElement('canvas')
  sky.width=1200;sky.height=363
  const a=sky.getContext('2d')!,d=a.createImageData(1200,363)
  const base=344
  for(let y=0;y<363;y++)for(let x=0;x<1200;x++){
    const u=x/1200,v=y/base
    const wind=field(x*.004+5,y*.009+7)
    const cloud=field((x+wind*55)*.009,(y+wind*30)*.047)
    const band=Math.exp(-Math.pow((v-.66+.055*u+.035*(cloud-.45))/.115,2))
    const day=sat(v*.97+.3*wind-.14),tone=(cloud-.5)*.55+(wind-.5)*.9
    const glow=band*(.58+.78*cloud)*(.88+.12*Math.cos(8*u))
    const grain=rnd()*4-2
    const i=(y*1200+x)*4
    d.data[i]=16+day*83+tone*56+glow*149+grain
    d.data[i+1]=43+day*65+tone*78+glow*45+grain
    d.data[i+2]=71+day*77+tone*93+glow*6+grain
    d.data[i+3]=255
  }
  a.putImageData(d,0,0)
  c.save()
  c.scale(w/1200,h/520)
  c.drawImage(sky,0,0)
  for(let j=0;j<4;j++){
    const points=[-2,base+3]
    for(let x=-2;x<=1202;x+=2){
      const y=264+j*16+(field(x*.015,2.3+j*8)-.5)*76+7*Math.cos(x*.022+j)
      points.push(x,y)
    }
    poly([...points,1202,base+2],['#425174','#314866','#243e5b','#142d49'][j])
  }
  function tower(x:number,width:number,ht:number,j:number,main=false){
    const top=base-ht
    const col=['#334968','#1e3651','#122941','#0c1c31'][j],edge=['#454e6c','#384867','#1c3356','#13283f'][j]
    box(x,top,width,ht,vert(top,ht,col,edge,col))
    box(x+width*.76,top,width*.24,ht,'#08182d74')
    line([x,top+ht,x,top,x+width*.7,top],'#edab932a',.88)
    const pitch=2.7+j*.7
    for(let y=top+3;y<base-1;y+=pitch){
      const office=rnd()>.78, dark=rnd()>.70
      for(let k=2;k<width-1;k+=3.2){
        if(dark||rnd()<(office?.28:.77))continue
        c.globalAlpha=.28+.72*rnd()
        box(x+k,y,1.28+rnd()*.81,1+rnd()*.82,pale[Math.floor(rnd()*6)])
      }
    }
    c.globalAlpha=1
    if(main||rnd()>.73){
      const u=width*.22
      box(x+u,top-6,width-2*u,6,col)
      const cx=x+width*.5,high=main?52:14*rnd()
      if(main){
        box(cx-5,top-22,10,18,col)
        for(let i=1;i<=7;i++)box(cx-2,top-i*3,1.7,2,'#ffd399')
        line([cx,top-44,cx,top-17],col,2.8)
        line([x+2,top+11,x+2,top+40],'#ffdb82',1.45)
      }
      line([cx,top,cx,top-high],'#172137',1.1)
      disc(cx,top-high,main?1.65:.8,'#ff9c69')
      disc(cx,top-high,main?8:4,glow(cx,top-high,8,'#ff884da2','#ff994500'))
    }
  }
  for(let i=0;i<2;i++){
    for(let x=-8;x<1200;){
      const w=5+rnd()*14
      const ht=11+rnd()*(i?48:36)+21*(1+Math.sin(x*.028))
      tower(x,w,ht,i)
      x+=w*(.9+rnd()*.47)
    }
  }
  for(const [x,width,ht] of [[100,18,90],[137,19,119],[182,14,96],[388,25,116],[650,21,122],[719,17,112],[786,16,127],[812,28,99],[866,14,139],[889,19,121],[946,20,151],[982,20,141],[1021,27,203],[1069,17,111],[1102,23,97],[1137,24,132],[1187,19,97]]){
    tower(x,width,ht,2,x===1021)
  }
  for(let x=-3;x<1200;){
    const wid=4+rnd()*22
    tower(x,wid,9+rnd()**2*66,3)
    x+=wid+rnd()*6
  }
  box(0,base-7,1200,9,'#142137')
  box(0,base,1200,180,vert(base,180,'#21354f','#17334e','#122a48','#0b1e3a'))
  for(let i=0;i<5500;i++){
    const x=rnd()*1200,y=base+rnd()*180
    box(x,y,rnd()*25,1.1,rnd()>.28?'#5877a730':'#0410286b')
  }
  for(let i=0;i<487;i++){
    const x=rnd()*1200,y=base-1-rnd()**2*15,rad=.4+rnd()**3*2.73
    const bright=rad>2.2
    const k=rad*5
    disc(x,y,k,glow(x,y,k,'#ffaf5a87','#ff771e33','#fa8c3700'))
    disc(x,y,rad,bright?'#fffbd6':pale[Math.floor(rnd()*6)])
    if(bright)line([x-5,y,x+5,y],'#ffd99285',.6)
    const extent=bright&&rnd()>.68?180:21+rnd()*65
    for(let j=0;j<(bright?170:9);j++){
      const distance=rnd()**1.33*extent,dx=rnd()+rnd()+rnd()-1.5
      const width=(1+distance*.035)*(.3+rnd())
      c.globalAlpha=(1-distance/extent)*rnd()*.79
      box(x+dx*(2+distance*.095)-width/2,base+distance,width,.3+rnd()*1.45,bright?'#ffb766':'#ffbb7f')
    }
    c.globalAlpha=1
  }
  box(0,0,1200,520,horiz(0,1200,'#071d3325','#071d3300','#071d3322'))
  c.restore()
}
