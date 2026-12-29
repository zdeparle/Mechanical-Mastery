import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("The noninverting sensor stage",
    "The plus input receives 60 mV. The minus input connects to ground through 1 kΩ and to the output through a feedback resistor. The output target is 2.40 V.", 224, <>
    {path('M211 75V185L321 130Z',1.8,ink,wash)}
    {path('M222 106h11 M222 154h11m-5.5 -5.5v11',1.9)}
    {path('M211 106H143V46H348V130H321M348 130H389',1.6,ink)}
    {circle(143,106,3.1,ink,ink)}{circle(348,130,3.1,ink,ink)}{circle(389,130,4,paper,ink)}
    {label(372,156,'Out',red)}
    {rect(220,37,50,18)}
    {label(245,28,"Feedback R",ink,'middle')}
    {path('M143 106H60V171 M107 154H211',1.6,ink)}
    {rect(51,120,18,36)}
    {label(80,143,"1 kΩ",ink,'start')}{path('M60 171v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}{circle(107,154,4,paper,ink)}
    {label(142,184,'60 mV',red)}{label(328,197,'Target 2.40 V',gray)}
  </>),
  'example-2': drawing("Inverting stage with a raised reference",
    "The plus input is held at 2.0 V. Input and output connect to the minus input through 10 kΩ and 40 kΩ respectively. The available output interval is 0.2 to 3.8 V.", 224, <>
    {path('M211 75V185L321 130Z',1.8,ink,wash)}
    {path('M222 106h11 M222 154h11m-5.5 -5.5v11',1.9)}
    {path('M211 106H143V46H348V130H321M348 130H389',1.6,ink)}
    {circle(143,106,3.1,ink,ink)}{circle(348,130,3.1,ink,ink)}{circle(389,130,4,paper,ink)}
    {label(372,156,'Out',red)}
    {rect(220,37,50,18)}
    {label(245,28,"40 kΩ",ink,'middle')}{path('M143 106H30M143 154H211',1.6,ink)}
    {rect(60,97,50,18)}
    {label(85,88,"10 kΩ",ink,'middle')}{circle(30,106,4,paper,ink)}{circle(143,154,4,paper,ink)}
    {label(30,130,'In',red)}{label(120,160,'2.0 V',ink,'end')}
    {label(301,209,'0.2 to 3.8 V',gray)}
  </>),
  'assignment': drawing("Differential and common-mode inputs",
    "Two sensor leads enter a gain stage. Their average level is 2.0 V. The difference runs to ±12 mV. A 1.65 V reference joins the output after gain. The available values of gain are 100 and 150.", 194, <>
    {path('M47 52H125 M47 106H125 M229 79H376 M296 96V137',1.6,ink)}
    {path('M125 21V137L229 79Z',1.7,ink,wash)}
    {circle(47,52,4,paper,ink)}{circle(47,106,4,paper,ink)}{circle(296,137,4,paper,ink)}{circle(376,79,4,paper,ink)}
    {path('M136 52h10m-5 -5v10M136 106h10',1.8)}
    {label(172,85,'G')}
    {circle(296,79,18)}{path('M289 79h14m-7 -7v14',2,red)}
    {label(296,164,'1.65 V',red)}{label(374,59,'Out',red)}
    {label(69,85,'±12 mV',red)}
    {label(104,164,'2.0 V common mode')}
    {label(296,26,'G = 100 or 150')}
  </>),
} satisfies Figures
