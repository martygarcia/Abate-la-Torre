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
  await page.getByRole('button', { name: 'Girar vida' }).click();
  await expect(page.getByRole('button', { name: 'Girar multiplicador' })).toBeVisible();
  const base = await page.locator('.outcome strong').textContent();
  await page.reload();
  await expect(page.locator('.outcome strong')).toHaveText(base!);
  await page.getByRole('button', { name: 'Girar multiplicador' }).click();
  await expect(page.getByText('Volver al mapa')).toBeVisible({ timeout: 8000 });
  await expect(page.getByRole('meter', { name: 'Vida' })).toHaveAttribute('aria-valuenow', '100');
  const shield = await page.locator('[data-shield]').getAttribute('data-shield');
  expect(Number(shield)).toBeGreaterThan(0);
  await expect(page.locator('.meter.armor strong')).toHaveText(shield!);
  await page.getByText('Volver al mapa').click();
  await page.locator('[data-state=available] a').first().click();
  await expect(page.locator('.player-panel .block-badge')).toHaveText(shield!);
  await expect(page.locator('.card')).toHaveCount(5);
  await page.locator('.target-btn').first().click();
  await expect(page.locator('.enemy-selected')).toHaveCount(1);
  await page.locator('.card').first().click();
  await expect(page.locator('.card')).toHaveCount(4);
  await page.locator('.end-turn-btn').click();
  await expect(page.locator('.turn-enemy')).toBeVisible();
  await expect(page.locator('.turn-player')).toBeVisible();
});

test('con movimiento reducido las ruletas entregan el premio sin esperar ni repetirlo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('music.muted', 'true');
    localStorage.setItem('map.current', 'h1');
    localStorage.setItem('map.pending', '/rest');
    localStorage.setItem('run.health', JSON.stringify({ wounds: 4, shield: 3 }));
  });
  await page.goto('/rest');
  await page.getByRole('button', { name: 'Girar vida' }).click();
  await page.getByRole('button', { name: 'Girar multiplicador' }).click();
  await expect(page.locator('app-rest-burst')).toHaveCount(0);
  await expect(page.getByRole('meter', { name: 'Vida' })).toHaveAttribute('aria-valuenow', '100');
  const shield = await page.locator('[data-shield]').getAttribute('data-shield');
  expect(Number(shield)).toBeGreaterThan(3);
  await page.reload();
  await expect(page.locator('[data-shield]')).toHaveAttribute('data-shield', shield!);
  await expect(page.getByRole('button', { name: /^Girar/ })).toHaveCount(0);
});
