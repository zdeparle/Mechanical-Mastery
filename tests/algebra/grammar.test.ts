import test from 'node:test'
import assert from 'node:assert/strict'
import {compareFormula,previewFormula,type Application} from '../../src/degree/algebra/check'
import {describe,dimension,match,pretty} from '../../src/degree/algebra/dimension'
import {readFormula} from '../../src/degree/algebra/reader'
import {signCertain,substitute} from '../../src/degree/algebra/polynomial'
import physics from '../../src/degree/algebra/problems/physics1'
import integration from '../../src/degree/algebra/problems/calc2'
import probability from '../../src/degree/algebra/problems/statistics'

const motion:Application=physics[0]
const velocity=(raw:string)=>compareFormula(motion,raw)
const target='(6*d/T^2-(4*u+2*v)/T)'
const scalar:Application={
  ...motion,variables:[...'xyzpq'].map(name=>({name,unit:'1',meaning:name})),
  expected:'x',unit:'1',positive:'p',errors:[],
  samples:[{values:{x:3,y:2,z:0,p:1,q:-2},result:3},{values:{x:-1,y:4,z:3,p:5,q:-4},result:-1}]
}
const score=(raw:string)=>compareFormula(scalar,raw)

test('initial acceleration accepts rearrangements, exact decimals and phone notation',()=>{
  for(const s of [target,'2(3d−T(2u+v)) ÷ T²','6d T⁻² − 2(2u+v)T⁻¹','(3d-.5*T*(4u+2v))×2/T**2',
    '(-2v+6d/T-4u) / T','0+6*d/T^2−4u/T−2v/T','(6d/T-4u-2v)/T + 0',
    '−(4u+2v)·T^(-1)+6d T^(-2)','6.*d/T^(+2)-(4*u+2*v)/T'])assert.equal(velocity(s).state,'correct',s)
  assert.equal(score('x*.125*8').state,'correct')
  assert.equal(score('x*(.1+.2)/.3').state,'correct')
  assert.equal(score('x*100000000000000001/100000000000000000').state,'miss')
  assert.equal(score('x*0.99999999999999999').state,'miss')
})

test('sign and exponent binding agrees with the mathematical reading',()=>{
  const calculate=(s:string)=>substitute(readFormula(s,scalar.variables).value,scalar.samples[0].values)
  assert.equal(calculate('-x²'),-9)
  assert.equal(calculate('(-x)^2'),9)
  assert.equal(calculate('x/y/2'),.75)
  assert.equal(calculate('x/(y/2)'),3)
  assert.equal(calculate('x - -y'),5)
  assert.equal(calculate('-(x-y)^3(y+1)'),-3)
  assert.equal(calculate('(x+y)(x-y)'),5)
  assert.equal(calculate('y^-2'),.25)
  assert.equal(calculate('y^(-2)'),.25)
  assert.equal(calculate('2^0'),1)
  assert.equal(calculate('x/2*y'),3)
  assert.equal(calculate('x/(2y)'),.75)
})

test('no agreement at a finite number of test points can confer full credit',()=>{
  const wrong=score('x+(x-3)(x+1)')
  assert.equal(wrong.state,'miss')
  assert.equal(wrong.reason,'calculation')
  assert.equal(wrong.example,undefined)
  assert.equal(score('x+(p-1)(p-5)(y+z)^2').state,'miss')
  const different=score('x-y')
  assert.equal(different.example?.obtained,1)
  assert.equal(different.example?.sample.result,3)
  assert.equal(velocity('2*(v-u)/(2*T)').note,motion.errors[0].why)
  assert.equal(velocity('(v-u)/T').reason,'calculation')
})

test('a removable singularity cannot silently change the domain',()=>{
  for(const s of ['x*y/y','x/(1/y)/y','x*(y-z)/(y-z)','x+(y-y)/y','x * y^0','x*y^2*y^(-2)',
    'x*(q^2+z^2)/(q^2+z^2)','x/(y/y)','x*(1/y)^0','x/(y/z)*(y/z)']){
    const r=score(s)
    assert.equal(r.reason,'domain',s)
    assert.equal(r.state,'invalid',s)
  }
  for(const s of ['x*p/p','x*(p+y^2)/(y^2+p)','x*(1+z²)/(z²+1)','x*(1/p)^0','x/(-p)*(-p)'])
    assert.equal(score(s).state,'correct',s)
  assert.equal(velocity(target+'*v/v').reason,'domain')
  assert.equal(velocity(target+'*T/T').state,'correct')
  for(const s of ['0^0','x/0','x/(z-z)','(x-x)^(-2)','x/(p²-(p*p))','(x-x)^0'])assert.equal(score(s).reason,'undefined',s)
  assert.equal(score('1/y').example,undefined)
  const positive=(s:string)=>signCertain(readFormula(s,scalar.variables).value.top,scalar.positive)
  assert(positive('-x^2-p^3'))
  assert(!positive('x^2+y^2'))
  assert(!positive('x*y+p'))
  assert(!positive('x^2-p'))
  assert(!positive('x-x'))
})

test('the reference can establish a nonzero denominator even when its sign is unknown',()=>{
  const shifted=integration.find(row=>row.week==='04')!
  assert.equal(compareFormula(shifted,'b*p*T/(b²-2ab+a²)').state,'correct')
  assert.equal(compareFormula(shifted,'p*T*b/(a-b)/(a-b)').state,'correct')
  const urn=probability.find(row=>row.week==='02')!
  assert.equal(urn.title,'How a two-piece report changes the odds')
  assert.equal(compareFormula(urn,'r*(r-1)/(r*(r-1)+2*r*s)').state,'correct')
  assert.equal(compareFormula(urn,'(r^2-r)/(r^2-r+2rs)').state,'correct')
})

test('the seven SI base dimensions are checked even for terms that cancel',()=>{
  for(const [u,v] of [['W','kg*m^2/s^3'],['C','A*s'],['J','Pa*m^3'],['T','Wb/m^2'],['ohm','V/A'],
    ['S','A/V'],['F','C/V'],['H','Wb/A'],['Hz','rad/s'],['J/mol/K','kg*m^2/s^2/K/mol'],['1','rad']])
    assert(match(dimension(u),dimension(v)),u)
  assert(!match(dimension('cd'),dimension('1')))
  assert.throws(()=>dimension('K/foobar'))
  assert.throws(()=>dimension('N/(m*s)'))
  assert.equal(describe(dimension('Pa')),'kg·m⁻¹·s⁻²')
  assert.equal(pretty('ohm*m^2'),'Ω·m²')
  assert.equal(velocity('d+u').reason,'dimension')
  assert.equal(velocity('(d+u-u)/T²').reason,'dimension')
  assert.equal(velocity('v-u').reason,'dimension')
  assert.equal(velocity('d/T').state,'miss')
  assert.equal(velocity(target+'+0*T').reason,'dimension')
  assert.equal(velocity('d/T²').reason,'calculation')
})

test('ambiguous input, unknown functions, unfinished expressions and external text stay ungraded',()=>{
  for(const s of ['',' ','x=3','x^','x^1.3','x^13','x^(-13)','x^2^2','x^(1+1)','x_1','x +','x /','x2','1.5.5',
    '(x','x)','()','x+)','(x)y2','X','x/2y','x/2(y+z)','x/(2)y','x++','sin(x)','sqrt(x)','x!','1e12',
    'x[0]','window.x','<img>','x;','x%2','x\\href{abc}{x}','π','∫x','∞','😀']){
    const result=score(s)
    assert.equal(result.state,'invalid',s)
    assert.equal(result.reason,'input',s)
    assert.equal(previewFormula(scalar,s),'',s)
  }
  assert.match(score('x/2y').note,/parentheses/)
  assert.match(velocity('t').note,/uppercase/)
  assert.match(previewFormula(motion,'(v-u)/T'),/\\frac/)
})

test('bounded input and bounded expansions fail with an invitation to edit',()=>{
  for(const s of ['x'.padEnd(145),'('.repeat(17)+'x'+')'.repeat(17),'2'.repeat(19),
    'x+'.repeat(56)+'x','(x+y+z+p+q)^12','(((x^12)^12)^12)','(999999999999999999^12)^12',
    '((x+y+z)^12*(x+y+z)^12)^2']){
    const r=score(s)
    assert.equal(r.state,'invalid',s)
    assert.equal(r.reason,'input',s)
    assert.equal(previewFormula(scalar,s),'',s)
  }
})
