// Mercado Certo: compara preco por unidade e controla o orcamento da lista.
// Converte g->kg e ml->L para comparar embalagens de tamanhos diferentes.
const CONVERSAO = { g: ['kg', 0.001], kg: ['kg', 1], ml: ['L', 0.001], l: ['L', 1], un: ['un', 1] };
export function normalizar(quantidade, unidade = 'un') {
  const conv = CONVERSAO[unidade.toLowerCase()];
  if (!conv) throw new Error(`unidade desconhecida: ${unidade}`);
  return { quantidade: quantidade * conv[1], unidade: conv[0] };
}
export function precoPorUnidade(preco, quantidade, unidade = 'un') {
  if (!(quantidade > 0)) throw new Error('quantidade deve ser positiva');
  return preco / normalizar(quantidade, unidade).quantidade;
}
export function melhorOpcao(opcoes) {
  if (!opcoes.length) return null;
  const comUnitario = opcoes.map(o => ({
    ...o,
    unidadeBase: normalizar(o.quantidade, o.unidade ?? 'un').unidade,
    unitario: precoPorUnidade(o.preco, o.quantidade, o.unidade ?? 'un'),
  }));
  const bases = new Set(comUnitario.map(o => o.unidadeBase));
  if (bases.size > 1) throw new Error('opcoes em unidades incompativeis: ' + [...bases].join(' vs '));
  comUnitario.sort((a, b) => a.unitario - b.unitario);
  const melhor = comUnitario[0], pior = comUnitario[comUnitario.length - 1];
  return {
    ...melhor,
    economiaPorUnidade: pior.unitario - melhor.unitario,
    economiaPercentual: pior.unitario ? Math.round((1 - melhor.unitario / pior.unitario) * 1000) / 10 : 0,
    ranking: comUnitario,
  };
}
export class ListaDeCompras {
  constructor(orcamento = Infinity) { this.orcamento = orcamento; this.itens = []; }
  adicionar(nome, preco, quantidade = 1) {
    if (!nome?.trim()) throw new Error('nome obrigatorio');
    if (!(preco >= 0) || !(quantidade > 0)) throw new Error('preco/quantidade invalidos');
    const existente = this.itens.find(i => i.nome.toLowerCase() === nome.trim().toLowerCase() && i.preco === preco);
    if (existente) {
      existente.quantidade += quantidade;
      existente.subtotal = existente.preco * existente.quantidade;
    } else {
      this.itens.push({ nome: nome.trim(), preco, quantidade, subtotal: preco * quantidade, comprado: false });
    }
    return this.total();
  }
  marcarComprado(nome) {
    const item = this.itens.find(i => i.nome.toLowerCase() === nome.toLowerCase());
    if (!item) return false;
    item.comprado = true;
    return true;
  }
  pendentes() { return this.itens.filter(i => !i.comprado); }
  remover(nome) {
    const antes = this.itens.length;
    this.itens = this.itens.filter(i => i.nome.toLowerCase() !== nome.toLowerCase());
    return this.itens.length < antes;
  }
  total() { return Math.round(this.itens.reduce((s, i) => s + i.subtotal, 0) * 100) / 100; }
  restante() { return Math.round((this.orcamento - this.total()) * 100) / 100; }
  estourou() { return this.total() > this.orcamento; }
  maisCaros(n = 3) { return [...this.itens].sort((a, b) => b.subtotal - a.subtotal).slice(0, n); }
}
