import {calc,fmt,one} from '../author'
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

export const followups:Checks={
  '04-01-mixed':({b})=>{
    const couple=b?18:12, push=b?60:40, height=b?.5:.4, shift=b?-.1:.15
    const force=-push*(height-shift), original=-push*height
    const scaled=couple*(height-shift)/height
    const pair=(a:number,c:number)=>`A = ${fmt(a)} N·m and B = ${fmt(c)} N·m`
    return one(
      `Two torque sensors move from the floor to a reference line ${Math.abs(shift)} m ${b?'below':'above'} it. Test A applies a pure couple of +${couple} N·m. Test B applies a ${push} N push to the right at a height of ${height} m above the floor. Which new readings belong in the log?`,
      pair(couple,force),[
        [pair(scaled,force),'B fits. The height of its push does not set the arm of the force pair in A. The two lines making up a couple keep their separation.','couple-origin'],
        [pair(couple,original),'A fits. The B reading here is still taken about floor level. Measure the perpendicular distance from the new reference.','force-origin'],
        [pair(scaled,original),'A couple and a single push respond differently when the sensor moves. Check which load has a nonzero resultant force.','load-systems']],
      'Compare the resultant force in A with the one in B. No applied loads move with the sensors.',
      'For B, a rightward push above the reporting point gives a clockwise moment. Measure the new vertical arm.',
      `The force pair in A still gives +${couple} N·m. In B the push now acts ${fmt(height-shift)} m above the sensor. Its moment is −${push} × ${fmt(height-shift)} = ${fmt(force)} N·m.`,
      {assumptions:'Both sensors report the applied load moment in a vertical plane. Counterclockwise is positive. The force and couple remain fixed in space.'})
  }
}
