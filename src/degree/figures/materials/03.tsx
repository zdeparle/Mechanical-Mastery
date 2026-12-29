import {drawing,label,path,circle,span,paper,ink,gray,wash,inside,type Figures} from '../Ink'

function lattice(x:number,mode:number){
  return <g transform={'translate('+x+' 53)'}>
    {[0,1,2].map(i=><g key={i}>{path('M'+(i*39)+' 0V78M0 '+(i*39)+'H78',.9,gray,'none','3 4')}</g>)}
    {Array.from({length:9},(_,i)=>{
      const a=(i%3)*39,b=Math.floor(i/3)*39
      return <g key={i}>{i===4&&mode===0?
        <circle cx="39" cy="39" r="11" stroke={inside} fill="none" strokeDasharray="3 3" strokeWidth="1.5"/>:
        i===4&&mode===1?circle(a,b,13,paper,inside,2.8):circle(a,b,11,wash)}
      </g>
    })}
    {mode===2&&circle(58.5,19.5,7,inside,inside)}
  </g>
}

export default {
  'section-1':drawing('Ordinary sites and the spaces between',
    'Three schematic square arrays. At left the central site is empty. In the middle a different atom occupies the central site. At right all ordinary sites are occupied, with a small additional atom between four of them. Shapes indicate sites, not atomic radii.',234,<>
    {lattice(33,0)}{lattice(171,1)}{lattice(309,2)}
    {label(72,177,'Missing')}{label(210,177,'Replaced')}{label(348,177,'Between')}
    {path('M140 22V188M279 22V188',1,gray)}
    {label(210,218,'Schematic lattice section',gray)}
  </>),
  'example-3':drawing('Two adjacent cubic grains',
    'An enlarged pair of equal cubic grains inside a periodic array. Their common face is shaded. Each grain has side length 0.020 mm. The two-grain detail is much smaller than the full 1 mm³ volume.',267,<>
    {path('M43 88L113 48L333 48L263 88Z',1.4,ink,paper)}
    {path('M43 88V198H263V88Z',1.5,ink,wash)}
    {path('M263 88L333 48V158L263 198Z',1.45)}
    {path('M43 198L113 158H333M113 158V48',1,gray,'none','5 4')}
    {path('M153 88L223 48V158L153 198Z',1.8,inside,paper)}
    {[20,40,60,80,100].map(v=><g key={v}>{path('M153 '+(88+v)+'l70 -40',1,inside)}</g>)}
    {path('M223 48L247 22H277',1,inside)}
    {label(287,27,'Shared face',inside,'start')}
    {span(43,153,242,204,'0.020 mm')}
    {label(295,236,'Detail · NTS',gray)}
  </>)
} satisfies Figures
