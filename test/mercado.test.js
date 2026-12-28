import { test } from 'node:test';
import assert from 'node:assert';
import { melhorOpcao, ListaDeCompras } from '../src/mercado.js';

test('pacote maior nem sempre e o mais barato por unidade', () => {
  const r = melhorOpcao([
    { nome: 'Arroz 5kg', preco: 25, quantidade: 5, unidade: 'kg' },
    { nome: 'Arroz 1kg', preco: 4.5, quantidade: 1, unidade: 'kg' },
  ]);
  assert.equal(r.nome, 'Arroz 1kg');
  assert.ok(Math.abs(r.economiaPorUnidade - 0.5) < 1e-9);
});
test('lista soma, controla orcamento e aponta estouro', () => {
  const l = new ListaDeCompras(100);
  l.adicionar('Arroz', 25, 2);
  l.adicionar('Feijao', 8, 3);
  assert.equal(l.total(), 74);
  assert.equal(l.restante(), 26);
  l.adicionar('Carne', 40);
  assert.equal(l.estourou(), true);
});
test('mais caros ajuda a decidir o que cortar', () => {
  const l = new ListaDeCompras(50);
  l.adicionar('Arroz', 25); l.adicionar('Carne', 40); l.adicionar('Sal', 2);
  assert.equal(l.maisCaros(1)[0].nome, 'Carne');
});
test('remover item recalcula o total', () => {
  const l = new ListaDeCompras();
  l.adicionar('Arroz', 25); l.adicionar('Sal', 2);
  assert.equal(l.remover('Arroz'), true);
  assert.equal(l.total(), 2);
});
test('quantidade zero e erro, nao divisao silenciosa', () => {
  assert.throws(() => melhorOpcao([{ nome: 'X', preco: 10, quantidade: 0 }]));
});

test('converte gramas para kg ao comparar embalagens', () => {
  const r = melhorOpcao([
    { nome: 'Cafe 500g', preco: 18, quantidade: 500, unidade: 'g' },
    { nome: 'Cafe 1kg', preco: 32, quantidade: 1, unidade: 'kg' },
  ]);
  assert.equal(r.nome, 'Cafe 1kg');
  assert.equal(r.economiaPercentual, 11.1);
});
test('unidades incompativeis geram erro claro', () => {
  assert.throws(() => melhorOpcao([
    { nome: 'Leite', preco: 5, quantidade: 1, unidade: 'L' },
    { nome: 'Queijo', preco: 40, quantidade: 1, unidade: 'kg' },
  ]), /incompativeis/);
});
test('item repetido agrupa quantidade em vez de duplicar linha', () => {
  const l = new ListaDeCompras();
  l.adicionar('Arroz', 25); l.adicionar('arroz', 25, 2);
  assert.equal(l.itens.length, 1);
  assert.equal(l.total(), 75);
});
test('marcar comprado separa pendentes', () => {
  const l = new ListaDeCompras();
  l.adicionar('Arroz', 25); l.adicionar('Sal', 2);
  assert.equal(l.marcarComprado('Arroz'), true);
  assert.deepEqual(l.pendentes().map(i => i.nome), ['Sal']);
});
