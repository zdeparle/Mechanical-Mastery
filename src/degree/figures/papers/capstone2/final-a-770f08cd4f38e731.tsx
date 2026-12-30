import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  4:drawing("Reading heights on the sorter rail",
    "On a nominal vertical rail, lateral readings at heights 20 and 100 mm are +0.05 and +0.29 mm. The independent block channel reports +0.19 mm at 80 mm. Horizontal marks identify measurement sites only.",217,<>
    {rect(144,20,18,156,wash)}
    {axis(153,8,153,189)}
    {path('M38 20V176H169',1,gray)}
    {[0,20,80,100,120].map(h=><g key={h}>
     {path(`M33 ${176-h*1.3}H46`,1,gray)}
     {label(26,181-h*1.3,String(h),ink,'end',14)}
    </g>)}
    {[20,100].map((h,i)=><g key={h}>
      {path(`M47 ${176-h*1.3}H188`,1,gray,'none','4 4')}
      {circle(153,176-h*1.3,4,inside,inside)}
      {label(198,181-h*1.3,i?'Rail +0.29 mm':'Rail +0.05 mm',inside,'start')}
    </g>)}
    {path('M47 72H141 M162 72H191',1,gray,'none','4 4')}
    {circle(163,72,4,red,red)}
    {label(198,78,'Block +0.19 mm',red,'start')}
    {label(95,205,'Height in mm',gray,'middle',14)}
  </>),
  6:drawing("Design order across the two groups",
    "Group one tries the original first at 75 s and the revision second at 56 s. The other group tries the revision first and then the original at 68 s. Only the revised-first mean is unknown.",168,<>
    {label(144,27,'First')}{label(327,27,'Second')}
    {[64,125].map((y,i)=><g key={y}>
      {label(37,y+6,'G'+(i+1),gray)}
      {rect(73,y-19,137,38,i?paper:wash,ink,3)}
      {arrow(211,y,257,y,ink,true,1.4)}
      {rect(258,y-19,137,38,i?wash:paper,ink,3)}
      {label(141,y+5,i?'Revised ?':'Original 75 s',i?inside:ink,'middle',15)}
      {label(326,y+5,i?'Original 68 s':'Revised 56 s',i?ink:inside,'middle',15)}
    </g>)}
  </>),
  7:drawing("Channel, liners and maximum-size block",
    "Two replaceable liners of nominal thickness 1.20 mm occupy the sides of a channel of width 36.10 mm. Both liner limits are ±0.04 mm and the channel limit is ±0.06 mm. The largest block is 33.45 mm wide. The gaps are enlarged.",183,<>
    {hatch(27,55,12,71)}{hatch(381,55,12,71)}
    {rect(39,58,27,65,paper,inside)}{rect(354,58,27,65,paper,inside)}
    {rect(85,58,250,65,wash,ink,4)}
    {span(39,381,34,53,'36.10 ± 0.06 mm')}
    {label(210,83,'Largest block')}{label(210,108,'33.45 mm')}
    {path('M52 125V144H88M368 125V144H331',1,inside)}
    {label(210,149,'Each liner 1.20 ± 0.04 mm',inside,'middle',15)}
    {label(210,174,'Gaps enlarged',gray,'middle',14)}
  </>),
  9:drawing("Sampling and removal clocks",
    "One camera stream starts at 0 ms with a record every 20 ms. The classifier begins removal at 55 ms with a 25 ms period. Only the onset and the first cadence of each stream are shown. The observation ends at 200 ms.",181,<>
    {label(24,26,'Capture',inside,'start')}
    {label(24,104,'Removal',red,'start')}
    {[70,143].map((y,i)=><g key={y}>
      {arrow(36,y,395,y,ink,true,1.35)}
      {path(`M${i?132.85:41} ${y-12}V${y+12} M${i?174.6:74.4} ${y-12}V${y+12}`,2,i?red:inside)}
    </g>)}
    {label(40,54,'0',inside)}
    {label(132.85,124,'55',red)}
    {label(125,55,'20 ms',inside)}{label(227,124,'25 ms',red)}
    {label(232,58,'…',gray)}{label(303,131,'…',gray)}
    {path('M375 38V154',1.2,gray,'none','4 4')}
    {label(340,27,'200 ms')}
    {label(194,173,'Only the first two events per clock',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
