import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '04-01-exit':({b})=>{
    const mm=b?185:120,force=b?120:90
    const moment=(b?-1:1)*force*mm/1000
    return calc(
      `Two horizontal jets act on a flat test plate along lines ${mm} mm apart vertically. The upper jet exerts ${force} N to the ${b?'right':'left'}, the lower jet ${force} N to the ${b?'left':'right'}. Find their signed net moment about a mark on the lower force line.`,
      'N·m',moment,[
        [0,'The jets cancel as a net force. Their lines of action differ, so check the moment of the upper jet about the mark.','couple'],
        [-moment,'Trace the rotation caused by the upper force about the mark. Counterclockwise is positive.','sign'],
        [2*moment,'The full spacing is the arm of the upper force about the lower line. The lower jet has no arm about that mark.','couple']],
      'Begin with the force whose line contains the reference mark.',
      'Use the vertical spacing in meters as the arm of the upper jet. Determine its rotation sense before multiplying.',
      `The lower jet contributes zero moment about the mark. The upper jet acts ${b?'clockwise':'counterclockwise'} through an arm of ${mm/1000} m. The signed total is ${fmt(moment)} N·m. The net force vanishes, so the couple has this value about any point.`,
      {label:'Net couple'})
  },
} satisfies Checks
