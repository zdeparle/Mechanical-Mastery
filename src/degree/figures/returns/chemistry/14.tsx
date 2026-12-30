import {drawing,circle,label,path,gray,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Sites in a cubic crystal",
    "A wireframe cell has A sites at its corners and B sites at all face centers. Hollow and filled marks distinguish the species, including hidden sites.",240,<>
    {path('M64 79H208V223H64Z M64 79L109 41H253V185L208 223 M208 79L253 41',1.8)}
    {path('M109 41V185H253 M109 185L64 223',1.3,gray,'none','5 5')}
    {[[64,79],[208,79],[208,223],[64,223],[109,41],[253,41],[253,185],[109,185]].map(([x,y])=><g key={x+'-'+y}>{circle(x,y,7,paper,ink,1.8)}</g>)}
    {[[136,151],[181,113],[86.5,132],[230.5,132],[158.5,60],[158.5,204]].map(([x,y])=><g key={x+'-'+y}>{circle(x,y,6,red,red)}</g>)}
    {circle(301,47,7,paper,ink,1.8)}{label(315,53,'A corner',ink,'start')}
    {circle(301,102,6,red,red)}{label(315,108,'B face',red,'start')}{label(315,131,'center',red,'start')}
  </>),
  b:drawing("Interior site in a cubic cell",
    "Corner sites are occupied. A dashed ring marks the position of the one interior site, shown centrally for illustration. Its occupancy varies.",236,<>
    {path('M49 75H182V208H49Z M49 75L109 24H242V157L182 208 M182 75L242 24',1.8)}
    {path('M109 24V157H242 M109 157L49 208',1.3,gray,'none','5 5')}
    {[[49,75],[182,75],[182,208],[49,208],[109,24],[242,24],[242,157],[109,157]].map(([x,y])=><g key={x+'-'+y}>{circle(x,y,6,ink)}</g>)}
    {path('M135.5 116A10 10 0 1 0 155.5 116A10 10 0 1 0 135.5 116',1.8,red,'none','3 3')}
    {path('M160 116L264 95H277',1,red)}
    {label(285,101,'interior',red,'start')}{label(285,127,'25% vacant',red,'start')}
    {path('M212 182.5L263 198',1,gray)}{label(272,204,'0.250 nm',ink,'start')}
  </>)
} satisfies PairDrawings
