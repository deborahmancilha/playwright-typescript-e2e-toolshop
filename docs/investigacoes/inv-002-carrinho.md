# INV-002 | Produto não localizado no carrinho em uma execução do Firefox

[Voltar ao README](../../README.md) · [Histórico de execuções](../historico-execucoes.md)

- **Identificador e data:** INV-002, observada em 13/12/2026 na primeira execução isolada do CT04 nos três navegadores.
- **Funcionalidade:** inclusão no carrinho, CT04.
- **Status:** Não reproduzida nas verificações posteriores | Em monitoramento.
- **Severidade / prioridade:** não classificadas.
- **Reclassificação:** 26/12/2026, após as verificações posteriores aprovadas. Fora da investigação ativa; não classificada como corrigida nem como bug confirmado da aplicação.

**Fluxo observado:** abrir Combination Pliers pela listagem, adicionar uma unidade e abrir o carrinho pelo menu. Mensagem de sucesso e contador 1 foram validados, mas nenhum elemento `product-title` foi encontrado no prazo de 5 segundos após navegar para `/checkout`.

**Esperado:** o carrinho deve exibir o produto adicionado. **Obtido nessa execução:** a assertion de presença falhou. O contexto de erro não trouxe um snapshot da página, impedindo distinguir uma falha de renderização, rede ou persistência.

**Impacto potencial:** caso o comportamento se confirme, o usuário pode receber confirmação de inclusão sem conseguir visualizar o item. Não há evidência suficiente para afirmar perda do produto ou atribuir a causa à aplicação.

**Verificação adicional:** o mesmo teste passou no Firefox em uma execução isolada com `--trace=retain-on-failure` (14,2 segundos) e em três repetições com o mesmo recurso (30,7 segundos), sem alteração de expectativa ou timeout. As execuções aprovadas não retiveram traces de falha. A primeira execução terminou com duas aprovações e uma falha em 32,8 segundos; o texto do erro indicava uma lista vazia para `[data-test="product-title"]`.

Na execução completa após o CT05, o CT04 também passou no Firefox. A causa da falha inicial permanece sem esclarecimento.

**Teste relacionado:** [adicionar-carrinho.spec.ts](../../tests/adicionar-carrinho.spec.ts). Para investigar novas ocorrências:

```bash
npx playwright test tests/adicionar-carrinho.spec.ts --project=firefox --trace=retain-on-failure
```

O teste permanece ativo. Uma aprovação posterior não esclarece a causa da falha anterior. Se ela reaparecer, inspecionar o trace e as requisições do carrinho antes de classificar o defeito.

## Disponibilidade da evidência original

Na revisão dos artefatos locais para inclusão de evidências na documentação, não foram localizados o contexto de erro original da falha no Firefox, captura de tela, trace ou relatório específico daquela primeira execução do CT04. O registro histórico informa que o contexto original não continha snapshot da página; portanto, não há imagem preservada que permita mostrar o estado do carrinho na falha.

A evidência disponível da ocorrência original é o [relato histórico de 13/12/2026](../historico-execucoes.md), com a assertion afetada, duração e resultados das verificações posteriores. Ele é um registro descritivo, não um log original publicado. Não foi criada uma captura de uma execução nova para representar a ocorrência anterior.

Para complementar este documento, será necessário recuperar o contexto ou relatório daquela execução, caso exista em backup. Se a ocorrência reaparecer, o comando acima permite reter o trace da nova falha, que deverá ser identificado com sua própria data e execução. A causa permanece sem esclarecimento e a evidência visual original está indisponível. O status atual é de monitoramento.

## Nova verificação com captura — 26/12/2026 (UTC)

**Ambiente das novas verificações:** Windows 10 build 19045, Node.js 22.20.0 e Playwright Test 1.64.1, projeto `firefox`, contra o Toolshop público. Data local: 26/12/2026 (UTC−03).

| Tentativa no Firefox | Início UTC em 26/12/2026 | Resultado | Duração | Evidência coletada |
| --- | --- | --- | --- | --- |
| 1 — trace | `2026-12-26T03:05:32.796Z` | Aprovado | 10,950 s | Trace e relatório JSON locais |
| 2 — trace e captura | `2026-12-26T03:06:24.132Z` | Aprovado | 7,607 s | Trace e relatório JSON locais; PNG preservado abaixo |

[![CT04 aprovado no Firefox: Combination Pliers presente no carrinho e mensagem de sucesso](../evidencias/inv-002/firefox-ct04-reexecucao-2026-12-26.png)](../evidencias/inv-002/firefox-ct04-reexecucao-2026-12-26.png)

**Resultado desta execução:** CT04 aprovado no Firefox em **7,6 s**, com início em `2026-12-26T03:06:24.132Z`. A captura automática ao término mostra Combination Pliers no carrinho, contador 1 e a mensagem `Product added to shopping cart.`. O PNG original (1280 × 720 pixels) foi copiado sem edição do anexo `screenshot` do relatório local.

Foram feitas duas novas execuções isoladas do CT04 em Firefox e WebKit, ambas com um worker, zero retries, headless e trace ativo. Na segunda, uma configuração temporária adicionou apenas `screenshot: 'on'` para preservar o estado final. Os quatro testes passaram; a imagem acima pertence à segunda execução. Testes, assertions, timeouts, configuração versionada e dependências não foram alterados.

**Interpretação:** a ocorrência histórica não foi reproduzida nessas verificações. Esta imagem é evidência de uma execução posterior aprovada, não da falha de 13/12 nem de sua correção. O teste foi executado isoladamente, sem reproduzir o contexto da suíte completa que originou a INV-003. As causas anteriores permanecem sem esclarecimento; o status atual é de monitoramento, fora da investigação ativa.

Consulte o [resumo JSON das quatro tentativas](../evidencias/ct04-reexecucoes-2026-12-26.json), com horários, resultados e SHA-256 das capturas, e o [histórico com ambiente e comandos](../historico-execucoes.md#novas-verificações-do-ct04--26122026-utc). Os relatórios completos e traces permanecem locais em `test-results/ct04-reexecucao-2026-12-26/` e `test-results/ct04-capturas-2026-12-26/`.

## Monitoramento e critério de reabertura

O CT04 permanece ativo na suíte de regressão, com os mesmos critérios de aceitação. A investigação desta ocorrência deverá ser reaberta caso ela volte a ser reproduzida. Nesse caso, preservar trace, contexto da falha e respostas de rede, registrar a nova data, ambiente e escopo da execução e comparar com o histórico antes de atribuir uma causa.

A mudança para monitoramento decorre da ausência de reprodução nas verificações posteriores, incluindo as quatro aprovações de 26/12/2026 (duas por navegador). Nenhuma causa raiz ou correção específica foi confirmada; o registro histórico e suas limitações permanecem preservados.
