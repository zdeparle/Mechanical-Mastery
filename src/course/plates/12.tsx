import {Plate, Label, Line, Arrow, Dim, paper, wash, ink, oxide, pencil, type PlateChapter} from './pen'

/** Cut faces are hatched. The narrow spaces between parts are deliberately
 * enlarged. Dimensions apply to the labeled faces, never the line weights. */
function Strip({x}:{x:number}) {
  return <g transform={'translate('+x+' 50)'}>
    <rect width="34" height="81" fill={wash}/>
    {Array.from({length:7},(_,n)=><Line key={n} x1={0} y1={34+7.5*n} x2={34} y2={7.5*n} stroke={pencil} strokeWidth={.9}/>)}
  </g>
}
function Grid({x,n,pressure}:{x:number,n:number,pressure:string}) {
  const pitch=80/n
  return <g transform={'translate('+x+' 0)'}>
    <Label x={40} y={78}>{n===4?'h':n===8?'h/2':'h/4'}</Label>
    <rect x="0" y="88" width="80" height="80" fill={wash}/>
    {Array.from({length:n-1},(_,i)=>{
      const s=(i+1)*pitch
      return <path key={i} d={'M'+s+' 88v80M0 '+(88+s)+'h80'} stroke={pencil} strokeWidth={.85}/>
    })}
    <Label x={40} y={191}>{pressure} kPa</Label>
  </g>
}

export default {
  '12-01': {
    example: () => <Plate
      caption="Widths at 20 °C are 40.050 ±&#160;0.025 mm between slot faces and 39.860 ±&#160;0.090 mm across the tongue. Both parts warm to 55 °C. Expansion coefficients are 23 µm/(m·K) for the frame and 80 µm/(m·K) for the tongue. The side gaps are exaggerated.">
      <path d="M24 46H51V117H309V46H336V140H24Z" fill={wash} strokeWidth={1.9}/>
      {[[24,51,46,117],[309,336,46,117],[24,336,117,140]].map(([a,b,top,bottom])=>
        <g key={a+':'+top} stroke={pencil} strokeWidth={.85}>
          {Array.from({length:45},(_,i)=>{
            const k=78+9*i,lo=Math.max(a,k-bottom),hi=Math.min(b,k-top)
            return lo<hi?<Line key={i} x1={lo} y1={k-lo} x2={hi} y2={k-hi}/>:null
          })}
        </g>)}
      <path d="M51 39V12M309 39V12" stroke={pencil} strokeWidth={1}/>
      <Dim x1={51} y1={22} x2={309} y2={22}>40.050 ± 0.025 mm</Dim>
      <rect x="70" y="53" width="220" height="64" fill={paper} strokeWidth={1.8}/>
      <path d="M70 63V41M290 63V41" stroke={pencil} strokeWidth={1}/>
      <Dim x1={70} y1={75} x2={290} y2={75}>39.860 ± 0.090 mm</Dim>
      <Label x={180} y={106}>printed tongue</Label>
      <Label x={87} y={174}>20 °C</Label>
      <Arrow x1={125} y1={169} x2={235} y2={169} stroke={oxide} strokeWidth={1.8}/>
      <Label x={273} y={174} fill={oxide}>55 °C</Label>
    </Plate>,
    comparison: () => <Plate
      caption="The bore and shaft diameters at 20 °C are 50.00 mm and 49.97 mm. Their expansion coefficients are 24 and 12 µm/(m·K). The shaft reaches 60 °C while the housing remains at 20 °C. Check diametral clearance against 15 µm. The radial space is exaggerated.">
      <circle cx="91" cy="94" r="79" fill={wash} strokeWidth={1.9}/>
      <circle cx="91" cy="94" r="60" fill={paper} strokeWidth={1.9}/>
      <circle cx="91" cy="94" r="46" fill={wash} stroke={oxide} strokeWidth={2.2}/>
      <path d="M10 94H174M91 11V177" stroke={pencil} strokeDasharray="12 4 2 4" strokeWidth={1}/>
      <Arrow x1={31} y1={94} x2={151} y2={94} double/>
      <Arrow x1={91} y1={48} x2={91} y2={140} double stroke={oxide}/>
      <path d="M133.43 51.57L154 31H200" strokeWidth={1.2}/>
      <path d="M123.53 126.53L143 146H201" stroke={oxide} strokeWidth={1.4}/>
      <Label x={268} y={36}>bore · 20 °C</Label>
      <Label x={268} y={63}>Ø 50.00 mm</Label>
      <Label x={268} y={92} fill={oxide}>shaft at 20 °C</Label>
      <Label x={268} y={117} fill={oxide}>Ø 49.97 mm</Label>
      <Label x={269} y={151} fill={oxide}>heat to 60 °C</Label>
    </Plate>,
  },
  '12-02': {
    example: () => <Plate height={200}
      caption="The frame opening is 52.00 ±&#160;0.03 mm. Each guide strip projects inward by 6.000 ±&#160;0.015 mm. A 39.77 ±&#160;0.07 mm carriage rests against the left strip. The right gap is enlarged for clarity. At 20 °C the gauge indicates 0.115 mm, with bias +0.005 mm and residual error bounded by ±0.015 mm.">
      <path d="M13 50H28V131H332V50H347V145H13Z" fill={paper} strokeWidth={1.8}/>
      <path d="M28 45V10M332 45V10" stroke={pencil} strokeWidth={1}/>
      <Dim x1={28} y1={22} x2={332} y2={22}>52.00 ± 0.03 mm</Dim>
      <Strip x={28}/><Strip x={298}/>
      <rect x="62" y="62" width="216" height="69" fill={wash} strokeWidth={1.8}/>
      <Dim x1={62} y1={83} x2={278} y2={83}>39.77 ± 0.07 mm</Dim>
      <Label x={170} y={116}>carriage</Label>
      <path d="M278 51H298V109H278Z" fill={paper} stroke={oxide} strokeWidth={1.6}/>
      <path d="M283 51V37H293V51" stroke={oxide}/>
      <path d="M288 79V158" stroke={oxide} strokeDasharray="4 4" strokeWidth={1.2}/>
      <path d="M44 122V159H63" stroke={pencil} strokeWidth={1.1}/>
      <Label x={108} y={164}>each strip</Label>
      <Label x={108} y={186}>6.000 ± 0.015 mm</Label>
      <Label x={288} y={171} fill={oxide}>0.115 mm</Label>
    </Plate>,
    comparison: () => <Plate
      caption="Four readings of one fixed part each have independent repeatability uncertainty of 8 µm. One calibration correction applies to all four readings. Its standard uncertainty is 3 µm, independent of repeatability. The target for the mean is 4.5 µm.">
      <Label x={180} y={20}>repeatability · 8 µm per reading</Label>
      {[54,138,222,306].map((x,i)=><g key={i} transform={'translate('+x+' 0)'}>
        <Arrow x1={0} y1={31} x2={0} y2={57}/>
        <circle cy="77" r="19" fill={wash}/>
        <Label x={0} y={82}>{i+1}</Label>
        <Arrow x1={0} y1={120} x2={0} y2={96} stroke={oxide}/>
      </g>)}
      <path d="M54 120H306M180 120V142" stroke={oxide} strokeWidth={1.7}/>
      <rect x="63" y="142" width="234" height="38" rx="3" stroke={oxide} fill={wash}/>
      <Label x={180} y={166} fill={oxide}>one calibration · 3 µm</Label>
    </Plate>,
  },
  '12-03': {
    example: () => <Plate
      caption="The body is 39.94 mm wide in CAD. Apply 0.60% shrinkage and a ±0.06 mm print bound. The finished pocket is centered and at most 36.10 mm wide. The enlarged detail shows four requested paths of 0.44 mm pitch, drawn separately from the available wall. The slot measures 40.00 ±&#160;0.02 mm.">
      <path d="M18 52H54V122H174V52H210V152H18Z" fill={wash} strokeWidth={1.8}/>
      <path d="M18 45V12M210 45V12" stroke={pencil} strokeWidth={1}/>
      <Dim x1={18} y1={24} x2={210} y2={24}>CAD · 39.94 mm</Dim>
      <Dim x1={54} y1={77} x2={174} y2={77}>36.10 mm</Dim>
      <Label x={114} y={105}>pocket</Label>
      <path d="M114 44V60M114 122V165" stroke={pencil} strokeDasharray="8 3 2 3" strokeWidth={.95}/>
      <rect x="167" y="43" width="50" height="89" rx="3" stroke={oxide} strokeDasharray="5 4"/>
      <path d="M217 43L253 53M217 132L253 142" stroke={oxide} strokeWidth={1.15}/>
      <Label x={296} y={23}>4 paths</Label>
      {Array.from({length:4},(_,i)=><g key={i} transform={'translate('+(255+i*20)+' 0)'}>
        <rect y="53" width="20" height="89" fill={wash} stroke={oxide}/>
        <path d="M10 57V138" stroke={oxide} strokeDasharray="7 5" strokeWidth={.95}/>
      </g>)}
      <Label x={293} y={170} fill={oxide}>0.44 mm each</Label>
      <Label x={106} y={181}>0.60% shrinkage</Label>
    </Plate>,
    comparison: () => <Plate
      caption="A 45.00 ±&#160;0.03 mm strip is cut once to make two shims of 22.400 ±&#160;0.040 mm each. The kerf is 0.20 ±&#160;0.02 mm wide and symmetric about the path. Path offset from the strip midpoint is at most 0.015 mm. The cut and offset are enlarged.">
      <path d="M24 52V13M336 52V13" stroke={pencil} strokeWidth={1}/>
      <Dim x1={24} y1={23} x2={336} y2={23}>45.00 ± 0.03 mm</Dim>
      <rect x="24" y="60" width="312" height="66" fill={wash} strokeWidth={1.7}/>
      <rect x="159.6" y="60" width="48" height="66" stroke={oxide} fill={paper}/>
      <path d="M180 40V140" stroke={ink} strokeDasharray="7 4 2 4" strokeWidth={1.2}/>
      <path d="M183.6 39V141" stroke={oxide} strokeWidth={2.2}/>
      <Label x={90} y={99}>left shim</Label>
      <Label x={277} y={99}>right shim</Label>
      <path d="M180 46H137M183.6 46H231" stroke={pencil} strokeWidth={1}/>
      <Label x={98} y={51}>midpoint</Label>
      <Label x={252} y={51} fill={oxide}>path</Label>
      <path d="M159.6 132V145H207.6V132M183.6 145V154" stroke={oxide} strokeWidth={1.2}/>
      <Label x={183.6} y={175} fill={oxide}>kerf · 0.20 ± 0.02 mm</Label>
    </Plate>,
  },
  '12-04': {
    example: () => <Plate
      caption="The simulated fixture has a 40.00 mm slot and 39.74 mm tongue at 20 °C. Compared with that baseline, the gap changes by −0.023, −0.046, −0.069 and −0.091 mm at 30, 40, 50 and 60 °C. Each bar spans ±0.005 mm. The 39.91 mm CAD width belongs to a separate production part.">
      <Label x={29} y={22} textAnchor="start">simulated gap change (mm)</Label>
      <path d="M26 34H335M26 34V154" strokeWidth={1.4}/>
      <Label x={13} y={39}>0</Label>
      {[-.023,-.046,-.069,-.091].map((gap,i)=>{
        const x=68+80*i,y=34-1200*gap
        return <g key={i}>
          <Line x1={x} y1={34} x2={x} y2={158} stroke={pencil} strokeDasharray="3 5" strokeWidth={.8}/>
          <path d={'M'+(x-8)+' '+(y-6)+'h16m-8 0v12m-8 0h16'} stroke={oxide} strokeWidth={1.8}/>
          <circle cx={x} cy={y} r="2.7" fill={oxide} stroke={oxide}/>
          <Label x={x} y={i===3?y-17:y+27} halo>{'−'+Math.abs(gap).toFixed(3)}</Label>
          <Label x={x} y={181}>{30+10*i} °C</Label>
        </g>
      })}
    </Plate>,
    comparison: () => <Plate height={205}
      caption="Grid spacing halves twice in a steady valve calculation. The simulated pressure drops are 9.60 kPa at h, 10.20 kPa at h/2 and 10.35 kPa at h/4. The simulated bench record is 10.00 ±&#160;0.10 kPa at the same flow. The grids show relative spacing within one patch.">
      <path d="M24 34H163M197 34H336M24 49H163M197 49H336M163 29L197 54V29L163 54ZM180 41V29" strokeWidth={1.8}/>
      <path d="M71 34V17H100M289 34V17H260" stroke={pencil} strokeWidth={1.1}/>
      <Label x={180} y={22}>10.00 ± 0.10 kPa</Label>
      <Arrow x1={31} y1={41} x2={100} y2={41} stroke={oxide} strokeWidth={1.8}/>
      <Grid x={25} n={4} pressure="9.60"/>
      <Grid x={140} n={8} pressure="10.20"/>
      <Grid x={255} n={16} pressure="10.35"/>
    </Plate>,
  },
} satisfies PlateChapter
