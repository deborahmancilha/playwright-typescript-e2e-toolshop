# INV-003 | Inclusão rejeitada com mensagem de produto inválido no WebKit

[Voltar ao README](../../README.md) · [Histórico de execuções](../historico-execucoes.md)

- **Identificador e data:** INV-003, observada em 13/12/2026 na execução completa de 18 combinações.
- **Funcionalidade:** inclusão no carrinho, CT04, projeto WebKit.
- **Status:** Não reproduzida nas verificações posteriores | Em monitoramento.
- **Severidade / prioridade:** não classificadas.
- **Reclassificação:** 26/12/2026, após as verificações posteriores aprovadas. Fora da investigação ativa; não classificada como corrigida nem como bug confirmado da aplicação.
- **Pré-condição:** Combination Pliers disponível e selecionado pela listagem da aplicação, sem identificador fixado no teste.

**Reprodução:** executar `npx playwright test`, abrir Combination Pliers pela listagem e clicar em Add to cart, conforme o CT04.

**Esperado:** confirmação de inclusão e produto presente no carrinho. **Obtido na suíte completa:** o alerta exibiu `The selected product id is invalid.`, interrompendo o teste antes da conferência do contador e do carrinho.

**Impacto potencial:** o usuário não consegue adicionar o produto exibido no catálogo nessa execução. O alcance e a causa da rejeição ainda não foram determinados.

**Evidências:** o contexto local da falha no WebKit registra o texto do alerta. Uma execução isolada posterior, com `--trace=on`, passou em 8,6 segundos; o trace dessa aprovação mostrou consulta do produto com HTTP 200, criação do carrinho com HTTP 201, inclusão com HTTP 200 e leitura do carrinho com HTTP 200. Essa execução bem-sucedida não explica a rejeição anterior.

Na execução completa após o CT05, o CT04 também passou no WebKit. A ocorrência permanece registrada até que sua causa seja esclarecida.

**Teste relacionado:** [adicionar-carrinho.spec.ts](../../tests/adicionar-carrinho.spec.ts). Para coletar evidência de novas ocorrências:

```bash
npx playwright test tests/adicionar-carrinho.spec.ts --project=webkit --trace=on
```

Naquela investigação, o trace adicional foi salvo localmente em `test-results/ct04-investigacao/`, com reporter de terminal para preservar o relatório HTML da suíte completa. Artefatos locais são temporários e podem ser substituídos pelas próximas execuções. Nenhum identificador de produto foi trocado e nenhuma assertion foi removida. Investigar a requisição e a resposta da inclusão se a rejeição reaparecer, antes de atribuir a causa à aplicação, aos dados ou à automação.

## Disponibilidade da evidência original

Na revisão dos artefatos locais para inclusão de evidências na documentação, não foram localizados o contexto original com o alerta `The selected product id is invalid.`, captura de tela ou relatório específico da falha do CT04 no WebKit. O diretório histórico `test-results/ct04-investigacao/` também não está presente no workspace atual; o trace da aprovação posterior descrito acima não pôde ser recuperado para publicação.

A evidência disponível da ocorrência original é o [relato histórico de 13/12/2026](../historico-execucoes.md), incluindo a mensagem observada e os códigos HTTP da execução posterior aprovada. Ele é um registro descritivo, não uma captura ou payload original publicado. Os códigos HTTP da aprovação não demonstram o comportamento de rede da falha anterior.

Para complementar este documento, será necessário recuperar os artefatos originais, caso existam em backup. Uma nova execução com trace pode registrar outra ocorrência, com data própria, mas não reconstruir a evidência histórica. Nenhuma imagem de sucesso foi usada para representar a rejeição, e a ocorrência permanece em monitoramento.

## Nova verificação com captura — 26/12/2026 (UTC)

**Ambiente das novas verificações:** Windows 10 build 19045, Node.js 22.20.0 e Playwright Test 1.64.1, projeto `webkit`, contra o Toolshop público. Data local: 26/12/2026 (UTC−03).

| Tentativa no WebKit | Início UTC em 26/12/2026 | Resultado | Duração | Evidência coletada |
| --- | --- | --- | --- | --- |
| 1 — trace | `2026-12-26T03:05:46.095Z` | Aprovado | 7,025 s | Trace e relatório JSON locais |
| 2 — trace e captura | `2026-12-26T03:06:33.825Z` | Aprovado | 5,608 s | Trace e relatório JSON locais; PNG preservado abaixo |

[![CT04 aprovado no WebKit: Combination Pliers presente no carrinho e mensagem de sucesso](../evidencias/inv-003/webkit-ct04-reexecucao-2026-12-26.png)](../evidencias/inv-003/webkit-ct04-reexecucao-2026-12-26.png)

**Resultado desta execução:** CT04 aprovado no WebKit em **5,6 s**, com início em `2026-12-26T03:06:33.825Z`. A captura automática ao término mostra Combination Pliers no carrinho, contador 1 e a mensagem `Product added to shopping cart.`. O PNG original (2560 × 1440 pixels) foi copiado sem edição do anexo `screenshot` do relatório local.

Foram feitas duas novas execuções isoladas do CT04 em Firefox e WebKit, ambas com um worker, zero retries, headless e trace ativo. Na segunda, uma configuração temporária adicionou apenas `screenshot: 'on'` para preservar o estado final. Os quatro testes passaram; a imagem acima pertence à segunda execução. Testes, assertions, timeouts, configuração versionada e dependências não foram alterados.

**Interpretação:** a ocorrência histórica não foi reproduzida nessas verificações. Esta imagem é evidência de uma execução posterior aprovada, não da falha de 13/12 nem de sua correção. O teste foi executado isoladamente, sem reproduzir o contexto da suíte completa que originou a INV-003. As causas anteriores permanecem sem esclarecimento; o status atual é de monitoramento, fora da investigação ativa.

Consulte o [resumo JSON das quatro tentativas](../evidencias/ct04-reexecucoes-2026-12-26.json), com horários, resultados e SHA-256 das capturas, e o [histórico com ambiente e comandos](../historico-execucoes.md#novas-verificações-do-ct04--26122026-utc). Os relatórios completos e traces permanecem locais em `test-results/ct04-reexecucao-2026-12-26/` e `test-results/ct04-capturas-2026-12-26/`.

## Monitoramento e critério de reabertura

O CT04 permanece ativo na suíte de regressão, com os mesmos critérios de aceitação. A investigação desta ocorrência deverá ser reaberta caso ela volte a ser reproduzida. Nesse caso, preservar trace, contexto da falha e respostas de rede, registrar a nova data, ambiente e escopo da execução e comparar com o histórico antes de atribuir uma causa.

A mudança para monitoramento decorre da ausência de reprodução nas verificações posteriores, incluindo as quatro aprovações de 26/12/2026 (duas por navegador). Nenhuma causa raiz ou correção específica foi confirmada; o registro histórico e suas limitações permanecem preservados.
