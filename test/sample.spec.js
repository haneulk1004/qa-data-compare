const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const pageUrl = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

test('샘플 데이터의 기대 건수를 구분한다', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto(pageUrl);
  await page.locator('#hero-sample').click();
  await page.locator('#run-compare').click();

  await expect(page.locator('#summary')).toContainText('틀린 곳 4건');
  await expect(page.locator('#summary')).toContainText('누락 2건');
  await expect(page.locator('#summary')).toContainText('중복 1건');
  await expect(page.locator('#summary')).toContainText('확인 필요 5건');
  await expect(page.locator('#summary')).toContainText('정상 18건');
  await expect(page.locator('#result-body')).toContainText('R005');
  expect(errors).toEqual([]);
});

test('Excel 라이브러리가 없어도 샘플과 붙여넣기 경로는 열린다', async ({ page }) => {
  await page.route('**/xlsx.full.min.js', (route) => route.abort());
  await page.goto(pageUrl);
  await expect(page.locator('#hero-sample')).toBeVisible();
  await page.locator('#hero-sample').click();
  await page.locator('#run-compare').click();
  await expect(page.locator('#summary')).toContainText('틀린 곳 4건');
});
