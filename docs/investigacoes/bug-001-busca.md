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
