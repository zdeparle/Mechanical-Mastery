import type {ReactNode, SVGProps} from 'react'

/** Each plate belongs to one published example. Keep the learner's live
 * settings independent. The full caption doubles as the text alternative. */
export type Plates = {example:()=>ReactNode, comparison:()=>ReactNode}
export type PlateChapter = Record<string,Plates>
export const paper='var(--paper)', wash='var(--wash)', ink='currentColor'
export const oxide='var(--oxide)', pencil='var(--gray)'

export function Plate({caption,height=190,children}:{caption:string,height?:number,children:ReactNode}){
  // Keep a measurement together when it falls near a line break on a phone.
  const text=caption
    .replace(/(\d) × (?=\d)/g,'$1\u00a0×\u00a0')
    .replace(/(\d) (?=(?:µm|mm|cm|m|ms|min|s|rpm|rad|Hz|N|kN|Pa|kPa|MPa|GPa|kg|g|J|kJ|W|kW|mol|L|mL|°C|K|microstrain)(?=[. ,/²³⁴·)]|$))/g,'$1\u00a0')
  return <figure className="worked-plate">
    <svg aria-hidden="true" focusable="false" viewBox={'0 0 360 '+height} width="100%" fill="none"
      stroke={ink} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
    <figcaption>{text}</figcaption>
  </figure>
}
type TextProps = SVGProps<SVGTextElement> & {x:number,y:number,halo?:boolean}
/** x and y locate the centre of the text on its baseline. */
export function Label({halo=false,...p}:TextProps){
  return <text textAnchor="middle" stroke={halo?paper:'none'} strokeWidth={4} paintOrder="stroke"
    fontSize={15} fontWeight={530} fill={ink} {...p}/>
}
type Span = {x1:number,y1:number,x2:number,y2:number}
export function Line(p:Span & SVGProps<SVGLineElement>){return <line {...p}/>}
type ArrowProps = Span & SVGProps<SVGGElement> & {size?:number,double?:boolean}
/** A solid engraved head stays independent of ids, even in printed pages
 * where the same example can appear twice. Use stroke for the whole arrow. */
export function Arrow({x1,y1,x2,y2,size=8,double=false,stroke=ink,...rest}:ArrowProps){
  const theta=Math.atan2(y2-y1,x2-x1)*180/Math.PI
  const head=(x:number,y:number,angle:number)=><path transform={`translate(${x} ${y}) rotate(${angle})`}
    d={`M0 0L-${size} ${-.39*size}L-${size} ${.39*size}Z`} stroke="none" fill={stroke}/>
  return <g stroke={stroke} {...rest}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="butt"/>
    {head(x2,y2,theta)}
    {double&&head(x1,y1,theta+180)}
  </g>
}
export function Dim({children,dx=0,dy=0,stroke=ink,...span}:Span & {dx?:number,dy?:number,stroke?:string,children:ReactNode}){
  const x=(span.x1+span.x2)/2+dx,y=(span.y1+span.y2)/2+dy
  // Break the dimension line across spaces as well as the glyph strokes.
  const gap=Math.min(Math.abs(span.x2-span.x1)-16,10+9*String(children).length)
  return <>
    <Arrow size={7} double stroke={stroke} strokeWidth={1} {...span}/>
    {!dx&&!dy&&span.y1===span.y2&&gap>0&&<path d={`M${x-gap/2} ${y}h${gap}`} stroke={paper} strokeWidth={3}/>}
    <Label x={x} y={y+5} fill={stroke} halo>{children}</Label>
  </>
}
