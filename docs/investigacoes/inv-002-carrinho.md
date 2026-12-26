# INV-002 | Produto não localizado no carrinho em uma execução do Firefox

[Voltar ao README](../../README.md) · [Histórico de execuções](../historico-execucoes.md)

- **Identificador e data:** INV-002, observada em 13/12/2026 na primeira execução isolada do CT04 nos três navegadores.
- **Funcionalidade:** inclusão no carrinho, CT04.
- **Status:** causa em investigação; falha pontual não reproduzida nas quatro execuções seguintes do Firefox. Não classificada como bug da aplicação.
- **Severidade / prioridade:** não classificadas.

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
