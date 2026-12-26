# Toolshop | Automação de testes E2E com Playwright

[![Playwright 1.64.1](https://img.shields.io/badge/Playwright-1.64.1-2EAD33)](package-lock.json)
[![TypeScript 7.0.2](https://img.shields.io/badge/TypeScript-7.0.2-3178C6)](tsconfig.json)
[![GitHub Actions](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml)

Automação da descoberta de produtos, inclusão e conferência do carrinho do [Toolshop](https://practicesoftwaretesting.com/), aplicação demonstrativa de comércio eletrônico. O projeto combina testes de interface em três navegadores, investigação de falhas e documentação dos riscos encontrados durante a evolução de um MVP de compra.

**O foco de qualidade está na confiança do resultado:** validar o conteúdo após a busca, comparar os dados entre listagem e detalhes e manter falhas visíveis enquanto houver comportamentos sem resolução.

> **Estado registrado da qualidade:** os cinco cenários do MVP estão implementados, com 1 bug aberto e 3 ocorrências em investigação. A execução completa após o CT05, em 13/12/2026, terminou com **17 aprovações e 4 falhas**, em 82,7 segundos. CT04 e CT05 passaram nos três navegadores; persistem a falha da busca pelo nome completo (CT01) e a falha de imagem no WebKit (CT03). As ocorrências anteriores do CT04 continuam registradas, sem causa esclarecida. O badge acima acompanha o workflow remoto e pode refletir outra execução. Consulte [bugs e investigação](#bugs-e-investigacao) e [relatórios e evidências](#relatorios-e-evidencias).

[Indicadores](#indicadores-do-projeto) · [Cobertura](#cobertura-funcional) · [Arquitetura](#arquitetura-da-automacao) · [Execução](#execucao-dos-testes) · [Autora](#sobre-a-autora)

## Destaques técnicos

- **Sincronização com a busca real:** o teste correlaciona a resposta de `/products/search` com o termo enviado, aguarda sua conclusão e verifica o título da busca antes de conferir o produto. Essa sequência reduz o risco de validar um item que já estava na listagem inicial.
- **Validação de consistência entre páginas:** o CT03 captura nome, preço e destino do card e os compara com a página de detalhes, sem fixar o preço ou o identificador do produto.
- **Conferência de valores:** o CT05 usa uma quantidade maior que 1 e calcula o total em centavos inteiros, a partir do preço do catálogo, para conferir quantidade, preço unitário, subtotal e total do carrinho.
- **Inclusão com confirmação do resultado:** o CT04 verifica a mensagem de sucesso, o contador e a presença do produto no carrinho, em contexto isolado e sem depender da busca ou do teste de detalhes.
- **Verificação funcional do filtro:** o CT02 confere a categoria marcada, a presença de martelos e a remoção de um produto de outra categoria, sem depender da quantidade ou da ordem do catálogo.
- **Investigação além do timeout:** os registros distinguem a resposta vazia da busca de uma imagem AVIF com HTTP 200 e largura natural zero no WebKit. Cada ocorrência recebe uma classificação compatível com as evidências disponíveis.
- **Reprodutibilidade e feedback contínuo:** dependências registradas no lockfile, TypeScript em modo estrito, projetos Chromium/Firefox/WebKit e workflow com publicação de relatório mesmo após falhas.

## Indicadores do projeto

| Indicador | Valor verificado | Origem e interpretação |
| --- | --- | --- |
| Testes únicos | **7** | 3 buscas parametrizadas, 1 filtro, 1 teste de detalhes, 1 inclusão e 1 conferência do carrinho em [tests/](tests/) |
| Funcionalidades com automação | **5** | Busca, filtro por categoria, detalhes de produto, inclusão e conferência do carrinho |
| Cenários do MVP implementados | **5 de 5** | CT01 a CT05; implementação não significa aprovação ou encerramento das ocorrências abertas |
| Projetos de navegador | **3** | Chromium, Firefox e WebKit em [playwright.config.ts](playwright.config.ts) |
| Combinações por execução completa | **21** | 7 testes × 3 navegadores, antes de eventuais retries |
| Bug de aplicação registrado | **1** | BUG-001, aberto conforme investigação documentada |
| Ocorrências sem causa definida | **3** | INV-001, imagem; INV-002, ausência de item no carrinho; INV-003, produto inválido ao adicionar. Fora da contagem de bugs confirmados |
| Resultado completo documentado | **17 aprovações / 4 falhas** | Registro de 13/12/2026; 3 falhas associadas ao BUG-001 e 1 à INV-001. CT04 e CT05 aprovados nessa execução |

O inventário atual contém 7 testes únicos em 5 arquivos, executados nos 3 projetos de navegador. Não há medição de cobertura de código ou percentual de cobertura de regras de negócio.

## Objetivo e escopo

Validar a descoberta de produtos, a inclusão no carrinho e a conferência de produto, quantidade e valores, preparando a evolução para o restante do fluxo de compra. O MVP prevê busca, filtro por categoria, detalhes, adição ao carrinho e conferência de produto, quantidade e preço.

A cobertura atual usa a interface pública do Toolshop com dados do catálogo disponível. Cadastro, login, checkout e testes dedicados de API são evoluções futuras. A observação da resposta de busca apoia a sincronização e a investigação; não constitui uma suíte independente de testes de API.

## Cobertura funcional

| ID | Fluxo e teste relacionado | Validações implementadas | Situação documentada |
| --- | --- | --- | --- |
| CT01 | [Buscar produto](tests/busca-produto.spec.ts) | Termos `Cutters`, `Claw Hammer with Shock Reduction Grip` e `Combination Pliers`; nome nos resultados e nos detalhes | Implementado; BUG-001 aberto para o nome completo nos três navegadores |
| CT02 | [Filtrar por categoria](tests/filtro-categoria.spec.ts) | Hammer marcada; Claw Hammer e Sledgehammer presentes; Combination Pliers ausente; listagem não vazia e nomes contendo “hammer” | Aprovado nos três navegadores no registro de 13/12/2026 |
| CT03 | [Abrir detalhes](tests/detalhes-produto.spec.ts) | Combination Pliers pela listagem; URL, nome e preço correspondentes ao card; imagem visível e carregada; botão Add to cart visível | Aprovado em Chromium e Firefox; INV-001 no WebKit |
| CT04 | [Adicionar produto ao carrinho](tests/adicionar-carrinho.spec.ts) | Combination Pliers pela listagem; quantidade inicial 1; carrinho inicialmente ausente; mensagem de sucesso, contador 1 e produto presente no carrinho | Aprovado nos três navegadores na execução após o CT05; INV-002 e INV-003 permanecem em investigação |
| CT05 | [Conferir carrinho](tests/validar-carrinho.spec.ts) | Combination Pliers com 3 unidades; produto, quantidade, preço unitário, subtotal e total do carrinho calculados a partir do card | Aprovado nos três navegadores, na execução isolada e na suíte completa de 13/12/2026 |

O CT04 inicia sem sessão compartilhada, seleciona Combination Pliers na listagem, confirma a quantidade inicial 1 nos detalhes e adiciona uma unidade. Em seguida, verifica a mensagem de sucesso e o contador e abre o carrinho para exigir exatamente o produto esperado. A conferência de quantidade e valores na linha do carrinho pertence ao CT05.

**Histórico do CT04 em 13/12/2026, antes da implementação do CT05:** na suíte completa passou em Chromium e Firefox e falhou no WebKit por mensagem de produto inválido. Uma nova execução isolada do WebKit com trace passou em 8,6 segundos. A primeira execução do CT04 nos três navegadores teve uma falha de presença no Firefox; a execução isolada e as três repetições seguintes desse navegador passaram. Essas novas aprovações não esclarecem as causas das falhas anteriores, registradas em INV-002 e INV-003. Na execução completa após o CT05, o CT04 passou nos três navegadores. As ocorrências anteriores permanecem em investigação; a nova aprovação não demonstra sua resolução.

**CT05:** adiciona 3 unidades de Combination Pliers em um contexto novo, sem depender do CT04. O preço esperado é capturado no card e conferido nos detalhes. O subtotal é calculado com multiplicação em centavos inteiros e comparado com o subtotal da linha e o total do carrinho; também são verificados o produto único, a quantidade e o preço unitário da linha. Não há preço ou identificador de produto fixado no teste.

**Validação do CT05 em 13/12/2026:** três aprovações na execução isolada em 16,7 segundos e três aprovações na suíte completa, cobrindo Chromium, Firefox e WebKit, sem retries ou alterações nos critérios de aceitação. Os cinco cenários do MVP estão implementados; a aprovação global continua bloqueada pelas falhas abertas de CT01 e CT03.

**Limites da validação:** o CT02 infere a categoria pela nomenclatura dos produtos exibidos, sem consultar a categoria de cada item. O CT03 valida a consistência do preço entre páginas, sem verificar uma fonte comercial independente. O CT05 verifica consistência com o preço do catálogo para um único produto, sem fonte comercial independente, descontos ou frete. Verificar o botão Add to cart no CT03 não comprova a adição ao carrinho. No WebKit, a falha da imagem interrompe o CT03 antes da assertion do botão.

<a id="bugs-e-investigacao"></a>

## Bugs e investigação

As ocorrências possuem identificadores locais neste README. Não há vínculo registrado com issues externas. **Severidade e prioridade ainda não foram classificadas**; o impacto está descrito para apoiar essa decisão, sem presumir critérios de um ambiente produtivo.

| ID | Defeito ou ocorrência | Funcionalidade | Severidade | Status | Evidências e teste |
| --- | --- | --- | --- | --- | --- |
| BUG-001 | Busca pelo nome completo não encontra produto existente | Busca, CT01 | Não classificada | Aberto conforme registro | [Investigação](#bug-001), [teste](tests/busca-produto.spec.ts) |
| INV-001 | Imagem de Combination Pliers não carrega no WebKit | Detalhes, CT03 | Não classificada | Em investigação | [Investigação](#inv-001), [teste](tests/detalhes-produto.spec.ts) |
| INV-002 | Produto não localizado no carrinho em uma execução do Firefox | Inclusão no carrinho, CT04 | Não classificada | Em investigação; não reproduzida nas verificações seguintes | [Registro](#inv-002), [teste](tests/adicionar-carrinho.spec.ts) |
| INV-003 | Inclusão rejeitada com mensagem de produto inválido no WebKit | Inclusão no carrinho, CT04 | Não classificada | Em investigação; execução isolada posterior aprovada | [Registro](#inv-003), [teste](tests/adicionar-carrinho.spec.ts) |

**Leitura dos achados:** 1 bug registrado na busca e 3 ocorrências sem atribuição definitiva à aplicação. BUG-001 e INV-001 foram detectados pela automação e aprofundados com inspeção de rede e do estado da página. INV-002 foi observada em uma execução do CT04 e não reapareceu na execução isolada e nas três repetições seguintes do Firefox. INV-003 foi observada no CT04 da suíte completa, mas não na execução isolada posterior do WebKit. Não foi estabelecida relação causal entre INV-002 e INV-003. Não há defeito adicional registrado como descoberta exclusivamente manual, nem distribuição por severidade disponível.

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

<a id="inv-002"></a>
<details>
<summary><strong>INV-002 | Produto não localizado no carrinho em uma execução do Firefox</strong></summary>

- **Identificador e data:** INV-002, observada em 13/12/2026 na primeira execução isolada do CT04 nos três navegadores.
- **Funcionalidade:** inclusão no carrinho, CT04.
- **Status:** causa em investigação; falha pontual não reproduzida nas quatro execuções seguintes do Firefox. Não classificada como bug da aplicação.
- **Severidade / prioridade:** não classificadas.

**Fluxo observado:** abrir Combination Pliers pela listagem, adicionar uma unidade e abrir o carrinho pelo menu. Mensagem de sucesso e contador 1 foram validados, mas nenhum elemento `product-title` foi encontrado no prazo de 5 segundos após navegar para `/checkout`.

**Esperado:** o carrinho deve exibir o produto adicionado. **Obtido nessa execução:** a assertion de presença falhou. O contexto de erro não trouxe um snapshot da página, impedindo distinguir uma falha de renderização, rede ou persistência.

**Impacto potencial:** caso o comportamento se confirme, o usuário pode receber confirmação de inclusão sem conseguir visualizar o item. Não há evidência suficiente para afirmar perda do produto ou atribuir a causa à aplicação.

**Verificação adicional:** o mesmo teste passou no Firefox em uma execução isolada com `--trace=retain-on-failure` (14,2 segundos) e em três repetições com o mesmo recurso (30,7 segundos), sem alteração de expectativa ou timeout. As execuções aprovadas não retiveram traces de falha. A primeira execução terminou com duas aprovações e uma falha em 32,8 segundos; o texto do erro indicava uma lista vazia para `[data-test="product-title"]`.

Na execução completa após o CT05, o CT04 também passou no Firefox. A causa da falha inicial permanece sem esclarecimento.

**Teste relacionado:** [adicionar-carrinho.spec.ts](tests/adicionar-carrinho.spec.ts). Para investigar novas ocorrências:

```bash
npx playwright test tests/adicionar-carrinho.spec.ts --project=firefox --trace=retain-on-failure
```

O teste permanece ativo. Uma aprovação posterior não esclarece a causa da falha anterior. Se ela reaparecer, inspecionar o trace e as requisições do carrinho antes de classificar o defeito.

</details>

<a id="inv-003"></a>
<details>
<summary><strong>INV-003 | Inclusão rejeitada com mensagem de produto inválido no WebKit</strong></summary>

- **Identificador e data:** INV-003, observada em 13/12/2026 na execução completa de 18 combinações.
- **Funcionalidade:** inclusão no carrinho, CT04, projeto WebKit.
- **Status:** em investigação; não classificada como bug confirmado da aplicação.
- **Severidade / prioridade:** não classificadas.
- **Pré-condição:** Combination Pliers disponível e selecionado pela listagem da aplicação, sem identificador fixado no teste.

**Reprodução:** executar `npx playwright test`, abrir Combination Pliers pela listagem e clicar em Add to cart, conforme o CT04.

**Esperado:** confirmação de inclusão e produto presente no carrinho. **Obtido na suíte completa:** o alerta exibiu `The selected product id is invalid.`, interrompendo o teste antes da conferência do contador e do carrinho.

**Impacto potencial:** o usuário não consegue adicionar o produto exibido no catálogo nessa execução. O alcance e a causa da rejeição ainda não foram determinados.

**Evidências:** o contexto local da falha no WebKit registra o texto do alerta. Uma execução isolada posterior, com `--trace=on`, passou em 8,6 segundos; o trace dessa aprovação mostrou consulta do produto com HTTP 200, criação do carrinho com HTTP 201, inclusão com HTTP 200 e leitura do carrinho com HTTP 200. Essa execução bem-sucedida não explica a rejeição anterior.

Na execução completa após o CT05, o CT04 também passou no WebKit. A ocorrência permanece registrada até que sua causa seja esclarecida.

**Teste relacionado:** [adicionar-carrinho.spec.ts](tests/adicionar-carrinho.spec.ts). Para coletar evidência de novas ocorrências:

```bash
npx playwright test tests/adicionar-carrinho.spec.ts --project=webkit --trace=on
```

Naquela investigação, o trace adicional foi salvo localmente em `test-results/ct04-investigacao/`, com reporter de terminal para preservar o relatório HTML da suíte completa. Artefatos locais são temporários e podem ser substituídos pelas próximas execuções. Nenhum identificador de produto foi trocado e nenhuma assertion foi removida. Investigar a requisição e a resposta da inclusão se a rejeição reaparecer, antes de atribuir a causa à aplicação, aos dados ou à automação.

</details>

### Experimento da imagem no WebKit — 26/12/2026 (UTC)

Estudo preservado na branch [`cross-browser-image-rendering`](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/tree/cross-browser-image-rendering), executado em Windows 10 build 19045, Node.js 22.20.0 e npm 11.13.0. Foram três repetições por combinação, com um worker, zero retries, execução headless e trace ativo em todas as tentativas. A data local era 25/12/2026 (UTC−03). O mesmo teste CT03 e produto Combination Pliers foram usados nas quatro combinações.

| Playwright | Navegador em execução | Aprovados / falhos | Falhas antes da imagem | HTTP da imagem | Estado final da imagem nas 3 tentativas |
| --- | --- | --- | --- | --- | --- |
| 1.64.1 | WebKit 27.2 | 0 / 3 | 0 | 200, `image/avif` | `complete=true`, dimensões naturais `0 × 0`; falha no `expect.poll` |
| 1.64.1 | Chromium 156.0.8078.4 | 3 / 0 | 0 | 200, `image/avif` | Visível, carregada; dimensões naturais `640 × 432` |
| 1.66.1 | WebKit 27.2 | 0 / 3 | 0 | 200, `image/avif` | `complete=true`, dimensões naturais `0 × 0`; falha no `expect.poll` |
| 1.66.1 | Chromium 161.0.8219.4 | 3 / 0 | 0 | 200, `image/avif` | Visível, carregada; dimensões naturais `640 × 432` |

**Resultado:** a INV-001 foi reproduzida nas duas versões; atualizar para 1.66.1 não resolveu a ocorrência neste ambiente. O elemento passou em `toBeVisible`, mas a imagem não carregou no WebKit. A captura final de uma tentativa 1.64.1 mostra o ícone de imagem quebrada; a inspeção dos eventos de rede do trace dessa tentativa confirma HTTP 200 para `/assets/img/products/pliers01.avif`. HTTP 200 e `complete=true`, isoladamente, não comprovam decodificação ou exibição da imagem. Os dados não permitem atribuir a causa ao arquivo, ao decoder ou à aplicação, nem generalizar para Safari em macOS.

As versões foram confirmadas com `npx playwright --version` e os navegadores correspondentes foram instalados. O WebKit informa 27.2 em ambas, mas as revisões são distintas: 2370 (1.64.1) e 2413 (1.66.1). Ordem: 1.64.1 WebKit, 1.64.1 Chromium, 1.66.1 WebKit, 1.66.1 Chromium. O catálogo público não foi congelado; não há controle sobre mudanças remotas ou CDN. As assertions, os timeouts e a configuração base foram preservados; um observador opcional adicionou diagnóstico e captura ao final de cada tentativa.

Os [resultados por tentativa](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/blob/cross-browser-image-rendering/docs/experimentos/imagem-webkit-2026-12-26.json) estão versionados na branch de estudo, com versão do runner e navegador, horário, estado do elemento, respostas HTTP e erros. A `main` mantém este resumo; a instrumentação e os dados do experimento ficam na branch de estudo. Os 12 traces e relatórios JSON completos permanecem locais em `test-results/`, em diretórios separados por combinação. Não estão publicados no GitHub.

Para reproduzir em PowerShell, acesse a branch de estudo com `git switch cross-browser-image-rendering` e execute o bloco de teste para cada versão (`1.64.1`, `1.66.1`) e projeto (`webkit`, `chromium`), ajustando as duas variáveis:

```powershell
$versao = '1.64.1'
$projeto = 'webkit'
npm install --no-save --package-lock=false "@playwright/test@$versao"
npx playwright --version
npx playwright install webkit chromium
$env:IMAGE_DIAGNOSTICS = '1'
$env:PLAYWRIGHT_JSON_OUTPUT_FILE = "test-results/$versao-$projeto.json"
npx playwright test tests/detalhes-produto.spec.ts --project=$projeto --repeat-each=3 --workers=1 --retries=0 --trace=on --output="test-results/$versao-$projeto" --reporter=list,json
```

O diretório de saída é [limpo pelo Playwright ao iniciar](https://playwright.dev/docs/api/class-testconfig#test-config-output-dir); preserve os artefatos antes de repetir a mesma combinação. O reporter `list,json` evita sobrescrever o HTML anterior e abrir um servidor de relatório após as falhas. Gere o resumo com `node scripts/summarize-image-experiment.cjs test-results/1.64.1-webkit.json test-results/1.64.1-chromium.json test-results/1.66.1-webkit.json test-results/1.66.1-chromium.json`. Ao terminar, remova as variáveis com `Remove-Item Env:IMAGE_DIAGNOSTICS, Env:PLAYWRIGHT_JSON_OUTPUT_FILE` e restaure as dependências com `npm ci` e `npx playwright install`. Neste experimento, as dependências foram restauradas para 1.64.1, sem alterar o manifesto ou lockfile.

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

A suíte usa Playwright Test diretamente em cinco arquivos de especificação. Os dados parametrizados ficam no teste de busca; os cenários de filtro, detalhes, inclusão e conferência do carrinho são independentes e iniciam na página inicial.

```mermaid
flowchart TD
    A[CLI ou GitHub Actions] --> B[Playwright Test]
    B --> C[playwright.config.ts]
    C --> D[Specs de busca, filtro, detalhes e carrinho]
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

**Dados e dependências externas.** Os nomes de produtos e a categoria são dados estáticos no código. Preço e destino do card são capturados em execução no CT03; no CT05, o preço de referência vem do card e a quantidade esperada é fixada em 3 unidades. Não há seed, limpeza de dados, mocks ou controle do catálogo remoto. Mudanças no ambiente público podem exigir distinguir regressão funcional, alteração de dados e indisponibilidade externa.

**Riscos ainda sem cobertura.** A inclusão e a conferência do carrinho estão automatizadas para um único produto. Alterações de quantidade dentro do carrinho, múltiplos produtos, descontos, persistência após recarga e conclusão do checkout ainda não são cobertos. Também não há suítes específicas de acessibilidade, desempenho, segurança ou API. O uso de roles nos locators não equivale a uma auditoria de acessibilidade.

<a id="relatorios-e-evidencias"></a>

## Relatórios e evidências

| Recurso | Configuração e disponibilidade |
| --- | --- |
| Relatório HTML | Gerado em `playwright-report/`; consulta local com `npx playwright show-report` |
| Contextos de falha | Arquivos `error-context.md` encontrados nos artefatos locais de BUG-001 e INV-001; auxiliam a inspeção da página e da assertion |
| Traces | Padrão `on-first-retry`; sem retries locais, sua existência não é garantida. A execução após o CT05 usou `--trace=retain-on-failure` e reteve quatro traces de falha |
| Screenshots e vídeos | Não há captura automática explicitamente configurada nem evidências visuais versionadas |
| Relatório do CI | Upload como `playwright-report`, quando o job não é cancelado, com retenção de 30 dias |

O [workflow e seu histórico](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml) permitem consultar runs e baixar o relatório quando houver artefato disponível. Nenhum run específico foi vinculado como prova dos resultados locais. A geração do HTML não publica um site de relatório.

`playwright-report/` e `test-results/` estão no [.gitignore](.gitignore). Os contextos locais apoiam a investigação, mas não ficam acessíveis a quem apenas navega pelo repositório no GitHub. Por isso, os registros acima referenciam os testes e descrevem as evidências disponíveis, sem criar links públicos para arquivos ignorados.

O resultado atual de **17 aprovações e 4 falhas em 82,7 segundos** provém da execução completa de 13/12/2026 após a implementação do CT05, com `npx playwright test --trace=retain-on-failure`. O relatório HTML registra 21 combinações, sem skips ou resultados classificados como flaky nessa execução. Os contextos e quatro traces locais documentam as falhas de BUG-001 e INV-001. O parâmetro de trace foi aplicado somente nessa execução; a configuração padrão não foi alterada. As execuções adicionais de investigação não estão incluídas nessa contagem. A ausência de classificação flaky em uma execução sem retries não comprova estabilidade entre execuções. Uma listagem de testes não comprova execução ou aprovação e pode regenerar o relatório HTML; preserve os artefatos de uma execução antes de novos comandos.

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
| Adicionar ao carrinho | `npx playwright test tests/adicionar-carrinho.spec.ts` |
| Conferir produto, quantidade e valores | `npx playwright test tests/validar-carrinho.spec.ts` |
| Navegador visível | `npx playwright test --project=chromium --headed` |
| Interface interativa | `npx playwright test --ui` |
| Inventário sem executar os testes | `npx playwright test --list` |
| Checagem de tipos | `npx tsc --noEmit` |
| Abrir relatório local | `npx playwright show-report` |

Os nomes de projetos disponíveis são `chromium`, `firefox` e `webkit`. Os comandos são invocados diretamente pela CLI; não há scripts npm definidos. A checagem de tipos com `npx tsc --noEmit` foi aprovada após a implementação do CT05.

### Integração contínua

O [workflow Playwright Tests](.github/workflows/playwright.yml) roda em pushes e pull requests para `main` e `master`, em `ubuntu-latest`. Ele prepara Node.js LTS, executa `npm ci`, instala navegadores e dependências de sistema e roda `npx playwright test`.

No CI há um worker e até dois retries por teste com falha. Localmente há zero retries e o número de workers usa o padrão do runner. `fullyParallel` está habilitado e `forbidOnly` impede `test.only` no CI. Os 21 pares de teste e navegador podem gerar mais tentativas no CI devido aos retries. O upload do relatório usa `if: !cancelled()` e retenção de 30 dias.

## Estrutura de diretórios

```text
playwright-typescript-e2e-toolshop/
├── .github/workflows/playwright.yml  # Pipeline de testes e artefatos
├── .vscode/settings.json            # Preferências locais do editor
├── tests/
│   ├── adicionar-carrinho.spec.ts     # CT04: inclusão e presença no carrinho
│   ├── busca-produto.spec.ts         # CT01: três conjuntos de dados
│   ├── detalhes-produto.spec.ts      # CT03: card e página de detalhes
│   ├── filtro-categoria.spec.ts      # CT02: categoria Hammer
│   └── validar-carrinho.spec.ts      # CT05: quantidade e valores no carrinho
├── .gitignore                       # Exclusões de artefatos e dados locais
├── package.json                     # Dependências do projeto
├── package-lock.json                # Versões para instalação reproduzível
├── playwright.config.ts             # Navegadores e execução
├── tsconfig.json                    # TypeScript estrito
└── README.md
```

## Próximas evoluções

1. Investigar o contrato de busca do BUG-001, a compatibilidade do AVIF da INV-001 e novas ocorrências de INV-002 e INV-003, preservando os critérios de aceitação dos testes.
2. Disponibilizar evidências persistentes e associar os registros a issues, com severidade e prioridade triadas separadamente.
3. Ampliar os testes do carrinho para alteração de quantidade, múltiplos produtos e persistência após recarga.
4. Evoluir para cadastro, login e checkout, com preparação de dados e validações UI + API quando o escopo exigir.
5. Avaliar abstrações compartilhadas e fixação da versão de Node no CI conforme a suíte crescer.

Esses itens são propostas de evolução; não entram nas métricas de recursos implementados.

## Sobre a autora

**[Deborah Mancilha](https://github.com/deborahmancilha)**

Este projeto integra meu portfólio de QA e Engenharia de Qualidade. A evolução documentada apresenta decisões de cobertura, automação com Playwright, investigação de falhas e comunicação do impacto funcional dos achados. O código, os critérios de validação e as limitações registradas permitem avaliar essas competências diretamente.
