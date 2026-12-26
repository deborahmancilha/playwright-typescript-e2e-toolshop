# Toolshop | Testes E2E com Playwright e TypeScript

[![Playwright 1.64.1](https://img.shields.io/badge/Playwright-1.64.1-2EAD33)](package-lock.json)
[![TypeScript 7.0.2](https://img.shields.io/badge/TypeScript-7.0.2-3178C6)](tsconfig.json)
[![GitHub Actions](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml)

Automação da descoberta de produtos e do carrinho do [Toolshop](https://practicesoftwaretesting.com/), aplicação demonstrativa de comércio eletrônico. Portfólio de QA e Engenharia de Qualidade de **[Deborah Mancilha](https://github.com/deborahmancilha)**, com critérios verificáveis, investigação de falhas e limites de cobertura explícitos.

**Stack:** Playwright Test 1.64.1 · TypeScript 7.0.2 (estrito) · Node.js/npm · GitHub Actions. Versões registradas no [lockfile](package-lock.json); [ambiente e arquitetura](docs/arquitetura.md).

[Arquitetura e cobertura detalhada](docs/arquitetura.md) · [Histórico](docs/historico-execucoes.md) · [Execução e evidências](docs/execucao.md)

## Indicadores e resultados

| Referência | Registro verificável |
| --- | --- |
| Inventário na revisão documental de 26/12/2026 | **7 testes em 5 specs**, CT01–CT05 implementados; **3 navegadores**, 21 combinações por suíte antes de retries. Fontes: [tests/](tests/) e [configuração](playwright.config.ts) |
| Suíte completa de 13/12/2026 | **17 aprovações / 4 falhas**, em 82,7 s; CT04 e CT05 aprovados nos três navegadores. [Histórico e limites da evidência local](docs/historico-execucoes.md) |
| CT04 isolado em 26/12/2026 UTC | **4 aprovações em 4 tentativas**: duas no Firefox e duas no WebKit; INV-002 e INV-003 não reproduzidas. [Execuções e evidências](docs/historico-execucoes.md#novas-verificações-do-ct04--26122026-utc) |
| Experimento de 26/12/2026 UTC | **WebKit: 6 falhas em 6 tentativas; Chromium: 6 aprovações em 6**. [Investigação e JSON versionado](docs/investigacoes/inv-001-imagem-webkit.md) |

Implementação não equivale a aprovação: há **1 bug aberto (BUG-001), 1 ocorrência em investigação ativa (INV-001) e 2 em monitoramento (INV-002 e INV-003)**. Não há medição de cobertura de código ou percentual de regras de negócio. Os resultados são históricos; o [workflow e suas execuções](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml) podem refletir outro estado.

## Destaques técnicos

- Busca sincronizada com a resposta de `/products/search` e o termo enviado, seguida da validação do título e do produto; evita validar a listagem anterior.
- Nome, preço e destino comparados entre card e detalhes; total do carrinho calculado em centavos inteiros, com três unidades e preço capturado do catálogo.
- Contexto isolado por teste; inclusão conferida por mensagem, contador e presença do produto no carrinho. Filtro verificado por inclusão e exclusão, sem fixar ordem ou tamanho do catálogo.
- Chromium, Firefox e WebKit, tipagem estrita, dependências no lockfile e relatório no CI mesmo após falhas. Falhas conhecidas permanecem ativas, sem `skip`, `fixme` ou `test.fail`.

## Cobertura funcional

| Cenário | Validação principal | Resultado em 13/12/2026, suíte após CT05 |
| --- | --- | --- |
| [CT01 — Busca](tests/busca-produto.spec.ts) | Três termos; produto nos resultados e detalhes | Nome completo falha nos três navegadores (BUG-001) |
| [CT02 — Categoria](tests/filtro-categoria.spec.ts) | Hammer marcada; martelos presentes e outra categoria ausente | Aprovado nos três navegadores |
| [CT03 — Detalhes](tests/detalhes-produto.spec.ts) | URL, nome, preço, imagem carregada e botão de inclusão | Aprovado em Chromium/Firefox; falha de imagem no WebKit |
| [CT04 — Inclusão](tests/adicionar-carrinho.spec.ts) | Uma unidade; mensagem, contador e produto no carrinho | Aprovado nos três; INV-002 e INV-003 atualmente em monitoramento |
| [CT05 — Conferência](tests/validar-carrinho.spec.ts) | Três unidades; produto, quantidade, preço, subtotal e total | Aprovado nos três navegadores |

[Critérios completos, estratégia e limitações](docs/arquitetura.md#cobertura-detalhada). Cadastro, login, checkout e suítes dedicadas de API, acessibilidade, desempenho e segurança ainda não são cobertos.

## Bugs e ocorrências

| Registro | Achado | Status documentado |
| --- | --- | --- |
| [BUG-001](docs/investigacoes/bug-001-busca.md) | Busca pelo nome completo não encontra produto existente | Aberto; causa interna não identificada |
| [INV-001](docs/investigacoes/inv-001-imagem-webkit.md) | Imagem AVIF não carrega no WebKit | Em investigação ativa; reproduzida no experimento |
| [INV-002](docs/investigacoes/inv-002-carrinho.md) | Produto não localizado no carrinho no Firefox | Não reproduzida nas verificações posteriores \| Em monitoramento |
| [INV-003](docs/investigacoes/inv-003-produto-invalido.md) | Inclusão rejeitada como produto inválido no WebKit | Não reproduzida nas verificações posteriores \| Em monitoramento |

O CT04 permanece ativo na suíte de regressão. A investigação de INV-002 ou INV-003 deverá ser reaberta se a ocorrência voltar a ser reproduzida; nenhuma causa raiz ou correção específica foi confirmada.

Severidade e prioridade não classificadas; identificadores locais, sem issues externas vinculadas. Aprovações posteriores não demonstram resolução nem estabelecem relação causal entre INV-002 e INV-003.

**Imagem no WebKit:** em Windows 10, três repetições por combinação nas versões Playwright 1.64.1 e 1.66.1 reproduziram a falha: HTTP 200, `image/avif`, `complete=true` e dimensões naturais zero. A atualização não resolveu a ocorrência nesse ambiente; os dados não determinam a causa nem permitem generalizar para Safari em macOS. [Investigação completa, reprodução e branch de estudo](docs/investigacoes/inv-001-imagem-webkit.md).

## Executar e consultar relatórios

Pré-requisitos: Git, Node.js e npm, com acesso à internet. Referência local: Node.js 22.20.0 e npm 11.13.0; não há versão Node fixada em `engines`. Os cenários atuais não exigem credenciais ou `.env`.

```bash
git clone https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop.git
cd playwright-typescript-e2e-toolshop
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```

Em Linux, use `npx playwright install --with-deps`. Para um navegador: `npx playwright test --project=chromium`; para tipos: `npx tsc --noEmit`. [Todos os comandos e funcionamento do CI](docs/execucao.md).

O HTML em `playwright-report/` e os artefatos de `test-results/` são **locais e ignorados pelo Git**. O CI disponibiliza o artefato `playwright-report` por 30 dias quando o job não é cancelado; gerar HTML não publica um site. O JSON resumido do experimento está versionado na branch de estudo; os traces e relatórios completos não estão publicados. [Disponibilidade e cuidados com evidências](docs/execucao.md#relatorios-e-evidencias).

## Estrutura e navegação

```text
tests/                       # CT01–CT05 em cinco specs
playwright.config.ts         # Navegadores, isolamento e execução
.github/workflows/           # CI e upload do relatório
docs/
├── arquitetura.md           # Estratégia, critérios, limites e evoluções
├── execucao.md              # Instalação, comandos, CI e artefatos
├── historico-execucoes.md   # Resultados datados e contexto
└── investigacoes/           # BUG-001 e INV-001 a INV-003
```

[Próximas evoluções](docs/arquitetura.md#próximas-evoluções): investigar os achados, disponibilizar evidências persistentes e ampliar carrinho, preparação de dados e fluxo de compra. São propostas, fora das métricas implementadas.
