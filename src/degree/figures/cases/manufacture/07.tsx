import {arrow,axis,circle,drawing,gray,hatch,ink,label,paper,path,rect,span,wash,type Drawing} from '../../Ink'

export default {
  main:drawing('Blanking and forming',
    'The views use different scales. The left plan shows four separate circular cuts of 36.0 mm diameter in the same 2.40 mm sheet. At right, with thickness exaggerated, flat dies squeeze one disk from its original thickness to 1.50 mm. The final width and both load histories are left open.',240,<>
      {rect(15,47,157,157,wash,ink)}
      {[58,129].flatMap(x=>[90,161].map(y=><g key={x+'-'+y}>
        {circle(x,y,31,paper)}
        {axis(x-36,y,x+36,y)}
        {axis(x,y-36,x,y+36)}
      </g>))}
      {span(27,89,35,55,'36.0 mm')}
      {label(93,227,'Sheet plan')}
      {path('M192 20V220',1,gray,'none','9 4')}
      {label(302,24,'One disk')}
      {arrow(261,32,261,66)}
      {arrow(334,32,334,66)}
      {hatch(208,68,180,20)}
      {rect(232,88,131,31,paper,ink)}
      {hatch(208,119,180,20)}
      {axis(298,52,298,157)}
      {path('M368 88H400 M368 119H400 M396 88 V119',1,gray)}
      {path('M393 96l3 -8 3 8z M393 111l3 8 3 -8z',1,gray,gray)}
      {path('M396 121V169H348',1,gray)}
      {label(342,174,'2.40 mm',ink,'end')}
      {label(300,201,'Final gap')}
      {label(300,223,'1.50 mm')}
    </>)
} satisfies {main:Drawing}
