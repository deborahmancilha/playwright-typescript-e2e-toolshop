# Arquitetura e estratégia de testes

[Voltar ao README](../README.md) · [Execução e evidências](execucao.md)

## Objetivo e escopo

Validar a descoberta de produtos, a inclusão no carrinho e a conferência de produto, quantidade e valores, preparando a evolução para o restante do fluxo de compra. O MVP prevê busca, filtro por categoria, detalhes, adição ao carrinho e conferência de produto, quantidade e preço.

A cobertura atual usa a interface pública do Toolshop com dados do catálogo disponível. Cadastro, login, checkout e testes dedicados de API são evoluções futuras. A observação da resposta de busca apoia a sincronização e a investigação; não constitui uma suíte independente de testes de API.

## Tecnologias utilizadas

| Tecnologia | Uso real no projeto | Referência |
| --- | --- | --- |
| Playwright Test 1.64.1 | Runner, locators, assertions e automação de navegadores | [Lockfile](../package-lock.json) |
| TypeScript 7.0.2 | Testes e configuração com `strict: true` e `noEmit` | [tsconfig.json](../tsconfig.json) |
| Node.js e npm | Execução e instalação das dependências | Ambiente de referência verificado: Node.js 22.20.0 e npm 11.13.0 |
| GitHub Actions | Instalação, execução e publicação de relatório | [Workflow](../.github/workflows/playwright.yml) |

O lockfile também registra `@types/node` 26.6.5.

O `package.json` declara faixas de versões e o lockfile registra as versões instaláveis por `npm ci`. Não há versão de Node fixada em `engines`; o CI usa `lts/*`.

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
| Configuração compartilhada | URL base, navegadores, paralelismo, retries, traces e reporter em [playwright.config.ts](../playwright.config.ts) |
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

## Cobertura detalhada

| ID | Fluxo e teste relacionado | Validações implementadas | Situação documentada |
| --- | --- | --- | --- |
| CT01 | [Buscar produto](../tests/busca-produto.spec.ts) | Termos `Cutters`, `Claw Hammer with Shock Reduction Grip` e `Combination Pliers`; nome nos resultados e nos detalhes | Implementado; BUG-001 aberto para o nome completo nos três navegadores |
| CT02 | [Filtrar por categoria](../tests/filtro-categoria.spec.ts) | Hammer marcada; Claw Hammer e Sledgehammer presentes; Combination Pliers ausente; listagem não vazia e nomes contendo “hammer” | Aprovado nos três navegadores no registro de 13/12/2026 |
| CT03 | [Abrir detalhes](../tests/detalhes-produto.spec.ts) | Combination Pliers pela listagem; URL, nome e preço correspondentes ao card; imagem visível e carregada; botão Add to cart visível | Aprovado em Chromium e Firefox; INV-001 no WebKit |
| CT04 | [Adicionar produto ao carrinho](../tests/adicionar-carrinho.spec.ts) | Combination Pliers pela listagem; quantidade inicial 1; carrinho inicialmente ausente; mensagem de sucesso, contador 1 e produto presente no carrinho | Aprovado nos três navegadores na execução após o CT05; INV-002 e INV-003 atualmente em monitoramento após as verificações isoladas de 26/12/2026 |
| CT05 | [Conferir carrinho](../tests/validar-carrinho.spec.ts) | Combination Pliers com 3 unidades; produto, quantidade, preço unitário, subtotal e total do carrinho calculados a partir do card | Aprovado nos três navegadores, na execução isolada e na suíte completa de 13/12/2026 |

O CT04 inicia sem sessão compartilhada, seleciona Combination Pliers na listagem, confirma a quantidade inicial 1 nos detalhes e adiciona uma unidade. Em seguida, verifica a mensagem de sucesso e o contador e abre o carrinho para exigir exatamente o produto esperado. A conferência de quantidade e valores na linha do carrinho pertence ao CT05.

**CT05:** adiciona 3 unidades de Combination Pliers em um contexto novo, sem depender do CT04. O preço esperado é capturado no card e conferido nos detalhes. O subtotal é calculado com multiplicação em centavos inteiros e comparado com o subtotal da linha e o total do carrinho; também são verificados o produto único, a quantidade e o preço unitário da linha. Não há preço ou identificador de produto fixado no teste.

**Limites da validação:** o CT02 infere a categoria pela nomenclatura dos produtos exibidos, sem consultar a categoria de cada item. O CT03 valida a consistência do preço entre páginas, sem verificar uma fonte comercial independente. O CT05 verifica consistência com o preço do catálogo para um único produto, sem fonte comercial independente, descontos ou frete. Verificar o botão Add to cart no CT03 não comprova a adição ao carrinho. No WebKit, a falha da imagem interrompe o CT03 antes da assertion do botão.

O CT04 permanece ativo na suíte de regressão. Nas [verificações isoladas de 26/12/2026](historico-execucoes.md#novas-verificações-do-ct04--26122026-utc), houve quatro aprovações em quatro tentativas (duas por navegador). INV-002 e INV-003 estão fora da investigação ativa, sem causa raiz ou correção confirmada; a investigação deverá ser reaberta caso alguma volte a ser reproduzida. Esse resultado não altera o registro da suíte completa de 13/12/2026.

## Tratamento das falhas conhecidas

Os testes permanecem ativos, sem `skip`, `fixme` ou `test.fail`. O termo completo do BUG-001 é preservado. A espera pela busca corrige uma fragilidade da automação que podia validar um item da listagem inicial; substituir o termo por uma busca parcial mudaria a cobertura do cenário.

A suíte continua reprovada enquanto os comportamentos esperados não forem atendidos. Retries do CI permitem observar novas tentativas; não representam correção do defeito ou aprovação automática da ocorrência.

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
├── docs/                            # Arquitetura, execução, histórico e investigações
│   └── investigacoes/               # BUG-001 e INV-001 a INV-003
├── .gitignore                       # Exclusões de artefatos e dados locais
├── package.json                     # Dependências do projeto
├── package-lock.json                # Versões para instalação reproduzível
├── playwright.config.ts             # Navegadores e execução
├── tsconfig.json                    # TypeScript estrito
└── README.md
```

## Próximas evoluções

1. Investigar o contrato de busca do BUG-001 e a compatibilidade do AVIF da INV-001; monitorar INV-002 e INV-003 pelo CT04 e reabrir a investigação se voltarem a ser reproduzidas, preservando os critérios de aceitação dos testes.
2. Disponibilizar evidências persistentes e associar os registros a issues, com severidade e prioridade triadas separadamente.
3. Ampliar os testes do carrinho para alteração de quantidade, múltiplos produtos e persistência após recarga.
4. Evoluir para cadastro, login e checkout, com preparação de dados e validações UI + API quando o escopo exigir.
5. Avaliar abstrações compartilhadas e fixação da versão de Node no CI conforme a suíte crescer.

Esses itens são propostas de evolução; não entram nas métricas de recursos implementados.
