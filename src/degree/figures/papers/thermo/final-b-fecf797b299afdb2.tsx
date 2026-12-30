import {drawing, ink, paper, wash, red, gray, green, inside, path, rect, circle, label, arrow, type Drawing} from '../../Ink'

export default {
  4:drawing("Compartments before release",
    "The rigid vessel initially holds 1.8 kg in the 0.60 m³ compartment and 0.20 kg in the 0.40 m³ compartment. The partition between them is removable.", 158, <>
    {rect(35,43,350,91,wash,ink,3)}
    {path('M245 43V134',3,red)}{label(245,27,'Partition',red)}
    {label(140,82,'1.8 kg')}{label(140,107,'0.60 m³')}
    {label(315,82,'0.20 kg')}{label(315,107,'0.40 m³')}
  </>),
  5:drawing("Coupled shaft machines",
    "A turbine of efficiency 0.85 drives a compressor of efficiency 0.75 through a transmission passing 94% of the shaft power. Only the turbine stream is assigned 0.80 kg/s.", 210, <>
    {path('M45 77H115L132 147H28Z M289 77H393L376 147H306Z',1.7,ink,wash)}
    {rect(168,87,85,50,paper,ink,4)}{label(211,118,'94%')}
    {arrow(124,112,166,112,ink,true)}{arrow(254,112,296,112,ink,true)}
    {arrow(80,34,80,76,green)}{arrow(80,148,80,183,green)}
    {arrow(341,34,341,76,green)}{arrow(341,148,341,183,green)}
    {label(80,118,'0.85')}{label(341,118,'0.75')}{label(80,23,'Turbine')}{label(341,23,'Compressor')}
    {label(94,58,'0.80 kg/s',green,'start')}{label(359,58,'?',green)}
    {label(210,166,'Transmission',gray)}
  </>),
  9:drawing("Heat pump energy paths",
    "Refrigerant at 410 kJ/kg enters the compressor and leaves at 460 kJ/kg. The condenser outlet is at 250 kJ/kg. The motor delivers 90% to the shaft and rejects its losses outside the heated space.", 231, <>
    {rect(19,77,86,50,wash,ink,4)}{path('M150 68H243L226 142H167Z',1.7,ink,wash)}
    {rect(275,76,127,51,wash,ink,5)}
    {label(62,108,'Motor')}{label(196,108,'Gas')}{label(339,108,'Condenser')}
    {arrow(106,103,155,103,ink,true)}{label(129,88,'90%')}
    {arrow(62,127,62,174,red,true)}{label(62,197,'Loss',red)}
    {path('M196 178V142 M196 68V33H309V76 M372 127V178',2,green)}
    {arrow(196,178,196,142,green)}{arrow(214,33,298,33,green)}{arrow(372,142,372,178,green)}
    {label(220,174,'410',green)}{label(257,23,'460',green)}{label(344,171,'250',green)}
    {arrow(341,76,384,23,red,true)}{label(212,212,'Enthalpy in kJ/kg',gray)}
  </>),
  10:drawing("Moving-face gauge readings",
    "The graph shows gauge pressure alone. It rises linearly from 40 kPa at 5.0 L to 120 kPa at 13.0 L. The specified atmospheric pressure is 96 kPa.", 218, <>
    {path('M65 24V167H389',1.3)}
    {path('M65 127H175V167 M65 47H351V167',1,gray,'none','4 4')}
    {path('M175 127L351 47',2.4,red)}{circle(175,127,4,paper,red,2)}{circle(351,47,4,paper,red,2)}
    {label(37,53,'120')}{label(37,133,'40')}{label(65,189,'0')}{label(175,189,'5.0')}{label(351,189,'13.0')}
    {label(74,24,'Gauge p (kPa)',ink,'start')}{label(262,208,'V (L)')}{label(314,24,'Air 96 kPa',gray)}
  </>),
  12:drawing("Heater inside the gas boundary",
    "An electrical lead supplies 18 kJ to a resistance element inside the piston assembly. A moving face maintains constant pressure. The gas changes from 320 K to 410 K. The heat direction remains unspecified.", 212, <>
    {path('M93 24V176H314V24',2)}{rect(94,47,219,17,wash)}{rect(195,13,17,34,wash)}
    {path('M17 128H135L142 117L156 139L170 117L184 139L198 117L212 139L219 128H242V156H17',1.9,red)}
    {arrow(26,128,83,128,red)}{label(54,109,'18 kJ',red)}
    {label(201,96,'320 K to 410 K')}{label(352,125,'Q ?',inside)}
    {label(206,198,'Constant pressure',gray)}
  </>),
  13:drawing("Two inlets to a blender",
    "Water at 80 °C enters at 0.60 kg/s. The other supply enters at 20 °C with unknown rate. The outlet target is 44 °C and the casing loses 3.36 kW.", 195, <>
    {rect(142,34,126,114,wash,ink,14)}
    {arrow(36,56,164,56,green)}{arrow(36,126,164,126,green)}
    {arrow(248,91,386,91,green)}{arrow(203,135,203,181,red,true)}
    {label(76,40,'80 °C')}{label(79,78,'0.60 kg/s',green)}{label(75,112,'20 °C')}{label(69,146,'?',green)}
    {label(332,75,'44 °C')}{label(221,178,'3.36 kW',red,'start')}{label(204,97,'Mix')}
  </>),
  15:drawing("Two heat crossings",
    "Heat enters at 30 kW through a 500 K boundary and leaves at 12 kW through a 300 K boundary. Mass flow is 2.00 kg/s in and out. Both thermal arrows refer to the same steady device.", 201, <>
    {rect(113,53,200,92,wash,ink,9)}
    {path('M136 53H193M231 145H286',4,red)}
    {arrow(164,15,164,81,red)}{arrow(258,119,258,182,red)}
    {label(146,29,'30 kW',red,'end')}{label(183,37,'500 K',red,'start')}
    {label(239,179,'12 kW',red,'end')}{label(277,168,'300 K',red,'start')}
    {arrow(22,101,135,101,green)}{arrow(287,101,400,101,green)}
    {label(61,83,'2.00 kg/s',green)}{label(366,82,'2.00 kg/s',green)}
  </>),
  16:drawing("Valve and insulated separator",
    "A 2.50 kg/s stream at 700 kJ/kg passes through a valve into the separator. Its saturated vapor outlet is at 2380 kJ/kg and saturated liquid outlet at 280 kJ/kg. Both outlet rates are unknown.", 195, <>
    {rect(184,19,76,155,wash,ink,29)}
    {path('M27 97H184 M260 52H391 M260 141H391',1.8)}
    {arrow(23,97,90,97,green)}{path('M104 81L150 113V81L104 113Z',1.6,ink,paper)}
    {arrow(272,52,392,52,green)}{arrow(272,141,392,141,green)}
    {label(80,63,'2.50 kg/s',green)}{label(74,136,'700 kJ/kg')}{label(129,170,'Valve',gray)}
    {label(222,102,'Sep.')}{label(332,36,'Vapor')}{label(332,76,'2380 kJ/kg')}
    {label(332,125,'Liquid')}{label(332,165,'280 kJ/kg')}
  </>),
  20:drawing("Plant and thermal interfaces",
    "Heat arrives from 900 K at 1800 kW. Process heat of 720 kW leaves at 450 K. The plant delivers 510 kW of electricity and rejects the balance to 300 K. The dotted boundary includes the interfaces.", 226, <>
    {path('M125 43H295V181H125Z',1.6,gray,'none','5 4')}
    {rect(162,78,96,70,wash,ink,5)}{label(210,118,'Plant')}
    {arrow(210,12,210,78,red)}{arrow(258,110,378,110,green)}{arrow(191,148,191,211,red)}{arrow(162,112,37,112,red)}
    {label(192,29,'1800 kW',red,'end')}{label(228,29,'900 K',red,'start')}
    {label(351,92,'510 kW',green)}{label(349,137,'Electric',green)}
    {label(71,93,'720 kW',red)}{label(71,135,'450 K',red)}
    {label(175,205,'300 K',red,'end')}{label(209,205,'Q ?',red,'start')}
  </>),
} satisfies Record<number,Drawing>
