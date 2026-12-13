import { test, expect } from '@playwright/test';

test('deve exibir produto, quantidade e precos corretos no carrinho', async ({ page }) => {
  await page.goto('/');

  const produtoEsperado = 'Combination Pliers';
  const quantidadeEsperada = 3;
  const card = page.getByRole('link').filter({
    has: page.getByRole('heading', { name: produtoEsperado, exact: true })
  });
  await expect(card).toBeVisible();

  // O valor de referência vem do catálogo, antes de consultar o carrinho.
  const precoNoCard = card.locator('[data-test="product-price"]');
  await expect(precoNoCard).toHaveText(/^\s*\$\s*\d+\.\d{2}\s*$/);
  const precoUnitarioEsperado = (await precoNoCard.innerText()).replace('$', '').trim();
  const precoUnitarioEmCentavos = Number(precoUnitarioEsperado.replace('.', ''));
  const totalEmCentavos = precoUnitarioEmCentavos * quantidadeEsperada;
  const totalEsperado = `$${Math.floor(totalEmCentavos / 100)}.${String(totalEmCentavos % 100).padStart(2, '0')}`;

  await card.click();
  await expect(page.getByRole('heading', {
    level: 1, name: produtoEsperado, exact: true
  })).toBeVisible();
  await expect(page.locator('[data-test="unit-price"]')).toHaveText(precoUnitarioEsperado);

  const carrinho = page.getByRole('link', { name: 'cart', exact: true });
  await expect(carrinho).toHaveCount(0);
  const quantidade = page.getByRole('spinbutton', { name: 'Quantity', exact: true });
  await quantidade.fill(String(quantidadeEsperada));
  await expect(quantidade).toHaveValue(String(quantidadeEsperada));
  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();

  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');
  await expect(carrinho.locator('[data-test="cart-quantity"]')).toHaveText(String(quantidadeEsperada));
  await carrinho.click();
  await expect(page).toHaveURL(/\/checkout$/);

  await expect(page.locator('[data-test="product-title"]')).toHaveText([produtoEsperado]);
  const linhaDoProduto = page.getByRole('row').filter({
    has: page.getByRole('cell', { name: produtoEsperado, exact: true })
  });
  await expect(linhaDoProduto.getByRole('spinbutton', {
    name: `Quantity for ${produtoEsperado}`, exact: true
  })).toHaveValue(String(quantidadeEsperada));
  await expect(linhaDoProduto.locator('[data-test="product-price"]')).toHaveText(`$${precoUnitarioEsperado}`);
  await expect(linhaDoProduto.locator('[data-test="line-price"]')).toHaveText(totalEsperado);
  await expect(page.locator('[data-test="cart-total"]')).toHaveText(totalEsperado);
});
