import {axis,circle,drawing,gray,ink,label,motion,paper,path,rect,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Cords on two drum radii',
    'View along the fixed axle. Cord A on the right is tangent to the 0.160 m step and carries 4.80 kg. Cord B runs in front of the larger step on the left, tangent to the 0.100 m step, and carries 7.00 kg. Positive rotation is counterclockwise.',253,<>
      {circle(200,90,72,wash)}
      {circle(200,90,66,paper,gray,1)}
      {circle(200,90,45,wash)}
      {circle(200,90,39,paper,gray,1)}
      {axis(117,90,283,90)}
      {axis(200,9,200,173)}
      {path('M200 90 L149.09 39.09 M200 90 L231.82 58.18',1.3)}
      {path('M149.09 39.09l9 4 -5 5z M231.82 58.18l-9 4 5 5z',1,ink,ink)}
      {path('M145 35H61 M235 55L255 35H365',1,gray)}
      {label(99,27,'0.160 m')}{label(322,27,'0.100 m')}
      {circle(200,90,15,wash)}
       {circle(200,90,11,paper)}
      {path('M189 90 L200 79 M190 95 L205 80 M193 98 L208 83 M199 101 L211 89',1,gray)}
      {path('M102 66 A101 101 0 0 0 122 154',2,motion,'none','6 4')}
      {path('M112 150 L122 154 L120 143',2,motion)}
      {label(84,113,'+',motion)}
      {path('M155 104 V183',5,paper)}
      {path('M155 90 V183 M272 90 V183',2.5)}
      {[155,272].map((x,i)=><g key={x}>
        {path('M'+(x-9)+' 189 q9 -12 18 0',1.7)}
        {rect(x-32,189,64,27,wash,ink,2)}
        {label(x,208,i?'A':'B')}
        {label(x,237,i?'4.80 kg':'7.00 kg')}
      </g>)}
    </>)
} satisfies {main:Drawing}
