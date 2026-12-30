import {drawing,axis,hatch,label,path,rect,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Separated head, washer and coated seat",
    "Exploded section. The washer and head are clear of the counterbore floor. The coating covers only the top face. Thin layers are exaggerated.",256,<>
    {axis(195,8,195,170)}{axis(195,205,195,250)}
    {rect(136,15,118,67,wash,ink,4)}{rect(179,82,32,19)}
    {label(262,53,'6.6 mm head',ink,'start')}
    {hatch(130,112,44,11)}{hatch(216,112,44,11)}{label(271,124,'0.45 mm',ink,'start')}
    {hatch(54,156,64,81)}{hatch(272,156,64,81)}
    {hatch(118,218,55,19)}{hatch(217,218,55,19)}
    {rect(54,149,64,7,red,red)}{rect(272,149,64,7,red,red)}
    {path('M50 152H26V130',1,gray)}{label(22,119,'0.12 mm',red,'start')}
    {path('M126 156H163 M155 156V218 M149 218H161',1,gray)}{label(168,194,'7.4 mm',ink,'start')}
  </>),
  b:drawing("Plug in the original stepped hole",
    "The plug face is flush with the part. Its flat base bears on the shoulder above a narrower blind passage. Only the original section is shown.",227,<>
    {path('M71 46H138V103H182V157H238V103H282V46H349V181H71Z',1.8,ink,wash)}
    {rect(138,46,144,57,paper)}{label(210,81,'plug')}
    {label(207,32,'flush')}{label(267,213,'passage')}{path('M210 135L236 193',1,gray)}
    {path('M140 103H181 M239 103H281',2.6,red)}{path('M257 105L299 131H323',1,red)}{label(295,154,'shoulder',red)}
  </>)
} satisfies PairDrawings
