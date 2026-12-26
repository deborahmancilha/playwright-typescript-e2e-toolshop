# INV-001 | Imagem de Combination Pliers não carrega no WebKit

[Voltar ao README](../../README.md) · [Histórico de execuções](../historico-execucoes.md)

- **Identificador e data:** INV-001, identificada em 13/12/2026.
- **Funcionalidade:** detalhes de produto, CT03.
- **Status:** em investigação ativa. A causa ainda não foi atribuída à aplicação.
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

**Evidências:** contexto local da falha no `expect.poll` e resultados registrados da comparação entre navegadores. A inspeção inicial de rede e do DOM foi descrita no registro, sem captura persistente versionada em 13/12. As capturas do experimento de 26/12 estão incluídas na comparação visual abaixo. Consulte [relatórios e evidências](../../docs/execucao.md#relatorios-e-evidencias).

**Teste relacionado:** [detalhes-produto.spec.ts](../../tests/detalhes-produto.spec.ts). A falha isolada também foi registrada em 13/12/2026: duas aprovações e uma falha em 18,9 segundos.

**Investigação pendente:** verificar compatibilidade e decodificação do AVIF na versão do WebKit e no sistema operacional de execução. Uma resposta HTTP 200 não comprova que a imagem foi decodificada. O teste com falha, por si só, não confirma um defeito da aplicação.


## Experimento da imagem no WebKit — 26/12/2026 (UTC)

Estudo preservado na branch [`cross-browser-image-rendering`](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/tree/cross-browser-image-rendering), executado em Windows 10 build 19045, Node.js 22.20.0 e npm 11.13.0. Foram três repetições por combinação, com um worker, zero retries, execução headless e trace ativo em todas as tentativas. A data local era 25/12/2026 (UTC−03). O mesmo teste CT03 e produto Combination Pliers foram usados nas quatro combinações.

| Playwright | Navegador em execução | Aprovados / falhos | Falhas antes da imagem | HTTP da imagem | Estado final da imagem nas 3 tentativas |
| --- | --- | --- | --- | --- | --- |
| 1.64.1 | WebKit 27.2 | 0 / 3 | 0 | 200, `image/avif` | `complete=true`, dimensões naturais `0 × 0`; falha no `expect.poll` |
| 1.64.1 | Chromium 156.0.8078.4 | 3 / 0 | 0 | 200, `image/avif` | Visível, carregada; dimensões naturais `640 × 432` |
| 1.66.1 | WebKit 27.2 | 0 / 3 | 0 | 200, `image/avif` | `complete=true`, dimensões naturais `0 × 0`; falha no `expect.poll` |
| 1.66.1 | Chromium 161.0.8219.4 | 3 / 0 | 0 | 200, `image/avif` | Visível, carregada; dimensões naturais `640 × 432` |

### Comparação visual — capturas originais

Capturas do anexo `final-page` da **tentativa 1**, com Playwright **1.64.1**, no ambiente Windows 10 descrito acima. Foram extraídas dos relatórios JSON locais do experimento, sem recorte, redimensionamento do arquivo ou edição. A tabela apresenta as imagens em escala reduzida; clique para abrir o PNG original.

| Chromium 156.0.8078.4 — aprovado | WebKit 27.2 (revisão 2370) — falhou |
| --- | --- |
| [![Combination Pliers com a fotografia carregada no Chromium](../evidencias/inv-001/chromium-playwright-1.64.1-tentativa-1.png)](../evidencias/inv-001/chromium-playwright-1.64.1-tentativa-1.png) | [![Combination Pliers com ícone de imagem quebrada no WebKit](../evidencias/inv-001/webkit-playwright-1.64.1-tentativa-1.png)](../evidencias/inv-001/webkit-playwright-1.64.1-tentativa-1.png) |
| Início: `2026-12-26T02:29:09.631Z` | Início: `2026-12-26T02:28:29.890Z` |
| Imagem: `complete=true`, dimensões naturais `640 × 432` | Imagem: `complete=true`, dimensões naturais `0 × 0` |

**Origem e limites:** anexos de `test-results/1.64.1-chromium.json` e `test-results/1.64.1-webkit.json`, correspondentes às primeiras linhas de cada combinação no [JSON versionado](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/blob/cross-browser-image-rendering/docs/experimentos/imagem-webkit-2026-12-26.json). Os PNGs têm resoluções de 1280 × 720 e 2560 × 1440, respectivamente; a comparação evidencia o carregamento da imagem, não equivalência visual pixel a pixel. Horários indicam o início das tentativas, não o instante exato das capturas. As imagens registram o estado final de duas das 12 tentativas; não substituem os resultados agregados nem determinam a causa da falha.

**Resultado:** a INV-001 foi reproduzida nas duas versões; atualizar para 1.66.1 não resolveu a ocorrência neste ambiente. O elemento passou em `toBeVisible`, mas a imagem não carregou no WebKit. A captura final de uma tentativa 1.64.1 mostra o ícone de imagem quebrada; a inspeção dos eventos de rede do trace dessa tentativa confirma HTTP 200 para `/assets/img/products/pliers01.avif`. HTTP 200 e `complete=true`, isoladamente, não comprovam decodificação ou exibição da imagem. Os dados não permitem atribuir a causa ao arquivo, ao decoder ou à aplicação, nem generalizar para Safari em macOS.

As versões foram confirmadas com `npx playwright --version` e os navegadores correspondentes foram instalados. O WebKit informa 27.2 em ambas, mas as revisões são distintas: 2370 (1.64.1) e 2413 (1.66.1). Ordem: 1.64.1 WebKit, 1.64.1 Chromium, 1.66.1 WebKit, 1.66.1 Chromium. O catálogo público não foi congelado; não há controle sobre mudanças remotas ou CDN. As assertions, os timeouts e a configuração base foram preservados; um observador opcional adicionou diagnóstico e captura ao final de cada tentativa.

Os [resultados por tentativa](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/blob/cross-browser-image-rendering/docs/experimentos/imagem-webkit-2026-12-26.json) estão versionados na branch de estudo, com versão do runner e navegador, horário, estado do elemento, respostas HTTP e erros. A `main` mantém este resumo; a instrumentação e os dados do experimento ficam na branch de estudo. Os 12 traces e relatórios JSON completos permanecem locais em `test-results/`, em diretórios separados por combinação. Os relatórios completos e traces não estão publicados no GitHub; os dois PNGs selecionados foram adicionados a `docs/evidencias/inv-001/` nesta documentação.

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
