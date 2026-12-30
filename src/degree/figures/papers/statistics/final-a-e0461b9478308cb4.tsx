import {drawing, ink, paper, wash, gray, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  3:drawing("Two months of mixed production",
    "Line A supplies 60 percent of April production and 25 percent of May production. Line B supplies the rest. Width is a within-month share. The two rows say nothing about total production volume.", 191, <>
    {rect(88,39,177,38,wash,inside)}{rect(265,39,118,38,paper)}
    {rect(88,99,73.75,38,wash,inside)}{rect(161.75,99,221.25,38,paper)}
    {label(46,65,'April')}{label(46,124,'May')}
    {label(177,64,'A · 60%',inside)}{label(324,64,'B')}{label(125,124,'A 25%',inside)}{label(272,124,'B')}
    {label(210,171,'A mean 2.10 kg · April mean 2.34 kg',gray)}
  </>),
  4:drawing("Method totals and observed marks",
    "Method A includes 120 parts, 24 marked. Method B includes 80 parts, 6 marked. The 2-by-2 outcome block separates marked and unmarked parts from the row totals. Blank counts remain to be determined.", 165, <>
    {path('M19 53H396 M78 15V148 M176 15V148 M292 15V148 M19 102H396',1,gray)}
    {label(45,83,'A')}{label(45,133,'B')}
    {label(127,35,'Marked')}{label(233,35,'Unmarked')}{label(343,35,'Total')}
    {label(127,83,'24')}{label(127,133,'6')}{label(343,83,'120')}{label(343,133,'80')}
    {label(233,83,'?',inside)}{label(233,133,'?',inside)}
  </>),
  9:drawing("A supplier and two of its batches",
    "One illustrative supplier has two batches, each represented by two separate parts. The numbers on the left are the supplied variance components in MPa² for the corresponding levels. No strength observations are shown.", 222, <>
    {label(66,24,'MPa²',gray)}{label(66,59,'9',inside)}{label(66,112,'4',inside)}{label(66,179,'1',inside)}
    {rect(181,29,125,38,wash)}{label(244,54,'Supplier')}
    {path('M243.5 67V79H166V90 M243.5 79H321V90 M166 125V143H129V173 M166 143H203V173 M321 125V143H284V173 M321 143H358V173',1.3)}
    {rect(113,90,106,35,paper)}{rect(268,90,106,35,paper)}{label(166,113,'Batch')}{label(321,113,'Batch')}
    {[129,203,284,358].map(x=><g key={x}>{circle(x,173,6,paper,inside,2)}{label(x,203,'Part')}</g>)}
  </>),
  10:drawing("Coolant and stiffness combinations",
    "The four means in micrometers occupy the low and high settings of coolant A and stiffness B. Raising A moves upward and raising B moves right on this settings plane. No effect is evaluated.", 227, <>
    {arrow(117,158,117,22,ink,true)}{arrow(117,158,375,158,ink,true)}
    {path('M185 51H325V124H185Z',1,gray,'none','4 4')}
    {label(185,57,'16',inside)}{label(325,57,'20',inside)}
    {label(185,130,'24',inside)}{label(325,130,'18',inside)}
    {label(77,57,'High')}{label(77,130,'Low')}{label(62,92,'Coolant A')}
    {label(185,182,'Low')}{label(325,182,'High')}{label(255,213,'Stiffness B')}
    {label(254,25,'Means in μm',inside)}
  </>),
  20:drawing("Balanced cells before runs are assigned",
    "A low and high are the rows. B low and high are the columns. Every cell receives the same unknown count n of independent runs. Each individual response has variance 9 mm².", 204, <>
    {label(180,31,'B low')}{label(304,31,'B high')}
    {[77,125].map((y,i)=><g key={y}>{label(66,y+5,i?'A high':'A low')}{[180,304].map(x=><g key={x}>{rect(x-59,y-21,118,42,wash)}{label(x,y+5,'n runs',inside)}</g>)}</g>)}
    {label(206,183,'Variance per run 9 mm²',gray)}
  </>),
} satisfies Record<number,Drawing>
