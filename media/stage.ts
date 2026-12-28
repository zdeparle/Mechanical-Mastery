import type { Pen } from './art/pen'
import { mix, smooth, W, H } from './art/pen'

/** A studio cut fully specifies the live lab pose that generated the picture.
 * End holds use an identical pose key and therefore only render once. */
export interface Pose {
  style: 'paper'|'night'
  edge: boolean
  position: number
  azimuth: number
  elevation: number
  zoom: number
  magnification: number
  offsetX: number
  offsetY: number
  arrows: boolean
  lift: number
  rotation: number
  unloaded: boolean
  width?: number
  height?: number
  profile: boolean
  swivel: number
  neutral: boolean
}
const flat:Pose = {
  style:'paper',edge:false,position:.5,profile:true,swivel:90,neutral:false,azimuth:0,elevation:5,zoom:.93,magnification:10,
  offsetX:0,offsetY:0,arrows:false,lift:0,rotation:0,unloaded:false,
}

export function probePosition(t:number){
  return 1-2*smooth(t,48.16,50.75)+smooth(t,50.98,53.23)
}
export function travel(t:number,begin:number,end:number){
  return mix(0,.5,smooth(t,begin,end))
}

/** Editorial cuts follow motion rather than moving a frozen studio picture. */
export function cameraPose(t:number):Pose|undefined {
  if (t<2.86){
    // The answer-free drawing is true scale. Turn the camera to face the set
    // before making the sideways pass. Both wheels stay on the rail.
    const pan=smooth(t,.02,1.85)
    return {...flat,offsetX:.161,offsetY:.023,zoom:.645,position:mix(.5,0,pan),swivel:90*(1-pan),magnification:1}
  }
  if (t>=6.92 && t<10) {
    return {...flat,style:'night',swivel:90*smooth(t,7.21,9.6),offsetY:-.03,zoom:.935}
  }
  if(t>=10&&t<17.56){
    return {...flat,style:'night',position:travel(t,10,14.47),offsetY:-.026,zoom:mix(.836,.935,smooth(t,10.6,14.47))}
  }
  if(t>=21.29&&t<25)return {...flat,offsetY:-.026,zoom:.935}
  if(t>=25&&t<31.9){
    const lift=smooth(t,26.1,27.7)-smooth(t,29.42,30.64)
    const turn=smooth(t,27.94,29.39)
    const pan=smooth(t,30.73,31.88)
    return {...flat,edge:turn===1,rotation:Math.PI*.5*turn,lift,offsetY:-.026+.04*lift,zoom:.935-.08*lift,swivel:90*(1-pan),position:mix(.5,0,pan)}
  }
  if(t>=45&&t<57){
    return {...flat,rotation:Math.PI*.5,edge:true,offsetX:-.242,offsetY:-.013,zoom:.486}
  }
  if(t>=121.4&&t<125)return {...flat,offsetX:.155,offsetY:-.03,zoom:.663,width:400/24,height:24}
}

export type Anchor = readonly [number,number]
export interface Anchors {
  rollers: [Anchor,Anchor][]
  wheel: Anchor
  cut: Anchor
}
export interface StudioStill {
  anchors: Anchors
  draw:(pen:Pen)=>void
}
export function asStill(image:CanvasImageSource,anchors:Anchors):StudioStill {
  return {anchors,draw(c){c.drawImage(image,0,0,W,H)}}
}
