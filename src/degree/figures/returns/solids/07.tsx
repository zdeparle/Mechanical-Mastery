import {drawing,axis,circle,label,path,rect,span,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Fasteners along one joint",
    "Two rows lie along a shared interface. The 25 mm pitch is measured along each row. Alignment between rows is illustrative.",201,<>
    {rect(38,54,344,93)}
    {[77,124].map(y=><g key={y}>
      {axis(43,y,376,y)}
      {[66,138,210,282,354].map(x=><g key={x}>{circle(x,y,8)}{path(`M${x-4} ${y}h8M${x} ${y-4}v8`,1)}</g>)}
    </g>)}
    {span(138,210,30,62,'25 mm')}{label(213,181,'whole joint 180 N/mm')}
  </>)
} satisfies PairDrawings
