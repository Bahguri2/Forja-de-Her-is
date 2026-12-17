/* Forja de Heróis — gera a ficha em PDF com campos editáveis (AcroForm), sem bibliotecas externas.
   Uso: window.FichaPDF.baixar(dados, 'nome-do-arquivo.pdf') */
(function () {
  'use strict';
  const W = 595.28, H = 841.89, M = 28;
  const RUBRO = '0.83 0.09 0.06', TINTA = '0.07 0.06 0.06', CINZA = '0.45 0.44 0.41', LINHA = '0.80 0.78 0.75';

  // ---- codificação WinAnsi e larguras da Helvetica (AFM padrão, 32..126)
  const WIN = { '€': 128, '‚': 130, 'ƒ': 131, '„': 132, '…': 133, '†': 134, '‡': 135, 'ˆ': 136, '‰': 137, 'Š': 138, '‹': 139, 'Œ': 140, 'Ž': 142, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '˜': 152, '™': 153, 'š': 154, '›': 155, 'œ': 156, 'ž': 158, 'Ÿ': 159 };
  const HW = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
  function enc(s) {
    let o = '';
    for (const ch of String(s == null ? '' : s)) {
      const c = ch.codePointAt(0);
      if ((c >= 32 && c < 127) || (c >= 160 && c <= 255)) o += String.fromCharCode(c);
      else if (WIN[ch]) o += String.fromCharCode(WIN[ch]);
      else if (c === 10) o += '\n';
      else o += ch.normalize('NFD')[0].charCodeAt(0) < 127 ? ch.normalize('NFD')[0] : '?';
    }
    return o;
  }
  const esc = b => b.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const lit = s => '(' + esc(enc(s)) + ')';
  function u16(s) { let h = 'FEFF'; for (const ch of String(s == null ? '' : s)) { let c = ch.codePointAt(0); if (c > 0xffff) { c -= 0x10000; h += (0xd800 + (c >> 10)).toString(16).padStart(4, '0') + (0xdc00 + (c & 0x3ff)).toString(16).padStart(4, '0'); } else h += c.toString(16).padStart(4, '0'); } return '<' + h.toUpperCase() + '>'; }
  function larg(s, size, bold) {
    let t = 0;
    for (const ch of enc(s)) { const c = ch.charCodeAt(0); const base = c >= 32 && c < 127 ? c : (ch.normalize('NFD').charCodeAt(0) || 97); t += HW[(base >= 32 && base < 127 ? base : 97) - 32] || 556; }
    return t * size / 1000 * (bold ? 1.06 : 1);
  }
  function quebra(txt, size, w) {
    const out = [];
    String(txt || '').split('\n').forEach(par => {
      let lin = '';
      par.split(/\s+/).forEach(p => { const t = lin ? lin + ' ' + p : p; if (larg(t, size) > w && lin) { out.push(lin); lin = p; } else lin = t; });
      out.push(lin);
    });
    return out;
  }
  const f2 = n => (Math.round(n * 100) / 100).toString();


  // JavaScript dos campos calculados (Acrobat Reader, Foxit, Firefox/pdf.js…): recalcula ao mudar nível, atributos, treino e "outros"
  const JS_BASE = "function fN(d,n){var f=d.getField(n);if(!f)return 0;var v=String(f.valueAsString).replace(/[\\u2013\\u2212]/g,'-').replace(/[^0-9\\-]/g,'');var x=parseInt(v,10);return isNaN(x)?0:x}"
    + "function fS(x){return x>=0?'+'+x:'\\u2013'+(-x)}"
    + "function fTr(n){return n>=15?6:(n>=7?4:2)}"
    + "function fPer(d,p,a,so){var n=fN(d,'nivel'),t=d.getField('treinada_'+p),tr=!!t&&t.value!='Off'&&t.value!='';if(so&&!tr)return '\\u2014';return fS(Math.floor(n/2)+fN(d,'attr_'+a)+(tr?fTr(n):0)+fN(d,'outros_'+p))}\n";
  const jsStr = s => JSON.stringify(String(s));

  // ---- montagem
  function criar() {
    const objs = []; // strings (ou funções) por número de objeto
    const novo = () => { objs.push(null); return objs.length; };
    const def = (n, s) => { objs[n - 1] = s; return n; };
    const fHelv = def(novo(), '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const fBold = def(novo(), '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const fZa = def(novo(), '<< /Type /Font /Subtype /Type1 /BaseFont /ZapfDingbats >>');
    const pages = [], fields = [], calcs = [];
    let pg = null;
    const stream = (dict, body) => { const b = enc(body); return `<< ${dict} /Length ${b.length} >>\nstream\n${b}\nendstream`; };
    function pagina() { pg = { c: [], annots: [] }; pages.push(pg); return pg; }
    const Y = (y, h) => H - y - (h || 0);
    const api = {
      pagina,
      rect(x, y, w, h, o = {}) { pg.c.push(`q ${o.lw || .6} w ${o.stroke || TINTA} RG ${o.fill ? o.fill + ' rg ' : ''}${f2(x)} ${f2(Y(y, h))} ${f2(w)} ${f2(h)} re ${o.fill && o.noStroke ? 'f' : o.fill ? 'B' : 'S'} Q`); },
      linha(x1, y1, x2, y2, o = {}) { pg.c.push(`q ${o.lw || .6} w ${o.stroke || TINTA} RG ${f2(x1)} ${f2(H - y1)} m ${f2(x2)} ${f2(H - y2)} l S Q`); },
      texto(x, y, s, o = {}) {
        const size = o.size || 8, bold = !!o.bold; let xx = x;
        if (o.align === 'center') xx = x - larg(s, size, bold) / 2; else if (o.align === 'right') xx = x - larg(s, size, bold);
        pg.c.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${o.color || TINTA} rg ${o.spacing || 0} Tc ${f2(xx)} ${f2(H - y)} Td ${lit(s)} Tj ET`);
      },
      larg,
      campo(nome, x, y, w, h, valor, o = {}) {
        const size = o.size || 9, multi = !!o.multi, q = o.align === 'center' ? 1 : o.align === 'right' ? 2 : 0;
        const v = valor == null ? '' : String(valor);
        // aparência pré-desenhada (para leitores que não recalculam)
        let ap = '/Tx BMC q 1 1 ' + f2(w - 2) + ' ' + f2(h - 2) + ' re W n BT /Helv ' + size + ' Tf 0.07 0.06 0.06 rg ';
        if (multi) {
          const lh = size * 1.18; let yy = h - 2 - size;
          quebra(v, size, w - 4).forEach(l => { if (yy < 1) return; ap += `1 0 0 1 2 ${f2(yy)} Tm ${lit(l)} Tj `; yy -= lh; });
        } else {
          const tw = larg(v, size); const xx = q === 1 ? (w - tw) / 2 : q === 2 ? w - 2 - tw : 2;
          ap += `1 0 0 1 ${f2(Math.max(1, xx))} ${f2((h - size * .72) / 2)} Tm ${lit(v)} Tj `;
        }
        ap += 'ET Q EMC';
        const apN = def(novo(), stream(`/Type /XObject /Subtype /Form /BBox [0 0 ${f2(w)} ${f2(h)}] /Resources << /Font << /Helv ${fHelv} 0 R >> >>`, ap));
        const aa = o.calc ? ` /AA << /C << /S /JavaScript /JS ${u16(JS_BASE + o.calc)} >> >>` : '';
        const n = def(novo(), `<< /Type /Annot /Subtype /Widget /FT /Tx /T ${u16(nome)} /V ${u16(v)} /DV ${u16('')} /Ff ${multi ? 4096 : 0} /Q ${q} /DA (/Helv ${size} Tf 0 g) /Rect [${f2(x)} ${f2(Y(y, h))} ${f2(x + w)} ${f2(H - y)}] /F 4 /MK << >> /AP << /N ${apN} 0 R >>${aa} /P __PAGE__ >>`);
        pg.annots.push(n); fields.push(n); if (o.calc) calcs.push([o.ordem || 0, calcs.length, n]);
      },
      caixa(nome, x, y, s, marcado) {
        const on = def(novo(), stream(`/Type /XObject /Subtype /Form /BBox [0 0 ${s} ${s}] /Resources << /Font << /ZaDb ${fZa} 0 R >> >>`, `q ${RUBRO} rg BT /ZaDb ${f2(s * .8)} Tf ${f2(s * .14)} ${f2(s * .2)} Td (4) Tj ET Q`));
        const off = def(novo(), stream(`/Type /XObject /Subtype /Form /BBox [0 0 ${s} ${s}]`, ''));
        const n = def(novo(), `<< /Type /Annot /Subtype /Widget /FT /Btn /T ${u16(nome)} /V /${marcado ? 'Yes' : 'Off'} /AS /${marcado ? 'Yes' : 'Off'} /DA (/ZaDb 0 Tf 0.83 0.09 0.06 rg) /MK << /CA (4) >> /Rect [${f2(x)} ${f2(Y(y, s))} ${f2(x + s)} ${f2(H - y)}] /F 4 /AP << /N << /Yes ${on} 0 R /Off ${off} 0 R >> >> /P __PAGE__ >>`);
        pg.annots.push(n); fields.push(n);
        api.rect(x, y, s, s, { lw: .6, stroke: TINTA });
      },
      gerar(titulo, estado) {
        const pagesN = novo(), pageNums = [];
        pages.forEach(p => {
          const cont = def(novo(), stream('', p.c.join('\n')));
          const pn = novo(); pageNums.push(pn);
          p.annots.forEach(a => { objs[a - 1] = objs[a - 1].replace('__PAGE__', pn + ' 0 R'); });
          def(pn, `<< /Type /Page /Parent ${pagesN} 0 R /MediaBox [0 0 ${f2(W)} ${f2(H)}] /Contents ${cont} 0 R /Resources << /Font << /F1 ${fHelv} 0 R /F2 ${fBold} 0 R >> >> /Annots [${p.annots.map(a => a + ' 0 R').join(' ')}] >>`);
        });
        def(pagesN, `<< /Type /Pages /Kids [${pageNums.map(n => n + ' 0 R').join(' ')}] /Count ${pageNums.length} >>`);
        const acro = def(novo(), `<< /Fields [${fields.map(n => n + ' 0 R').join(' ')}] ${calcs.length ? '/CO [' + calcs.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(c => c[2] + ' 0 R').join(' ') + '] ' : ''}/NeedAppearances true /DA (/Helv 0 Tf 0 g) /DR << /Font << /Helv ${fHelv} 0 R /ZaDb ${fZa} 0 R >> >> >>`);
        const info = def(novo(), `<< /Title ${u16(titulo)} /Creator ${u16('Forja de Heróis')} /Producer ${u16('Forja de Heróis')}${estado ? ' /ForjaEstado <' + Array.from(new TextEncoder().encode(estado), b => b.toString(16).padStart(2, '0')).join('') + '>' : ''} >>`);
        const cat = def(novo(), `<< /Type /Catalog /Pages ${pagesN} 0 R /AcroForm ${acro} 0 R >>`);
        let out = '%PDF-1.6\n%\xE2\xE3\xCF\xD3\n'; const offs = [];
        objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
        const xref = out.length;
        out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
        out += `trailer\n<< /Size ${objs.length + 1} /Root ${cat} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
        const bytes = new Uint8Array(out.length);
        for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
        return bytes;
      }
    };
    return api;
  }

  // ---- layout da ficha
  function montar(d) {
    const P = criar();
    const rot = (x, y, s, o = {}) => P.texto(x, y, String(s).toUpperCase(), { size: o.size || 5.6, color: o.color || CINZA, bold: true, spacing: .5, align: o.align });
    const titSec = (x, y, w, s) => { P.texto(x, y, s, { size: 9, bold: true, color: RUBRO }); P.linha(x + P.larg(s, 9, true) + 6, y - 3, x + w, y - 3, { stroke: RUBRO, lw: .5 }); };
    const campo = (nome, x, y, w, h, v, label, o = {}) => { if (label) rot(x, y + h + 6.5, label); P.linha(x, y + h, x + w, y + h, { lw: .5, stroke: LINHA }); P.campo(nome, x, y, w, h, v, o); };
    const quadro = (nome, x, y, w, h, v, label, o = {}) => { P.rect(x, y, w, h, { lw: o.lw || .9 }); rot(x + w / 2, y + h - 4, label, { align: 'center' }); P.campo(nome, x + 3, y + 3, w - 6, h - 14, v, { align: 'center', size: o.size || 14, calc: o.calc, ordem: o.ordem }); };
    const cab = (p) => {
      P.rect(M, M, W - 2 * M, 30, { fill: RUBRO, noStroke: true });
      P.texto(M + 10, M + 13, 'TORMENTA20', { size: 7, bold: true, color: '1 1 1', spacing: 1.2 });
      P.texto(M + 10, M + 25, 'Ficha de Personagem', { size: 13, bold: true, color: '1 1 1' });
      P.texto(W - M - 10, M + 19, `Forja de Heróis · página ${p} de ${d.vida || d.golpesDetalhes ? 3 : 2}`, { size: 7, color: '1 1 1', align: 'right' });
    };
    const C0 = d.calc || null;
    const calcCombate = k => {
      if (!C0) return '';
      if (k === 'pv_max' && C0.pv) return `var n=fN(this,'nivel');event.value=Math.max(1,${C0.pv.k}+fN(this,'attr_CON')*n+${C0.pv.pvl}*(n-1));`;
      if (k === 'pm_max' && C0.pm) return `var n=fN(this,'nivel'),p=n<=4?1:(n<=10?2:(n<=16?3:4));event.value=Math.max(0,${C0.pm.k}+${C0.pm.lvl}*n+${C0.pm.attr ? `fN(this,${jsStr('attr_' + C0.pm.attr)})` : '0'}+${C0.pm.patamar || 0}*p);`;
      if (k === 'defesa' && C0.def) return `var D=fN(this,'attr_DES');event.value=${C0.def.k}+(${C0.def.pesada ? 1 : 0}?Math.min(Math.max(D,0),${C0.def.desMax}):D);`;
      if (k === 'iniciativa') return `event.value=this.getField('pericia_Iniciativa').valueAsString;`;
      return '';
    };
    // ================= página 1
    P.pagina(); cab(1);
    let y = M + 48; const L = W - 2 * M;
    campo('nome', M, y, L * .5, 15, d.nome, 'Nome do personagem', { size: 12 });
    campo('jogador', M + L * .52, y, L * .3, 15, d.jogador, 'Jogador');
    campo('nivel', M + L * .84, y, L * .16, 15, d.nivel, 'Nível', { align: 'center', size: 12 });
    y += 30;
    const id = [['raca', 'Raça', d.raca], ['origem', 'Origem', d.origem], ['classe', 'Classe', d.classe], ['divindade', 'Divindade', d.divindade]];
    id.forEach(([k, l, v], i) => campo(k, M + i * (L / 4), y, L / 4 - 8, 13, v, l));
    y += 36;
    // atributos
    titSec(M, y, L, 'Atributos'); y += 8;
    const aw = (L - 5 * 6) / 6;
    d.attrs.forEach((a, i) => quadro('attr_' + a.k, M + i * (aw + 6), y, aw, 38, a.v, a.n, { size: 16, lw: 1.2 }));
    y += 50;
    // combate
    titSec(M, y, L, 'Combate'); y += 8;
    const cw = (L - 6 * 6) / 7;
    [['pv_max', 'PV máximos', d.pv], ['pv_atual', 'PV atuais', d.vida?.pv], ['pm_max', 'PM máximos', d.pm], ['pm_atual', 'PM atuais', d.vida?.pm], ['defesa', 'Defesa', d.defesa], ['deslocamento', 'Deslocamento', d.desl], ['iniciativa', 'Iniciativa', d.iniciativa]]
      .forEach(([k, l, v], i) => quadro(k, M + i * (cw + 6), y, cw, 34, v, l, { size: 13, calc: calcCombate(k), ordem: 2 }));
    y += 42;
    campo('defesa_detalhe', M, y, L * .47, 11, d.defesaDet, 'Defesa (composição)', { size: 7 });
    campo('tamanho', M + L * .49, y, L * .2, 11, d.tamanho, 'Tamanho', { size: 7.5, align: 'center' });
    campo('penalidade', M + L * .71, y, L * .12, 11, d.pen, 'Penalidade armadura', { size: 8, align: 'center' });
    campo('carga', M + L * .85, y, L * .15, 11, d.carga, 'Carga (espaços)', { size: 8, align: 'center' });
    y += 32;
    // colunas
    const colE = M, wE = L * .45, colD = M + L * .48, wD = L * .52;
    let ye = y, yd = y;
    titSec(colE, ye, wE, 'Perícias'); ye += 8;
    rot(colE + 13, ye + 5, 'Treinada · perícia'); rot(colE + wE - 66, ye + 5, 'Outros', { align: 'center' }); rot(colE + wE - 41, ye + 5, 'Atr.', { align: 'center' }); rot(colE + wE - 17, ye + 5, 'Total', { align: 'center' }); ye += 8;
    const C = d.calc || null;
    d.pericias.forEach((p, i) => {
      if (i % 2 === 0) P.rect(colE, ye - 1, wE, 12.4, { fill: '0.96 0.95 0.93', noStroke: true });
      P.caixa('treinada_' + p.n, colE + 2, ye + 1.5, 8, p.tr);
      P.texto(colE + 14, ye + 8.5, p.n + (p.so ? ' *' : '') + (p.pen ? ' +' : ''), { size: 7.6 });
      P.texto(colE + wE - 41, ye + 8.5, p.a, { size: 6.6, color: CINZA, align: 'center' });
      if (C) P.campo('outros_' + p.n, colE + wE - 76, ye + 1, 20, 9.5, p.outros ? (p.outros > 0 ? '+' : '') + p.outros : '', { align: 'center', size: 6.6 });
      P.campo('pericia_' + p.n, colE + wE - 32, ye, 30, 11, p.total, { align: 'center', size: 8, calc: C ? `event.value=fPer(this,${jsStr(p.n)},${jsStr(p.ak)},${p.so ? 1 : 0});` : '', ordem: 1 });
      ye += 12.4;
    });
    P.texto(colE, ye + 7, '* somente treinada    + sofre penalidade de armadura', { size: 5.8, color: CINZA });
    if (C) P.texto(colE, ye + 14, 'Totais, PV, PM, Defesa e ataques recalculam sozinhos (leitor com JavaScript).', { size: 5.8, color: CINZA });
    // ataques
    titSec(colD, yd, wD, 'Ataques'); yd += 8;
    const cols = [['Arma / magia', .34], ['Ataque / CD', .12], ['Dano / efeito', .24], ['Crítico / sucesso', .12], ['Tipo / alcance / notas', .18]];
    let xx = colD; cols.forEach(([n, f]) => { rot(xx + 2, yd + 5, n); xx += wD * f; }); yd += 8;
    for (let i = 0; i < 7; i++) {
      const a = d.ataques[i] || {}; xx = colD;
      [['nome', a.n], ['ataque', a.atk], ['dano', a.dano], ['critico', a.crit], ['tipo', a.tipo]].forEach(([k, v], j) => {
        const w = wD * cols[j][1]; P.linha(xx + 1, yd + 13, xx + w - 2, yd + 13, { lw: .5, stroke: LINHA });
        const ca = k === 'ataque' && C0 && a.per ? `event.value=fS(fN(this,${jsStr('pericia_' + a.per)})+${a.k || 0});` : '';
        P.campo(`ataque${i + 1}_${k}`, xx + 1, yd + 1, w - 3, 12, v, { size: j === 0 || j === 2 ? 7.5 : 8, align: j === 1 || j === 3 ? 'center' : 'left', calc: ca, ordem: 3 }); xx += w;
      });
      yd += 15;
    }
    yd += 8;
    titSec(colD, yd, wD, 'Proficiências e resistências'); yd += 6;
    P.campo('proficiencias', colD, yd, wD, 30, d.proficiencias, { multi: true, size: 7.5 }); P.rect(colD, yd, wD, 30, { lw: .5, stroke: LINHA });
    yd += 38;
    titSec(colD, yd, wD, 'Habilidades de raça e classe'); yd += 6;
    const hRest = (M + 800 - 40) - yd - 70;
    P.campo('habilidades', colD, yd, wD, Math.max(120, hRest), d.habilidades, { multi: true, size: 7.2 }); P.rect(colD, yd, wD, Math.max(120, hRest), { lw: .5, stroke: LINHA });
    yd += Math.max(120, hRest) + 10;
    titSec(colD, yd, wD, 'Condições e efeitos ativos'); yd += 6;
    const vida = d.vida || {}, condTxt = [vida.cond, d.condicoes].filter(Boolean).join('\n');
    P.campo('condicoes', colD, yd, wD, Math.max(30, H - M - 10 - yd), condTxt, { multi: true, size: 7.2 }); P.rect(colD, yd, wD, Math.max(30, H - M - 10 - yd), { lw: .5, stroke: LINHA });

    // ================= página 2
    P.pagina(); cab(2);
    y = M + 46;
    titSec(M, y, L, 'Poderes'); y += 6;
    P.campo('poderes', M, y, L, 190, d.poderes, { multi: true, size: 7.4 }); P.rect(M, y, L, 190, { lw: .5, stroke: LINHA });
    y += 202;
    titSec(M, y, L, 'Magias'); y += 6;
    const mw = (L - 4 * 6) / 5;
    [['magia_cd', 'CD das magias', d.cd], ['magia_atributo', 'Atributo-chave', d.attrChave], ['magia_circulo', 'Círculo máximo', d.circulo], ['magia_tipo', 'Tipo', d.tipoMagia], ['magia_conhecidas', 'Magias conhecidas', d.nMagias]]
      .forEach(([k, l, v], i) => quadro(k, M + i * (mw + 6), y, mw, 30, v, l, { size: 11, calc: k === 'magia_cd' && C0 && C0.cd ? `event.value=10+Math.floor(fN(this,'nivel')/2)+fN(this,${jsStr('attr_' + C0.cd.attr)})+${C0.cd.k};` : '', ordem: 4 }));
    y += 36;
    P.campo('magias', M, y, L, 130, d.magias, { multi: true, size: 7.4 }); P.rect(M, y, L, 130, { lw: .5, stroke: LINHA });
    y += 142;
    titSec(M, y, L * .62, 'Equipamento'); titSec(M + L * .65, y, L * .35, 'Dinheiro e histórico'); y += 8;
    const wl = L * .62, yTopo = y, fim = H - M - 10;
    // proteção: armadura e escudo com bônus já somados (melhorias, material, ajustes)
    const prot = d.protecao || [];
    [['armadura_item', 'Armadura', prot[0]], ['escudo_item', 'Escudo', prot[1]]].forEach(([k, l, v]) => { campo(k, M, y, wl, 11, v || '', l, { size: 7 }); y += 20; });
    y += 4;
    // itens com efeitos: uma linha por item (nome | efeito), o que sobrar vai para "outros itens"
    const itens = d.itens || [];
    const hFx = 46, hOutros = 40, linhaH = 11.6;
    const nLin = Math.max(6, Math.floor((fim - y - 10 - hFx - 14 - hOutros - 10) / linhaH));
    rot(M + 2, y + 5, 'Item'); rot(M + wl * .42 + 2, y + 5, 'Efeito (ativo) / anotação'); y += 8;
    for (let i = 0; i < nLin; i++) {
      const it = itens[i] || {};
      if (i % 2 === 0) P.rect(M, y, wl, linhaH, { fill: '0.96 0.95 0.93', noStroke: true });
      P.campo(`item${i + 1}_nome`, M + 2, y + .8, wl * .42 - 5, linhaH - 1.6, it.n || '', { size: 7 });
      P.campo(`item${i + 1}_efeito`, M + wl * .42 + 2, y + .8, wl * .58 - 4, linhaH - 1.6, it.fx || '', { size: 6.6 });
      y += linhaH;
    }
    P.linha(M, y, M + wl, y, { lw: .5, stroke: LINHA });
    y += 10;
    rot(M, y - 2, 'Efeitos ativos somados · redução de dano · imunidades');
    P.campo('efeitos_ativos', M, y, wl, hFx, d.efeitosTxt || '', { multi: true, size: 7 }); P.rect(M, y, wl, hFx, { lw: .5, stroke: LINHA });
    y += hFx + 10;
    rot(M, y - 2, 'Outros itens e anotações de inventário');
    const sobra = itens.slice(nLin).map(it => it.n + (it.fx ? ' — ' + it.fx : '')).join('\n');
    P.campo('inventario', M, y, wl, fim - y, [sobra, d.inventario].filter(Boolean).join('\n'), { multi: true, size: 7.2 }); P.rect(M, y, wl, fim - y, { lw: .5, stroke: LINHA });
    y = yTopo - 2;
    const xr = M + L * .65, wr = L * .35;
    quadro('tibares', xr, y, wr / 2 - 3, 30, d.tibares, 'Tibares (T$)', { size: 11 });
    quadro('xp', xr + wr / 2 + 3, y, wr / 2 - 3, 30, '', 'Experiência', { size: 11 });
    let yr = y + 46;
    rot(xr, yr - 3, 'Histórico, objetivos, aliados');
    P.campo('anotacoes', xr, yr, wr, H - M - 10 - yr, d.notas, { multi: true, size: 7.4 }); P.rect(xr, yr, wr, H - M - 10 - yr, { lw: .5, stroke: LINHA });
    if (d.vida || d.golpesDetalhes) {
      P.pagina(); cab(3);
      y = M + 46;
      titSec(M, y, L, 'Efeitos da sessão'); y += 10;
      [['pv_temporarios', 'PV temporários', vida.temp], ['espiritos', 'Espíritos agrilhoados', vida.espiritos], ['armadura_arcana', 'Armadura Arcana ativa', vida.armaduraArcana ? 'Sim' : 'Não'], ['rd_reativa', 'RD reativa', vida.rdReativa]]
        .forEach(([k, l, v], i) => quadro(k, M + i * L / 4, y, L / 4 - 6, 32, v, l));
      y += 52;
      titSec(M, y, L, 'Detalhes dos golpes e magias'); y += 8;
      P.campo('golpes_detalhes', M, y, L, H - M - y, d.golpesDetalhes, { multi: true, size: 9 });
    }
    return P.gerar('Ficha — ' + (d.nome || 'personagem'), d.estado);
  }

  function baixar(dados, arquivo) {
    const bytes = montar(dados);
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const a = document.createElement('a'); a.href = url; a.download = arquivo || 'ficha.pdf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  // ---- leitura de PDFs com formulário (AcroForm), sem bibliotecas
  // devolve { estado (ficha completa, se o PDF veio deste site), campos: [{ n, v, tipo }], criptografado }
  async function inflar(bytes) {
    for (const fmt of ['deflate', 'deflate-raw']) {
      try {
        const ds = new DecompressionStream(fmt), w = ds.writable.getWriter();
        w.write(bytes).catch(() => {}); w.close().catch(() => {});
        const out = new Uint8Array(await new Response(ds.readable).arrayBuffer());
        if (out.length) return out;
      } catch (e) { /* tenta o próximo formato */ }
    }
    return null;
  }
  const latin1 = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return s; };
  const bytesDe = s => { const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
  function textoPdf(b) { // bytes de string PDF → texto
    if (b[0] === 0xFE && b[1] === 0xFF) { let s = ''; for (let i = 2; i + 1 < b.length; i += 2) s += String.fromCharCode((b[i] << 8) | b[i + 1]); return s; }
    if (b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF) return new TextDecoder().decode(b.subarray(3));
    const esp = { 0x80: '•', 0x84: '—', 0x85: '–', 0x8D: '“', 0x8E: '”', 0x8F: '‘', 0x90: '’', 0x91: '‚', 0x92: '™', 0x93: 'ﬁ', 0x94: 'ﬂ', 0xA0: '€' };
    let s = ''; for (const c of b) s += esp[c] || String.fromCharCode(c); return s;
  }
  // lê um valor PDF a partir da posição i do texto t: string literal, hex, nome, número, referência ou array
  function valorEm(t, i) {
    while (i < t.length && /\s/.test(t[i])) i++;
    const c = t[i];
    if (c === '(') {
      let n = 1, j = i + 1, out = [];
      while (j < t.length && n) {
        const ch = t[j];
        if (ch === '\\') {
          const nx = t[j + 1], mp = { n: 10, r: 13, t: 9, b: 8, f: 12, '(': 40, ')': 41, '\\': 92 };
          if (nx in mp) { out.push(mp[nx]); j += 2; continue; }
          if (/[0-7]/.test(nx)) { const o = t.slice(j + 1, j + 4).match(/^[0-7]{1,3}/)[0]; out.push(parseInt(o, 8) & 255); j += 1 + o.length; continue; }
          if (nx === '\r' || nx === '\n') { j += 2; if (nx === '\r' && t[j] === '\n') j++; continue; }
          j++; continue;
        }
        if (ch === '(') n++; else if (ch === ')') { n--; if (!n) break; }
        out.push(ch.charCodeAt(0) & 255); j++;
      }
      return { tipo: 'str', v: textoPdf(Uint8Array.from(out)), fim: j + 1 };
    }
    if (c === '<' && t[i + 1] !== '<') {
      const j = t.indexOf('>', i); let h = t.slice(i + 1, j).replace(/\s/g, ''); if (h.length % 2) h += '0';
      const b = new Uint8Array(h.length / 2); for (let k = 0; k < b.length; k++) b[k] = parseInt(h.substr(k * 2, 2), 16);
      return { tipo: 'str', v: textoPdf(b), fim: j + 1 };
    }
    if (c === '/') { const m = t.slice(i + 1).match(/^[^\s\/\[\]()<>{}%]*/)[0]; return { tipo: 'nome', v: m.replace(/#([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))), fim: i + 1 + m.length }; }
    let m = t.slice(i, i + 40).match(/^(\d+)\s+(\d+)\s+R\b/); if (m) return { tipo: 'ref', v: +m[1], fim: i + m[0].length };
    m = t.slice(i, i + 30).match(/^[+-]?\d*\.?\d+/); if (m) return { tipo: 'num', v: m[0], fim: i + m[0].length };
    if (c === '[') { const vs = []; let j = i + 1; for (let g = 0; g < 200; g++) { while (/\s/.test(t[j])) j++; if (t[j] === ']' || j >= t.length) break; const x = valorEm(t, j); if (x.fim <= j) break; vs.push(x); j = x.fim; } return { tipo: 'arr', v: vs, fim: j + 1 }; }
    return { tipo: '?', v: '', fim: i + 1 };
  }
  // chave no nível de topo de um dicionário (ignora dicionários aninhados)
  function chave(dict, k) {
    let prof = 0;
    for (let i = 0; i < dict.length; i++) {
      const c = dict[i];
      if (c === '(') { i = valorEm(dict, i).fim - 1; continue; }
      if (c === '<' && dict[i + 1] === '<') { prof++; i++; continue; }
      if (c === '>' && dict[i + 1] === '>') { prof--; i++; continue; }
      if (prof === 1 && c === '/' && dict.startsWith('/' + k, i) && /[\s\/\[(<]/.test(dict[i + 1 + k.length] || ' ')) return valorEm(dict, i + 1 + k.length);
    }
    return null;
  }
  async function ler(buf) {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    const t = latin1(bytes);
    if (!t.startsWith('%PDF')) throw new Error('não é um PDF');
    const objs = {};
    const re = /(\d+)\s+(\d+)\s+obj\b/g; let m;
    const posicoes = []; while ((m = re.exec(t))) posicoes.push([+m[1], m.index + m[0].length]);
    for (let k = 0; k < posicoes.length; k++) {
      const [n, ini] = posicoes[k], fimMax = k + 1 < posicoes.length ? posicoes[k + 1][1] : t.length;
      let corpo = t.slice(ini, fimMax); const e = corpo.lastIndexOf('endobj'); if (e >= 0) corpo = corpo.slice(0, e);
      const si = corpo.search(/stream\r?\n/);
      if (si >= 0 && corpo.slice(0, si).includes('<<')) {
        const dict = corpo.slice(0, si), dIni = si + corpo.slice(si).match(/stream\r?\n/)[0].length;
        let fim = corpo.lastIndexOf('endstream'); if (fim < 0) fim = corpo.length;
        objs[n] = { dict, dados: corpo.slice(dIni, fim).replace(/\r?\n$/, '') };
      } else objs[n] = { dict: corpo.trim() };
    }
    // objetos guardados em fluxos de objetos (PDF 1.5+)
    for (const n of Object.keys(objs)) {
      const o = objs[n];
      if (!o.dados || !/\/Type\s*\/ObjStm/.test(o.dict)) continue;
      let dados = bytesDe(o.dados);
      if (/\/FlateDecode/.test(o.dict)) { dados = await inflar(dados); if (!dados) continue; }
      const txt = latin1(dados), N = +(chave(o.dict, 'N') || {}).v || 0, first = +(chave(o.dict, 'First') || {}).v || 0;
      const cab = txt.slice(0, first).trim().split(/\s+/).map(Number);
      for (let k = 0; k < N; k++) {
        const num = cab[2 * k], off = first + cab[2 * k + 1], prox = k + 1 < N ? first + cab[2 * k + 3] : txt.length;
        if (!(num in objs)) objs[num] = { dict: txt.slice(off, prox).trim() };
      }
    }
    const resolve = v => { let g = 0; while (v && v.tipo === 'ref' && g++ < 5) { const o = objs[v.v]; if (!o) return null; v = valorEm(o.dict, 0); } return v; };
    // estado completo salvo por este site
    let estado = null;
    for (const n of Object.keys(objs)) { const v = chave(objs[n].dict, 'ForjaEstado'); if (v && v.tipo === 'str') { try { estado = JSON.parse(new TextDecoder().decode(bytesDe(v.v))); } catch (e) { /* ignora */ } break; } }
    const criptografado = /\/Encrypt\s+\d+\s+\d+\s+R/.test(t) || Object.values(objs).some(o => /\/Filter\s*\/Standard/.test(o.dict) && /\/O\s*[(<]/.test(o.dict));
    // campos do formulário
    const nomeCompleto = (n, g = 0) => { const o = objs[n]; if (!o || g > 10) return ''; const T = chave(o.dict, 'T'), P = chave(o.dict, 'Parent'); const pai = P && P.tipo === 'ref' ? nomeCompleto(P.v, g + 1) : ''; return [pai, T ? T.v : ''].filter(Boolean).join('.'); };
    const campos = [], vistos = new Set();
    for (const n of Object.keys(objs)) {
      const d = objs[n].dict; if (!d.startsWith('<<') || !/\/T\s*[(<]/.test(d)) continue;
      const nome = nomeCompleto(n); if (!nome || vistos.has(nome)) continue;
      let v = resolve(chave(d, 'V')), tipo = (chave(d, 'FT') || {}).v || '';
      if (!tipo) { const P = chave(d, 'Parent'); if (P && objs[P.v]) tipo = (chave(objs[P.v].dict, 'FT') || {}).v || ''; }
      if (!v) { const as = chave(d, 'AS'); if (as && as.tipo === 'nome') v = as; }
      if (v && v.tipo === 'arr') v = { tipo: 'str', v: v.v.map(x => (resolve(x) || {}).v || '').join(', ') };
      if (v && objs[n] && v.tipo === '?') v = null;
      const val = !v ? '' : v.tipo === 'nome' ? (/^(Off|No|Não|Nao|0|False)$/i.test(v.v) ? '' : 'Sim') : String(v.v);
      vistos.add(nome); campos.push({ n: nome, v: val.replace(/\r\n?/g, '\n').trim(), tipo });
    }
    return { estado, campos, criptografado };
  }
  window.FichaPDF = { montar, baixar, ler };
})();
