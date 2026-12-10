import { test, expect } from '@playwright/test';

test('deve exibir apenas martelos ao filtrar pela categoria Hammer', async ({ page }) => {
  await page.goto('/');

  const nomesDosProdutos = page.locator('[data-test="product-name"]');
  const produtoDeOutraCategoria = page.getByRole('heading', { name: 'Combination Pliers', exact: true });

  // Confirma que a listagem inicial carregou e contém um produto fora da categoria.
  await expect(produtoDeOutraCategoria).toBeVisible();

  const categoria = page.getByRole('checkbox', { name: 'Hammer', exact: true });
  await categoria.check();

  await expect(categoria).toBeChecked();
  await expect(produtoDeOutraCategoria).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Claw Hammer', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sledgehammer', exact: true })).toBeVisible();

  // Todos os nomes devem indicar martelos, sem fixar a quantidade do catálogo.
  await expect(nomesDosProdutos).not.toHaveCount(0);
  await expect(nomesDosProdutos.filter({ hasNotText: /hammer/i })).toHaveCount(0);
});
