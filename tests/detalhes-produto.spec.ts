import { expect } from '@playwright/test';
import { test } from '../scripts/image-diagnostics';

test('deve exibir os detalhes do produto selecionado na listagem', async ({ page }) => {
  await page.goto('/');

  const card = page.getByRole('link').filter({
    has: page.getByRole('heading', { name: 'Combination Pliers', exact: true })
  });

  await expect(card).toBeVisible();
  const nomeNoCard = card.locator('[data-test="product-name"]');
  const precoNoCard = card.locator('[data-test="product-price"]');
  await expect(precoNoCard).toHaveText(/^\s*\$\s*\d+\.\d{2}\s*$/);

  const nomeEsperado = (await nomeNoCard.innerText()).trim();
  const precoEsperado = (await precoNoCard.innerText()).replace('$', '').trim();
  const destino = await card.getAttribute('href');
  expect(destino).toMatch(/^\/product\/[^/]+$/);

  await card.click();

  await expect(page).toHaveURL(new URL(destino!, page.url()).href);
  await expect(page.getByRole('heading', { level: 1, name: nomeEsperado, exact: true })).toBeVisible();
  await expect(page.locator('[data-test="unit-price"]')).toHaveText(precoEsperado);

  const imagem = page.getByRole('img', { name: nomeEsperado, exact: true });
  await expect(imagem).toBeVisible();
  await expect.poll(() => imagem.evaluate((element: HTMLImageElement) =>
    element.complete && element.naturalWidth > 0
  )).toBe(true);
  await expect(page.getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();
});
