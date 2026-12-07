const { test, expect } = require('@playwright/test');

const park = {
  id: 'baseline-park',
  name: 'Baseline Park',
  description: 'Phase 13 fixture',
  address: { state: 'Washington', city: 'Seattle' },
  album: { images: [] }
};

async function mockApi(page, mode = 'success') {
  await page.route('https://www.youtube.com/**', route => route.fulfill({ body: '' }));
  await page.route('**/api/**', async route => {
    if (mode === 'failure') {
      await route.fulfill({ status: 500, json: { message: 'Fixture API failure' } });
      return;
    }
    const pathname = decodeURIComponent(new URL(route.request().url()).pathname);
    let body;
    if (pathname === '/api/skateparks') {
      body = mode === 'empty' ? {} : { Washington: { Seattle: [park] } };
    } else if (pathname === '/api/skateparks/Washington') {
      body = { Seattle: [park] };
    } else if (pathname === '/api/skateparks/Washington/Seattle') {
      body = [park];
    } else if (pathname === '/api/skateparks/Washington/Seattle/Baseline Park') {
      body = park;
    } else {
      throw new Error(`Unexpected API request: ${pathname}`);
    }
    await route.fulfill({ json: body });
  });
}

test('homepage, sidenav, state, city, park, and route reload', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await mockApi(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Velkommen!' })).toBeVisible();
  await expect(page.locator('.overlay')).toHaveCount(0);
  await page.locator('.navbutton').click();
  const sidenav = page.locator('mat-sidenav');
  await expect(sidenav).toBeVisible();
  await sidenav.locator('mat-expansion-panel-header').filter({ hasText: 'Washington' }).click();
  await expect(page).toHaveURL(/\/skateparks\/Washington$/);
  await page.goto('/skateparks/Washington/Seattle');
  await expect(page.getByRole('menuitem', { name: 'Baseline Park' })).toBeVisible();
  await page.getByRole('menuitem', { name: 'Baseline Park' }).click();
  await expect(page).toHaveURL(/\/skateparks\/Washington\/Seattle\/Baseline%20Park$/);
  await expect(page.locator('skatepark mat-card-title')).toHaveText('Baseline Park');
  await page.reload();
  await expect(page.locator('skatepark mat-card-title')).toHaveText('Baseline Park');
  await page.screenshot({ path: test.info().outputPath('park.png'), fullPage: true });
  expect(errors).toEqual([]);
});

test('empty API results finish loading', async ({ page }) => {
  await mockApi(page, 'empty');
  await page.goto('/');
  await expect(page.locator('.overlay')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Velkommen!' })).toBeVisible();
  await page.locator('.navbutton').click();
  await expect(page.locator('mat-sidenav mat-expansion-panel')).toHaveCount(0);
});

test('API failures finish loading without unhandled exceptions', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await mockApi(page, 'failure');
  await page.goto('/');
  await expect(page.locator('.overlay')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Velkommen!' })).toBeVisible();
  expect(errors).toEqual([]);
});