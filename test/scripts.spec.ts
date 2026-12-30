import { expect, test } from '@playwright/test'
import type { BrowserContext, Page } from '@playwright/test'

const SCRIPT_URL = 'https://example.com/optional.js'
const CONSENT_ALL = 'noncc_fmodule-added-cookie'

const setConsent = (
  context: BrowserContext,
  baseURL: string,
  cookies: Record<string, string>,
) =>
  context.addCookies(
    Object.entries(cookies).map(([name, value]) => ({
      name,
      value,
      url: baseURL,
    })),
  )

const getScripts = (page: Page) =>
  page.locator(`head script[src="${SCRIPT_URL}"]`)

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort())
})

test('script of an accepted cookie loads again on the next page load', async ({
  page,
}) => {
  await page.goto('/')
  await expect(getScripts(page)).toHaveCount(0)
  await page.locator('.cookieControl__BarButtons button').first().click()
  await expect(getScripts(page)).toHaveCount(1)

  await page.reload()
  await expect(page.locator('.cookieControl__ControlButton')).toBeVisible()
  await expect(getScripts(page)).toHaveCount(1)
})

test('script is not added a second time when another cookie is enabled', async ({
  baseURL,
  context,
  page,
}) => {
  await setConsent(context, baseURL!, { ncc_c: CONSENT_ALL, ncc_e: 'n~o' })
  await page.goto('/')
  await expect(getScripts(page)).toHaveCount(1)

  await page.locator('.cookieControl__ControlButton').click()
  await page
    .locator('.cookieControl__Modal')
    .getByRole('button', { name: 'Accept all' })
    .click()
  await expect
    .poll(
      async () =>
        (await context.cookies()).find(({ name }) => name === 'ncc_e')?.value,
    )
    .toContain('module-added-cookie')
  await expect(getScripts(page)).toHaveCount(1)
})

for (const [title, cookies] of [
  ['declined', { ncc_c: '0' }],
  ['not enabled', { ncc_c: CONSENT_ALL, ncc_e: 'n' }],
  ['given for an outdated configuration', { ncc_c: 'no', ncc_e: 'n~o' }],
] as const) {
  test(`script does not load when consent was ${title}`, async ({
    baseURL,
    context,
    page,
  }) => {
    await setConsent(context, baseURL!, cookies)
    await page.goto('/')
    await expect(page.locator('html[data-v-app], #__nuxt')).toBeVisible()
    await page.waitForLoadState('networkidle')
    await expect(getScripts(page)).toHaveCount(0)
  })
}
