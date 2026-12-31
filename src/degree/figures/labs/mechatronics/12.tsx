import {drawing,arrow,label,path,rect,gray,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("Switch on a bidirectional axis",
  "A carriage passes a fixed switch along the same straight guide in both directions. Motion toward increasing position gives a rising switch edge. The opposite traverse gives a falling edge. No accepted home position is marked.",218,<>
    {rect(50,109,318,17,paper)}
    {rect(145,81,110,28,wash,ink,2)}
    {path('M155 109 V114 H245 V109',1.5,inside)}
    {path('M236 81 V65 H255 V81 Z',1.6,inside,wash)}
    {rect(229,17,33,32,wash,ink,2)}
    {rect(238,49,15,10,paper,inside)}
    {path('M262 34 H290',1.2,gray)}
    {label(300,40,'switch',ink,'start',17)}
    {label(106,98,'axis',gray,'middle',17)}
    {arrow(161,154,390,154,motion,true)}
    {arrow(390,190,161,190,motion,true)}
    {label(143,159,'increasing',motion,'end',17)}
    {label(143,195,'decreasing',motion,'end',17)}
    {label(284,148,'rise',inside)}
    {label(284,184,'fall',inside)}
  </>)
