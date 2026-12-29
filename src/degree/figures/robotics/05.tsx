import {drawing,arrow,circle,hub,label,path,rect,span,gray,ink,inside,motion,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Target position with two available lengths",
    "The shoulder sits at the origin of an xy frame. A target 0.40 m right and 0.30 m above the shoulder has free heading. The two unassembled lengths on the right are drawn to the coordinate scale.",221,<>
    {arrow(39,163,243,163,gray,true,1.3)}{arrow(39,163,39,22,gray,true,1.3)}
    {label(242,184,'x',gray)}{label(22,25,'y',gray)}
    {hub(39,163,10)}
    {path('M39 49H191V163',1.1,gray,'none','4 4')}
    {circle(191,49,5,inside,inside)}
    {label(166,35,'(0.40, 0.30)',inside)}{label(84,193,'Shoulder')}
    {path('M258 20V199',1,gray,'none','4 5')}
    {[[304,152],[377,114]].map(([x,h],i)=><g key={i}>
     {rect(x-8,21,16,h+16,wash,ink,8)}
     {circle(x,29,4)}{circle(x,29+h,4)}
     {label(x,213,i?'0.30 m':'0.40 m',ink,'middle',15)}
    </g>)}
  </>),
  'example-3':drawing("A through-center trace",
    "The commanded tip path follows the x-axis from −300 to +300 mm and passes through the shoulder. Only the open upper half-plane is allowed for the elbow. Each link is 300 mm long.",209,<>
    {rect(25,21,370,94,wash,wash)}
    {arrow(25,118,398,118,ink,true,1.4)}
    {arrow(210,151,210,13,gray,true,1.35)}
    {label(388,139,'x')}{label(195,27,'y',gray)}
    {path('M60 118H360',2.8,motion)}
    {circle(60,118,4,motion,motion)}{circle(360,118,4,motion,motion)}
    {hub(210,118,11)}
    {label(108,60,'Elbow must',inside)}{label(108,82,'stay above',inside)}
    {label(60,151,'−300',motion)}{label(360,151,'+300',motion)}
    {label(210,180,'Shoulder at the origin',gray)}
    {label(210,201,'Coordinates in mm',gray,'middle',14)}
  </>),
  'problem-3':drawing("Position and heading of the tool tip",
    "The target lies 400 mm right and 250 mm up from the base. The tip must face 60° counterclockwise from positive x. A separate detail identifies the 200 mm distance from wrist to tip along the tool axis.",226,<>
    {arrow(42,178,257,178,gray,true,1.35)}{arrow(42,178,42,34,gray,true,1.35)}
    {label(23,40,'y')}{label(252,198,'x')}
    {path('M42 78H202V178 M202 78H269',1.1,gray,'none','5 4')}
    {circle(202,78,4.5,inside,inside)}
    {arrow(202,78,235,20.842,inside,false,1.8)}
    {path('M227 78A25 25 0 0 0 214.5 56.35',1.3,inside)}
    {label(249,60,'60°',inside)}
    {label(130,62,'(400, 250)',inside)}
    {path('M277 20V205',1,gray,'none','3 5')}
    {circle(305,100,7)}{rect(312,94,73,12)}
    {circle(385,100,3.7,inside,inside)}
    {span(305,385,161,115,'200 mm')}
    {label(307,79,'Wrist',gray,'middle',15)}{label(385,79,'Tip',inside,'middle',15)}
    {label(158,209,'Base view · mm',gray,'middle',14)}
  </>),
} satisfies Figures
