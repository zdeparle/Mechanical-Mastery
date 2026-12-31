import {arrow,axis,circle,drawing,gray,hatch,ink,label,motion,paper,path,rect,red,wash,type Drawing} from '../../Ink'

// Pitch circles only. No assumed pressure angle, roller radius or dwell profile.
function pitch(x:number,r:number,N:number){
  return <g>
    {circle(x,109,r,paper,gray,1)}
    {path(Array.from({length:N},(_,i)=>{
      const a=2*Math.PI*i/N,c=Math.cos(a),s=Math.sin(a)
      return 'M'+(x+(r-4)*c)+' '+(109+(r-4)*s)+'l'+4*c+' '+4*s
    }).join(' '),1,gray)}
    {circle(x,109,r-5,wash,ink,1.4)}
  </g>
}
export default {
  main:drawing('Geared cam and follower',
    'The 20-tooth pinion meshes externally with a 60-tooth gear. The gear and cam share a shaft. The translating follower moves horizontally on a line through that shaft. The return unit exerts 76 N inward. The cam outline is schematic. Pitch radii are in the tooth-count ratio.',233,<>
      {pitch(57,22,20)}{pitch(145,66,60)}
      {path('M134 69 C164 62 179 85 222 94 Q237 96 237 109 Q237 122 222 124 C179 133 164 156 134 149 A42 42 0 0 1 134 69 Z',1.75,ink,paper)}
      {rect(237,102,138,14,wash)}
      {hatch(279,90,44,12)}
      {hatch(279,116,44,12)}
      {axis(22,109,401,109)}
      {axis(57,76,57,141)}
      {axis(145,36,145,182)}
      {circle(57,109,6)}
      {circle(145,109,11)}
      {path('M141 109H149 M145 105V113 M54 109H60 M57 106V112',1.1)}
      {label(48,46,'20 teeth')}
      {label(48,68,'720 rpm')}
      {label(145,27,'60 teeth')}
      {label(175,101,'Cam')}
      {label(320,27,'Outward',motion)}
      {arrow(262,43,373,43,motion)}
      {label(312,69,'Follower')}
      {arrow(378,153,266,153,red)}
      {label(323,176,'76 N return',red)}
      {label(146,207,'Pitch circles')}
    </>)
} satisfies {main:Drawing}
