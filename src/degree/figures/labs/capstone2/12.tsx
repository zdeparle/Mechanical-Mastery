import {drawing,ink,gray,paper,red,path,rect,label} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("Two checks on one filed drawing",
  "A single facsimile carries twelve revision details and a file identifier. One audit checks legibility at the twelve marks. The other compares the filed link with the drawing identifier. Both checks belong to one job.",240,<>
    {label(123,31,'drawing',ink,'middle',18)}
    {rect(19,53,207,138,paper)}
    {rect(27,61,191,122,paper,gray)}
    {path('M28 160 H217 M94 160 V183 M51 160 V183 M28 171 H94',1.05,gray)}
    {label(155,178,'identifier',ink)}
    {Array.from({length:12},(_,i)=>{
      const x=47+50*(i%4),y=79+31*Math.floor(i/4)
      return <g key={i}>
        {path('M'+(x-9)+' '+(y+7)+' l9 -16 9 16 Z',1.4,red)}
        {path('M'+(x-2)+' '+(y+2)+' h4',1.2,red)}
      </g>
    })}
    {path('M209 79 H274 M215 173 H274',1.2,gray)}
    {tip(274,79,0,gray)}{tip(274,173,0,gray)}
    {label(341,69,'12 marks',ink,'middle',17)}
    {label(341,91,'readable?',ink)}
    {label(341,160,'right file',ink)}
    {label(341,183,'link?',ink)}
    {label(210,222,'one job · two audit checks',ink,'middle',17)}
  </>)
