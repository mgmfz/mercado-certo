# Mercado Certo

Compara preco por unidade no mercado e controla o orcamento da lista de compras.

**Problema:** pacote maior parece mais barato, mas nem sempre e. E a lista estoura o orcamento sem a pessoa perceber ate o caixa.

## Uso

```js
import { melhorOpcao, ListaDeCompras } from './src/mercado.js';

melhorOpcao([
  { nome: 'Arroz 5kg', preco: 25, quantidade: 5, unidade: 'kg' },
  { nome: 'Arroz 1kg', preco: 4.5, quantidade: 1, unidade: 'kg' },
]);
// -> Arroz 1kg vence: R$ 4,50/kg contra R$ 5,00/kg

const lista = new ListaDeCompras(100);
lista.adicionar('Arroz', 25, 2);
lista.total();      // 50
lista.restante();   // 50
lista.estourou();   // false
lista.maisCaros(1); // o que cortar primeiro se estourar
```

## Testes

```bash
npm test
```

9 testes cobrindo preco por unidade, conversao g/kg e ml/L, orcamento, estouro, agrupamento e itens comprados.

## Limitacoes honestas

- E a logica de calculo, nao um app: sem tela, sem leitura de codigo de barras, sem banco de precos.
- Converte g para kg e ml para L; comparar peso com volume gera erro claro.
- Precos sao digitados pela pessoa; nao busca preco em mercado nenhum.

Projeto de portfolio feito com apoio de IA, com testes automatizados.
