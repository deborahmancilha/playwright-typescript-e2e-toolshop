# Toolshop | Automação de testes E2E com Playwright

[![Playwright 1.64.1](https://img.shields.io/badge/Playwright-1.64.1-2EAD33)](package-lock.json)
[![TypeScript 7.0.2](https://img.shields.io/badge/TypeScript-7.0.2-3178C6)](tsconfig.json)
[![GitHub Actions](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml)

Automação da jornada de descoberta de produtos do [Toolshop](https://practicesoftwaretesting.com/), aplicação demonstrativa de comércio eletrônico. O projeto combina testes de interface em três navegadores, investigação de falhas e documentação dos riscos encontrados durante a evolução de um MVP de compra.

**O foco de qualidade está na confiança do resultado:** validar o conteúdo após a busca, comparar os dados entre listagem e detalhes e manter falhas visíveis enquanto houver comportamentos sem resolução.

> **Estado registrado da qualidade:** 1 bug aberto e 1 ocorrência em investigação. A execução completa documentada em 13/12/2026 terminou com **11 aprovações e 4 falhas**, em 55,2 segundos. O CT01 tem falha na busca pelo nome completo; o CT03 tem falha no carregamento de imagem no WebKit. O badge acima acompanha o workflow remoto e pode refletir outra execução. Consulte [bugs e investigação](#bugs-e-investigacao) e [relatórios e evidências](#relatorios-e-evidencias).

[Indicadores](#indicadores-do-projeto) · [Cobertura](#cobertura-funcional) · [Arquitetura](#arquitetura-da-automacao) · [Execução](#execucao-dos-testes) · [Autora](#sobre-a-autora)

## Destaques técnicos

- **Sincronização com a busca real:** o teste correlaciona a resposta de `/products/search` com o termo enviado, aguarda sua conclusão e verifica o título da busca antes de conferir o produto. Essa sequência reduz o risco de validar um item que já estava na listagem inicial.
- **Validação de consistência entre páginas:** o CT03 captura nome, preço e destino do card e os compara com a página de detalhes, sem fixar o preço ou o identificador do produto.
- **Verificação funcional do filtro:** o CT02 confere a categoria marcada, a presença de martelos e a remoção de um produto de outra categoria, sem depender da quantidade ou da ordem do catálogo.
- **Investigação além do timeout:** os registros distinguem a resposta vazia da busca de uma imagem AVIF com HTTP 200 e largura natural zero no WebKit. Cada ocorrência recebe uma classificação compatível com as evidências disponíveis.
- **Reprodutibilidade e feedback contínuo:** dependências registradas no lockfile, TypeScript em modo estrito, projetos Chromium/Firefox/WebKit e workflow com publicação de relatório mesmo após falhas.

## Indicadores do projeto

| Indicador | Valor verificado | Origem e interpretação |
| --- | --- | --- |
| Testes únicos | **5** | 3 buscas parametrizadas, 1 filtro e 1 teste de detalhes em [tests/](tests/) |
| Funcionalidades com automação | **3** | Busca, filtro por categoria e detalhes de produto |
| Cenários do MVP implementados | **3 de 5** | CT01 a CT03; implementação não significa aprovação |
| Projetos de navegador | **3** | Chromium, Firefox e WebKit em [playwright.config.ts](playwright.config.ts) |
| Combinações por execução completa | **15** | 5 testes × 3 navegadores, antes de eventuais retries |
| Bug de aplicação registrado | **1** | BUG-001, aberto conforme investigação documentada |
| Ocorrência sem causa definida | **1** | INV-001, imagem no WebKit; fora da contagem de bugs confirmados |
| Resultado completo documentado | **11 aprovações / 4 falhas** | Registro de 13/12/2026; 3 falhas associadas ao BUG-001 e 1 à INV-001 |

A contagem de testes foi conferida com `npx playwright test --list`: 15 combinações em 3 arquivos. As quatro falhas representam duas ocorrências distintas. Não há medição de cobertura de código ou percentual de cobertura de regras de negócio. Os resultados acima são históricos; esta revisão documental não executou novamente a suíte E2E.

## Objetivo e escopo

Validar a descoberta de produtos e preparar a evolução para o fluxo de compra. O MVP prevê busca, filtro por categoria, detalhes, adição ao carrinho e conferência de produto, quantidade e preço.

A cobertura atual usa a interface pública do Toolshop com dados do catálogo disponível. Cadastro, login, checkout e testes dedicados de API são evoluções futuras. A observação da resposta de busca apoia a sincronização e a investigação; não constitui uma suíte independente de testes de API.

## Cobertura funcional

| ID | Fluxo e teste relacionado | Validações implementadas | Situação documentada |
| --- | --- | --- | --- |
| CT01 | [Buscar produto](tests/busca-produto.spec.ts) | Termos `Cutters`, `Claw Hammer with Shock Reduction Grip` e `Combination Pliers`; nome nos resultados e nos detalhes | Implementado; BUG-001 aberto para o nome completo nos três navegadores |
| CT02 | [Filtrar por categoria](tests/filtro-categoria.spec.ts) | Hammer marcada; Claw Hammer e Sledgehammer presentes; Combination Pliers ausente; listagem não vazia e nomes contendo “hammer” | Aprovado nos três navegadores no registro de 13/12/2026 |
| CT03 | [Abrir detalhes](tests/detalhes-produto.spec.ts) | Combination Pliers pela listagem; URL, nome e preço correspondentes ao card; imagem visível e carregada; botão Add to cart visível | Aprovado em Chromium e Firefox; INV-001 no WebKit |
| CT04 | Adicionar produto ao carrinho | Inclusão do produto selecionado | Planejado |
| CT05 | Conferir carrinho | Produto, quantidade e preço | Planejado |

**Limites da validação:** o CT02 infere a categoria pela nomenclatura dos produtos exibidos, sem consultar a categoria de cada item. O CT03 valida a consistência do preço entre páginas, sem verificar uma fonte comercial independente. Verificar o botão Add to cart não comprova a adição ao carrinho. No WebKit, a falha da imagem interrompe o CT03 antes da assertion do botão.

<a id="bugs-e-investigacao"></a>

## Bugs e investigação

As ocorrências possuem identificadores locais neste README. Não há vínculo registrado com issues externas. **Severidade e prioridade ainda não foram classificadas**; o impacto está descrito para apoiar essa decisão, sem presumir critérios de um ambiente produtivo.

| ID | Defeito ou ocorrência | Funcionalidade | Severidade | Status | Evidências e teste |
| --- | --- | --- | --- | --- | --- |
| BUG-001 | Busca pelo nome completo não encontra produto existente | Busca, CT01 | Não classificada | Aberto conforme registro | [Investigação](#bug-001), [teste](tests/busca-produto.spec.ts) |
| INV-001 | Imagem de Combination Pliers não carrega no WebKit | Detalhes, CT03 | Não classificada | Em investigação | [Investigação](#inv-001), [teste](tests/detalhes-produto.spec.ts) |

**Leitura dos achados:** 1 bug registrado na busca e 1 ocorrência de imagem sem atribuição definitiva à aplicação. Ambos foram detectados pela automação e aprofundados com inspeção de rede e do estado da página. Não há defeito adicional registrado como descoberta exclusivamente manual, nem distribuição por severidade disponível.

<a id="bug-001"></a>
<details>
<summary><strong>BUG-001 | Busca pelo nome completo não encontra produto existente</strong></summary>

- **Identificador e data:** BUG-001, identificado em 10/12/2026.
- **Funcionalidade:** busca de produtos, CT01.
- **Status:** aberto, sem correção verificada no registro disponível.
- **Severidade / prioridade:** não classificadas.
- **Pré-condição:** Toolshop acessível e produto `Claw Hammer with Shock Reduction Grip` presente na listagem inicial.

**Reprodução**

1. Acessar a página inicial e aguardar os produtos.
2. Preencher Search com `Claw Hammer with Shock Reduction Grip`.
3. Clicar em Search e aguardar a atualização dos resultados.

**Esperado:** o produto existente deve aparecer na busca pelo nome completo, conforme o critério do CT01.

**Obtido:** nenhum produto encontrado. A inspeção registrada em 10/12/2026 observou HTTP 200 com `total: 0` para o termo completo. A busca parcial por `Claw Hammer` retornou três produtos, incluindo o esperado.

**Impacto e risco:** um usuário que conhece o nome exato pode concluir que o produto não está disponível e interromper sua descoberta. Há risco de perda de intenção de compra; o projeto não mede conversão ou prejuízo financeiro.

**Evidências:** os contextos locais de erro mostram a mensagem de zero produtos. O registro completo de 13/12/2026 documenta a falha em Chromium, Firefox e WebKit. A comparação entre termos foi registrada durante a investigação, sem payload de rede versionado. Consulte a disponibilidade dos artefatos em [relatórios e evidências](#relatorios-e-evidencias).

**Teste relacionado:** [busca-produto.spec.ts](tests/busca-produto.spec.ts), conjunto de dados com o nome completo. Para reproduzir isoladamente:

```bash
npx playwright test tests/busca-produto.spec.ts --grep "ao pesquisar por Claw Hammer with Shock Reduction Grip"
```

A classificação considera o produto existente, o comportamento observado na UI e a investigação da resposta. A causa interna da busca não foi identificada; uma especificação formal de correspondência de termos não está versionada.

</details>

<a id="inv-001"></a>
<details>
<summary><strong>INV-001 | Imagem de Combination Pliers não carrega no WebKit</strong></summary>

- **Identificador e data:** INV-001, identificada em 13/12/2026.
- **Funcionalidade:** detalhes de produto, CT03.
- **Status:** em investigação. A causa ainda não foi atribuída à aplicação.
- **Severidade / prioridade:** não classificadas.
- **Pré-condição:** executar o projeto WebKit configurado, com Combination Pliers disponível na listagem inicial.

**Reprodução**

1. Executar o CT03 no WebKit usando o comando abaixo.
2. O teste abre a página inicial e seleciona Combination Pliers.
3. Aguardar as verificações de navegação, nome, preço e carregamento da imagem.

```bash
npx playwright test tests/detalhes-produto.spec.ts --project=webkit
```

**Esperado:** imagem visível e carregada, com `complete: true` e `naturalWidth > 0`.

**Obtido:** o elemento está visível, mas a verificação de carregamento falha. A inspeção registrada encontrou HTTP 200 e `Content-Type: image/avif` para `assets/img/products/pliers01.avif`, com `complete: true` e `naturalWidth: 0`. O CT03 passou em Chromium e Firefox.

**Impacto e risco:** nesse ambiente, a imagem não permite avaliar visualmente o produto. A extensão do problema para outros ambientes e usuários ainda não foi determinada.

**Evidências:** contexto local da falha no `expect.poll` e resultados registrados da comparação entre navegadores. A inspeção de rede e do DOM foi descrita no registro, sem captura persistente versionada. Consulte [relatórios e evidências](#relatorios-e-evidencias).

**Teste relacionado:** [detalhes-produto.spec.ts](tests/detalhes-produto.spec.ts). A falha isolada também foi registrada em 13/12/2026: duas aprovações e uma falha em 18,9 segundos.

**Investigação pendente:** verificar compatibilidade e decodificação do AVIF na versão do WebKit e no sistema operacional de execução. Uma resposta HTTP 200 não comprova que a imagem foi decodificada. O teste com falha, por si só, não confirma um defeito da aplicação.

</details>

### Tratamento das falhas conhecidas

Os testes permanecem ativos, sem `skip`, `fixme` ou `test.fail`. O termo completo do BUG-001 é preservado. A espera pela busca corrige uma fragilidade da automação que podia validar um item da listagem inicial; substituir o termo por uma busca parcial mudaria a cobertura do cenário.

A suíte continua reprovada enquanto os comportamentos esperados não forem atendidos. Retries do CI permitem observar novas tentativas; não representam correção do defeito ou aprovação automática da ocorrência.

## Tecnologias utilizadas

| Tecnologia | Uso real no projeto | Referência |
| --- | --- | --- |
| Playwright Test 1.64.1 | Runner, locators, assertions e automação de navegadores | [Lockfile](package-lock.json) |
| TypeScript 7.0.2 | Testes e configuração com `strict: true` e `noEmit` | [tsconfig.json](tsconfig.json) |
| Node.js e npm | Execução e instalação das dependências | Ambiente de referência verificado: Node.js 22.20.0 e npm 11.13.0 |
| GitHub Actions | Instalação, execução e publicação de relatório | [Workflow](.github/workflows/playwright.yml) |

O `package.json` declara faixas de versões e o lockfile registra as versões instaláveis por `npm ci`. Não há versão de Node fixada em `engines`; o CI usa `lts/*`.

<a id="arquitetura-da-automacao"></a>

## Arquitetura da automação

A suíte usa Playwright Test diretamente em três arquivos de especificação. Os dados parametrizados ficam no teste de busca; os cenários de filtro e detalhes são independentes e iniciam na página inicial.

```mermaid
flowchart TD
    A[CLI ou GitHub Actions] --> B[Playwright Test]
    B --> C[playwright.config.ts]
    C --> D[Specs de busca, filtro e detalhes]
    D --> E[Fixtures nativas: page e context]
    E --> F[Chromium / Firefox / WebKit]
    F --> G[Toolshop público]
    B --> H[Relatório HTML e artefatos locais]
    H --> I[Upload do relatório no CI]
```

| Responsabilidade | Implementação |
| --- | --- |
| Configuração compartilhada | URL base, navegadores, paralelismo, retries, traces e reporter em [playwright.config.ts](playwright.config.ts) |
| Dados de teste | Array de três termos e produtos esperados no CT01; categoria e produto selecionados definidos nos demais specs |
| Fixtures | Fixtures nativas `page` e contexto isolado por teste; nenhuma fixture personalizada |
| Abstrações | Locators e variáveis locais nos specs; nenhum Page Object Model ou componente reutilizável extraído |
| Tipagem | Checagem estrita dos testes e da configuração com `npx tsc --noEmit` |

A estrutura atual mantém os fluxos explícitos em uma suíte pequena. A extração de páginas ou componentes pode ser avaliada conforme surgirem interações compartilhadas nos fluxos de carrinho e checkout.

## Estratégia de testes

**Seleção e isolamento.** A cobertura começa pelo caminho de descoberta do produto e cresce em direção ao carrinho. Cada teste acessa `/` e usa o isolamento de contexto do Playwright. Não há dependência de ordem ou reaproveitamento de sessão entre cenários.

**Localização.** Os specs combinam atributos `data-test` com `getByRole` e nomes acessíveis. O CT03 restringe os locators ao card escolhido; o filtro usa nomes exatos para distinguir produtos e a categoria Hammer.

**Sincronização e assertions.** A suíte utiliza autoespera dos locators e assertions com repetição automática. O CT01 aguarda a resposta correspondente ao termo, o CT02 observa a mudança da listagem e o CT03 usa `expect.poll` para verificar a imagem. Não há sleeps fixos nos specs. As validações incluem texto, presença, ausência, checkbox, URL e consistência de dados entre páginas.

**Dados e dependências externas.** Os nomes de produtos e a categoria são dados estáticos no código. Preço e destino do card são capturados em execução no CT03. Não há seed, limpeza de dados, mocks ou controle do catálogo remoto. Mudanças no ambiente público podem exigir distinguir regressão funcional, alteração de dados e indisponibilidade externa.

**Riscos ainda sem cobertura.** Carrinho e checkout não estão automatizados. Também não há suítes específicas de acessibilidade, desempenho, segurança ou API. O uso de roles nos locators não equivale a uma auditoria de acessibilidade.

<a id="relatorios-e-evidencias"></a>

## Relatórios e evidências

| Recurso | Configuração e disponibilidade |
| --- | --- |
| Relatório HTML | Gerado em `playwright-report/`; consulta local com `npx playwright show-report` |
| Contextos de falha | Arquivos `error-context.md` encontrados nos artefatos locais de BUG-001 e INV-001; auxiliam a inspeção da página e da assertion |
| Traces | `on-first-retry`; gerados na primeira repetição quando ela ocorre. Sem retries na execução local padrão, sua existência não é garantida |
| Screenshots e vídeos | Não há captura automática explicitamente configurada nem evidências visuais versionadas |
| Relatório do CI | Upload como `playwright-report`, quando o job não é cancelado, com retenção de 30 dias |

O [workflow e seu histórico](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml) permitem consultar runs e baixar o relatório quando houver artefato disponível. Nenhum run específico foi vinculado como prova dos resultados locais. A geração do HTML não publica um site de relatório.

`playwright-report/` e `test-results/` estão no [.gitignore](.gitignore). Os contextos locais apoiam a investigação, mas não ficam acessíveis a quem apenas navega pelo repositório no GitHub. Por isso, os registros acima referenciam os testes e descrevem as evidências disponíveis, sem criar links públicos para arquivos ignorados.

O resultado de **11 aprovações e 4 falhas em 55,2 segundos** provém do registro da execução completa de 13/12/2026. Os contextos locais e `test-results/.last-run.json` corroboram as quatro falhas. Uma listagem de testes não comprova execução ou aprovação e pode regenerar o relatório HTML; preserve os artefatos de uma execução antes de novos comandos.

## Instalação e configuração

Pré-requisitos: Git, Node.js, npm e acesso à internet para instalação e acesso ao Toolshop. O ambiente local de referência usa Node.js 22.20.0. O projeto não exige credenciais nem arquivo `.env` para os cenários atuais.

```bash
git clone https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop.git
cd playwright-typescript-e2e-toolshop
npm ci
npx playwright install
```

Em Linux, instale os navegadores com as dependências de sistema:

```bash
npx playwright install --with-deps
```

A URL base está em [playwright.config.ts](playwright.config.ts). A suíte acessa a aplicação pública; não há servidor local configurado. VS Code e a extensão Playwright Test for VSCode são opcionais.

<a id="execucao-dos-testes"></a>

## Execução dos testes

| Objetivo | Comando |
| --- | --- |
| Suíte completa | `npx playwright test` |
| Um navegador | `npx playwright test --project=chromium` |
| Suíte de busca | `npx playwright test tests/busca-produto.spec.ts` |
| Filtro por categoria | `npx playwright test tests/filtro-categoria.spec.ts` |
| Detalhes de produto | `npx playwright test tests/detalhes-produto.spec.ts` |
| Navegador visível | `npx playwright test --project=chromium --headed` |
| Interface interativa | `npx playwright test --ui` |
| Inventário sem executar os testes | `npx playwright test --list` |
| Checagem de tipos | `npx tsc --noEmit` |
| Abrir relatório local | `npx playwright show-report` |

Os nomes de projetos disponíveis são `chromium`, `firefox` e `webkit`. Os comandos são invocados diretamente pela CLI; não há scripts npm definidos. `--list` e `tsc --noEmit` foram conferidos nesta revisão, com 15 combinações listadas e checagem de tipos aprovada.

### Integração contínua

O [workflow Playwright Tests](.github/workflows/playwright.yml) roda em pushes e pull requests para `main` e `master`, em `ubuntu-latest`. Ele prepara Node.js LTS, executa `npm ci`, instala navegadores e dependências de sistema e roda `npx playwright test`.

No CI há um worker e até dois retries por teste com falha. Localmente há zero retries e o número de workers usa o padrão do runner. `fullyParallel` está habilitado e `forbidOnly` impede `test.only` no CI. Os 15 pares de teste e navegador podem gerar mais tentativas no CI devido aos retries. O upload do relatório usa `if: !cancelled()` e retenção de 30 dias.

## Estrutura de diretórios

```text
playwright-typescript-e2e-toolshop/
├── .github/workflows/playwright.yml  # Pipeline de testes e artefatos
├── .vscode/settings.json            # Preferências locais do editor
├── tests/
│   ├── busca-produto.spec.ts         # CT01: três conjuntos de dados
│   ├── detalhes-produto.spec.ts      # CT03: card e página de detalhes
│   └── filtro-categoria.spec.ts      # CT02: categoria Hammer
├── .gitignore                       # Exclusões de artefatos e dados locais
├── package.json                     # Dependências do projeto
├── package-lock.json                # Versões para instalação reproduzível
├── playwright.config.ts             # Navegadores e execução
├── tsconfig.json                    # TypeScript estrito
└── README.md
```

## Próximas evoluções

1. Investigar o contrato de busca do BUG-001 e a compatibilidade do AVIF da INV-001, preservando os critérios de aceitação dos testes.
2. Disponibilizar evidências persistentes e associar os registros a issues, com severidade e prioridade triadas separadamente.
3. Implementar CT04 e CT05, incluindo validação de quantidade e preço no carrinho.
4. Evoluir para cadastro, login e checkout, com preparação de dados e validações UI + API quando o escopo exigir.
5. Avaliar abstrações compartilhadas e fixação da versão de Node no CI conforme a suíte crescer.

Esses itens são propostas de evolução; não entram nas métricas de recursos implementados.

## Sobre a autora

**[Deborah Mancilha](https://github.com/deborahmancilha)**

Este projeto integra meu portfólio de QA e Engenharia de Qualidade. A evolução documentada apresenta decisões de cobertura, automação com Playwright, investigação de falhas e comunicação do impacto funcional dos achados. O código, os critérios de validação e as limitações registradas permitem avaliar essas competências diretamente.
