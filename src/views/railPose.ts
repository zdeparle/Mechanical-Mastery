import type {RailView} from '../studio/rail'
/** The first exposure and every later frame use the same lens and set. */
export const centerPose=(x:number,edge:boolean,flip:boolean,mag:number,ghost:boolean)=>({
  style:'night',profile:true,position:x,edge,flip,azimuth:0,elevation:4,
  magnification:mag,neutral:false,ghost,zoom:.97
} satisfies RailView)
