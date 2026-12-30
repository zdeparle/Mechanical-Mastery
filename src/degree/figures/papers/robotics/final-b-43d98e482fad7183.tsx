import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Guide center relative to the shoulder",
    "The shoulder O is at the origin. The guide center C lies 0.50 m along +x. The dashed circle marks an unspecified trial radius R. The links measure 0.45 and 0.35 m.",216,<>
    {arrow(49,98,394,98,ink,true,1.35)}{arrow(49,133,49,12,ink,true,1.35)}
    {label(401,119,'x')}{label(34,26,'y')}
    {circle(49,98,6)}{label(36,89,'O')}
    <circle cx={254} cy={98} r={61} stroke={inside} fill="none" strokeDasharray="7 4" strokeWidth="1.7"/>
    {circle(254,98,4,inside,inside)}{label(240,92,'C',inside)}
    {arrow(254,98,297.13,54.87,inside,false,1.45)}
    {label(311,51,'R ?',inside)}
    {label(124,82,'0.50 m')}
    {label(146,177,'Links 0.45 m and 0.35 m',ink)}
    {label(206,201,'Trial circle · schematic',gray,'middle',15)}
  </>),
  6:drawing("One fiducial in two frames",
    "Independent views show the measured fiducial F. The base view uses rightward x and upward y. Camera x points down and camera y points right. Base coordinates are (0.32, 0.50) m and camera coordinates are (−0.08, +0.12) m.",218,<>
    {path('M204 17V204',1,gray,'none','4 3')}
    {label(106,21,'Base')}{label(314,21,'Camera')}
    {arrow(40,144,181,144,ink,true,1.4)}{arrow(40,144,40,28,ink,true,1.4)}
    {label(24,39,'y')}{label(180,164,'x')}
    {circle(101.44,48,4,red,red)}
    {path('M40 48H96M101.44 53V144',1,gray,'none','4 4')}
    {label(115,52,'F',red,'start')}
    {label(99,190,'(0.32, 0.50) m')}
    {arrow(248,111,248,164,inside,true)}{arrow(248,111,394,111,inside,true)}
    {label(394,132,'y',inside)}{label(234,156,'x',inside)}
    {circle(338,51,4,red,red)}
    {path('M248 51H333M338 56V111M248 51V111',1,gray,'none','4 4')}
    {label(351,56,'F',red,'start')}
    {label(311,190,'(−0.08, +0.12) m',inside)}
  </>),
  8:drawing("Parallel screw axes",
    "In an x–z view the original axis passes through q. The replacement passes through a point shifted +0.20 m in x. Both axes point along +z and have the same pitch h.",197,<>
    {arrow(40,120,392,120,ink,true,1.2)}
    {label(397,142,'x')}
    {[116,304].map((x,i)=><g key={x}>
      {axis(x,13,x,179)}
      {arrow(x,100,x,30,inside,true)}
      {circle(x,120,5)}
      {label(x+13,39,'+z',inside,'start')}
      {label(x-18,95,i?'New':'Old',ink,'end')}
    </g>)}
    {label(99,141,'q')}
    {span(116,304,176,127,'+0.20 m')}
    {label(210,70,'Pitch h',gray)}
  </>),
  9:drawing("Wheel speed and forward marker",
    "The left and right wheels are 0.40 m apart and roll forward at 0.30 and 0.50 m/s. The marker is 0.24 m ahead of the axle midpoint. Body x points up the page and y points left.",244,<>
    {rect(130,52,160,140,wash,ink,9)}
    {[130,290].map((x,i)=><g key={x}>
      {rect(x-11,106,22,84,paper,ink,5)}
      {arrow(x,101,x,i?11:47,motion,true)}
    </g>)}
    {label(114,43,'0.30 m/s',motion,'end')}{label(304,32,'0.50 m/s',motion,'start')}
    {axis(210,11,210,198)}{axis(89,148,331,148)}
    {circle(210,148,4)}
    {arrow(204,148,30,148,ink,true,1.4)}{label(33,138,'+y')}
    {circle(210,52,5,red,red)}{label(210,34,'Marker',red)}
    {path('M232 52H259 M232 148H259 M253 52V148 M250 60L253 52L256 60M250 140L253 148L256 140',1,gray)}
    {label(214,105,'0.24 m',ink,'end',15)}
    {span(130,290,226,195,'0.40 m')}
  </>),
  11:drawing("Home tip and prismatic axis",
    "The home point lies at (0.30, 0.20) m. The entire assembly rotates +90 degrees about O. An arrow at the home point identifies the original prismatic direction +y. Its commanded advance of 0.15 m is along the rotated axis.",227,<>
    {arrow(94,158,380,158,ink,true,1.35)}{arrow(94,179,94,19,ink,true,1.35)}
    {label(79,31,'y')}{label(384,181,'x')}
    {circle(94,158,6)}
    {path('M94 76H217V158',1,gray,'none','4 4')}
    {circle(217,76,5,red,red)}
    {label(231,81,'(0.30, 0.20) m',red,'start')}
    {arrow(217,70,217,17,inside,true)}
    {label(231,36,'Home +y',inside,'start')}
    {path('M148 158A54 54 0 0 0 94 104',1.9,motion,'none','5 4')}{arrow(102,105,94,104,motion,true)}
    {label(158,121,'+90°',motion)}
    {label(76,180,'O')}{label(210,211,'Advance in the rotated frame',gray,'middle',15)}
  </>),
  12:drawing("Applied wrench and pad positions",
    "Contact points lie 0.030 m to either side of O. The left and right friction coefficients are 0.10 and 0.60. The required resultant on the block is 18 N up and 0.90 N·m counterclockwise about O. Individual pad forces are unspecified.",229,<>
    {rect(118,63,184,117,wash,ink,4)}
    {hatch(99,98,19,47)}{hatch(302,98,19,47)}
    {axis(52,121,364,121)}{axis(210,20,210,201)}
    {[118,302].map(x=><g key={x}>{circle(x,121,4,inside,inside)}</g>)}
    {circle(210,121,3,ink)}{label(197,136,'O')}
    {arrow(210,115,210,20)}{label(223,36,'18 N',red,'start')}
    {path('M241 97A39 39 0 1 0 246 136',1.9,red)}{arrow(242,143,246,136)}
    {label(313,35,'0.90 N·m',red)}{path('M318 43L242 94',1,red)}
    {label(58,83,'μ = 0.10')}{label(360,83,'μ = 0.60')}
    {label(118,208,'−0.030 m')}{label(302,208,'+0.030 m')}
  </>),
  15:drawing("Bent arm and two joint rates",
    "From the origin the elbow lies at (0.30, 0.10) m and the tip at (0.25, 0.45) m. Both axes point out of the page. Shoulder rate is +0.6 rad/s and relative elbow rate is −0.8 rad/s.",234,<>
    {arrow(63,192,392,192,ink,true,1.4)}
    {arrow(63,192,63,11,ink,true,1.4)}
    {label(396,214,'x')}{label(49,24,'y')}
    {path('M63 192L168 157L150.5 34.5',12,ink)}
    {path('M63 192L168 157L150.5 34.5',9,wash)}
    {[[63,192],[168,157]].map(([x,y])=><g key={x}>{circle(x,y,9)}{circle(x,y,2.5,ink,ink)}</g>)}
    {circle(150.5,34.5,5,red,red)}
    {label(164,38,'Tip (0.25, 0.45)',red,'start')}
    {label(188,162,'(0.30, 0.10)',ink,'start')}
    {label(66,222,'O')}
    {label(105,146,'+0.6',motion)}
    {label(187,115,'−0.8 relative',motion,'start')}
    {label(264,218,'m and rad/s',gray)}
  </>),
  16:drawing("Straight guide and direction conventions",
    "A contact point separates tool and guide. Unit normal n = (0.60, 0.80) points into the guide. Tangent t = (0.80, −0.60) points along the pass. The arrows show directions only.",237,<>
    <g transform="translate(205 119) rotate(36.8699)">
      {hatch(-147,-24,294,24)}
      {path('M-12 89V22L0 0L12 22V89Z',1.5,ink,wash)}
    </g>
    {arrow(205,119,262,43,inside,true)}
    {arrow(199,127,275,184,motion,true)}
    {circle(205,119,4,paper,ink)}
    {label(275,36,'n',inside)}{label(274,204,'t',motion)}
    {label(84,62,'Guide',ink,'end')} {path('M92 58L112 54',1,gray)}
    {label(129,203,'Tool')}
    {arrow(38,190,98,190,ink,true,1.4)}{arrow(38,190,38,130,ink,true,1.4)}
    {label(94,213,'x')}{label(23,141,'y')}
  </>),
} satisfies Record<number,Drawing>
