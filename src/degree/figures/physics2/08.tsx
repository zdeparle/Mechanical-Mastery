import {drawing,label,path,circle,span,axis,paper,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two contours about the wire axis',
    'A circular wire of radius a carries uniform current along +z, out of the page. Dashed circles about its axis indicate two candidate contours, one inside and one outside. Neither circulation is marked.',317,<>
    {circle(177,153,87,wash)}
    {[49,128].map(r=><circle key={r} cx="177" cy="153" r={r} stroke={inside} fill="none" strokeWidth={1.65} strokeDasharray="6 4"/>)}
    {circle(177,153,10,paper,red)}
    {circle(177,153,3,red,red)}
    {path('M187 153H264M254 150L264 153L254 156',1.2)}
    {label(242,143,'a')}
    {path('M205 112.789L273 48H333M286 219.685L309 258H333',1.1,inside)}
    {label(334,38,'r < a',inside)}
    {label(334,280,'r > a',inside)}
    {label(177,306,'I along +z',red)}
  </>),
  'example-3':drawing('End view of the two leads',
    'The lead on the left carries 2 A out of the page, along +z. The lead on the right carries 2 A into the page, along −z. Point P is midway between the two centers, which are 20 mm apart.',218,<>
    {axis(28,103,392,103)}
    {circle(81,103,18,wash)}{circle(339,103,18,wash)}
    {circle(81,103,4,red,red)}
    {path('M331 95L347 111M331 111L347 95',2.5,red)}
    {label(81,35,'+2 A',red)}{label(339,35,'−2 A',red)}
    {label(81,61,'Out',gray)}{label(339,61,'In',gray)}
    {circle(210,103,4,inside,inside)}{label(210,84,'P',inside)}
    {span(81,339,190,131,'20 mm')}
    {path('M210 115V158',.95,gray,'none','4 4')}
  </>)
} satisfies Figures
