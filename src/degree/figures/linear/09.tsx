import {drawing,label,path,rect,circle,paper,gray,red,inside,ink,type Figures} from '../Ink'

export default {
  'problem-1':drawing('Calibration with a fixed zero',
    'Force in newtons is the horizontal coordinate. The two measured points are (1, 3) and (2, 5), with voltage in millivolts. The model passes through zero. Its slope remains to be chosen.',254,<>
    {path('M65 39V204H380',1.6)}
    {path('M65 114H196V204M65 54H327V204',1,gray,'none','5 4')}
    {circle(65,204,4,paper)}{label(52,222,'0')}
    {circle(196,114,5,red,red)}{circle(327,54,5,red,red)}
    {label(65,21,'Output (mV)',ink,'start')}
    {label(196,223,'1')}{label(327,223,'2')}
    {label(45,119,'3')}{label(45,59,'5')}
    {label(212,106,'(1, 3)',red,'start')}{label(312,42,'(2, 5)',red,'end')}
    {label(218,247,'Force (N)')}
    {label(81,187,'Fixed zero',inside,'start',15)}
  </>),
  'example-1':drawing('Load cell observations',
    'The reference load in kN is on the horizontal axis. The measured response in mV is on the vertical axis. Data are (0, 1), (1, 3), (2, 4) and (3, 8), all with equal weight. No line is fitted.',293,<>
    {path('M72 38V221H386',1.5)}
    {[1,3,4,8].map((v,i)=>{
      const x=72+95*i,y=221-22.5*v
      return <g key={i}>
        {i>0&&path('M72 '+y+'H'+x+'V221',1,gray,'none','4 5')}
        {circle(x,y,4,inside,inside)}
        {label(51,y+5,String(v))}
        {label(x,246,String(i))}
      </g>
    })}
    {label(51,226,'0')}{label(94,23,'mV')}{label(212,277,'Load (kN)')}
  </>),
  'example-3':drawing('Three outputs at one reference value',
    'Output counts are on the vertical axis and reference force is on the horizontal axis. The three separate output observations, 11, 12 and 13 counts, occur at exactly the same 4 N input.',274,<>
    {path('M73 27V205H380',1.45)}
    {path('M298 45V205',1,gray,'none','4 5')}
    {[11,12,13].map(n=><g key={n}>{path('M73 '+(205-38*(n-9))+'H298',1,gray,'none','5 4')}
      {circle(298,205-38*(n-9),4,inside,inside)}
      {label(48,210-38*(n-9),n.toString())}
    </g>)}
    {label(98,22,'Counts')}{label(48,210,'9')}
    {label(73,230,'0')}{label(298,230,'4')}
    {label(209,257,'Reference (N)')}
  </>),
  assignment:drawing('Calibration and separate check',
    'Five points from −2 through +2 mm, one millimeter apart, have output 5, 7, 8, 11 and 14 counts. The separate check at 3 mm and 18 counts is an open square. No fitted line is shown.',299,<>
    {path('M56 40V223H388',1.5)}
    {[0,5,10,15,20].map(n=><g key={n}>
      {path('M56 '+(223-9*n)+'H388',1,gray,'none','5 4')}
      {label(34,228-9*n,n.toString())}
    </g>)}
    {[5,7,8,11,14,18].map((n,i)=><g key={i}>
      {i<5?circle(78+57*i,223-9*n,4,inside,inside):rect(358,56,10,10,paper,red)}
      {label(78+57*i,248,String(i-2))}
    </g>)}
    {label(82,25,'Counts')}{label(207,282,'Position (mm)')}
    {rect(204,14,10,10,paper,red)}{label(228,24,'Check only',red,'start')}
  </>)
} satisfies Figures
