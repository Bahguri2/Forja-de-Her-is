import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const element = { setAttribute() {} };
const ctx = createContext({
  window: {}, document: { addEventListener() {}, getElementById: () => element, documentElement: { dataset: {} } },
  localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false }),
  TextEncoder, TextDecoder
});
for (const [, path] of read('index.html').matchAll(/<script src="(js\/[^"]+)"><\/script>/g)) {
  const source = read(path);
  runInContext(path === 'js/app.js' ? source.replace(/  abertura\(\);\s+render\(\);/, `
    window.regras = { NOVO, migra, pv, pm, calcPdf, atributos, pericia, cargaMax, cdMagia, magiaPermitida, SPELLS,
      poderDoSlot, avaliaPre, calcAtaque, precoItem, ITENS, setEstado: estado => { S = migra(estado); } };
  `) : source, ctx);
}
const r = ctx.window.regras;

test('poder legado resolve pela classe e Dissipar Magia satisfaz o pré-requisito', () => {
  r.setEstado({ ...r.NOVO(), classe: 'Arcanista', nivel: 7, magias: ['Dissipar Magia'] });
  assert.equal(r.poderDoSlot({ k: 'c7', n: 'Conhecimento Mágico', tipo: 'Classe' }).cls, 'Arcanista');
  assert.equal(r.avaliaPre('Dissipar Magia', 6).ok, true);
});

test('efeitos permanentes e CD condicional com dados sintéticos', () => {
  const estado = r.NOVO();
  Object.assign(estado, { classe: 'Arcanista', variante: 'Necromante', nivel: 9, magias: ['Teia'], origemBen: ['Coração Heroico'] });
  estado.base.INT = 4;
  estado.slots = { c2: { n: 'Vitalidade' }, c3: { n: 'Poder Mágico' }, xdeus0: { n: 'Familiar Ofídico' } };
  estado.escolhas.distorcao = 'Teia';
  estado.equip.itens = [{ n: 'Mochila de aventureiro', ativo: true }];
  r.setEstado(estado);
  assert.equal(r.pv(), 33);
  assert.equal(r.pm(), 73);
  assert.equal(r.cargaMax(), 12);
  assert.equal(r.pericia('Fortitude').total, 9);
  assert.equal(r.cdMagia(), 18);
  assert.equal(r.cdMagia(r.SPELLS.find(s => s.n === 'Teia')), 21);
  assert.equal(r.magiaPermitida(r.SPELLS.find(s => s.n === 'Profanar')), true);
  assert.equal(r.magiaPermitida(r.SPELLS.find(s => s.n === 'Enfeitiçar')), false);
  const golpe = r.calcAtaque({ modo: 'resistencia', nome: 'Miasma Mefítico' });
  assert.equal(golpe.atk, null);
  assert.equal(golpe.crit, '');
  assert.equal(golpe.cd, 22);
  assert.equal(golpe.pm, 3);
});

test('PDF conserva os máximos iniciais e executa as fórmulas ao editar', async () => {
  const estado = r.NOVO();
  Object.assign(estado, { classe: 'Arcanista', variante: 'Necromante', nivel: 7, origemBen: ['Coração Heroico'] });
  estado.base.INT = 3;
  estado.slots = { c2: { n: 'Vitalidade' }, c3: { n: 'Poder Mágico' } };
  r.setEstado(estado);
  const pdf = ctx.window.FichaPDF;
  const bytes = pdf.montar({ nivel: 7, pv: r.pv(), pm: r.pm(), attrs: [], pericias: [], ataques: [], calc: r.calcPdf(r.atributos()), vida: { temp: '4' } });
  const dados = await pdf.ler(bytes);
  const campos = Object.fromEntries(dados.campos.map(({ n, v }) => [n, v]));
  assert.equal(+campos.pv_max, r.pv());
  assert.equal(+campos.pm_max, r.pm());
  assert.equal(campos.pv_temporarios, '4');
  const raw = Buffer.from(bytes).toString('latin1');
  const scripts = [...raw.matchAll(/\/JS <FEFF([0-9A-F]+)>/g)].map(([, hex]) => Buffer.from(hex, 'hex').swap16().toString('utf16le'));
  const recalcula = (codigo, valores) => {
    const event = {};
    runInContext(codigo, createContext({ event, getField: n => ({ valueAsString: valores[n] }) }));
    return event.value;
  };
  for (const [formula, original, alterado] of [['Math.max(1', r.pv(), 39], ['Math.max(0', r.pm(), 92]]) {
    const codigo = scripts.find(s => s.includes('event.value=' + formula));
    assert.equal(recalcula(codigo, { nivel: 7, attr_CON: 0, attr_INT: 3 }), original);
    assert.equal(recalcula(codigo, { nivel: 11, attr_CON: 0, attr_INT: 6 }), alterado);
  }
});

test('melhorias têm preço por quantidade e só descontam PM ao usar o esotérico escolhido', () => {
  const estado = r.NOVO();
  estado.classe = 'Arcanista';
  const criar = (n, mel, magia = '') => ({ n, mel, magia, mat: '', enc: [], ativo: true });
  estado.equip.itens = [
    criar('Costela de lich', ['Poderoso', 'Harmonizado'], 'Dissipar Magia'),
    criar('Luva de ferro', ['Harmonizado'], 'Campo de Força'),
    criar('Robe místico', ['Aprimorado'])
  ];
  r.setEstado(estado);
  assert.deepEqual(estado.equip.itens.map(it => r.precoItem(r.ITENS.find(x => x.n === it.n), it)), [3300, 450, 350]);
  const golpe = { modo: 'resistencia', nome: 'Dissipar Magia' };
  assert.equal(r.calcAtaque(golpe).pm, 3);
  assert.equal(r.calcAtaque({ ...golpe, esoterico: 'Costela de lich' }).pm, 2);
  assert.equal(r.calcAtaque({ ...golpe, esoterico: 'Luva de ferro' }).pm, 3);
  assert.equal(r.pericia('Misticismo').outros, 2);
});
