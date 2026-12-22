import { expect, test } from '@playwright/test';

test('la recompensa se conserva al recargar y se añade al siguiente combate', async ({ page }) => {
  await page.route('**/assets/data/enemies.json', (route) =>
    route.fulfill({
      json: {
        enemies: [
          {
            name: 'Guardia',
            img: 'assets/enemies/esbirro_torre.png',
            tier: 'normal',
            minFloor: 1,
            maxFloor: 9,
            baseMaxHp: 1,
            initialBlock: 0,
            critChance: 0,
            actions: [{ type: 'attack', name: 'Golpe', baseDamage: 1 }],
          },
        ],
      },
    }),
  );
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('map.current', 'a1');
    localStorage.setItem('map.pending', '/game');
    localStorage.setItem('map.rooms', ['start', ...Array(25).fill('battle'), 'boss'].join(','));
  });
  await page.goto('/game');
  await expect(page.locator('.deck-label')).toHaveText('Mazo: 10');
  await page.locator('.target-btn').click();
  await page.locator('.card-attack').first().click();
  const choices = page.locator('.reward');
  await expect(choices).toHaveCount(3);
  const names = await choices.locator('.card-name').allTextContents();
  expect(new Set(names).size).toBe(3);
  await page.reload();
  await expect(choices.locator('.card-name')).toHaveText(names);
  const add = page.getByRole('button', { name: 'Añadir al mazo' });
  await expect(add).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Sustituir carta' })).toHaveCount(0);
  await choices.nth(1).click();
  await expect(choices.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await choices.first().click();
  await expect(choices.nth(1)).toHaveAttribute('aria-pressed', 'false');
  await expect(choices.first()).toHaveAttribute('aria-pressed', 'true');
  await add.click();
  await page.waitForURL('**/map');
  await page.locator('[data-state=available] a').first().click();
  await expect(page.locator('.deck-label')).toHaveText('Mazo: 11');
  await expect(page.locator('.hand-cards .card')).toHaveCount(5);
});

test('se puede superar el antiguo límite y empezar otra partida con el mazo inicial', async ({ page }) => {
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('map.current', 'a1');
    localStorage.setItem('map.encounter', 'elite');
    localStorage.setItem('player_data', JSON.stringify({ nickname: 'Luna' }));
    localStorage.setItem('run.cards', JSON.stringify({ room: 'a1', deck: Array(25).fill(1), offers: [59, 77, 83] }));
  });
  await page.goto('/map');
  await expect(page.locator('.reward-kicker')).toContainText('Élite');
  await expect(page.locator('.reward-kicker')).toContainText('25 cartas');
  await expect(page.getByRole('button', { name: 'Saltar recompensa' })).toBeVisible();
  await page.getByRole('button', { name: /Daga Envenenada/ }).click();
  await page.getByRole('button', { name: 'Añadir al mazo' }).click();
  await page.waitForURL('**/map');
  const deck = await page.evaluate(() => JSON.parse(localStorage.getItem('run.cards')!).deck);
  expect(deck).toEqual([...Array(25).fill(1), 59]);
  await page.goto('/home');
  await page.getByText('Nueva partida').click();
  const inputs = page.locator('ion-modal input');
  for (const [i, name] of ['Luna', 'Luna', 'luna@example.com'].entries()) await inputs.nth(i).fill(name);
  await page.getByText('Comenzar', { exact: true }).click();
  await page.waitForURL('**/map');
  expect(await page.evaluate(() => localStorage.getItem('run.cards'))).toBeNull();
});

test('Ganar abre las recompensas sin tener que jugar cartas', async ({ page }) => {
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('map.current', 'a1');
    localStorage.setItem('map.pending', '/game');
  });
  await page.goto('/game');
  await page.getByRole('button', { name: 'Ganar', exact: true }).click();
  await expect(page.locator('.reward')).toHaveCount(3);
  await page.locator('.reward').first().click();
  await page.getByRole('button', { name: 'Añadir al mazo' }).click();
  await page.waitForURL('**/map');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('run.cards')!).deck)).toHaveLength(11);
});

test('saltar una recompensa mantiene todo el mazo y permite seguir al mapa', async ({ page }) => {
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('map.current', 'a1');
    localStorage.setItem('run.cards', JSON.stringify({ room: 'a1', deck: Array(30).fill(1), offers: [60, 78, 91] }));
  });
  await page.goto('/game');
  await expect(page.locator('.reward-kicker')).toContainText('30 cartas');
  await page.getByRole('button', { name: 'Saltar recompensa' }).click();
  await page.waitForURL('**/map');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('run.cards')!));
  expect(saved.deck).toEqual(Array(30).fill(1));
  expect(saved.offers).toEqual([]);
});
