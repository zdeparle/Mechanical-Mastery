import stills from './centerShots.json'
import {centerPose} from './railPose'

/** Never stretch a stock view to cover a different physical setup. The
 * only tolerance is for layout boxes rounded to whole device pixels. */
export function firstExposure(width:number,height:number,position:number,edge:boolean,flip:boolean,mag:number,ghost:boolean){
  if(position!==.5||width<=0||height<=0)return
  const pose=centerPose(position,edge,flip,mag,ghost)
  return stills.find(s=>{
    const p=s.pose
    return Math.abs(height-width*s.height/s.width)<=1.1&&p.style===pose.style&&
      p.profile===pose.profile&&p.zoom===pose.zoom&&p.azimuth===pose.azimuth&&
      p.elevation===pose.elevation&&p.position===pose.position&&p.edge===pose.edge&&
      p.neutral===pose.neutral&&p.flip===pose.flip&&p.magnification===pose.magnification&&p.ghost===pose.ghost
  })
}
