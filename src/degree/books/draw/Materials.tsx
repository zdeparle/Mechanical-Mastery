import {Center,Axis,series,Hatch,paper,spot,glint,line} from './marks'

function Atom({x,y,red=false,r=13}:{x:number,y:number,red?:boolean,r?:number}){
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r} stroke={red?spot:line} fill={paper}/>
    <circle r={r} fill={red?spot:glint} fillOpacity={red?.88:.58} strokeWidth=".7"/>
    <circle cx={-.31*r} cy={-.37*r} r={r*.21} stroke="none" fill="#fff" opacity=".87"/>
    <path d={`M0 ${r*.71}q${r*.65} 0 ${r*.71} ${-.7*r}`} strokeWidth=".77"/>
  </g>
}
export function Crystal(){
  // A cubic lattice viewed obliquely so a front ion does not hide its
  // opposite neighbor. Draw all bonds before the centers that trim them.
  const sites=Array.from({length:27},(_,i)=>{
    const a=i%3,b=Math.floor(i/3)%3,k=2-Math.floor(i/9)
    return {a,b,k,x:73+73*a+54*k,y:71+11*a+70*b-23*k}
  })
  return <>
    {sites.map(({a,b,k,x,y},i)=><g key={i}>
      {a<2&&<path d={`M${x} ${y}l73 11`}/>}
      {b<2&&<path d={`M${x} ${y}v70`}/>}
      {k<2&&<path d={`M${x} ${y}l54 -23`}/>}
    </g>)}
    {sites.map(({a,b,k,x,y},i)=><Atom key={i} x={x} y={y} red={(a+b+k)%2===0} r={(a+b+k)%2===0?14:10}/>)}
  </>
}
export function Cell(){
  const vertices=[[73,71],[219,93],[327,47],[181,25],[73,211],[219,233],[327,187],[181,165]]
  return <>
    <g strokeDasharray="6 4"><path d="M73 211l108-46 146 22M181 25v140"/></g>
    <path d="M73 71l146 22 108-46-146-22ZM73 71v140l146 22 108-46V47M219 93v140"/>
    <path d="M73 71l146 22v140L73 211Z" fill={glint} fillOpacity=".13"/>
    <path d="M73 71L327 187M219 93L181 165M327 47L73 211M181 25L219 233" strokeDasharray="15 4 2 4" strokeWidth=".9"/>
    {vertices.map(([x,y],i)=><Atom key={i} x={x} y={y} r={12}/>)}
    <Atom x={200} y={129} r={16} red/>
  </>
}

// A turning insert meets the outer shoulder. The centerline stays continuous.
export function Turning(){
  return <>
    <path d="M39 40h64v178H39Z" fill={glint} fillOpacity=".19"/>
    <path d="M55 40v178M85 40v178M36 64h93v27h-26v77h26v27H36Z" fill={paper}/>
    <Hatch x={60} y={69} w={12} n={11}/><Hatch x={60} y={178} w={12} n={11}/>
    <path d="M103 91h107v14h115v49H210v14H103Z" fill={paper}/>
    {series(6,i=><path d={`M120 ${107+i*9}h199`} strokeWidth=".75" opacity=".5"/>)}
    <path d="M210 105v49M306 157V100" strokeDasharray="4 3" strokeWidth=".8"/>
    <path d="M23 129H369" strokeDasharray="19 4 2 4"/>
    <path d="M210 91l27-48h84v35h-69Z" fill={glint} fillOpacity=".3"/>
    <path d="M210 91l15-27 27 14Z" fill={spot}/><circle cx="230" cy="75" r="3" fill={paper}/>
    <path d="M210 91q-22-5-22-24t-14-15q-11 2-8 12t10 5" stroke={spot} strokeWidth="2.5"/>
    <Axis x={304} y={31} angle={180} length={60} color={spot}/>
    <path d="M131 59c44 0 44 143 0 143l9 -5m-9 5 10 5" strokeWidth="2"/>
    <path d="M210 173v40M325 162v51M203 201H333" strokeWidth=".75"/>
    <Axis x={250} y={201} length={40} angle={180}/><Axis x={283} y={201} length={42}/>
  </>
}

export function Crack(){
  return <g transform="translate(0 -4)">
    <path d="M56 62H344V206H56V139l81-5-81-5Z" strokeWidth="2.1"/>
    <path d="M137 134l22 2 9-5 15 2 17-4 11 6 18-4 18 3" stroke={spot} strokeWidth="2.2"/>
    <g stroke={glint} opacity=".8">
      {series(6,i=><path d={`M${179+i*11} ${93-i*4}q${49-i*2} 8 ${41+i*3} ${30+i*2}`} strokeWidth=".9"/>)}
      {series(5,i=><path d={`M${177+i*10} ${161+i*6}q${49-i*2} -3 ${42+i*2} ${-21-i*2}`} strokeWidth=".9"/>)}
    </g>
    {series(7,i=><g strokeWidth="2.1"><Axis x={70+43*i} y={62} length={36} angle={-90} color={spot}/><Axis x={70+43*i} y={206} length={36} angle={90} color={spot}/></g>)}
    <Center x={247} y={134} r={49}/>
    <circle cx="247" cy="134" r="35" strokeDasharray="3 4" strokeWidth=".9"/>
    <path d="M271 109l28-26h38M105 62v144" opacity=".58" strokeDasharray="7 3 2 3" />
  </g>
}
