import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';

async function treasure(page: Page, roll: number): Promise<void> {
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('map.pending', '/treasure');
    localStorage.setItem('map.current', 'a1');
  });
  await page.addInitScript((value) => {
    const random = Math.random;
    Math.random = () => (localStorage.getItem('map.pending') === '/treasure' ? value : random());
    const seen = new Set<string>();
    new MutationObserver(() => {
      const level = document.querySelector('main')?.getAttribute('data-level');
      if (level !== null && level !== undefined) seen.add(level);
      sessionStorage.setItem('levels', Array.from(seen).join(','));
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-level'] });
  }, roll);
  await page.goto('/treasure');
}

for (const [level, roll] of [0.2, 0.64, 0.9, 0.99].entries()) {
  const names = ['Común', 'Poco común', 'Rara', 'Jefe'];
  test('apertura automática · ' + names[level], async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await treasure(page, roll);
    await expect(page.getByRole('button', { name: /Golpear/ })).toHaveCount(0);
    const room = page.getByRole('main');
    const result = page.getByRole('heading', { level: 2 });
    await expect(result).toBeVisible({ timeout: 15000 });
    await expect(room.getByText(names[level], { exact: true })).toBeVisible();
    expect(await page.evaluate(() => sessionStorage.getItem('levels'))).toBe(
      Array.from({ length: level + 1 }, (_, i) => i).join(','),
    );
    await expect(page.getByRole('link', { name: 'Volver al mapa' })).toBeInViewport();
    const name = await result.textContent();
    expect(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('map.relics')!)))).toEqual(['a1']);
    await page.reload();
    await expect(result).toHaveText(name!.trim());
    await expect(room).toHaveAttribute('data-phase', 'done');
    expect(errors).toEqual([]);
  });
}

test('el movimiento reducido revela el premio directamente y conserva el silencio', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await treasure(page, 0.99);
  await expect(page.getByRole('heading', { name: 'Corona Dorada' })).toBeVisible();
  await page.getByRole('button', { name: 'Silenciar sonido' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Activar sonido' })).toBeVisible();
});

test('recargar durante la caída sin audio respeta el sorteo', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'AudioContext', { value: undefined }));
  await treasure(page, 0.99);
  await expect(page.getByRole('main')).toHaveAttribute('data-phase', 'busy');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Corona Dorada' })).toBeVisible();
});

test('el selector de prueba reproduce cada apertura sin consumir una sala real', async ({ page }) => {
  await page.goto('/home');
  await page.evaluate(() => {
    localStorage.setItem('map.relics', JSON.stringify({ a1: 'corona_dorada' }));
    localStorage.setItem('map.current', 'b1');
    localStorage.setItem('map.pending', '/treasure');
  });
  const saved = await page.evaluate(() => JSON.stringify(localStorage));
  await page.getByRole('link', { name: 'Probar cofres' }).click();
  const heading = page.getByRole('heading', { level: 2 });
  await expect(heading).toHaveCount(0);
  await page.getByRole('button', { name: 'Jefe', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Corona Dorada' })).toBeVisible({ timeout: 15000 });
  await page.getByRole('button', { name: 'Común', exact: true }).click();
  const repeat = page.getByRole('button', { name: 'Repetir prueba' });
  await expect(repeat).toBeVisible({ timeout: 8000 });
  await expect(heading).not.toHaveText('Corona Dorada');
  await repeat.click();
  await expect(repeat).toBeVisible({ timeout: 8000 });
  await page.getByRole('link', { name: 'Salir' }).click();
  await expect(page).toHaveURL(/\/home$/);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).toBe(saved);
});

test('volver de la prueba restaura el premio anterior', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await treasure(page, 0.2);
  const heading = page.getByRole('heading', { level: 2 });
  const name = await heading.innerText();
  await page.getByRole('link', { name: 'Probar cofres' }).click();
  await page.getByRole('button', { name: 'Jefe', exact: true }).click();
  await expect(heading).toHaveText('Corona Dorada');
  await page.getByRole('link', { name: 'Salir' }).click();
  await expect(heading).toHaveText(name);
});
