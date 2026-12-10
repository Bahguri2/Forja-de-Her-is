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

  // ---- montagem
  function criar() {
    const objs = []; // strings (ou funções) por número de objeto
    const novo = () => { objs.push(null); return objs.length; };
    const def = (n, s) => { objs[n - 1] = s; return n; };
    const fHelv = def(novo(), '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    const fBold = def(novo(), '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const fZa = def(novo(), '<< /Type /Font /Subtype /Type1 /BaseFont /ZapfDingbats >>');
    const pages = [], fields = [];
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
        const n = def(novo(), `<< /Type /Annot /Subtype /Widget /FT /Tx /T ${u16(nome)} /V ${u16(v)} /DV ${u16('')} /Ff ${multi ? 4096 : 0} /Q ${q} /DA (/Helv ${size} Tf 0 g) /Rect [${f2(x)} ${f2(Y(y, h))} ${f2(x + w)} ${f2(H - y)}] /F 4 /MK << >> /AP << /N ${apN} 0 R >> /P __PAGE__ >>`);
        pg.annots.push(n); fields.push(n);
      },
      caixa(nome, x, y, s, marcado) {
        const on = def(novo(), stream(`/Type /XObject /Subtype /Form /BBox [0 0 ${s} ${s}] /Resources << /Font << /ZaDb ${fZa} 0 R >> >>`, `q ${RUBRO} rg BT /ZaDb ${f2(s * .8)} Tf ${f2(s * .14)} ${f2(s * .2)} Td (4) Tj ET Q`));
        const off = def(novo(), stream(`/Type /XObject /Subtype /Form /BBox [0 0 ${s} ${s}]`, ''));
        const n = def(novo(), `<< /Type /Annot /Subtype /Widget /FT /Btn /T ${u16(nome)} /V /${marcado ? 'Yes' : 'Off'} /AS /${marcado ? 'Yes' : 'Off'} /DA (/ZaDb 0 Tf 0.83 0.09 0.06 rg) /MK << /CA (4) >> /Rect [${f2(x)} ${f2(Y(y, s))} ${f2(x + s)} ${f2(H - y)}] /F 4 /AP << /N << /Yes ${on} 0 R /Off ${off} 0 R >> >> /P __PAGE__ >>`);
        pg.annots.push(n); fields.push(n);
        api.rect(x, y, s, s, { lw: .6, stroke: TINTA });
      },
      gerar(titulo) {
        const pagesN = novo(), pageNums = [];
        pages.forEach(p => {
          const cont = def(novo(), stream('', p.c.join('\n')));
          const pn = novo(); pageNums.push(pn);
          p.annots.forEach(a => { objs[a - 1] = objs[a - 1].replace('__PAGE__', pn + ' 0 R'); });
          def(pn, `<< /Type /Page /Parent ${pagesN} 0 R /MediaBox [0 0 ${f2(W)} ${f2(H)}] /Contents ${cont} 0 R /Resources << /Font << /F1 ${fHelv} 0 R /F2 ${fBold} 0 R >> >> /Annots [${p.annots.map(a => a + ' 0 R').join(' ')}] >>`);
        });
        def(pagesN, `<< /Type /Pages /Kids [${pageNums.map(n => n + ' 0 R').join(' ')}] /Count ${pageNums.length} >>`);
        const acro = def(novo(), `<< /Fields [${fields.map(n => n + ' 0 R').join(' ')}] /NeedAppearances true /DA (/Helv 0 Tf 0 g) /DR << /Font << /Helv ${fHelv} 0 R /ZaDb ${fZa} 0 R >> >> >>`);
        const info = def(novo(), `<< /Title ${u16(titulo)} /Creator ${u16('Forja de Heróis')} /Producer ${u16('Forja de Heróis')} >>`);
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
    const quadro = (nome, x, y, w, h, v, label, o = {}) => { P.rect(x, y, w, h, { lw: o.lw || .9 }); rot(x + w / 2, y + h - 4, label, { align: 'center' }); P.campo(nome, x + 3, y + 3, w - 6, h - 14, v, { align: 'center', size: o.size || 14 }); };
    const cab = (p) => {
      P.rect(M, M, W - 2 * M, 30, { fill: RUBRO, noStroke: true });
      P.texto(M + 10, M + 13, 'TORMENTA20', { size: 7, bold: true, color: '1 1 1', spacing: 1.2 });
      P.texto(M + 10, M + 25, 'Ficha de Personagem', { size: 13, bold: true, color: '1 1 1' });
      P.texto(W - M - 10, M + 19, `Forja de Heróis · página ${p} de 2`, { size: 7, color: '1 1 1', align: 'right' });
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
    [['pv_max', 'PV máximos', d.pv], ['pv_atual', 'PV atuais', ''], ['pm_max', 'PM máximos', d.pm], ['pm_atual', 'PM atuais', ''], ['defesa', 'Defesa', d.defesa], ['deslocamento', 'Deslocamento', d.desl], ['iniciativa', 'Iniciativa', d.iniciativa]]
      .forEach(([k, l, v], i) => quadro(k, M + i * (cw + 6), y, cw, 34, v, l, { size: 13 }));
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
    rot(colE + 13, ye + 5, 'Treinada · perícia'); rot(colE + wE - 48, ye + 5, 'Atrib.'); rot(colE + wE - 17, ye + 5, 'Total', { align: 'center' }); ye += 8;
    d.pericias.forEach((p, i) => {
      if (i % 2 === 0) P.rect(colE, ye - 1, wE, 12.4, { fill: '0.96 0.95 0.93', noStroke: true });
      P.caixa('treinada_' + p.n, colE + 2, ye + 1.5, 8, p.tr);
      P.texto(colE + 14, ye + 8.5, p.n + (p.so ? ' *' : '') + (p.pen ? ' +' : ''), { size: 7.6 });
      P.texto(colE + wE - 44, ye + 8.5, p.a, { size: 6.6, color: CINZA, align: 'center' });
      P.campo('pericia_' + p.n, colE + wE - 32, ye, 30, 11, p.total, { align: 'center', size: 8 });
      ye += 12.4;
    });
    P.texto(colE, ye + 7, '* somente treinada    + sofre penalidade de armadura', { size: 5.8, color: CINZA });
    // ataques
    titSec(colD, yd, wD, 'Ataques'); yd += 8;
    const cols = [['Arma / golpe', .34], ['Ataque', .12], ['Dano', .24], ['Crítico', .12], ['Tipo / alcance', .18]];
    let xx = colD; cols.forEach(([n, f]) => { rot(xx + 2, yd + 5, n); xx += wD * f; }); yd += 8;
    for (let i = 0; i < 7; i++) {
      const a = d.ataques[i] || {}; xx = colD;
      [['nome', a.n], ['ataque', a.atk], ['dano', a.dano], ['critico', a.crit], ['tipo', a.tipo]].forEach(([k, v], j) => {
        const w = wD * cols[j][1]; P.linha(xx + 1, yd + 13, xx + w - 2, yd + 13, { lw: .5, stroke: LINHA });
        P.campo(`ataque${i + 1}_${k}`, xx + 1, yd + 1, w - 3, 12, v, { size: j === 0 || j === 2 ? 7.5 : 8, align: j === 1 || j === 3 ? 'center' : 'left' }); xx += w;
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
    P.campo('condicoes', colD, yd, wD, Math.max(30, H - M - 10 - yd), '', { multi: true, size: 8 }); P.rect(colD, yd, wD, Math.max(30, H - M - 10 - yd), { lw: .5, stroke: LINHA });

    // ================= página 2
    P.pagina(); cab(2);
    y = M + 46;
    titSec(M, y, L, 'Poderes'); y += 6;
    P.campo('poderes', M, y, L, 190, d.poderes, { multi: true, size: 7.4 }); P.rect(M, y, L, 190, { lw: .5, stroke: LINHA });
    y += 202;
    titSec(M, y, L, 'Magias'); y += 6;
    const mw = (L - 4 * 6) / 5;
    [['magia_cd', 'CD das magias', d.cd], ['magia_atributo', 'Atributo-chave', d.attrChave], ['magia_circulo', 'Círculo máximo', d.circulo], ['magia_tipo', 'Tipo', d.tipoMagia], ['magia_conhecidas', 'Magias conhecidas', d.nMagias]]
      .forEach(([k, l, v], i) => quadro(k, M + i * (mw + 6), y, mw, 30, v, l, { size: 11 }));
    y += 36;
    P.campo('magias', M, y, L, 130, d.magias, { multi: true, size: 7.4 }); P.rect(M, y, L, 130, { lw: .5, stroke: LINHA });
    y += 142;
    titSec(M, y, L * .62, 'Inventário'); titSec(M + L * .65, y, L * .35, 'Dinheiro e histórico'); y += 6;
    const hInv = H - M - 10 - y;
    P.campo('inventario', M, y, L * .62, hInv, d.inventario, { multi: true, size: 7.4 }); P.rect(M, y, L * .62, hInv, { lw: .5, stroke: LINHA });
    const xr = M + L * .65, wr = L * .35;
    quadro('tibares', xr, y, wr / 2 - 3, 30, d.tibares, 'Tibares (T$)', { size: 11 });
    quadro('xp', xr + wr / 2 + 3, y, wr / 2 - 3, 30, '', 'Experiência', { size: 11 });
    let yr = y + 46;
    rot(xr, yr - 3, 'Histórico, objetivos, aliados');
    P.campo('anotacoes', xr, yr, wr, H - M - 10 - yr, d.notas, { multi: true, size: 7.4 }); P.rect(xr, yr, wr, H - M - 10 - yr, { lw: .5, stroke: LINHA });
    return P.gerar('Ficha — ' + (d.nome || 'personagem'));
  }

  function baixar(dados, arquivo) {
    const bytes = montar(dados);
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const a = document.createElement('a'); a.href = url; a.download = arquivo || 'ficha.pdf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  window.FichaPDF = { montar, baixar };
})();
