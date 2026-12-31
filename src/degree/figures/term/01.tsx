import {axis,circle,drawing,gray,hub,ink,label,motion,paper,path,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
function pawl(x:number,y:number){
  return <g transform={'translate('+x+' '+y+')'}>
    {path('M0 0V14L-53 36A14 14 0 0 1 -69 14L-31 -13H0Z',2,ink,wash)}
    {circle(-60,23,6)}
    {path('M0 -13V14',3,red)}
  </g>
}

export default {
  a:drawing('Sign at release and nominal pawl position',
    'Side view. The flap starts horizontal. Its stop follows a 50.0 mm radius clockwise through a nominal quarter turn to the pawl. Each feature has a separate arc tolerance of ±0.50 mm.',
    284,<>
      {path('M106 50V28 M256 57V28 M106 35H256',1.3,gray)}
      {path('M106 35l10 -3v6Z M256 35l-10 -3v6Z',1,gray,gray)}
      {note(181,25,'50.0 mm')}
      {axis(106,77,106,256)}
      {path('M256 77A150 150 0 0 1 106 227',2,motion,'none','7 5')}
      {path('M106 64L246 68L256 77L246 86L106 90Z',2,ink,wash)}
      {path('M138 77H227',1,gray)}
      {hub(106,77,18)}
      {circle(256,77,4,red,red)}
      {note(46,84,'θ = 0')}
      {path('M268 77H292',1.3)}
      {note(347,84,'stop')}
      {note(347,120,'±0.50 mm',red)}
      {path('M166 98A64 64 0 0 1 125 138',1.7,ink)}
      {path('M125 138L135 130L138 138Z',1,ink,ink)}
      {note(179,162,'π/2')}
      {pawl(106,227)}
      {path('M106 235L136 247H184',1.3)}
      {note(232,254,'pawl')}
      {note(345,254,'±0.50 mm',red)}
    </>),
  b:drawing('Coast test with the new pivot liner',
    'The pivot liner surrounds the shaft. Drag is now 0.080 N·m. An angular scale starts at the horizontal release position. The pawl is drawn back for the free run.',
    344,<>
      {path('M42 61H88L104 75',1.4,gray)}
      {note(57,46,'liner')}
      {note(266,34,'0.080 N·m',red)}
      {path('M124 84L276 88L286 97L276 106L124 110Z',2,ink,wash)}
      {path('M168 97H266',1,gray)}
      {circle(124,97,30,wash)}
      {circle(124,97,24,paper,red,5)}
      {hub(124,97,14)}
      {circle(286,97,4,red,red)}
      {path('M300 97A176 176 0 0 1 36 249.42',1.4,gray)}
      {Array.from({length:25},(_,i)=><g key={i} transform={'rotate('+5*i+' 124 97)'}>
        {path(i%3?'M294 97H300':'M289 97H300',i%3?1.2:1.9,gray)}
      </g>)}
      {note(356,105,'θ = 0')}
      {path('M245 133A126 126 0 0 1 197 200',2,motion,'none','6 4')}
      {path('M197 200L203 188L210 196Z',1,motion,motion)}
      {pawl(114,296)}
      {path('M126 296H181',1.3)}
      {note(259,303,'pawl out')}
    </>),
} satisfies PairDrawings
