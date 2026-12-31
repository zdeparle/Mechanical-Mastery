import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("Two ports of the mirror test",
  "The first sweep applies its input directly to the open loop L. In the nominal closed test the command enters a summing point. The measured output feeds its negative input with unit gain.",241,<>
    {label(15,24,'Test 0',inside,'start',17)}
    {label(405,24,'open loop',ink,'end',17)}
    {arrow(25,61,177,61,ink,true,1.7)}
    {rect(178,39,72,44,wash,ink,3)}
    {label(214,67,'L',ink,'middle',19)}
    {arrow(250,61,398,61,ink,true,1.7)}
    {label(82,51,'input')}{label(329,51,'response')}
    {path('M15 99 H405',1,gray,'none','3 6')}
    {label(15,124,'Test 1',inside,'start',17)}
    {label(405,124,'mirror loop',ink,'end',17)}
    {arrow(25,167,111,167,ink,true,1.7)}
    {label(63,156,'command')}
    {circle(128,167,16,paper)}
    {path('M119 158 L137 176 M119 176 L137 158',1.4,ink)}
    {label(111,147,'+',inside,'middle',19)}
    {arrow(144,167,191,167,ink,true,1.7)}
    {rect(192,145,72,44,wash,ink,3)}
    {label(228,173,'L',ink,'middle',19)}
    {arrow(264,167,398,167,ink,true,1.7)}
    {label(355,156,'output')}
    {circle(317,167,3,ink)}
    {path('M317 167 V217 H128',1.6,ink)}
    {arrow(128,217,128,183,ink,true,1.6)}
    {label(108,204,'−',inside,'middle',20)}
    {label(226,209,'unity feedback')}
  </>)
