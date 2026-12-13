# Automação de testes E2E com Playwright · Toolshop

[![Playwright 1.64.1](https://img.shields.io/badge/Playwright-1.64.1-2EAD33)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js 22.20.0](https://img.shields.io/badge/Node.js-22.20.0-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Playwright Tests](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml)

Projeto de automação de testes web de ponta a ponta (E2E) com **Playwright** e **TypeScript**, voltado à validação dos fluxos de compra da aplicação [Toolshop](https://practicesoftwaretesting.com/).

## Status do projeto

`██████░░░░` **WIP - em desenvolvimento (CT01 com falha aberta; CT02 concluído; CT03 com falha de imagem no WebKit)**

> **Bugs encontrados — há 1 bug aberto na aplicação em teste e uma falha de imagem no WebKit em investigação.** A busca pelo nome completo de um produto existente não retorna resultados (BUG-001). O CT03 também detectou uma imagem não carregada no WebKit (INV-001). A suíte permanece **reprovada**. Consulte o [registro de bugs encontrados](#bugs-encontrados).

O ambiente está configurado com Playwright e TypeScript, incluindo projetos para Chromium, Firefox e WebKit. A suíte `tests/busca-produto.spec.ts` implementa buscas com três conjuntos de dados e verifica o nome do produto nos resultados e após abrir seus detalhes. A suíte `tests/filtro-categoria.spec.ts` cobre o filtro pela categoria Hammer. A suíte `tests/detalhes-produto.spec.ts` cobre os detalhes a partir da listagem inicial. Os cenários CT04 e CT05 seguem planejados.

O CT01 está implementado, mas sua aprovação depende da resolução da falha na busca pelo nome completo descrita abaixo. Aprovações anteriores não encerram essa falha: o teste podia validar a listagem inicial, e uma execução posterior usou um termo parcial em substituição ao original.

Validação atual em 13/12/2026 com `npx playwright test`: **11 testes aprovados e 4 falhas em 55,2 segundos**. O BUG-001 falhou nos três navegadores; o CT03 falhou no WebKit por imagem não carregada (INV-001), passando em Chromium e Firefox. Os outros dois cenários de busca e o CT02 passaram nos três navegadores. A checagem de tipos com `npx tsc --noEmit` passou. A suíte completa permanece reprovada.

## Bugs encontrados

| ID | Bug | Cenário afetado | Navegadores | Status |
| --- | --- | --- | --- | --- |
| BUG-001 | Busca pelo nome completo não encontra produto existente | CT01 | Chromium, Firefox e WebKit | Aberto |
| INV-001 | Imagem do produto não carrega no WebKit | CT03 | WebKit | Em investigação; causa ainda não atribuída à aplicação |

### BUG-001 — Busca pelo nome completo não encontra produto existente

**Identificado em:** 10/12/2026. **Status:** aberto, sem correção verificada. O identificador BUG-001 é um registro local neste README.

Passos para reproduzir manualmente:

1. Acessar a página inicial do Toolshop e aguardar a listagem de produtos.
2. Preencher o campo Search com `Claw Hammer with Shock Reduction Grip`.
3. Clicar no botão Search.
4. Conferir os resultados exibidos.

Em 10/12/2026, a requisição de busca com `q: "Claw Hammer with Shock Reduction Grip"` retornou HTTP 200 com `total: 0`, embora o produto estivesse na listagem inicial. Com `q: "Claw Hammer"`, a API retornou três produtos, incluindo o esperado. A busca parcial não comprova o funcionamento da busca pelo nome completo.

O teste também podia validar o produto na listagem inicial antes de a busca terminar. A suíte agora aguarda o carregamento inicial, a conclusão da resposta da busca correspondente ao termo e o título “Searched for” antes de validar os resultados. O cenário mantém o termo original `Claw Hammer with Shock Reduction Grip` e exige que o produto apareça nos resultados, antes de abrir seus detalhes. Ele permanece ativo, sem `skip`, `fixme` ou marcação de falha esperada.

Para reproduzir o problema isoladamente nos três navegadores:

```bash
npx playwright test tests/busca-produto.spec.ts --grep "ao pesquisar por Claw Hammer with Shock Reduction Grip"
```

**Resultado esperado:** exibir “Claw Hammer with Shock Reduction Grip” nos resultados da busca pelo nome completo. **Resultado observado na investigação:** nenhum produto encontrado. A falha deve ser reportada pelo teste enquanto esse comportamento persistir; a aplicação Toolshop não foi alterada.

### INV-001 — Imagem do produto não carrega no WebKit

**Identificada em:** 13/12/2026. Ao abrir **Combination Pliers** pela listagem inicial, o CT03 passou em Chromium e Firefox, mas falhou no WebKit na verificação de carregamento da imagem. Uma inspeção adicional confirmou HTTP 200 e `Content-Type: image/avif` para `assets/img/products/pliers01.avif`, com `complete: true` e `naturalWidth: 0` no elemento de imagem.

**Resultado esperado:** imagem visível e carregada (`naturalWidth > 0`). **Resultado observado:** o elemento está visível, mas a imagem não foi carregada com sucesso no WebKit. Uma possível incompatibilidade de formato ou decodificação precisa ser investigada no ambiente e no arquivo antes de classificar a ocorrência como bug da aplicação. A verificação permanece ativa, sem ignorar a falha.

## Aplicação em teste

- **Aplicação:** Toolshop
- **Endereço:** https://practicesoftwaretesting.com/

## Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| Playwright | Automação dos testes web E2E |
| TypeScript | Linguagem utilizada na implementação dos testes |

## Escopo do MVP

O MVP contempla cinco cenários:

| ID | Cenário | Resultado esperado | Status |
| --- | --- | --- | --- |
| CT01 | Buscar um produto | Exibir produtos correspondentes ao termo pesquisado. | Implementado; falha aberta na busca pelo nome completo |
| CT02 | Filtrar produtos por categoria | Exibir produtos pertencentes à categoria selecionada. | Concluído |
| CT03 | Abrir detalhes de um produto | Exibir nome e preço correspondentes ao card, imagem carregada e botão Add to cart. | Implementado; falha de imagem no WebKit em investigação |
| CT04 | Adicionar produto ao carrinho | Incluir o produto selecionado no carrinho de compras. | Planejado |
| CT05 | Validar produto, quantidade e preço no carrinho | Exibir o produto adicionado, a quantidade selecionada e o preço correspondente. | Planejado |

## Arquitetura atual

Os testes usam o Playwright Test diretamente para abrir páginas, interagir com o navegador e verificar os resultados. A configuração compartilhada define quais navegadores executar e como gerar os relatórios.

```text
playwright-typescript-e2e-toolshop/
  .github/workflows/
    playwright.yml
  .vscode/
    settings.json
  tests/
    busca-produto.spec.ts
    detalhes-produto.spec.ts
    filtro-categoria.spec.ts
  .gitignore
  package.json
  package-lock.json
  playwright.config.ts
  tsconfig.json
  README.md
```

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| `tests/` | Contém os cenários automatizados em arquivos `.spec.ts`. A suíte de busca organiza os dados, localiza elementos por atributos `data-test` e verifica os resultados com `expect`. |
| `playwright.config.ts` | Define a URL base do Toolshop, a pasta de testes, os projetos Chromium, Firefox e WebKit, o relatório HTML e as opções de execução local e no CI. |
| `tsconfig.json` | Configura a checagem de tipos dos testes e da configuração do Playwright, incluindo os tipos do Node.js. |
| `package.json` e `package-lock.json` | Declaram as dependências e registram as versões instaladas para reproduzir o ambiente. |
| `.github/workflows/playwright.yml` | Instala dependências e navegadores, executa os testes e publica o relatório HTML no GitHub Actions. |
| `.vscode/settings.json` | Guarda configurações do editor para o projeto. |
| `.gitignore` | Define quais dependências, arquivos locais e resultados gerados ficam fora do versionamento. |

Ao executar um comando de teste, o Playwright lê `playwright.config.ts`, encontra os cenários em `tests/` e os executa nos navegadores selecionados. Depois, gera o relatório em `playwright-report/` e os artefatos em `test-results/`.

## Instalação e execução

### Pré-requisitos

- Node.js e npm disponíveis no terminal. 
- Git para clonar o repositório.
- Acesso à internet para instalar as dependências, baixar os navegadores e acessar as páginas testadas.

Para conferir as ferramentas instaladas:

```bash
node --version
npm --version
git --version
```

### Preparar o projeto

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop.git
cd playwright-typescript-e2e-toolshop
```

Se você já tem o projeto na máquina, abra um terminal nessa pasta e continue com a instalação das dependências:

```bash
npm ci
npx playwright install
```

O `npm ci` instala as versões registradas no `package-lock.json`. O segundo comando baixa Chromium, Firefox e WebKit, usados em `playwright.config.ts`.

Em Linux, instale também as dependências de sistema dos navegadores:

```bash
npx playwright install --with-deps
```
### Ambiente de desenvolvimento

O desenvolvimento é realizado no **Visual Studio Code**, com a extensão **Playwright Test for VSCode**, da Microsoft, para executar e depurar os testes pelo editor.

O VS Code e a extensão são opcionais. Os comandos da seção de instalação e execução também podem ser usados diretamente no terminal.

### Executar os testes

Execute todos os testes nos três navegadores configurados:

```bash
npx playwright test
```

Para executar somente no Chromium:

```bash
npx playwright test --project=chromium
```

Para acompanhar a execução com a janela do navegador aberta:

```bash
npx playwright test --project=chromium --headed
```

Para executar especificamente a suíte de busca de produtos:

```bash
npx playwright test tests/busca-produto.spec.ts
```

Para executar essa suíte somente no Chromium:

```bash
npx playwright test tests/busca-produto.spec.ts --project=chromium
```

Para executar especificamente o filtro por categoria nos três navegadores:

```bash
npx playwright test tests/filtro-categoria.spec.ts
```

O CT02 seleciona a categoria **Hammer**, verifica que ela está marcada, que **Claw Hammer** e **Sledgehammer** aparecem e que **Combination Pliers**, presente antes do filtro, deixa de aparecer. Também verifica que todos os nomes da listagem filtrada contêm “hammer”, sem fixar a quantidade ou a ordem dos produtos. Essa verificação depende da nomenclatura atual do catálogo e não consulta a categoria de cada item pela API.

### CT03 — Detalhes do produto

O teste seleciona **Combination Pliers** diretamente na listagem inicial, sem depender da busca ou do filtro. Captura nome, preço e destino do card e verifica a URL de detalhes, o nome e o preço correspondentes. Também exige que a imagem esteja visível e carregada e que o botão **Add to cart** esteja visível. Não adiciona o produto ao carrinho.

Para executar o CT03 nos três navegadores:

```bash
npx playwright test tests/detalhes-produto.spec.ts
```

Validação isolada em 13/12/2026: **2 aprovações e 1 falha em 18,9 segundos**. A falha ocorreu no WebKit no carregamento da imagem; consulte INV-001. O CT03 permanece pendente de aprovação nos três navegadores.

### UI Mode

Para abrir a interface interativa do Playwright, execute na pasta do projeto:

```bash
npx playwright test --ui
```

O **UI Mode** permite selecionar e executar testes pela interface, acompanhar os resultados e investigar falhas durante o desenvolvimento.

### Consultar os resultados

Após uma execução, abra o relatório HTML:

```bash
npx playwright show-report
```

O relatório fica em `playwright-report/` e os artefatos dos testes em `test-results/`. Essas pastas e `node_modules/` estão no `.gitignore`; o `package-lock.json` deve ser versionado para permitir reproduzir a instalação.
