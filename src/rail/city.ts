import {type Ctx, paint, rng} from './paint'

/** Layered hand-drawn paper city. All lights use a seeded window schedule. */
export function city(c:Ctx,w:number,h:number,throughLens=false,offset=0,pan=0){
  const {vert,horiz,glow,box,disc,poly,line}=paint(c)
  const r=rng(363)
  const k=throughLens?Math.min(w/670,h/350):Math.min(w/1120,h/460)
  c.save()
  c.scale(k,k)
  const W=w/k,H=h/k
  const base=throughLens?H*.84:H*.92
  const roofline=throughLens?H*.4:base-145
  box(0,0,W,H,vert(0,H,'#0e1b24','#1b3240','#355467','#a87659'))
  const cx=W*.72
  disc(cx,base-15,Math.max(W*.65,550),glow(cx,base-15,Math.max(W*.65,550),'#feb36eae','#ed9a5b1a','#23394a00'))
  for(let i=0;i<145;i++){
    const x=r()*W, y=r()*base, a=r()
    disc(x,y,a*.9+.2,'rgba(216,240,249,'+(a*.35)+')')
  }
  for(let i=0;i<12;i++){
    const x=r()*W,y=base-50-r()*170
    box(x-100,y,240,r()*6+.3,horiz(x-100,240,'#fcc49d00','#e2bfa215','#fcc49d00'))
  }
  c.translate(0,offset/k)
  for(let j=0;j<2;j++){
    const pts=[-10,H+200]
    for(let x=-10;x<W+40;x+=18){
      pts.push(x,roofline+Math.sin(x/54)*11+Math.sin(x/144)*22-r()*13+j*30+30)
    }
    poly([...pts,W+50,H+200],j?'#2e424c':'#485965ae')
  }
  const light=['#e7a669','#f6d9a0','#f9c490','#edf2cd','#88aab1','#a4cabc']
  function building(x:number,y:number,w:number,layer:number,feature=0){
    const depth=w*(feature?.3:.19),high=base-y+1
    const side=['#435661','#304856','#203744','#192d36'][layer]
    const face=['#56676a','#405560','#2a4451','#1d3640'][layer]
    const top=['#948774','#857d71','#75828a','#637078'][layer]
    box(x,y,w,high,vert(y,high,face,side))
    poly([x+w,y,x+w+depth,y-4,x+w+depth,base+1,x+w,base+1],vert(y,high,side,'#10222c'))
    poly([x,y,x+depth,y-4,x+w+depth,y-4,x+w,y],top)
    if(feature===1){
      box(x+w*.19,y-10,w*.6,10,face)
      box(x+w*.3,y-17,w*.37,8,side)
      line([x+w*.48,y-16,x+w*.48,y-42],side,1.6)
      disc(x+w*.48,y-42,1.3,'#ff9263')
      disc(x+w*.48,y-42,8,glow(x+w*.48,y-42,8,'#ff815888','#ff815800'))
    } else if(feature===2) {
      const shaft=w*.7
      box(x+w*.1,y-20,shaft,20,side)
      for(let i=0;i<6;i++) box(x+w*.13+shaft*i/6,y-18,1.8,14,top)
      box(x+w*.1,y-24,shaft,4,face)
    } else if(r()<.5){
      box(x+depth,y-8,w*.32,8,face)
      if(r()>.5)line([x+w*.5,y-7,x+w*.5,y-17],side,.9)
    }
    if(layer===0){
      for(let i=0;i<3;i++) box(x+2,y+6+i*7,w*.3,1.5,r()>.5?'#dbbc8f99':'#35495366')
      return
    }
    const columns=Math.max(2,Math.floor(w/(layer===3?8:6)))
    const rhythm=w/(columns+1),dy=layer===3?11:7
    const glass=r()>.56
    for(let j=0;j<(high-7)/dy;j++){
      const lineY=y+5+j*dy
      const strong=r()>.84
      if(glass)box(x+1,lineY,w-2,dy*.54,strong?'#b9b5a473':'#122c3799')
      for(let i=0;i<columns;i++){
        const lit=r()<(strong?.69:.29)
        const x0=x+rhythm*(.7+i)
        if(lit||!glass){
          c.globalAlpha=(lit?r()*.55+.36:.6)*(layer===1?.55:1)
          box(x0,lineY,rhythm*(glass?.88:.6),dy*(glass?.36:.46),lit?light[Math.floor(r()*light.length)]:'#102533')
          c.globalAlpha=1
        }
      }
      if(r()<.34)box(x+w+depth*.3,lineY-2,depth*.5,dy*.35,r()>.45?'#d5a976bb':'#4c666e')
    }
    line([x+.5,y,x+.5,base],top+'aa',.8)
    if(feature)line([x+w-.8,y,x+w-.8,base],'#a9d4d854',2)
  }
  c.save()
  c.translate(pan*.25,0)
  for(let x=-130;x<W+130;){
    const w=8+r()*29
    building(x,base-27-r()*87,w,0)
    x+=w*.85
  }
  c.restore()
  c.save()
  c.translate(pan*.6,0)
  for(let x=-150;x<W+140;){
    const bw=12+r()*36
    const ht=23+r()*70+37*Math.pow(Math.cos(x*.009),2)
    building(x,base-ht,bw,1,r()>.7?1:0)
    x+=bw*(.9+r()*.55)
  }
  c.restore()
  c.save()
  c.translate(pan,0)
  for(const [p,dy,b,f] of [[.056,8,45,1],[.19,33,47,2],[.246,-5,28,1],[.29,20,27,0],[.63,32,54,2],[.719,7,35,1],[.8,40,44,0],[.94,-4,29,1]]){
    building(W*p,roofline+dy,b,2,f)
  }
  for(let x=-130;x<W+111;){
    const bw=17+r()*40,ht=25+r()*55
    building(x,base-ht,bw,2)
    x+=bw*(1+r()*.55)
  }
  if(throughLens){
    const mx=W/2-42
    building(mx,roofline,70,3)
    box(mx-3,roofline-1,81,3,'#f0cd99')
    line([mx,roofline+5,mx+70,roofline+5],'#9cbac3',1.4)
    for(let i=0;i<5;i++)box(mx+6+i*14,roofline+10,2,base-roofline-10,'#435561')
  }
  c.restore()
  box(0,base-3,W,H+120,vert(base,H*.27,'#203745','#0b1a23','#101e25'))
  for(let i=0;i<240;i++){
    const x=r()*W, y=base+r()*65
    box(x,y,r()*14,.4+r(),r()>.8?'#fcc89155':'#508b9c55')
  }
  // Twin cable spans and a line of streetlights along the waterfront.
  const x0=W*.335 + pan, x1=W*.61 + pan, deck=base-23
  for(const x of [x0,x1]){
    poly([x-5,base,x-3,deck-74,x+3,deck-74,x+6,base],'#122936','#6e7880',.8)
    box(x-5,deck-76,10,6,'#263d47')
    disc(x,deck-76,1.7,'#ffb277')
  }
  for(const [start,end,dy] of [[x0-(x1-x0),x0,86],[x0,x1,59],[x1,x1+(x1-x0),86]]){
    const cord:number[]=[]
    for(let i=0;i<=32;i++){
      let u=i/32,x=start+u*(end-start),y=deck-70+dy*(4*u*(1-u))
      cord.push(x,y)
      if(i%2===1 && y<deck)line([x,y,x,deck],'#172e3a',1)
    }
    line(cord,'#10242d',2.8);line(cord,'#d3bb9580',.8)
  }
  box(0,deck,W,6,'#11202d')
  for(let x=15;x<W;x+=27){
    line([x,deck,x,deck-5],'#121d23',1)
    disc(x,deck-5,1.2,'#f7d497')
    disc(x,deck-5,6,glow(x,deck-5,6,'#fdab5555','#fdab5500'))
    if(r()<.3)box(x,deck,6,1,'#ff9a64')
  }
  if(!throughLens){
    for(const [from,to] of [[-40,.3*W],[.7*W,W+40]])for(let x=from;x<to;x+=38+r()*24)building(x,base-r()*35,45,3)
  }
  c.restore()
  c.save();c.scale(k,k)
  box(0,0,W,H,horiz(0,W,'#08172070','#0f202800','#0f202800','#08172070'))
  box(0,H*.8,W,H*.2,vert(H*.8,H*.2,'#0e1a2000','#0b172090'))
  c.restore()
}
