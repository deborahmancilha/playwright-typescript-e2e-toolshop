# Histórico de execuções

[Voltar ao README](../README.md) · [Execução e artefatos](execucao.md)

Os resultados abaixo são registros históricos, não uma nova execução nem um indicador em tempo real. As durações são as registradas no README original; os artefatos de 13/12 são locais e não têm run de CI vinculado.

| Data | Escopo | Resultado registrado | Duração |
| --- | --- | --- | --- |
| 10/12/2026 | Investigação da busca | Nome completo: HTTP 200, `total: 0`; termo parcial: três produtos | Não registrada |
| 13/12/2026 | CT03 isolado, três navegadores | 2 aprovações / 1 falha (WebKit) | 18,9 s |
| 13/12/2026 | Primeira execução do CT04, três navegadores | 2 aprovações / 1 falha (Firefox, INV-002) | 32,8 s |
| 13/12/2026 | CT04 Firefox isolado; depois três repetições | 1 aprovação; depois 3 aprovações | 14,2 s; 30,7 s |
| 13/12/2026 | Suíte anterior ao CT05, 18 combinações | CT04 aprovado em Chromium/Firefox; rejeitado no WebKit (INV-003). Total de aprovações/falhas não informado nesse registro | Não registrada |
| 13/12/2026 | CT04 WebKit isolado com trace | 1 aprovação | 8,6 s |
| 13/12/2026 | CT05 isolado, três navegadores | 3 aprovações | 16,7 s |
| 13/12/2026 | Suíte após CT05, 21 combinações | 17 aprovações / 4 falhas: BUG-001 × 3 e INV-001 × 1 | 82,7 s |
| 26/12/2026 UTC (25/12 local, UTC−03) | Experimento CT03, duas versões × dois navegadores × três repetições | WebKit: 6 falhas / 6; Chromium: 6 aprovações / 6 | Não consolidada |

## Contexto das execuções de 13/12/2026

**Histórico do CT04 em 13/12/2026, antes da implementação do CT05:** na suíte completa passou em Chromium e Firefox e falhou no WebKit por mensagem de produto inválido. Uma nova execução isolada do WebKit com trace passou em 8,6 segundos. A primeira execução do CT04 nos três navegadores teve uma falha de presença no Firefox; a execução isolada e as três repetições seguintes desse navegador passaram. Essas novas aprovações não esclarecem as causas das falhas anteriores, registradas em INV-002 e INV-003. Na execução completa após o CT05, o CT04 passou nos três navegadores. As ocorrências anteriores permanecem em investigação; a nova aprovação não demonstra sua resolução.

**Validação do CT05 em 13/12/2026:** três aprovações na execução isolada em 16,7 segundos e três aprovações na suíte completa, cobrindo Chromium, Firefox e WebKit, sem retries ou alterações nos critérios de aceitação. Os cinco cenários do MVP estão implementados; a aprovação global continua bloqueada pelas falhas abertas de CT01 e CT03.

O resultado histórico de **17 aprovações e 4 falhas em 82,7 segundos** provém da execução completa de 13/12/2026 após a implementação do CT05, com `npx playwright test --trace=retain-on-failure`. O relatório HTML registra 21 combinações, sem skips ou resultados classificados como flaky nessa execução. Os contextos e quatro traces locais documentam as falhas de BUG-001 e INV-001. O parâmetro de trace foi aplicado somente nessa execução; a configuração padrão não foi alterada. As execuções adicionais de investigação não estão incluídas nessa contagem. A ausência de classificação flaky em uma execução sem retries não comprova estabilidade entre execuções. Uma listagem de testes não comprova execução ou aprovação e pode regenerar o relatório HTML; preserve os artefatos de uma execução antes de novos comandos.

## Experimento de 26/12/2026 UTC

Os [12 resultados por tentativa](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/blob/cross-browser-image-rendering/docs/experimentos/imagem-webkit-2026-12-26.json) estão versionados na branch de estudo. Consulte a [INV-001](investigacoes/inv-001-imagem-webkit.md#experimento-da-imagem-no-webkit--26122026-utc) para ambiente, matriz, comandos, hipóteses e limitações. Os relatórios completos e os 12 traces permanecem locais.

## Classificação e rastreabilidade dos achados

BUG-001 e INV-001 foram detectados pela automação e aprofundados com inspeção de rede e do estado da página. Não há defeito adicional registrado como descoberta exclusivamente manual, nem distribuição por severidade disponível. Os identificadores são locais, sem vínculo registrado com issues externas. Severidade e prioridade ainda não foram classificadas; os impactos descritos nos registros apoiam a triagem, sem presumir critérios de ambiente produtivo.

INV-002 e INV-003 não têm relação causal estabelecida. Aprovações posteriores não esclarecem as causas nem encerram as ocorrências. Consulte os registros de [busca](investigacoes/bug-001-busca.md), [imagem](investigacoes/inv-001-imagem-webkit.md), [presença no carrinho](investigacoes/inv-002-carrinho.md) e [produto inválido](investigacoes/inv-003-produto-invalido.md).
