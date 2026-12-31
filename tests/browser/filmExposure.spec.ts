import {test,expect} from '@playwright/test'

test('The side view keeps its center mark on resize and returns to the exact reading after looking through the lens',async({page:p})=>{
  await p.setViewportSize({width:1440,height:960})
  await p.emulateMedia({reducedMotion:'reduce'})
  await p.goto('/lesson/06-03')
  await p.getByLabel('At the center',{exact:true}).check()
  await p.getByRole('button',{name:'Test prediction'}).press('Enter')
  const film=p.locator('.cinema')
  const photo=film.locator('.center-shot')
  const pin=film.locator('.dial-pin')
  await expect(pin).toHaveText('3.13 mm')
  await expect(photo).toHaveAttribute('src',/take-first-wide-/)
  await expect(photo).toHaveAccessibleName(/500 mm.*3\.125 mm.*True scale/)
  await expect(film.locator('canvas.screen')).toHaveCount(0)
  await p.setViewportSize({width:390,height:844})
  await expect(photo).toHaveAttribute('src',/take-first-narrow-/)
  await expect(pin).toHaveText('3.13 mm')
  const at=await film.evaluate(el=>{
    const frame=el.getBoundingClientRect(),pin=el.querySelector('.dial-pin')!.getBoundingClientRect()
    return [(pin.left-frame.left)/frame.width,(pin.top-frame.top)/frame.height]
  })
  expect(at[0]).toBeCloseTo(.5,2)
  expect(at[1]).toBeCloseTo(.584,2)
  await film.getByRole('button',{name:'Through the lens'}).press('Enter')
  await expect(film.locator('.shot-reading')).toHaveText('3.13 mm')
  await film.getByRole('button',{name:'Side view'}).press('Enter')
  await expect(pin).toHaveText('3.13 mm')
  await p.getByRole('button',{name:'Adjust the rail'}).press('Enter')
  await p.getByLabel('Rotate the rail',{exact:true}).check()
  await p.getByRole('button',{name:'Run the shot'}).press('Enter')
  await expect(photo).toHaveAttribute('src',/take-comparison-narrow-/)
  await expect(pin).toHaveText('0.20 mm')
  await expect(film.locator('canvas.screen')).toHaveCount(0)
})

test.describe('Missing image',()=>{
  // A worker-controlled page may bypass network interception. Only the
  // failed-image fixture disables the worker. Test ordinary visits above.
  test.use({serviceWorkers:'block'})
  test('Losing a center frame keeps the engineering result and a keyboard retry',async({page:p})=>{
    await p.setViewportSize({width:390,height:844})
    let blocked=0
    await p.route('**/covers/take-first-*.webp',r=>{blocked++;return r.abort()})
    await p.goto('/lesson/06-03')
    await p.getByRole('button',{name:'Test prediction'}).click()
    const film=p.locator('.cinema')
    await expect(film.locator('.drawing-backup')).toContainText('3.125 mm')
    expect(blocked).toBeGreaterThan(0)
    await expect(p.getByRole('button',{name:'Adjust the rail'})).toBeVisible()
    await p.unroute('**/covers/take-first-*.webp')
    await film.getByRole('button',{name:'Retry film frame'}).press('Enter')
    await expect(film.getByRole('button',{name:'Through the lens'})).toBeFocused()
    await expect(film.locator('.dial-pin')).toHaveText('3.13 mm')
  })
})
