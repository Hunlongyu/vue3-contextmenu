import { test, expect } from '@playwright/test'
test('viewport corners and scrollable menu', async ({ page }) => {
  await page.goto('/')
  const menu = page.getByRole('menu')
  await expect(menu).toBeVisible()
  for (const [x, y] of [
    [2, 70],
    [1276, 70],
    [2, 652],
    [1276, 652],
  ] as const) {
    await page.mouse.click(x, y, { button: 'right' })
    await expect(menu).toBeVisible()
    const b = (await menu.boundingBox())!
    expect(b.x).toBeGreaterThanOrEqual(5)
    expect(b.x + b.width).toBeLessThanOrEqual(1275)
    expect(b.y + b.height).toBeLessThanOrEqual(715)
    expect(b.y).toBeGreaterThanOrEqual(2)
  }
  await page.getByText('长菜单', { exact: true }).click()
  await page.keyboard.press('End')
  await expect(page.getByRole('menuitem', { name: '项目 48' })).toBeFocused()
  await page.getByText('项目 48').click()
  await expect(page.locator('output')).toContainText('项目 48')
  await expect(menu).toHaveCount(0)
})
test('mouse and keyboard nesting', async ({ page }) => {
  await page.goto('/')
  await page.getByText('新建', { exact: true }).hover()
  await page.getByText('更多格式').hover()
  await page.getByText('JSON').click()
  await expect(page.locator('output')).toHaveText('JSON')
  await page.getByText('多级', { exact: true }).click()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('menu')).toHaveCount(2)
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowLeft')
  await expect(page.getByRole('menu')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu')).toHaveCount(0)
})
test('legacy API, binding updates and cleanup', async ({ page }) => {
  await page.goto('/tests/fixture.html')
  const menu = page.getByRole('menu')
  await page.getByText('update').click()
  await page.getByText('first').press('Shift+F10')
  await expect(menu).toHaveAttribute('data-theme', 'dark')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(page.locator('output')).toHaveText('2-false')
  await expect(page.getByText('first')).toBeFocused()
  for (const label of ['direct', 'injected']) {
    await page.getByText(label, { exact: true }).click({ button: 'right' })
    await page.getByText('check').click()
    await expect(menu).toHaveCount(0)
  }
  await page.getByText('first').click({ button: 'right' })
  await page.getByText('remove').evaluate((el) => (el as HTMLElement).click())
  await expect(menu).toHaveCount(0)
})
test('data directive, disabled items and dismissal', async ({ page }) => {
  await page.goto('/tests/fixture.html')
  const open = () => page.getByText('second').click({ button: 'right' })
  await open()
  await page.getByText('toggle').click()
  await expect(page.locator('output')).toHaveText('-true')
  await open()
  await expect(page.getByRole('menuitemcheckbox')).toBeChecked()
  await expect(page.getByText('disabled')).toBeDisabled()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page.locator('output')).toHaveText('ran-true')
  await open()
  await page.evaluate(() => scrollTo(0, 80))
  await expect(page.getByRole('menu')).toHaveCount(0)
  await open()
  await page.setViewportSize({ width: 350, height: 450 })
  await expect(page.getByRole('menu')).toHaveCount(0)
})
test('small screen and system dark mode', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 600 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.getByRole('menu')).toHaveCSS('color', 'rgb(250, 250, 250)')
  await page.getByText('查看', { exact: true }).click()
  await page.getByText('大图标').click()
  await page.getByText('桌面', { exact: true }).click()
  await page.getByText('查看', { exact: true }).click()
  await expect(page.getByRole('menuitemradio').first()).toBeChecked()
})
test('toolbar, dynamic rows and outside dismissal', async ({ page }) => {
  await page.goto('/')
  await page.getByText('文件', { exact: true }).click()
  await page.getByText('剪切', { exact: true }).click()
  await expect(page.locator('output')).toContainText('项目资料 · 剪切')
  await page.getByText('表格', { exact: true }).click()
  await page.getByText('风景.png').click({ button: 'right' })
  await page.getByText('复制', { exact: true }).click()
  await expect(page.locator('output')).toContainText('风景.png · 复制')
  await page.getByText('桌面', { exact: true }).click()
  await page.mouse.click(250, 200)
  await expect(page.getByRole('menu')).toHaveCount(0)
})
test('hover changes only the background after keyboard navigation', async ({ page }) => {
  await page.goto('/')
  const view = page.getByRole('menuitem', { name: '查看', exact: true })
  const sort = page.getByRole('menuitem', { name: '排序方式', exact: true })
  await expect(view).toHaveCSS('outline-style', 'none')
  await page.keyboard.press('ArrowDown')
  await expect(sort).toHaveCSS('outline-style', 'solid')
  await sort.hover()
  await expect(sort).toHaveCSS('outline-style', 'none')
  await expect(sort).toHaveCSS('border-width', '0px')
  await expect(sort).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await page.getByText('名称', { exact: true }).hover()
  await expect(page.locator('.vcm-item:focus')).toHaveCSS('outline-style', 'none')
})
test('submenu overlaps the parent on either side and aligns to its row', async ({ page }) => {
  await page.goto('/')
  const menus = page.getByRole('menu')
  await expect(menus).toHaveCount(1)
  const sort = page.getByRole('menuitem', { name: '排序方式', exact: true })
  for (const x of [300, 1278]) {
    await page.mouse.click(x, 130, { button: 'right' })
    await sort.hover()
    await expect(menus).toHaveCount(2)
    const parent = (await menus.first().boundingBox())!
    const child = (await menus.last().boundingBox())!
    const row = (await sort.boundingBox())!
    expect(child.width).toBe(144)
    expect(child.y).toBe(row.y - 3)
    expect(child.x).toBe(x === 300 ? parent.x + parent.width - 10 : parent.x + 10 - child.width)
  }
})
test('nested directives in a child component and an outside click that stops bubbling', async ({
  page,
}) => {
  await page.goto('/tests/fixture.html')
  const menu = page.getByRole('menu')
  await expect(menu).toHaveCount(0)
  await page.getByText('inner', { exact: true }).click({ button: 'right' })
  await expect(menu).toHaveCount(1)
  await expect(menu).toHaveText('check')
  await page.getByText('outside').click()
  await expect(menu).toHaveCount(0)
  await page.getByTestId('outer').click({ position: { x: 5, y: 5 }, button: 'right' })
  await expect(menu).toContainText('more')
})
test('disabled cursor is visible and configurable', async ({ page }) => {
  await page.goto('/tests/fixture.html')
  await page.getByText('second').click({ button: 'right' })
  const disabled = page.getByRole('menuitem', { name: 'disabled' })
  await disabled.hover()
  await expect(disabled).toHaveCSS('cursor', 'not-allowed')
  await page.addStyleTag({ content: ':root{--vcm-disabled-cursor:help}' })
  await expect(disabled).toHaveCSS('cursor', 'help')
})
test('submenus have their own backdrop over page content', async ({ page }) => {
  await page.goto('/')
  await page.getByText('新建', { exact: true }).hover()
  await page.getByText('更多格式').hover()
  await expect(page.getByRole('menu')).toHaveCount(3)
  for (const panel of await page.getByRole('menu').all()) {
    await expect(panel).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  }
})
test('both themes blur the backdrop without fading the text', async ({ page }) => {
  await page.goto('/')
  await page.getByText('排序方式', { exact: true }).hover()
  const panels = page.getByRole('menu')
  await expect(panels).toHaveCount(2)
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const panel of await panels.all()) {
      await expect(panel).toHaveCSS('backdrop-filter', /blur\(24px\)/)
      await expect(panel).toHaveCSS('background-color', /rgba\(.*0\.8[02]?\)/)
      await expect(panel).toHaveCSS('opacity', '1')
    }
  }
})
