import { test, expect } from '@playwright/test';

test('deve adicionar o produto selecionado ao carrinho', async ({ page }) => {
  await page.goto('/');

  const produtoEsperado = 'Combination Pliers';
  const card = page.getByRole('link').filter({
    has: page.getByRole('heading', { name: produtoEsperado, exact: true })
  });
  await expect(card).toBeVisible();
  await card.click();

  await expect(page.getByRole('heading', {
    level: 1, name: produtoEsperado, exact: true
  })).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: 'Quantity', exact: true })).toHaveValue('1');

  const carrinho = page.getByRole('link', { name: 'cart', exact: true });
  // O contexto isolado inicia sem itens; a inclusão precisa alterar esse estado.
  await expect(carrinho).toHaveCount(0);

  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();

  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');
  await expect(carrinho.locator('[data-test="cart-quantity"]')).toHaveText('1');
  await carrinho.click();

  await expect(page).toHaveURL(/\/checkout$/);
  // Confirma o efeito no carrinho, além da mensagem de sucesso.
  await expect(page.locator('[data-test="product-title"]')).toHaveText([produtoEsperado]);
});
