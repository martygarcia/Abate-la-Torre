import { expect, test } from '@playwright/test';
test('una hoguera da bloqueo al siguiente combate', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Nueva partida').click();
  const inputs = page.locator('ion-modal input');
  for (const [i, name] of ['Luna', 'Luna', 'luna@example.com'].entries()) await inputs.nth(i).fill(name);
  await page.getByText('Comenzar', { exact: true }).click();
  await page.waitForURL('**/map');
  await page.evaluate(() =>
    localStorage.setItem('map.rooms', ['start', 'rest', ...Array(24).fill('battle'), 'boss'].join(',')),
  );
  await page.reload();
  await page.locator('[data-type=start] a').click();
  await page.locator('[data-state=available][data-type=rest] a').click();
  await page.getByText('Descansar', { exact: true }).click();
  await page.getByText('Volver al mapa').click();
  await page.locator('[data-state=available] a').first().click();
  await expect(page.locator('.player-panel .block-badge')).toContainText('10');
  await expect(page.locator('.card')).toHaveCount(5);
  await page.locator('.target-btn').first().click();
  await expect(page.locator('.enemy-selected')).toHaveCount(1);
  await page.locator('.card').first().click();
  await expect(page.locator('.card')).toHaveCount(4);
  await page.locator('.end-turn-btn').click();
  await expect(page.locator('.turn-enemy')).toBeVisible();
  await expect(page.locator('.turn-player')).toBeVisible();
});
