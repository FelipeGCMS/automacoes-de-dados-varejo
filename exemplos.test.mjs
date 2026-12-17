import test from 'node:test';
import assert from 'node:assert/strict';

function idDoCsv(valor) {
  if (typeof valor !== 'string' || !/^\d+$/.test(valor)) throw new Error('Identificador inválido');
  return valor;
}

function prontidao(mes, movimentos) {
  if (!['adesao','venda'].every(fonte => movimentos[fonte]?.mes === mes)) return 'incompleto';
  return movimentos.adesao.corte === movimentos.venda.corte ? 'mesmo corte' : 'reconciliar cortes';
}

function referencia(opcoes, minimo) {
  return opcoes.find(o => o.dias >= minimo)?.nome ?? null;
}

function sobreposicao(a,b) {
  if (a.id === b.id || a.loja !== b.loja || !a.produtos.some(x => b.produtos.includes(x))) return null;
  const inicio = Math.max(a.inicio,b.inicio), fim = Math.min(a.fim,b.fim);
  return inicio <= fim ? [inicio,fim] : null;
}

test('identificador permanece texto, sem perder zeros', () => {
  assert.equal(idDoCsv('000417'), '000417');
  assert.throws(() => idDoCsv(417));
});
test('virada de mês não substitui o arquivo ausente pelo antigo', () => {
  const jan = {mes:'2027-01',corte:'2027-01-12'};
  const dez = {mes:'2026-12',corte:'2026-12-31'};
  assert.equal(prontidao('2027-01',{adesao:dez,venda:jan}),'incompleto');
  assert.equal(prontidao('2027-01',{adesao:jan,venda:jan}),'mesmo corte');
  assert.equal(prontidao('2027-01',{adesao:jan,venda:{...jan,corte:'2027-01-11'}}),'reconciliar cortes');
});
test('referência alternativa é explícita quando falta cobertura', () => {
  const opcoes = [{nome:'produto e canal',dias:2},{nome:'família e canal',dias:30}];
  assert.equal(referencia(opcoes,10),'família e canal');
  assert.equal(referencia(opcoes,40),null);
});
test('sobreposição exige mesma loja e mesmo token completo', () => {
  const a = {id:'A',loja:'L01',produtos:['X'],inicio:10,fim:15};
  const b = {...a,id:'B',inicio:14,fim:18};
  assert.deepEqual(sobreposicao(a,b),[14,15]);
  assert.equal(sobreposicao(a,{...b,loja:'L02'}),null);
  assert.equal(sobreposicao(a,{...b,produtos:['XX']}),null);
  assert.equal(sobreposicao(a,{...b,inicio:16}),null);
  assert.equal(sobreposicao(a,a),null);
});
