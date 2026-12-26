# Execução, relatórios e evidências

[Voltar ao README](../README.md) · [Histórico de execuções](historico-execucoes.md)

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

A URL base está em [playwright.config.ts](../playwright.config.ts). A suíte acessa a aplicação pública; não há servidor local configurado. VS Code e a extensão Playwright Test for VSCode são opcionais.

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

O [workflow Playwright Tests](../.github/workflows/playwright.yml) roda em pushes e pull requests para `main` e `master`, em `ubuntu-latest`. Ele prepara Node.js LTS, executa `npm ci`, instala navegadores e dependências de sistema e roda `npx playwright test`.

No CI há um worker e até dois retries por teste com falha. Localmente há zero retries e o número de workers usa o padrão do runner. `fullyParallel` está habilitado e `forbidOnly` impede `test.only` no CI. Os 21 pares de teste e navegador podem gerar mais tentativas no CI devido aos retries. O upload do relatório usa `if: !cancelled()` e retenção de 30 dias.

<a id="relatorios-e-evidencias"></a>

## Relatórios e evidências

| Recurso | Configuração e disponibilidade |
| --- | --- |
| Relatório HTML | Gerado em `playwright-report/`; consulta local com `npx playwright show-report` |
| Contextos de falha | Arquivos `error-context.md` encontrados nos artefatos locais de BUG-001 e INV-001; auxiliam a inspeção da página e da assertion |
| Traces | Padrão `on-first-retry`; sem retries locais, sua existência não é garantida. A execução após o CT05 usou `--trace=retain-on-failure` e reteve quatro traces de falha |
| Screenshots e vídeos | Na configuração base da main, não há captura automática explicitamente configurada. Um frame JPEG original e o contexto de erro do BUG-001 estão em `docs/evidencias/bug-001/`, apresentados no [BUG-001](investigacoes/bug-001-busca.md). Dois PNGs originais do experimento estão em `docs/evidencias/inv-001/`, exibidos na [INV-001](investigacoes/inv-001-imagem-webkit.md); a captura diagnóstica opcional pertence à branch de estudo. As novas verificações de CT04 também têm PNGs e um [resumo JSON](evidencias/ct04-reexecucoes-2026-12-26.json), descritos em INV-002 e INV-003. Não há vídeos versionados |
| Relatório do CI | Upload como `playwright-report`, quando o job não é cancelado, com retenção de 30 dias |

O [workflow e seu histórico](https://github.com/deborahmancilha/playwright-typescript-e2e-toolshop/actions/workflows/playwright.yml) permitem consultar runs e baixar o relatório quando houver artefato disponível. Nenhum run específico foi vinculado como prova dos resultados locais. A geração do HTML não publica um site de relatório.

`playwright-report/` e `test-results/` estão no [.gitignore](../.gitignore). Os contextos locais apoiam a investigação, mas não ficam acessíveis a quem apenas navega pelo repositório no GitHub. Por isso, os registros acima referenciam os testes e descrevem as evidências disponíveis, sem criar links públicos para arquivos ignorados.
