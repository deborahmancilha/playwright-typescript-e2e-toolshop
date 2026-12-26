# INV-003 | Inclusão rejeitada com mensagem de produto inválido no WebKit

[Voltar ao README](../../README.md) · [Histórico de execuções](../historico-execucoes.md)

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

**Teste relacionado:** [adicionar-carrinho.spec.ts](../../tests/adicionar-carrinho.spec.ts). Para coletar evidência de novas ocorrências:

```bash
npx playwright test tests/adicionar-carrinho.spec.ts --project=webkit --trace=on
```

Naquela investigação, o trace adicional foi salvo localmente em `test-results/ct04-investigacao/`, com reporter de terminal para preservar o relatório HTML da suíte completa. Artefatos locais são temporários e podem ser substituídos pelas próximas execuções. Nenhum identificador de produto foi trocado e nenhuma assertion foi removida. Investigar a requisição e a resposta da inclusão se a rejeição reaparecer, antes de atribuir a causa à aplicação, aos dados ou à automação.
