import {test,expect} from '@playwright/test'

// macOS WebKit uses Option+Tab to include links when full keyboard
// navigation is off. Chromium, Firefox and Linux WebKit use ordinary Tab.
const tabLinks=(browser:string)=>browser==='webkit'&&process.platform==='darwin'?'Alt+Tab':'Tab'

test('Search takes focus on request, closes to its trigger and leaves printable keys alone',async({page})=>{
  await page.goto('/')
  const button=page.getByRole('button',{name:'Index',exact:true})
  await button.focus()
  await page.keyboard.press('/')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.keyboard.press('Control+k')
  const dialog=page.getByRole('dialog',{name:'Index',exact:true})
  const input=dialog.getByRole('searchbox')
  await expect(input).toBeFocused()
  await page.keyboard.type('06.03')
  await expect(dialog.getByRole('link',{name:/06.03/}).first()).toBeVisible()
  await page.keyboard.press('Escape')
  // Native search controls may clear their query on the first Escape.
  if(await dialog.isVisible())await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(button).toBeFocused()
  await button.press('Enter')
  await expect(input).toBeFocused()
  await input.fill('06.03')
  await dialog.locator('a[href="/lesson/06-03"]').press('Enter')
  await expect(page).toHaveURL(/\/lesson\/06-03$/)
  await expect(page.locator('main#content')).toBeFocused()
  await expect(dialog).toHaveCount(0)
})

test('Keyboard users can leave the phone menu or open the index without losing their place',async({page,browserName})=>{
  // The navigation overflows here. Firefox can add a tab stop on a
  // scrollable container, even with focusable child links.
  await page.setViewportSize({width:360,height:600})
  await page.goto('/practice')
  const button=page.getByRole('button',{name:/Account and workshop menu/i})
  const menu=page.getByRole('navigation',{name:'All areas'})
  await button.press('Enter')
  await expect(button).toHaveAttribute('aria-expanded','true')
  await expect(menu).toBeVisible()
  await expect(button).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(button).toBeFocused()
  await expect(menu).toHaveCount(0)
  await button.press('Enter')
  await menu.getByRole('button',{name:'Search the index'}).press('Enter')
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(button).toBeFocused()
  await button.press('Enter')
  await menu.getByRole('link').last().press(tabLinks(browserName))
  await expect(menu).toHaveCount(0)
})

test('A direct link focuses the requested chapter even when its module arrives late',async({page,browserName})=>{
  test.skip(!!process.env.MM_TEST_URL,'Holds the production module while exercising the shell.')
  let release!:()=>void
  const gate=new Promise<void>(resolve=>{release=resolve})
  await page.route(/\/assets\/Learn-[\w-]+\.js$/,async route=>{
    await gate
    await route.continue()
  })
  try{
    await page.goto('/learn#chapter-10',{waitUntil:'commit'})
    await expect(page.locator('main#content .loading')).toBeVisible()
    // Explicitly simulate a network slower than the old fixed scroll delay.
    await page.waitForTimeout(475)
  }finally{release()}
  const section=page.locator('#chapter-10')
  await expect(section).toBeFocused()
  await expect(section).toBeInViewport()
  await page.keyboard.press(tabLinks(browserName))
  await expect(section.getByRole('link').first()).toBeFocused()
})

test('Invalid lesson, tool, and nested paths show a route back to the index',async({page})=>{
  await page.goto('/index/ghost')
  for(const path of ['/index/ghost','/harder/06-03/orphan','/challenge/11-04/extra','/progress//bad','/lesson/13-02']){
    await page.evaluate(to=>{history.replaceState({},'',to);window.dispatchEvent(new PopStateEvent('popstate'))},path)
    await expect(page.locator('main#content h1')).toContainText('isn’t in this edition')
    await expect(page.getByRole('link',{name:'Open the index'})).toHaveAttribute('href','/index')
  }
})
