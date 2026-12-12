const { test, expect } = require('@playwright/test');
const path = require('path');
const proxy = require('../../proxy.config.json');

async function captureMaterial(page, name) {
  const filename = `${test.info().project.name}-${name}.png`;
  const destination = process.env.MATERIAL_SCREENSHOT_DIR
    ? path.join(process.env.MATERIAL_SCREENSHOT_DIR, filename)
    : test.info().outputPath(filename);
  await page.screenshot({ path: destination, fullPage: true });
}

const park = {
  id: 'baseline-park',
  name: 'Baseline Park',
  description: 'Phase 13 fixture',
  address: { state: 'Washington', city: 'Seattle' },
  album: { images: [{ link: 'https://images.example.test/park.png', description: '' }] }
};

async function mockApi(page, mode = 'success') {
  await page.route('https://www.youtube.com/**', route => route.fulfill({ body: '' }));
  await page.route('https://images.example.test/**', route => route.fulfill({
    contentType: 'image/png',
    body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aZkAAAAASUVORK5CYII=', 'base64')
  }));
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
  await expect(page.locator('.paragraph').first()).toHaveCSS('font-family', 'Roboto, "Helvetica Neue", sans-serif');
  await expect(page.locator('.paragraph').first()).toHaveCSS('line-height', 'normal');
  await expect(page.locator('.overlay')).toHaveCount(0);
  const layout = page.locator('.sidenav-layout');
  await expect(layout).toHaveCSS('display', 'flex');
  await expect(layout).toHaveCSS('flex-direction', 'column');
  await expect(layout).toHaveCSS('box-sizing', 'border-box');
  await expect(layout).toHaveCSS('min-height', '100%');
  await expect(layout).toHaveCSS('min-width', '100%');
  await captureMaterial(page, 'homepage');
  await page.locator('.navbutton').click();
  const sidenav = page.locator('mat-sidenav');
  await expect(sidenav).toBeVisible();
  await captureMaterial(page, 'sidenav');
  await sidenav.focus();
  await page.keyboard.press('Escape');
  await expect(sidenav).toBeHidden();
  await page.locator('.navbutton').click();
  await expect(sidenav).toBeVisible();
  await sidenav.locator('mat-expansion-panel-header').filter({ hasText: 'Washington' }).click();
  await expect(page).toHaveURL(/\/skateparks\/Washington$/);
  await page.goto('/skateparks/Washington/Seattle');
  await expect(page.getByRole('menuitem', { name: 'Baseline Park' })).toBeVisible();
  const imageRequest = page.waitForRequest('https://images.example.test/park.png');
  await page.getByRole('menuitem', { name: 'Baseline Park' }).click();
  await expect(page).toHaveURL(/\/skateparks\/Washington\/Seattle\/Baseline%20Park$/);
  await expect(page.locator('skatepark mat-card-title')).toHaveText('Baseline Park');
  await expect(page.locator('skatepark mat-card-actions .content-image')).toBeEmpty();
  expect((await imageRequest).headers().referer).toBeUndefined();
  await page.reload();
  await expect(page.locator('skatepark mat-card-title')).toHaveText('Baseline Park');
  await captureMaterial(page, 'park');
  expect(errors).toEqual([]);
});

test('development proxy matches nested API routes', () => {
  const paths = ['/api/skateparks', '/api/skateparks/AK/Girdwood/Girdwood%20Skatepark'];
  for (const pathname of paths) {
    expect(Object.keys(proxy).some(context => pathname.startsWith(context))).toBe(true);
  }
});

test('empty API results finish loading', async ({ page }) => {
  await mockApi(page, 'empty');
  await page.goto('/');
  await expect(page.locator('.overlay')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Velkommen!' })).toBeVisible();
  await page.locator('.navbutton').click();
  await expect(page.locator('mat-sidenav mat-expansion-panel')).toHaveCount(0);
});

test('loading overlay stays visible until the API responds', async ({ page }) => {
  await mockApi(page);
  let releaseResponse;
  const pendingResponse = new Promise(resolve => { releaseResponse = resolve; });
  await page.route('**/api/skateparks', async route => {
    await pendingResponse;
    await route.fulfill({ json: {} });
  });
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.overlay')).toBeVisible();
    await expect(page.locator('mat-progress-spinner')).toBeVisible();
  } finally {
    releaseResponse();
  }
  await expect(page.locator('.overlay')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Velkommen!' })).toBeVisible();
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