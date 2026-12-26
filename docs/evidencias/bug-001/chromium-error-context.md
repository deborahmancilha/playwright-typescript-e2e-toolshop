# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: busca-produto.spec.ts >> deve exibir Claw Hammer with Shock Reduction Grip ao pesquisar por Claw Hammer with Shock Reduction Grip
- Location: tests\busca-produto.spec.ts:20:7

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-test="product-name"]').filter({ hasText: 'Claw Hammer with Shock Reduction Grip' })
Expected: "Claw Hammer with Shock Reduction Grip"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('[data-test="product-name"]').filter({ hasText: 'Claw Hammer with Shock Reduction Grip' }) with timeout 5000ms
  - waiting for locator('[data-test="product-name"]').filter({ hasText: 'Claw Hammer with Shock Reduction Grip' })

```

```yaml
- text: View the
- link "Documentation":
  - /url: https://testsmith-io.github.io/practice-software-testing/#/
- text: for this application. Practice Black Box Testing & Bug Hunting
- button "Testing Guide"
- button "🐛 Bug Hunting"
- navigation:
  - link "Practice Software Testing - Toolshop":
    - /url: /
    - img
  - menubar "Main menu":
    - menuitem "Home":
      - link "Home":
        - /url: /
    - menuitem "Categories":
      - button "Categories"
    - menuitem "Contact":
      - link "Contact":
        - /url: /contact
    - menuitem "Sign in":
      - link "Sign in":
        - /url: /auth/login
  - button "Select language": EN
- heading "Practice Software Testing - Toolshop" [level=1]
- paragraph:
  - img "Banner"
- separator
- text: Enjoyed testing this app? Level up with hands-on software testing courses.
- link "Explore courses":
  - /url: https://onlinecourses.testsmith.io/?utm_source=pst&utm_medium=homepage&utm_campaign=app_promo
- heading "Sort" [level=4]
- separator
- combobox "sort":
  - option [selected]
  - option "Name (A - Z)"
  - option "Name (Z - A)"
  - option "Price (High - Low)"
  - option "Price (Low - High)"
  - option "CO₂ Rating (A - E)"
  - option "CO₂ Rating (E - A)"
- heading "Price Range" [level=4]
- separator
- slider "ngx-slider"
- slider "ngx-slider-max"
- text: 0 200 1 100
- heading "Search" [level=4]
- separator
- text: Search
- textbox "Search"
- button "X"
- button "Search"
- heading "Filters" [level=4]
- separator
- heading "By category:" [level=4]
- group "Categories":
  - text: Categories
  - checkbox "Hand Tools"
  - text: Hand Tools
  - list:
    - group "Categories":
      - text: Categories
      - checkbox "Hammer"
      - text: Hammer
      - checkbox "Hand Saw"
      - text: Hand Saw
      - checkbox "Wrench"
      - text: Wrench
      - checkbox "Screwdriver"
      - text: Screwdriver
      - checkbox "Pliers"
      - text: Pliers
      - checkbox "Chisels"
      - text: Chisels
      - checkbox "Measures"
      - text: Measures
  - checkbox "Power Tools"
  - text: Power Tools
  - list:
    - group "Categories":
      - text: Categories
      - checkbox "Grinder"
      - text: Grinder
      - checkbox "Sander"
      - text: Sander
      - checkbox "Saw"
      - text: Saw
      - checkbox "Drill"
      - text: Drill
  - checkbox "Other"
  - text: Other
  - list:
    - group "Categories":
      - text: Categories
      - checkbox "Tool Belts"
      - text: Tool Belts
      - checkbox "Storage Solutions"
      - text: Storage Solutions
      - checkbox "Workbench"
      - text: Workbench
      - checkbox "Safety Gear"
      - text: Safety Gear
      - checkbox "Fasteners"
      - text: Fasteners
- heading "By brand:" [level=4]
- group "Brands":
  - text: Brands
  - checkbox "ForgeFlex Tools"
  - text: ForgeFlex Tools
  - checkbox "MightyCraft Hardware"
  - text: MightyCraft Hardware
- heading "Sustainability:" [level=4]
- group "Eco-Friendly Products":
  - text: Eco-Friendly Products
  - checkbox "Show only eco-friendly products"
  - text: Show only eco-friendly products
- 'heading "Searched for: Claw Hammer with Shock Reduction Grip" [level=3]'
- paragraph: 0 products found for 'Claw Hammer with Shock Reduction Grip'
- text: There are no products found.
- contentinfo:
  - text: Learn & Explore
  - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more":
    - /url: https://onlinecourses.testsmith.io
  - link "API Spector Open-source API testing, mocking and contract testing":
    - /url: https://api-spector.dev
  - link "GitHub Source code, issues and contributions":
    - /url: https://github.com/testsmith-io/practice-software-testing
  - text: This is a DEMO application, used for software testing training purpose. |
  - link "Privacy Policy":
    - /url: /privacy
  - text: "| Banner photo by"
  - link "Barn Images":
    - /url: https://unsplash.com/@barnimages
  - text: "on"
  - link "Unsplash":
    - /url: https://unsplash.com/photos/t5YUoHW6zRo
  - text: . v2.5 | Built 2026-11-26 | Angular 20.0.5
- button "Open chat":
  - img
- button "Show live shop activity"
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const cenariosDeBusca = [
  4  |   {
  5  |     termo: 'Cutters',
  6  |     produtoEsperado: 'Bolt Cutters'
  7  |   },
  8  |   {
  9  |     termo: 'Claw Hammer with Shock Reduction Grip',
  10 |     produtoEsperado: 'Claw Hammer with Shock Reduction Grip'
  11 |   },
  12 |   {
  13 |     termo: 'Combination Pliers',
  14 |     produtoEsperado: 'Combination Pliers'
  15 |   }
  16 | ];
  17 | 
  18 | for (const cenario of cenariosDeBusca) {
  19 | 
  20 |   test(`deve exibir ${cenario.produtoEsperado} ao pesquisar por ${cenario.termo}`, async ({ page }) => {
  21 | 
  22 |     await page.goto('/');
  23 | 
  24 |     // Aguarda a listagem inicial para não interagir durante sua montagem.
  25 |     await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
  26 | 
  27 |     await page
  28 |       .locator('[data-test="search-query"]')
  29 |       .fill(cenario.termo);
  30 | 
  31 |     const respostaDaBusca = page.waitForResponse(response =>
  32 |       new URL(response.url()).pathname === '/products/search' &&
  33 |       response.request().postDataJSON()?.q === cenario.termo
  34 |     );
  35 | 
  36 |     await page
  37 |       .locator('[data-test="search-submit"]')
  38 |       .click();
  39 | 
  40 |     const resposta = await respostaDaBusca;
  41 |     await resposta.finished();
  42 |     await expect(page.getByRole('heading', {
  43 |       name: `Searched for: ${cenario.termo}`,
  44 |       exact: true
  45 |     })).toBeVisible();
  46 | 
  47 |     const produto = page
  48 |       .locator('[data-test="product-name"]')
  49 |       .filter({ hasText: cenario.produtoEsperado });
  50 | 
> 51 |     await expect(produto).toHaveText(cenario.produtoEsperado);
     |                           ^ Error: expect(locator).toHaveText(expected) failed
  52 | 
  53 |     await produto.click();
  54 | 
  55 |     await expect(
  56 |       page.locator('[data-test="product-name"]')
  57 |     ).toHaveText(cenario.produtoEsperado);
  58 |   });
  59 | 
  60 | }
  61 | 
```