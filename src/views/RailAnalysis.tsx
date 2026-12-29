import {useState} from 'react'
import {ChevronRight,ArrowRight} from 'lucide-react'
import {Link,digits,readable} from '../core/route'
import {beam,bendingAt,stripMoment} from '../rail/model'
import {restricted,lens,type Setup} from '../core/take'
import {useSaved} from '../core/vault'
import {Action,Back,Fold,Slider,Tag} from '../ui/base'
import {Select} from '../ui/controls'
import {useJourney} from '../core/shelf'
import {parseQuantity} from '../bank/units'
import {Equation} from '../ui/math'

export function CrossSection({s,patch}:{s:Setup,patch:(v:Partial<Setup>)=>void}){
  const x=s.position
  const edge=s.edge,model=lens(edge,x),b=edge?10:40,h=edge?40:10
  const y=s.probe*h/2
  const stress=bendingAt(model,x,x,y)
  return <section className="stack head-rule" tabIndex={-1} aria-label="Section readings">
    <Tag>Section under the carriage</Tag>
    <div className="split">
      <div className="stack">
        <h2>{b} × {h} mm</h2>
        <p>The cut follows the camera. The upper fibers shorten under a downward load. Follow the mark toward the bottom. Where does compression give way to tension?</p>
        <Slider label="Height from the neutral axis" value={y} min={-h/2} max={h/2} step={h/40} unit="mm" set={v=>patch({probe:2*v/h})}/>
        <div className="ledger" aria-live="polite">
          <div><span className="mini">Signed stress</span><h3>{stress>0?'+':''}{digits(stress,3)} MPa</h3></div>
          <div><span className="mini">Fiber at the mark</span><h3>{stress===0?'Zero stress':stress>0?'Tension':'Compression'}</h3></div>
        </div>
        <Equation value={String.raw`\sigma_x=-\frac{M y}{I}`}/>
        <p>Up from the neutral axis is positive. The minus sign makes the stress negative in the top fibers. With M in N·mm, y in mm and I in mm⁴, the result is N/mm² or MPa.</p>
      </div>
      <div className="stack">
        <h3>One load, two sections</h3>
        <p className="caption">Analytical bending model · {digits(1000*x,0)} mm from A · y as a fraction of each half-depth</p>
        <div className="scroll"><table><thead><tr><th>Fiber</th><th>Flat, MPa</th><th>On edge, MPa</th></tr></thead>
          <tbody>{[1,.5,0,-.5,-1].map((v,i)=><tr key={v}><th>{['Top','Halfway up','Neutral axis','Halfway down','Bottom'][i]}</th>{[false,true].map(e=><td key={String(e)}>{digits(bendingAt(lens(e,x),x,x,v*(e?20:5)),3)}</td>)}</tr>)}</tbody>
        </table></div>
        <p>At this cut the bending moment is {digits(model.M)} N·m. The pin carries {digits(model.left)} N. The roller carries {digits(model.right)} N. Turning the rail leaves all three unchanged.</p>
        <small>Each reading is calculated from an ideal beam. The model excludes local contact stress and torsion.</small>
      </div>
    </div>
  </section>
}
export function Why({s,patch}:{s:Setup,patch:(v:Partial<Setup>)=>void}){
  const [gap,set]=useSaved('rail-gap',0)
  const section=stripMoment(40,10,10,gap)
  const flat=beam(),edge=beam(10,40)
  return <section className="flow head-rule" id="why">
    <Tag>The 90° Fix</Tag>
    <h2>Same mass. One sixteenth of the sag.</h2>
    <div className="split">
      <div className="stack">
        <h3>What changed at the cut?</h3>
        <fieldset className="choices">
          <legend className="sr">Explain the improvement</legend>
          {['The supports now split the weight more evenly.','The material extends farther from the neutral axis.','The steel has a higher elastic modulus.'].map((text,i)=><label key={i}><input type="radio" name="why" checked={s.explanation===String(i)} onChange={()=>patch({explanation:String(i)})}/>{text}</label>)}
        </fieldset>
        <div role="status">
          {s.explanation==='0'&&<p className="inkline">Take moments about the pin. The same 100 N force has the same half-meter arm. Each support still carries 50 N. Which dimension of the section changed?</p>}
          {s.explanation==='1'&&<p className="inkline">Exactly. At a given bend, the outer fibers stretch or shorten more. Their forces also act with longer lever arms.</p>}
          {s.explanation==='2'&&<p className="inkline">The steel came from the same bar. A tensile coupon would still give 200 GPa. Compare the distances from the centerline to the outside faces.</p>}
        </div>
        <h3>Move the metal</h3>
        <p>Slice the flat section into ten equal strips. Imagine bonds that hold the strips in place and transmit shear without adding area. Open the gaps and watch the resistance to bending grow.</p>
        <Slider label="Gap between strips" value={gap} min={0} max={4} step={.1} unit="mm" set={set}/>
        <p className="mono">I = {digits(section.total,1)} mm⁴ · {digits(section.total/flat.I)}× the flat value</p>
        <Fold title="Read the contribution of each strip">
          <table><thead><tr><th>Strip</th><th>y, mm</th><th>I₀, mm⁴</th><th>Ay², mm⁴</th></tr></thead>
            <tbody>{section.strips.map((r,i)=><tr key={i}><td>{i+1}</td><td>{digits(r.y,2)}</td><td>{digits(r.local,2)}</td><td>{digits(r.offset,2)}</td></tr>)}</tbody>
          </table>
          <p>Each strip contributes its own centroidal moment I₀ plus Ay². Loose strips slide over one another. They do not act as a single deep beam.</p>
        </Fold>
      </div>
      <div className="stack">
        <h3>Why sixteen?</h3>
        <p>Stand a ruler on edge and try to bend it. You’ve put more of its area far from the middle. For each tiny patch, both force and lever arm grow with distance. That gives the distance squared in the second moment of area.</p>
        <Equation value={String.raw`I=\int y^2\,dA=\frac{bh^3}{12}`}/>
        <Fold title="Derive the rectangle formula"><p>Cut a thin horizontal strip of width b and thickness dy. Add its contribution across the full height h.</p>
          <Equation value={String.raw`I=b\int_{-h/2}^{h/2} y^2\,dy = b\left[\frac{y^3}{3}\right]_{-h/2}^{h/2} = \frac{bh^3}{12}`}/>
        </Fold>
        <p>Height multiplies by four. Width falls to one quarter. With the same elastic modulus E, bending stiffness EI grows by ¼ × 4³ = 16. At midspan the sag is inversely proportional to that stiffness.</p>
        <Equation value={String.raw`\delta=\frac{P L^3}{48 E I}\qquad |\sigma|_{\max}=\frac{M_{\max} h}{2I}`}/>
        <p>The most distant fiber is four times farther from the axis. That factor is in the numerator of the stress formula. At the same bending moment, peak stress falls to 4/16, or one quarter.</p>
        <div className="scroll"><table><thead><tr><th>Center shot</th><th>Flat</th><th>On edge</th></tr></thead><tbody>
          <tr><th>I, mm⁴</th><td>{digits(flat.I,3)}</td><td>{digits(edge.I,3)}</td></tr>
          <tr><th>Sag, mm</th><td>3.125</td><td>0.1953125</td></tr>
          <tr><th>Peak stress, MPa</th><td>37.500</td><td>9.375</td></tr>
          <tr><th>A and B, N each</th><td>50</td><td>50</td></tr>
        </tbody></table></div>
        <p>These results describe elastic bending. To check failure you would also need the allowable stress, details of the supports and possible modes of instability.</p>
      </div>
    </div>
    <label className="field">What would you tell the camera operator to check before the next take?
      <textarea maxLength={1400} value={s.reflection} onChange={e=>patch({reflection:e.target.value})}/></label>
    <div className="actions"><Action href="/quiz/06-03">Check my reasoning</Action><Link className="link" href="/lesson/06-03/text">Worked example</Link><Link className="link" href="/harder/06-03">Give me a harder build</Link></div>
    <div className="actions"><Link href="/learn/foundations">Teach me from the beginning</Link><Link href="/placement">Test what I know</Link></div>
  </section>
}

export function Bracket(){
  const [h,setHeight]=useSaved('bracket-depth',18)
  const [verdict,vote]=useSaved('bracket-decision','')
  const [proof,write]=useSaved('bracket-proof','')
  const [test,check]=useState(false)
  const [limit,select]=useSaved('bracket-limit',.5)
  const r=restricted(h,limit)
  const result=parseQuantity(proof,'mm')
  const correct=!('error' in result)&&Math.abs(result.value-r.best.sag)<=.001&&verdict==='none'
  useJourney({id:'06-03',route:'/harder/06-03',name:'Under the bracket',detail:'Can a solid rail fit the space and meet the shot limit?',minutes:8})
  return <div className="page flow">
    <Back href="/lesson/06-03">Night shoot</Back>
    <Tag>Design change / 06.03</Tag>
    <h1>Under the bracket</h1>
    <p className="lead">The director has added a bracket. Your solid rectangular rail must fit under 24 mm of clearance. Keep all 400 mm² of steel. Can you hold center sag to 0.50 mm?</p>
    <div className="split head-rule">
      <div className="stack">
        <h2 className="subhead">Choose a section</h2>
        <p>Keep the same 1 m span, two simple supports, 200 GPa steel and 100 N at midspan. Width follows from area divided by height.</p>
        <Slider label="Vertical height" min={6} max={24} step={.1} value={h} set={setHeight} unit="mm" edit/>
        <dl className="ledger"><div><dt>Width</dt><dd>{digits(r.b,3)} mm</dd></div><div><dt>Center sag</dt><dd>{digits(r.model.sag,4)} mm</dd></div><div><dt>Second moment</dt><dd>{digits(r.model.I)} mm⁴</dd></div></dl>
        <p>Choosing a height below 6 mm would leave even less depth. You can prove what happens for the entire range of positive heights from the formula.</p>
        <Equation value={String.raw`b=A/h,\qquad I=Ah^2/12`}/>
      </div>
      <div className="stack">
        <h2 className="subhead">Defend your decision</h2>
        <fieldset className="choices"><legend>Which order should the shop receive?</legend>
          {[['build','Cut the rectangle I selected'],['none','No feasible solid rectangle']].map(([v,l])=><label key={v}><input type="radio" name="decision" checked={verdict===v} onChange={()=>{vote(v);check(false)}}/>{l}</label>)}
        </fieldset>
        <label className="field">Smallest achievable sag in mm, to three decimals<input value={proof} inputMode="decimal" onChange={e=>{write(e.target.value);check(false)}}/></label>
        <button className="primary" disabled={!verdict||!proof.trim()} onClick={()=>check(true)}>Check decision <ArrowRight/></button>
        {test&&<p role="status" className="inkline">{'error' in result?result.error:correct?'The limit rules out every solid rectangle. At fixed area the largest h gives the largest I. Even that one exceeds the limit.':verdict==='build'?'Compare the sag of your section with 0.50 mm. Can the shop gain any more height?':'One failed section is only one trial. Which height gives the greatest second moment, and how far does that rail sag?'}</p>}
        <Fold title="Show the proof">
          <p>The area is fixed, so I grows with h². Use all 24 mm. The width is 400/24 = {digits(r.best.I*12/24**3,4)} mm. This gives {digits(r.best.I,0)} mm⁴ and {digits(r.best.sag,6)} mm of sag. A passing solid needs at least {digits(restricted(24).minH,2)} mm of height.</p>
        </Fold>
      </div>
    </div>
    <Fold title="Change one constraint" open={test&&correct?true:undefined}>
      <div className="stack"><Select label="Alternative sag limit" value={limit} set={select} options={[[.5,'0.50 mm'],[.55,'0.55 mm'],[.75,'0.75 mm']]}/>
      <p>At {digits(limit)} mm, the solid needs at least {digits(r.minH)} mm of depth. {r.possible?'It can fit.':'It still will not fit.'} Your {readable(h)} mm section {r.passes?'passes.':'misses that target.'}</p>
      <p>Alternatively, relax the solid-rectangle rule. Put two 4 mm flanges of width {readable(r.flange.b)} mm on a 4 mm web, with 24 mm overall depth. The same 400 mm² now gives I = {digits(r.flange.I,1)} mm⁴ and sag of {digits(r.flange.sag,3)} mm. Before machining, check shear, local buckling, attachment and the available width.</p></div>
    </Fold>
    <Link className="link" href="/projects/rover">Try a moving load <ChevronRight size={18}/></Link>
  </div>
}
