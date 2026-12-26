# BUG-001 | Busca pelo nome completo não encontra produto existente

[Voltar ao README](../../README.md) · [Histórico de execuções](../historico-execucoes.md)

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

**Evidências:** os contextos locais de erro mostram a mensagem de zero produtos. O registro completo de 13/12/2026 documenta a falha em Chromium, Firefox e WebKit. A comparação entre termos foi registrada durante a investigação, sem payload de rede versionado. Consulte a disponibilidade dos artefatos em [relatórios e evidências](../../docs/execucao.md#relatorios-e-evidencias).

**Teste relacionado:** [busca-produto.spec.ts](../../tests/busca-produto.spec.ts), conjunto de dados com o nome completo. Para reproduzir isoladamente:

```bash
npx playwright test tests/busca-produto.spec.ts --grep "ao pesquisar por Claw Hammer with Shock Reduction Grip"
```

A classificação considera o produto existente, o comportamento observado na UI e a investigação da resposta. A causa interna da busca não foi identificada; uma especificação formal de correspondência de termos não está versionada.

## Evidência visual preservada — 13/12/2026

[![Busca no Chromium pelo nome completo de Claw Hammer with Shock Reduction Grip, com zero produtos encontrados](../evidencias/bug-001/chromium-busca-nome-completo.jpeg)](../evidencias/bug-001/chromium-busca-nome-completo.jpeg)

A captura mostra o termo completo no título da busca e as mensagens `0 products found` e `There are no products found.`. Foi extraída, sem edição, do último frame de screencast disponível no trace local do Chromium: `test-results/busca-produto-deve-exibir--6d9e6-r-with-Shock-Reduction-Grip-chromium/trace.zip`.

- **Frame:** `screencast/page@452367ff8abc13b948355bf779eb7e25-1797194244291.jpeg`, referenciado em `1-trace.trace`.
- **Horário do frame:** `2026-12-13T20:37:24.274Z`, conforme `frameSwapWallTime` do trace.
- **Arquivo original:** JPEG de 800 × 450 pixels. O evento do trace informa viewport de 1280 × 720; o screencast é uma representação reduzida, não uma captura PNG do anexo `final-page` usado na INV-001.
- **Contexto da falha:** [cópia integral de `error-context.md`](../evidencias/bug-001/chromium-error-context.md), do mesmo diretório, com o timeout de 5 segundos e o snapshot textual da página.

A imagem e o contexto foram adicionados à documentação; o trace completo permanece local. A captura comprova o estado visual dessa execução no Chromium, mas não comprova sozinha a presença anterior do produto nem a resposta HTTP. A comparação de termos e a inspeção de rede de 10/12 continuam descritas no registro, sem payload original versionado. Não foi executada uma nova reprodução para gerar esta evidência.
