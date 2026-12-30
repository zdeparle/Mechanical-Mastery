import assert from 'node:assert/strict'
import {test} from 'node:test'
import {proposedEntries,type NumberField} from '../../src/degree/numericRewrite'
import {readQuantity} from '../../src/degree/discrete'

const entries=(text:string,f:NumberField={unit:'mm'})=>proposedEntries(f,text).map(p=>p.entry)
test('grouping and decimal commas require an explicit choice, including signs, thin spaces and exponents',()=>{
  const pairs:[string,string[]][]=[
    ['1,250 mm',['1.250 mm','1250 mm']],['+2,015e-3 m',['+2.015e-3 m','+2015e-3 m']],
    ['−18,007.5 mm',['-18007.5 mm']],['18.007,5 mm',['18007.5 mm']],
    ['18 007,5 mm',['18007.5 mm']],['18 007.5 mm',['18007.5 mm']],
    ['1 400 000 μm',['1400000 μm']],['1.400.000 μm',['1400000 μm']],
    ['3,400,500μm',['3400500μm']],['0,25 cm',['0.25 cm']],[',25 m',['.25 m']]
  ]
  for(const [text,options] of pairs){
    assert('error' in readQuantity({unit:'mm'},text),text)
    assert.deepEqual(entries(text),options,text)
    for(const edit of options)assert(!('error' in readQuantity({unit:'mm'},edit)),text)
  }
  assert.deepEqual(entries('USD 1,200.50',{unit:'USD'}),['USD 1200.50'])
})
test('integer fractions retain every terminating place and identify rounded approximations',()=>{
  assert.deepEqual(entries('−3/8 mm'),['-0.375 mm'])
  assert.deepEqual(entries('15 ⁄ 1000 mm'),['0.015 mm'])
  assert.deepEqual(entries('9/3'),['3'])
  assert.deepEqual(entries('0/4'),['0'])
  assert.deepEqual(entries('1/115292150460684697'),[])
  const exact={unit:'mm',context:'length limit'} as const
  assert.deepEqual(entries('1/36028797018963968 mm',exact),['0.0000000000000000277555756156289135105907917022705078125 mm'])
  assert.deepEqual(entries('1/3 mm',exact),[])
  assert.deepEqual(proposedEntries({unit:'mm'},'2/3 mm'),[{entry:'0.666666666666667 mm',why:'rounded fraction'}])
  assert.deepEqual(entries('1/3',{unit:'count',discrete:{count:['items']}}),[])
  assert.deepEqual(entries('3/2',{unit:'count',discrete:{count:['items']}}),[])
})
test('an existing decimal, another dimension or an expression offers no inferred correction',()=>{
  for(const input of ['1.234 mm','0.015','1.234e3 μm','1,250 W','1,250 mm/s','10/3 s','1 + 1','1/2+1/3',
    '1,23,456 mm','7/0 mm','3/2m','1/2/s','1/2 1/s','(1,200) mm','<img>','1,25e999999 mm','1,25 mm'.padStart(101)]){
    assert.deepEqual(entries(input),[],input)
  }
  assert.deepEqual(entries('1,20%',{unit:'N'}),[])
  assert.deepEqual(entries('1/2',{unit:'mm',context:'length limit'}),['0.5'])
})
test('the notation menu has no access to correctness or tolerance',()=>{
  const a={unit:'mm',value:1250,abs:1},b={unit:'mm',value:1.25,abs:0}
  assert.deepEqual(proposedEntries(a,'1,250'),proposedEntries(b,'1,250'))
})
