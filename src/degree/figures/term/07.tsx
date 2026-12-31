import {arrow,circle,drawing,gray,hatch,ink,label,paper,path,rect,red,wash,type PairDrawings} from '../Ink'

const note=(x:number,y:number,s:string,color=ink)=>label(x,y,s,color,'middle',22)
export default {
  a:drawing('Axial frame in its unloaded position',
    'Node 0 is fixed. The first element connects nodes 0 and 1 with stiffness 300 N/mm. The second connects 1 and 2 with 600 N/mm. A 60 N load acts at node 2 toward the partition. The unloaded gap is enlarged.',
    267,<>
      {note(312,29,'partition')}
      {path('M381 22H391V47',1.4)}
      {path('M391 47V256',1.5,gray,'none','8 4')}
      {hatch(17,104,21,52)}
      {rect(38,121,116,18)}
      {rect(154,121,116,18)}
      {note(96,86,'300 N/mm')}
      {note(212,86,'600 N/mm')}
      {arrow(270,130,372,130)}
      {note(328,106,'60 N',red)}
      {[38,154,270].map((x,i)=><g key={x}>
        {circle(x,130,6,paper)}
        {note(x,184,String(i))}
      </g>)}
      {path('M270 195V244 M270 237H391',1.3,gray)}
      {path('M270 237l10 -3v6Z M391 237l-10 -3v6Z',1,gray,gray)}
      {note(331,225,'1.000 mm')}
    </>),
  b:drawing('Independent gauge on the loan unit',
    'One possible fixture for the loaded trial with the timing fix. A gauge on a fixed support observes the shutter edge independently of the moving frame. The recorded closure is 0.985 mm with bounded error ±0.020 mm.',
    266,<>
      {hatch(362,45,23,118)}
      {rect(282,78,80,52,wash)}
      {rect(272,92,10,24,paper)}
      {path('M277 104H189',1.6,gray,'none','5 4')}
      {path('M300 92H344 M300 103H344 M300 114H344',1.4,gray)}
      {rect(155,39,34,130,paper)}
      {path('M189 39V169',3)}
      {path('M312 70V56',1.3)}
      {note(312,43,'gauge')}
      {arrow(37,104,155,104)}
      {note(94,85,'60 N',red)}
      {path('M172 178V197H151',1.3)}
      {note(89,204,'shutter')}
      {note(310,198,'0.985 mm')}
      {note(310,235,'±0.020 mm')}
    </>),
} satisfies PairDrawings
