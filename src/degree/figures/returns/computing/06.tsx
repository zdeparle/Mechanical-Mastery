import {drawing,circle,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Calibration of the temperature probe",
    "The two calibration records and the 3.3 V measurement are shown on the same voltage scale. No temperature has been assigned to the measured value.",214,<>
    {path('M94 21V164H380 M86 40H94 M86 80H94 M86 140H94 M133 164V173 M340 164V173',1.4)}
    {label(76,46,'4.5 V',ink,'end')}{label(76,86,'3.3 V',red,'end')}{label(76,146,'1.5 V',ink,'end')}
    {circle(133,40,5,ink)}{circle(340,140,5,ink)}
    {label(133,193,'20 °C')}{label(340,193,'80 °C')}{path('M84 80H104',2.5,red)}
  </>)
} satisfies PairDrawings
