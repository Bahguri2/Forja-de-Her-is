/* Forja de Heróis — builder de ficha para Tormenta20 (vanilla JS, sem dependências) */
(function () {
  'use strict';
  const B = window.T20_BASE, L = window.T20_LIVROS, X = window.T20_EXTRA, C4 = X.cap4, T = window.T20_CORE;
  const AM = window.T20_AMEACAS || { racas: [], parceirosEsp: [] };
  AM.racas.forEach(r => { if (!B.RACAS.some(x => x.n === r.n)) B.RACAS.push(r); });
  const FONTES = { T20: 'Livro Básico', HdA: 'Heróis de Arton', DdA: 'Deuses de Arton', AdA: 'Atlas de Arton', AmA: 'Ameaças de Arton', BdA: 'Bestiário de Arton', DB199: 'Dragão Brasil 199', DB204: 'Dragão Brasil 204' };
  // ------------------------------------------------------------------ ícones (SVG próprios, traço)
  const _c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const GLIFO = {
    espada: 'M20 4 9.5 14.5M20 4h-4.5M20 4v4.5M7 12.5l4.5 4.5M4 20l4-4',
    machado: 'M7 21 16.5 5.5M13 5c3-2.5 7.5-1 8 3.5-3 1.5-6.5 1-8.5-1.5',
    arco: 'M6 3c8 4.5 8 13.5 0 18M6 3v18M3 12h16M16 9l3 3-3 3',
    escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9.5-4.5-1.5-8-4.5-8-9.5V6z',
    escudoCruz: 'M12 3l8 3v6c0 5-3.5 8-8 9.5-4.5-1.5-8-4.5-8-9.5V6zM12 8v8M9 11h6',
    coroa: 'M3 8l4.5 4L12 6l4.5 6L21 8l-2 11H5z',
    estrela: 'M12 3l2.6 5.6 6 .6-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L3.4 9.2l6-.6z',
    varinha: 'M4 20 14.5 9.5M17 3v4M15 5h4M20 9v2M19 10h2M11 4v2M10 5h2',
    musica: 'M9 18V6l10-2v12M9 18' + _c(6.5, 18, 2.5) + 'M19 16' + _c(16.5, 16, 2.5),
    ancora: 'M12 8v13M8 11h8M5 14c0 4 3 7 7 7s7-3 7-7' + _c(12, 5.5, 2.2),
    sol: _c(12, 12, 4) + 'M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8',
    folha: 'M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19l9-9',
    chave: 'M15 3a5 5 0 0 0-4.6 7L3 17.4 6.6 21l7.4-7.4A5 5 0 0 0 21 9l-3 1-2-2 1-3a5 5 0 0 0-2-2z',
    mascara: 'M3 8.5c3-2 15-2 18 0-.8 5-3.8 7.5-6 7.5-1.6 0-2-2-3-2s-1.4 2-3 2c-2.2 0-5.2-2.5-6-7.5zM7.5 10.5h2.5M14 10.5h2.5',
    punho: 'M7 11V7.5a1.5 1.5 0 0 1 3 0V10M10 10V6.5a1.5 1.5 0 0 1 3 0V10M13 10V7.5a1.5 1.5 0 0 1 3 0V11M16 11V9.5a1.5 1.5 0 0 1 3 0V14c0 4-3 7-7 7s-6-3-6-6v-1.5a1.5 1.5 0 0 1 3 0',
    elmo: 'M5 20v-8a7 7 0 0 1 14 0v8zM5 13h14M12 13v7M8.5 16.5h7',
    pata: _c(7, 9.5, 1.6) + _c(10.5, 6.5, 1.6) + _c(14.5, 6.5, 1.6) + _c(18, 9.5, 1.6) + 'M12.5 11c-3 0-5.5 4-5.5 6.5 0 2 1.6 2.5 3 2l2.5-.8 2.5.8c1.4.5 3-.1 3-2 0-2.5-2.5-6.5-5.5-6.5z',
    lotus: 'M12 20c-4.5 0-8.5-3-8.5-7 3 0 6.5 2 8.5 5 2-3 5.5-5 8.5-5 0 4-4 7-8.5 7zM12 18c-2.2-3-2.2-8.5 0-12.5 2.2 4 2.2 9.5 0 12.5z',
    livro: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',
    olho: 'M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z' + _c(12, 12, 3),
    olhoRisco: 'M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7zM4 4l16 16',
    coracao: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
    pena: 'M20 4C11 4 6 10 6 18l-2 2M6 18c8 0 12-5 14-14M9 15h5M11.5 11.5h4',
    fala: 'M4 5h16v11H10l-5 4v-4H4z',
    lupa: _c(10, 10, 6) + 'M14.5 14.5 21 21',
    dado: 'M4 4h16v16H4zM8.5 8.5h.01M15.5 15.5h.01M12 12h.01M15.5 8.5h.01M8.5 15.5h.01',
    gazua: _c(7.5, 10, 4) + 'M10.5 12.5 20 22M16.5 18.5l2-2M14 16l2-2',
    martelo: 'M13.5 3.5l6.5 6.5-3 3-6.5-6.5zM12.5 8.5 4 17l3 3 8.5-8.5',
    bandeira: 'M5 21V4M5 4h12l-3 4 3 4H5',
    raio: 'M13 2 5 14h6l-1 8 8-12h-6z',
    caveira: 'M12 3c-5 0-8 3-8 7 0 2.3 1 4 3 5v3.5h10V15c2-1 3-2.7 3-5 0-4-3-7-8-7zM9 10.5h.01M15 10.5h.01M10 18.5v-2M14 18.5v-2',
    ferradura: 'M6 4v7a6 6 0 0 0 12 0V4M6 4h3M18 4h-3M6 8h2M16 8h2',
    leme: _c(12, 12, 7.5) + _c(12, 12, 2) + 'M12 2v8M12 14v8M2 12h8M14 12h8',
    fogueira: 'M4 20.5l16-3M4 17.5l16 3M12 4c3 3 4.5 5 4.5 8a4.5 4.5 0 0 1-9 0c0-2 1-3.2 2-4.2 0 2 .8 3 2 3 0-3-1-4.8.5-6.8z',
    chama: 'M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3 0-5 1-8z',
    haltere: 'M3.5 9v6M7 7v10M17 7v10M20.5 9v6M7 12h10',
    salto: 'M4 18c1.5-9 14.5-9 16 0M20 18l-3.5-.5M20 18l.8-3.4',
    cruz: 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z',
    alvo: _c(12, 12, 8.5) + _c(12, 12, 4.5) + 'M12 12h.01',
    lampada: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.8.7.8 1.4.8 2.4h6c0-1 0-1.7.8-2.4A6 6 0 0 0 12 3z',
    pergaminho: 'M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7M7 4a2 2 0 0 0-2 2v2h4V6a2 2 0 0 0-2-2zM9 8v10a2 2 0 0 1-2 2M11.5 9h5M11.5 12.5h5M11.5 16h3',
    bolsa: 'M5.5 8h13l-1.2 12H6.7zM9 8V6.5a3 3 0 0 1 6 0V8',
    alfinete: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z' + _c(12, 10, 2.5),
    medalha: _c(12, 15, 5) + 'M8.5 11.5 6 3h4l2 4 2-4h4l-2.5 8.5M12 12.5v5M10 15h4',
    casa: 'M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5h4v5',
    ficha: 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14.5h7M9 18h4',
    engrenagem: _c(12, 12, 3) + 'M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1' + _c(12, 12, 6.5),
    pessoa: _c(12, 7.5, 3.5) + 'M4.5 21c.5-4.5 3.5-7 7.5-7s7 2.5 7.5 7',
    espadas: 'M4 4l11 11M4 4h3.5M4 4v3.5M13 17l4-4M18.5 18.5l2 2M20 4 9 15M20 4h-3.5M20 4v3.5M7 13l4 4M5.5 18.5l-2 2',
    dna: 'M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12M8.5 7h7M8.5 17h7'
  };
  const ICO_CLASSE = { Arcanista: 'varinha', Bárbaro: 'machado', Bardo: 'musica', Bucaneiro: 'ancora', Caçador: 'arco', Cavaleiro: 'elmo', Clérigo: 'sol', Druida: 'folha', Guerreiro: 'espada', Inventor: 'engrenagem', Ladino: 'mascara', Lutador: 'punho', Nobre: 'coroa', Paladino: 'escudoCruz', Treinador: 'pata', Frade: 'lotus' };
  const ICO_ATTR = { FOR: 'punho', DES: 'pena', CON: 'coracao', INT: 'livro', SAB: 'olho', CAR: 'fala' };
  const ICO_PERICIA = { Acrobacia: 'salto', Adestramento: 'pata', Atletismo: 'haltere', Atuação: 'musica', Cavalgar: 'ferradura', Conhecimento: 'livro', Cura: 'cruz', Diplomacia: 'fala', Enganação: 'mascara', Fortitude: 'escudo', Furtividade: 'olhoRisco', Guerra: 'bandeira', Iniciativa: 'raio', Intimidação: 'caveira', Intuição: 'lampada', Investigação: 'lupa', Jogatina: 'dado', Ladinagem: 'gazua', Luta: 'espada', Misticismo: 'estrela', Nobreza: 'coroa', Ofício: 'martelo', Percepção: 'olho', Pilotagem: 'leme', Pontaria: 'alvo', Reflexos: 'raio', Religião: 'sol', Sobrevivência: 'fogueira', Vontade: 'chama' };
  const ICO_ETAPA = { personagem: 'casa', raca: 'pessoa', classe: 'espada', origem: 'pergaminho', divindade: 'sol', atributos: 'haltere', pericias: 'alvo', distincao: 'medalha', poderes: 'raio', magias: 'estrela', equipamento: 'bolsa', ataques: 'espadas', ficha: 'ficha', opcoes: 'engrenagem', compendio: 'livro' };
  const ico = (g, cls = '', titulo = '') => GLIFO[g] ? `<svg class="ico ${cls}" viewBox="0 0 24 24" ${titulo ? `role="img" aria-label="${esc(titulo)}"` : 'aria-hidden="true"'}><path d="${GLIFO[g]}"/></svg>` : '';
  const icoClasse = (n, cls = '') => ico(ICO_CLASSE[n] || ICO_CLASSE[String(n).split(' ')[0]] || 'espada', cls);
  const icoPericia = (n, cls = '') => ico(ICO_PERICIA[String(n).replace(/\s*\(.*$/, '')] || 'alvo', cls);
  const icoAttr = (a, cls = '') => ico(ICO_ATTR[a], cls);
  // símbolo de cada raça (desenhado dentro do brasão)
  const GLIFO_RACA = {
    'Humano': _c(12, 7.5, 3.8) + 'M4.5 21c.6-4.8 3.6-7.5 7.5-7.5s6.9 2.7 7.5 7.5M8 4.5c2-2 6-2 8 0',
    'Anão': 'M6 11a6 6 0 0 1 12 0M5 11h14M9.5 11v1.5M14.5 11v1.5M6.5 13c0 5 2.5 8.5 5.5 8.5s5.5-3.5 5.5-8.5M9 15.5c1.8-1 4.2-1 6 0M12 3v2',
    'Dahllan': _c(12, 9, 1.6) + '' + _c(12.0, 5.0, 2.4) + '' + _c(15.8, 7.8, 2.4) + '' + _c(14.4, 12.2, 2.4) + '' + _c(9.6, 12.2, 2.4) + '' + _c(8.2, 7.8, 2.4) + 'M12 15.4V22M12 19c1.8-2.3 4-2.6 5.5-1.8-1 2-3.5 2.6-5.5 1.8',
    'Elfo': 'M8 21c-2.5-2.5-3.2-6-2-9 1.3-3.3 4.5-5 8-6.5L21 2.5l-3.2 7c-.8 2-1.5 4.5-2.5 6.5-1.3 3-4 5-7.3 5zM9.5 16c.5-3 2.5-5 5.5-6.5',
    'Goblin': 'M7 9a5 5 0 0 1 10 0v3.5a5 5 0 0 1-10 0zM7 10 2 7.5l2.5 5.5L7 13.5M17 10l5-2.5-2.5 5.5-2.5.5M9.5 10.5h.01M14.5 10.5h.01M10 14.5l1-.8 1 .8 1-.8 1 .8',
    'Lefou': _c(12, 10, 3) + 'M12 10h.01M5 10c2-4 4.5-5.5 7-5.5S17 6 19 10c-2 4-4.5 5.5-7 5.5S7 14 5 10zM9 15.5c-1 2-3 3-4.5 2.5M12 15.5v2.5c0 1.5 1 2.5 2.5 2.5M15 15c1.5 1.5 2 3.5 1 5M7 5 5 2.5M17 5l2-2.5',
    'Minotauro': 'M3 5c1 3.5 3.5 5.5 6.5 5.5M21 5c-1 3.5-3.5 5.5-6.5 5.5M7.5 10.5h9V15c0 3.2-2 5.5-4.5 5.5S7.5 18.2 7.5 15zM10.3 17h.01M13.7 17h.01M9.5 12.8h.01M14.5 12.8h.01',
    'Qareen': 'M4.5 14h12c0 3.2-2.7 5.5-6 5.5s-6-2.3-6-5.5zM16.5 14c2 0 3.6-1.2 5-3.5M4.5 14C3 14 2 13 2 11.6S3.5 9.5 4.6 11M7.5 21h6M11 14c-1-1.6-.5-3 .4-4M10 7.5c-1-2 .5-4 2.5-4.5M13.5 9c1-1 1.2-2.5.5-4',
    'Golem': 'M6 5h12v9H6zM9 9h2M13 9h2M8.5 11.8h7M9 14v3.5h6V14M4 7.5h2M18 7.5h2M12 2.5V5M5 21h14M7.5 17.5 5 21M16.5 17.5 19 21',
    'Hynne': 'M7 3v7a5 5 0 0 0 10 0V3M7 3l5 9 5-9M12 15v6.5M9 21.5h6',
    'Kliren': _c(7.5, 12, 3.3) + _c(16.5, 12, 3.3) + 'M10.8 12h2.4M4.2 12H2.5M19.8 12h1.7M7.5 8.7V6.5M16.5 8.7V6.5M7.5 6.5c2-2 7-2 9 0',
    'Medusa': _c(12, 13.5, 4.2) + 'M10.3 13h.01M13.7 13h.01M10.5 16c1 .7 2 .7 3 0M8.3 11.2C6 10 5.5 7 7.5 5.5M10.5 9.6C10 7 11 5 12.8 4.5M13.8 9.6c1-2.4 3-3 4.5-2.3M15.8 11.4c2.2-.6 3.8.8 3.7 2.6M8.2 12.7C6 13.5 4.5 12.5 4.3 10.8',
    'Osteon': 'M7.5 16.5l9-9M5.2 15.8a1.9 1.9 0 1 0 2.4 2.4 1.9 1.9 0 1 0 1.6 2.6M8.2 18.8a1.9 1.9 0 1 1-2.9-2.9M18.8 8.2a1.9 1.9 0 1 0-2.4-2.4 1.9 1.9 0 1 0-1.6-2.6M15.8 5.2a1.9 1.9 0 1 1 2.9 2.9',
    'Sereia/Tritão': 'M10 2.5c2.5 3 3.2 7 2 11.5M12 14c-2.6 1-5.4 3.5-7 7.5 2.6-1 5-.8 7 .7 2-1.5 4.4-1.7 7-.7-1.6-4-4.4-6.5-7-7.5M9.4 6.5c1.2.6 2.4.6 3.4 0M10 9.8c1.2.6 2.3.6 3.2 0',
    'Sílfide': 'M12 6v13M12 9C9 4 4 3.5 3.5 7s3 5.5 8.5 4M12 9c3-5 8-5.5 8.5-2S17.5 12.5 12 11M12 12c-3 .5-6 2.5-5.5 5s3.5 2 5.5-2M12 12c3 .5 6 2.5 5.5 5s-3.5 2-5.5-2M10.5 4l1.5 2 1.5-2',
    'Suraggel (Aggelus)': 'M8 4.5c0-1 1.8-1.8 4-1.8s4 .8 4 1.8-1.8 1.8-4 1.8-4-.8-4-1.8zM12 9v12M12 11C9 9 4.5 9.5 3 13c2.5 0 3.5 1 3.5 2.5 1.5-1.5 3.5-2 5.5-1.5M12 11c3-2 7.5-1.5 9 2-2.5 0-3.5 1-3.5 2.5-1.5-1.5-3.5-2-5.5-1.5',
    'Suraggel (Sulfure)': 'M7.5 10c-3-1.5-4-4.5-2.5-7 .8 2 2 3 4 3.5M16.5 10c3-1.5 4-4.5 2.5-7-.8 2-2 3-4 3.5M7 11.5a5 5 0 0 0 10 0V10H7zM10 12h.01M14 12h.01M12 16.5c0 2.5 1.5 4 4 4l1-1.5',
    'Trog': 'M2.5 12c3-5 6.5-7 9.5-7s6.5 2 9.5 7c-3 5-6.5 7-9.5 7s-6.5-2-9.5-7zM12 7c-1.5 3-1.5 7 0 10 1.5-3 1.5-7 0-10z',
    'Duende': 'M3.5 11.5C3.5 7 7.3 3.5 12 3.5s8.5 3.5 8.5 8zM3.5 11.5h17M9.5 11.5V18c0 2 1 3 2.5 3s2.5-1 2.5-3v-6.5M8 7h.01M12.5 6h.01M16 8h.01',
    'Eiradaan': 'M15 3.5a8.5 8.5 0 1 0 5.5 13.5A7 7 0 0 1 15 3.5zM17 7l.8 1.7 1.7.8-1.7.8L17 12l-.8-1.7-1.7-.8 1.7-.8z',
    'Galokk': 'M2.5 20 9 8l3.5 5.5L15 10l6.5 10zM7.2 11.5l1.8 1.8 1.6-1.6M3 20h18',
    'Meio-Elfo': 'M12 3v18M12 4.5C8 4.5 5.5 7.5 5.5 11c0 2 .5 3.5 1.5 4.5-.8.8-1 2 0 3 1.3 1.3 3 2 5 2.5M12 4.5c3 0 5 1.2 6 3l3.5-3-1.5 6.5c0 3-1 6-3 8-1.2 1.2-3 2-5 2.5M9 10h.01M15 10h.01',
    'Sátiro': 'M4 8h16M5 8v6M8 8v8M11 8v10M14 8v12M17 8v13M20 8v5M4 11h16',
    // Ameaças de Arton e Bestiário de Arton
    'Meio-Orc': 'M12 3v18M12 4a7 7 0 0 0 0 14M12 4a7 7 0 0 1 0 14M15.5 15l-1-3M8.5 9.5h.01M15.5 9.5h.01',
    'Orc': 'M6 9a6 6 0 0 1 12 0v4a6 6 0 0 1-12 0zM9 10.5h.01M15 10.5h.01M8.5 16l1-3.5M15.5 16l-1-3.5M9.5 17.5h5',
    'Tabrachi': _c(7.5, 7, 2.3) + _c(16.5, 7, 2.3) + 'M3.5 12c2 5 15 5 17 0M12 15.5c0 3 2 5 4.5 5',
    'Trog anão': 'M4 11a8 6 0 0 1 16 0zM10 11v8.5h4V11M8.5 7.5h.01M15 6.5h.01M12 5h.01M8 21.5h8',
    'Ogro': 'M5 20 14 7M14 7c1-3 4-4.5 6-3.5 1 2-.5 5-3.5 6zM3.5 18.5l3 3',
    'Bugbear': 'M6 4c1 6 1 11-1 16M11 3c1 7 1 12-1 18M16 4c1 6 1 11-1 16',
    'Hobgoblin': 'M6 21V3M6 4h12l-3 4 3 4H6M4 21h4',
    'Centauro': 'M6 3c8 4.5 8 13.5 0 18M6 3v18M3 12h16M16 9l3 3-3 3',
    'Gnoll': _c(12, 15.5, 3.5) + _c(6.5, 10, 1.6) + _c(10, 6.2, 1.6) + _c(14, 6.2, 1.6) + _c(17.5, 10, 1.6),
    'Golem desperto': _c(12, 12, 3) + 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1',
    'Kallyanach': 'M4 20 12 4l8 16M12 4v16M8 12.5l4 2 4-2M6 16.5l6 3 6-3',
    'Kaijin': 'M6 14c-3-2-3-7 0-9 0 3 2 4 4 4-1-3 0-5 2-6 0 4 2 6 4 7 2 1 3 2.5 2.5 4M5 14h14l-2 6H7z',
    'Kappa': 'M5 8h14c0 3-3 5-7 5s-7-2-7-5zM9 5.5c1-1 2-1 3 0s2 1 3 0M7 16.5c1.5 1.5 3.5 1.5 5 0s3.5-1.5 5 0M7 20.5c1.5 1.5 3.5 1.5 5 0s3.5-1.5 5 0',
    'Nezumi': _c(9, 13, 4.5) + 'M5.5 9.5a2.2 2.2 0 1 1 3.4-2.3M13.5 13c3 0 6 1 7 4s-2 4.5-4 3M7.5 12.5h.01M4.5 14.5h-2',
    'Tengu': 'M4 10c3-4 9-5 16-2l-5 3 5 2c-7 3-13 2-16-3zM9 10.5h.01M5 18h14M7 21h10',
    'Minauro': 'M5 4c0 3 2 5 4 5M19 4c0 3-2 5-4 5M8 9h8v5a4 4 0 0 1-8 0zM10.5 18v3M13.5 18v3',
    'Kobolds': _c(6, 14.5, 2.3) + _c(12, 8.5, 2.3) + _c(18, 14.5, 2.3) + 'M2.5 21c.5-2 1.7-3 3.5-3s3 1 3.5 3M14.5 21c.5-2 1.7-3 3.5-3s3 1 3.5 3M8.5 15c.6-1.6 1.8-2.5 3.5-2.5s2.9.9 3.5 2.5',
    'Harpia': 'M12 3v9M12 12l-5 5 1 4M12 12l5 5-1 4M12 12v7l-1 2M6 6l6 3 6-3',
    'Ceratops': 'M3 12a9 7 0 0 1 18 0M8.5 12 6 5.5M15.5 12 18 5.5M12 12V9M7 12c0 4.5 2 8.5 5 8.5s5-4 5-8.5',
    'Pteros': 'M2 10c4-1 7 0 10 3 3-3 6-4 10-3-3 1-5 3-6 6-1-1-2.5-1.5-4-1.5S9 15 8 16c-1-3-3-5-6-6zM12 13l3.5-5.5',
    'Velocis': 'M6 4c7 0 12 5 12 12 0 2-1 4-3 5M6 4c0 5 3 9 8 11M8.5 20.5l2.5-2.5',
    'Voracis': 'M5 19 15 5M9 20 19 6M13 21 21 9',
    'Yidishan': 'M12 4a8 8 0 0 0 0 16zM12 4h7v16h-7M15 8h2M15 12h2M15 16h2',
    'Moreau': 'M5 4l3 5h8l3-5v9a7 7 0 0 1-14 0zM9.5 12h.01M14.5 12h.01M11 15.5h2l-1 1z',
    'Elfo-do-mar': 'M12 21.5V5M7 4v4a5 5 0 0 0 10 0V4M12 2.5 10.5 5h3zM9 18.5h6',
    'Nagah': 'M17 5a3 3 0 0 0-3-2c-2 0-3 1.5-3 3s1.5 3 4 3.5 4 2 4 4.5-2 4-5 4-5-1.5-5-4M6 13.5c0 4 2.5 7.5 6 7.5M15 4.5h.01',
    'Finntroll': 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l9-9M11 10.5v3.5M14 13.5h-3.5',
    'Soterrado': 'M6 21V9a6 6 0 0 1 12 0v12zM4 21h16M12 10v6M9.4 11.5l5.2 3M9.4 14.5l5.2-3',
    'Elfo-do-gelo': 'M12 2.5l4 6-4 13-4-13zM8 8.5h8M3.5 12 8 8.5M20.5 12 16 8.5',
    'Lâmia': 'M4 8c4-3 12-3 16 0-1 6-4 10-8 10S5 14 4 8zM8 10.5l2.5 1M16 10.5l-2.5 1M12 18v3.5',
    'Manotauro': 'M3 4c1 4 4 6 7 6M21 4c-1 4-4 6-7 6M10 10h4M7.5 14h9v7h-9zM12 14v7',
    'Salamandra': 'M12 21c-4 0-6.5-2.8-6.5-6.2 0-3.5 2.5-5 3.5-8.3 1.5 1.5 2 3 2 4.5 1-2 2.5-4.5 2-8 3.5 2.5 5.5 6.5 5.5 11.8 0 3.4-2.5 6.2-6.5 6.2z',
    'Vampiro': 'M2 8.5c2 0 3 1 4 3 1-2 3-2 4-1l2-3 2 3c1-1 3-1 4 1 1-2 2-3 4-3-1 4-3 7-6 8l-4 3-4-3c-3-1-5-4-6-8z'
  };
  // ilustrações oficiais (só na versão completa; na pública T20_ARTE vem vazio)
  const ARTE = window.T20_ARTE || { raca: {}, classe: {} };
  const arteSrc = (t, n) => (ARTE[t] || {})[n] || (ARTE[t] || {})[String(n).replace(/\s*\(.*$/, '')] || '';
  const arteFig = (t, n, cls = '') => { const s = arteSrc(t, n); return s ? `<figure class="arte ${cls}"><img src="${esc(s)}" alt="Ilustração: ${esc(n)}" loading="lazy"></figure>` : ''; };
  // versão pública: a arte só aparece no painel de informação (ícone "i"), não nos cartões nem no painel da escolha
  const arteFora = (t, n) => ARTE.soDetalhes ? '' : arteSrc(t, n);
  // arte do cartão sem cortes: cada imagem ganha o mesmo "peso" visual (área parecida), pela proporção dela,
  // ancorada embaixo e centralizada numa coluna fixa à direita
  const ARTE_H = 7.2, ARTE_COL = 5.6, ARTE_AREA = .655 * ARTE_H * ARTE_H;
  const arteCard = (t, n) => {
    const s = arteFora(t, n); if (!s) return '';
    const mapa = (ARTE.ar || {})[t] || {}, ar = mapa[n] || mapa[String(n).replace(/\s*\(.*$/, '')] || .655;
    let h = Math.min(ARTE_H, Math.sqrt(ARTE_AREA / ar)), w = h * ar;
    if (w > ARTE_COL) { w = ARTE_COL; h = w / ar; }
    const r = (ARTE_COL - w) / 2, f = x => x.toFixed(2);
    return `<img class="cartao-arte" src="${esc(s)}" alt="" loading="lazy" style="width:calc(var(--s) * ${f(w)}rem);height:calc(var(--s) * ${f(h)}rem);right:calc(.4rem + var(--s) * ${f(r)}rem)">`;
  };
  const icoRaca = (n, cls = '') => {
    const s = String(n || '?'), g = GLIFO_RACA[s] || GLIFO_RACA[s.replace(/\s*\(.*$/, '')];
    let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 360;
    const fundo = '<path class="b-fundo" d="M12 1.5l8.8 3.2v7c0 5.4-3.8 8.8-8.8 10.3-5-1.5-8.8-4.9-8.8-10.3v-7z"/>';
    if (g) return `<svg class="ico brasao ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="--h:${h}">${fundo}<path class="b-gl" transform="translate(4.6 3.6) scale(.62)" d="${g}"/></svg>`;
    const p = s.replace(/[(/].*$/, '').trim().split(/[\s-]+/);
    const ini = (p.length > 1 && p[1].length > 2 ? p[0][0] + p[1][0] : s.slice(0, 2)).replace(/^(.)(.)$/, (m, a, b) => a.toUpperCase() + b.toLowerCase());
    return `<svg class="ico brasao ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="--h:${h}">${fundo}<text x="12" y="15.2" text-anchor="middle">${esc(ini)}</text></svg>`;
  };
  const ATTR_IDS = B.ATTRS.map(a => a.id);
  const ATTR_ABBR = { for: 'FOR', des: 'DES', con: 'CON', int: 'INT', sab: 'SAB', car: 'CAR' };
  const SKILL_NAMES = B.SKILLS.map(s => s.n);
  const PATAMAR = n => n <= 4 ? 'Iniciante' : n <= 10 ? 'Veterano' : n <= 16 ? 'Campeão' : 'Lenda';
  const TREINO = n => n <= 6 ? 2 : n <= 14 ? 4 : 6;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, ' ').trim();
  const sinal = n => (n >= 0 ? '+' : '–') + Math.abs(n);
  const num = s => { const m = String(s || '').replace('–', '-').match(/-?\d+/); return m ? parseInt(m[0], 10) : 0; };
  const fonteTag = (src, p) => `<span class="fonte ${esc(src)}" title="${esc(FONTES[src] || src)}${p ? ', p. ' + p : ''}">${esc(src)}${p ? ' p.' + p : ''}</span>`;

  // ------------------------------------------------------------------ dados normalizados
  const CLASSES = B.CLASSES;
  const VARIANTES = L.variants.filter(v => v.base);
  const TABELAS = Object.fromEntries(L.variants.map(v => [v.n, v]));
  // tabelas e habilidades das classes do livro básico
  CLASSES.forEach(c => {
    const tc = T.classes[c.n]; if (!tc || c.table) return;
    const k = 'T20 · ' + c.n;
    TABELAS[k] = { n: c.n, src: 'T20', core: true, levels: tc.table, abil: Object.fromEntries(Object.values(tc.hab).map(h => [h.n, h.t])), pags: Object.fromEntries(Object.values(tc.hab).map(h => [h.n, h.p])) };
    c.table = k;
  });
  const LORE = T.lore;
  const RACAS = B.RACAS;
  const ORIGENS = [
    ...T.origens.map(o => ({ n: o.n, src: 'T20', p: o.p, items: o.items, lore: o.lore, unico: o.unico, unicoD: o.unicoD, pericias: o.pericias, poderes: o.poderes, opcoes: [...o.pericias, ...o.poderes],
      ben: o.pericias.length + o.poderes.length ? `Escolha dois benefícios entre: ${[...o.pericias, ...o.poderes].join(', ')}.` : (o.unicoD || ''), core: true })),
    ...L.origins.map(o => ({ ...o, src: o.src }))
  ];
  const ESPECIFICOS = { Treinador: 'Treinador', Frade: 'Frade', Miragem: 'Miragem', 'Místico': 'Místico', Samurai: 'Samurai' };
  const POWERS = [];
  const powerId = p => [p.tipo || 'manual', p.cls || p.dist || p.orig || '', p.src || '', p.p || '', norm(p.n)].map(norm).join(':');
  const addP = p => {
    if (p.tipo === 'Raça' && (!p.d || /,/.test(p.n) || p.n === 'Várias' || B.RACAS.some(r => norm(r.n) === norm(p.n) || norm(r.n.split(/[ /(]/)[0]) === norm(p.n)))) return;
    const x = Object.assign({ pre: '', d: '' }, p); x.id = powerId(x); POWERS.push(x);
  };
  L.classPowers.forEach(p => addP({ n: p.n, tipo: 'Classe', cls: p.c, pre: p.pre, d: p.d, src: p.src, p: p.p }));
  Object.entries(L.extraPowers).forEach(([cls, arr]) => arr.forEach(p => {
    if (p.n === 'Aumento de Atributo') return;
    const src = cls === 'Druida' ? 'DB204' : (CLASSES.find(c => c.n === cls) || {}).src;
    addP({ n: p.n, tipo: 'Classe', cls, pre: p.pre, d: p.d, src });
  }));
  L.generalPowers.forEach(p => addP({ n: p.n, tipo: p.t, pre: p.pre, d: p.d, src: p.src, p: p.p, races: p.races, gods: p.gods }));
  T.gerais.forEach(p => addP({ n: p.n, tipo: p.t, pre: p.pre, d: p.d, src: 'T20', p: p.p, gods: p.gods || undefined }));
  T.classePoderes.forEach(p => addP({ n: p.n, tipo: 'Classe', cls: p.c, pre: p.pre, d: p.d, src: 'T20', p: p.p }));
  T.origens.forEach(o => { if (o.unico && o.unicoD && !POWERS.some(p => p.n === o.unico)) addP({ n: o.unico, tipo: 'Origem', orig: o.n, d: o.unicoD, src: 'T20', p: o.p }); });
  L.distinctions.forEach(d => d.powers.forEach(p => addP({ n: p.n, tipo: 'Distinção', dist: d.n, pre: p.pre, d: p.d, src: d.src, p: d.p })));
  C4.poderes.forEach(p => { if (!POWERS.some(x => x.n === p.n)) addP({ ...p }); });
  const AUMENTO = { n: 'Aumento de Atributo', tipo: 'Classe', cls: '*', src: 'T20', d: '+1 em um atributo. Pode ser escolhido várias vezes, mas apenas uma vez por patamar para um mesmo atributo.', repeat: true };
  AUMENTO.id = powerId(AUMENTO); POWERS.push(AUMENTO);
  POWERS.forEach(p => { p.repeat = p.repeat || /outras vezes|várias vezes|mais de uma vez/i.test(p.d); });

  const SPELLS = [...T.magias.map(s => ({ ...s })), ...L.spells.filter(s => !T.magias.some(m => m.n === s.n)).map(s => ({ ...s }))];
  // Ameaças de Arton (p. 405): novos aprimoramentos opcionais de Conjurar Mortos-Vivos
  (sp => { if (sp && !sp.apr.some(a => /soterrados/.test(a))) sp.apr.push(
    '+2 PM (Apenas Arcanos): em vez de esqueletos, conjura soterrados (como esqueletos, mas causam dano de frio e quem é atingido faz Fortitude ou fica enredado por 1 rodada). Requer 3º círculo. [Ameaças de Arton]',
    '+3 PM: em vez de esqueletos, conjura fúrias de Tauron (Pequenas, voo 12m, incorpóreas, Des 5, Defesa 18, 1d6 trevas + 1d6 fogo; vivos atingidos ficam desprevenidos e em chamas, Fort evita). Requer 3º círculo. [Ameaças de Arton]',
    '+3 PM (Apenas Devotos de Arsenal): em vez de esqueletos, conjura guerreiros perpétuos (For 5, Des 4, Defesa 33, incorpóreos, 3d6 de impacto duas vezes por ação). Requer 3º círculo. [Ameaças de Arton]',
    '+3 PM (Apenas Devotos de Sszzaas): em vez de esqueletos, conjura zumbis peçonha (For 3, Des 1, Defesa 25, 1d8+1 trevas mais perda de 2d6 PV por veneno; atordoa 1 rodada uma vez por cena e depois deixa fraco). Requer 3º círculo. [Ameaças de Arton]'); })(SPELLS.find(x => x.n === 'Conjurar Mortos-Vivos'));
  const ehMun = w => /\(20\)/.test(w.n);
  const ARMAS = [...T.armas.filter(w => !ehMun(w)), ...L.weapons.filter(w => w.cat !== 'Munição')];
  const MUNICOES = [...T.armas.filter(ehMun).filter((w, i, a) => a.findIndex(y => y.n === w.n) === i).map(w => ({ ...w, cat: 'Munição', d: String(w.d || '').replace(/\s+Balas$/, '') })), ...L.weapons.filter(w => w.cat === 'Munição')];
  const ARMADURAS = [...T.armaduras, ...L.armors];
  const ITENS = [...T.itens, ...L.gear,
    ...C4.culinaria.pratos.map(x => ({ n: x.n, cat: 'Alimentação — Culinária Avançada', pr: x.pr, esp: '0,5', src: 'HdA', p: 307, d: `${x.b}. Ingredientes: ${x.ing} (custo ${x.custo}). Ofício (cozinheiro) CD ${x.cd}.`, prato: true })),
    ...C4.culinaria.ingredientes.filter(([n]) => !L.gear.some(g => g.n === n)).map(([n, pr]) => ({ n, cat: 'Ingredientes (culinária)', pr, esp: '0,5', src: 'HdA', p: 305, d: 'Ingrediente de ótima qualidade para pratos especiais.' }))];
  const TM = T.magicos;
  const MAGICOS = [...L.magicItems,
    ...TM.armas.map(x => ({ n: x.n, tipo: 'Arma específica', cat: 'Maior', pr: 'T$ ' + x.pr.toLocaleString('pt-BR'), d: x.d, src: 'T20', p: x.p })),
    ...TM.armaduras.map(x => ({ n: x.n, tipo: 'Armadura/escudo específico', cat: 'Maior', pr: 'T$ ' + x.pr.toLocaleString('pt-BR'), d: x.d, src: 'T20', p: x.p })),
    ...TM.acessorios.map(x => ({ n: x.n, tipo: 'Acessório', cat: x.cat[0].toUpperCase() + x.cat.slice(1), pr: 'T$ ' + x.pr.toLocaleString('pt-BR'), d: x.d, src: 'T20', p: x.p })),
    ...TM.pocoes.map(x => ({ n: 'Poção: ' + x.n, tipo: 'Poção', cat: x.circ <= 2 ? 'Menor' : x.circ <= 4 ? 'Médio' : 'Maior', pr: 'T$ ' + x.pr.toLocaleString('pt-BR'), d: 'Contém o efeito da magia ' + x.n.replace(/\s*\(.*$/, '') + '. Beber exige uma ação padrão; óleos são aplicados em objetos e granadas arremessadas em alcance curto.', src: 'T20', p: 341 }))];
  // itens superiores e encantos (livro básico, cap. 3 e 8)
  // encantos do Livro Básico + Heróis de Arton (no HdA, os de arma vêm antes de "Abissal"; dali em diante são de armadura/escudo)
  const encHdA = (() => {
    const l = L.magicItems.filter(e => e.tipo === 'Encanto de arma/armadura'), i = l.findIndex(e => e.n === 'Abissal');
    const resumo = d => { let f = String(d).split(/(?<=\.)\s/)[0].replace(/^(A arma|A armadura|O item|Esta (arma|armadura))\s/, ''); f = f.charAt(0).toUpperCase() + f.slice(1); return f; };
    const m = e => ({ n: e.n, ef: resumo(e.d), d: e.d, src: e.src || 'HdA', p: e.p });
    return { arma: l.slice(0, i).map(m), armd: l.slice(i).map(m) };
  })();
  // materiais especiais e melhorias de Ameaças de Arton (p. 399-401); raros (sem preço na tabela) aparecem como "não vendido"
  (() => {
    const R = 0, todos = (a, l, p, e, o) => ({ arma: a, leve: l, pesada: p, escudo: e, esoterico: o });
    const novos = [
      { n: 'Casco de monstro', lore: 'Cascos protetores de certos monstros; ao sofrer dano de impacto, um item mundano de casco sofre 1 ponto a mais por dado.', arma: 'Conta como uma arma primitiva para a magia Armamento da Natureza e efeitos semelhantes.', armadura: 'Penalidade de armadura diminuída em 1. Armaduras pesadas de casco permitem aplicar 1 ponto de Destreza na Defesa.', esoterico: 'Quando lança uma magia, você recebe redução de dano 5 contra o próximo dano que sofrer até sua próxima rodada.', preco: todos(750, 750, 6000, 750, 6000) },
      { n: 'Couraça de Kaiju', raro: true, lore: 'Ainda mais raro que couro dracônico; obtido apenas a partir de um kaiju abatido.', arma: 'O dano aumenta um passo. Quando o alvo usa um efeito que reduz o dano do ataque (como Durão), você pode gastar 2 PM para ignorá-lo (não se aplica a RD).', armadura: 'Armadura leve e escudo: RD 10/mágico. Armadura pesada (três peças): RD 20/mágico.', esoterico: 'Quando lança uma magia que causa dano, pode gastar 2 PM para ignorar efeitos dos alvos que reduzem o dano (como Durão ou Evasão).', preco: todos(R, R, R, R, R) },
      { n: 'Couro de Bulette', raro: true, lore: 'Raramente vendido; perde as qualidades se não for curtido logo após a extração.', arma: '', armadura: 'Armadura leve: deslocamento de escavação igual à metade do deslocamento e redução de ácido 5. Armadura pesada (três peças): redução de ácido 10.', esoterico: 'Quando lança uma magia de ácido que causa dano, você pode rolar novamente qualquer resultado 1 nas rolagens de dano.', preco: { leve: R, pesada: R, esoterico: R } },
      { n: 'Cristal de Sol', raro: true, lore: 'Cristais usados pelos ursos das neves para armazenar calor.', arma: 'Só armas de corte ou perfuração. A arma causa +2 pontos de dano por fogo.', armadura: 'Em testes de resistência contra efeitos de frio, role dois dados e use o melhor.', esoterico: 'Quando lança uma magia de fogo, pode gastar 1 PM: quem falhar na resistência fica em chamas (se já ficaria, o dano das chamas aumenta em +1d6).', preco: todos(R, R, R, R, R) },
      { n: 'Lanajuste', lore: 'Coral-de-ferro dos paredões de Khubar.', arma: 'Ataques ignoram penalidades por combate submerso; pode ser usada por devotos do Oceano.', armadura: 'Redução de corte: armaduras leves e escudos, 5; armaduras pesadas, 10.', esoterico: 'Quando lança uma magia que causa dano de corte, pode rolar novamente qualquer resultado 1 na rolagem de dano.', preco: todos(600, 1500, 3000, 1500, 3000) },
      { n: 'Pena de Kraken', raro: true, lore: 'Material vítreo e afiado da concha interna de um kraken.', arma: 'Em um acerto crítico, o dano aumenta dois passos (antes de ser multiplicado).', armadura: 'Quando uma criatura erra um ataque corpo a corpo contra você, perde 5 PV (armadura pesada, três peças: 10 PV).', esoterico: 'Se o item fornece algum bônus numérico, ele aumenta em +1.', preco: todos(R, R, R, R, R) },
      { n: 'Prata', lore: 'Usada para revestir objetos; pode ser combinada com um segundo material especial.', arma: 'Causa +2 pontos de dano em espíritos e mortos-vivos e é considerada mágica para atacá-los.', armadura: 'Redução de dano causado por espíritos e mortos-vivos: leves e escudos, RD 5; pesadas, RD 10.', esoterico: 'Suas magias causam +2 pontos de dano em espíritos e mortos-vivos.', preco: todos(600, 1500, 3000, 1500, 400) },
      { n: 'Quitina Razza', raro: true, lore: 'Troféu de caçadores de monstros; só obtida abatendo um razza’kham.', arma: 'Sempre que rolar o resultado máximo em um dado do dano básico da arma, role um dado extra (repete a cada máximo).', armadura: 'Armadura leve e escudo: +2 em Percepção e +1 na Defesa. Armadura pesada (três peças): +5 em Percepção e +2 na Defesa.', esoterico: 'Sempre que rolar o resultado máximo em um dado do dano básico da magia, role um dado extra (repete a cada máximo).', preco: todos(R, R, R, R, R) }
    ];
    novos.forEach(m => { if (!T.superiores.materiais.some(x => x.n === m.n)) T.superiores.materiais.push(Object.assign({ src: 'AmA', p: 399 }, m)); });
    [{ n: 'Multifuncional', cat: ['ferramenta', 'vestuario'], ef: 'o bônus em perícia vale também para outra perícia do mesmo atributo', d: 'Só em itens que modificam uma perícia. Escolha outra perícia que usa o mesmo atributo-chave; o item passa a funcionar também para ela (mas não em testes de ataque).', src: 'AmA', p: 399 },
     { n: 'Penetrante', cat: ['arma'], ef: 'ignora 5 pontos de redução de dano', pre: 'Cruel', d: 'A arma ignora 5 pontos da redução de dano. Pré-requisito: cruel.', src: 'AmA', p: 399 }]
      .forEach(m => { if (!T.superiores.melhorias.some(x => x.n === m.n)) T.superiores.melhorias.push(m); });
  })();
  const SUP = T.superiores, ENC_ARMA = [...TM.encArma, ...encHdA.arma.filter(e => !TM.encArma.some(x => x.n === e.n))], ENC_ARMD = [...TM.encArmadura, ...encHdA.armd.filter(e => !TM.encArmadura.some(x => x.n === e.n))];

  // ------------------------------------------------------------------ estado
  const NOVO = () => ({
    v: 3, nome: '', jogador: '', conceito: '', nivel: 1, divindade: '', livre: true,
    fontes: { T20: true, HdA: true, DdA: true, AdA: true, AmA: true, BdA: true, DB199: true, DB204: true },
    opc: {}, // regras opcionais ligadas
    raca: '', racaLivre: [], racaAberta: {}, racaOpc: {}, heranca: '', tamanho: '', duende: { nat: '', natAttr: '', tam: '', dons: [], presentes: [] },
    origem: '', origemBen: ['', ''],
    classe: '', variante: '', multiNiveis: {}, distincao: '', fundamentalista: false, fundDogma: '',
    attrModo: 'pontos', pontos: 10, rolMetodo: 'rolagem', rol: { FOR: 10, DES: 10, CON: 10, INT: 10, SAB: 10, CAR: 10 },
    base: { FOR: 0, DES: 0, CON: 0, INT: 0, SAB: 0, CAR: 0 },
    per: { fixo: {}, classe: [], int: [], raca: [], origem: [], extra: [] },
    slots: {}, // chave -> {n, attr?}
    magias: [], magiasManuais: [], magiasExtra: [],
    equip: { armas: [], armadura: '', escudo: '', itens: [], magicos: [], tibares: 0, sup: { armas: [], armadura: null, escudo: null }, ajArm: {}, defMag: {}, efx: {} },
    efeitos: [], efeitosHab: [], parceiros: [],
    idade: 'Jovem', complicacoes: [], complIdade: [], objetivo: { tipo: '', alvo: '' }, papel: '',
    ajustes: { pv: 0, pm: 0, def: 0, desl: 0, attr: {}, per: {} },
    extras: [], // habilidades / poderes personalizados {n, d}
    dominio: { nome: '', nivel: 1, terreno: '', corte: 'Inexistente', popularidade: 'Tolerado', mistico: false, construcoes: [] },
    culinaria: { receitas: [], prato: '' },
    ataques: [],
    vida: { pv: '', temp: '', pm: '', cond: '', espiritos: '', armaduraArcana: false, rdReativa: '' },
    escolhas: { distorcao: '', caminho: '', linhagem: '', linElem: 'fogo', linDeus: '', foco: '', memo: [], rubraMagias: [], escolaEsp: '' },
    notas: ''
  });
  let S = carregar();
  let aba = 'personagem';
  function carregar() {
    try { const j = JSON.parse(localStorage.getItem('forja-t20') || 'null'); if (j && j.v) return migra(j); } catch (e) { /* ignora */ }
    return NOVO();
  }
  function migra(j) {
    const n = NOVO(), o = Object.assign(n, j);
    ['ajustes', 'per', 'equip', 'duende', 'objetivo', 'rol', 'dominio', 'culinaria', 'vida', 'escolhas'].forEach(k => { o[k] = Object.assign(NOVO()[k], j[k] || {}); });
    ['attr', 'per'].forEach(k => { o.ajustes[k] = o.ajustes[k] || {}; });
    if (!j.v || j.v < 2) o.livre = true;
    (o.equip.itens || []).forEach(it => { if (!it.mel) it.mel = []; if (!it.enc) it.enc = []; if (it.mat == null) it.mat = ''; if (it.ativo == null) it.ativo = true; if (it.magia == null) it.magia = ''; });
    if (!o.racaOpc || typeof o.racaOpc !== 'object') o.racaOpc = {};
    o.v = 3; return o;
  }
  function salvar() { try { localStorage.setItem('forja-t20', JSON.stringify(S)); } catch (e) { /* ignora */ } }
  const on = src => !src || S.fontes[src] !== false;

  // ------------------------------------------------------------------ cálculos
  const raca = () => RACAS.find(r => r.n === S.raca);
  const classe = () => CLASSES.find(c => c.n === S.classe);
  const variante = () => VARIANTES.find(v => v.n === S.variante && v.base === S.classe);
  const tabelaClasse = () => variante() || TABELAS[(classe() || {}).table] || null;
  // ---- multiclasse (Livro Básico, p. 35): S.multiNiveis[nível de personagem] = classe escolhida naquele nível
  const classePorNome = n => CLASSES.find(c => c.n === n);
  function classeDoNivel(L) {
    if (L <= 1) return S.classe;
    const x = (S.multiNiveis || {})[L];
    return x && classePorNome(x) ? x : S.classe;
  }
  function nivelClasse(nome, ate) {
    let k = 0; const lim = ate == null ? S.nivel : ate;
    for (let L = 1; L <= lim; L++) if (classeDoNivel(L) === nome) k++;
    return k;
  }
  function classesPersonagem(ate) { // [{c, niv}] na ordem em que entraram
    const out = []; const lim = ate == null ? S.nivel : ate;
    for (let L = 1; L <= lim; L++) { const n = classeDoNivel(L), c = classePorNome(n); if (!c) continue; const x = out.find(o => o.c.n === n); if (x) x.niv++; else out.push({ c, niv: 1 }); }
    return out;
  }
  const ehMulticlasse = () => classesPersonagem().length > 1;
  const tabelaDe = c => !c ? null : c.n === S.classe ? tabelaClasse() : (TABELAS[c.table] || null);
  const nomeClasses = () => { const l = classesPersonagem(); return l.length > 1 ? l.map(o => `${o.c.n === S.classe && S.variante ? S.variante : o.c.n} ${o.niv}`).join(' / ') : (S.variante || S.classe); };
  // classe conjuradora principal (a primeira do personagem que lança magias)
  const classesMagicas = () => classesPersonagem().filter(o => o.c.magic);
  const classeMag = () => (classesMagicas()[0] || {}).c || null;
  const opc = id => !!S.opc[id];
  const faixa = () => (opc('idades') && X.faixas.find(f => f.n === S.idade)) || X.faixas[2];
  const CONV = v => v <= 7 ? -2 : v <= 9 ? -1 : v <= 11 ? 0 : v <= 13 ? 1 : v <= 15 ? 2 : v <= 17 ? 3 : 4;
  const CONV_NIMB = v => v <= 3 ? -3 : v >= 20 ? 5 : v >= 18 ? 4 : CONV(v);
  const pool = () => opc('pontosVariados') ? (S.pontos || 10) : B.POINTS;
  const AMPLA = ['Panteão (devoção ampla)', 'Arton (sem divindade)', 'Paladino do Bem (sem divindade)'];
  const devocaoAmpla = () => AMPLA.includes(S.divindade);
  const patamarIdx = n => n <= 4 ? 1 : n <= 10 ? 2 : n <= 16 ? 3 : 4;
  function baseAttr(a) {
    if (S.attrModo === 'rolagem') return S.rolMetodo === 'nimb' ? CONV_NIMB(+S.rol[a] || 0) : CONV(+S.rol[a] || 0);
    return +S.base[a] || 0;
  }
  // escolhas de raça dos livros de ameaças (herança do moreau, chassi do golem, bênçãos...)
  // armas naturais da raça lidas do texto das habilidades: [{n, dano, crit, tipo, extra, d}]
  function armasNaturais() {
    const r = raca(); if (!r) return [];
    const out = [];
    habsRaca(r).forEach(h => {
      const t = String(h.d || '');
      let m = t.match(/arma(?:s)? natura(?:l|is)[^()]{0,60}\(dano (\d+d\d+)(?: cada)?, crítico ((?:\d+\/)?x\d)[,;] ([\p{L} ]+?)\)/iu) || t.match(/\(dano (\d+d\d+)(?: cada)?, crítico ((?:\d+\/)?x\d)[,;] ([\p{L} ]+?)\)/iu);
      if (!m) { const m2 = t.match(/arma natural (\d+d\d+), ((?:\d+\/)?x\d), ([\p{L} ]+)/iu); if (m2) m = m2; }
      if (!m) return;
      const nome = String(h.n).replace(/^[^:]*:\s*/, '').trim();
      out.push({ n: nome, dano: m[1], crit: m[2], tipo: m[3].trim().toLowerCase(), extra: /gastar 1 PM para fazer um ataque corpo a corpo extra/i.test(t), d: t });
    });
    return out.filter((x, i, a) => a.findIndex(y => y.n === x.n) === i);
  }
  function racaEscolhidas(r) {
    r = r || raca(); if (!r || !r.opcoes) return [];
    return r.opcoes.flatMap(g => (S.racaOpc[g.k] || []).slice(0, g.n).map(n => g.itens.find(i => i.n === n)).filter(Boolean).map(i => ({ ...i, grupo: g.t })));
  }
  // nomes das habilidades de raça para a ficha (raças dos livros de ameaças têm o texto inteiro nos feats)
  const featsFicha = r => (['AmA', 'BdA'].includes(r.src) ? r.feats.map(f => f.split(':')[0]) : r.feats).concat(racaEscolhidas(r).map(i => `${i.grupo}: ${i.n}`));
  function freeRaca(r) { r = r || raca(); if (!r) return null; const o = racaEscolhidas(r).find(i => i.free); return o ? o.free : r.free || null; }
  function bonusRaca() {
    const r = raca(), b = Object.fromEntries(ATTR_IDS.map(a => [a, 0]));
    if (!r) return b;
    Object.entries(r.attr || {}).forEach(([a, v]) => { const d = (opc('racasAbertas') && S.racaAberta[a]) || a; b[d] += v; });
    const fr = freeRaca(r); if (fr) S.racaLivre.slice(0, fr.n).forEach(a => { if (a) b[a] += fr.v; });
    racaEscolhidas(r).forEach(i => Object.entries(i.attr || {}).forEach(([a, v]) => { b[a] += v; }));
    if (r.duende) {
      const d = S.duende;
      if (d.nat === 'Animal' && d.natAttr) b[d.natAttr] += 1;
      const t = B.DUENDE.tamanho.find(x => x.n === d.tam);
      if (t && t.attr) Object.entries(t.attr).forEach(([a, v]) => b[a] += v);
      (d.dons || []).forEach(a => { if (a) b[a] += 1; });
    }
    return b;
  }
  function complAtivas() {
    const out = [];
    if (opc('complicacoes')) S.complicacoes.forEach(n => n && out.push(n));
    if (opc('idades')) S.complIdade.forEach(n => n && out.push(n));
    return out;
  }
  const DOM_MODS = { 'Adega': { pm: 3 }, 'Quarto luxuoso': { pv: 5 }, 'Botica': { per: { Fortitude: 1 } }, 'Cadafalso': { per: { 'Intimidação': 2 } }, 'Estrada': { per: { Iniciativa: 2 } }, 'Obra de arte': { per: { Vontade: 1 } }, 'Oficina': { per: { 'Ofício': 2 } }, 'Sala do trono': { per: { Diplomacia: 2 } }, 'Torre de vigia': { per: { 'Percepção': 2 } }, 'Antro de jogatina': { per: { 'Enganação': 2 } }, 'Palco': { per: { 'Atuação': 2 } }, 'Trupe de malabaristas': { per: { Reflexos: 1 } }, 'Capela': { per: { 'Religião': 2 } }, 'Salão dos mistérios': { per: { Misticismo: 2 } }, 'Mosteiro': { pm: 3, so: 'Divina' }, 'Sala de meditação': { pm: 3, so: 'Arcana' } };
  function complMods() {
    const m = { per: {}, def: 0, pvNivel: 0, pmNivel: 0, desl: 0, pericias: 0, pv: 0, pm: 0 };
    if (opc('dominios')) {
      const c = classe(), tipo = c && c.magic ? (c.magic.tipo.startsWith('Arcana') ? 'Arcana' : 'Divina') : '';
      S.dominio.construcoes.forEach(n => { const x = DOM_MODS[n]; if (!x || (x.so && x.so !== tipo && !(c && c.magic && /Universal|ambas/i.test(c.magic.tipo)))) return; Object.entries(x.per || {}).forEach(([k, v]) => { m.per[k] = (m.per[k] || 0) + v; }); m.pv += x.pv || 0; m.pm += x.pm || 0; });
      if (S.dominio.mistico) m.pm += Math.pow(+S.dominio.nivel || 1, 2);
    }
    complAtivas().forEach(n => {
      const x = X.complMods[n]; if (!x) return;
      Object.entries(x.per || {}).forEach(([k, v]) => { m.per[k] = (m.per[k] || 0) + v; });
      ['def', 'pvNivel', 'pmNivel', 'desl', 'pericias'].forEach(k => { m[k] += x[k] || 0; });
    });
    return m;
  }
  const ajuste = (k, sub) => sub ? (+((S.ajustes[k] || {})[sub]) || 0) : (+S.ajustes[k] || 0);
  function slotsAtivos() { // slots com nível <= nível atual (+ poderes ganhos por raça/origem/distinção/classe)
    const conc = new Map(slotsConcedidos().map(s => [s.k, s.lvl]));
    const lv = k => conc.has(k) ? conc.get(k) : nivelSlot(k);
    const out = Object.entries(S.slots).filter(([k, v]) => v && v.n && (!/^x[rodvp]\|/.test(k) || conc.has(k)) && lv(k) <= S.nivel).map(([k, v]) => ({ k, ...v, lvl: lv(k) }));
    poderesGanhos().forEach(c => out.push({ k: c.k, n: c.fixo, id: c.id, lvl: c.lvl, ganho: true, fonteGanho: c.fonte + ' · ' + c.nome }));
    return out;
  }
  function poderDoSlot(sl) {
    if (!sl) return null;
    if (sl.id) { const porId = POWERS.find(p => p.id === sl.id); if (porId) return porId; }
    const clsSlot = sl.cls || (sl.k && /^c\d+/.test(sl.k) ? classeDoNivel(nivelSlot(sl.k)) : '');
    return POWERS.find(p => p.n === sl.n && (!sl.tipo || p.tipo === sl.tipo) && (!clsSlot || p.tipo !== 'Classe' || p.cls === clsSlot || p.cls === '*') && (!sl.src || p.src === sl.src)) || POWERS.find(p => p.n === sl.n && (!sl.tipo || p.tipo === sl.tipo)) || null;
  }
  const temPoder = (nome, cls) => slotsAtivos().some(sl => { const p = poderDoSlot(sl); return p && norm(p.n) === norm(nome) && (!cls || p.cls === cls); });
  function bonusNecrologia() {
    if (S.variante !== 'Necromante') return 0;
    const n = nivelClasse(S.classe);
    return n >= 18 ? 5 : n >= 13 ? 4 : n >= 8 ? 3 : n >= 3 ? 2 : 0;
  }
  function itemAtivo(nome) { return (S.equip.itens || []).some(it => norm(it.n) === norm(nome) && it.ativo !== false); }
  function efeitosFicha() {
    const necro = bonusNecrologia(), at = atributosSemEfeitos();
    const vitalidade = temPoder('Vitalidade');
    const poderMagico = temPoder('Poder Mágico', 'Arcanista');
    const coracao = (S.origemBen || []).includes('Coração Heroico') || temPoder('Coração Heroico');
    const robe = (S.equip.itens || []).find(it => norm(it.n) === norm('Robe místico') && it.ativo !== false);
    const robeAprimorado = robe && (robe.mel || []).includes('Aprimorado');
    return {
      pv: vitalidade ? S.nivel : 0,
      pm: (S.variante === 'Necromante' ? at.INT : 0) + (poderMagico ? nivelClasse('Arcanista') : 0) + (coracao ? 3 * patamarIdx(S.nivel) : 0),
      per: { Fortitude: (vitalidade ? 2 : 0) + necro, Cura: necro, Misticismo: robeAprimorado ? 1 : 0 }, // o +1 básico do robe vem do efeito do item
      carga: itemAtivo('Mochila de aventureiro') ? 2 : 0,
      cdFortitude: temPoder('Familiar Ofídico') ? 1 : 0
    };
  }
  function atributosSemEfeitos(ate) {
    const r = bonusRaca(), a = aumentos(ate), f = faixa().attr || {}, t = {};
    const bc = bonusCaminho().attr;
    ATTR_IDS.forEach(id => t[id] = baseAttr(id) + r[id] + (f[id] || 0) + a[id] + (bc[id] || 0) + ajuste('attr', id));
    return t;
  }
  function nivelSlot(k) { const m = k.match(/^c(\d+)/); return m ? +m[1] : 1; }
  function aumentos(ate) {
    const b = Object.fromEntries(ATTR_IDS.map(a => [a, 0]));
    slotsAtivos().forEach(s => { if (s.n === 'Aumento de Atributo' && s.attr && s.lvl <= (ate == null ? 99 : ate)) b[s.attr] += 1; });
    return b;
  }
  function atributos(ate) {
    const r = bonusRaca(), a = aumentos(ate), f = faixa().attr || {}, t = {};
    const it = ate == null ? efTotais().attr : {};
    const bc = bonusCaminho().attr;
    ATTR_IDS.forEach(id => t[id] = baseAttr(id) + r[id] + (f[id] || 0) + a[id] + (bc[id] || 0) + (it[id] || 0) + ajuste('attr', id));
    return t;
  }
  function pontosGastos() { return ATTR_IDS.reduce((s, a) => s + (B.POINT_COST[String(S.base[a])] ?? (S.base[a] > 4 ? 7 + (S.base[a] - 4) * 4 : -1)), 0); }
  function periciasTreinadas() {
    const set = new Set();
    const c = classe();
    if (c) c.fixed.forEach((f, i) => { if (Array.isArray(f)) { if (S.per.fixo[i]) set.add(S.per.fixo[i]); } else set.add(f); });
    ['classe', 'int', 'raca', 'origem', 'extra'].forEach(k => (S.per[k] || []).forEach(x => x && set.add(x)));
    origemPericias().forEach(x => set.add(x));
    bonusCaminho().pericias.forEach(x => set.add(x));
    slotsAtivos().forEach(s => { if (/^Treinamento em Perícia/.test(s.n) && s.attr) set.add(s.attr); });
    return set;
  }
  function origemPericias() {
    const o = ORIGENS.find(x => x.n === S.origem);
    if (!o) return [];
    if (o.core) return S.origemBen.filter(b => SKILL_NAMES.includes(b));
    if (!o.trained) return [];
    return o.trained.split(/,\s*|\s+e\s+/).map(s => s.replace(/\s*\(.*$/, '').trim()).filter(s => SKILL_NAMES.includes(s));
  }
  function pericia(nome, attrs) {
    const sk = B.SKILLS.find(s => s.n === nome), at = attrs || atributos();
    const tr = periciasTreinadas().has(nome);
    const pen = sk.p ? penalidadeArmadura() : 0;
    const cm = complMods().per[nome] || 0, aj = ajuste('per', nome);
    const res = ['Fortitude', 'Reflexos', 'Vontade'].includes(nome) ? (faixa().resist || 0) + (itemArmadura() ? efArmadura().res : 0) + (itemEscudo() ? efEscudo().res : 0) : 0;
    const tm = nome === 'Furtividade' ? tamanho().furt : 0;
    const itx = efTotais().per[nome] || 0, ef = efeitosFicha().per[nome] || 0;
    const total = Math.floor(S.nivel / 2) + at[sk.a] + (tr ? TREINO(S.nivel) : 0) + pen + bonusPericiaRaca(nome) + cm + aj + res + tm + itx + ef;
    return { ...sk, tr, total, pen, itens: itx, outros: cm + res + tm + itx + ef + bonusPericiaRaca(nome), aj, usavel: !sk.t || tr };
  }
  // Tabela 1-21 (Livro Básico, p. 106): Furtividade/manobras e passos de dano das armas do tamanho da criatura
  const TAMANHOS = [
    { n: 'Minúsculo', furt: 5, man: -5, passos: -1, esp: '1,5m', arma: 'armas reduzidas (–1 passo de dano)' },
    { n: 'Pequeno', furt: 2, man: -2, passos: 0, esp: '1,5m', arma: '' },
    { n: 'Médio', furt: 0, man: 0, passos: 0, esp: '1,5m', arma: '' },
    { n: 'Grande', furt: -2, man: 2, passos: 1, esp: '3m', arma: 'armas aumentadas (+1 passo de dano)' },
    { n: 'Enorme', furt: -5, man: 5, passos: 1, esp: '4,5m', arma: 'armas aumentadas (+1 passo de dano)' },
    { n: 'Colossal', furt: -10, man: 10, passos: 2, esp: '9m', arma: 'armas gigantes (+2 passos de dano)' }
  ];
  function tamanhoRaca() { const r = raca(); if (r && r.duende && S.duende.tam) return S.duende.tam; const op = racaEscolhidas(r).filter(i => i.size).pop(); return (op && op.size) || (r && r.size) || 'Médio'; }
  function tamanho() { return TAMANHOS.find(t => t.n === (S.tamanho || tamanhoRaca())) || TAMANHOS[2]; }
  function bonusPericiaRaca(nome) {
    const r = raca(); if (!r) return 0;
    if (r.n === 'Sátiro' && (nome === 'Atuação' || nome === 'Fortitude')) return 2;
    if (r.n === 'Meio-Elfo' && B.SKILLS.find(s => s.n === nome).a === 'CAR') return 1;
    if (r.n === 'Elfo' && (nome === 'Misticismo' || nome === 'Percepção')) return 2;
    return 0;
  }
  function pv() {
    const c = classe(); if (!c) return 0;
    const at = atributos(), r = raca() || {};
    let t = c.pv + at.CON;
    for (let L = 2; L <= S.nivel; L++) t += (classePorNome(classeDoNivel(L)) || c).pvl + at.CON; // 1º nível de nova classe dá PV de nível subsequente
    if (r.pvBonus) t += r.pvBonus[0] + (S.nivel - 1) * r.pvBonus[1];
    if (r.pvNivel) t += r.pvNivel * S.nivel;
    if (linhagem() === 'Dracônica') t += (heranca() >= 3 ? 2 : 1) * at.CAR;
    t += complMods().pvNivel * S.nivel + complMods().pv + efTotais().pv + efeitosFicha().pv + ajuste('pv');
    return Math.max(t, 1);
  }
  function pm() {
    const c = classe(); if (!c) return 0;
    const r = raca() || {};
    let t = 0;
    for (let L = 1; L <= S.nivel; L++) t += (classePorNome(classeDoNivel(L)) || c).pm;
    if (r.pmPerLevel) t += r.pmPerLevel * S.nivel;
    if (r.pmOdd) t += Math.ceil(S.nivel / 2);
    if (devocaoAmpla()) t += 2 * patamarIdx(S.nivel);
    t += pmAtributoChave();
    if ((duploHab() || {}).n === 'Magias') t += 1;
    if (linhagem() === 'Rubra' && heranca() >= 3) t += 4 * nPoderesTormenta();
    t += (faixa().pm || 0) + complMods().pmNivel * S.nivel + complMods().pm + efTotais().pm + efeitosFicha().pm + ajuste('pm');
    return Math.max(t, 0);
  }
  // ---- itens superiores, materiais especiais e encantos
  const SUPV = () => ({ mel: [], mat: '', enc: [], magia: '', ativo: true });
  // Manopla (Livro Básico, p. 159): conta como arma para receber melhorias e encantos usados nos ataques desarmados
  // Garra feroz (Ameaças de Arton, p. 396) funciona como manopla e vale também para garras e armas naturais
  const ehManopla = x => !!x && ['manopla', 'garra feroz'].includes(norm(x.n || ''));
  const kindItem = x => ehManopla(x) ? 'manopla' : 'item';
  const manoplaAtiva = (natural) => { const i = S.equip.itens.findIndex(it => ehManopla(it) && it.ativo !== false && (!natural || norm(it.n) === 'garra feroz')); if (i < 0) return null; const it = S.equip.itens[i]; return { i, it, x: ITENS.find(y => y.n === it.n) || { n: it.n } }; };
  function supDe(kind, i) {
    const sp = S.equip.sup || (S.equip.sup = { armas: [], armadura: null, escudo: null });
    if (kind === 'arma') { sp.armas = sp.armas || []; return sp.armas[i] || (sp.armas[i] = SUPV()); }
    if (kind === 'item' || kind === 'manopla') { const it = S.equip.itens[i]; if (!it.mel) Object.assign(it, SUPV(), it); return it; }
    return sp[kind] || (sp[kind] = SUPV());
  }
  const supVazio = sp => !sp || (!sp.mel?.length && !sp.mat && !sp.enc?.length);
  const supCat = (kind, item) => kind === 'arma' || kind === 'manopla' || (kind === 'item' && ehManopla(item)) ? 'arma' : kind === 'escudo' ? 'escudo' : kind === 'armadura' ? 'armadura' : /Esotéricos/i.test((item || {}).cat || '') ? 'esoterico' : /Vestuário/i.test((item || {}).cat || '') ? 'vestuario' : /Ferrament/i.test((item || {}).cat || '') ? 'ferramenta' : 'item';
  const supMatKey = (kind, item) => kind === 'arma' || kind === 'manopla' ? 'arma' : kind === 'escudo' ? 'escudo' : kind === 'item' ? supCat(kind, item) : (item && item.cat === 'Armaduras Pesadas' ? 'pesada' : 'leve');
  const encLista = kind => kind === 'arma' || kind === 'manopla' ? ENC_ARMA : (kind === 'armadura' || kind === 'escudo') ? ENC_ARMD : [];
  const nMelhorias = sp => sp.mel.length + (sp.mat ? 1 : 0);
  const nEncantos = (kind, sp) => encTopo(kind, sp.enc).length; // regra da casa: todo encanto ocupa um único espaço
  function precoSup(kind, item, sp) {
    if (supVazio(sp)) return 0;
    const nm = nMelhorias(sp), ne = Math.min(3, nEncantos(kind, sp));
    let t = nm ? SUP.precos[Math.min(4, nm) - 1].preco : 0;
    if (sp.mat) { const m = SUP.materiais.find(x => x.n === sp.mat); t += (m && m.preco[supMatKey(kind, item)]) || 0; }
    if (ne) t += TM.precos[ne - 1].preco;
    return t;
  }
  const encPre = (kind, n) => { const x = encLista(kind).find(e => e.n === n); const m = x && x.d.match(/Pré-requisito: ([\wÀ-ÿ]+)/); if (!m) return null; const p = encLista(kind).find(e => norm(e.n) === norm(m[1])); return p ? p.n : null; };
  function encExpandido(kind, lista) { // inclui os pré-requisitos implícitos (recursivo)
    const out = [];
    const add = n => { if (!n || out.includes(n)) return; out.push(n); add(encPre(kind, n)); };
    (lista || []).forEach(add);
    return out;
  }
  const encTopo = (kind, lista) => (lista || []).filter(n => !lista.some(o => o !== n && encExpandido(kind, [o]).includes(n)));
  const encImplicitos = (kind, lista) => { const t = encTopo(kind, lista); return encExpandido(kind, lista).filter(n => !t.includes(n)); };
  function efeitoSup(kind, item, sp) {
    if (kind === 'manopla') kind = 'arma';
    const e = { atk: 0, dano: 0, margem: 0, mult: 0, passos: 0, critFixo: 0, tollon: false, dobra: false, def: 0, defGlobal: 0, pen: 0, res: 0, desMax: 0, dados: [], notas: [] };
    if (supVazio(sp)) return e;
    sp.mel.forEach(n => { const m = SUP.melhorias.find(x => x.n === n); if (!m) return; const md = m.mod || {};
      ['atk', 'dano', 'margem', 'mult', 'def', 'defGlobal', 'res', 'desMax', 'cd'].forEach(k => { if (md[k]) e[k] = (e[k] || 0) + md[k]; });
      if (md.pen) e.pen += n === 'Sob medida' ? -1 : md.pen;
      if (n === 'Harmonizada' && kind === 'arma') e.tollon = true;
      else if (!Object.keys(md).length) e.notas.push(`${m.n}: ${m.ef}`); });
    if (sp.mat) {
      const mt = SUP.materiais.find(x => x.n === sp.mat);
      if (mt) {
        if (kind === 'arma') {
          if (mt.n === 'Mitral') e.margem += 1;
          else if (mt.n === 'Adamante') e.passos += 1;
          else if (mt.n === 'Madeira Tollon') e.tollon = true;
          else if (mt.n === 'Gelo eterno') e.dados.push('2 frio');
          else if (mt.n === 'Matéria vermelha') e.dados.push('1d6');
          else if (mt.n === 'Cristal de Sol') e.dados.push('2 fogo');
          e.notas.push(`${mt.n}: ${mt.arma}`);
        } else {
          if (mt.n === 'Mitral') { e.pen -= 2; if (item && item.cat === 'Armaduras Pesadas') e.desMax += 2; }
          const pes = kind === 'armadura' && item && item.cat === 'Armaduras Pesadas';
          if (mt.n === 'Casco de monstro') { e.pen -= 1; if (pes) e.desMax += 1; }
          if (mt.n === 'Quitina Razza') e.def += pes ? 2 : 1;
          if (mt.n === 'Adamante') e.notas.push(`Adamante: RD ${pes ? 5 : 2}`);
          else e.notas.push(`${mt.n}: ${mt.armadura}`);
        }
      }
    }
    // encantos avançados (Magnífica, Lancinante, Guardião...) substituem o pré-requisito, que fica implícito;
    // bônus de encantos não se acumulam: vale o maior.
    const encs = encExpandido(kind, sp.enc), maxB = { atk: 0, dano: 0, def: 0 };
    const bonus = (k, v) => { maxB[k] = Math.max(maxB[k], v); };
    encs.forEach(n => {
      if (kind === 'arma') {
        if (n === 'Formidável') { bonus('atk', 2); bonus('dano', 2); }
        else if (n === 'Magnífica') { bonus('atk', 4); bonus('dano', 4); }
        else if (n === 'Energética') { bonus('atk', 4); e.notas.push('Energética: ignora 20 de RD, dano convertido em essência'); }
        else if (n === 'Ameaçadora') e.dobra = true;
        else if (['Congelante', 'Corrosiva', 'Elétrica', 'Flamejante'].includes(n)) e.dados.push('1d6 ' + { Congelante: 'frio', Corrosiva: 'ácido', 'Elétrica': 'eletr.', Flamejante: 'fogo' }[n]);
        else if (n === 'Tumular') e.dados.push('1d8 trevas');
        else if (n === 'Piedosa') e.dados.push('1d8 não letal');
        else if (n === 'Defensora') e.defGlobal += 2;
        else if (n === 'Dilacerante' && encs.includes('Lancinante')) return;
        else if (n === 'Lancinante') { e.critFixo = Math.max(e.critFixo, 10); e.notas.push('Lancinante: no crítico, +10 de dano (já somado) ou multiplica também os bônus numéricos'); }
        else if (n === 'Dilacerante') e.critFixo = Math.max(e.critFixo, 10);
        else if (n === 'Cristalina') e.dados.push('1d6 luz');
        else { const x = ENC_ARMA.find(y => y.n === n); if (x) e.notas.push(`${n}: ${x.ef}`); }
      } else {
        if (n === 'Defensor') bonus('def', 2);
        else if (n === 'Guardião') bonus('def', 4);
        else if (n === 'Protetor') e.res += 2;
        else { const x = ENC_ARMD.find(y => y.n === n); if (x) e.notas.push(`${n}: ${x.ef}`); }
      }
    });
    e.atk += maxB.atk; e.dano += maxB.dano; e.def += maxB.def;
    return e;
  }
  const nomeSup = (nome, sp, kind = 'arma') => supVazio(sp) ? nome : `${nome} (${[...(sp.mel || []), sp.mat, ...encTopo(kind, sp.enc)].filter(Boolean).map(x => x.toLowerCase()).join(', ')})`;
  const custoBaseMagia = sp => [0, 1, 3, 6, 10, 15][sp?.c] || 0;
  function nomeItemInventario(it) {
    const item = ITENS.find(y => y.n === it.n);
    const texto = [nomeSup(it.n, it, kindItem(item)) + (it.q > 1 ? ' ×' + it.q : '') + (it.ativo === false ? ' [guardado]' : '')];
    if (!item) return texto[0];
    texto.push('T$ ' + precoItem(item, it).toLocaleString('pt-BR'));
    if (it.mel?.includes('Harmonizado') && it.magia) {
      const custo = custoBaseMagia(SPELLS.find(sp => sp.n === it.magia));
      texto.push(it.magia + (custo ? ` por ${Math.max(1, custo - 1)} PM` : ' (–1 PM)') + ' se lançada com este item');
    }
    if (it.mel?.includes('Poderoso')) texto.push('+1 CD ao conjurar com este item');
    if (it.mel?.includes('Aprimorado') && norm(it.n) === 'robe mistico') texto.push('+2 em Misticismo');
    else if (item.d && supCat('item', item) === 'esoterico') texto.push(item.d);
    return texto.join(' — ');
  }
  const efArmadura = () => efeitoSup('armadura', itemArmadura(), (S.equip.sup || {}).armadura);
  const efEscudo = () => efeitoSup('escudo', itemEscudo(), (S.equip.sup || {}).escudo);
  const defArmas = () => S.equip.armas.reduce((t, n, i) => t + efeitoSup('arma', ARMAS.find(a => a.n === n), ((S.equip.sup || {}).armas || [])[i]).defGlobal, 0) + ((m => m ? efeitoSup('manopla', m.x, m.it).defGlobal : 0)(manoplaAtiva()));
  const itemArmadura = () => ARMADURAS.find(a => a.n === S.equip.armadura);
  const itemEscudo = () => ARMADURAS.find(a => a.n === S.equip.escudo);
  // ajustes manuais da armadura/escudo (melhorias, materiais ou itens combinados com o mestre)
  const ajItem = kind => ((S.equip.ajArm || {})[kind]) || {};
  // itens mágicos que dão Defesa: lê o texto ("recebe +2 de Defesa"); o valor pode ser corrigido na lista
  function defMagicoTexto(n) {
    const x = MAGICOS.find(y => y.n === n); if (!x) return 0;
    const fr = (String(x.d || '').match(/[^.]*(?:recebe|fornece) \+(\d+) (?:na|de) Defesa[^.]*\./) || [])[0];
    if (!fr || /\b(quando|se |enquanto|contra|devoto|durante|por 1 rodada)/i.test(fr)) return 0;
    if (/não com armaduras/i.test(fr) && itemArmadura()) return 0; // braceletes: não acumulam com armadura
    return +fr.match(/\+(\d+) (?:na|de) Defesa/)[1];
  }
  const defMagico = n => { const v = (S.equip.defMag || {})[n]; return v === undefined || v === '' ? defMagicoTexto(n) : +v || 0; };
  const defItensMagicos = () => S.equip.magicos.reduce((t, n) => t + defMagico(n), 0);
  // ------------------------------------------------------------------ efeitos de itens, comidas e outros
  // Lê o texto de um item e devolve os bônus que ele dá. Só pega frases incondicionais
  // ("você recebe +2 em Fortitude"); bônus com "quando", "para", "contra" etc. ficam de fora
  // e podem ser preenchidos à mão no editor do item.
  const TIPOS_DANO = ['ácido', 'corte', 'eletricidade', 'essência', 'fogo', 'frio', 'impacto', 'luz', 'perfuração', 'psíquico', 'trevas'];
  const ATTR_NOMES = { 'Força': 'FOR', 'Destreza': 'DES', 'Constituição': 'CON', 'Inteligência': 'INT', 'Sabedoria': 'SAB', 'Carisma': 'CAR' };
  const EFX_VAZIO = () => ({ atk: 0, atkCC: 0, atkDist: 0, atkDes: 0, dano: 0, danoCC: 0, danoDist: 0, danoDes: 0, def: 0, pv: 0, pvTemp: 0, pm: 0, pmTemp: 0, desl: 0, carga: 0, attr: {}, per: {}, rd: {}, imun: [], resist: {}, dados: [], dadosCC: [], dadosDist: [], notas: [] });
  const nEf = s => +String(s).replace(',', '.').replace(/[–−]/, '-') || 0;
  const RES3 = ['Fortitude', 'Reflexos', 'Vontade'];
  function listaNomes(s) { return String(s).split(/,\s*|\s+e\s+/).map(x => x.trim()).filter(Boolean); }
  // a versão pública resume os textos ("Recebe…", "+2 em dano"): devolve a forma do livro antes de ler os ganhos
  function desresume(t) {
    return String(t || '').replace(/\b[Aa]ção (padrão|de movimento|completa|livre) \+ (\d+) PM: /g, 'você pode gastar uma ação $1 e $2 PM para ').replace(/(^|\s)\+?(\d+) PM: /g, '$1você pode gastar $2 PM para ').replace(/\b1×\/(rodada|cena|dia|aventura|turno)/g, 'uma vez por $1')
      .replace(/(^|[.!?:]["”»)]*\s+)(Recebe|Pode|Aprende|Ganha)\b/g, (m, a, v) => a + 'Você ' + v.toLowerCase())
      .replace(/, (aprende|recebe|ganha)\b/g, ', você $1').replace(/(^|[.!?:]["”»)]*\s+)É treinad/g, '$1Você é treinad').replace(/(^|[.!?:]["”»)]*\s+)Torna-se\b/g, '$1Você se torna')
      .replace(/\bem ataque e dano\b/g, 'em testes de ataque e rolagens de dano').replace(/\bem ataque\b/g, 'em testes de ataque')
      .replace(/\bem dano\b/g, 'em rolagens de dano').replace(/\bno dano\b/g, 'na rolagem de dano');
  }
  function lerEfeitos(texto, solto) {
    const e = EFX_VAZIO();
    const frases = desresume(texto).replace(/\s*\((?:somente|apenas) após (?:um|1) dia de (?:uso|posse)\)/gi, '').replace(/\s*\(cumulativ[^)]*\)/gi, '').split(/(?<=[.;])\s+|\s*\|\s*/);
    const per = (n, v) => { if (SKILL_NAMES.includes(n)) e.per[n] = (e.per[n] || 0) + v; };
    frases.forEach(f0 => {
      let f = f0.replace(/^\s*Se (?:você )?(?:estiver )?(?:vestindo|usando|empunhando|ostentando|for vestid[oa])[^,]*,\s*/i, '').replace(/^\s*(?:Entretanto|Além disso|Contudo),\s*/i, '');
      // condicionais e efeitos sobre outras coisas (magias, aliados, montaria...) não entram na conta automática
      if (!solto && /\b(quando|caso|enquanto|gastar|gasta|uma vez|por rodada|contra|nessas|se (?:você )?(?:for|possuir|tiver|passar|fizer|já)|criaturas|capangas|montaria|aliad|engenhoca|magias?\b|CD|limite|bônus (?:fornecido|que)|aumenta(?:m)? o bônus|para (?!o fim)|com (?!armas|ataques)|baseadas|a sua escolha|um teste|seu próximo|1d\d|recuperação|custo|Inspiração|por dado|sem este|não sofre)/i.test(f)) return;
      let m;
      // ataque e dano
      if ((m = f.match(/\+(\d+) em (?:testes de )?ata(?:que|ques)(?: e (?:em )?rolagens de dano)?( (?:com armas )?corpo a corpo| (?:com armas de ataque )?à distância| com ataques desarmados)?/i))) {
        const amb = /e (?:em )?rolagens de dano/i.test(m[0]), q = m[2] || '', k = /corpo/.test(q) ? 'CC' : /distância/.test(q) ? 'Dist' : /desarmados/.test(q) ? 'Des' : '';
        e['atk' + k] += +m[1]; if (amb) e['dano' + k] += +m[1];
      } else if ((m = f.match(/\+(\d+) (?:em|nas) rolagens de dano( (?:com armas )?corpo a corpo| (?:com armas de ataque )?à distância| com ataques desarmados)?/i))) {
        const q = m[2] || ''; e['dano' + (/corpo/.test(q) ? 'CC' : /desarmados/.test(q) ? 'Des' : /distância/.test(q) ? 'Dist' : '')] += +m[1];
      }
      if ((m = f.match(/[–−-](\d+) em testes de ataque/i)) && !/anula/i.test(f)) e.atk -= +m[1];
      // Defesa
      if ((m = f.match(/\+(\d+) (?:na|de|em) Defesa/i))) e.def += +m[1];
      // PV / PM
      if ((m = f.match(/\+?(\d+) PV temporários/i))) e.pvTemp += +m[1];
      else if ((m = f.match(/\+(\d+) PV\b/i))) e.pv += +m[1];
      if ((m = f.match(/\+?(\d+) PM temporários/i))) e.pmTemp += +m[1];
      else if ((m = f.match(/\+(\d+) (?:PM|pontos? de mana)\b/i))) e.pm += +m[1];
      // atributos
      if ((m = f.match(/\+(\d+) (?:em|de) (Força|Destreza|Constituição|Inteligência|Sabedoria|Carisma)\b/))) e.attr[ATTR_NOMES[m[2]]] = (e.attr[ATTR_NOMES[m[2]]] || 0) + +m[1];
      // perícias e testes de resistência
      if ((m = f.match(/\+(\d+) em testes de resistência/i))) RES3.forEach(n => per(n, +m[1]));
      const reP = /([+–−-])(\d+) (?:em|nos|nas) (?:testes de )?((?:[A-ZÁÉÍÓÚ][\wà-ú]+(?: \([^)]*\))?)(?:(?:, | e )[A-ZÁÉÍÓÚ][\wà-ú]+)*)/g;
      while ((m = reP.exec(f))) { const v = (m[1] === '+' ? 1 : -1) * +m[2]; listaNomes(m[3]).forEach(n => per(n.replace(/\s*\(.*$/, ''), v)); }
      // deslocamento
      if ((m = f.match(/([+–−-])(\d+(?:,\d)?)m (?:em|no) (?:seu )?deslocamento/i))) e.desl += (m[1] === '+' ? 1 : -1) * nEf(m[2]);
      // redução de dano
      if ((m = f.match(/redução de dano (\d+)(?:\s*\/\s*([\wà-ú]+))?/i))) e.rd[m[2] ? 'dano/' + m[2] : 'dano'] = Math.max(e.rd[m[2] ? 'dano/' + m[2] : 'dano'] || 0, +m[1]);
      const reR = /redução (?:a|de) ((?:[a-zà-ú]+)(?:(?:, | e )[a-zà-ú]+)*) (\d+)/gi;
      while ((m = reR.exec(f))) listaNomes(m[1]).forEach(t => { if (TIPOS_DANO.includes(t.toLowerCase())) e.rd[t.toLowerCase()] = Math.max(e.rd[t.toLowerCase()] || 0, +m[2]); });
      // resistências (bônus em testes contra um tipo de efeito) e imunidades
      const reRes = /resist[eê]ncia a ((?:[a-zà-ú ]+?)(?:(?:, | e )[a-zà-ú ]+?)*) \+(\d+)/gi;
      while ((m = reRes.exec(f))) listaNomes(m[1]).forEach(t => { e.resist[t] = Math.max(e.resist[t] || 0, +m[2]); });
      if ((m = f.match(/(?:imune|imunidade) a ([^.;(]+)/i))) listaNomes(m[1].split(/,\s*(?:se|e|mas|desde)\b/)[0].replace(/-\s+/g, '').replace(/\s+e$/, '').replace(/\s*(mundan[ao]s|mágic[ao]s)( ou (mundan[ao]s|mágic[ao]s))?/g, '').replace(/^(efeitos|magias) de /, '')).forEach(t => { if (!e.imun.includes(t)) e.imun.push(t); });
    });
    // "Barba queimada: fornece redução de dano 2" e "Torta de maçã: Resistência a veneno +5" (benefícios curtos)
    return e;
  }
  const EFX_DADOS = ['dados', 'dadosCC', 'dadosDist'];
  // "1d6 fogo, 1d4" → ['1d6 fogo', '1d4'] (só termos com dado ou número)
  const lerDados = txt => String(txt || '').split(/[,;]\s*|\s+\+\s+/).map(x => x.trim().replace(/^\+/, '')).filter(x => /^\d*d\d+\b|^\d+\s+[a-zà-ú]/i.test(x));
  const efxVazio = e => !e || (!['atk', 'atkCC', 'atkDist', 'atkDes', 'dano', 'danoCC', 'danoDist', 'danoDes', 'def', 'pv', 'pvTemp', 'pm', 'pmTemp', 'desl'].some(k => e[k]) && !Object.keys(e.attr).length && !Object.keys(e.per).length && !Object.keys(e.rd).length && !e.imun.length && !Object.keys(e.resist).length && !EFX_DADOS.some(k => (e[k] || []).length) && !(e.notas || []).length);
  // efeitos que dependem da ficha (não dá para ler só do texto)
  const EFX_ESP = {
    'Rondel': e => { if (!itemArmadura()) return EFX_VAZIO(); e.def = 1; e.atk = proficiencias().has('pesadas') ? 0 : -2; return e; },
    'Elmo leve': e => { if (proficiencias().has('pesadas')) e.per = {}; return e; },
    'Elmo pesado': e => { if (proficiencias().has('pesadas')) e.per = {}; return e; },
    'Condecoração militar': e => { e.pvTemp = 3 * patamarIdx(S.nivel); return e; },
    'Patuá': e => { if (S.divindade && !/sem divindade/.test(S.divindade)) { e.rd['dano/mundano'] = 2; e.resist.magia = 1; } return e; },
    // +1 em testes de resistência para o devoto do deus do símbolo (Livro Básico, p. 159)
    'Símbolo sagrado': e => { if (!S.divindade || /sem divindade/.test(S.divindade)) return EFX_VAZIO(); ['Fortitude', 'Reflexos', 'Vontade'].forEach(k => { e.per[k] = Math.max(e.per[k] || 0, 1); }); return e; },
    // itens mágicos cujo bônus fixo divide frase com outra coisa (magia que o item lança, cura, deslocamento…)
    'Couraça do guardião celeste': e => { e.attr.CAR = Math.max(e.attr.CAR || 0, 1); return e; },
    'Escudo da natureza viva': e => { e.per['Fortitude'] = Math.max(e.per['Fortitude'] || 0, 2); return e; },
    'Escudo da ira vulcânica': e => { e.rd.fogo = Math.max(e.rd.fogo || 0, 10); return e; },
    'Colar das bolas de fogo': e => { e.rd.fogo = Math.max(e.rd.fogo || 0, 10); return e; },
    'Anel do escudo mental': e => { if (!e.imun.includes('magias de adivinhação')) e.imun.push('magias de adivinhação'); return e; },
    'Cinturão do trobo': e => { e.carga = Math.max(e.carga || 0, 5); return e; },
    // itens litúrgicos: o efeito fixo vale para o devoto do deus do item
    'Alabarda da Coragem': e => { if (S.divindade === 'Lin-Wu') e.per['Iniciativa'] = Math.max(e.per['Iniciativa'] || 0, 5); return e; },
    'Pira Póstera': e => { if (S.divindade === 'Thyatis') e.attr.SAB = Math.max(e.attr.SAB || 0, 1); return e; },
    'Varinha da Generosidade': e => { if (S.divindade === 'Wynna') e.rd.dano = Math.max(e.rd.dano || 0, 5); return e; },
    'Apito de caça': e => { e.per['Adestramento'] = Math.max(e.per['Adestramento'] || 0, 1); return e; },
    'Anel eclesiástico': e => { if (!nivelClasse('Clérigo') && !nivelClasse('Frade')) return EFX_VAZIO(); e.per['Diplomacia'] = 1; e.per['Intimidação'] = 1; return e; },
    'Rufo': e => { if (!S.equip.itens.some(it => norm(it.n) === 'traje da corte' && it.ativo !== false)) return EFX_VAZIO(); e.per['Diplomacia'] = 1; return e; },
    'Casaco longo': e => { e.per = {}; e.resist.frio = 5; return e; },
    // Ameaças de Arton (itens gerais, p. 396-398)
    'Algravia': e => { e.per = {}; B.SKILLS.filter(k => k.a === 'CAR').forEach(k => { e.per[k.n] = 1; }); return e; },
    'Cozido de serpe': e => { e.per = {}; B.SKILLS.forEach(k => { e.per[k.n] = 1; }); return e; },
    'Omelete monstruosa': e => { e.per = {}; e.dano = 2; B.SKILLS.filter(k => k.a === 'SAB').forEach(k => { e.per[k.n] = -2; }); e.notas = ['com ovos de dragão: +5 dano e –5 em perícias de Sabedoria']; return e; },
    'Sashimi de kraken': e => { e.per = { 'Diplomacia': 2 }; e.pmTemp = 5; return e; },
    'Traje selako': e => { e.per = {}; e.notas = ['+2 em Atletismo para nadar', '+3m de deslocamento de natação']; return e; },
    'Gorlogg ensopado': e => { e.notas = [`na próxima noite de sono, recupera +${S.nivel} PV e PM`]; return e; },
    'Manto pesado': e => { e.imun = ['ofuscado']; e.notas = ['não é considerado sob luz solar']; return e; },
    'Manto do mantor': e => { e.notas = ['camuflagem total na escuridão completa']; return e; }
  };
  // texto de habilidade ou magia ligado pelo jogador: leitura mais solta (sem filtrar condições) + dados de dano
  function lerEfeitosHab(d) {
    const t = String(d || '').split(/\s(?=\+\d+ PM:)|Aprimoramentos?:/)[0];
    const e = lerEfeitos(t, true), o = lerHabilidade(t);
    if (o.atk && !e.atk && !e.atkCC && !e.atkDist) e.atk = +o.atk;
    if (o.dano) { if (/d/.test(o.dano)) e.dados.push(String(o.dano)); else if (!e.dano && !e.danoCC && !e.danoDist) e.dano = +o.dano; }
    return e;
  }
  // ---- parceiros: tipos do Livro Básico (p. 260-262); nv 0 iniciante, 1 veterano, 2 mestre
  const NV_PARC = ['iniciante', 'veterano', 'mestre'];
  const pf = (o) => Object.assign(EFX_VAZIO(), o);
  const mudaDesl = v => Math.max(0, v - deslBase());
  const PARCEIROS = [
    { n: 'Adepto', d: 'Conjurador que ajuda a lançar magias.', f: nv => pf({ notas: [['magias de 1º círculo custam –1 PM', 'magias de 1º e 2º círculos custam –1 PM', 'magias de 1º e 2º círculos custam –1 PM (acumula com outras reduções)'][nv]] }) },
    { n: 'Ajudante', d: 'Bardo, nobre ou sábio que encoraja.', per: nv => nv ? 3 : 2, f: (nv, x) => pf({ per: Object.fromEntries((x.per || []).filter(Boolean).slice(0, nv ? 3 : 2).map(k => [k, nv === 2 ? 4 : 2])) }) },
    { n: 'Assassino', d: 'Ladino ou outro tipo furtivo e letal.', f: nv => pf({ notas: [`Ataque Furtivo +${nv === 2 ? 2 : 1}d6 (acumula com o seu)`].concat(nv ? ['bônus de flanquear contra um inimigo por rodada'] : []) }) },
    { n: 'Atirador', d: 'Arqueiro, besteiro ou combatente à distância.', f: nv => pf({ dadosDist: [['1d6', '1d10', '2d8'][nv]], notas: ['dano extra 1× por rodada'] }) },
    { n: 'Combatente', d: 'Bucaneiro, guerreiro, paladino ou animal de caça.', f: nv => pf({ atk: [2, 3, 4][nv], notas: nv === 2 ? ['1× por rodada, 5 PM: um ataque extra'] : [] }) },
    { n: 'Destruidor', d: 'Arcanista ou inventor.', elem: true, f: (nv, x) => pf({ notas: [`ação livre, 1×/rodada: 1 PM = 2d6 ${x.elem || 'fogo'}` + (nv ? ', 2 PM = 4d6' : '') + (nv === 2 ? ', 4 PM = 6d6 em área de 6m (alcance médio)' : '') + ' (alcance curto)'] }) },
    { n: 'Fortão', d: 'Bárbaro, lutador ou outro que bate primeiro.', f: nv => pf({ dadosCC: [['1d8', '1d12', '3d6'][nv]], notas: ['dano extra 1× por rodada'] }) },
    { n: 'Guardião', d: 'Cavaleiro, cão de guarda ou protetor.', f: nv => pf({ def: [2, 3, 4][nv], per: nv === 2 ? { Fortitude: 2, Reflexos: 2, Vontade: 2 } : {} }) },
    { n: 'Magivocador', d: 'Conjurador de magias ofensivas.', f: nv => pf({ notas: [['dano das magias +1 dado do mesmo tipo', 'dano das magias +1 dado e CD +1', 'dano das magias +2 dados e CD +2'][nv]] }) },
    { n: 'Médico', d: 'Clérigo, druida, herbalista ou curandeiro.', f: nv => pf({ notas: ['1×/rodada, 1 PM: cura 1d8+1 de criatura adjacente'].concat(nv ? ['3 PM: cura 3d8+3 ou remove uma condição prejudicial'] : [], nv === 2 ? ['5 PM: cura 6d8+6'] : []) }) },
    { n: 'Perseguidor', d: 'Caçador ou farejador.', f: nv => pf({ per: { 'Percepção': 2, 'Sobrevivência': 2 }, notas: nv ? [nv === 2 ? 'Sentidos Aguçados e Percepção às Cegas' : 'Sentidos Aguçados'] : [] }) },
    { n: 'Vigilante', d: 'Vigia ou animal de guarda.', f: nv => pf({ per: { 'Percepção': 2, 'Iniciativa': 2 }, notas: nv ? [nv === 2 ? 'Esquiva Sobrenatural e Olhos nas Costas' : 'Esquiva Sobrenatural'] : [] }) },
    { n: 'Cavalo', mont: 'Grande', d: 'Montaria mais comum (vale também para pôneis).', f: nv => pf({ desl: mudaDesl(nv ? 15 : 12), atkCC: nv ? 2 : 0, notas: ['montaria: +' + (nv === 2 ? 2 : 1) + ' ação de movimento por turno (só deslocar)'] }) },
    { n: 'Cão de caça', mont: 'Médio ou Pequeno', d: 'Montaria de personagens Pequenos ou Minúsculos.', f: nv => pf({ desl: mudaDesl(nv ? 12 : 9), def: nv ? 2 : 0, notas: ['montaria: faro e +1 ação de movimento por turno (só deslocar)'].concat(nv === 2 ? ['1×/rodada, ao acertar corpo a corpo: derrubar como ação livre'] : []) }) },
    { n: 'Lobo-das-cavernas', mont: 'Grande', d: 'Montaria de goblinoides e aventureiros selvagens.', f: nv => pf({ desl: mudaDesl(nv ? 15 : 12), dadosCC: nv ? ['1d8'] : [], notas: ['montaria: +1 ação de movimento por turno (só deslocar)'].concat(nv ? ['dano extra 1× por rodada'] : [], nv === 2 ? ['1×/rodada, ao acertar corpo a corpo: derrubar como ação livre'] : []) }) },
    { n: 'Grifo', mont: 'Grande', d: 'Fera majestosa; filhote não serve de montaria.', f: nv => pf({ dadosCC: ['1d8'], notas: ['dano extra 1× por rodada'].concat(nv ? ['montaria: voo 18m'] : ['filhote: não pode ser montado'], nv === 2 ? ['+1 ação de movimento por turno (só deslocar)'] : []) }) },
    { n: 'Gorlogg', mont: 'Grande', d: 'Besta primitiva dos mais selvagens.', f: nv => pf({ desl: mudaDesl(nv === 2 ? 15 : 12), dadosCC: [['1d6', '1d10', '2d8'][nv]], notas: ['montaria; dano extra 1× por rodada'] }) },
    { n: 'Trobo', mont: 'Grande', d: 'Animal de carga e tração.', f: nv => { const r = [1, 2, 5][nv]; return pf({ desl: mudaDesl(nv ? 12 : 9), per: { Fortitude: r, Reflexos: r, Vontade: r }, notas: ['montaria: +1 ação de movimento por turno (só deslocar)'] }); } }
  ];
  // Besta de carga (novo tipo, Ameaças de Arton) e parceiros especiais / montarias das Tabelas A-2
  if (AM.bestaDeCarga) PARCEIROS.push({ n: 'Besta de carga', src: 'AmA', d: AM.bestaDeCarga.d + ' (Ameaças de Arton, p. ' + AM.bestaDeCarga.p + ')', f: nv => pf({ carga: AM.bestaDeCarga.esp[nv], notas: [`carrega ${AM.bestaDeCarga.esp[nv]} espaços de itens`] }) });
  function parcEsp(o, nv) {
    if (!o.d) return pf({ notas: [`benefícios na descrição da criatura (${FONTES[o.src]}, p. ${o.p})`] });
    const nivs = o.d.split(/\s*(?:Veterano|Mestre):\s*/).map(t => t.replace(/^Iniciante:\s*/, '').trim()), ate = nivs.slice(0, nv + 1).join(' ');
    const e = pf({ notas: nivs.slice(0, nv + 1).map((t, k) => (k ? NV_PARC[k] + ': ' : '') + t) });
    let m, ds = [...ate.matchAll(/deslocamento (?:muda para|é) (\d+)m/g)].pop(); if (ds && /[Mm]ontaria/.test(o.tipo)) e.desl = mudaDesl(+ds[1]);
    const dd = [...ate.matchAll(/\+(\d+d\d+) (?:em (?:uma )?rolage(?:m|ns) de dano corpo a corpo|nas? rolage(?:m|ns) de dano corpo a corpo)|bônus (?:em|nas) rolage(?:m|ns) de dano(?: corpo a corpo)? muda para \+(\d+d\d+)/g)].pop();
    if (dd) e.dadosCC = [dd[1] || dd[2]];
    if ((m = [...ate.matchAll(/\+(\d) na Defesa|bônus na Defesa muda para \+(\d)/g)].pop()) && !/quando|enquanto/i.test(ate.split(m[0])[0].split('.').pop())) e.def = +(m[1] || m[2]);
    return e;
  }
  (AM.parceirosEsp || []).filter(o => !PARCEIROS.some(y => y.n === o.n)).forEach(o => { const mt = (o.tipo.match(/[Mm]ontaria \(([^)]+)\)/) || [])[1];
    PARCEIROS.push({ n: o.n, src: o.src, esp: true, mont: mt && !/^Especial|^Besta/.test(o.tipo) ? mt : '', d: `${o.tipo}${o.req ? ' — ' + o.req : ''} · ${FONTES[o.src]}, p. ${o.p}.`, f: nv => parcEsp(o, nv) }); });
  const parceiroNome = (x, i) => (x.nome || x.tipo) + ((S.parceiros || []).filter((y, j) => j < i && (y.nome || y.tipo) === (x.nome || x.tipo)).length ? ' ' + (i + 1) : '');
  const limiteParceiros = () => S.nivel >= 17 ? 3 : S.nivel >= 5 ? 2 : 1;
  const efxChave = (tipo, n) => tipo + '|' + n;
  const ARMD_EF = {
    'Armadura acolchoada': () => ({ per: { Fortitude: 2 } }),
    'Cota de moedas': () => ({ per: { Diplomacia: 2 } }),
    'Armadura de folhas': () => ({ pm: periciasTreinadas().has('Sobrevivência') ? 2 : 0, notas: periciasTreinadas().has('Sobrevivência') ? [] : ['+2 PM se treinado em Sobrevivência'] }),
    'Armadura de ossos': () => ({ per: { 'Intimidação': 1 }, notas: ['+1 na CD de seus efeitos de medo'] }),
    'Veste de teia de aranha': () => ({ per: { Furtividade: 5 }, notas: ['não aceita material especial'] }),
    'Armadura de quitina': () => ({ notas: ['armadura pesada que não reduz o deslocamento'] }),
    'Escudo de couro': () => ({ notas: ['+2 na Defesa contra ataques à distância', 'não pode ser usado como arma'] }),
    'Colete fora da lei': () => ({ notas: ['+2 na Defesa contra armas de disparo'] })
  };
  const efxEstado = k => ((S.equip.efx || {})[k]) || {};
  // fontes de efeito: itens gerais, itens mágicos, prato da culinária e efeitos manuais
  // ganhos numéricos fixos de raça, origem e distinção ("recebe +2 em…", "+1 na Defesa", "+3 PM"…)
  // null = ignorar (já calculado em outro lugar ou texto que o leitor interpretaria errado); cond = depende de situação
  const EFX_AUTO = {
    'R:Elfo|Sangue Mágico': null, 'R:Elfo|Sentidos Élficos': null, 'R:Meio-Elfo|Sangue Élfico': null, 'R:Sátiro|Festeiro Feérico': null,
    'R:Minotauro|Couro Rígido': null, 'R:Trog anão|Quase Anão': null, 'R:Trog|Mau Cheiro': null, 'R:Trog anão|Mau Cheiro': null, 'R:Vampiro|Perda da Humanidade': null,
    'R:Anão|Conhecimento das Rochas': { cond: 'no subterrâneo' }, 'R:Orc|Habitante das Cavernas': { cond: 'no subterrâneo' }, 'R:Meio-Orc|Criatura das Profundezas': { cond: 'no subterrâneo' },
    'R:Trog|Reptiliano': { f: () => ({ def: 1 }), nota: '+5 em Furtividade só sem armadura ou roupas pesadas (some na mão)' },
    'R:Golem|Chassi': { f: () => ({ def: 2 }), nota: 'penalidade de armadura –2' }, 'R:Yidishan|Peças Metálicas': { f: () => ({ def: 2 }), nota: 'penalidade de armadura –2' },
    'R:Orc|Vigor Brutal': { f: at => ({ per: { Fortitude: 2 }, pv: at.FOR || 0 }), nota: 'Força somada aos PV' },
    'O:Criado pelas Voracis': { f: () => ({ def: 2, desl: 3, per: { 'Sobrevivência': 2 } }) },
    'O:Insurgente Tapistano': { f: () => ({ per: { Fortitude: 1, Reflexos: 1, Vontade: 1 }, pv: 3 + Math.max(0, S.nivel - 1) }) },
    'O:Recruta da Fênix': { f: () => ({ pv: S.nivel, rd: { fogo: 5 } }) },
    'O:Padeiro': { f: () => ({ dano: 1 }), cond: 'com armas de impacto' }, 'O:Moreania': null,
    'O:Selvagem Sanguinário': { f: () => ({ dano: 1, rd: { dano: 1 } }), cond: 'semPesada' },
    'O:Guardião Glacial': { f: () => ({ rd: { frio: 5 } }) },
    'R:Hobgoblin|Metalurgia Hobgoblin': { f: () => ({ per: { 'Ofício': 2 } }), nota: 'em Ofício (armeiro)' }, 'R:Salamandra|Calor Natural': { f: () => ({ per: { 'Ofício': 2 } }), nota: 'em Ofício (ferreiro)' },
    'R:Meio-Orc|Sangue Orc': { f: () => lerEfeitos('Você recebe +1 em rolagens de dano com armas corpo a corpo e de arremesso.') },
    'O:Anão de Armas': { cond: 'com armas tradicionais anãs' }, 'O:Desertor da Supremacia': { cond: 'com espada bastarda e escudo pesado' },
    'O:Legionário': { f: () => ({ def: 1 }), cond: 'com gládio e escudo pesado', nota: 'também +1 na margem de ameaça' }, 'O:Irmão sem Esporas': null,
    'O:Nobre Zakharoviano': { f: () => ({ pm: 2 * (S.nivel >= 17 ? 4 : S.nivel >= 11 ? 3 : S.nivel >= 5 ? 2 : 1) }), nota: 'enquanto tiver a arma superior da origem' },
    'O:Tocado pelo Indomável': { cond: 'com armas naturais e ataques desarmados' },
    'D:Amazona': { cond: 'semPesada' }, 'D:Pacificador': { f: () => ({ atk: 1, dano: 1 }), cond: 'com ataques não letais' },
    'D:Forjador Litúrgico': { f: () => ({ per: { 'Ofício': 2 } }), nota: '+2 de dano só com armas que você fabricou' },
  };
  // nível de classe em que o personagem tem uma habilidade (0 se não tem): tabela da variante, do Livro Básico ou do suplemento
  const nivelHab = nome => (habClasseInfo(nome) || {}).niv || 0;
  function habClasseInfo(nome) {
    const alvo = norm(nome);
    for (const { c, niv } of classesPersonagem()) {
      const tv = c.n === S.classe ? variante() : null, tb = tv || (T.classes[c.n] ? { levels: T.classes[c.n].table } : TABELAS[c.table]);
      if (!tb || !tb.levels) continue;
      for (let i = 1; i <= niv; i++) if (String(tb.levels[i] || '').split(/,\s*(?![^()]*\))/).some(x => norm(x.replace(/\s*[+(].*$/, '').replace(/\s+\d+$/, '').trim()) === alvo)) return { niv, cls: c.n };
    }
    return null;
  }
  // ---- escolhas feitas por habilidades de classe (Caminho do Cavaleiro, Bênção da Justiça, Escola de Duelo, Lorde…)
  const textoHabClasse = (cls, nome) => {
    const tv = cls === S.classe ? variante() : null;
    if (tv && tv.abil) { const k = Object.keys(tv.abil).find(x => norm(x) === norm(nome)); if (k) return tv.abil[k]; }
    const hc = (T.classes[cls] || {}).hab || {}; const k = Object.keys(hc).find(x => norm(x) === norm(nome)); if (k) return hc[k].t || '';
    const tb = TABELAS[(classePorNome(cls) || {}).table]; if (tb && tb.abil) { const k2 = Object.keys(tb.abil).find(x => norm(x) === norm(nome)); if (k2) return tb.abil[k2]; }
    return '';
  };
  // opções lidas do texto: "escolha entre A e B" ou os marcadores "• Nome."
  function opcoesHab(txt) {
    const t = String(txt || '').replace(/\s+/g, ' ');
    const bul = [...t.matchAll(/•\s*([^.•]{2,40}?)\./g)].map(m => m[1].trim());
    const m = t.match(/escolha entre ([^.]{2,60}?) (?:e|ou) ([^.,]{2,40})\./i);
    const ops = m ? [m[1], m[2]].map(x => x.trim().replace(/^(?:a|o)\s+/i, '')) : bul;
    return [...new Set(ops.map(x => x.charAt(0).toUpperCase() + x.slice(1)))];
  }
  const HAB_SEM_ESCOLHA = ['caminho do arcanista', 'explorador', 'magias', 'devoto fiel', 'abençoado'];
  function escolhasClasse() {
    const out = [];
    classesPersonagem().forEach(({ c }) => {
      const tv = c.n === S.classe ? variante() : null;
      const nomes = tv && tv.abil ? Object.keys(tv.abil) : Object.keys((T.classes[c.n] || {}).hab || (TABELAS[c.table] || {}).abil || {});
      nomes.forEach(n => {
        if (HAB_SEM_ESCOLHA.includes(norm(n))) return;
        const txt = textoHabClasse(c.n, n); if (!/escolha (?:entre|uma|um dos|um caminho)/i.test(txt)) return;
        const ops = opcoesHab(txt); if (ops.length < 2) return;
        const hi = habClasseInfo(n); if (!hi) return;
        out.push({ cls: c.n, n, ops, txt, v: ((S.escolhas.classeOp || {})[n]) || '' });
      });
    });
    return out;
  }
  const escolhaHab = n => { const v = (S.escolhas.classeOp || {})[n] || ''; return norm(v); };
  // texto de uma habilidade só com a opção escolhida (para as vagas de poder: Lorde → poder de guerreiro OU de nobre)
  function textoComEscolha(n, txt) {
    const v = (S.escolhas.classeOp || {})[n]; if (!v || !/•/.test(txt)) return txt;
    const partes = String(txt).split(/\s*•\s*/), ini = partes.shift();
    const sel = partes.filter(p => norm(p).startsWith(norm(v)));
    return sel.length ? ini + ' • ' + sel.join(' • ') : txt;
  }
  function painelEscolhasClasse() {
    const es = escolhasClasse(); if (!es.length) return '';
    const vas = escolhaHab('Lorde'), rei = habClasseInfo('Rei mercenário');
    const reiAttrs = vas.startsWith('caminho do soldado') ? ['FOR', 'DES', 'CON'] : vas.startsWith('caminho do governante') ? ['INT', 'SAB', 'CAR'] : [];
    const pts = ((S.escolhas.classeOp || {})['Rei mercenário:pts'] || '').split(',').filter(Boolean);
    return `<div class="painel esc-classe"><div class="faixa">${ico('estrela', 'faixa-ico')}Escolhas da classe</div>
      <p class="pequeno muted">Habilidades que pedem uma escolha. O que muda números entra sozinho na ficha (Defesa, RD, perícias, PV, ataques).</p>
      ${es.map(e => `<div class="esc-hab"><b>${esc(e.n)}</b> <span class="tag">${esc(e.cls)}</span>${e.v ? '' : ' <span class="tag aviso">escolha pendente</span>'}
        <div class="esc-ops">${e.ops.map(o => `<button class="esc-op ${norm(e.v) === norm(o) ? 'sel' : ''}" data-escc="${esc(e.n)}|${esc(o)}" aria-pressed="${norm(e.v) === norm(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
      ${rei && reiAttrs.length ? `<div class="esc-hab"><b>Rei mercenário</b> <span class="tag">3 pontos de atributo</span><div class="esc-ops">${[0, 1, 2].map(i => `<select data-escrei="${i}" aria-label="Ponto ${i + 1}"><option value="">—</option>${reiAttrs.map(a => `<option ${pts[i] === a ? 'selected' : ''}>${a}</option>`).join('')}</select>`).join('')}</div></div>` : ''}
    </div>`;
  }
  function ligaEscolhasClasse(d) {
    d.querySelectorAll('[data-escc]').forEach(b => b.onclick = () => set(() => { const [n, o] = b.dataset.escc.split('|'); S.escolhas.classeOp = S.escolhas.classeOp || {}; S.escolhas.classeOp[n] = S.escolhas.classeOp[n] === o ? '' : o; }));
    d.querySelectorAll('[data-escrei]').forEach(sel => sel.onchange = () => set(() => { S.escolhas.classeOp = S.escolhas.classeOp || {}; const pts = (S.escolhas.classeOp['Rei mercenário:pts'] || ',,').split(','); while (pts.length < 3) pts.push(''); pts[+sel.dataset.escrei] = sel.value; S.escolhas.classeOp['Rei mercenário:pts'] = pts.join(','); }));
  }
  // habilidades de classe com efeito fixo na ficha (Livro Básico e suplementos)
  const HAB_CLASSE_FX = [
    { n: 'Instinto selvagem', f: n => { const b = 1 + Math.floor((n - 3) / 6); return { dano: b, per: { 'Percepção': b, Reflexos: b } }; } },
    { n: 'Redução de dano', so: 'Bárbaro', f: n => ({ rd: { dano: Math.min(10, 2 + 2 * Math.floor((n - 5) / 3)) } }) },
    { n: 'Esquiva sagaz', semPesada: true, f: n => { const b = 1 + Math.floor((n - 3) / 4); return { def: b, per: { Reflexos: b } }; } },
    { n: 'Rastreador', f: () => ({ per: { 'Sobrevivência': 2 } }) },
    { n: 'Casca grossa', f: (n, at, pes) => ({ def: (pes ? 0 : Math.min(at.CON, S.nivel)) + Math.floor((n - 3) / 4) }), nota: (n, at, pes) => pes ? 'Constituição não soma com armadura pesada' : '' },
    { n: 'Abençoado', so: 'Paladino', f: (n, at) => ({ pm: at.CAR }) },
    { n: 'Sexto sentido', semPesada: true, f: (n, at) => ({ def: Math.min(at.SAB, S.nivel) }) },
    { n: 'Tradição oral', f: n => ({ per: { 'Misticismo': n >= 13 ? 6 : n >= 9 ? 4 : 2 } }) },
    { n: 'Olhar assustador', f: n => { const b = 1 + Math.floor((n - 3) / 6); return { per: { 'Intimidação': b, 'Intuição': b } }; } },
    { n: 'Tanga de peles', f: (n, at) => ({ def: (itemArmadura() ? 0 : at.CON) + (n >= 3 ? 1 + Math.floor((n - 3) / 4) : 0) }), nota: () => itemArmadura() ? 'Constituição só soma sem armadura' : '' },
    { n: 'Discrição divina', f: n => { const b = 1 + Math.floor((n - 3) / 6); return { per: { Furtividade: b, Fortitude: b, Reflexos: b, Vontade: b } }; } },
    { n: 'Mais alto e mais rápido', f: () => ({ desl: 3 }) },
    { n: 'Corpo ideal', f: () => ({ rd: { dano: 10 }, imun: ['cansaço', 'condições de metabolismo', 'veneno'] }) },
    // escolhas de classe
    { n: 'Caminho do cavaleiro', f: (n, at, pes) => escolhaHab('Caminho do cavaleiro') === 'bastiao' ? (pes ? { rd: { dano: 5 } } : {}) : escolhaHab('Caminho do cavaleiro') === 'montaria' ? { per: { 'Adestramento': 5, 'Cavalgar': 5 } } : {}, nota: () => escolhaHab('Caminho do cavaleiro') === 'montaria' ? 'Montaria: +5 com seu cavalo de guerra' : 'Bastião: RD 5 com armadura pesada' },
    { n: 'Escola de duelo', opcional: () => !escolaAmbidestraArmada(), f: () => escolhaHab('Escola de duelo') === 'escola ambidestra' ? { def: 2, per: { Reflexos: 2 } } : {}, nota: () => 'Escola Ambidestra: empunhando duas armas, uma leve' },
    { n: 'Visconde', f: n => escolhaHab('Lorde').startsWith('caminho do soldado') ? { pv: nivelClasse((habClasseInfo('Visconde') || {}).cls || S.classe) } : escolhaHab('Lorde').startsWith('caminho do governante') ? { attr: { INT: 1 } } : {} },
    { n: 'Marquês', f: (n, at) => escolhaHab('Lorde').startsWith('caminho do soldado') ? { rd: { dano: 5 }, def: 2 } : escolhaHab('Lorde').startsWith('caminho do governante') ? { per: { Fortitude: at.CAR, Reflexos: at.CAR, Vontade: at.CAR } } : {} },
    { n: 'Rei mercenário', f: () => { const a = {}; ((S.escolhas.classeOp || {})['Rei mercenário:pts'] || '').split(',').filter(Boolean).forEach(k => { a[k] = (a[k] || 0) + 1; }); return { attr: a }; } }
  ];
  const escolaAmbidestraArmada = () => { const ws = S.equip.armas.map(n => ARMAS.find(a => a.n === n)).filter(Boolean); return ws.length >= 2 && ws.some(w => /Leves/i.test(w.cat || '')); };
  function ganhosClasse(at, pes) {
    const out = [];
    HAB_CLASSE_FX.forEach(h => {
      const hi = habClasseInfo(h.n); if (!hi) return; const n = hi.niv;
      if (h.so && hi.cls !== h.so) return;
      const ef = Object.assign(EFX_VAZIO(), JSON.parse(JSON.stringify(h.f(n, at, pes))));
      if (efxVazio(ef)) return;
      const nota = [h.semPesada ? 'só sem armadura pesada' : '', h.nota ? h.nota(n, at, pes) : ''].filter(Boolean).join(' · ');
      out.push({ n: h.n, cat: 'Classe · ' + hi.cls, ef, padrao: !(h.semPesada && pes) && !(h.opcional && h.opcional()), nota });
    });
    return out;
  }
  function ganhosAuto() {
    const out = [], r = raca(), at = atributosSemEfeitos();
    const pesada = () => { const a = itemArmadura(); return !!a && a.cat === 'Armaduras Pesadas'; };
    const reg = (chave, n, cat, txt, deRaca) => {
      const ov = EFX_AUTO[chave]; if (ov === null) return;
      const ef = ov && ov.f ? Object.assign(EFX_VAZIO(), ov.f(at)) : lerEfeitos(txt);
      if (deRaca) { ef.rd = {}; ef.imun = []; ef.attr = {}; } // RD/imunidades raciais já entram em Defesas especiais; atributos, na etapa Atributos
      if (efxVazio(ef)) return;
      const cond = ov && ov.cond;
      out.push({ n, cat, ef, padrao: !cond || (cond === 'semPesada' && !pesada()), nota: [cond ? (cond === 'semPesada' ? 'só sem armadura pesada' : 'só ' + cond) : '', ov && ov.nota || ''].filter(Boolean).join(' · ') });
    };
    if (r) habsRaca(r).forEach(h => reg('R:' + r.n + '|' + h.n, h.n, 'Raça · ' + r.n, partirOracoes(h.d), true));
    const o = ORIGENS.find(x => x.n === S.origem); if (o && !o.core) reg('O:' + o.n, o.n, 'Origem', o.ben);
    const d = S.distincao && L.distinctions.find(x => x.n === S.distincao);
    ganhosClasse(at, pesada()).forEach(g => out.push(g));
    if (d && d.marca) { const mk = String(d.marca), i = mk.indexOf(':'); reg('D:' + d.n, (i > 0 && i < 60 ? mk.slice(0, i) : 'Marca') + ' (' + d.n + ')', 'Distinção', i > 0 && i < 60 ? mk.slice(i + 1) : mk); }
    return out;
  }
  function fontesEfeito() {
    const out = [], vistos = new Set();
    const add = (tipo, n, texto, cat, ex) => {
      const k = efxChave(tipo, n); if (vistos.has(k)) return; vistos.add(k);
      let base = typeof texto === 'object' ? texto : lerEfeitos(texto);
      if (tipo === 'm') base.def = defMagicoTexto(n);
      if (EFX_ESP[n]) base = EFX_ESP[n](base);
      const st = efxEstado(k);
      if (tipo === 'm' && (S.equip.defMag || {})[n] !== undefined && (S.equip.defMag || {})[n] !== '' && !(st.ed && 'def' in st.ed)) st.ed = Object.assign({}, st.ed, { def: +S.equip.defMag[n] || 0 });
      const mod = aplicaEdicao(base, st.ed);
      const padrao = ex && ex.padrao !== undefined ? ex.padrao : true;
      out.push({ k, tipo, n, cat, base, mod, editado: !!(st.ed && Object.keys(st.ed).length), on: st.on === undefined ? padrao : !!st.on, ...ex });
    };
    ganhosAuto().forEach(g => add('a', g.n, g.ef, g.cat, { padrao: g.padrao, nota: g.nota }));
    S.equip.itens.forEach(it => { const x = ITENS.find(y => y.n === it.n); if (x && it.ativo !== false) add('i', x.n, x.d, x.cat); });
    S.equip.magicos.forEach(n => { const x = MAGICOS.find(y => y.n === n); if (x && x.tipo !== 'Encanto de arma/armadura') add('m', n, x.d, x.tipo === 'Poção' ? 'Poção' : x.tipo); });
    // efeitos próprios da armadura e do escudo (Livro Básico, Heróis e Ameaças de Arton)
    [['armadura', itemArmadura()], ['escudo', itemEscudo()]].forEach(([kd, it]) => { const sp = (S.equip.sup || {})[kd]; if (it && sp && sp.mat === 'Quitina Razza') add('e', 'Quitina razza (' + it.n + ')', Object.assign(EFX_VAZIO(), { per: { 'Percepção': it.cat === 'Armaduras Pesadas' ? 5 : 2 } }), 'Material especial'); });
    [itemArmadura(), itemEscudo()].forEach(it => { const f = it && ARMD_EF[it.n]; if (f) add('e', it.n, Object.assign(EFX_VAZIO(), JSON.parse(JSON.stringify(f(it)))), it.cat === 'Escudos' ? 'Escudo' : 'Armadura'); });
    // encantos da armadura e do escudo com efeitos fixos (Astuto, Esmérico, Prístino…)
    [['armadura', itemArmadura()], ['escudo', itemEscudo()]].forEach(([kd, it]) => { const sp = (S.equip.sup || {})[kd]; if (!it || !sp) return; encExpandido(kd, sp.enc).forEach(n => { const x = ENC_ARMD.find(y => y.n === n); if (x && x.d && !['Defensor', 'Guardião', 'Protetor'].includes(n)) { const e = lerEfeitos(x.d); if (!efxVazio(e)) add('e', n, x.d, 'Encanto de ' + kd); } }); });
    if (opc('culinaria') && S.culinaria.prato) { const x = C4.culinaria.pratos.find(p => p.n === S.culinaria.prato); if (x) add('p', x.n, x.b, 'Prato especial'); }
    (S.efeitos || []).forEach((x, i) => add('x', x.n || 'Efeito ' + (i + 1), '', 'Manual', { idx: i }));
    // habilidades, poderes e magias que o jogador ligou como efeito
    if ((S.efeitosHab || []).length) { const fh = fontesHabilidade(); S.efeitosHab.forEach((x, i) => { const h = fh.find(y => y.n === x.n && y.t === x.t) || fh.find(y => y.n === x.n); add('h', x.n, lerEfeitosHab(h ? h.d : ''), x.t, { idx: i, ref: h && h.ref }); }); }
    // parceiros (Livro Básico p. 260-262)
    (S.parceiros || []).forEach((x, i) => { const d = PARCEIROS.find(y => y.n === x.tipo); if (d) add('c', parceiroNome(x, i), d.f(x.nv || 0, x), 'Parceiro ' + NV_PARC[x.nv || 0], { idx: i }); });
    return out;
  }
  // edições do usuário: números substituem; perícias/RD/resistências/imunidades vêm como texto
  const EFX_NUM = ['atk', 'atkCC', 'atkDist', 'atkDes', 'dano', 'danoCC', 'danoDist', 'danoDes', 'def', 'pv', 'pvTemp', 'pm', 'pmTemp', 'desl', 'carga'];
  function aplicaEdicao(base, ed) {
    const e = JSON.parse(JSON.stringify(base)); if (!ed) return e;
    EFX_NUM.forEach(k => { if (ed[k] !== undefined && ed[k] !== '') e[k] = nEf(ed[k]); });
    if (ed.attr !== undefined) e.attr = lerPares(ed.attr, n => ATTR_IDS.find(a => a === n.toUpperCase().slice(0, 3)) || ATTR_NOMES[n]);
    if (ed.per !== undefined) e.per = lerPares(ed.per, n => SKILL_NAMES.find(s => norm(s) === norm(n)));
    if (ed.rd !== undefined) e.rd = lerPares(ed.rd, n => n.toLowerCase());
    if (ed.resist !== undefined) e.resist = lerPares(ed.resist, n => n.toLowerCase());
    if (ed.imun !== undefined) e.imun = listaNomes(ed.imun).map(s => s.toLowerCase());
    EFX_DADOS.forEach(k => { if (ed[k] !== undefined) e[k] = lerDados(ed[k]); });
    return e;
  }
  // "Percepção +2, Vontade 1" → {Percepção: 2, Vontade: 1}
  function lerPares(txt, chave) {
    const o = {};
    String(txt || '').split(/[,;]\s*/).forEach(p => { const m = p.trim().match(/^(.+?)\s*([+–−-]?\s*\d+(?:,\d)?)$/); if (!m) return; const k = chave(m[1].trim()); if (k) o[k] = (o[k] || 0) + nEf(m[2].replace(/\s/g, '')); });
    return o;
  }
  const paresTxt = o => Object.entries(o || {}).map(([k, v]) => `${k} ${v >= 0 ? '+' : ''}${v}`).join(', ');
  const paresRd = o => Object.entries(o || {}).map(([k, v]) => `${k} ${v}`).join(', ');
  let _efxCache = null, _efxKey = '', _efxCalc = false;
  function efTotais() {
    const key = JSON.stringify([S.equip.itens, S.equip.magicos, S.equip.efx, S.equip.defMag, S.equip.armadura, S.equip.escudo, S.equip.sup, S.culinaria.prato, S.opc.culinaria, S.efeitos, S.efeitosHab, S.parceiros, S.nivel, S.classe, S.multiNiveis, S.divindade, S.raca, S.duende, S.magias, S.origem, S.distincao, S.base, S.racaOpc, S.racaLivre, S.racaAberta, S.variante, S.slots, S.ajustes, S.escolhas.classeOp, S.equip.armas]);
    if (key === _efxKey && _efxCache) return _efxCache;
    if (_efxCalc) return Object.assign(EFX_VAZIO(), { fontes: [] });
    _efxCalc = true; try {
    const t = EFX_VAZIO(); t.fontes = fontesEfeito();
    t.fontes.filter(f => f.on).forEach(f => {
      const e = f.mod;
      EFX_NUM.forEach(k => { t[k] += e[k] || 0; });
      ['attr', 'per'].forEach(g => Object.entries(e[g]).forEach(([k, v]) => { t[g][k] = (t[g][k] || 0) + v; }));
      // RD e resistências do mesmo tipo vindas de itens: soma a RD, resistências ficam com o maior valor
      Object.entries(e.rd).forEach(([k, v]) => { t.rd[k] = (t.rd[k] || 0) + v; });
      Object.entries(e.resist).forEach(([k, v]) => { t.resist[k] = Math.max(t.resist[k] || 0, v); });
      e.imun.forEach(x => { if (!t.imun.includes(x)) t.imun.push(x); });
      EFX_DADOS.forEach(k => (e[k] || []).forEach(d => t[k].push(d)));
    });
    _efxKey = key; _efxCache = t; return t;
    } finally { _efxCalc = false; }
  }
  // texto curto dos efeitos: "+2 dano corpo a corpo · +1 Defesa"
  function efxChips(e) {
    const o = [], s = v => (v >= 0 ? '+' : '–') + String(Math.abs(v)).replace('.', ',');
    if (e.atk) o.push(`${s(e.atk)} ataque`); if (e.atkCC) o.push(`${s(e.atkCC)} ataque corpo a corpo`); if (e.atkDist) o.push(`${s(e.atkDist)} ataque à distância`); if (e.atkDes) o.push(`${s(e.atkDes)} ataque desarmado`);
    if (e.dano) o.push(`${s(e.dano)} dano`); if (e.danoCC) o.push(`${s(e.danoCC)} dano corpo a corpo`); if (e.danoDist) o.push(`${s(e.danoDist)} dano à distância`); if (e.danoDes) o.push(`${s(e.danoDes)} dano desarmado`);
    if (e.def) o.push(`${s(e.def)} Defesa`); if (e.pv) o.push(`${s(e.pv)} PV`); if (e.pvTemp) o.push(`${e.pvTemp} PV temporários`); if (e.pm) o.push(`${s(e.pm)} PM`); if (e.pmTemp) o.push(`${e.pmTemp} PM temporários`);
    if (e.desl) o.push(`${s(e.desl)}m deslocamento`); if (e.carga) o.push(`${s(e.carga)} espaços de carga`);
    Object.entries(e.attr).forEach(([k, v]) => o.push(`${s(v)} ${k}`));
    Object.entries(e.per).forEach(([k, v]) => o.push(`${s(v)} ${k}`));
    Object.entries(e.rd).forEach(([k, v]) => o.push(k === 'dano' ? `RD ${v}` : /^dano\//.test(k) ? `RD ${v}/${k.slice(5)}` : `redução de ${k} ${v}`));
    Object.entries(e.resist).forEach(([k, v]) => o.push(`resistência a ${k} +${v}`));
    if (e.imun.length) o.push('imune a ' + e.imun.join(', '));
    (e.dados || []).forEach(d => o.push(`+${d} dano`)); (e.dadosCC || []).forEach(d => o.push(`+${d} dano corpo a corpo`)); (e.dadosDist || []).forEach(d => o.push(`+${d} dano à distância`));
    (e.notas || []).forEach(n => o.push(n));
    return o;
  }
  // redução de dano e imunidades vindas da raça e dos poderes (texto lido com filtro mais rígido)
  // habilidades de raça juntam um bônus fixo e algo condicional na mesma frase ("+2 em Fortitude e sua recuperação…",
  // "resistência a veneno +5 e pode gastar…"): separa as orações para o bônus fixo não ser descartado junto
  const partirOracoes = t => String(t || '').replace(/\s+e\s+(?=(?:pode|sua|seu|suas|seus)\b|ação (?:padrão|de movimento|completa|livre)\b|\d+ PM:)/g, '. ').replace(/\s+e,\s+(?=quando\b|se\b)/g, '. ');
  function lerDefesasTexto(texto) {
    const out = { rd: {}, imun: [] };
    String(texto || '').replace(/[\u00ad\ufffd]\s*/g, '').split(/(?<=[.;])\s+/).forEach(f => {
      if (/\b(gastar|gasta|pagar|quando|se passar|familiar|por uma rodada|até o fim|alvo|habilidade por|ignora|seus aliados|criaturas)\b/i.test(f)) return;
      const e = lerEfeitos(f.replace(/aumenta para \+\d+ e /, ''));
      Object.assign(out.rd, e.rd);
      let m; const reR = /redução de ((?:[a-zà-ú]+)(?:(?:, | e )[a-zà-ú]+)*) (\d+)/gi;
      while ((m = reR.exec(f))) listaNomes(m[1]).forEach(t => { t = t.toLowerCase(); if (TIPOS_DANO.includes(t)) out.rd[t] = Math.max(out.rd[t] || 0, +m[2]); });
      if ((m = f.match(/(?:imune|imunidade) (?:a|às condições) ([^.;(]+)/i))) listaNomes(m[1].split(/,\s*(?:se|mas|desde|mágic|ou)\b/)[0]).map(x => x.replace(/^(efeitos|condições|dano) (de )?|^de /i, '').trim()).filter(x => x && !/[+\d]|habilidade|desse|esse|não/.test(x)).forEach(x => { if (!out.imun.includes(x)) out.imun.push(x); });
    });
    return out;
  }
  // quadro final de resistências: [{tipo, total, partes:[{v, fonte}]}], imunidades e resistências a efeitos
  function defesasEspeciais() {
    const rd = {}, imun = {}, resist = {};
    const addRd = (t, v, f) => { if (!v) return; (rd[t] = rd[t] || []).push({ v, f }); };
    const addIm = (t, f) => { t = t.toLowerCase(); const k = Object.keys(imun).find(x => x.replace(/s$/, '') === t.replace(/s$/, '')) || t; if (!(imun[k] = imun[k] || []).includes(f)) imun[k].push(f); };
    const r = raca();
    if (r) habsRaca(r).forEach(h => { const e = lerDefesasTexto(partirOracoes(h.d)); Object.entries(e.rd).forEach(([t, v]) => addRd(t, v, h.n)); e.imun.forEach(t => addIm(t, h.n)); });
    slotsAtivos().forEach(s => { const p = POWERS.find(x => x.n === s.n); if (!p) return; const e = lerDefesasTexto(p.d); Object.entries(e.rd).forEach(([t, v]) => addRd(t, v, p.n)); e.imun.forEach(t => addIm(t, p.n)); });
    if (linhagem()) { const bc = bonusCaminho(), nm = 'Linhagem ' + linhagem().toLowerCase(); Object.entries(bc.rd).forEach(([t, v]) => addRd(t, v, nm)); bc.imun.forEach(t => addIm(t, nm)); }
    // materiais especiais da armadura
    const spA = (S.equip.sup || {}).armadura, a = itemArmadura();
    if (a && spA && spA.mat === 'Adamante') addRd('dano', a.cat === 'Armaduras Pesadas' ? 5 : 2, 'Adamante (' + a.n + ')');
    [[a, spA], [itemEscudo(), (S.equip.sup || {}).escudo]].forEach(([it, sp]) => {
      if (!it || !sp || !sp.mat) return; const pes = it.cat === 'Armaduras Pesadas', nm = sp.mat + ' (' + it.n + ')';
      if (sp.mat === 'Couraça de Kaiju') addRd('dano/mágico', pes ? 20 : 10, nm);
      if (sp.mat === 'Lanajuste') addRd('corte', pes ? 10 : 5, nm);
      if (sp.mat === 'Couro de Bulette') addRd('ácido', pes ? 10 : 5, nm);
    });
    const ft = efTotais();
    ft.fontes.filter(f => f.on).forEach(f => {
      Object.entries(f.mod.rd).forEach(([t, v]) => addRd(t, v, f.n));
      f.mod.imun.forEach(t => addIm(t, f.n));
      Object.entries(f.mod.resist).forEach(([t, v]) => { (resist[t] = resist[t] || []).push({ v, f: f.n }); });
    });
    const lista = Object.entries(rd).map(([t, partes]) => ({ t, total: partes.reduce((s, p) => s + p.v, 0), partes })).sort((x, y) => (x.t === 'dano' ? -1 : y.t === 'dano' ? 1 : x.t.localeCompare(y.t)));
    return { rd: lista, imun: Object.entries(imun).map(([t, f]) => ({ t, f })), resist: Object.entries(resist).map(([t, p]) => ({ t, v: Math.max(...p.map(x => x.v)), f: p.map(x => x.f) })) };
  }
  const rdRotulo = t => t === 'dano' ? 'Dano (geral)' : /^dano\//.test(t) ? 'Dano / ' + t.slice(5) : t.charAt(0).toUpperCase() + t.slice(1);
  function penalidadeArmadura() { return [[itemArmadura(), efArmadura(), 'armadura'], [itemEscudo(), efEscudo(), 'escudo']].reduce((s, [a, e, k]) => s + (a ? Math.min(0, num(a.pen) - e.pen + (+ajItem(k).pen || 0)) : 0), 0); }
  function defesa() {
    const at = atributos(), a = itemArmadura(), e = itemEscudo(), r = raca() || {};
    const pesada = a && a.cat === 'Armaduras Pesadas';
    const ea = efArmadura(), ee = efEscudo();
    // Autoconfiança (nobre): Carisma em vez de Destreza; Insolência (bucaneiro): + Carisma limitado pelo nível, sem armadura pesada
    const atDef = !pesada && temHabClasse('Autoconfiança', 'Nobre') ? Math.max(at.DES, at.CAR) : at.DES;
    const insol = !pesada && temHabClasse('Insolência', 'Bucaneiro') ? Math.max(0, Math.min(at.CAR, S.nivel)) : 0;
    return 10 + insol + (pesada ? Math.min(Math.max(at.DES, 0), ea.desMax) : atDef) + (a ? num(a.def) + ea.def + ea.defGlobal + (+ajItem('armadura').def || 0) : 0) + (e ? num(e.def) + ee.def + ee.defGlobal + (+ajItem('escudo').def || 0) : 0) + defArmas() + efTotais().def + (r.defBonus || 0) + (faixa().def || 0) + complMods().def + (opc('defesaEpica') ? Math.floor(S.nivel / 2) : 0) + ajuste('def');
  }
  function deslBase() { const r = raca(); const op = racaEscolhidas(r).filter(i => i.speed).pop(); if (op) return op.speed; return (B.DUENDE.tamanho.find(x => x.n === S.duende.tam && r && r.duende) || r || { speed: 9 }).speed || 9; }
  // armadura pesada reduz o deslocamento em 3m (Livro Básico, p. 152), exceto quitina (Ameaças) e quem ignora a redução (anão)
  function penDeslArmadura() {
    const a = itemArmadura(); if (!a || a.cat !== 'Armaduras Pesadas' || a.n === 'Armadura de quitina') return 0;
    const r = raca(); if (r && habsRaca(r).some(h => /não é reduzido por uso de armadura/i.test(h.d || ''))) return 0;
    return 3;
  }
  function deslocamento() {
    return Math.max(0, deslBase() + complMods().desl + efTotais().desl + ajuste('desl') - penDeslArmadura());
  }
  function proficiencias() {
    const c = classe(); const p = new Set(['simples', 'leves']);
    if (c) c.prof.forEach(x => p.add(x));
    return p;
  }
  function circuloMax(ate = S.nivel) {
    return Math.max(0, ...classesPersonagem(ate).filter(o => o.c.magic).map(o => o.c.magic.circ.filter(l => o.niv >= l).length));
  }
  // poderes que aumentam as magias conhecidas da classe (Aumentar Repertório, Conhecimento Mágico, Segredos da Natureza, Apoteose Celestial…)
  function magiasExtrasPoderes() {
    const out = [];
    slotsAtivos().forEach(sl => { const p = poderDoSlot(sl); if (!p) return; const d = desresume(p.d);
      if (/^Você aprende duas magias (divinas |arcanas )?de qualquer círculo que possa lançar/.test(d)) out.push({ n: p.n, q: 2 });
      else if (/aprende uma magia divina de cada círculo a que tenha acesso/.test(d)) out.push({ n: p.n, q: circuloMax() });
      else if (/^Você aprende uma magia de 5º círculo a sua escolha/.test(d)) out.push({ n: p.n, q: 1 });
    });
    return out;
  }
  function magiasConhecidas() {
    const extras = magiasExtrasPoderes().reduce((t, x) => t + x.q, 0);
    return extras + classesMagicas().reduce((t, o) => {
      if (o.c.n === S.classe && S.variante === 'Necromante') return t + 3 + (o.niv - 1); // "Magias. Como o arcanista básico" (Heróis de Arton)
      const m = o.c.magic;
      if (o.c.n === 'Arcanista' && caminho() === 'Feiticeiro') { const l = linhagem(), h = heranca(); return t + 3 + Math.floor((o.niv - 1) / 2) + (l === 'Feérica' || l === 'Abençoada' ? 1 : 0) + (l === 'Abençoada' && h >= 3 ? Math.min(m.circ.filter(x => o.niv >= x).length, Math.max(0, atributos().SAB)) : 0); }
      if (o.c.n === 'Arcanista' && caminho() === 'Mago') return t + 4 + (o.niv - 1) + Math.max(0, m.circ.filter(x => o.niv >= x).length - 1);
      return t + m.ini + (m.per === 'nível' ? o.niv - 1 : Math.floor(o.niv / 2));
    }, 0);
  }
  // Necromante 20º: Domínio sobre a Morte — magias de necromancia custam metade (após aprimoramentos e reduções)
  const dominioMorte = sp => !!sp && S.variante === 'Necromante' && nivelClasse(S.classe) >= 20 && sp.esc === 'Necromancia';
  function magiaPermitidaBase(sp) {
    if (S.variante === 'Necromante') {
      if (sp.esc === 'Encantamento') return false;
      if (sp.tipo === 'Divina') return sp.esc === 'Necromancia';
    }
    const l = linhagem(), h = heranca();
    if (l === 'Feérica' && sp.tipo === 'Divina' && sp.c === 1 && /Encantamento|Ilusão/.test(sp.esc)) return true;
    if (l === 'Abençoada' && sp.tipo === 'Divina' && sp.c <= (h >= 3 ? 5 : h >= 2 ? 3 : 1)) return true;
    // Orador dos Elementos (druida): aprende magias arcanas de ácido, eletricidade, fogo ou frio como se fossem divinas
    if (sp.tipo === 'Arcana' && temPoder('Orador dos Elementos')) { const dm = danoMagia(sp); if (dm && dm.tiposTodos.some(t => ELEM_DRACO.includes(t))) return true; }
    return sp.tipo === 'Universal' || classesMagicas().some(o => /Universal|ambas/i.test(o.c.magic.tipo) || (o.c.magic.tipo.startsWith('Arcana') ? sp.tipo === 'Arcana' : sp.tipo === 'Divina'));
  }
  // Teurgista Místico (poder concedido): até uma magia de cada círculo pode ser do outro tipo (arcana ↔ divina)
  function teurgia(sp) {
    if (!sp || !temPoder('Teurgista Místico') || !/^(Arcana|Divina)$/.test(sp.tipo) || magiaPermitidaBase(sp)) return false;
    if (S.variante === 'Necromante' && sp.esc === 'Encantamento') return false;
    const fora = S.magias.map(n => SPELLS.find(s => s.n === n)).filter(s => s && s.c === sp.c && !magiaPermitidaBase(s));
    return S.magias.includes(sp.n) ? !!fora[0] && fora[0].n === sp.n : !fora.length;
  }
  function magiaPermitida(sp) {
    if (!sp) return false;
    return magiaPermitidaBase(sp) || teurgia(sp);
  }
  function cdMagia(sp) {
    const c = classeMag(), at = atributos();
    const meta = sp ? metaMagia(sp) : null;
    if (!c && !(meta && (meta.conc || meta.extra))) return null;
    const attr = meta ? meta.attr : keyMag(c);
    let cd = 10 + Math.floor(S.nivel / 2) + (at[attr] || 0);
    if (!sp) return cd;
    if (/^Fortitude/i.test(sp.res || '')) cd += efeitosFicha().cdFortitude;
    if (sp.esc === 'Necromancia' || (sp.c === 1 && S.magias.includes(sp.n) && sp.n === S.escolhas.distorcao)) cd += bonusNecrologia();
    return cd;
  }
  // ------------------------------------------------------------------ magias concedidas por raça, origem, poderes e distinção
  // lidas do texto do livro: "pode lançar X", "aprende e pode lançar X", "duas das magias a seguir", "uma magia de 1º círculo a sua escolha"
  const ATTR_TXT = { 'força': 'FOR', 'destreza': 'DES', 'constituição': 'CON', 'inteligência': 'INT', 'sabedoria': 'SAB', 'carisma': 'CAR', for: 'FOR', des: 'DES', con: 'CON', int: 'INT', sab: 'SAB', car: 'CAR' };
  const NUM_PT = { uma: 1, um: 1, duas: 2, dois: 2, 'três': 3, quatro: 4 };
  const ESCOLAS_MAG = ['Abjuração', 'Adivinhação', 'Convocação', 'Encantamento', 'Evocação', 'Ilusão', 'Necromancia', 'Transmutação'];
  const ALIAS_MAG = [[/Criar Ilusões/g, 'Criar Ilusão'], [/Comprensão/g, 'Compreensão'], [/Lendas & Histórias/g, 'Lendas e Histórias']];
  const SEM_CONCESSAO = /^(Conhecimento Mágico|Aumentar Repertório|Segredos da Natureza|Ditame Absoluto|Foco em Magia|Especialização em Magia|Representante Divino|Bênção de Batalha|Magia Acelerada|Celebrar Ritual|Mago Vermelho|Apoteose Celestial|Desejos|Dom dos Segredos|Jogo Perigoso|Abusar da Paciência|Belo Presente|Memorizar Liturgia)$/;
  let RE_NOMES_MAG = null;
  function nomesMagiaEm(txt) {
    if (!RE_NOMES_MAG) {
      const ns = [...new Set(SPELLS.map(s => s.n))].sort((a, b) => b.length - a.length);
      RE_NOMES_MAG = new RegExp(`(?<![\\p{L}])(${ns.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}])`, 'gu');
    }
    const out = []; let m; RE_NOMES_MAG.lastIndex = 0;
    while ((m = RE_NOMES_MAG.exec(txt))) if (!out.includes(m[1])) out.push(m[1]);
    return out;
  }
  function lerConcessao(txt) {
    let t = desresume(txt);
    ALIAS_MAG.forEach(([a, b]) => { t = t.replace(a, b); });
    t = t.replace(/\((?:como )?(?:o )?efeito da magia [^)]*\)/gi, '').replace(/como (?:o )?efeito da magia [\p{L}& ]+/giu, '');
    const atm = t.match(/atributo-chave(?: (?:para|desta|dessa|destas|dessas)[^.();]{0,30}?)?(?: é)? (Força|Destreza|Constituição|Inteligência|Sabedoria|Carisma|For|Des|Con|Int|Sab|Car)\b/i) || t.match(/\(CD (For|Des|Con|Int|Sab|Car)\)/i);
    const r = { attr: atm ? ATTR_TXT[atm[1].toLowerCase()] : '', desconto: /novamente[^.]{0,60}custo|aprender essa magia, o custo/i.test(t), grupos: [], tipoNome: {} };
    r.tipoGeral = /como (?:uma de suas|suas) magias arcanas/i.test(t) ? 'Arcana' : /como (?:uma de suas|suas) magias divinas/i.test(t) ? 'Divina' : '';
    r.cond = (t.match(/(Se estiver (?:empunhando|em|sob)[^,.;]+|[Ee]nquanto (?:estiver|está) (?:em|sob)[^,.;]+|mas (?:só|apenas) (?:contra|sobre|com|em) [^.;]+|apenas (?:sobre si mesmo|com esse aprimoramento|com o aprimoramento[^.;]*)|[Uu]ma vez por aventura)/) || [])[1] || '';
    const frases = t.split(/(?<=[.!?])\s+/);
    frases.forEach((f, fi) => {
      const direto = /(?:[Aa]prende(?: e pode lançar)?|[Pp]ode lançar)\s+(?:a magia |as magias |mais |(?:uma|duas|três) |[A-ZÁÉÍÓÚÂÊÔ])/.test(f);
      const escolha = /\b[Ee]scolha (?:uma|duas|três) magias?\b/.test(f) && /(?:aprende|pode lançar)(?: e pode lançar)? (?:essas?|estas?) magias?|lançar essas magias/i.test(frases.slice(fi, fi + 2).join(' '));
      if (!direto && !escolha) return;
      if (/que possa lançar/i.test(f) && !/(aprende|círculo)/i.test(f)) return;
      f.split(/(?=\b[Nn]o \d+º nível)/).forEach(cl => {
        const nivel = +((cl.match(/[Nn]o (\d+)º nível/) || [])[1] || 0);
        const nomes = nomesMagiaEm(cl);
        nomes.forEach(n => { const m = cl.match(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(como uma magia (arcana|divina)', 'i')); if (m) r.tipoNome[n] = m[1].toLowerCase() === 'arcana' ? 'Arcana' : 'Divina'; });
        const mc = cl.match(/\b(uma|duas|três) (?:das magias|magias? (?:a seguir|entre|dentre))/i);
        if (mc && nomes.length > 1) { r.grupos.push({ nivel, escolha: { qtd: NUM_PT[mc[1].toLowerCase()], opcoes: nomes } }); return; }
        const mg = cl.match(/\b(uma|duas|três) magias?,?\s(?:([^.]{0,110}?)\s)?de (?:(\d)\s*[ºo°]?(?: ou (\d)\s*[ºo°]?)? círculo|qualquer círculo)/i);
        if (mg) {
          const q = (mg[2] || '') + ' ' + cl.slice(mg.index + mg[0].length, mg.index + mg[0].length + 40);
          const tipo = /arcanas? ou divinas?|divinas? ou arcanas?/i.test(q) ? '' : /\barcanas?\b/i.test(q) ? 'Arcana' : /\bdivinas?\b/i.test(q) ? 'Divina' : '';
          const escs = ESCOLAS_MAG.filter(e => new RegExp('\\b' + e, 'i').test(mg[2] || ''));
          const el = (mg[2] || '').match(/dano de ((?:ácido|eletricidade|fogo|frio|luz|trevas)(?:,? (?:ou |e )?(?:ácido|eletricidade|fogo|frio|luz|trevas))*)/i);
          const cada2 = cl.match(/A cada dois (outros )?poderes da distinção/i);
          r.grupos.push({ nivel, escolha: { qtd: cada2 ? 0 : NUM_PT[mg[1].toLowerCase()], porDist: cada2 ? 2 : 0, menos1: !!(cada2 && cada2[1]), circ: mg[3] ? Math.max(+mg[3], +(mg[4] || 0)) : 'max', tipo, escolas: escs, elem: el ? el[1].split(/,?\s(?:ou |e )?|,\s*/).filter(x => ELEM_DRACO.concat(['luz', 'trevas']).includes(x)) : [], truque: /aprimoramento truque/i.test(cl) } });
          return;
        }
        if (nomes.length) r.grupos.push({ nivel, fixas: nomes });
      });
    });
    // "A cada dois poderes da distinção, você aprende outra dessas magias"
    const cada = t.match(/A cada dois poderes da distinção, você (?:aprende|pode)/i);
    if (cada && r.grupos.length) { const g = r.grupos[r.grupos.length - 1]; if (g.escolha) g.escolha.porDist = 2; }
    return r;
  }
  function fontesMagia() {
    const out = [], r = raca();
    const add = (origem, n, txt, key, extra) => { if (SEM_CONCESSAO.test(n)) return; const g = lerConcessao(txt); if (!g.grupos.length) return; out.push(Object.assign({ origem, n, key, txt: String(txt || '') }, g, extra || {})); };
    if (r) habsRaca(r).forEach(h => add('Raça', h.n, h.d, 'r:' + h.n));
    const o = ORIGENS.find(x => x.n === S.origem);
    if (o) { if (o.core) (S.origemBen || []).forEach(b => { const p = b && POWERS.find(x => x.n === b); if (p) add('Origem', p.n, p.d, 'o:' + p.n); }); else add('Origem', o.n, o.ben, 'o:' + o.n); }
    slotsAtivos().forEach(sl => { if (sl.ganho && /^xo\|/.test(sl.k)) return; const p = poderDoSlot(sl); if (p) add(p.tipo === 'Distinção' ? 'Distinção' : sl.ganho ? sl.fonteGanho.split(' · ')[0] : 'Poder', p.n, p.d, 's:' + sl.k, { cls: p.cls }); });
    const d = S.distincao && L.distinctions.find(x => x.n === S.distincao);
    if (d && d.marca) add('Distinção', String(d.marca).split(':')[0], d.marca, 'd:' + d.n);
    const tab = S.classe && tabelaClasse();
    if (tab && !tab.core) Object.entries(tab.abil || {}).forEach(([n, txt]) => { if (n === 'Magias' || !/aprende e pode lançar|pode lançar a magia|você aprende a magia/i.test(txt)) return; const lvls = Object.keys(tab.levels || {}).map(Number).sort((a, b) => a - b); const kc = lvls.find(l => String(tab.levels[l]).split(/,\s*/).map(norm).some(x => x === norm(n) || x.startsWith(norm(n) + ' '))) || 1; add('Classe', n, txt, 'v:' + (tab.n || S.classe) + ':' + n, { cls: S.classe, nivMin: kc }); });
    parceirosOn().forEach(({ i, nv, t, nome }) => { const pm = PARC_MAG[t]; if (!pm || nv < pm[0] || !SPELLS.some(x => x.n === pm[1])) return; out.push({ origem: 'Parceiro', n: nome, key: 'pc:' + i, txt: '', attr: pm[2], desconto: pm[3], cond: '', tipoGeral: '', tipoNome: {}, grupos: [{ nivel: 0, fixas: [pm[1]] }] }); });
    const dh = duploHab();
    if (dh && dh.n === 'Magias' && dh.c.magic) { const tp = /^Arcana/.test(dh.c.magic.tipo) ? 'Arcana' : /Divina/.test(dh.c.magic.tipo) ? 'Divina' : ''; out.push({ origem: 'Origem', n: `Duplo Feérico (Magias de ${dh.cls.toLowerCase()})`, key: 'duplo', txt: '', attr: dh.c.key || (tp === 'Divina' ? 'SAB' : 'INT'), desconto: false, cond: '', tipoGeral: '', tipoNome: {}, grupos: [{ nivel: 0, escolha: { qtd: 1, circ: 1, tipo: tp, escolas: [], elem: [], truque: false } }] }); }
    return out;
  }
  let CACHE_CONC = null;
  function opcoesConcessao(f, g) {
    const e = g.escolha, cm = Math.max(1, circuloMax()), circ = e.circ === 'max' ? cm : e.circ;
    return SPELLS.filter(sp => on(sp.src) && (e.opcoes ? e.opcoes.includes(sp.n) : sp.c <= circ && (!e.tipo || sp.tipo === e.tipo || sp.tipo === 'Universal') && (!e.escolas.length || e.escolas.includes(sp.esc)) && (!e.elem.length || ((danoMagia(sp) || {}).tiposTodos || []).some(t => e.elem.includes(t))) && (!e.truque || aprsMagia(sp).some(a => a.truque))));
  }
  const qtdEscolha = g => g.escolha.qtd + (g.escolha.porDist ? Math.floor(Math.max(0, nPoderesDist() - (g.escolha.menos1 ? 1 : 0)) / g.escolha.porDist) : 0);
  // escolhas de magia concedida ainda em aberto (Tatuagem Mística, Truque Mágico…)
  function concPendentes(origem) {
    const esc0 = S.escolhas.magFonte || {};
    return fontesMagia().filter(f => !origem || f.origem === origem).reduce((t, f) => { if (f.nivMin && nivelClasse(f.cls) < f.nivMin) return t; const nRef = f.cls && f.cls !== '*' ? nivelClasse(f.cls) || S.nivel : S.nivel;
      return t + f.grupos.reduce((u, g, gi) => !g.escolha || (g.nivel && nRef < g.nivel) ? u : u + Math.max(0, qtdEscolha(g) - (esc0[f.key + '#' + gi] || []).slice(0, qtdEscolha(g)).filter(Boolean).length), 0); }, 0);
  }
  function magiasConcedidas() {
    if (CACHE_CONC) return CACHE_CONC;
    const out = [], esc = S.escolhas.magFonte || {};
    fontesMagia().forEach(f => {
      const nRef = f.cls && f.cls !== '*' ? nivelClasse(f.cls) || S.nivel : S.nivel;
      if (f.nivMin && nivelClasse(f.cls) < f.nivMin) return;
      f.grupos.forEach((g, gi) => {
        if (g.nivel && nRef < g.nivel) return;
        const nomes = g.fixas ? g.fixas : (esc[f.key + '#' + gi] || []).filter(Boolean).slice(0, qtdEscolha(g));
        nomes.forEach(n => { const sp = SPELLS.find(s => s.n === n); if (!sp || out.some(x => x.sp.n === n)) return; out.push({ sp, f, g, gi, tipo: f.tipoNome[n] || f.tipoGeral || '' }); });
      });
    });
    return (CACHE_CONC = out);
  }
  // de onde vem a magia: classe, concessão (raça/poder/origem/distinção) ou anotada pelo jogador; atributo-chave e tipo efetivos
  function metaMagia(sp) {
    const c = classeMag(), ov = (S.escolhas.magAttr || {})[sp.n];
    if (c && (S.magias.includes(sp.n) || S.magiasManuais.some(x => x.n === sp.n))) return { classe: true, attr: keyMag(c), tipo: sp.tipo };
    const k = magiasConcedidas().find(x => x.sp.n === sp.n);
    if (k) return { conc: k, attr: ov || k.f.attr || (c ? keyMag(c) : 'CAR'), attrLivre: !k.f.attr, tipo: k.tipo || sp.tipo, fonte: k.f.n, origem: k.f.origem };
    const ex = (S.magiasExtra || []).find(x => x.n === sp.n);
    if (ex) return { extra: ex, attr: ov || (c ? keyMag(c) : 'CAR'), attrLivre: true, tipo: sp.tipo, fonte: ex.d || ex.o, origem: ex.o };
    return { attr: c ? keyMag(c) : 'CAR', tipo: sp.tipo };
  }
  // ------------------------------------------------------------------ caminhos do arcanista (Livro Básico, p. 37–39; Deuses de Arton, p. 33)
  // textos de regra resumidos para o app; a página do livro fica na fonte
  const CAMINHOS = {
    Bruxo: { key: 'INT', ico: 'varinha', lema: 'Magia através de um foco', p: 37, regras: [
      ['Foco', 'Para lançar, empunhe o foco (varinha, cajado, chapéu…) numa mão e gesticule com a outra. Sem ele: teste de Misticismo (CD 20 + custo em PM) ou a magia falha e os PM são gastos.'],
      ['Resistência do foco', 'RD 10 e PV iguais à metade dos seus. Danificado, volta inteiro quando você recupera PM; destruído, você fica atordoado por 1 rodada. Repor: 1 semana e T$ 100.'],
      ['Atributo-chave', 'Inteligência (soma nos PM e na CD).']] },
    Feiticeiro: { key: 'CAR', ico: 'chama', lema: 'Magia inata do sangue', p: 37, regras: [
      ['Linhagem', 'Escolha a linhagem do antepassado sobrenatural e receba a herança básica. As heranças aprimorada (6º nível) e superior (11º) são poderes de arcanista.'],
      ['Aprendizado limitado', 'Não depende de itens nem de estudo, mas aprende uma magia nova só nos níveis ímpares (3º, 5º, 7º…).'],
      ['Atributo-chave', 'Carisma (soma nos PM e na CD).']] },
    Mago: { key: 'INT', ico: 'livro', lema: 'Estudo e memorização', p: 37, regras: [
      ['Memorização', 'Só lança magias memorizadas: metade das que conhece, escolhidas após 1 hora estudando o grimório (uma vez por dia).'],
      ['Grimório', 'Mesmas estatísticas de um foco. Sem ele, não troca as magias memorizadas.'],
      ['Magias extras', 'Começa com 4 magias e aprende uma a mais ao alcançar cada novo círculo.'],
      ['Atributo-chave', 'Inteligência (soma nos PM e na CD).']] }
  };
  const LINHAGENS = {
    'Dracônica': { lema: 'Um antepassado foi um dragão', p: 39, elem: true, h: [
      'Soma o Carisma nos PV iniciais e recebe redução 5 contra o tipo de dano escolhido.',
      'Magias do tipo escolhido custam –1 PM e causam +1 ponto de dano por dado.',
      'Soma o dobro do Carisma nos PV iniciais e fica imune ao tipo escolhido. Ao derrubar inimigos com essas magias, recebe PM temporários iguais ao círculo.'] },
    'Feérica': { lema: 'Sangue tocado pelas fadas', p: 39, h: [
      'Treinado em Enganação e aprende uma magia de 1º círculo de encantamento ou ilusão (arcana ou divina).',
      'Magias de encantamento e ilusão custam –1 PM e a CD delas aumenta em +2.',
      '+2 em Carisma. Se uma criatura passar na resistência contra sua magia de encantamento ou ilusão, você fica alquebrado até o fim da cena.'] },
    'Rubra': { lema: 'Sangue corrompido pela Tormenta', p: 39, h: [
      'Recebe um poder da Tormenta e pode perder outro atributo em vez de Carisma por esses poderes.',
      'Escolha uma magia por poder da Tormenta: elas custam –1 PM. Conta como poder da Tormenta.',
      '+4 PM para cada poder da Tormenta. Conta como poder da Tormenta.'] },
    'Abençoada': { lema: 'Centelha divina no sangue', p: 33, src: 'DdA', deus: true, h: [
      'Escolha um deus maior: aprende uma magia divina de 1º círculo e pode aprender magias divinas de 1º círculo como feiticeiro. No 2º nível, recebe um poder concedido desse deus sem precisar ser devoto.',
      'Magias divinas de círculo igual ou menor que sua Sabedoria custam –1 PM; pode aprender divinas de 2º e 3º círculos.',
      '+1 em Sabedoria e aprende uma magia divina de cada círculo a que tem acesso (limitado pela Sabedoria), trocáveis a cada dia; pode aprender divinas de 4º e 5º círculos.'] }
  };
  const ELEM_DRACO = ['ácido', 'eletricidade', 'fogo', 'frio'];
  const temCaminho = () => nivelClasse('Arcanista') > 0 && !(S.classe === 'Arcanista' && S.variante);
  const caminho = () => temCaminho() && CAMINHOS[S.escolhas.caminho] ? S.escolhas.caminho : '';
  const linhagem = () => caminho() === 'Feiticeiro' && LINHAGENS[S.escolhas.linhagem] && on(LINHAGENS[S.escolhas.linhagem].src) ? S.escolhas.linhagem : '';
  const heranca = () => !linhagem() ? 0 : temPoder('Herança Superior') ? 3 : temPoder('Herança Aprimorada') ? 2 : 1;
  const elemLinhagem = () => ELEM_DRACO.includes(S.escolhas.linElem) ? S.escolhas.linElem : 'fogo';
  const nPoderesTormenta = () => slotsAtivos().filter(s => (poderDoSlot(s) || {}).tipo === 'Tormenta').length + (linhagem() === 'Rubra' ? Math.max(0, heranca() - 1) : 0);
  function keyMag(c) {
    c = c || classeMag(); if (!c) return 'INT';
    const k = c.n === 'Arcanista' && caminho() === 'Feiticeiro' ? 'CAR' : c.key || (/Divina/.test((c.magic || {}).tipo || '') ? 'SAB' : 'INT');
    // Eiradaan (Magia Instintiva): pode usar Sabedoria no lugar do atributo-chave de magias arcanas
    if ((raca() || {}).n === 'Eiradaan' && /Arcana/.test((c.magic || {}).tipo || '') && k !== 'SAB') { const at = atributosSemEfeitos(); if ((at.SAB || 0) > (at[k] || 0)) return 'SAB'; }
    return k;
  }
  // bônus fixos do caminho/linhagem: atributos, perícias, RD e imunidade
  function bonusCaminho() {
    const o = { attr: {}, pericias: [], rd: {}, imun: [] }, l = linhagem(), h = heranca();
    if (l === 'Dracônica') { if (h >= 3) o.imun.push(elemLinhagem()); else o.rd[elemLinhagem()] = 5; }
    if (l === 'Feérica') { o.pericias.push('Enganação'); if (h >= 3) o.attr.CAR = 2; }
    if (l === 'Abençoada' && h >= 3) o.attr.SAB = 1;
    return o;
  }
  // classes que somam o atributo-chave nos PM (Livro Básico: arcanista, bardo, clérigo, druida; Deuses de Arton: frade)
  const SOMA_CHAVE_PM = ['Arcanista', 'Bardo', 'Clérigo', 'Druida', 'Frade'];
  function pmAtributoChave() {
    const cs = classesMagicas().filter(o => SOMA_CHAVE_PM.includes(o.c.n) && !(o.c.n === S.classe && S.variante === 'Necromante'));
    if (!cs.length) return 0;
    const at = atributos();
    return Math.max(...cs.map(o => at[keyMag(o.c)] || 0));
  }
  const memorizadasMax = () => caminho() === 'Mago' ? Math.floor(S.magias.length / 2) : 0;
  const memorizadas = () => (S.escolhas.memo || []).filter(n => S.magias.includes(n));

  // ------------------------------------------------------------------ esotéricos (Livro Básico, p. 159; Heróis de Arton; Deuses de Arton)
  const itemDe = it => ITENS.find(y => y.n === it.n);
  const ehEsoterico = it => /Esotéricos/i.test((itemDe(it) || {}).cat || '');
  const limiteEsotericos = () => temPoder('Esoterismo') ? 2 : 1;
  function esotericosEmPunho() {
    const l = S.equip.itens.map((it, i) => ({ it, i })).filter(o => ehEsoterico(o.it) && o.it.ativo !== false);
    let sel = l.filter(o => o.it.punho);
    if (!sel.length && l.length && l.every(o => o.it.punho === undefined)) sel = [l[0]];
    return sel.slice(0, limiteEsotericos());
  }
  // tipo de magia para efeitos que dependem de "arcana"/"divina" (universais seguem a classe conjuradora)
  function tipoConj(sp) {
    const t = metaMagia(sp).tipo || sp.tipo;
    if (t !== 'Universal') return t;
    const c = classeMag(); return c && /^Arcana/.test(c.magic.tipo) ? 'Arcana' : 'Divina';
  }
  // Misticismo (Livro Básico): lançar magia arcana vestindo armadura exige teste CD 20 + custo em PM, com penalidade de armadura;
  // se falhar, a magia não funciona e os PM são gastos. Bardo em armadura leve, Magia Discreta (+2 PM) e Encouraçado Místico dispensam.
  function armaduraArcana() {
    const a = itemArmadura(), c = classeMag();
    if (!a || !c || !/Arcana/.test(c.magic.tipo || '')) return null;
    const leve = a.cat !== 'Armaduras Pesadas';
    if (leve && classesMagicas().some(o => o.c.n === 'Bardo')) return { isento: 'bardo lança em armadura leve sem teste' };
    if (temPoder('Estilo de Combate Arcano') && /encoura/i.test(S.escolhas.estiloArcano || '')) return { isento: 'Encouraçado Místico dispensa o teste' };
    const m = pericia('Misticismo');
    return { bonus: m.total + (m.pen ? 0 : penalidadeArmadura()), pen: penalidadeArmadura(), treinado: m.tr, discreta: temPoder('Magia Discreta'), estilo: temPoder('Estilo de Combate Arcano') && !S.escolhas.estiloArcano, arm: a.n };
  }
  function armaduraArcanaTxt(pmCusto) {
    const r = armaduraArcana(); if (!r) return '';
    if (r.isento) return `<span><b>Armadura:</b> ${esc(r.isento)}</span>`;
    const cd = pmCusto != null ? `CD ${20 + pmCusto}` : 'CD 20 + custo em PM';
    return `<span class="aviso-txt"><b>Armadura (${esc(r.arm)}):</b> magias arcanas exigem Misticismo ${r.treinado ? sinal(r.bonus) : '(sem treino: não pode tentar)'} contra ${cd}${r.pen ? `, já com penalidade ${r.pen}` : ''}; se falhar, a magia não funciona e os PM são gastos.${r.discreta ? ' Magia Discreta (+2 PM) dispensa o teste.' : ''}${r.estilo ? ' Encouraçado Místico dispensa o teste.' : ''}</span>`;
  }
  const TIPOS_MAG = 'ácido|eletricidade|fogo|frio|luz|trevas|essência|impacto|corte|perfuração|psíquico|sônico|veneno';
  const ELEM_ENERGIA = ['ácido', 'eletricidade', 'fogo', 'frio', 'luz', 'trevas', 'essência', 'psíquico', 'sônico'];
  const RE_LISTA_TIPOS = `((?:${TIPOS_MAG})(?:,\\s*(?:${TIPOS_MAG}))*,?\\s+(?:ou|e)\\s+(?:${TIPOS_MAG}))`;
  const lerTipos = s => String(s || '').split(/,\s*|\s+(?:ou|e)\s+/).map(x => x.trim().toLowerCase()).filter(x => new RegExp(`^(${TIPOS_MAG})$`).test(x));
  const CACHE_DANO = new Map();
  // dano básico da magia, lido do texto. Magias com mais de um tipo viram partes: Coluna de Chamas = 6d6 fogo + 6d6 luz.
  // alts: alternativas ("bola de fogo ou relâmpago"); escolha: tipos que o conjurador escolhe.
  // magias cujo dano o texto descreve em várias formas (fenômenos, sopro do elemento do dragão)
  const DANO_ESP = {
    'Momento de Tormenta': () => { const alts = [{ dado: '6d4', tipo: 'ácido', attr: '' }, { dado: '6d8', tipo: 'eletricidade', attr: '' }, { dado: '4d6', tipo: 'psíquico', attr: '' }]; return { partes: [alts[0]], alts }; },
    'Transformação em Dragão': () => ({ partes: [{ dado: '8d6+8', tipo: '', attr: '' }], escolha: [...new Set(Object.values(MESTRES_DRACO))], obs: 'sopro (cone de 9m), uma vez por rodada' })
  };
  function danoMagia(sp) {
    if (!sp) return null;
    if (CACHE_DANO.has(sp.n)) return CACHE_DANO.get(sp.n);
    const d = String(sp.d || ''), frases = d.split(/(?<=[.!?])\s+/);
    const re = new RegExp(`(\\d+d\\d+(?:\\s*\\+\\s*\\d+)?)(\\s*\\+\\s*(?:sua|seu) (?:Força|Destreza|Constituição|Inteligência|Sabedoria|Carisma))?\\s+(?:pontos? )?de dano(?: (?:de|do tipo) (${TIPOS_MAG}|seu respectivo tipo))?`, 'gi');
    let r = null;
    for (const f of frases) {
      const ms = [...f.matchAll(re)];
      if (!ms.length) continue;
      const partes = ms.map(m => { const at = m[2] && Object.entries(ATTR_NOME).find(([k]) => m[2].includes(k)); return { dado: m[1].replace(/\s+/g, ''), tipo: /respectivo/.test(m[3] || '') ? '' : (m[3] || '').toLowerCase(), attr: at ? at[1] : '' }; });
      r = { partes };
      // "bola de fogo (10d6 de fogo) ou relâmpago (10d6 de eletricidade)": alternativas
      if (ms.length > 1 && ms.slice(1).some((m, i) => /\bou\b/.test(f.slice(ms[i].index + ms[i][0].length, m.index)))) { r.alts = partes; r.partes = [partes[0]]; }
      // Barragem Elemental: cada esfera causa dano "de seu respectivo tipo"
      if (/respectivo tipo/.test(ms[0][3] || '')) { const ts = lerTipos((d.match(new RegExp('esferas?, de ' + RE_LISTA_TIPOS, 'i')) || [])[1]); if (ts.length) { r.alts = ts.map(t => ({ dado: partes[0].dado, tipo: t, attr: '' })); r.partes = [r.alts[0]]; } }
      break;
    }
    if (!r) { const m = d.match(new RegExp(`dano de (${TIPOS_MAG}) igual a (\\d+d\\d+(?:\\s*\\+\\s*\\d+)?)`, 'i')); if (m) r = { partes: [{ dado: m[2].replace(/\s+/g, ''), tipo: m[1].toLowerCase(), attr: '' }] }; }
    if (DANO_ESP[sp.n]) r = DANO_ESP[sp.n]();
    if (r) {
      // tipo a escolher ("à sua escolha entre ácido, eletricidade, fogo ou frio") quando a parte não tem tipo fixo
      const esc = d.match(new RegExp(`(?:a|à) sua escolha entre ${RE_LISTA_TIPOS}`, 'i')) || d.match(new RegExp(`(?:tipo de dano|dano)[^.]{0,30}?(?:a|à) sua escolha[^.]{0,20}?${RE_LISTA_TIPOS}`, 'i'));
      if (esc && r.partes.some(p => !p.tipo)) r.escolha = lerTipos(esc[1]);
      if (r.alts) r.escolha = r.alts.map(p => p.tipo).filter(Boolean);
      const p0 = r.partes[0];
      Object.assign(r, { dado: p0.dado, tipo: p0.tipo, attr: p0.attr });
      r.tiposTodos = [...new Set([...(r.alts || r.partes).map(p => p.tipo), ...(r.escolha || []), ...aprsMagia(sp).flatMap(a => a.mudaTipo || [])].filter(Boolean))];
    }
    CACHE_DANO.set(sp.n, r);
    return r;
  }
  // cura básica ("recupera 2d8+2 pontos de vida", "cura 4d8 PV")
  function curaMagia(sp) {
    const m = String((sp || {}).d || '').match(/(?:recupera|cura|curam)\s+(\d+d\d+(?:\s*\+\s*\d+)?)\s+(?:pontos de vida|PV)/i);
    return m ? { dado: m[1].replace(/\s+/g, '') } : null;
  }
  // aprimoramentos lidos do texto: custo, truque, requisito de círculo, "aumenta" (acumula), restrição "Apenas X",
  // aumentos de dano por tipo e troca de tipo de dano
  const CACHE_APR = new Map();
  function aprsMagia(sp) {
    if (!sp) return [];
    if (CACHE_APR.has(sp.n)) return CACHE_APR.get(sp.n);
    const r = (sp.apr || []).map((t, i) => {
      const m = String(t).match(/^(Truque|\+\s?(\d+)\s?PM)\s*(?:\(([^)]*)\))?\s*:\s*([\s\S]*)$/);
      const txt = m ? m[4] : String(t), truque = !!m && m[1] === 'Truque';
      const danos = [];
      if (/^aumenta[^.]*\bdano\b/i.test(txt.trim()) && !/dano (?:causado pela arma|do efeito|da esfera|por rodada|das rajadas)/i.test(txt.split(/\be\b/)[0])) {
        const re = new RegExp(`(?:dano(?: de (${TIPOS_MAG}))?[^.+]{0,40}?)?\\+(\\d+d\\d+(?:\\s*\\+\\s*\\d+)?)(?:\\s+(?:pontos? )?de (${TIPOS_MAG}))?`, 'gi');
        for (const x of txt.split(/\s\(/)[0].matchAll(re)) danos.push({ dado: x[2].replace(/\s+/g, ''), tipo: (x[3] || x[1] || '').toLowerCase() });
        if (/dano inicial/i.test(txt) && danos.length > 1) danos.splice(1);
      }
      const dadoMesmo = (txt.match(/^aumenta o dano em \+(\d+) dados? do mesmo tipo/i) || [])[1];
      const mudaDado = (txt.trim().match(/^muda o dano para (\d+d\d+(?:\s*\+\s*\d+)?)\s*\./i) || [])[1];
      const mt = txt.match(new RegExp(`muda o (?:tipo d[eo] )?dano(?: [^.]{0,40}?)? para (?:${RE_LISTA_TIPOS}|(${TIPOS_MAG}))`, 'i'));
      return { i, t: txt, pm: truque ? 0 : +((m && m[2]) || 0), truque, so: m && m[3] ? m[3].replace(/^Apenas\s+/i, '') : '', req: +((txt.match(/Requer (\d)\s*[º°o]? círculo/i) || [])[1] || 0), acumula: /^aumenta/i.test(txt.trim()), muda: /^muda/i.test(txt.trim()), danos, dadoMesmo: +dadoMesmo || 0, mudaDado: mudaDado ? mudaDado.replace(/\s+/g, '') : '', dano: danos[0] ? danos[0].dado : '', mudaTipo: mt ? (mt[1] ? lerTipos(mt[1]) : [mt[2].toLowerCase()]) : null, ataque: /ataque corpo a corpo contra|faz(?:er)? um ataque/i.test(txt) };
    });
    CACHE_APR.set(sp.n, r);
    return r;
  }
  // efeito de cada esotérico em punho numa magia. tem(t): a magia causa dano do tipo t (já com trocas de tipo e Zênite Teúrgico)
  function modsEsoterico(o, sp, dm, tem) {
    tem = tem || (t => !!dm && (dm.tiposTodos || []).includes(t));
    const it = o.it, x = itemDe(it) || {}, n = norm(x.n || it.n), out = [], arc = tipoConj(sp) === 'Arcana', div = tipoConj(sp) === 'Divina', f = x.n || it.n;
    const add = (e) => out.push(Object.assign({ n: f, fonte: 'esotérico', auto: true }, e));
    if (n === 'bolsa de po' && /Encantamento|Ilusão/.test(sp.esc)) add({ aprPM: 2, txt: '+2 PM para aprimoramentos' });
    if (n === 'cajado arcano' && arc) add({ limite: 1, cd: 1, txt: '+1 CD e +1 no limite de PM' });
    if (n === 'cetro elemental') { const e = ELEM_DRACO.includes(it.elem) ? it.elem : 'fogo'; if (tem(e)) add({ dadoExtra: 1, elem: e, txt: `+1 dado de dano do mesmo tipo (${e})` }); }
    if (n === 'costela de lich' && dm) add({ dados: [{ d: '1d6', tipo: 'trevas' }], txt: '+1d6 de dano de trevas' });
    if (n === 'medalhao de prata' && /pessoal/i.test(sp.alc || '')) add({ pmMenos: 1, txt: '–1 PM (alcance pessoal)' });
    if (n === 'orbe cristalino' && arc) add({ limite: 1, txt: '+1 no limite de PM' });
    if (n === 'tomo hermetico' && arc && it.escola === sp.esc) add({ cd: 2, txt: '+2 CD (' + sp.esc.toLowerCase() + ')' });
    if (n === 'varinha arcana' && arc) add({ cd: 1, txt: '+1 CD' });
    if (n === 'contas de oracao' && div) add({ limite: 1, txt: '+1 no limite de PM' });
    if (n === 'estola' && div && it.magia === sp.n) add({ cd: 2, txt: '+2 CD' });
    if (n === 'ostensorio santificado' && it.magia === sp.n) add({ auto: false, pmMenos: 1, acum: true, txt: '–1 PM se o alvo for devoto do seu deus' });
    if (n === 'turibulo ungido' && /raio|área|esfera|cone|cubo|quadrado|linha/i.test(sp.alvo || '')) add({ txt: 'área +1,5m' });
    if (n === 'dedo de ente') add({ txt: 'role 1d4 ao gastar PM: no 4, recupera 1 PM' });
    if (n === 'mandala onirica' && /Vontade/.test(sp.res || '')) add({ txt: '1 PM temporário se um inimigo falhar na Vontade' });
    if (n === 'ankh solar' && sp.res) add({ auto: false, pmMais: 2, txt: '+2 PM: quem falhar na resistência não recupera PV por 1 rodada' });
    if (n === 'tomo de guerra' && sp.esc === 'Evocação') add({ aprPM: 1, txt: '+1 PM para aprimoramentos (evocação)' });
    if (n === 'tomo do rancor' && dm) { const t = it.tipoRancor || 'corte'; add({ auto: false, pmMais: 2, dados: [{ d: '2d8+2', tipo: t }], txt: `+2 PM: +2d8+2 de dano de ${t}` }); }
    if (n === 'pilao conspurcado' && /Encantamento|Necromancia/.test(sp.esc)) add({ pmMenos: 1, cd: 2, txt: '–1 PM e +2 CD (encantamento e necromancia)' });
    if ((n === 'pilao conspurcado' || n === 'fragmento de filacterio') && dm) add({ dados: [{ d: '1d6', tipo: 'trevas' }], txt: '+1d6 de dano de trevas (costela de lich)' });
    // melhorias e material especial do próprio esotérico
    (it.mel || []).forEach(mel => {
      if (mel === 'Canalizador') add({ n: f + ' (canalizador)', limite: 1, txt: '+1 no limite de PM' });
      if (mel === 'Energético' && dm) add({ n: f + ' (energético)', dados: ['1d6'], txt: '+1d6 de dano do mesmo tipo' });
      if (mel === 'Harmonizado' && it.magia === sp.n) add({ n: f + ' (harmonizado)', pmMenos: 1, txt: '–1 PM (magia harmonizada no item)' });
      if (mel === 'Poderoso') add({ n: f + ' (poderoso)', cd: 1, txt: '+1 CD' });
    });
    if (it.mat === 'Mitral') add({ n: f + ' (mitral)', auto: false, pmMais: 2, cd: 2, txt: '+2 PM: +2 CD' });
    if (it.mat === 'Adamante' && dm) add({ n: f + ' (adamante)', auto: false, pmMais: 1, rerrola: 1, txt: '+1 PM: rola de novo os 1 no dano' });
    if (it.mat === 'Gelo eterno' && tem('frio')) add({ n: f + ' (gelo eterno)', rerrola: 1, elem: 'frio', txt: 'rola de novo os 1 no dano de frio' });
    if (it.mat === 'Aço-rubi' && dm) add({ n: f + ' (aço-rubi)', txt: 'ignora RD 10 e imunidade de lefeu' });
    if (it.mat === 'Casco de monstro') add({ n: f + ' (casco de monstro)', txt: 'RD 5 contra o próximo dano até sua próxima rodada' });
    if (it.mat === 'Couraça de Kaiju' && dm) add({ n: f + ' (couraça de kaiju)', auto: false, pmMais: 2, txt: '+2 PM: ignora efeitos dos alvos que reduzem o dano (Durão, Evasão…)' });
    if (it.mat === 'Couro de Bulette' && tem('ácido')) add({ n: f + ' (couro de bulette)', rerrola: 1, elem: 'ácido', txt: 'rola de novo os 1 no dano de ácido' });
    if (it.mat === 'Cristal de Sol' && tem('fogo')) add({ n: f + ' (cristal de sol)', auto: false, pmMais: 1, txt: '+1 PM: quem falhar fica em chamas (ou +1d6 nas chamas)' });
    if (it.mat === 'Lanajuste' && tem('corte')) add({ n: f + ' (lanajuste)', rerrola: 1, elem: 'corte', txt: 'rola de novo os 1 no dano de corte' });
    if (it.mat === 'Prata' && dm) add({ n: f + ' (prata)', auto: false, fixo: 2, txt: '+2 de dano contra espíritos e mortos-vivos' });
    if (it.mat === 'Quitina Razza' && dm) add({ n: f + ' (quitina razza)', txt: 'cada dado básico no máximo rola mais um dado' });
    if (it.mat === 'Pena de Kraken') out.filter(e => !/\(/.test(e.n) || e.n === f).forEach(e => { let k = 0; ['cd', 'limite', 'aprPM'].forEach(q => { if (e[q] > 0) { e[q]++; k++; } }); if (k) e.txt += ' (+1 pela pena de kraken)'; });
    return out;
  }
  // catalisadores (Livro Básico p. 163; Heróis, Deuses e Ameaças de Arton)
  const CATAL = {
    'baga-de-fogo': (sp, c) => c.dm && { dados: [{ d: '1d6', tipo: 'fogo' }], txt: '+1d6 de dano de fogo' },
    'dente-de-dragao': (sp, c) => c.dm && { dadoExtra: 1, txt: '+1 dado de dano do mesmo tipo' },
    'essencia abissal': (sp, c) => c.tem('fogo') && { faceUp: 1, elem: 'fogo', txt: 'dados de fogo sobem uma categoria' },
    'liquen lilas': (sp, c) => c.dm && { dados: [{ d: '1d6', tipo: 'frio' }], txt: '+1d6 de dano de frio' },
    'terra de cemiterio': (sp, c) => c.dm && { dados: [{ d: '1d6', tipo: 'trevas' }], txt: '+1d6 de dano de trevas' },
    'musgo purpura': sp => sp.esc === 'Ilusão' && { cd: 2, txt: '+2 CD (ilusão)' },
    'ossos de monstro': sp => sp.esc === 'Necromancia' && { cd: 2, txt: '+2 CD (necromancia)' },
    'saco de sal': sp => sp.esc === 'Abjuração' && { cd: 2, txt: '+2 CD (abjuração)' },
    'po de cristal': sp => sp.esc === 'Encantamento' && { pmMenos: 1, txt: '–1 PM (encantamento)' },
    'po de giz': sp => sp.esc === 'Convocação' && { pmMenos: 1, txt: '–1 PM (convocação)' },
    'seixo de ambar': sp => sp.esc === 'Transmutação' && { pmMenos: 1, txt: '–1 PM (transmutação)' },
    'lantejoula': sp => sp.esc === 'Ilusão' && { pmMenos: 1, txt: '–1 PM (ilusão)' },
    'ramo verdejante': (sp, c) => c.cura && { curaPorDado: 1, txt: '+1 PV por dado de cura' },
    'flor de orlyn': (sp, c) => c.cura && { txt: 'uma segunda criatura recupera metade da cura' },
    'essencia fantasmal': (sp, c) => c.dm && { txt: 'ignora 5 pontos de RD' },
    'cristal reflexivo': sp => sp.esc === 'Adivinhação' && { txt: 'duplica as propriedades divinatórias' },
    'noz saltadora': () => ({ txt: 'depois de lançar, teletransporte de 4,5m' }),
    'presa de hyninn': () => ({ txt: '25% de chance de ignorar ataques e efeitos por 1 rodada' }),
    'agua benta': (sp, c) => c.tc === 'Divina' && { cd: 2, dadoExtra: c.dm ? 2 : 0, txt: 'contra abissais e mortos-vivos: –2 na resistência e +2 dados de dano' },
    'favo de mel': (sp, c) => c.tc === 'Divina' && { txt: 'remove uma condição de cansaço de um alvo' },
    'fitilho consagrado': (sp, c) => c.tc === 'Divina' && { aprPM: 1, txt: '+1 PM para aprimoramentos' },
    'frasco de luz': (sp, c) => (c.tem('luz') || /\bluz\b/i.test(sp.n + ' ' + sp.d)) && { cd: 2, txt: '+2 CD (luz)' },
    'pedra de sombras': (sp, c) => (c.tem('trevas') || /trevas|escurid|sombra/i.test(sp.n)) && { pmMenos: 1, txt: '–1 PM (trevas)' },
    'pena de anjo': (sp, c) => c.tc === 'Divina' && { txt: 'os alvos recuperam 1d8 PV' },
    'vela eclesiastica': (sp, c) => c.tc === 'Divina' && /sustentada/i.test(sp.dur || '') && { txt: 'não conta no limite de magias sustentadas' },
    'corrosivo mineral': (sp, c) => c.tem('ácido') && { faceUp: 1, elem: 'ácido', txt: 'dados de ácido sobem uma categoria' },
    'gelo extremo': (sp, c) => c.tem('frio') && { faceUp: 1, elem: 'frio', txt: 'dados de frio sobem uma categoria' },
    'raio cristalizado': (sp, c) => c.tem('eletricidade') && { faceUp: 1, elem: 'eletricidade', txt: 'dados de eletricidade sobem uma categoria' },
    'pedaco de lingua': sp => /Fortitude/i.test(sp.res || '') && { cd: 1, txt: '+1 CD (Fortitude)' }
  };
  // parceiros com o efeito ligado (Livro Básico p. 260; Ameaças e Bestiário de Arton)
  const parceirosOn = () => (S.parceiros || []).map((x, i) => ({ x, i, nv: x.nv || 0, t: x.tipo, nome: parceiroNome(x, i) })).filter(o => { const st = efxEstado(efxChave('c', o.nome)); return st.on === undefined || !!st.on; });
  // magias que parceiros especiais permitem lançar: [nível mínimo, magia, atributo-chave, desconto se aprendida]
  const PARC_MAG = { 'Unicórnio': [1, 'Purificação', '', true], 'Verilêmur': [0, 'Círculo da Justiça', 'SAB', true], 'Lagarto-elétrico': [1, 'Toque Chocante', '', true], 'Canifado': [1, 'Leque Cromático', 'CAR', false] };
  const COND_MOV = /enredad|imóve|\blent[oa]s?\b|paralisad|agarrad/i;
  const nPoderesDist = () => slotsAtivos().filter(s => (poderDoSlot(s) || {}).tipo === 'Distinção').length;
  const slotsDoPoder = nome => slotsAtivos().filter(s => norm((poderDoSlot(s) || {}).n || s.n) === norm(nome));
  // elemento do mestre do dracomante real (Behluga: frio ou luz; Benthos: ácido; Hydora: eletricidade; Mzzileyn e Tarso: trevas; Sckhar: fogo; Zadbblein: veneno)
  const MESTRES_DRACO = { 'Behluga (frio)': 'frio', 'Behluga (luz)': 'luz', 'Benthos': 'ácido', 'Hydora': 'eletricidade', 'Mzzileyn': 'trevas', 'Sckhar': 'fogo', 'Tarso': 'trevas', 'Zadbblein': 'veneno' };
  const elemDraco = () => S.distincao === 'Dracomante Real' ? MESTRES_DRACO[S.escolhas.dracoMestre] || '' : '';
  // modificadores de uma magia: linhagem, poderes, distinção, esotéricos. auto = sempre valem; os outros são opções ao conjurar.
  // ctx.tipos: tipos de dano finais (depois de escolhas e trocas). elem: o efeito só vale para a parte do dano daquele tipo.
  function modsMagia(sp, ctx) {
    if (!sp) return [];
    ctx = ctx || {};
    const out = [], at = atributos(), meta = metaMagia(sp), key = meta.attr, dm = danoMagia(sp), l = linhagem(), h = heranca(), cm = circuloMax(), tc = tipoConj(sp);
    const orig = dm ? dm.tiposTodos : [];
    const tipos = ctx.tipos || (dm ? dm.partes.map(p => p.tipo).filter(Boolean) : []);
    const zenite = !!dm && temPoder('Zênite Teúrgico');
    const tem = t => !!dm && !!t && (tipos.includes(t) || zenite);
    const add = e => out.push(Object.assign({ auto: true }, e));
    const nDist = nPoderesDist();
    const cura = curaMagia(sp);
    // linhagem do feiticeiro (Livro Básico, p. 39; Deuses de Arton, p. 33)
    if (l === 'Dracônica') {
      const e = elemLinhagem();
      if (h >= 2 && tem(e)) add({ n: 'Herança dracônica', fonte: 'linhagem', pmMenos: 1, porDado: 1, elem: e, txt: `–1 PM e +1 por dado (${e})` });
      if (temPoder('Apoteose Dracônica') && tem(e)) add({ n: 'Apoteose Dracônica', fonte: 'poder', porDado: 1, elem: e, txt: `+1 por dado (${e}); metade do dano contra imunes` });
    }
    if (l === 'Feérica' && h >= 2 && /Encantamento|Ilusão/.test(sp.esc)) add({ n: 'Herança feérica', fonte: 'linhagem', pmMenos: 1, cd: 2, txt: '–1 PM e +2 CD' });
    if (l === 'Rubra' && h >= 2 && (S.escolhas.rubraMagias || []).includes(sp.n)) add({ n: 'Herança rubra', fonte: 'linhagem', pmMenos: 1, txt: '–1 PM' });
    if (l === 'Abençoada' && h >= 2 && sp.tipo === 'Divina' && sp.c <= at.SAB) add({ n: 'Herança abençoada', fonte: 'linhagem', pmMenos: 1, txt: '–1 PM' });
    // magia concedida (raça, poder, origem) aprendida de novo pela classe: –1 PM
    const conc = magiasConcedidas().find(x => x.sp.n === sp.n);
    if (conc && conc.f.desconto && S.magias.includes(sp.n)) add({ n: conc.f.n, fonte: 'aprendida de novo', pmMenos: 1, txt: '–1 PM (também aprendida pela classe)' });
    // poderes com escolha de magia guardada no próprio poder
    const focos = slotsDoPoder('Foco em Magia').filter(s => s.magia === sp.n).length;
    if (focos) add({ n: 'Foco em Magia', fonte: 'poder', pmMenos: focos, acum: true, txt: `–${focos} PM (cumulativo)` });
    if (slotsDoPoder('Especialização em Magia').some(s => s.magia === sp.n)) add({ n: 'Especialização em Magia', fonte: 'poder', cd: 2, txt: '+2 CD' });
    if (slotsDoPoder('Acólito Escudeiro').some(s => s.magia === sp.n) && sp.c === 1) add({ n: 'Acólito Escudeiro', fonte: 'poder', pmMenos: 1, txt: '–1 PM' });
    if (temPoder('Especialista em Escola') && S.escolhas.escolaEsp === sp.esc) add({ n: 'Especialista em Escola', fonte: 'poder', cd: 2, txt: '+2 CD' });
    if (temPoder('Mestre em Escola') && (S.escolhas.escolaMestre || S.escolhas.escolaEsp) === sp.esc) add({ n: 'Mestre em Escola', fonte: 'poder', pmMenos: 1, txt: '–1 PM' });
    if (temPoder('Arcano de Batalha') && dm) {
      const vb = esotericosEmPunho().some(o => norm(o.it.n) === 'varinha armamentista') ? 2 : 0;
      const inf = temPoder('Infantaria Arcana') && esotericosEmPunho().length ? nDist : 0;
      add({ n: 'Arcano de Batalha', fonte: 'poder', attr: key, fixo: vb + inf, txt: `+${key} no dano${vb ? ' (+2 varinha armamentista)' : ''}${inf ? ` (+${inf} Infantaria Arcana)` : ''}` });
    }
    if (temPoder('Fortalecimento Arcano')) add({ n: 'Fortalecimento Arcano', fonte: 'poder', cd: cm >= 4 ? 2 : 1, txt: `+${cm >= 4 ? 2 : 1} CD` });
    if (temPoder('Aspecto do Inverno') && tem('frio')) add({ n: 'Aspecto do Inverno', fonte: 'poder', porDado: 1, elem: 'frio', txt: '+1 por dado (frio)' });
    if (temPoder('Magia Ilimitada')) add({ n: 'Magia Ilimitada', fonte: 'poder', limite: at[key] || 0, txt: `+${at[key] || 0} no limite de PM` });
    if (temPoder('Xamã Místico')) add({ n: 'Xamã Místico', fonte: 'poder', cd: 1, txt: '+1 CD' });
    if (temPoder('Presente dos Deuses') && tc === 'Divina') {
      const sumo = slotsDoPoder('Presente dos Deuses').some(s => (poderDoSlot(s) || {}).tipo === 'Distinção');
      if (sumo && classeMag()) add({ n: 'Presente dos Deuses', fonte: 'distinção', limite: at.SAB || 0, txt: `+${at.SAB || 0} no limite de PM (Sabedoria)` });
      const nCon = slotsAtivos().filter(s => (poderDoSlot(s) || {}).tipo === 'Concedido').length;
      if (!sumo && classesMagicas().some(o => o.c.n === 'Clérigo') && nCon >= 2) add({ n: 'Presente dos Deuses', fonte: 'poder', cd: Math.floor(nCon / 2), txt: `+${Math.floor(nCon / 2)} CD (${nCon} poderes concedidos)` });
    }
    if (temPoder('Evolução Espiritual') && tc === 'Divina' && nDist) add({ n: 'Evolução Espiritual', fonte: 'distinção', cd: nDist, txt: `+${nDist} CD (poderes da distinção)` });
    const ed = elemDraco();
    if (temPoder('Afinidade Dracônica') && ed && tem(ed)) add({ n: 'Afinidade Dracônica', fonte: 'distinção', cd: 2, elem: ed, txt: `+2 CD (${ed}, elemento do seu mestre)` });
    if (temPoder('Majestade Elemental') && ed && tem(ed)) add({ n: 'Majestade Elemental', fonte: 'distinção', elem: ed, txt: 'ignora até 20 de RD; metade do dano contra imunes' });
    if (temPoder('Mago Branco') && cura) add({ n: 'Mago Branco', fonte: 'poder', pmMenos: 1, curaPorDado: 1, txt: '–1 PM e +1 PV por dado de cura' });
    // marca da distinção
    const dist = S.distincao;
    if (dist === 'Guerreiro Mágico' && dm) add({ n: 'Arma Arcana', fonte: 'distinção', auto: S.equip.armas.some(n => !/Distância/.test((ARMAS.find(w => w.n === n) || {}).cat || '')), fixo: 2, txt: '+2 no dano empunhando arma corpo a corpo' });
    if (dist === 'Mago da Ordem do Vazio' && tc === 'Arcana') add({ n: 'Componente Especial', fonte: 'distinção', cd: 2, txt: '+2 CD (usando o componente especial)' });
    if (dist === 'Mago de Batalha de Wynlla' && esotericosEmPunho().length) add({ n: 'Armamento Esotérico', fonte: 'distinção', cd: 1, txt: '+1 CD (lançada com esotérico)' });
    if (dist === 'Chapéu-Preto' && /\bmedo\b|apavorad|abalad|amedront/i.test(sp.d || '')) add({ n: 'Esse Maldito Chapéu', fonte: 'distinção', cd: 2, txt: '+2 CD (efeito de medo)' });
    // Dracomante Real, Mestre Dracônico (Heróis de Arton, p. 154): +2 de dano ou perda de PV do tipo do mestre
    if (dist === 'Dracomante Real' && ed && tem(ed)) add({ n: 'Mestre Dracônico', fonte: 'distinção', fixo: 2, elem: ed, txt: `+2 de dano (${ed}, essência do seu mestre)` });
    if (dist === 'Sumo-Sacerdote' && tc === 'Divina') add({ n: 'Autoridade Divina', fonte: 'distinção', auto: slotsDoPoder('Autoridade Eclesiástica').length > 0, cd: 2, txt: '+2 CD em magias divinas (se já tinha Autoridade Eclesiástica)' });
    if (dist === 'Numeromante') add({ n: 'Matemágica para Iniciantes', fonte: 'distinção', auto: false, pmMenos: 1, txt: '–1 PM se a última magia da cena custou um quadrado perfeito (1, 4, 9, 16, 25…)' });
    // parceiros (Livro Básico, p. 260; Ameaças de Arton; Bestiário de Arton)
    parceirosOn().forEach(({ nv, t, nome }) => {
      const n = nome + ' (parceiro)';
      if (t === 'Adepto' && sp.c <= (nv ? 2 : 1)) add({ n, fonte: 'parceiro', pmMenos: 1, acum: nv === 2, txt: `–1 PM (magias de ${nv ? '1º e 2º círculos' : '1º círculo'}${nv === 2 ? ', cumulativo' : ''})` });
      if (t === 'Magivocador' && (dm || nv)) add({ n, fonte: 'parceiro', dadoExtra: dm ? (nv === 2 ? 2 : 1) : 0, cd: [0, 1, 2][nv], txt: [dm ? `+${nv === 2 ? 2 : 1} dado${nv === 2 ? 's' : ''} de dano do mesmo tipo` : '', nv ? `+${nv} CD` : ''].filter(Boolean).join(' e ') });
      if (t === 'Cocatriz' && COND_MOV.test(sp.d || '')) add({ n, fonte: 'parceiro', pmMenos: 1, acum: nv === 2, cd: nv ? 2 : 0, txt: `–1 PM${nv ? ' e +2 CD' : ''} (causa condição de movimento)${nv === 2 ? '; redução cumulativa' : ''}` });
      if (t === 'Unicórnio' && nv === 2 && cura) add({ n, fonte: 'parceiro', curaFaceUp: 1, txt: 'dados de cura sobem um passo' });
      if (t === 'Verilêmur' && nv === 2 && sp.n === 'Círculo da Justiça') add({ n, fonte: 'parceiro', cd: 5, txt: '+5 CD' });
    });
    if (dist === 'Mestre Mahou-Jutsu') add({ n: 'Palma Mística', fonte: 'distinção', auto: false, cd: 2, txt: '+2 CD com uma mão livre' });
    // Eiradaan: Magia Instintiva (+1 PM em aprimoramentos, não cumulativo)
    if ((raca() || {}).n === 'Eiradaan' && tc === 'Arcana') add({ n: 'Magia Instintiva', fonte: 'raça', aprPM: 1, nc: true, txt: '+1 PM para aprimoramentos (não cumulativo)' });
    // familiares elementais: +1 PM para aprimoramentos em magias do elemento
    [['Familiar de Luz', 'luz'], ['Familiar de Trevas', 'trevas']].forEach(([p, e]) => { if (temPoder(p) && (tem(e) || new RegExp('\\b' + e + '\\b', 'i').test(sp.d || ''))) add({ n: p, fonte: 'poder', aprPM: 1, txt: `+1 PM para aprimoramentos (${e})` }); });
    if (temPoder('Familiar de <Elemento>')) add({ n: 'Familiar elemental', fonte: 'poder', auto: false, aprPM: 1, txt: '+1 PM para aprimoramentos se a magia gerar efeito do seu elemento' });
    // opções ao conjurar
    if (temPoder('Arcanista de Linha de Frente') && dm) add({ n: 'Arcanista de Linha de Frente', fonte: 'poder', auto: false, dadoExtra: 1, txt: 'contra adjacente: +1 dado e –2 na resistência' });
    if (temPoder('Magia Pungente')) add({ n: 'Magia Pungente', fonte: 'poder', auto: false, pmMais: 1, cd: 2, txt: '+1 PM: +2 CD' });
    if (temPoder('Urro Divino') && dm) add({ n: 'Urro Divino', fonte: 'poder', auto: false, pmMais: 1, attr: 'CON', min1: true, txt: '+1 PM: +Con no dano' });
    if (temPoder('Navegador Sagrado') && tc === 'Divina') add({ n: 'Navegador Sagrado', fonte: 'poder', auto: false, pmMenos: 2, txt: '–2 PM numa embarcação aquática' });
    if (temPoder('Oráculo da Natureza')) add({ n: 'Oráculo da Natureza', fonte: 'poder', auto: false, cd: 2, aprPM: 2, txt: 'conectado à natureza: +2 CD e +2 PM para aprimoramentos' });
    if (temPoder('Magia Sagrada/Profana') && tc === 'Divina' && dm) { add({ n: 'Magia Sagrada', fonte: 'poder', auto: false, pmMais: 1, mudaPara: 'luz', txt: '+1 PM: dano vira luz' }); add({ n: 'Magia Profana', fonte: 'poder', auto: false, pmMais: 1, mudaPara: 'trevas', txt: '+1 PM: dano vira trevas' }); }
    if (dist === 'Inquisidor de Wynna' && temPoder('Magia Sagrada') && dm) { const ext = Math.max(0, nDist - 1); add({ n: 'Magia Sagrada (inquisidor)', fonte: 'distinção', auto: false, pmMais: 2, cd: 2, dados: ['1d8'], txt: '+2 PM: +2 CD e +1d8' }); if (ext) add({ n: 'Magia Sagrada (+1d8 por poder)', fonte: 'distinção', auto: false, pmMais: ext, dados: [ext + 'd8'], txt: `+${ext} PM: +${ext}d8` }); }
    if (temPoder('Confluência Elemental') && orig.some(t => ELEM_DRACO.includes(t))) ELEM_DRACO.filter(e => !tipos.includes(e) || ctx.mudou === e).forEach(e => add({ n: 'Confluência → ' + e, fonte: 'poder', auto: false, pmMais: 2, mudaPara: e, txt: `+2 PM: dano vira ${e}` }));
    if (temPoder('Apoteose Rubra')) {
      if ((S.escolhas.apoteoseRubra || []).includes(sp.n) && dm) add({ n: 'Apoteose Rubra', fonte: 'poder', mudaPara: 'psíquico', txt: 'dano vira psíquico' });
      if (tem('psíquico') || (S.escolhas.apoteoseRubra || []).includes(sp.n)) add({ n: 'Apoteose Rubra (Tormenta)', fonte: 'poder', fixo: nPoderesTormenta(), txt: `+${nPoderesTormenta()} no dano psíquico (poderes da Tormenta)` });
    }
    if (zenite) add({ n: 'Zênite Teúrgico', fonte: 'distinção', txt: 'conta como todos os tipos de dano para efeitos de elemento' });
    if (temPoder('Proeminência Solar') && tem('fogo') && sp.res) add({ n: 'Proeminência Solar', fonte: 'poder', auto: false, pmMais: 1, txt: '+1 PM: quem falhar fica em chamas e lento' });
    if (temPoder('Gênese Elemental') && dm && cm >= 2) add({ n: 'Gênese Elemental', fonte: 'poder', auto: false, pmMais: 3, genese: true, apr: true, desc: (POWERS.find(p => p.n === 'Gênese Elemental') || {}).d || '', txt: `+3 PM: cria 1d4+${sp.c} capangas elementais (Pequenos, Def 15, dano 1d6+1 ${(tipos[0] || 'do tipo da magia')})` });
    if (temPoder('Supernova') && tem('fogo')) add({ n: 'Supernova', fonte: 'poder', auto: false, dados: ['1d12'], txt: 'gaste 5 PV: +1d12 (pode repetir)' });
    if (temPoder('Ingrediente Secreto') && dm && sp.res) add({ n: 'Ingrediente Secreto', fonte: 'distinção', auto: false, pmMais: 1, dados: [{ d: '2d6', tipo: 'essência' }], txt: '+1 PM: +2d6 de essência em quem falhar' });
    if (temPoder('Esplendor Vitorioso Inigualável') && dm) add({ n: 'Esplendor Vitorioso', fonte: 'distinção', auto: false, cd: at.CON || 0, txt: `gaste 10 PV: +${at.CON || 0} CD (Con) e + dano desarmado` });
    if (temPoder('Espírito dos Solstícios')) add({ n: 'Espírito dos Solstícios', fonte: 'poder', auto: false, pmMais: 4, maximiza: true, txt: '+4 PM: maximiza' });
    if (temPoder('Celebrar Ritual')) add({ n: 'Celebrar Ritual', fonte: 'poder', auto: false, ritual: true, txt: 'dobra o limite; execução 1 hora e T$ 10 por PM' });
    // poderes de aprimoramento com custo fixo (Magia Acelerada, Ampliada, Discreta…)
    slotsAtivos().forEach(s => { const p = poderDoSlot(s); if (!p || out.some(x => x.n === p.n)) return; const m = String(p.d || '').match(/Custo: \+(\d+) PM/); if (!m || p.tipo === 'Concedido' && !/magia/i.test(p.d)) return; add({ n: p.n, fonte: 'poder', auto: false, pmMais: +m[1], apr: true, desc: String(p.d).replace(/^Aprimoramento\s*/, ''), txt: `+${m[1]} PM: ` + String(p.d).replace(/^Aprimoramento\s*/, '').split(/(?<=\.)\s/)[0] }); });
    esotericosEmPunho().forEach(o => modsEsoterico(o, sp, dm, tem).forEach(e => out.push(e)));
    // catalisadores do inventário: opção ao conjurar (o catalisador é gasto)
    const vistosCat = new Set();
    S.equip.itens.forEach(it => { const k = norm(it.n), f = CATAL[k]; if (!f || it.ativo === false || vistosCat.has(k)) return; vistosCat.add(k); const e = f(sp, { dm, tem, tc, cura }); if (e) add(Object.assign({ n: it.n + ' (catalisador)', fonte: 'catalisador', auto: false }, e, { txt: e.txt + ' · gasta o item; um catalisador por magia' })); });
    return out;
  }
  // limite de PM por magia: nível na classe que dá a magia (Livro Básico, p. 224) ou nível de personagem
  function limitePM(sp, extras) {
    const c = classeMag(); const daClasse = sp && S.magias.includes(sp.n) && c;
    return (daClasse ? nivelClasse(c.n) : S.nivel) + (extras || 0);
  }
  const altaArcana = sp => nivelClasse('Arcanista') >= 20 && !(S.classe === 'Arcanista' && S.variante) && tipoConj(sp) === 'Arcana';
  const DADO_RE = /^(\d+)d(\d+)(?:\+(\d+))?$/;
  // conjura uma magia com aprimoramentos e opções: custo final, limite, CD e dano (por parte e tipo)
  function conjurar(sp, cfg) {
    cfg = cfg || {};
    const at = atributos(), meta = metaMagia(sp), key = meta.attr, aprs = aprsMagia(sp), esc0 = cfg.apr || {}, cm = circuloMax(), opcs = cfg.opcs || [];
    const truque = aprs.some(a => a.truque && +esc0[a.i]);
    const usados = [];
    aprs.forEach(a => { let q = +esc0[a.i] || 0; if (!q) return; if (truque && !a.truque) return; if (!a.acumula) q = 1; usados.push(Object.assign({}, a, { q, bloq: a.req > cm })); });
    // tipos finais do dano: escolha do conjurador, aprimoramento que troca o tipo, poder que converte
    const dm = danoMagia(sp);
    let partes = null, escolhaTipo = null;
    if (dm) {
      partes = (dm.alts ? [dm.alts.find(p => p.tipo === cfg.elem) || dm.alts[0]] : dm.partes).map(p => Object.assign({}, p));
      if (dm.escolha && !dm.alts) { const e = dm.escolha.includes(cfg.elem) ? cfg.elem : dm.escolha[0]; partes.forEach(p => { if (!p.tipo) p.tipo = e; }); }
      const ap = usados.find(a => a.mudaTipo);
      if (ap) { const e = ap.mudaTipo.includes(cfg.elem) ? cfg.elem : ap.mudaTipo[0]; partes.forEach(p => { p.tipo = e; }); if (ap.mudaTipo.length > 1) escolhaTipo = ap.mudaTipo; }
      if (!escolhaTipo && dm.escolha) escolhaTipo = dm.escolha;
    }
    const tipos0 = partes ? partes.map(p => p.tipo) : [];
    const mods0 = modsMagia(sp, { tipos: tipos0 });
    const conv = mods0.filter(x => x.mudaPara && (x.auto || opcs.includes(x.n))).pop();
    if (conv && partes) partes.forEach(p => { p.tipo = conv.mudaPara; });
    const mods = conv ? modsMagia(sp, { tipos: partes.map(p => p.tipo), mudou: conv.mudaPara }) : mods0;
    let umCat = false;
    const ativos = mods.filter(x => x.auto || opcs.includes(x.n)).filter(x => x.fonte !== 'catalisador' || (umCat ? false : (umCat = true)));
    const custoApr = usados.reduce((t, a) => t + a.pm * a.q, 0);
    const base = truque ? 0 : custoBaseMagia(sp);
    const pmMais = ativos.reduce((t, x) => t + (x.pmMais || 0), 0);
    const bruto = base + custoApr + pmMais;
    const aprLivre = ativos.filter(x => !x.nc).reduce((t, x) => t + (x.aprPM || 0), 0) + Math.max(0, ...ativos.filter(x => x.nc).map(x => x.aprPM || 0));
    const gratis = Math.min(custoApr, aprLivre);
    // Reduções de custo (Livro Básico, p. 227): não são cumulativas, salvo as que dizem "cumulativo"; das demais vale a maior
    const somaTudo = opc('reducoesAcum'), reds = ativos.filter(x => x.pmMenos);
    const redAc = reds.filter(x => x.acum || somaTudo), redNc = reds.filter(x => !(x.acum || somaTudo)).sort((a, b) => b.pmMenos - a.pmMenos);
    const reducao = redAc.reduce((t, x) => t + x.pmMenos, 0) + (redNc.length ? redNc[0].pmMenos : 0);
    const redIgn = redNc.slice(1).map(x => x.n);
    let pm = truque ? 0 : Math.max(bruto > 0 ? 1 : 0, bruto - gratis - reducao);
    const alta = (altaArcana(sp) || dominioMorte(sp)) && pm > 0; if (alta) pm = Math.max(1, Math.floor(pm / 2));
    const ritual = ativos.some(x => x.ritual);
    const limite = limitePM(sp, ativos.reduce((t, x) => t + (x.limite || 0), 0)) * (ritual ? 2 : 1);
    const gasto = bruto - gratis;
    const cd = (cdMagia(sp) || 0) + ativos.reduce((t, x) => t + (x.cd || 0), 0) + (+cfg.bCd || 0);
    // dano: cada parte com seus dados; efeitos de elemento só entram na parte do tipo certo
    let dano = null;
    if (partes && !truque) {
      const P = partes.map(p => { const m = p.dado.match(DADO_RE); return { tipo: p.tipo, nD: m ? +m[1] : 0, face: m ? +m[2] : 0, fixo: m && m[3] ? +m[3] : 0, extras: [], base: p.dado }; });
      const zen = ativos.some(x => x.n === 'Zênite Teúrgico');
      const achaP = t => (t && P.find(p => p.tipo === t)) || null;
      const linhas = [{ n: 'Dano básico', txt: partes.map(p => p.dado + (p.tipo ? ' ' + p.tipo : '')).join(' + ') }];
      const somaDados = (p, dd) => { const m = String(dd).match(DADO_RE); if (!m) return; if (+m[2] === p.face) p.nD += +m[1]; else p.extras.push(m[1] + 'd' + m[2]); p.fixo += +(m[3] || 0); };
      // "muda o dano para 4d6": troca os dados básicos da primeira parte (vale o maior escolhido)
      const md = usados.filter(a => a.mudaDado).sort((x, y) => y.pm - x.pm)[0];
      if (md) { const m = md.mudaDado.match(DADO_RE); if (m) { P[0].nD = +m[1]; P[0].face = +m[2]; P[0].fixo = +(m[3] || 0); linhas.push({ n: 'Aprimoramento', txt: `dano básico vira ${md.mudaDado}` }); } }
      usados.filter(a => a.dadoMesmo).forEach(a => P.forEach(p => { if (!p.face) return; p.nD += a.dadoMesmo * a.q; linhas.push({ n: 'Aprimoramento' + (a.q > 1 ? ' ×' + a.q : ''), txt: `+${a.dadoMesmo * a.q}d${p.face}${p.tipo ? ' ' + p.tipo : ''}` }); }));
      usados.forEach(a => a.danos.forEach(dd => {
        const p = achaP(dd.tipo) || P[0];
        for (let k = 0; k < a.q; k++) somaDados(p, dd.dado);
        linhas.push({ n: 'Aprimoramento' + (a.q > 1 ? ' ×' + a.q : ''), txt: `+${a.q > 1 ? a.q + '× ' : ''}${dd.dado}${p.tipo ? ' ' + p.tipo : ''}` });
      }));
      const alvos = x => x.elem ? P.filter(p => p.tipo === x.elem || zen).slice(0, x.dadoExtra ? 1 : 9) : [P[0]];
      ativos.forEach(x => {
        if (x.dadoExtra) alvos(x).forEach(p => { if (!p.face) return; p.nD += x.dadoExtra; linhas.push({ n: x.n, txt: `+${x.dadoExtra}d${p.face}${p.tipo ? ' ' + p.tipo : ''}` }); });
        (x.dados || []).forEach(dd => {
          const o = typeof dd === 'string' ? { d: dd } : dd;
          let p = o.tipo ? achaP(o.tipo) : (x.elem ? alvos(x)[0] : P[0]);
          if (!p && o.tipo) { const m = o.d.match(DADO_RE); p = { tipo: o.tipo, nD: 0, face: m ? +m[2] : 6, fixo: 0, extras: [], base: '' }; P.push(p); }
          if (!p) return;
          somaDados(p, o.d); linhas.push({ n: x.n, txt: `+${o.d} ${p.tipo || ''}`.trim() });
        });
        let fx = 0;
        if (x.attr) fx += x.min1 ? Math.max(1, at[x.attr] || 0) : (at[x.attr] || 0);
        if (x.fixo) fx += x.fixo;
        if (fx && !x.porDado) { const p = x.elem ? alvos(x)[0] : P[0]; if (p) { p.fixo += fx; linhas.push({ n: x.n, txt: sinal(fx) + (x.attr ? ` (${x.attr})` : '') }); } }
      });
      // catalisadores que sobem a categoria dos dados (d4→d6→d8→d10→d12)
      const SOBE = { 4: 6, 6: 8, 8: 10, 10: 12, 12: 12 };
      ativos.filter(x => x.faceUp).forEach(x => (x.elem ? P.filter(p => p.tipo === x.elem || zen) : P).forEach(p => { if (!p.face) return; const de = p.face; p.face = SOBE[p.face] || p.face; p.extras = p.extras.map(e => String(e).replace(/d(\d+)/, (m, f) => 'd' + (SOBE[f] || f))); linhas.push({ n: x.n, txt: `d${de} → d${p.face}${p.tipo ? ' ' + p.tipo : ''}` }); }));
      if (dm.attr) { P[0].fixo += at[dm.attr] || 0; linhas.push({ n: 'Atributo da magia', txt: sinal(at[dm.attr] || 0) + ' (' + dm.attr + ')' }); }
      // +N por dado: conta todos os dados da parte (inclusive os extras)
      const nDados = p => p.nD + p.extras.reduce((t, e) => t + +(String(e).match(/^(\d+)d/) || [0, 0])[1], 0);
      let porDadoTot = 0;
      ativos.filter(x => x.porDado).forEach(x => (x.elem ? P.filter(p => p.tipo === x.elem || zen) : P).forEach(p => { const v = x.porDado * nDados(p); p.fixo += v; porDadoTot += x.porDado; linhas.push({ n: x.n, txt: `+${x.porDado} × ${nDados(p)} dados = +${v}${p.tipo ? ' ' + p.tipo : ''}` }); }));
      const rer = ativos.filter(x => x.rerrola), max = ativos.some(x => x.maximiza);
      const R = P.map(p => {
        const s = somaDano(p.nD ? p.nD + 'd' + p.face : '', p.extras, p.fixo);
        let med = s.med;
        if (rer.some(x => !x.elem || x.elem === p.tipo || zen)) { const cnt = {}; String(s.txt).split(/\s*\+\s*/).forEach(t => { const m = t.match(/^(\d+)d(\d+)$/); if (m) cnt[m[2]] = (cnt[m[2]] || 0) + +m[1]; }); Object.entries(cnt).forEach(([f, q]) => { f = +f; med += q * ((f + 1) / 2 - 1) / f; }); }
        if (max) med = s.max;
        return { txt: s.txt, tipo: p.tipo, med: Math.round(med * 10) / 10, min: max ? s.max : s.min, max: s.max };
      });
      const tot = R.reduce((t, r) => ({ med: t.med + r.med, min: t.min + r.min, max: t.max + r.max }), { med: 0, min: 0, max: 0 });
      dano = { txt: R.map(r => r.txt + (R.length > 1 && r.tipo ? ' ' + r.tipo : '')).join(' + '), tipo: [...new Set(R.map(r => r.tipo).filter(Boolean))].join(' + '), partes: R, med: Math.round(tot.med * 10) / 10, min: tot.min, max: tot.max, porDado: porDadoTot, rer: rer.length > 0, maximiza: max, linhas, escolhaTipo, tipoEsc: escolhaTipo ? (partes[0] || {}).tipo : '' };
    }
    // cura
    let curaR = null; const cu = curaMagia(sp);
    if (cu && !truque) {
      const m = cu.dado.match(DADO_RE); let nD = m ? +m[1] : 0, fixo = m && m[3] ? +m[3] : 0; const face = m ? +m[2] : 0;
      usados.filter(a => /aumenta a cura/i.test(a.t)).forEach(a => { const x = a.t.match(/\+(\d+)d(\d+)(?:\s*\+\s*(\d+))?/); if (x) { nD += +x[1] * a.q; fixo += +(x[3] || 0) * a.q; } });
      const pdc = ativos.reduce((t, x) => t + (x.curaPorDado || 0), 0); fixo += pdc * nD;
      const fc = ativos.some(x => x.curaFaceUp) ? ({ 4: 6, 6: 8, 8: 10, 10: 12 })[face] || face : face;
      const s = somaDano(nD + 'd' + fc, [], fixo);
      curaR = { txt: s.txt, med: s.med, min: s.min, max: s.max };
    }
    const ataque = usados.some(a => a.ataque) || /faça um ataque|faz um ataque (corpo a corpo|à distância)/i.test(sp.d || '');
    // aprimoramentos que trocam a resistência por um golpe (Toque Chocante, Toque Vampírico…)
    const semRes = usados.some(a => /muda a resist[eê]ncias? para nenhum/i.test(a.t));
    const golpe = [sp.d, ...usados.map(a => a.t)].some(t => /dano do (seu )?ataque e da magia|dano da arma e da magia|ataque corpo a corpo contra o alvo\. Se acertar, causa o dano/i.test(t || ''));
    const res = semRes ? '' : String(sp.res || '').trim();
    const genese = ativos.some(x => x.genese) ? { qtd: `1d4+${sp.c}`, tipo: dano ? dano.tipo.split(' + ')[0] : '' } : null;
    return { sp, meta, usados, golpe, truque, base, custoApr, pmMais, gratis, reducao, alta, pm, bruto, gasto, limite, excede: gasto > limite, cd, dano, cura: curaR, res: truque ? '' : res, ataque, mods, ativos, cm, key, bloqReq: usados.some(a => a.bloq), genese, redIgn, redMaior: redNc[0] ? redNc[0].n : '' };
  }
  // ganchos de leitura para os testes automatizados (não alteram estado)
  window.__forjaMagia = { habAuto: x => habAuto(x), lerHabilidade: t => lerHabilidade(t), fontesMagia, lerConcPoder, concessoesPoder, slotsDefinidos, slotsAtivos, lerEfeitos, habsRaca, RACAS, ORIGENS, POWERS, efxVazio, pericia, deslocamento, defesa, penalidadeArmadura, defesasEspeciais, efTotais,  lerConcessao, fontesMagia, magiasConcedidas, danoMagia, aprsMagia, conjurar, modsMagia, metaMagia, magiaPermitida };
  function cargaMax() { return 10 + 2 * atributos().FOR + efeitosFicha().carga + (efTotais().carga || 0); }
  function cargaUsada() {
    const esp = x => { const v = parseFloat(String(x || '0').replace(',', '.')); return isNaN(v) ? 0 : v; };
    let t = 0;
    S.equip.armas.forEach(n => { const w = ARMAS.find(a => a.n === n); t += w ? esp(w.esp) : 1; });
    [itemArmadura(), itemEscudo()].forEach(a => { if (a) t += a.cat === 'Armaduras Pesadas' ? 5 : a.cat === 'Escudos' ? (a.n === 'Escudo pesado' ? 2 : 1) : 2; });
    S.equip.itens.forEach(i => { const it = ITENS.find(x => x.n === i.n); t += (it ? esp(it.esp) : 1) * (i.q || 1); });
    S.equip.magicos.forEach(() => { t += 1; });
    return t;
  }

  // ------------------------------------------------------------------ pré-requisitos
  const CLASS_WORDS = ['arcanista', 'bárbaro', 'bardo', 'bucaneiro', 'caçador', 'cavaleiro', 'clérigo', 'druida', 'guerreiro', 'inventor', 'ladino', 'lutador', 'nobre', 'paladino', 'treinador', 'frade', 'miragem', 'místico', 'samurai'];
  function partesPre(pre) {
    return String(pre || '').replace(/\.$/, '').split(/,\s*|;\s*|\s+e\s+(?=(?:[A-ZÁ-Ú\d]|treinad|devot))/).map(s => s.trim()).filter(Boolean);
  }
  function poderesPossuidos(ate) {
    const set = new Set();
    slotsAtivos().forEach(s => { if (s.lvl < ate || (s.lvl === ate && s.k.startsWith('x'))) set.add(norm(s.n)); });
    // habilidades de classe pela tabela
    habilidadesAte(ate - 0).forEach(h => set.add(norm(h)));
    (raca() || { feats: [] }).feats.forEach(f => set.add(norm(f.split(':')[0])));
    return set;
  }
  // Duplo Feérico (Atlas de Arton, p. 474): uma habilidade de 1º nível de outra classe, usada como se tivesse 1 nível nela
  function habsNivel1(c) {
    const t = TABELAS[c.table], raw = t ? String(t.levels[1] || '') : String(c.lv1 || '');
    const l = raw.split(/,\s*(?![^()]*\))|\s+e\s+/).map(x => x.replace(/\s*[+(].*$/, '').trim()).filter(Boolean).map(x => x.charAt(0).toUpperCase() + x.slice(1));
    if (c.magic && !l.some(x => /^Magias/i.test(x))) l.push('Magias');
    return [...new Set(l)].filter(x => !/^Poder de /i.test(x));
  }
  function duploHab() {
    if (S.origem !== 'Duplo Feérico') return null;
    const d = S.escolhas.duplo; if (!d || !d.c || !d.h) return null;
    const c = CLASSES.find(x => x.n === d.c); if (!c || classesPersonagem().some(o => o.c.n === c.n)) return null;
    const hc = (T.classes[c.n] || {}).hab || {}, k = Object.keys(hc).find(x => norm(x) === norm(d.h));
    return { cls: c.n, c, n: d.h, d: k ? hc[k].t : d.h === 'Magias' ? 'Você aprende uma única magia de 1º círculo dessa classe e recebe +1 PM, mas não soma o atributo-chave dessa habilidade nos PM.' : '' };
  }
  const temHabClasse = (nome, cls) => nivelClasse(cls) > 0 && habilidadesAte(S.nivel).some(h => norm(h) === norm(nome)) || ((duploHab() || {}).cls === cls && norm(duploHab().n) === norm(nome));
  function duploPainel() {
    const d = S.escolhas.duplo || {}, dh = duploHab();
    const minhas = classesPersonagem().map(o => o.c.n);
    const ops = CLASSES.filter(c => on(c.src) && !minhas.includes(c.n)).map(c => `<optgroup label="${esc(c.n)}">${habsNivel1(c).map(h => `<option value="${esc(c.n + '|' + h)}" ${d.c === c.n && d.h === h ? 'selected' : ''}>${esc(h)}</option>`).join('')}</optgroup>`).join('');
    return `<div class="og-duplo"><label>Habilidade de 1º nível de outra classe<select data-duplo><option value="">— escolher —</option>${ops}</select></label>
      ${dh ? `<div class="og-ben"><b>${esc(dh.n)}</b> <span class="tag">${esc(dh.cls)} 1º nível</span><p class="pequeno">${esc(dh.d || 'Consulte o livro da classe.')}</p>${dh.n === 'Magias' ? '<p class="pequeno muted">Escolha a magia na aba Magias (seção de magias de origem).</p>' : ''}</div>` : d.c && minhas.includes(d.c) ? '<p class="pequeno fora">Essa habilidade é de uma classe que você já tem: escolha outra.</p>' : ''}</div>`;
  }
  function habilidadesAte(n) {
    const out = [];
    classesPersonagem(n).forEach(({ c, niv }) => {
      const t = tabelaDe(c);
      if (t) { for (let i = 1; i <= niv; i++) String(t.levels[i] || '').split(/,\s*(?![^()]*\))/).forEach(x => out.push(x.replace(/\s*[+(].*$/, '').trim())); }
      else { out.push(...c.lv1.split(/,\s*|\s+e\s+/).map(x => x.replace(/\s*\(.*$/, ''))); if (niv >= 20) out.push(c.cap); }
      if (c.magic) out.push('Magias');
    });
    const dh = duploHab(); if (dh) out.push(dh.n.toLowerCase());
    return out.filter(Boolean);
  }
  function classeConta(nome) {
    const n = norm(nome);
    return classesPersonagem().some(o => norm(o.c.n) === n) || !!(variante() && norm(variante().n) === n);
  }
  function nivelClassePorNome(nome, ate) {
    const n = norm(nome);
    const c = CLASSES.find(x => norm(x.n) === n) || (variante() && norm(variante().n) === n ? classe() : null);
    return c ? nivelClasse(c.n, ate) : 0;
  }
  function avaliaCond(tok, ctx) {
    const t = tok.trim();
    let m;
    if ((m = t.match(/^(For|Des|Con|Int|Sab|Car)\s*([–-]?\d+)$/i))) {
      const a = ATTR_ABBR[m[1].toLowerCase()], v = num(m[2]);
      return { ok: ctx.attrs[a] >= v, txt: `${a} ${v}` };
    }
    if ((m = t.match(/^(\d+)\s*[º°o]?\s*nível de personagem/i))) return { ok: ctx.lvl >= +m[1], txt: t };
    if ((m = t.match(/^(\d+)\s*[º°o]?\s*nível de (\S+)/i))) {
      const cls = m[2].toLowerCase();
      if (CLASS_WORDS.includes(cls)) return { ok: nivelClassePorNome(cls, ctx.lvl) >= +m[1], txt: t };
      return { ok: ctx.lvl >= +m[1], txt: t, soft: true };
    }
    if ((m = t.match(/^treinad[oa]s? em (.+)$/i))) {
      const sk = m[1].replace(/\s*\(.*$/, '').trim();
      if (SKILL_NAMES.includes(sk)) return { ok: ctx.tr.has(sk), txt: t };
      return { ok: true, txt: t, soft: true };
    }
    if (SKILL_NAMES.includes(t.replace(/\s*\(.*$/, ''))) return { ok: ctx.tr.has(t.replace(/\s*\(.*$/, '')), txt: 'treinado em ' + t };
    if ((m = t.match(/^devot[oa] de (.+)$/i))) {
      const g = m[1];
      const deus = B.DEUSES.find(d => g.includes(d));
      if (deus) return { ok: S.divindade === deus, txt: t };
      if (/aceite paladinos/.test(g)) return { ok: B.PALADINO_DEUSES.includes(S.divindade), txt: t };
      return { ok: !!S.divindade, txt: t, soft: true };
    }
    if ((m = t.match(/^druida de (.+)$/i))) return { ok: S.classe === 'Druida' && (m[1] === 'Arton' ? /Arton/.test(S.divindade) : S.divindade === m[1]), txt: t };
    if (/^(magias|lançar magias|capacidade de lançar magias)$/i.test(t)) return { ok: !!classeMag(), txt: t };
    if ((m = t.match(/^(?:Caminho do Arcanista\s*\()?(Bruxo|Feiticeiro|Mago)\)?$/i))) return { ok: caminho().toLowerCase() === m[1].toLowerCase(), txt: t };
    if ((m = t.match(/^(Herança (?:Aprimorada|Superior))\s*\(linhagem (\S+)\)$/i))) { const l = norm(m[2]) === 'celestial' ? 'abencoada' : norm(m[2]).replace(/a$/, ''); return { ok: temPoder(m[1]) && norm(linhagem()).replace(/a$/, '') === l, txt: t }; }
    const magia = SPELLS.find(sp => norm(sp.n) === norm(t));
    if (magia) return { ok: ctx.mag.has(norm(magia.n)) && magia.c <= circuloMax(ctx.lvl), txt: t, magia: true };
    if (/^[a-zà-ú]/.test(t) || t.length > 45) return { ok: true, txt: t, soft: true };
    if (CLASS_WORDS.includes(t.toLowerCase())) return { ok: classeConta(t), txt: t };
    // nome de poder / habilidade
    const n = norm(t);
    const tem = ctx.pod.has(n) || [...ctx.pod].some(x => x && (x.startsWith(n) || n.startsWith(x)) && Math.min(x.length, n.length) > 5);
    return { ok: tem, txt: t, poder: true };
  }
  function avaliaPre(pre, lvl) {
    const ctx = { lvl, attrs: atributos(lvl - 1), tr: periciasTreinadas(), pod: poderesPossuidos(lvl), mag: new Set([...S.magias, ...S.magiasManuais.map(x => x.n)].map(norm)) };
    const falhas = [], suaves = [];
    partesPre(pre).forEach(parte => {
      const alts = parte.split(/\s+ou\s+/);
      const rs = alts.map(a => avaliaCond(a, ctx));
      if (rs.some(r => r.ok && !r.soft)) return;
      if (rs.every(r => r.soft)) { suaves.push(parte); return; }
      if (rs.some(r => r.ok)) { suaves.push(parte); return; }
      falhas.push(parte);
    });
    return { ok: falhas.length === 0, falhas, suaves };
  }
  function racaAceita(p) {
    if (p.tipo !== 'Raça') return true;
    const r = raca(); if (!r) return false;
    const lst = String(p.races || '');
    if (/várias/i.test(lst)) return true;
    const base = norm(r.n.split(/[ /(]/)[0]);
    return lst.split(/,\s*/).some(x => norm(x).split(' ')[0] === base || norm(r.n).includes(norm(x)));
  }
  function deusAceita(p, sl) {
    if (p.tipo !== 'Concedido') return true;
    if (sl && sl.deus) return String(p.gods || '').split(/,\s*/).includes(sl.deus);
    return !!S.divindade && String(p.gods || '').split(/,\s*/).includes(S.divindade);
  }
  function classeAceita(p, sl) {
    if (p.tipo !== 'Classe') return true;
    if (p.cls === '*') return true;
    const c = classe(); if (!c) return false;
    const v = variante();
    if (sl && sl.clsList) return sl.clsList.includes(p.cls) || (v && sl.clsList.includes(S.classe) && p.cls === v.n);
    if (sl && sl.cls) return p.cls === sl.cls || (sl.cls === S.classe && v && p.cls === v.n);
    return classeConta(p.cls);
  }

  // ------------------------------------------------------------------ definições (estilo Pathbuilder)
  const linhaDef = (r, v) => v || v === 0 ? `<p><b>${r}:</b> ${v}</p>` : '';
  const defLink = (tipo, nome, txt, id) => `<a href="#" class="deflink" data-def="${esc(tipo)}|${esc(nome)}${id ? '|' + esc(id) : ''}">${esc(txt || nome)}</a>`;
  const POD_TIPO_TXT = { Origem: 'Poder de origem', Classe: 'Poder de classe', Combate: 'Poder de combate', Destino: 'Poder de destino', Magia: 'Poder de magia', Tormenta: 'Poder da Tormenta', 'Raça': 'Poder de raça', Grupo: 'Poder de grupo', Concedido: 'Poder concedido', 'Distinção': 'Poder de distinção' };
  function deusesDaRaca(r) { const c0 = S.classe; return B.DEUSES.filter(d => { if (devRacaLivro(r, d) != null) return devRacaLivro(r, d); const dv = X.devotos[d]; if (!dv) return false; if (X.regrasDevocao.racasLivres.includes(r.n)) return true; const rn = RACA_DEV[r.n] || r.n.toLowerCase(); return dv.racas.includes('todas') || dv.racas.some(x => x === rn || x.replace(/s$/, '') === rn || (x === 'duyshidakk' && rn === 'goblin')); }); }
  function deusesDaClasse(c) { if (['Clérigo', 'Frade'].includes(c.n)) return ['Qualquer divindade (ou o Panteão)']; if (c.devoto === 'druida') return B.DRUIDA_DEUSES; if (c.devoto === 'paladino') return B.PALADINO_DEUSES; return B.DEUSES.filter(d => { const dv = X.devotos[d]; return dv && (dv.classes.includes('todas') || dv.classes.includes(c.n.toLowerCase())); }); }
  // ---- blocos estruturados (raça, classe, divindade, origem)
  const chips = arr => `<div class="chips">${arr.filter(x => x && x[1] !== undefined && x[1] !== '').map(([k, v]) => `<div class="chip"><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
  const fmtTexto = d => String(d || '').split(/\s+•\s+/).map((t, i) => { if (!i) return `<p>${esc(t)}</p>`; const m = t.match(/^([^.]{2,50})\.\s+(.*)$/); return `<p class="sub-op">${m ? `<b>${esc(m[1])}.</b> ${esc(m[2])}` : esc(t)}</p>`; }).join('');
  const habCards = list => list.length ? `<div class="habs">${list.map(h => `<div class="hab${String(h.d || '').length > 480 ? ' larga' : ''}"><div class="hab-n">${esc(h.n)}${h.p ? ` <span class="pg">${h.src && h.src !== 'T20' ? esc(h.src) + ' ' : ''}p. ${h.p}</span>` : ''}</div>${h.d ? `<div class="hab-d">${fmtTexto(h.d)}</div>` : ''}</div>`).join('')}</div>` : '';
  const loreHtml = (lo, tit) => lo ? `<div class="lore">${tit.filter(([k]) => lo[k]).map(([k, t]) => `<div class="lore-b"><h5>${t}</h5><p>${esc(lo[k])}</p></div>`).join('')}</div>` : '';
  const acord = (tit, inner, aberto) => inner ? `<details class="acord"${aberto ? ' open' : ''}><summary>${tit}</summary><div class="acord-c">${inner}</div></details>` : '';
  const chaveRaca = r => r.n.replace(/\s*\(.*$/, '');
  function habsRaca(r) {
    const tr = r.src === 'T20' && T.racas[chaveRaca(r)];
    if (tr) {
      const lado = (r.n.match(/\((\w+)\)/) || [])[1];
      return tr.filter(h => { const m = h.n.match(/\((aggelus|sulfure)\)/i); return !m || !lado || m[1].toLowerCase() === lado.toLowerCase(); }).map(h => ({ n: h.n.replace(/\s*\((aggelus|sulfure)\)/i, ''), d: h.d }));
    }
    const base = r.feats.map(f => { const m = f.match(/^([^:]+):\s*([\s\S]*)$/) || f.match(/^([^:(]+)[:(]\s*(.*?)\)?$/); return m ? { n: m[1].trim(), d: m[2] } : { n: f, d: '' }; });
    return r === raca() ? base.concat(racaEscolhidas(r).map(i => ({ n: `${i.grupo}: ${i.n}`, d: i.d }))) : base;
  }
  function racaInfo(r) {
    const lo = LORE.racas[chaveRaca(r)];
    return `${arteFig('raca', r.n, 'arte-lado')}${X.descricoes.racas[r.n] ? `<p class="lead">${esc(X.descricoes.racas[r.n])}</p>` : ''}
      ${chips([['Atributos', esc(txtAttr(r))], ['Tamanho', esc(r.size)], ['Deslocamento', r.speed + 'm'], r.devocao ? ['Devoção', esc(r.devocao)] : null])}
      <h4 class="sub">Habilidades de raça</h4>${habCards(habsRaca(r))}
      ${acord('História e costumes' + (lo && lo.p ? ` <span class="pg">Tormenta20 p. ${lo.p}</span>` : ''), loreHtml(lo, [['hist', 'Origem e história'], ['cost', 'Costumes e sociedade'], ['aventura', 'Como aventureiros']]), true)}
      ${acord('Pode ser devoto de', `<p class="pequeno">${deusesDaRaca(r).map(d => defLink('deus', d)).join(', ') || '—'} <span class="muted">(além das divindades liberadas pela classe)</span></p>`)}`;
  }
  // detalhe da raça escolhida, em blocos: resumo, o que ganha, história
  const ATTR_CLASSE = { Arcanista: 'INT', Bárbaro: 'FOR', Bardo: 'CAR', Bucaneiro: 'DES', Caçador: 'DES', Cavaleiro: 'FOR', Clérigo: 'SAB', Druida: 'SAB', Guerreiro: 'FOR', Inventor: 'INT', Ladino: 'DES', Lutador: 'FOR', Nobre: 'CAR', Paladino: 'CAR', Treinador: 'CAR', Frade: 'SAB' };
  const realceNum = h => h.replace(/(^|[\s(>])([+–-]\d+(?:d\d+)?(?:\s?m\b)?(?:\s(?:em|na|no|nos|nas)\s[A-ZÁÉÍÓÚ][\wçãéíóúâêô]+)?)/g, '$1<b class="rn">$2</b>');
  function racaPainel(r) {
    const lo = LORE.racas[chaveRaca(r)], hs = habsRaca(r), at = r.attr || {};
    const bons = ATTR_IDS.filter(a => at[a] > 0);
    const combina = CLASSES.filter(c => ATTR_CLASSE[c.n] && (bons.includes(ATTR_CLASSE[c.n]) || (r.free && !(r.free.except || []).includes(ATTR_CLASSE[c.n]) && !bons.length))).map(c => c.n);
    const resumoLore = lo && lo.hist ? String(lo.hist).split(/(?<=\.)\s/)[0] : '';
    return `<div class="rc-topo${arteFora('raca', r.n) ? ' com-arte' : ''}">${arteFora('raca', r.n) ? arteFig('raca', r.n, 'rc-arte') : ''}
        <div class="rc-id">
          <div class="rc-nome">${icoRaca(r.n, 'rc-brasao')}<span>${esc(r.n)} ${fonteTag(r.src, r.p)}</span></div>
          ${X.descricoes.racas[r.n] ? `<p class="rc-lead">${esc(X.descricoes.racas[r.n])}</p>` : resumoLore ? `<p class="rc-lead">${esc(resumoLore)}</p>` : ''}
          ${combina.length ? `<p class="rc-combina"><small>Combina bem com</small> ${combina.map(n => `<span class="tag">${esc(n)}</span>`).join(' ')}</p>` : ''}
        </div>
        <div class="rc-ficha">
          <div class="rc-attrs">${ATTR_IDS.map(a => { const v = at[a] || 0; return `<span class="${v > 0 ? 'mais' : v < 0 ? 'menos' : ''}"><small>${a}</small><b>${v ? sinal(v) : '0'}</b></span>`; }).join('')}</div>
          ${r.free ? `<p class="rc-livre">+ ${r.free.v} em ${r.free.n} atributo${r.free.n > 1 ? 's' : ''} à sua escolha${r.free.except ? ' (exceto ' + r.free.except.join(', ') + ')' : ''} <a href="#rcEsc">escolher ↓</a></p>` : ''}
          ${r.duende ? '<p class="rc-livre">Atributos definidos pelas escolhas de duende <a href="#rcEsc">↓</a></p>' : ''}
          <div class="rc-dados"><span><small>Tamanho</small><b>${esc(r.size)}</b></span><span><small>Deslocamento</small><b>${r.speed}m</b></span>${r.devocao ? `<span><small>Devoção</small><b>${esc(r.devocao)}</b></span>` : ''}</div>
        </div>
      </div>
      <h4 class="sub rc-h">O que você ganha <small>${hs.length} habilidade${hs.length !== 1 ? 's' : ''} de raça</small></h4>
      <div class="rc-habs">${hs.map((h, i) => `<div class="rc-hab"><span class="rc-n">${i + 1}</span><div><div class="hab-n">${esc(h.n)}</div>${h.d ? `<div class="hab-d">${realceNum(fmtTexto(h.d))}</div>` : ''}</div></div>`).join('')}</div>`;
  }
  function racaLore(r) {
    const lo = LORE.racas[chaveRaca(r)];
    return acord('História e costumes' + (lo && lo.p ? ` <span class="pg">Tormenta20 p. ${lo.p}</span>` : ''), loreHtml(lo, [['hist', 'Origem e história'], ['cost', 'Costumes e sociedade'], ['aventura', 'Como aventureiros']]), false)
      + acord('Pode ser devoto de', `<p class="pequeno">${deusesDaRaca(r).map(d => defLink('deus', d)).join(', ') || '—'} <span class="muted">(além das divindades liberadas pela classe)</span></p>`);
  }
  function habsClasse(c) {
    const t = TABELAS[c.table];
    return t ? Object.entries(t.abil || {}).map(([n, d]) => ({ n, d, p: (t.pags || {})[n] })) : [];
  }
  function classeInfo(c, curto) {
    const lo = LORE.classes[c.n], hs = habsClasse(c);
    const cp = POWERS.filter(p => p.tipo === 'Classe' && p.cls === c.n && on(p.src));
    return `${curto && ARTE.soDetalhes ? '' : arteFig('classe', c.n, 'arte-lado')}${X.descricoes.classes[c.n] ? `<p class="lead">${esc(X.descricoes.classes[c.n])}</p>` : ''}
      ${chips([['Vida', `${c.pv} + Con · +${c.pvl}/nível`], ['Mana', `${c.pm}/nível`], c.magic ? ['Magias', esc(c.magic.tipo)] : null, ['Proficiências', esc(c.prof.join(', ') || 'básicas')]])}
      <div class="ficha-mini">
        <div><h5>Perícias da classe</h5><p>${esc(c.fixed.map(f => Array.isArray(f) ? f.join(' ou ') : f).join(', '))} <span class="muted">+ ${c.choose} à escolha</span></p><p class="pequeno muted">${esc(c.list.join(' · '))}</p></div>
        <div><h5>Divindades possíveis</h5><p class="pequeno">${deusesDaClasse(c).map(d => B.DEUSES.includes(d) ? defLink('deus', d) : esc(d)).join(', ') || 'apenas as liberadas pela raça'}</p>
        ${c.magic ? `<h5>Conjuração</h5><p class="pequeno">Círculos nos níveis ${c.magic.circ.join(', ')}. Começa com ${c.magic.ini} magias, +1 ${c.magic.per === 'nível' ? 'por nível' : 'a cada nível par'}.</p>` : ''}</div>
      </div>
      ${acord('Papel no mundo e estilo de jogo', loreHtml(lo, [['hist', 'Quem são'], ['estilo', 'Como joga'], ['dica', 'Dica para iniciantes']]), true)}
      ${curto ? '' : acord(`Habilidades de classe (${hs.length})`, habCards(hs))}
      ${curto ? '' : acord(`Poderes de classe (${cp.length})`, `<div class="pod-lista">${cp.map(p => `<div><b>${defLink('poder', p.n, p.n)}</b> ${fonteTag(p.src, p.p)}${p.pre ? ` <span class="req">${esc(p.pre)}</span>` : ''}<div class="pequeno muted">${esc(p.d)}</div></div>`).join('')}</div>`)}`;
  }
  function deusInfo(nome) {
    const pf = X.perfis[nome] || {}, td = T.deuses[nome] || {}, lo = LORE.deuses[nome];
    const cons = concedidosDe(nome);
    return `${pf.Lema ? `<p class="lead"><i>${esc(pf.Lema)}</i></p>` : ''}
      ${chips([['Áreas', esc(pf['Áreas de Influência'] || '')], ['Símbolo', esc((td['Símbolo Sagrado'] || pf['Símbolo Sagrado'] || '').replace(/\.$/, ''))], ['Energia', esc((td['Canalizar Energia'] || '').replace(/\.$/, ''))], ['Arma preferida', esc((td['Arma Preferida'] || '').replace(/\.$/, ''))]])}
      ${loreHtml(lo, [['hist', 'Quem é'], ['culto', 'Culto e costumes dos devotos']])}
      ${td['Crenças e Objetivos'] ? `<div class="bloco"><h5>Crenças e objetivos</h5><p>${esc(td['Crenças e Objetivos'])}</p></div>` : ''}
      ${td['Obrigações & Restrições'] ? `<div class="bloco alerta"><h5>Obrigações & restrições</h5><p>${esc(td['Obrigações & Restrições'])}</p></div>` : ''}
      ${td.Devotos ? `<div class="bloco"><h5>Devotos</h5><p>${esc(td.Devotos)}</p></div>` : ''}
      <h4 class="sub">Poderes concedidos (${cons.length})</h4>${habCards(cons.map(p => ({ n: p.n, d: p.d, p: p.p, src: p.src })))}
      ${acord('Outros nomes, cores e autoridade', `${Object.entries(pf).filter(([k]) => !['Lema', 'Áreas de Influência', 'Símbolo Sagrado', 'Canalizar Energia', 'Arma Preferida'].includes(k)).map(([k, v]) => linhaDef(esc(k), esc(v))).join('')}${X.autoridades[nome] ? `<p class="pequeno"><b>Autoridade Eclesiástica:</b> ${esc(X.autoridades[nome])}</p>` : ''}`)}`;
  }
  function origemInfo(o) {
    const pd = n => POWERS.find(p => p.n === n);
    return `${o.lore ? `<p class="lead">${esc(o.lore)}</p>` : ''}
      ${o.reg ? chips([['Região', esc(o.reg)]]) : ''}
      ${o.core && o.opcoes && o.opcoes.length ? `<div class="ficha-mini"><div><h5>Perícias possíveis</h5><p>${o.pericias.map(n => defLink('pericia', n)).join(', ') || '—'}</p></div><div><h5>Poderes possíveis</h5><p>${o.poderes.map(n => pd(n) ? defLink('poder', n) : esc(n)).join(', ') || '—'}</p></div></div><p class="pequeno muted">Escolha dois benefícios desta lista (perícias treinadas ou poderes).</p>` : o.ben ? `<div class="bloco"><h5>Benefício</h5><p>${esc(o.ben)}</p></div>` : ''}
      ${o.unico && o.unicoD ? `<div class="bloco"><h5>Poder único: ${esc(o.unico)}</h5><p>${esc(o.unicoD)}</p></div>` : ''}
      ${o.items ? `<div class="bloco"><h5>Itens iniciais</h5><p>${esc(o.items)}</p></div>` : ''}
      ${o.trained ? `<div class="bloco"><h5>Perícias treinadas</h5><p>${esc(o.trained)}</p></div>` : ''}
      ${o.quadro ? `<details class="quadro-dist"><summary>${esc(o.quadro.t)}</summary><div class="quadro-txt">${fmtTexto(o.quadro.d)}</div></details>` : ''}`;
  }
  function defHtml(tipo, nome, extra) {
    let x;
    switch (tipo) {
      case 'raca': {
        x = RACAS.find(r => r.n === nome); if (!x) break;
        const pr = POWERS.filter(p => p.tipo === 'Raça' && String(p.races || '').toLowerCase().includes(x.n.split(/[ /(]/)[0].toLowerCase()));
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3>${racaInfo(x)}${acord(`Poderes de raça (${pr.length})`, pr.map(p => `<p class="pequeno">${defLink('poder', p.n, p.n, p.id)} — ${esc(p.d.slice(0, 140))}</p>`).join(''))}`;
      }
      case 'classe': {
        x = CLASSES.find(c => c.n === nome); if (!x) break;
        const vs = VARIANTES.filter(v => v.base === x.n);
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3>${classeInfo(x)}${vs.length ? acord('Variantes', `<p>${vs.map(v => defLink('variante', v.n)).join(', ')}</p>`) : ''}`;
      }
      case 'variante': {
        x = VARIANTES.find(v => v.n === nome) || TABELAS[nome]; if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3>${x.base ? `<p class="lead">Variante de ${defLink('classe', x.base)}.</p>` : ''}
          <table class="pequeno">${Object.entries(x.levels).map(([n, t]) => `<tr><td class="num-c">${n}º</td><td>${esc(t)}</td></tr>`).join('')}</table>
          ${Object.entries(x.abil || {}).map(([k, v]) => `<p class="pequeno"><b>${esc(k)}.</b> ${esc(v)}</p>`).join('')}`;
      }
      case 'deus': {
        if (!X.perfis[nome] && !T.deuses[nome]) { if (AMPLA.includes(nome)) return `<h3>${esc(nome)}</h3><p>${esc(X.regrasDevocao.devocaoAmpla)}</p>`; break; }
        return `<h3>${esc(nome)} ${fonteTag('T20', 96)}</h3>${deusInfo(nome)}`;
      }
      case 'origem': {
        x = ORIGENS.find(o => o.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3>${origemInfo(x)}`;
      }
      case 'poder': {
        x = POWERS.find(p => p.n === nome && (!extra || p.tipo === extra || p.id === extra)) || POWERS.find(p => p.n === nome); if (!x) break;
        const aval = avaliaPre(x.pre, S.nivel);
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead"><span class="tag">${esc(POD_TIPO_TXT[x.tipo] || x.tipo)}</span>${x.cls && x.cls !== '*' ? ` <span class="tag">${esc(x.cls)}</span>` : ''}${x.dist ? ` <span class="tag">${esc(x.dist)}</span>` : ''}${x.gods ? ` <span class="tag">${esc(x.gods)}</span>` : ''}${x.races ? ` <span class="tag">${esc(x.races)}</span>` : ''}</p>
          ${x.pre ? `<p><b>Pré-requisitos:</b> ${esc(x.pre)} ${badgePre(x.pre, S.nivel)}</p>` : ''}<p>${esc(x.d)}</p>${x.repeat ? '<p class="pequeno muted">Pode ser escolhido mais de uma vez.</p>' : ''}`;
      }
      case 'magia': {
        x = SPELLS.find(m => m.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">${esc(x.tipo)} ${x.c} (${esc(x.esc)})${x.circs ? ' · ' + Object.entries(x.circs).map(([k, v]) => `${k} ${v}º`).join(', ') : ''}</p>
          ${chips([['Execução', esc(x.exe)], ['Alcance', esc(x.alc)], ['Alvo/área', esc(x.alvo || '')], ['Duração', esc(x.dur)], ['Resistência', esc(x.res || '')]])}
          ${String(x.d || '').split('\n').map(t => `<p>${esc(t)}</p>`).join('')}
          ${x.apr && x.apr.length ? `<h4 class="sub">Aprimoramentos</h4><ul class="apr">${x.apr.map(a => { const m = a.match(/^([^:]+):\s*(.*)$/); return `<li>${m ? `<b>${esc(m[1])}</b> ${esc(m[2])}` : esc(a)}</li>`; }).join('')}</ul>` : ''}`;
      }
      case 'arma': {
        x = ARMAS.find(w => w.n === nome) || MUNICOES.find(w => w.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">${esc(x.prof || '')} · ${esc(x.cat || '')}</p>${linhaDef('Preço', esc(x.pr))}${linhaDef('Dano', esc(x.dano))}${linhaDef('Crítico', esc(x.crit))}${linhaDef('Alcance', esc(x.alc))}${linhaDef('Tipo', esc(x.tipo))}${linhaDef('Espaços', esc(x.esp))}${x.d ? `<p>${esc(x.d)}</p>` : ''}`;
      }
      case 'armadura': {
        x = ARMADURAS.find(a => a.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">${esc(x.cat)}</p>${linhaDef('Preço', esc(x.pr))}${linhaDef('Bônus na Defesa', esc(x.def))}${linhaDef('Penalidade de armadura', esc(x.pen))}${x.d ? `<p>${esc(x.d)}</p>` : ''}`;
      }
      case 'item': {
        x = ITENS.find(i => i.n === nome) || MUNICOES.find(i => i.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">${esc(x.cat || '')}</p>${linhaDef('Preço', esc(x.pr))}${linhaDef('Espaços', esc(x.esp))}${x.d ? `<p>${esc(x.d)}</p>` : ''}`;
      }
      case 'magico': {
        x = MAGICOS.find(i => i.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">${esc(x.tipo || '')}${x.god ? ' · ' + esc(x.god) : ''}</p>${linhaDef('Categoria', esc(x.cat))}${linhaDef('Preço', esc(x.pr))}${x.d ? `<p>${esc(x.d)}</p>` : ''}`;
      }
      case 'distincao': {
        x = L.distinctions.find(d => d.n === nome); if (!x) break;
        return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">Distinção</p>${distincaoInfo(x)}
          <h4 class="sub">Poderes da distinção (${x.powers.length})</h4>${habCards(x.powers.map(p => ({ n: p.n + (p.pre ? ' · ' + p.pre : ''), d: p.d, src: x.src, p: x.p })))}`;
      }
      case 'complicacao': {
        x = [...X.complicacoes.gerais, ...X.complicacoes.classe, ...X.complicacoes.idade].find(k => k.n === nome); if (!x) break;
        const mods = X.complMods[x.n];
        return `<h3>${esc(x.n)} ${fonteTag('HdA', x.p)}</h3><p class="lead">Complicação${x.c ? ' de classe (' + esc(x.c) + ')' : X.complicacoes.idade.includes(x) ? ' de idade' : ''}</p>${x.pre ? `<p><b>Pré-requisito:</b> ${esc(x.pre)}</p>` : ''}<p>${esc(x.d)}</p>${mods && Object.keys(mods).length ? '<p class="pequeno muted">Efeitos numéricos aplicados automaticamente pelo builder.</p>' : ''}`;
      }
      case 'prato': x = C4.culinaria.pratos.find(k => k.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag('HdA', 307)}</h3><p class="lead">Prato especial · Culinária avançada</p>${linhaDef('Benefício', esc(x.b))}${linhaDef('Ingredientes', esc(x.ing))}${linhaDef('Cozinhar', `Ofício (cozinheiro) CD ${x.cd} · ingredientes ${esc(x.custo)}`)}${linhaDef('Comprar pronto', esc(x.pr))}`; break;
      case 'construcao': x = C4.dominios.construcoes.find(k => k.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag('HdA', 318)}</h3><p class="lead">Construção de ${esc(x.cat)} (teste de ${esc(x.cat)})</p>${linhaDef('Custo', x.custo + ' LO')}${linhaDef('Benefício', esc(x.b))}${x.req ? linhaDef('Exige', defLink('construcao', x.req)) : ''}${x.pre ? linhaDef('Pré-requisito adicional', esc(x.pre)) : ''}`; break;
      case 'regra': { const sec = nome, n = extra; const lst = sec === 'combate' || sec === 'masmorras' ? C4[sec] : (C4[sec] || {}).regras || []; x = lst.find(k => k.n === n) || lst[0]; if (x) return `<h3>${esc(x.n)} ${fonteTag('HdA', x.p)}</h3><p>${esc(x.d)}</p>${x.tabela ? `<p class="pequeno muted">${esc(x.tabela)}</p>` : ''}`; break; }
      case 'material': x = SUP.materiais.find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag(x.src || 'T20', x.p || 166)}</h3><p class="lead">Material especial</p><p>${esc(x.lore)}</p>${x.arma ? `<div class="bloco"><h5>Arma</h5><p>${esc(x.arma)}</p></div>` : ''}<div class="bloco"><h5>Armadura e escudo</h5><p>${esc(x.armadura)}</p></div><div class="bloco"><h5>Esotérico</h5><p>${esc(x.esoterico)}</p></div>${chips(Object.entries(x.preco).map(([k, v]) => [{ arma: 'Arma', leve: 'Armadura leve', pesada: 'Armadura pesada', escudo: 'Escudo', esoterico: 'Esotérico' }[k], x.raro ? 'não vendido' : 'T$ ' + v.toLocaleString('pt-BR')]))}`; break;
      case 'encanto': x = (extra === 'armadura' ? ENC_ARMD : ENC_ARMA).find(m => m.n === nome) || [...ENC_ARMA, ...ENC_ARMD].find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag(x.src || 'T20', x.p)}</h3><p class="lead">Encanto ${ENC_ARMA.includes(x) ? 'de arma' : 'de armadura ou escudo'}</p><p>${esc(x.d)}</p><p class="pequeno muted">Preço: 1 encanto T$ 18.000 · 2 encantos T$ 36.000 · 3 encantos T$ 72.000 (somado ao preço do item).</p>`; break;
      case 'parceiro': x = (AM.parceirosEsp || []).find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">Parceiro ${esc(x.tipo.toLowerCase())}${x.req ? ' · ' + esc(x.req) : ''}</p>${x.d ? x.d.split(/\s*(?=Veterano:|Mestre:)/).map(t => { const m = t.match(/^(Iniciante|Veterano|Mestre):\s*(.*)$/); return m ? `<div class="bloco"><h5>${m[1]}</h5><p>${esc(m[2])}</p></div>` : `<p>${esc(t)}</p>`; }).join('') : `<p class="muted">Os benefícios estão na descrição da criatura (${esc(FONTES[x.src])}, p. ${x.p}).</p>`}<p class="pequeno muted">Adicione na aba Equipamento › Parceiros.</p>`;
        if (nome === 'Besta de carga' && AM.bestaDeCarga) return `<h3>Besta de carga ${fonteTag('AmA', AM.bestaDeCarga.p)}</h3><p class="lead">Novo tipo de parceiro</p><p>${esc(AM.bestaDeCarga.d)}</p>${chips(NV_PARC.map((n, k) => [n, AM.bestaDeCarga.esp[k] + ' espaços']))}`; break;
      case 'condicao': x = T.condicoes.find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag('T20', 394)}</h3>${x.tipo ? `<p class="lead">Efeito de ${esc(x.tipo.toLowerCase())}</p>` : ''}<p>${esc(x.d)}</p>`; break;
      case 'melhoria': x = SUP.melhorias.find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag('T20', 164)}</h3><p class="lead">Melhoria de item superior · ${esc(x.ef)}</p><p>${esc(x.d)}</p><p class="pequeno muted">Aplica-se a: ${esc(x.cat.join(', '))}. Preço por total de melhorias: ${SUP.precos.map(p => p.n + ' = T$ ' + p.preco.toLocaleString('pt-BR')).join(' · ')}.</p>`;
        x = X.melhorias.find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">Melhoria de item superior</p><p>${esc(x.d)}</p>`; break;
      case 'maldicao': x = X.maldicoes.find(m => m.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p class="lead">${esc(x.tipo)}</p><p>${esc(x.d)}</p>`; break;
      case 'faixa': x = X.faixas.find(f => f.n === nome); if (x) return `<h3>${esc(x.n)} (${esc(x.idade)} anos) ${fonteTag('HdA', x.p)}</h3><ul>${Object.entries(x.attr).map(([a, v]) => `<li>${a} ${sinal(v)}</li>`).join('')}${x.efeitos.map(e => `<li>${esc(e)}</li>`).join('')}</ul><p class="pequeno muted">${esc(X.idadeRacas.nota)}</p>`; break;
      case 'objetivo': { x = X.objetivos.find(o => o.n === nome); const mm = X.objetivosMec[nome]; if (x) return `<h3>${esc(x.n)} ${fonteTag('HdA', x.p)}</h3><p>${esc(x.d)}</p>${mm ? `<p><b>Benefício:</b> ${esc(mm[0])}<br><b>Penalidade:</b> ${esc(mm[1])}<br><b>Conclusão:</b> ${esc(mm[2])}</p>` : ''}`; break; }
      case 'papel': x = X.papeis.find(o => o.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag('HdA', x.p)}</h3><p>${esc(x.d)}</p>`; break;
      case 'opcional': x = X.opcionais.find(o => o.id === nome || o.n === nome); if (x) return `<h3>${esc(x.n)} ${fonteTag(x.src, x.p)}</h3><p>${esc(x.d)}</p>`; break;
      case 'pericia': { x = B.SKILLS.find(k => k.n === nome); if (!x) break; const p = pericia(x.n); return `<h3>${esc(x.n)}</h3>${PERICIA_DEF[x.n] ? `<p>${esc(PERICIA_DEF[x.n])}</p>` : ''}<p class="lead">Atributo: ${x.a}${x.t ? ' · somente treinada' : ''}${x.p ? ' · sofre penalidade de armadura' : ''}</p><p>Seu bônus atual: <b>${p.usavel ? sinal(p.total) : '— (exige treino)'}</b> = ½ nível (${Math.floor(S.nivel / 2)}) + ${x.a} (${sinal(atributos()[x.a])})${p.tr ? ` + treino (${TREINO(S.nivel)})` : ''}${p.pen ? ` + armadura (${p.pen})` : ''}${p.outros ? ` + outros (${sinal(p.outros)})` : ''}${p.aj ? ` + ajuste manual (${sinal(p.aj)})` : ''}.</p>`; }
    }
    return `<h3>${esc(nome)}</h3><p class="muted">Sem descrição nos livros carregados (entrada manual ou conteúdo do livro básico).</p>`;
  }
  function abrirDef(tipo, nome, extra) {
    let ov = document.getElementById('defModal');
    if (!ov) { ov = document.createElement('div'); ov.id = 'defModal'; ov.className = 'modal'; document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.fechar')) ov.hidden = true; }); }
    ov.innerHTML = `<div class="caixa-modal def"><button class="fechar" title="fechar"><i class="ic i-x"></i></button>${defHtml(tipo, nome, extra)}</div>`;
    ov.hidden = false;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-def]'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    const [t, n, x] = a.dataset.def.split('|'); abrirDef(t, n, x);
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const ov = document.getElementById('defModal'); if (ov) ov.hidden = true; } });
  const info = (tipo, nome, extra) => `<span role="button" tabindex="0" class="info" data-def="${esc(tipo)}|${esc(nome)}${extra ? '|' + esc(extra) : ''}" title="Ver definição">i</span>`;

  // ------------------------------------------------------------------ componente autocomplete
  function combo(el, opts) {
    // opts: itens(q) -> [{n, html, bloq, valor, ref:[tipo,nome,extra]}], aoEscolher(valor), placeholder, valor, livre(texto) -> valor
    el.classList.add('combo');
    el.innerHTML = `<input type="text" autocomplete="off" placeholder="${esc(opts.placeholder || 'Digite para buscar…')}" value="${esc(opts.valor || '')}"><div class="lista" hidden><div class="lista-topo"><span class="lista-n"></span><button type="button" class="lista-fechar" title="Fechar sem escolher (Esc)"><i class="ic i-x"></i> Fechar</button></div><div class="lista-corpo"><div class="ops"></div><div class="det" hidden></div></div></div>`;
    const inp = el.querySelector('input'), lst = el.querySelector('.lista'), ops = lst.querySelector('.ops'), det = lst.querySelector('.det');
    const elevar = on => { for (let a = el; a && a.id !== 'conteudo' && a !== document.body; a = a.parentElement) a.classList.toggle('combo-acima', on); };
    const fechar = () => { lst.hidden = true; foco = -1; elevar(false); };
    lst.querySelector('.lista-fechar').addEventListener('mousedown', e => e.preventDefault());
    lst.querySelector('.lista-fechar').addEventListener('click', () => { fechar(); inp.blur(); });
    lst.querySelector('.lista-topo').addEventListener('mousedown', e => e.preventDefault());
    let foco = -1, atuais = [];
    const mostraDet = ix => {
      const it = atuais[ix];
      if (!it || !it.ref) { det.hidden = true; lst.classList.remove('com-det'); return; }
      det.hidden = false; lst.classList.add('com-det');
      det.innerHTML = defHtml(it.ref[0], it.ref[1], it.ref[2]) + (it.bloq ? `<p class="req">${S.livre ? '<i class="ic i-av"></i> Fora das regras — pode ser escolhido no modo livre e ficará marcado.' : '<i class="ic i-no"></i> Bloqueado pelas regras.'}</p>` : '');
    };
    const abrir = () => {
      const q = norm(inp.value);
      atuais = opts.itens(q).slice(0, 150);
      if (opts.livre && inp.value.trim() && !atuais.some(i => norm(i.n) === q)) atuais.push({ n: inp.value.trim(), html: `<div class="nm">Usar “${esc(inp.value.trim())}”</div><div class="ds">Entrada manual (livro básico / conteúdo não listado)</div>`, valor: opts.livre(inp.value.trim()) });
      ops.innerHTML = atuais.length ? atuais.map((i, ix) => `<div class="op ${i.bloq ? 'bloq' : ''} ${ix === foco ? 'foco' : ''}" data-i="${ix}">${i.bloq ? `<span class="marca-bloq">${S.livre ? '<i class="ic i-av"></i>' : '<i class="ic i-no"></i>'}</span>` : ''}${i.html}</div>`).join('') : '<div class="vazio">Nada encontrado.</div>';
      lst.querySelector('.lista-n').textContent = atuais.length ? `${atuais.length}${atuais.length >= 150 ? '+' : ''} opç${atuais.length > 1 ? 'ões' : 'ão'} · passe o mouse para ver detalhes` : '';
      document.querySelectorAll('.combo .lista:not([hidden])').forEach(o => { if (o !== lst) o.hidden = true; });
      lst.hidden = false; elevar(true);
      mostraDet(foco >= 0 ? foco : 0);
    };
    const escolher = ix => { const it = atuais[ix]; if (!it || (it.bloq && !S.livre)) return; fechar(); opts.aoEscolher(it.valor !== undefined ? it.valor : it.n); };
    inp.addEventListener('focus', () => { foco = -1; abrir(); });
    inp.addEventListener('input', () => { foco = -1; abrir(); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { foco = Math.min(foco + 1, atuais.length - 1); abrir(); const f = ops.querySelector('.foco'); if (f) f.scrollIntoView({ block: 'nearest' }); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { foco = Math.max(foco - 1, 0); abrir(); const f = ops.querySelector('.foco'); if (f) f.scrollIntoView({ block: 'nearest' }); e.preventDefault(); }
      else if (e.key === 'Enter') { escolher(foco < 0 ? 0 : foco); e.preventDefault(); }
      else if (e.key === 'Escape') { fechar(); inp.blur(); }
    });
    ops.addEventListener('mouseover', e => { const op = e.target.closest('.op'); if (op) mostraDet(+op.dataset.i); });
    ops.addEventListener('mousedown', e => { const op = e.target.closest('.op'); if (op) { e.preventDefault(); escolher(+op.dataset.i); } });
    det.addEventListener('mousedown', e => { if (!e.target.closest('[data-def]')) e.preventDefault(); });
    inp.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== inp) fechar(); }, 150));
    if (!combo.global) { // fecha qualquer lista aberta ao tocar fora dela ou ao apertar Esc
      combo.global = true;
      document.addEventListener('pointerdown', e => { document.querySelectorAll('.combo .lista:not([hidden])').forEach(l => { if (!l.parentElement.contains(e.target)) l.hidden = true; }); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.combo .lista:not([hidden])').forEach(l => { l.hidden = true; }); });
    }
  }
  const filtro = (q, ...campos) => !q || campos.some(c => norm(c).includes(q));

  // ------------------------------------------------------------------ etapas e navegação
  const ETAPAS = [
    ['personagem', 'Início', 'Dê um nome e escolha o nível. O resto vem passo a passo.'],
    ['raca', 'Raça', 'Define seus atributos, tamanho e habilidades natas.'],
    ['classe', 'Classe', 'Sua profissão de aventureiro: vida, mana, perícias e poderes.'],
    ['origem', 'Origem', 'O que você fazia antes da aventura. Rende perícias e um benefício.'],
    ['divindade', 'Divindade', 'Opcional para a maioria. Devotos recebem poderes concedidos.'],
    ['atributos', 'Atributos', 'Força, Destreza, Constituição, Inteligência, Sabedoria e Carisma.'],
    ['pericias', 'Perícias', 'Aquilo em que o herói é treinado.'],
    ['distincao', 'Distinção', 'Opcional: ordens, escolas e tradições de elite, com marca e poderes próprios.'],
    ['poderes', 'Poderes', 'Talentos especiais: um por nível a partir do 2º.'],
    ['magias', 'Magias', 'Da classe, da raça, de poderes e de itens.'],
    ['equipamento', 'Equipamento', 'Armas, armadura, escudo e itens.'],
    ['ataques', 'Ataques', 'Monte seus golpes com armas e habilidades da ficha.']
  ];
  const EXTRAS = [
    ['ficha', 'Ficha', 'Sua ficha pronta para jogar, imprimir ou salvar em PDF.'],
    ['opcoes', 'Opções', 'Regras opcionais, domínio, culinária, ajustes e habilidades próprias.'],
    ['compendio', 'Compêndio', 'Todo o conteúdo dos livros, para ler e pesquisar.']
  ];
  const TODAS = [...ETAPAS, ...EXTRAS];
  const ABAS = TODAS.map(([id, n]) => [id, n]);
  function statusAba(id) {
    const c = classe();
    switch (id) {
      case 'personagem': return S.nome ? 'ok' : '';
      case 'raca': return S.raca && !PEND_ET.raca ? 'ok' : 'pend';
      case 'origem': return S.origem && !PEND_ET.origem ? 'ok' : 'pend';
      case 'classe': return !S.classe || PEND_ET.classe || escolhasClasse().some(e => !e.v) || (temCaminho() && !caminho()) || (caminho() === 'Feiticeiro' && !linhagem()) ? 'pend' : 'ok';
      case 'divindade': return (c && c.devoto && !S.divindade) || PEND_ET.divindade ? 'pend' : S.divindade ? 'ok' : '';
      case 'atributos': return S.attrModo === 'pontos' ? (pontosGastos() === pool() ? 'ok' : 'pend') : 'ok';
      case 'pericias': return c ? (pendPericias() ? 'pend' : 'ok') : '';
      case 'distincao': { if (!S.distincao) return ''; if (PEND_ET.distincao) return 'pend'; const d = L.distinctions.find(x => x.n === S.distincao); return d && !avaliaPre(d.req, S.nivel).ok ? 'pend' : 'ok'; }
      case 'poderes': return c ? (slotsPendentes() ? 'pend' : 'ok') : '';
      case 'magias': { const pc = concPendentes() > 0; return classeMag() ? (S.magias.length + S.magiasManuais.length >= magiasConhecidas() && !pc ? 'ok' : 'pend') : pc ? 'pend' : todasMagias().length ? 'ok' : 'na'; }
      case 'equipamento': return S.equip.armas.length || S.equip.armadura || S.equip.itens.length ? 'ok' : '';
      case 'ataques': return S.ataques.length ? 'ok' : '';
      default: return '';
    }
  }
  const dd = n => String(n).padStart(2, '0');
  let abaRender = '', PEND_ET = {};
  // realça números do topo que mudaram (PV, PM, Defesa, nível)
  function realcaMudancas(el, antes) {
    el.querySelectorAll('dl').forEach(d => { const k = (d.querySelector('dt') || {}).textContent, v = (d.querySelector('dd') || {}).textContent; if (k && antes[k] !== undefined && antes[k] !== v) d.querySelector('dd').classList.add('muda'); });
  }
  function render() {
    CACHE_CONC = null;
    try { sincHabsAtaques(); } catch (e) { console.warn('sinc ataques', e); }
    salvar();
    const iEt = ETAPAS.findIndex(e => e[0] === aba);
    PEND_ET = pendenciasEtapas();
    const feitas = ETAPAS.filter(e => statusAba(e[0]) === 'ok' || statusAba(e[0]) === 'na').length;
    document.getElementById('abas').innerHTML = `<div class="etapas-trilho">${ETAPAS.map(([id, n], i) => { const st = statusAba(id); return `<button class="etapa ${aba === id ? 'ativa' : ''} st-${st || 'vazio'}" data-aba="${id}"><span class="num">${ico(ICO_ETAPA[id], 'et-ico')}${dd(i + 1)}</span><span class="nm">${n}</span>${st === 'ok' ? '<span class="st" aria-label="feito"></span>' : st === 'pend' ? '<span class="st pend" aria-label="pendente"></span>' : ''}</button>`; }).join('')}</div>
      <div class="progresso" style="--p:${Math.round(feitas / ETAPAS.length * 100)}%"><span></span></div>`;
    document.querySelectorAll('[data-atalho]').forEach(b => b.classList.toggle('ativa', b.dataset.aba === aba));
    const c = classe(), nAv = avisos().filter(a => a[0] === 'erro' || a[0] === 'fora').length;
    const rt = document.getElementById('resumoTopo'), antesTopo = {}; rt.querySelectorAll('dl').forEach(d => { const k = (d.querySelector('dt') || {}).textContent; if (k) antesTopo[k] = (d.querySelector('dd') || {}).textContent; });
    rt.innerHTML = `
      <dl><dt>Herói</dt><dd>${esc(S.nome || 'Sem nome')}</dd></dl>
      <dl class="esconde-cel"><dt>Raça · Classe</dt><dd>${esc(S.raca || '—')} · ${esc(nomeClasses() || '—')}</dd></dl>
      <dl><dt>Nível</dt><dd>${dd(S.nivel)}</dd></dl>
      ${c ? `<dl><dt>PV</dt><dd>${pv()}</dd></dl><dl><dt>PM</dt><dd>${pm()}</dd></dl><dl><dt>Def</dt><dd>${defesa()}</dd></dl>` : ''}
      ${nAv ? `<button class="selo-alerta" data-aba="ficha" title="Ver validação da ficha">${nAv}<span> ${nAv > 1 ? 'alertas' : 'alerta'}</span></button>` : ''}`;
    realcaMudancas(rt, antesTopo);
    const main = document.getElementById('conteudo');
    // entrada suave só quando a aba muda (re-render na mesma aba não anima)
    const trocou = abaRender !== aba; abaRender = aba;
    main.classList.remove('troca'); if (trocou) { void main.offsetWidth; main.classList.add('troca'); }
    main.innerHTML = '';
    const R = { personagem: rPersonagem, raca: rRaca, origem: rOrigem, classe: rClasse, divindade: rDivindade, atributos: rAtributos, pericias: rPericias, distincao: rDistincao, poderes: rPoderes, magias: rMagias, equipamento: rEquip, ataques: rAtaques, opcoes: rOpcoes, ficha: rFicha, compendio: rCompendio };
    (R[aba] || rPersonagem)(main);
    const h = main.querySelector(':scope > h2'); if (h) h.remove();
    const et = TODAS.find(e => e[0] === aba) || TODAS[0];
    main.insertAdjacentHTML('afterbegin', `<header class="hero-etapa ${aba === 'ficha' ? 'no-print' : ''}">
      <div class="regua"><span>${iEt >= 0 ? `Etapa ${dd(iEt + 1)} / ${dd(ETAPAS.length)}` : 'Forja de Heróis'}</span><span>${esc(et[1])}</span><span>Tormenta20</span></div>
      ${aba === 'personagem' ? '' : `<div class="hero-corpo"><h1 class="titulo-gigante" style="--len:${Math.max(6, ...String(et[1]).split(/\s+/).map(w => w.length))}">${esc(et[1])}</h1><p class="ajuda-etapa">${esc(et[2])}</p></div>`}</header>${faixaPendencias()}`);
    recolheAjuda(main);
    passosNumero(main);
    document.getElementById('barraNav').innerHTML = navInferior();
  }
  // campos numéricos: troca as setinhas do navegador por botões − / + no estilo do site
  function passosNumero(main) {
    main.querySelectorAll('input[type=number]:not(.aj):not(.no-step)').forEach(inp => {
      if (inp.parentElement.classList.contains('stp')) return;
      const w = document.createElement('span'); w.className = 'stp';
      if (inp.style.margin) { w.style.margin = inp.style.margin; inp.style.margin = ''; }
      inp.style.display = ''; inp.style.width = '';
      inp.replaceWith(w);
      const bt = (d, t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.tabIndex = -1; b.setAttribute('aria-label', d > 0 ? 'aumentar' : 'diminuir');
        b.onclick = () => { if (inp.disabled) return; const v = (parseFloat(inp.value) || 0) + d, mn = inp.min !== '' ? +inp.min : -Infinity, mx = inp.max !== '' ? +inp.max : Infinity; inp.value = Math.max(mn, Math.min(mx, v)); inp.dispatchEvent(new Event('change', { bubbles: true })); }; return b; };
      w.append(bt(-1, '−'), inp, bt(1, '+'));
    });
  }
  function recolheAjuda(main) {
    // textos de explicação ficam atrás de um “?” para não poluir a tela
    main.querySelectorAll('.painel').forEach(p => {
      const ex = [...p.children].filter(e => e.matches('p.muted, p.pequeno.muted, div.muted.dica'));
      const fx = p.querySelector(':scope > .faixa');
      if (!ex.length || !fx) return;
      ex.forEach(e => e.classList.add('dica-txt'));
      fx.insertAdjacentHTML('beforeend', '<button class="dica-btn" type="button" aria-label="Mostrar explicação" title="Explicação">?</button>');
      fx.querySelector('.dica-btn').onclick = () => p.classList.toggle('mostra-dica');
    });
  }
  function navInferior() {
    const i = ETAPAS.findIndex(e => e[0] === aba);
    if (i < 0) return `<button class="btn sec" data-aba="${ETAPAS[ETAPAS.length - 1][0]}">← Voltar às etapas</button><span class="pos"></span>${aba !== 'ficha' ? '<button class="btn" data-aba="ficha">Ver ficha →</button>' : '<button class="btn" onclick="window.print()">Imprimir / PDF</button>'}`;
    const ant = ETAPAS[i - 1], prox = ETAPAS[i + 1];
    return `${ant ? `<button class="btn sec" data-aba="${ant[0]}">← <span class="esconde-cel">${ant[1]}</span></button>` : '<span></span>'}
      <span class="pos">${dd(i + 1)} <i>/</i> ${dd(ETAPAS.length)}</span>
      ${prox ? `<button class="btn" data-aba="${prox[0]}">Próximo: ${prox[1]} →</button>` : '<button class="btn" data-aba="ficha">Ver ficha pronta →</button>'}`;
  }
  // lembrete das escolhas em aberto nas outras etapas (poder/magia "à sua escolha")
  function faixaPendencias() {
    const l = Object.entries(PEND_ET).filter(([a]) => a !== aba && ETAPAS.some(e => e[0] === a));
    if (!l.length || aba === 'personagem' || aba === 'compendio') return '';
    const nome = a => (ETAPAS.find(e => e[0] === a) || [a, a])[1];
    return `<div class="faixa-pend no-print"><span class="fp-rot"><i class="ic i-av"></i> Escolhas em aberto:</span>${l.map(([a, t]) => `<button class="fp-it" data-aba="${a}" data-irconc="1"><b>${esc(nome(a))}</b> ${esc(t.join(' · '))} →</button>`).join('')}</div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-aba]');
    if (b) { aba = b.dataset.aba; fechaGaveta(); render(); window.scrollTo(0, 0); const at = document.querySelector('.etapa.ativa'); if (at) at.scrollIntoView({ inline: 'center', block: 'nearest' });
      const cp = b.dataset.irconc && document.querySelector('.conc-painel'); if (cp) { cp.scrollIntoView({ block: 'center' }); cp.classList.add('realce'); } }
  });
  const set = (fn) => { fn(); render(); };

  // ------------------------------------------------------------------ tema, gaveta de ajustes, abertura
  function aplicaTema(t) { document.documentElement.dataset.tema = t; try { localStorage.setItem('forja-tema', t); } catch (e) { /* ignora */ } const b = document.getElementById('bTema'); if (b) b.setAttribute('aria-label', t === 'escuro' ? 'Mudar para tema claro' : 'Mudar para tema escuro'); }
  aplicaTema((() => { try { return localStorage.getItem('forja-tema'); } catch (e) { return null; } })() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'));
  document.getElementById('bTema').onclick = () => aplicaTema(document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro');
  function fechaGaveta() { const g = document.getElementById('gaveta'); if (g && !g.hidden) { g.hidden = true; document.body.classList.remove('com-gaveta'); } }
  function abreGaveta() {
    const g = document.getElementById('gaveta');
    g.innerHTML = `<div class="gaveta-caixa" role="dialog" aria-label="Ajustes">
      <div class="regua"><span>Ajustes</span><button class="x" id="gFecha" aria-label="Fechar"><i class="ic i-x"></i></button></div>
      <div class="g-ir"><h3>Ir para</h3><div class="linha">${[['ficha', 'Ficha'], ['compendio', 'Compêndio'], ['opcoes', 'Opções']].map(([k, n]) => `<button class="btn ${aba === k ? '' : 'sec'} mini" data-gir="${k}" ${aba === k ? 'aria-current="page"' : ''}>${n}</button>`).join('')}</div></div>
      <h3>Livros em uso</h3>
      <div class="lista-chk">${Object.entries(FONTES).map(([k, n]) => `<label class="chk"><input type="checkbox" data-fonte="${k}" ${S.fontes[k] !== false ? 'checked' : ''}> <span class="ponto ${k}"></span>${n}</label>`).join('')}</div>
      <h3>Modo de edição</h3>
      <label class="chk"><input type="checkbox" id="gLivre" ${S.livre ? 'checked' : ''}> <span><b>Edição livre</b><br><span class="pequeno muted">Permite qualquer escolha. O que sai das regras ganha <i class="ic i-av"></i> e aparece na validação.</span></span></label>
      <h3>Aparência</h3>
      <div class="linha">${['claro', 'escuro'].map(t => `<button class="btn ${(document.documentElement.dataset.tema || 'claro') === t ? '' : 'sec'} mini" data-tema-set="${t}">${t === 'claro' ? 'Claro' : 'Escuro'}</button>`).join('')}</div>
      <h3>Arquivo</h3>
      <div class="col-btn">
        <button class="btn sec" id="bExport">Exportar ficha (.json)</button>
        <button class="btn sec" id="bImportar">Importar ficha (.json ou PDF)</button>
        <button class="btn sec perigo" id="bNovo">Começar nova ficha</button>
      </div>
      <p class="pequeno muted">A ficha é salva automaticamente neste navegador.</p></div>`;
    g.hidden = false; document.body.classList.add('com-gaveta');
    g.onclick = e => { if (e.target === g) fechaGaveta(); };
    g.querySelector('#gFecha').onclick = fechaGaveta;
    g.querySelectorAll('[data-gir]').forEach(b => b.onclick = () => { fechaGaveta(); aba = b.dataset.gir; render(); window.scrollTo(0, 0); });
    g.querySelectorAll('[data-fonte]').forEach(c => c.onchange = () => { S.fontes[c.dataset.fonte] = c.checked; render(); });
    g.querySelector('#gLivre').onchange = e => { S.livre = e.target.checked; render(); };
    g.querySelectorAll('[data-tema-set]').forEach(b => b.onclick = () => { aplicaTema(b.dataset.temaSet); g.querySelectorAll('[data-tema-set]').forEach(x => x.classList.toggle('sec', x !== b)); });
    g.querySelector('#bExport').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }));
      a.download = (S.nome || 'personagem').replace(/\W+/g, '_') + '.t20.json'; a.click();
    };
    g.querySelector('#bImportar').onclick = () => { fechaGaveta(); abrirImportar(); };
    g.querySelector('#bNovo').onclick = () => { if (confirm('Apagar a ficha atual e começar outra?')) { S = NOVO(); aba = 'personagem'; fechaGaveta(); render(); } };
  }

  // ------------------------------------------------------------------ importação de fichas (JSON do site, PDF do site, PDF editável de outra ficha)
  const IMP_DEST = [['', '— ignorar —'], ['nome', 'Nome do herói'], ['jogador', 'Jogador'], ['raca', 'Raça'], ['classe', 'Classe (e nível)'], ['nivel', 'Nível'], ['origem', 'Origem'], ['divindade', 'Divindade'],
    ...ATTR_IDS.map(a => ['attr:' + a, 'Atributo ' + a]), ['per', 'Perícia treinada'], ['pvAtual', 'PV atuais'], ['pmAtual', 'PM atuais'], ['tibares', 'Tibares'],
    ['poderes', 'Poderes'], ['habilidades', 'Habilidades (só poderes reconhecidos)'], ['magias', 'Magias'], ['inventario', 'Inventário'], ['arma', 'Arma / ataque'], ['conceito', 'História e conceito'], ['notas', 'Anotações']];
  const IMP_ATTR = { forca: 'FOR', for: 'FOR', str: 'FOR', destreza: 'DES', des: 'DES', dex: 'DES', constituicao: 'CON', con: 'CON', inteligencia: 'INT', int: 'INT', sabedoria: 'SAB', sab: 'SAB', wis: 'SAB', carisma: 'CAR', car: 'CAR', cha: 'CAR' };
  const impPalavras = n => norm(String(n).replace(/([a-zà-ÿ])([A-Z])/g, '$1 $2').replace(/[_.\-\[\]0-9]+/g, ' ')).split(' ').filter(Boolean);
  // sugere o destino de um campo pelo nome dele (fichas diferentes usam nomes diferentes)
  function impDestino(c) {
    const w = impPalavras(c.n), j = ' ' + w.join(' ') + ' ', tem = (...xs) => xs.some(x => j.includes(' ' + x));
    const ehCheck = /^(Btn|Ch)$/.test(c.tipo) || c.v === 'Sim' || tem('trein', 'treino', 'trained', 'prof');
    if (tem('jogador', 'player')) return 'jogador';
    const sk = SKILL_NAMES.find(k => j.includes(' ' + norm(k) + ' '));
    if (sk) return ehCheck ? 'per:' + sk : '';
    const at = w.find(x => IMP_ATTR[x]);
    if (at && w.length <= 4 && !tem('desl', 'contr', 'cd ', 'teste')) return 'attr:' + IMP_ATTR[at];
    if (tem('raca', 'race', 'especie', 'ancestr')) return 'raca';
    if (tem('classe', 'class')) return 'classe';
    if (tem('nivel', 'level', 'nvl', 'nv ') && !tem('circulo', 'magia', 'carga')) return 'nivel';
    if (tem('origem', 'origin', 'background')) return 'origem';
    if (tem('divindade', 'deus', 'devoto', 'deity', 'god')) return 'divindade';
    if (tem('nome', 'personagem', 'name', 'heroi')) return 'nome';
    if (tem('pv', 'vida', 'hp') && tem('atual', 'current', 'agora')) return 'pvAtual';
    if (tem('pm', 'mana') && tem('atual', 'current', 'agora')) return 'pmAtual';
    if (tem('tibar', 'ts ', 'dinheiro', 'moeda', 'ouro', 'gold', 'riqueza')) return 'tibares';
    if (tem('poder', 'talento', 'feat')) return 'poderes';
    if (tem('habilidade', 'abilit')) return 'habilidades';
    if (tem('magia', 'spell', 'grimorio', 'truque')) return tem('tipo', 'circulo', 'cd', 'chave', 'conhec', 'num', 'qtd', 'total', 'atrib', 'n ') || !/[a-zà-ÿ]{4}/i.test(c.v) ? '' : 'magias';
    if (tem('inventario', 'equipamento', 'item', 'itens', 'mochila', 'bolsa', 'gear')) return 'inventario';
    if (tem('arma', 'weapon', 'ataque') && tem('nome', 'name', 'arma', 'weapon') && !tem('bonus', 'dano', 'crit')) return 'arma';
    if (tem('conceito', 'histori', 'historico')) return 'conceito';
    if (tem('anota', 'nota', 'aparenc', 'descric', 'personalid', 'objetivo', 'aliad', 'observ')) return 'notas';
    return '';
  }
  // acha um item da lista pelo texto (exato, depois o maior nome contido no texto, depois prefixo)
  function impAcha(lista, txt, campo = 'n', prefixo = true) {
    const q = norm(txt); if (!q) return null;
    const nm = x => norm(typeof x === 'string' ? x : x[campo]);
    return lista.find(x => nm(x) === q) || lista.filter(x => nm(x).length > 2 && (' ' + q + ' ').includes(' ' + nm(x) + ' ')).sort((a, b) => nm(b).length - nm(a).length)[0] || (prefixo && lista.find(x => nm(x).startsWith(q) && q.length > 3)) || null;
  }
  const impLinhas = v => String(v || '').split(/\n|;|•/).map(x => x.replace(/^\s*[-–*·]?\s*(\d+º\s*)?/, '').trim()).filter(Boolean);
  function impAplicar(linhas) {
    const N = NOVO(), rel = { ok: [], aviso: [] }, notas = [];
    const val = d => linhas.filter(l => l.dest === d && l.v).map(l => l.v);
    const um = d => val(d)[0] || '';
    N.nome = um('nome'); N.jogador = um('jogador'); N.conceito = val('conceito').join('\n\n');
    const S0 = S; S = N; // as funções de regra leem S
    try {
      if (um('raca')) { const r = impAcha(RACAS, um('raca')); if (r) { S.raca = r.n; rel.ok.push('Raça: ' + r.n); } else { rel.aviso.push('Raça não reconhecida: ' + um('raca')); notas.push('Raça (importada): ' + um('raca')); } }
      // classe(s) e nível: "Guerreiro 5", "Guerreiro 3 / Ladino 2", "Arcanista (Necromante) 4"
      const partes = [];
      String(um('classe')).split(/\/|,|\+|\be\b/).forEach(pt => { const c = impAcha(CLASSES, pt.replace(/\d+/g, ' ')); if (c) partes.push({ c: c.n, n: +(pt.match(/\d+/) || [0])[0] }); });
      let nivel = parseInt(um('nivel')) || partes.reduce((t, x) => t + x.n, 0) || 1;
      nivel = Math.max(1, Math.min(20, nivel)); S.nivel = nivel;
      if (partes.length) {
        S.classe = partes[0].c;
        if (partes.length > 1) { let L = (partes[0].n || 1) + 1; partes.slice(1).forEach(x => { for (let k = 0; k < (x.n || 1) && L <= 20; k++) S.multiNiveis[L++] = x.c; }); S.nivel = Math.max(S.nivel, L - 1); }
        rel.ok.push('Classe: ' + nomeClasses() + ' · nível ' + S.nivel);
      } else if (um('classe')) { rel.aviso.push('Classe não reconhecida: ' + um('classe')); notas.push('Classe (importada): ' + um('classe')); }
      if (um('origem')) { const o = impAcha(ORIGENS, um('origem')); if (o) { S.origem = o.n; rel.ok.push('Origem: ' + o.n); } else rel.aviso.push('Origem não reconhecida: ' + um('origem')); }
      if (um('divindade')) { const d = impAcha(B.DEUSES, um('divindade')); if (d) { S.divindade = d; rel.ok.push('Divindade: ' + d); } else rel.aviso.push('Divindade não reconhecida: ' + um('divindade')); }
      // poderes (antes dos atributos: Aumento de Atributo mexe nos valores)
      const vagas = slotsDefinidos().filter(sl => sl.lvl <= S.nivel && !sl.fixo && !sl.multi);
      const pods = [], soltos = [];
      [...val('poderes').map(v => [v, true]), ...val('habilidades').map(v => [v, false])].forEach(([v, livres]) => impLinhas(v).forEach(l => {
        const nomeL = l.split(/[:(—–]/)[0];
        const p = impAcha(POWERS, nomeL) || (nomeL.length < 40 ? impAcha(POWERS, l) : null);
        if (p && !pods.some(x => x.n === p.n && !p.repeat)) pods.push(p); else if (!p && livres) soltos.push(l);
      }));
      pods.forEach(p => { const sl = vagas.find(x => !S.slots[x.k] && foraSlot(p, x) === false) || vagas.find(x => !S.slots[x.k] && !x.tipos && !/^x/.test(x.k)); if (sl) S.slots[sl.k] = { n: p.n, tipo: p.tipo }; else soltos.push(p.n); });
      soltos.forEach(l => { const [n, ...d] = l.split(':'); S.extras.push({ n: n.trim().slice(0, 60), d: d.join(':').trim() }); });
      if (pods.length) rel.ok.push(`Poderes: ${pods.length} reconhecido${pods.length > 1 ? 's' : ''}`);
      if (soltos.length) rel.aviso.push(soltos.length === 1 ? '1 poder não reconhecido virou habilidade personalizada' : `${soltos.length} poderes não reconhecidos viraram habilidades personalizadas`);
      // atributos: aceita modificador (T20) ou valor antigo (10, 14…); ajusta a base para chegar no total
      const alvo = {};
      ATTR_IDS.forEach(a => { const v = um('attr:' + a); if (v === '') return; let n = parseInt(String(v).replace('–', '-').replace('+', '')); if (isNaN(n)) return; alvo[a] = n; });
      if (Object.values(alvo).some(n => n > 7)) Object.keys(alvo).forEach(a => { alvo[a] = Math.floor((alvo[a] - 10) / 2); });
      if (Object.keys(alvo).length) {
        S.attrModo = 'livre';
        const atual = atributos(); Object.keys(alvo).forEach(a => { S.base[a] = (+S.base[a] || 0) + alvo[a] - atual[a]; });
        rel.ok.push('Atributos: ' + Object.entries(alvo).map(([a, n]) => a + ' ' + sinal(n)).join(', '));
      }
      // perícias treinadas: preenche fixas, de classe e de Inteligência; o resto vira treino extra
      const trein = SKILL_NAMES.filter(k => linhas.some(l => l.dest === 'per:' + k && l.v));
      const c = classe();
      if (c && trein.length) {
        c.fixed.forEach((f, i) => { if (Array.isArray(f)) { const x = f.find(k => trein.includes(k)); if (x) S.per.fixo[i] = x; } });
        const vg = vagasPericias();
        trein.filter(k => !periciasTreinadas().has(k) && c.list.includes(k)).slice(0, vg.classe).forEach(k => S.per.classe.push(k));
        trein.filter(k => !periciasTreinadas().has(k)).slice(0, vg.int).forEach(k => S.per.int.push(k));
      }
      const extra = trein.filter(k => !periciasTreinadas().has(k)); S.per.extra = extra;
      if (trein.length) rel.ok.push(`Perícias treinadas: ${trein.length}` + (extra.length ? ` (${extra.length} como treino extra, fora das regras: ${extra.join(', ')})` : ''));
      // magias
      val('magias').forEach(v => impLinhas(v).forEach(l => {
        const sp = impAcha(SPELLS, l.split(/[—–:(]/)[0]); if (sp && !classeMag()) { S.magiasExtra = S.magiasExtra || []; if (!S.magiasExtra.some(x => x.n === sp.n)) S.magiasExtra.push({ n: sp.n, o: 'Outro', d: '' }); } else if (sp) { if (!S.magias.includes(sp.n)) S.magias.push(sp.n); }
        else if (l.length < 60) S.magiasManuais.push({ n: l, c: +(l.match(/(\d)\s*º/) || [0, 1])[1] });
      }));
      if (S.magias.length + S.magiasManuais.length) rel.ok.push(`Magias: ${S.magias.length} reconhecida(s)${S.magiasManuais.length ? `, ${S.magiasManuais.length} manual(is)` : ''}`);
      // inventário e armas
      const itens = [...val('inventario'), ...val('arma')].flatMap(impLinhas);
      itens.forEach(l => {
        const q = +(l.match(/[x×]\s*(\d+)\s*$/i) || l.match(/^(\d+)\s*[x×]?\s+/) || [0, 1])[1] || 1, nome = l.replace(/[x×]\s*\d+\s*$/i, '').replace(/^\d+\s*[x×]?\s+/, '').trim();
        const w = impAcha(ARMAS, nome, 'n', false), ar = impAcha(ARMADURAS, nome, 'n', false), mg = impAcha(MAGICOS, nome, 'n', false);
        if (w && norm(w.n).length >= norm(nome).length - 12) { if (!S.equip.armas.includes(w.n)) S.equip.armas.push(w.n); }
        else if (ar && /Escudo/i.test(ar.cat || ar.n)) S.equip.escudo = ar.n;
        else if (ar) S.equip.armadura = ar.n;
        else if (mg) S.equip.magicos.push(mg.n);
        else if (!linhas.some(x => x.dest === 'arma' && x.v === l)) S.equip.itens.push({ n: nome, q });
      });
      if (itens.length) rel.ok.push(`Inventário: ${S.equip.armas.length} arma(s), ${[S.equip.armadura, S.equip.escudo].filter(Boolean).length} armadura/escudo, ${S.equip.itens.length + S.equip.magicos.length} outro(s)`);
      const tb = um('tibares'); if (tb) S.equip.tibares = parseInt(String(tb).replace(/\D/g, '')) || 0;
      if (um('pvAtual')) S.vida.pv = um('pvAtual'); if (um('pmAtual')) S.vida.pm = um('pmAtual');
      S.notas = [...val('notas'), ...notas].join('\n\n');
      S.ataquesInit = false;
    } catch (e) { S = S0; throw e; }
    return rel;
  }
  function abrirImportar() {
    let ov = document.getElementById('impModal');
    if (!ov) { ov = document.createElement('div'); ov.id = 'impModal'; ov.className = 'modal'; document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('.fechar')) ov.hidden = true; }); }
    const tela = html => { ov.innerHTML = `<div class="caixa-modal imp"><button class="fechar" title="fechar"><i class="ic i-x"></i></button>${html}</div>`; ov.hidden = false; };
    tela(`<h3>Importar ficha</h3>
      <p>Escolha um arquivo. O site reconhece três tipos:</p>
      <ul class="imp-tipos"><li><b>.json</b> exportado por este site (ficha completa).</li><li><b>PDF baixado deste site</b> (ficha completa; os PDFs antigos são lidos pelos campos).</li><li><b>PDF editável de outra ficha de Tormenta20</b>: o site lê os campos preenchidos, sugere onde cada um entra e você confere antes de importar.</li></ul>
      <label class="btn imp-arq">Escolher arquivo…<input type="file" id="impArq" accept=".json,.pdf,application/pdf,application/json" hidden></label>
      <p class="pequeno muted">A importação substitui a ficha atual. Exporte-a antes, se quiser guardá-la.</p>`);
    ov.querySelector('#impArq').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      const buf = new Uint8Array(await f.arrayBuffer());
      const fim = (novo, rel) => { S = migra(novo); aba = 'personagem'; salvar(); render(); tela(`<h3>Ficha importada</h3>${rel ? `<ul class="imp-rel">${rel.ok.map(x => `<li class="ok"><i class="ic i-ok"></i> ${esc(x)}</li>`).join('')}${rel.aviso.map(x => `<li class="av"><i class="ic i-av"></i> ${esc(x)}</li>`).join('')}</ul><p class="pequeno muted">Confira as etapas: escolhas que a outra ficha não informa (benefícios de origem, perícias por etapa, magias sem nome conhecido) podem precisar de ajuste.</p>` : '<p>A ficha completa foi carregada.</p>'}<div class="linha"><button class="btn fechar-ok">Ver a ficha</button></div>`); ov.querySelector('.fechar-ok').onclick = () => { ov.hidden = true; aba = 'ficha'; render(); window.scrollTo(0, 0); }; };
      try {
        if (buf[0] === 0x7B || /\.json$/i.test(f.name)) { fim(JSON.parse(new TextDecoder().decode(buf))); return; }
        const r = await window.FichaPDF.ler(buf);
        if (r.estado) { fim(r.estado); return; }
        const comValor = r.campos.filter(c => c.v && !/^[—–-]$/.test(c.v));
        if (!comValor.length) { tela(`<h3>Nenhum dado encontrado</h3><p>${r.criptografado ? 'Este PDF é protegido (criptografado) e o navegador não consegue ler os campos. Abra-o num leitor de PDF, use “Salvar como” / “Imprimir para PDF” sem proteção, ou copie os dados à mão.' : r.campos.length ? 'O PDF tem campos de formulário, mas estão vazios.' : 'Este PDF não tem campos de formulário preenchíveis (pode ser uma ficha escaneada ou “achatada”).'}</p><div class="linha"><button class="btn sec" id="impVolta">Escolher outro arquivo</button></div>`); ov.querySelector('#impVolta').onclick = abrirImportar; return; }
        const linhas = comValor.map(c => ({ ...c, dest: impDestino(c) }));
        // um campo por destino simples; o resto fica para conferência
        const unicos = ['nome', 'jogador', 'raca', 'classe', 'nivel', 'origem', 'divindade', 'pvAtual', 'pmAtual', 'tibares', ...ATTR_IDS.map(a => 'attr:' + a)];
        unicos.forEach(d => { const ls = linhas.filter(l => l.dest === d); if (ls.length > 1) { const pref = ls.find(l => /mod/i.test(l.n)) || ls[0]; ls.forEach(l => { if (l !== pref) l.dest = ''; }); } });
        const opDest = l => `<select data-imp="${linhas.indexOf(l)}">${IMP_DEST.map(([k, t]) => k === 'per' ? `<optgroup label="Perícia treinada">${SKILL_NAMES.map(sk => `<option value="per:${esc(sk)}" ${l.dest === 'per:' + sk ? 'selected' : ''}>${esc(sk)}</option>`).join('')}</optgroup>` : `<option value="${k}" ${l.dest === k ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
        const nRec = linhas.filter(l => l.dest).length;
        tela(`<h3>Conferir importação</h3>
          <p>Encontrei <b>${linhas.length}</b> campos preenchidos em <b>${esc(f.name)}</b> e reconheci <b>${nRec}</b>. Ajuste o destino de cada um se precisar. Valores calculados (Defesa, totais de perícia, PV/PM máximos) são refeitos pelo site a partir das escolhas.</p>
          <div class="imp-tabela"><table><tr><th>Campo no PDF</th><th>Valor</th><th>Vai para</th></tr>
          ${[...linhas].sort((a, b) => !!b.dest - !!a.dest).map(l => `<tr class="${l.dest ? '' : 'ign'}"><td><code>${esc(l.n.length > 34 ? '…' + l.n.slice(-33) : l.n)}</code></td><td>${esc(l.v.length > 80 ? l.v.slice(0, 78) + '…' : l.v).replace(/\n/g, '<br>')}</td><td>${opDest(l)}</td></tr>`).join('')}</table></div>
          <div class="linha imp-acoes"><button class="btn sec" id="impVolta">Outro arquivo</button><button class="btn" id="impOk">Importar ficha</button></div>`);
        ov.querySelectorAll('[data-imp]').forEach(sel => sel.onchange = () => { linhas[+sel.dataset.imp].dest = sel.value; sel.closest('tr').classList.toggle('ign', !sel.value); });
        ov.querySelector('#impVolta').onclick = abrirImportar;
        ov.querySelector('#impOk').onclick = () => { const S0 = S; try { const rel = impAplicar(linhas); fim(S, rel); } catch (err) { S = S0; console.error(err); alert('Não consegui importar: ' + err.message); } };
      } catch (err) { console.error(err); tela(`<h3>Arquivo não reconhecido</h3><p>${esc(err.message || String(err))}</p><div class="linha"><button class="btn sec" id="impVolta">Escolher outro arquivo</button></div>`); ov.querySelector('#impVolta').onclick = abrirImportar; }
    };
  }
  document.getElementById('bAjustes').onclick = abreGaveta;
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fechaGaveta(); });
  function abertura() {
    const ld = document.getElementById('loader'); if (!ld) return;
    let visto = false; try { visto = sessionStorage.getItem('forja-loader'); sessionStorage.setItem('forja-loader', '1'); } catch (e) { /* ignora */ }
    if (visto || matchMedia('(prefers-reduced-motion: reduce)').matches) { ld.remove(); return; }
    const n = ld.querySelector('.pct'), t0 = performance.now(), dur = 900;
    const passo = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(100 * (1 - Math.pow(1 - k, 3))); n.textContent = String(v).padStart(3, '0') + '%'; ld.style.setProperty('--k', k); if (k < 1) requestAnimationFrame(passo); else { ld.classList.add('saindo'); setTimeout(() => ld.remove(), 450); } };
    requestAnimationFrame(passo);
  }

  // ------------------------------------------------------------------ 1. início
  function rPersonagem(m) {
    const r = raca(), c = classe();
    const etapas = ETAPAS.filter(e => e[0] !== 'personagem');
    const sts = etapas.map(e => statusAba(e[0]));
    const feitas = sts.filter(x => x === 'ok').length, total = sts.filter(x => x !== 'na').length;
    const comecou = !!(S.nome || S.raca || S.classe);
    const PAT = [['Iniciante', 1, 4, 'Recém-saído da vila'], ['Veterano', 5, 10, 'Já tem cicatrizes e fama'], ['Campeão', 11, 16, 'Conhecido em todo o reino'], ['Lenda', 17, 20, 'Lutando contra deuses']];
    const proxima = etapas.find((e, i) => sts[i] === 'pend') || etapas.find((e, i) => !sts[i]) || etapas[0];
    m.innerHTML = `
      <section class="ini-hero">
        <div class="ini-hero-txt">
          <p class="ini-kicker">Builder de fichas · Tormenta20</p>
          <h1 class="ini-titulo">Forje seu herói <span>passo a passo.</span></h1>
          <p class="ini-lead">Escolha raça, classe, origem, poderes e magias com as regras conferidas a cada etapa. No fim, a ficha sai pronta para imprimir ou em PDF editável.</p>
          <div class="ini-acoes">
            <button class="btn" data-aba="${comecou ? proxima[0] : 'raca'}">${comecou ? 'Continuar: ' + esc(proxima[1]) : 'Começar pela raça'} →</button>
            <button class="btn sec" id="iniImp">Importar ficha</button>
            ${comecou ? '<button class="lnk" data-aba="ficha">ver ficha</button>' : ''}
          </div>
        </div>
        <aside class="ini-cartao ${comecou ? '' : 'vazio'}" aria-label="Resumo do herói">
          <div class="ini-c-topo"><span>Seu herói</span><span>${String(S.nivel).padStart(2, '0')} · ${PATAMAR(S.nivel)}</span></div>
          <div class="ini-c-nome">${esc(S.nome || 'Sem nome')}</div>
          <div class="ini-c-sub">${esc([r && r.n, c && nomeClasses(), S.origem].filter(Boolean).join(' · ') || 'Raça, classe e origem aparecem aqui')}</div>
          <div class="ini-c-num"><span><small>PV</small><b>${c ? pv() : '—'}</b></span><span><small>PM</small><b>${c ? pm() : '—'}</b></span><span><small>Defesa</small><b>${c ? defesa() : '—'}</b></span></div>
          <div class="ini-c-prog"><div class="ini-barra"><i style="width:${Math.round(100 * feitas / Math.max(1, total))}%"></i></div><small>${feitas} de ${total} etapas concluídas</small></div>
        </aside>
      </section>
      <div class="painel"><div class="faixa">Identidade</div>
        <div class="grade g2">
          <div><label for="fNome">Nome do herói</label><input id="fNome" value="${esc(S.nome)}" placeholder="ex.: Lisandra de Valkaria"></div>
          <div><label for="fJog">Jogador</label><input id="fJog" value="${esc(S.jogador)}" placeholder="opcional"></div>
        </div>
        <label class="ini-rot">Nível do personagem <b>${S.nivel}º</b></label>
        <div class="ini-pat">${PAT.map(([n, a, z, d]) => `<button class="${S.nivel >= a && S.nivel <= z ? 'sel' : ''}" data-pat="${a}"><b>${n}</b><small>níveis ${a}–${z}</small><span>${d}</span></button>`).join('')}</div>
        <div class="ini-niveis">${Array.from({ length: 20 }, (_, i) => `<button class="${S.nivel === i + 1 ? 'sel' : ''}" data-niv="${i + 1}" aria-label="Nível ${i + 1}">${i + 1}</button>`).join('')}</div>
        <p class="pequeno muted">Na dúvida, comece no 1º nível — é o padrão das campanhas novas.</p>
        <details class="mais" ${S.conceito ? 'open' : ''}><summary>História e conceito (opcional)</summary><textarea id="fConc" placeholder="Quem é, de onde veio, o que busca…">${esc(S.conceito)}</textarea></details>
      </div>
      <p class="ini-nota">Toque em <span class="info" aria-hidden="true">i</span> para ler a regra · <i class="ic i-av"></i> marca o que sai das regras · tudo fica salvo neste navegador</p>`;
    const bind = (id, k, f) => m.querySelector(id).addEventListener('change', e => set(() => { S[k] = f ? f(e.target.value) : e.target.value; }));
    bind('#fNome', 'nome'); bind('#fJog', 'jogador'); bind('#fConc', 'conceito');
    m.querySelectorAll('[data-niv]').forEach(b => b.onclick = () => set(() => { S.nivel = +b.dataset.niv; }));
    m.querySelectorAll('[data-pat]').forEach(b => b.onclick = () => set(() => { const a = +b.dataset.pat; if (PATAMAR(S.nivel) !== PATAMAR(a)) S.nivel = a; }));
    m.querySelector('#iniImp').onclick = abrirImportar;
  }
  // ------------------------------------------------------------------ 5. divindade
  // ---- devoto fundamentalista (Deuses de Arton, p. 10): dogma por divindade e classe
  const FUND_ROT = { clerigo: 'Sacerdote (clérigo ou frade)', druida: 'Druida', paladino: 'Paladino' };
  function armaPreferida(deus) { const a = String((X.perfis[deus] || {})['Arma Preferida'] || '').replace(/\.$/, ''); return /^Nenhuma/.test(a) ? '' : a; }
  function armasForaDogma() {
    const pref = armaPreferida(S.divindade); if (!S.fundamentalista || !pref || /^Nimb/.test(S.divindade)) return [];
    return S.equip.armas.filter(n => !norm(n).startsWith(norm(pref)));
  }
  function dogmaFund(deus) {
    const tab = (X.fundamentalistas || {})[deus] || {}, ks = Object.keys(tab);
    if (!ks.length) return { ks, k: '', x: null };
    const c = classe(), cn = c ? norm(c.n) : '';
    const prop = /clerig|frade/.test(cn) ? 'clerigo' : /druida/.test(cn) ? 'druida' : /paladino/.test(cn) ? 'paladino' : '';
    const k = prop && tab[prop] ? prop : (tab[S.fundDogma] ? S.fundDogma : ks[0]);
    return { ks, k, x: tab[k], proprio: prop && tab[prop] ? prop : '', livre: !prop };
  }
  function painelFundamentalista() {
    const deus = S.divindade, pref = armaPreferida(deus), dg = dogmaFund(deus), fora = armasForaDogma(), R = X.fundRegra || {};
    const regras = [
      ['Ganha', `+1 poder concedido de ${esc(deus)} (o espaço extra aparece na etapa Poderes).`],
      ['Obrigação', `${pref ? `Usa apenas a arma preferida: <b>${esc(pref)}</b>.` : 'A divindade não tem arma preferida: nenhuma restrição de arma.'} Segue o dogma abaixo, além das Obrigações &amp; Restrições normais.`],
      ['Se violar', 'Perde os PM e as habilidades de classe divina até o dia seguinte. Uma segunda violação na mesma aventura exige penitência.']
    ];
    const outros = Object.entries(X.fundamentalistas || {}).filter(([g]) => g !== deus);
    return `<div class="painel fund ${S.fundamentalista ? 'on' : ''}"><div class="faixa">Devoto fundamentalista ${fonteTag('DdA', R.p || 10)} ${info('opcional', 'fundamentalista')}</div>
      <div class="fund-topo">
        <label class="fx-tg fund-tg"><input type="checkbox" id="fFund" ${S.fundamentalista ? 'checked' : ''}><span class="fx-sw"></span><span>${S.fundamentalista ? 'Fundamentalista' : 'Devoto comum'}</span></label>
        <p class="fund-lead">Opcional: um devoto mais radical, que segue dogmas extras em troca de mais um poder concedido.</p>
      </div>
      <div class="fund-regras">${regras.map(([t, d]) => `<div class="fund-r"><b>${t}</b><p>${d}</p></div>`).join('')}</div>
      ${dg.x ? `<div class="fund-dogma">
        <div class="fd-cab"><span class="fd-rot">Dogma de ${esc(deus)}</span>${dg.ks.length > 1 ? `<span class="fd-ops">${dg.ks.map(k => `<button class="chip-f ${k === dg.k ? 'on' : ''}" data-fdog="${k}" ${dg.proprio && k !== dg.proprio ? 'disabled' : ''}>${esc(FUND_ROT[k])}</button>`).join('')}</span>` : `<span class="fd-cls">${esc(FUND_ROT[dg.k])}</span>`}</div>
        <p class="fd-r">${esc(dg.x.r)}</p>
        ${dg.livre ? `<p class="pequeno muted">Sua classe não é clérigo, druida, frade nem paladino: escolha o dogma da classe com mais afinidade.</p>` : dg.proprio ? '' : `<p class="pequeno muted">${esc(deus)} não tem dogma próprio para sua classe; vale o de ${esc(FUND_ROT[dg.k].toLowerCase())}.</p>`}
        ${dg.x.d ? `<details class="fd-livro"><summary>Texto do livro</summary><p>${esc(dg.x.d)}</p></details>` : ''}
      </div>` : `<p class="pequeno muted">Sem dogma fundamentalista descrito para ${esc(deus)}.</p>`}
      ${fora.length ? `<p class="pequeno fora"><i class="ic i-av"></i> Armas fora do dogma no equipamento: ${esc(fora.join(', '))}.</p>` : ''}
      ${outros.length ? `<details class="fund-todos"><summary>Comparar com as outras divindades</summary><ul>${outros.map(([g, t]) => `<li><b>${esc(g)}</b>${Object.entries(t).map(([k, x]) => `<span><i>${esc(FUND_ROT[k].split(' ')[0])}:</i> ${esc(x.r)}</span>`).join('')}</li>`).join('')}</ul></details>` : ''}
    </div>`;
  }
  // ------------------------------------------------------------------ painel "o que esta escolha te dá" (raça, origem, distinção, classe, divindade)
  const ABA_ORIGEM_MAG = { raca: 'Raça', origem: 'Origem', distincao: 'Distinção', classe: 'Classe' };
  const ABA_TXT = { raca: 'sua raça', origem: 'sua origem', distincao: 'sua distinção', classe: 'sua classe', divindade: 'sua divindade' };
  function slotsDaAba(aba) { return slotsDefinidos().filter(s => s.aba === aba && !s.fixo).sort((x, y) => x.lvl - y.lvl); }
  function painelConcessoes(aba) {
    const cs = concessoesPoder().filter(c => c.aba === aba);
    const fm = ABA_ORIGEM_MAG[aba] ? fontesMagia().filter(f => f.origem === ABA_ORIGEM_MAG[aba] && (!f.nivMin || nivelClasse(f.cls) >= f.nivMin)) : [];
    const ganhos = cs.filter(c => c.fixo), ouPer = cs.filter(c => c.ouPericia), slots = slotsDaAba(aba);
    const catAba = { raca: 'Raça', origem: 'Origem', distincao: 'Distinção' }[aba];
    const bonus = catAba ? efTotais().fontes.filter(f => f.tipo === 'a' && f.cat.startsWith(catAba)) : [];
    if (!ganhos.length && !ouPer.length && !slots.length && !fm.length && !bonus.length) return '';
    const pend = slots.filter(sl => sl.lvl <= S.nivel && !sl.opcional && !(S.slots[sl.k] || {}).n).length + (ABA_ORIGEM_MAG[aba] ? concPendentes(ABA_ORIGEM_MAG[aba]) : 0);
    const fixasMag = f => f.grupos.filter(g => g.fixas && (!g.nivel || S.nivel >= g.nivel)).flatMap(g => g.fixas);
    return `<div class="painel conc-painel" data-concaba="${aba}"><div class="faixa">${ico('estrela', 'faixa-ico')}O que ${ABA_TXT[aba]} te dá${pend ? ` <span class="tag fora">${pend} escolha${pend > 1 ? 's' : ''} pendente${pend > 1 ? 's' : ''}</span>` : ''}</div>
      <p class="pequeno muted">Ganhos fixos entram sozinhos na ficha. Quando o livro diz "à sua escolha", escolha aqui mesmo — a escolha também aparece nas abas Poderes e Magias.</p>
      ${ganhos.length ? `<div class="conc-bloco"><h5><i class="ic i-ok"></i> Ganho automaticamente</h5><ul class="conc-ganhos">${ganhos.map(c => { const pf = POWERS.find(x => x.n === c.fixo); return `<li class="${c.lvl > S.nivel ? 'futuro' : ''}">${defLink('poder', c.fixo, c.fixo, c.id)} <span class="muted pequeno">— ${esc(c.nome)}${c.lvl > 1 ? ` · ${c.lvl}º nível${c.lvl > S.nivel ? ' (ainda não)' : ''}` : ''}</span>${pf ? `<div class="pequeno">${esc(resumoPoder(pf.d))}</div>` : ''}</li>`; }).join('')}</ul></div>` : ''}
      ${bonus.length ? `<div class="conc-bloco"><h5><i class="ic i-ok"></i> Bônus já somados na ficha</h5><ul class="conc-ganhos">${bonus.map(f => `<li class="${f.on ? '' : 'futuro'}"><b>${esc(f.n)}</b> ${efxChips(f.mod).map(c => `<span class="fx-c">${esc(c)}</span>`).join(' ')}${f.nota ? ` <span class="muted pequeno">— ${esc(f.nota)}</span>` : ''}${f.on ? '' : ' <span class="muted pequeno">(desligado agora; ligue na aba Equipamento › Efeitos quando valer)</span>'}</li>`).join('')}</ul></div>` : ''}
      ${ouPer.map(c => `<div class="conc-bloco"><h5>${esc(c.nome)}: perícia <i>ou</i> poder geral</h5><div class="seg-op">${[['pericia', 'Treinar uma perícia'], ['poder', 'Receber um poder geral']].map(([v, t]) => `<button class="chip-f ${ouPerEscolha(c) === v ? 'on' : ''}" data-ouper="${esc(c.k)}" data-v="${v}">${t}</button>`).join('')}</div>${ouPerEscolha(c) === 'pericia' ? '<p class="pequeno muted">Você ganhou uma vaga extra de perícia racial: escolha-a na etapa <button class="lnk" data-aba="pericias">Perícias</button>.</p>' : ''}</div>`).join('')}
      ${slots.length ? `<div class="conc-bloco"><h5>${ico('estrela')} Poderes à sua escolha</h5><div class="conc-slots slots-mini"></div></div>` : ''}
      ${fm.length ? `<div class="conc-bloco"><h5>${ico('varinha')} Magias</h5>${fm.map(f => { const fx = fixasMag(f), sel = selMagiaFonte(f); return `<div class="conc-mag"><div><b>${esc(f.n)}</b>${f.attr ? ` <span class="tag">atributo-chave ${f.attr}</span>` : ''}${f.desconto ? ' <span class="tag">se aprender de novo: –1 PM</span>' : ''}</div>${fx.length ? `<p class="pequeno">Você aprende: ${fx.map(n => defLink('magia', n)).join(', ')}.</p>` : ''}${sel}</div>`; }).join('')}<p class="pequeno muted">Essas magias aparecem na aba <button class="lnk" data-aba="magias">Magias</button> e não ocupam o limite de magias conhecidas da classe.</p></div>` : ''}
    </div>`;
  }
  function ligaConcessoes(m, aba) {
    const box = m.querySelector(`[data-concaba="${aba}"] .conc-slots`); if (box) montaSlots(box, slotsDaAba(aba));
    m.querySelectorAll(`[data-concaba="${aba}"] [data-ouper]`).forEach(b => b.onclick = () => set(() => { (S.escolhas.ouPer ||= {})[b.dataset.ouper] = b.dataset.v; }));
    m.querySelectorAll(`[data-concaba="${aba}"] [data-magfonte]`).forEach(s => s.onchange = () => set(() => { const l = (S.escolhas.magFonte ||= {})[s.dataset.magfonte] ||= []; l[+s.dataset.i] = s.value; }));
  }
  function rDivindade(m) {
    const ops = opcoesDeus(), c = classe();
    const card = d => { const pf = X.perfis[d.n] || {}; const bl = !!d.motivo; return `<button class="cartao ${S.divindade === d.n ? 'sel' : ''} ${bl ? 'bloq' : ''}" data-deus="${esc(d.n)}" ${bl && !S.livre ? 'aria-disabled="true"' : ''}>${info('deus', d.n)}<div class="t">${esc(d.n.replace(/ \(.*\)$/, ''))}</div><div class="s">${esc(AMPLA.includes(d.n) ? d.n.match(/\((.*)\)/)[1] : (pf['Áreas de Influência'] || '').split(',').slice(0, 3).join(', '))}</div>${bl ? `<div class="s fora-txt">${S.livre ? '<i class="ic i-av"></i>' : '<i class="ic i-no"></i>'} ${esc(d.motivo.length > 70 ? d.motivo.slice(0, 68) + '…' : d.motivo)}</div>` : ''}</button>`; };
    m.innerHTML = `
      <div class="painel"><div class="faixa">Regra para você</div><p class="destaque">${esc(regraDevocao())}</p></div>
      ${S.divindade ? `<div class="painel"><div class="faixa">Sua divindade</div>
        <div class="escolhido grande ${devotoMotivo(S.divindade) ? 'invalido' : ''}"><span class="nm">${defLink('deus', S.divindade)}</span> <button class="x" id="limpaDeus" title="Deixar de ser devoto" aria-label="Remover divindade"><i class="ic i-x"></i></button>
          ${devotoMotivo(S.divindade) ? `<div class="pequeno fora"><i class="ic i-av"></i> Fora das regras: ${esc(devotoMotivo(S.divindade))}</div>` : ''}
          ${devocaoAmpla() ? `<div class="pequeno">${esc(X.regrasDevocao.devocaoAmpla)}</div>` : `<div class="pequeno">Poderes concedidos possíveis: ${concedidosDe(S.divindade).map(p => defLink('poder', p.n, p.n, p.id)).join(', ') || '—'}. Escolha-os na etapa Poderes.</div>`}
</div></div>
      ${!devocaoAmpla() ? painelFundamentalista() : ''}${painelConcessoes('divindade')}` : ''}
      ${S.divindade && !devocaoAmpla() && (X.perfis[S.divindade] || T.deuses[S.divindade]) ? `<div class="painel"><div class="faixa">${esc(S.divindade)} ${fonteTag('T20', 96)}</div>${deusInfo(S.divindade)}</div>` : ''}
      <div class="painel"><div class="faixa">Escolha</div>
        <div id="cDeus" class="busca-topo"></div>
        <div class="cartoes">
          <button class="cartao ${!S.divindade ? 'sel' : ''}" data-deus="">${c && c.devoto ? '' : ''}<div class="t">Nenhuma</div><div class="s">Não devoto${c && c.devoto ? ' — <i class="ic i-av"></i> sua classe exige devoção' : ''}</div></button>
          ${ops.map(card).join('')}
        </div></div>`;
    ligaConcessoes(m, 'divindade');
    const lim = m.querySelector('#limpaDeus'); if (lim) lim.onclick = () => set(() => { S.divindade = ''; S.fundamentalista = false; });
    const ff = m.querySelector('#fFund'); if (ff) ff.onchange = () => set(() => { S.fundamentalista = ff.checked; });
    m.querySelectorAll('[data-fdog]').forEach(b => b.onclick = () => set(() => { S.fundDogma = b.dataset.fdog; }));
    m.querySelectorAll('[data-deus]').forEach(b => b.onclick = e => { if (e.target.closest('[data-def]') || b.getAttribute('aria-disabled')) return; set(() => { S.divindade = b.dataset.deus; if (!S.divindade) S.fundamentalista = false; }); });
    combo(m.querySelector('#cDeus'), {
      placeholder: 'Buscar divindade, área de influência…',
      itens: q => ops.filter(d => filtro(q, d.n, JSON.stringify(X.perfis[d.n] || ''))).map(d => ({ n: d.n, ref: ['deus', d.n], bloq: !!d.motivo, html: `<div class="nm">${esc(d.n)}</div>${d.motivo ? `<div class="req">${esc(d.motivo)}</div>` : ''}` })),
      aoEscolher: v => set(() => { S.divindade = v; })
    });
  }
  // raças de Ameaças/Bestiário trazem a própria lista de devotos ("Devotos." no quadro da raça)
  const devRacaLivro = (r, deus) => { if (!r || !['AmA', 'BdA'].includes(r.src) || r.devocao == null) return null; if (/^Qualquer/i.test(r.devocao)) return true; return r.devocao.split(/,\s*|\s+\(/).some(x => norm(x) === norm(deus)); };
  const RACA_DEV = { 'Suraggel (Aggelus)': 'aggelus', 'Suraggel (Sulfure)': 'sulfure', 'Sereia/Tritão': 'sereia/tritão', 'Goblin': 'goblin' };
  function devotoMotivo(deus) {
    // '' = pode ser devoto; texto = por que não pode (regras de Deuses de Arton, p. 34)
    const c = classe(), r = raca();
    if (AMPLA.includes(deus)) {
      if (deus === 'Panteão (devoção ampla)') return c && ['Clérigo', 'Frade'].includes(c.n) ? '' : 'Devoção ampla ao Panteão: apenas clérigos e frades.';
      if (deus === 'Arton (sem divindade)') return c && c.n === 'Druida' ? '' : 'Druida de Arton: apenas druidas.';
      return c && c.n === 'Paladino' ? '' : 'Paladino do Bem: apenas paladinos.';
    }
    if (c && c.devoto === 'druida' && !B.DRUIDA_DEUSES.includes(deus)) return 'Druidas servem apenas Allihanna, Megalokk, Oceano, Aharadak, Tenebra ou Arton.';
    if (c && c.devoto === 'paladino' && !B.PALADINO_DEUSES.includes(deus)) return 'Paladinos servem apenas deuses que aceitam paladinos (ou o Bem).';
    if (opc('devocoesAbertas')) return '';
    if (c && ['Clérigo', 'Frade', 'Druida', 'Paladino'].includes(c.n)) return '';
    const dv = X.devotos[deus]; if (!dv) return '';
    if (r && X.regrasDevocao.racasLivres.includes(r.n)) return '';
    if (devRacaLivro(r, deus)) return '';
    if (r && r.suraggel && S.heranca) { const h = L.suraggelHerancas.find(x => x.n === S.heranca); if (h && h.d.includes(deus)) return ''; }
    const rn = r ? (RACA_DEV[r.n] || r.n.toLowerCase()) : '';
    const okR = dv.racas.includes('todas') || (rn && dv.racas.some(x => x === rn || x.replace(/s$/, '') === rn || (x === 'duyshidakk' && rn === 'goblin')));
    const okC = dv.classes.includes('todas') || (c && dv.classes.includes(c.n.toLowerCase()));
    if (okR || okC) return '';
    return `${deus} aceita como devotos: raças ${dv.racas.join(', ')}; classes ${dv.classes.join(', ')}.`;
  }
  function opcoesDeus() {
    const lista = B.DEUSES.map(n => ({ n }));
    lista.push({ n: 'Panteão (devoção ampla)' }, { n: 'Arton (sem divindade)' }, { n: 'Paladino do Bem (sem divindade)' });
    return lista.map(d => ({ ...d, motivo: devotoMotivo(d.n) }));
  }
  function regraDevocao() {
    const c = classe();
    if (!c) return 'Escolha a classe para ver as regras de devoção.';
    if (c.devoto === true) return `${c.n}s são obrigatoriamente devotos (Devoto Fiel) e recebem dois poderes concedidos — ou servem ao Panteão inteiro (devoção ampla: sem poderes concedidos, +2 PM por patamar).`;
    if (c.devoto === 'druida') return 'Druidas devem ser devotos de um deus da natureza (ou druida de Arton).';
    if (c.devoto === 'paladino') return 'Paladinos devem servir um deus que aceite paladinos (ou o Bem).';
    return 'Opcional. Um devoto recebe um poder concedido e deve seguir Obrigações & Restrições. Só pode ser devoto quem tem a raça ou a classe na lista da divindade (Deuses de Arton, p. 34).';
  }
  const concedidosDe = g => POWERS.filter(p => p.tipo === 'Concedido' && on(p.src) && String(p.gods || '').split(/,\s*/).includes(g));

  // ------------------------------------------------------------------ 2. raça
  function rRaca(m) {
    const r = raca();
    m.innerHTML = `<h2>Raça</h2>
      <div class="painel"><div class="faixa">Escolha sua raça</div><div id="cRaca" style="margin-bottom:.8rem"></div>
        <div class="cartoes">${RACAS.filter(x => on(x.src)).map(x => `<button class="cartao ${S.raca === x.n ? 'sel' : ''}${arteFora('raca', x.n) ? ' tem-arte' : ''}" data-raca="${esc(x.n)}">${arteCard('raca', x.n)}${info('raca', x.n)}<span class="cartao-ico">${icoRaca(x.n)}</span><div class="t">${esc(x.n)}</div><div class="s">${esc(txtAttr(x))}</div><div class="s">${fonteTag(x.src, x.p)}</div></button>`).join('')}</div>
      </div><div id="detRaca"></div>`;
    combo(m.querySelector('#cRaca'), {
      placeholder: 'Buscar raça…', valor: '',
      itens: q => RACAS.filter(x => on(x.src) && filtro(q, x.n, x.feats.join(' '))).map(x => ({ n: x.n, ref: ['raca', x.n], html: `<div class="nm">${esc(x.n)} ${fonteTag(x.src, x.p)}</div><div class="ds">${esc(txtAttr(x))}</div>` })),
      aoEscolher: v => set(() => escolheRaca(v))
    });
    m.querySelectorAll('[data-raca]').forEach(b => b.onclick = () => set(() => escolheRaca(b.dataset.raca)));
    if (!r) return;
    const d = m.querySelector('#detRaca');
    let html = `<div class="painel rc"><div class="faixa">Raça escolhida</div>${racaPainel(r)}</div><div class="painel" id="rcEsc"><div class="faixa">Suas escolhas de raça</div>`;
    if (r.opcoes) html += r.opcoes.map(g => { const esc0 = S.racaOpc[g.k] || [];
      return `<h4>${esc(g.t)}${g.n > 1 ? ` <small class="muted">(escolha ${g.n})</small>` : ''}</h4><div class="linha">${Array.from({ length: g.n }, (_, i) => `<select data-ropc="${esc(g.k)}" data-ri="${i}" style="width:auto"><option value="">—</option>${g.itens.map(it => `<option ${esc0[i] === it.n ? 'selected' : ''} ${esc0.includes(it.n) && esc0[i] !== it.n ? 'disabled' : ''}>${esc(it.n)}</option>`).join('')}</select>`).join(' ')}</div>`
        + esc0.slice(0, g.n).map(n => g.itens.find(it => it.n === n)).filter(Boolean).map(it => `<div class="escolhido" style="margin-top:.4rem"><span class="nm">${esc(it.n)}</span><div class="pequeno">${realceNum(fmtTexto(it.d))}</div></div>`).join(''); }).join('');
    const rf = freeRaca(r);
    if (rf) {
      html += `<h4>Atributos à escolha (+${rf.v} em ${rf.n} diferentes${rf.except ? ', exceto ' + rf.except.join(', ') : ''})</h4><div class="linha">`;
      for (let i = 0; i < rf.n; i++) html += `<select data-livre="${i}" style="width:auto"><option value="">—</option>${ATTR_IDS.filter(a => !(rf.except || []).includes(a) && !(r.attr && r.attr[a]) && !racaEscolhidas(r).some(i => i.attr && i.attr[a] > 0)).map(a => `<option ${S.racaLivre[i] === a ? 'selected' : ''} ${S.racaLivre.includes(a) && S.racaLivre[i] !== a ? 'disabled' : ''}>${a}</option>`).join('')}</select>`;
      html += '</div>';
    }
    if (opc('racasAbertas') && Object.keys(r.attr || {}).length) {
      const usados = Object.keys(r.attr).map(a => S.racaAberta[a] || a);
      html += `<h4>Raças Abertas ${info('opcional', 'racasAbertas')}</h4><div class="linha">${Object.entries(r.attr).map(([a, v]) => `<span>${sinal(v)} em <select data-aberta="${a}" style="width:auto">${ATTR_IDS.map(x => `<option ${(S.racaAberta[a] || a) === x ? 'selected' : ''}>${x}</option>`).join('')}</select></span>`).join(' ')}</div>${new Set(usados).size < usados.length ? '<div class="pequeno fora"><i class="ic i-av"></i> Não é permitido aplicar dois modificadores no mesmo atributo.</div>' : ''}`;
    }
    if (r.bonusSkills) html += `<p class="muted">Perícias raciais: escolha ${r.bonusSkills} na aba Perícias.</p>`;
    if (r.suraggel && on('DdA')) html += `<h4>Herança planar (Deuses de Arton, p. 36) — opcional</h4><div id="cHer"></div>${S.heranca ? `<div class="escolhido" style="margin-top:.4rem"><span class="nm">${esc(S.heranca)}</span> <button class="x" id="xHer"><i class="ic i-x"></i></button><div class="pequeno">${esc((L.suraggelHerancas.find(h => h.n === S.heranca) || {}).d)}</div></div>` : ''}`;
    { const tr = tamanhoRaca(), t = tamanho();
      html += `<div class="bloco"><h5>Tamanho</h5><div class="linha"><select id="fTam" style="width:auto"><option value="">${esc(tr)} (da raça)</option>${TAMANHOS.map(x => `<option ${S.tamanho === x.n ? 'selected' : ''}>${x.n}</option>`).join('')}</select>
        ${chips([['Furtividade', sinal(t.furt)], ['Manobras', sinal(t.man)], ['Espaço', t.esp], ['Armas', t.passos ? (t.passos > 0 ? '+' : '–') + Math.abs(t.passos) + ' passo' + (Math.abs(t.passos) > 1 ? 's' : '') + ' de dano' : 'normais']])}</div>
        <p class="pequeno muted">Altere se uma habilidade, magia ou o mestre mudar seu tamanho. Os modificadores entram em Furtividade e no dano dos golpes com armas (Livro Básico, p. 106).${S.tamanho && S.tamanho !== tr ? ' <span class="fora">Diferente do tamanho da raça.</span>' : ''}</p></div>`; }
    if (r.duende) html += duendeHtml();
    html += `</div>${painelConcessoes('raca')}<div class="painel">${racaLore(r)}</div>`;
    const prr = POWERS.filter(p => p.tipo === 'Raça' && on(p.src) && racaAceita(p));
    if (prr.length) html += `<div class="painel">${acord(`Poderes de raça disponíveis (${prr.length}) <span class="pg">Heróis de Arton · escolha na etapa Poderes</span>`, `<div class="pod-resumo">${prr.map(p => `<div class="pr-card"><div class="pr-n">${defLink('poder', p.n, p.n)}</div><p>${esc(p.d)}</p>${p.pre ? `<small>Requer: ${esc(p.pre)}</small>` : ''}</div>`).join('')}</div>`)}</div>`;
    d.innerHTML = html;
    d.querySelectorAll('[data-livre]').forEach(s => s.onchange = () => set(() => { S.racaLivre[+s.dataset.livre] = s.value; }));
    d.querySelectorAll('[data-ropc]').forEach(s => s.onchange = () => set(() => { const k = s.dataset.ropc, a = (S.racaOpc[k] || []).slice(); a[+s.dataset.ri] = s.value; S.racaOpc[k] = a; const fr = freeRaca(); S.racaLivre = S.racaLivre.slice(0, fr ? fr.n : 0); }));
    d.querySelectorAll('[data-aberta]').forEach(s => s.onchange = () => set(() => { S.racaAberta[s.dataset.aberta] = s.value; }));
    const ch = d.querySelector('#cHer');
    if (ch) combo(ch, { placeholder: 'Buscar herança…', itens: q => L.suraggelHerancas.filter(h => filtro(q, h.n, h.d)).map(h => ({ n: h.n, html: `<div class="nm">${esc(h.n)}</div><div class="ds">${esc(h.d)}</div>` })), aoEscolher: v => set(() => { S.heranca = v; }) });
    const xh = d.querySelector('#xHer'); if (xh) xh.onclick = () => set(() => { S.heranca = ''; });
    if (r.duende) bindDuende(d);
    ligaConcessoes(d, 'raca');
    const ft = d.querySelector('#fTam'); if (ft) ft.onchange = () => set(() => { S.tamanho = ft.value; });
  }
  function escolheRaca(n) { if (S.raca !== n) { S.raca = n; S.racaLivre = []; S.racaAberta = {}; S.racaOpc = {}; S.heranca = ''; S.tamanho = ''; S.per.raca = []; } }
  function txtAttr(r) {
    const p = Object.entries(r.attr || {}).map(([a, v]) => `${a} ${sinal(v)}`);
    if (r.free) p.push(`+${r.free.v} em ${r.free.n} atributo${r.free.n > 1 ? 's' : ''}${r.free.except ? ' (exceto ' + r.free.except.join(', ') + ')' : ''}`);
    if (r.duende) p.push('escolhas (natureza, tamanho, dons)');
    if (r.opcoes && !p.length) p.push('pela escolha de ' + r.opcoes.filter(g => !g.opcional).map(g => g.t.toLowerCase()).join(', '));
    return p.join(', ') || '—';
  }
  function duendeHtml() {
    const d = S.duende, D = B.DUENDE;
    const sel = (k, arr) => `<select data-du="${k}" style="width:auto"><option value="">—</option>${arr.map(x => `<option ${d[k] === x.n ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select>`;
    return `<h4>Passo 1 · Natureza</h4><div class="linha">${sel('nat', D.natureza)} ${d.nat === 'Animal' ? `<select data-du="natAttr" style="width:auto"><option value="">+1 em…</option>${ATTR_IDS.map(a => `<option ${d.natAttr === a ? 'selected' : ''}>${a}</option>`).join('')}</select>` : ''}</div>
      <div class="muted">${esc((D.natureza.find(x => x.n === d.nat) || {}).d || '')}</div>
      <h4>Passo 2 · Tamanho</h4>${sel('tam', D.tamanho)}<div class="muted">${esc((D.tamanho.find(x => x.n === d.tam) || {}).d || '')}</div>
      <h4>Passo 3 · Dons (+1 em dois atributos diferentes)</h4><div class="linha">${[0, 1].map(i => `<select data-dom="${i}" style="width:auto"><option value="">—</option>${ATTR_IDS.map(a => `<option ${d.dons[i] === a ? 'selected' : ''} ${d.dons[1 - i] === a ? 'disabled' : ''}>${a}</option>`).join('')}</select>`).join('')}</div>
      <h4>Passo 4 · Presentes de Magia e de Caos (escolha 3)</h4><div class="cartoes">${D.presentes.map(p => { const ss = d.presentes.includes(p); const bloq = !ss && d.presentes.length >= 3; return `<button class="cartao ${ss ? 'sel' : ''} ${bloq ? 'bloq' : ''}" data-pres="${esc(p)}"><div class="s per-nm">${esc(p)}</div></button>`; }).join('')}</div>
      <h4>Passo 5 · Limitações</h4><div class="muted">Aversão a Ferro, Aversão a Sinos e Tabu (–5 em Diplomacia, Iniciativa, Luta ou Percepção). Heróis de Arton, p. 11.</div>`;
  }
  function bindDuende(d) {
    d.querySelectorAll('[data-du]').forEach(s => s.onchange = () => set(() => { S.duende[s.dataset.du] = s.value; }));
    d.querySelectorAll('[data-dom]').forEach(s => s.onchange = () => set(() => { S.duende.dons[+s.dataset.dom] = s.value; }));
    d.querySelectorAll('[data-pres]').forEach(b => b.onclick = () => set(() => {
      const p = b.dataset.pres, a = S.duende.presentes, i = a.indexOf(p);
      if (i >= 0) a.splice(i, 1); else if (a.length < 3 && !(p.startsWith('Afinidade') && a.some(x => x.startsWith('Afinidade')))) a.push(p);
    }));
  }

  // ------------------------------------------------------------------ 3. origem
  let ORI_VER = '', ORI_FONTE = '';
  function rOrigem(m) {
    const todas = ORIGENS.filter(x => on(x.src));
    const o = ORIGENS.find(x => x.n === S.origem);
    if (!ORI_VER || !todas.some(x => x.n === ORI_VER)) ORI_VER = o ? o.n : '';
    const ver = todas.find(x => x.n === ORI_VER);
    const fontes = [['', 'Todas'], ...[['T20', 'Livro Básico'], ['HdA', 'Heróis de Arton'], ['AdA', 'Atlas (regionais)']].filter(([k]) => todas.some(x => x.src === k))];
    const lista = todas.filter(x => !ORI_FONTE || x.src === ORI_FONTE).sort((a, b) => (b.n === S.origem) - (a.n === S.origem) || a.n.localeCompare(b.n));
    const resumo = x => x.core ? `2 de: ${[...x.pericias, ...x.poderes].join(', ')}` : (x.reg ? x.reg + ' · ' : '') + resumoPoder(x.ben, 600);
    const escolhidos = o && o.core ? S.origemBen.filter(Boolean).length : 0;
    m.innerHTML = `<h2>Origem</h2>
      <div class="painel og-guia"><div class="faixa">${ico('pergaminho', 'faixa-ico')}O que você fazia antes da aventura</div>
        <div class="og-tipos">
          <div><b>Livro Básico</b><span>Escolha <b>dois benefícios</b> da lista da origem: perícias treinadas ou poderes (um deles pode ser o poder único).</span></div>
          <div><b>Heróis de Arton</b><span>Benefício <b>fixo</b>: perícias treinadas e uma habilidade especial.</span></div>
          <div><b>Atlas de Arton</b><span>Origens <b>regionais</b>: pedem ligação com o reino indicado.</span></div>
        </div>
        ${o ? `<div class="dist-atual"><span>Sua origem:</span> <b>${esc(o.n)}</b> ${o.core ? `<span class="tag ${escolhidos === 2 ? 'ok' : 'fora'}">benefícios ${escolhidos}/2</span>` : '<span class="tag ok">benefício fixo</span>'} <button class="btn sec" id="xOri">Trocar</button></div>` : '<p class="pequeno muted">Nenhuma origem escolhida ainda. Clique em uma da lista para ver os detalhes.</p>'}
      </div>
      <div class="dist-layout">
        <div class="painel dist-lista-p">
          <div class="dist-filtros"><input type="search" id="qOri" placeholder="Filtrar por nome, região ou benefício…" autocomplete="off">
            <div class="og-fontes">${fontes.map(([k, n]) => `<button class="chip-f ${ORI_FONTE === k ? 'on' : ''}" data-ofonte="${k}">${esc(n)}</button>`).join('')}</div></div>
          <div class="dist-lista">${lista.map(x => `<button class="dist-item og-item ${x.n === ORI_VER ? 'ver' : ''} ${x.n === S.origem ? 'escolhida' : ''}" data-over="${esc(x.n)}" data-busca="${esc(norm(x.n + ' ' + (x.reg || '') + ' ' + (x.ben || '') + ' ' + (x.items || '')))}">
              <span class="og-ico">${ico(x.reg ? 'alfinete' : 'pergaminho')}</span>
              <span class="di-txt"><span><b>${esc(x.n)}</b>${x.n === S.origem ? ' <span class="tag ok">escolhida</span>' : ''}</span><small>${esc(resumo(x))}</small></span>
              <span class="di-src">${esc(x.src)}</span></button>`).join('')}</div>
        </div>
        <div class="painel dist-det og-det">${ver ? origemPainel(ver) : `<div class="faixa">Detalhes</div><p class="muted">Clique em uma origem da lista para ver itens, perícias e benefícios.</p>`}</div>
      </div>${o ? painelConcessoes('origem') : ''}`;
    m.querySelectorAll('[data-over]').forEach(b => b.onclick = () => { ORI_VER = b.dataset.over; rOrigem(m); const d = m.querySelector('.og-det'); if (d && window.innerWidth < 900) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    m.querySelectorAll('[data-ofonte]').forEach(b => b.onclick = () => { ORI_FONTE = b.dataset.ofonte; rOrigem(m); });
    const q = m.querySelector('#qOri'); q.oninput = () => { const v = norm(q.value); m.querySelectorAll('.og-item').forEach(it => { it.hidden = v && !it.dataset.busca.includes(v); }); };
    m.querySelectorAll('[data-duplo]').forEach(e => e.onchange = () => set(() => { const [c, h] = e.value.split('|'); S.escolhas.duplo = e.value ? { c, h } : null; }));
    const pega = m.querySelector('#pegaOri'); if (pega) pega.onclick = () => set(() => { S.origem = ORI_VER; S.origemBen = ['', '']; S.per.origem = []; });
    const x = m.querySelector('#xOri'); if (x) x.onclick = () => { const l = m.querySelector('.dist-lista'); if (l) l.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    m.querySelectorAll('[data-oben]').forEach(b => b.onclick = () => set(() => {
      const v = b.dataset.oben, ben = S.origemBen = (S.origemBen || ['', '']).slice(0, 2);
      const i = ben.indexOf(v);
      if (i >= 0) ben[i] = '';
      else if (!ben[0]) ben[0] = v; else if (!ben[1]) ben[1] = v; else ben[1] = v;
    }));
    m.querySelectorAll('[data-obenx]').forEach(b => b.onclick = () => set(() => { S.origemBen[+b.dataset.obenx] = ''; }));
    ligaConcessoes(m, 'origem');
  }
  function origemPainel(o) {
    const sel = S.origem === o.n, pd = n => POWERS.find(p => p.n === n);
    const ben = sel ? (S.origemBen || []) : [];
    const acao = sel ? '<span class="tag ok"><i class="ic i-ok"></i> sua origem</span>' : `<button class="btn" id="pegaOri">Escolher esta origem</button>`;
    const itens = String(o.items || '').replace(/\.$/, '').split(/,\s*|\s+e\s+(?=[A-ZÁÉÍÓÚa-z])/).map(t => t.trim()).filter(Boolean);
    const tr = !o.core && o.trained ? o.trained.split(/,\s*|\s+e\s+/).map(t => t.replace(/\s*\(.*$/, '').trim()).filter(t => SKILL_NAMES.includes(t)) : [];
    const card = (n, tipo) => {
      const ehPer = tipo === 'Perícia', p = ehPer ? null : pd(n), sk = ehPer ? B.SKILLS.find(s => s.n === n) : null;
      const on_ = ben.includes(n), unico = n === o.unico;
      const desc = ehPer ? `Treinado em ${n} (${sk ? sk.a : ''}).` : unico && o.unicoD ? o.unicoD : (p ? p.d : '');
      return `<button class="og-op ${on_ ? 'on' : ''} ${unico ? 'unico' : ''}" ${sel ? `data-oben="${esc(n)}"` : 'disabled'} title="${sel ? (on_ ? 'Remover' : 'Escolher') : 'Escolha a origem primeiro'}">
        <span class="og-op-ico">${ehPer ? icoPericia(n) : ico(unico ? 'medalha' : 'raio')}</span>
        <span class="og-op-txt"><b>${esc(n)}</b><small>${ehPer ? 'Perícia' : unico ? 'Poder único da origem' : esc((p && p.tipo) || 'Poder')}</small><span>${esc(desc)}</span></span>
        <span class="og-op-st">${on_ ? '<i class="ic i-ok"></i>' : ''}</span></button>`;
    };
    return `<div class="og-topo">
        <span class="og-sel">${ico(o.reg ? 'alfinete' : 'pergaminho')}</span>
        <div class="og-id"><div class="og-nome">${esc(o.n)} ${fonteTag(o.src, o.p)}</div>
          ${o.reg ? `<div class="og-reg">${ico('alfinete', 'mini')} Região: <b>${esc(o.reg)}</b></div>` : ''}
          ${o.lore ? `<p class="og-lead">${esc(o.lore)}</p>` : ''}</div>
        <div class="og-acao">${acao}</div>
      </div>
      <div class="og-grade">
        <div class="og-bloco"><h5>${ico('bolsa', 'mini')} Itens iniciais</h5>${itens.length ? `<ul class="og-itens">${itens.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="muted pequeno">—</p>'}</div>
        <div class="og-bloco"><h5>${ico('alvo', 'mini')} Perícias</h5>${o.core
          ? `<p class="pequeno">${o.pericias.map(n => `<span class="og-chip">${icoPericia(n, 'mini')}${esc(n)}</span>`).join(' ') || '—'}</p><p class="pequeno muted">entram como opção de benefício</p>`
          : tr.length ? `<p class="pequeno">${tr.map(n => `<span class="og-chip ok">${icoPericia(n, 'mini')}${esc(n)}</span>`).join(' ')}</p><p class="pequeno muted">treinadas automaticamente</p>` : '<p class="muted pequeno">nenhuma fixa</p>'}</div>
      </div>
      ${o.core ? `<h4 class="sub og-h">Escolha dois benefícios <small>${sel ? `${ben.filter(Boolean).length}/2 escolhidos` : 'escolha a origem para marcar'}</small></h4>
        ${sel ? `<div class="og-escolha">${[0, 1].map(i => `<div class="og-slot ${ben[i] ? 'cheio' : ''}"><small>Benefício ${i + 1}</small><b>${ben[i] ? esc(ben[i]) : '— clique em uma opção —'}</b>${ben[i] ? `<button class="lnk pequeno" data-obenx="${i}">remover</button>` : ''}</div>`).join('')}</div>` : ''}
        <div class="og-ops">${[...o.pericias.map(n => card(n, 'Perícia')), ...o.poderes.map(n => card(n, 'Poder'))].join('')}</div>`
      : `<h4 class="sub og-h">Benefício da origem</h4><div class="og-ben">${realceNum(fmtTexto(o.ben || ''))}</div>${o.quadro ? `<details class="quadro-dist"><summary>${esc(o.quadro.t)}</summary><div class="quadro-txt">${fmtTexto(o.quadro.d)}</div></details>` : ''}${o.n === 'Duplo Feérico' && sel ? duploPainel() : ''}`}`;
  }

  // ------------------------------------------------------------------ 4. classe
  function rClasse(m) {
    const c = classe();
    m.innerHTML = `<h2>Classe</h2>
      <div class="painel"><div class="faixa">Escolha sua classe</div>
        <div class="cartoes">${CLASSES.filter(x => on(x.src)).map(x => `<button class="cartao ${S.classe === x.n ? 'sel' : ''}${arteFora('classe', x.n) ? ' tem-arte' : ''}" data-cls="${esc(x.n)}">${arteCard('classe', x.n)}${info('classe', x.n)}<span class="cartao-ico">${icoClasse(x.n)}</span><div class="t">${esc(x.n)}</div><div class="s">PV ${x.pv}+Con (+${x.pvl}/nível) · PM ${x.pm}/nível</div><div class="s">${fonteTag(x.src, x.p)}</div></button>`).join('')}</div></div>
      <div id="detCls"></div>`;
    m.querySelectorAll('[data-cls]').forEach(b => b.onclick = () => set(() => { if (S.classe !== b.dataset.cls) { S.classe = b.dataset.cls; S.variante = ''; S.per.fixo = {}; S.per.classe = []; S.magias = []; } }));
    if (!c) return;
    const vs = VARIANTES.filter(v => v.base === c.n && on(v.src));
    const t = tabelaClasse();
    const d = m.querySelector('#detCls');
    const hs = t && !t.core ? Object.entries(t.abil || {}).map(([n, dd]) => ({ n, d: dd })) : habsClasse(c);
    const cp = POWERS.filter(p => p.tipo === 'Classe' && (p.cls === c.n || (variante() && p.cls === variante().n)) && on(p.src));
    d.innerHTML = `<div class="painel"><div class="faixa">${icoClasse(c.n, 'faixa-ico')}${esc(c.n)} ${fonteTag(c.src, c.p)}</div>
      ${classeInfo(c, true)}
      ${vs.length ? `<div class="bloco"><h5>Classe variante (Heróis de Arton)</h5><select id="fVar"><option value="">— ${esc(c.n)} padrão —</option>${vs.map(v => `<option ${S.variante === v.n ? 'selected' : ''}>${esc(v.n)}</option>`).join('')}</select>${S.variante ? ' ' + info('variante', S.variante) : ''}<p class="pequeno muted">A variante substitui habilidades da classe básica; PV, PM, perícias e proficiências seguem a classe básica salvo indicação.</p></div>` : ''}
      </div>
      ${painelConcessoes('classe')}
      ${painelCaminho()}
      ${painelEscolhasClasse()}
      <div class="painel">${acord(`Habilidades de classe${variante() ? ' — ' + esc(variante().n) : ''} (${hs.length})`, habCards(hs), true)}
      ${acord('Progressão por nível', tabelaProgressao())}
      ${acord(`Poderes de classe (${cp.length}) <span class="pg">escolha na etapa Poderes</span>`, habCards(cp.map(p => ({ n: p.n + (p.pre ? ' · ' + p.pre : ''), d: p.d, p: p.p, src: p.src }))))}</div>
      ${c.n === 'Treinador' ? `<div class="painel"><div class="faixa">Melhor amigo e mascotes</div><h4>Mascotes</h4><ul class="pequeno">${L.treinadorMascotes.map(x => `<li><b>${esc(x.n)}.</b> ${esc(x.d)}</li>`).join('')}</ul><h4>Tipos e truques do melhor amigo</h4><ul class="pequeno">${L.treinadorAmigo.map(x => `<li><b>${esc(x.n)}.</b> ${esc(x.d)}${x.pre ? ` <span class="req">(${esc(x.pre)})</span>` : ''}</li>`).join('')}</ul></div>` : ''}`;
    const fv = d.querySelector('#fVar'); if (fv) fv.onchange = () => set(() => { S.variante = fv.value; });
    ligaCaminho(d);
    ligaEscolhasClasse(d);
    ligaConcessoes(d, 'classe');
    d.insertAdjacentHTML('beforeend', multiclasseHtml());
    d.querySelectorAll('[data-mcniv]').forEach(sel => sel.onchange = () => set(() => { const L = sel.dataset.mcniv; if (sel.value && sel.value !== S.classe) S.multiNiveis[L] = sel.value; else delete S.multiNiveis[L]; }));
    d.querySelectorAll('[data-mcdaqui]').forEach(b => b.onclick = () => set(() => { const L = +b.dataset.mcdaqui, v = classeDoNivel(L); for (let k = L + 1; k <= S.nivel; k++) { if (v === S.classe) delete S.multiNiveis[k]; else S.multiNiveis[k] = v; } }));
    const mz = d.querySelector('#mcZera'); if (mz) mz.onclick = () => set(() => { S.multiNiveis = {}; });
  }
  // painel do caminho do arcanista (etapa Classe)
  function painelCaminho() {
    if (!temCaminho()) return '';
    const cam = caminho(), l = linhagem(), h = heranca();
    const cardCam = ([n, x]) => `<button class="cam-card ${cam === n ? 'sel' : ''}" data-caminho="${n}" aria-pressed="${cam === n}"><span class="cam-ico">${ico(x.ico)}</span><b>${n}</b><small>${esc(x.lema)}</small><span class="cam-key">${x.key === 'CAR' ? 'Carisma' : 'Inteligência'}</span></button>`;
    let det = '';
    if (cam) det = `<dl class="cam-regras">${CAMINHOS[cam].regras.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    if (cam === 'Bruxo' || cam === 'Mago') det += `<div class="cam-foco"><label>${cam === 'Bruxo' ? 'Forma do seu foco' : 'Aparência do seu grimório'}<input id="fFoco" value="${esc(S.escolhas.foco || '')}" placeholder="${cam === 'Bruxo' ? 'varinha de teixo, chapéu pontudo, cajado…' : 'tomo de couro com fecho de prata…'}"></label>${chips([['RD', '10'], ['PV do ' + (cam === 'Bruxo' ? 'foco' : 'grimório'), String(Math.floor(pv() / 2))], ['Repor', '1 semana e T$ 100']])}</div>`;
    if (cam === 'Mago') det += `<p class="pequeno">Magias memorizadas hoje: <b>${memorizadas().length}/${memorizadasMax()}</b> — marque-as na etapa Magias.</p>`;
    if (cam === 'Feiticeiro') {
      det += `<h5 class="cam-sub">Linhagem sobrenatural</h5><div class="lin-grade">${Object.entries(LINHAGENS).filter(([, x]) => on(x.src)).map(([n, x]) => `<button class="lin-card ${l === n ? 'sel' : ''}" data-linhagem="${esc(n)}" aria-pressed="${l === n}"><b>${esc(n)}</b><small>${esc(x.lema)}</small>${fonteTag(x.src || 'T20', x.p)}</button>`).join('')}</div>`;
      if (l) {
        const x = LINHAGENS[l];
        det += `<div class="lin-her">${['Básica', 'Aprimorada', 'Superior'].map((nome, i) => `<div class="her ${h > i ? 'on' : ''}"><span class="her-n">Herança ${nome.toLowerCase()} <small>${i ? (h > i ? 'você tem' : `poder Herança ${nome} (${i === 1 ? '6' : '11'}º nível)`) : '1º nível'}</small></span><p>${esc(x.h[i])}</p></div>`).join('')}</div>`;
        if (x.elem) det += `<label class="lin-op">Tipo de dano do dragão<select id="fLinElem">${ELEM_DRACO.map(e => `<option ${elemLinhagem() === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`;
        if (x.deus) det += `<label class="lin-op">Deus maior que concede a bênção<select id="fLinDeus"><option value="">— escolher —</option>${B.DEUSES.map(d => `<option ${S.escolhas.linDeus === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select></label>`;
        if (l === 'Rubra') det += `<p class="pequeno muted">O poder da Tormenta da herança básica aparece como espaço extra na etapa Poderes. Poderes da Tormenta contados: ${nPoderesTormenta()}.</p>`;
      }
    }
    return `<div class="painel caminho"><div class="faixa">${ico('estrela', 'faixa-ico')}Caminho do arcanista ${fonteTag('T20', 37)}</div>
      <p class="pequeno cam-intro">Bruxo, feiticeiro e mago lançam magia arcana de jeitos diferentes. A escolha é permanente e muda o atributo-chave, quantas magias você aprende e o que precisa carregar.</p>
      <div class="cam-grade">${Object.entries(CAMINHOS).map(cardCam).join('')}</div>${det}</div>`;
  }
  function ligaCaminho(d) {
    d.querySelectorAll('[data-caminho]').forEach(b => b.onclick = () => set(() => { S.escolhas.caminho = b.dataset.caminho; }));
    d.querySelectorAll('[data-linhagem]').forEach(b => b.onclick = () => set(() => { S.escolhas.linhagem = b.dataset.linhagem; }));
    const e = d.querySelector('#fLinElem'); if (e) e.onchange = () => set(() => { S.escolhas.linElem = e.value; });
    const g = d.querySelector('#fLinDeus'); if (g) g.onchange = () => set(() => { S.escolhas.linDeus = g.value; });
    const f = d.querySelector('#fFoco'); if (f) f.onchange = () => set(() => { S.escolhas.foco = f.value; });
  }
  function multiclasseHtml() {
    const c = classe(); if (!c) return '';
    S.multiNiveis = S.multiNiveis || {};
    const lista = classesPersonagem(), outras = CLASSES.filter(x => on(x.src));
    const regras = chips([['PV', '1º nível da nova classe dá PV de nível seguinte'], ['PM', 'somam os de cada classe'], ['Perícias e proficiências', 'não ganha as da nova classe'], ['Nível de personagem', 'soma de todas as classes']]);
    if (S.nivel < 2) return `<div class="painel"><div class="faixa">Multiclasse (opcional)</div>${regras}<p class="pequeno">Disponível a partir do 2º nível: ao subir de nível, você pode pegar um nível de outra classe. Aumente o nível na etapa Início.</p></div>`;
    const linhas = []; for (let L = 2; L <= S.nivel; L++) {
      const cn = classeDoNivel(L), k = nivelClasse(cn, L);
      linhas.push(`<div class="mc-linha ${cn !== S.classe ? 'outra' : ''}"><span class="mc-n">${L}º</span><select data-mcniv="${L}" aria-label="Classe no ${L}º nível">${outras.map(x => `<option value="${esc(x.n)}" ${x.n === cn ? 'selected' : ''}>${esc(x.n)}${x.n === S.classe ? ' (principal)' : ''}</option>`).join('')}</select><span class="mc-k">${esc(cn)} ${k}º${cn !== S.classe && k === 1 ? ' · habilidades de 1º nível' : ' · poder de classe'}</span>${L < S.nivel ? `<button class="lnk pequeno" data-mcdaqui="${L}" title="Usar esta classe em todos os níveis seguintes">repetir ↓</button>` : ''}</div>`);
    }
    const extras = lista.filter(o => o.c.n !== S.classe);
    return `<div class="painel mc"><div class="faixa">Multiclasse (opcional)</div>
      <p class="pequeno">Ao subir de nível você pode escolher outra classe (Livro Básico, p. 35). O 1º nível é sempre da classe principal; escolha abaixo a classe de cada nível seguinte.</p>
      ${regras}
      <div class="mc-resumo">${lista.map(o => `<span class="mc-tag ${o.c.n === S.classe ? 'principal' : ''}"><b>${esc(o.c.n)}</b> ${o.niv}º</span>`).join('<span class="mc-mais">+</span>')}<span class="mc-igual">= personagem de ${S.nivel}º nível</span>${extras.length ? ' <button class="lnk pequeno" id="mcZera">desfazer multiclasse</button>' : ''}</div>
      <div class="mc-grade">${linhas.join('')}</div>
      ${extras.map(({ c: cc, niv }) => { const rows = linhasProgressao(cc).filter(r => r.n <= niv); const txt = norm(rows.map(r => r.txt).join(' ')); const hs = habsClasse(cc).filter(h => txt.includes(norm(h.n).split(' (')[0])); return acord(`${esc(cc.n)} ${niv}º nível — o que você ganha`, `<ul class="pequeno">${rows.map(r => `<li><b>${r.n}º</b> ${esc(r.txt)}</li>`).join('')}</ul>${habCards(hs)}`); }).join('')}
    </div>`;
  }
  function linhasProgressao(cx) {
    const c = cx || classe(), t = tabelaDe(c), rows = [];
    for (let n = 1; n <= 20; n++) {
      let txt;
      if (t) txt = t.levels[n] || '';
      else {
        const p = [];
        if (n === 1) p.push(c.lv1); else p.push('Poder de ' + c.n.toLowerCase());
        if (c.magic && n > 1 && c.magic.circ.includes(n)) p.push(`magias (${c.magic.circ.indexOf(n) + 1}º círculo)`);
        if (n === 20) p.push(c.cap);
        txt = p.join(', ');
      }
      rows.push({ n, txt });
    }
    return rows;
  }
  function tabelaProgressao() {
    return `<table><tr><th class="num-c">Nível</th><th>Habilidades de classe</th><th class="num-c">PV</th><th class="num-c">PM</th></tr>${linhasProgressao().map(r => {
      const c = classe(), con = atributos().CON;
      const pvN = c.pv + con + (r.n - 1) * (c.pvl + con);
      return `<tr class="${r.n === S.nivel ? 'atual' : r.n > S.nivel ? 'futuro' : ''}"><td class="num-c">${r.n}º</td><td>${esc(r.txt)}</td><td class="num-c">${pvN}</td><td class="num-c">${c.pm * r.n}</td></tr>`;
    }).join('')}</table><div class="muted">PV/PM sem bônus raciais. Linhas apagadas: níveis ainda não alcançados.</div>`;
  }

  // ------------------------------------------------------------------ 5. atributos
  const KHALMYR = [3, 3, 2, 1, 0, -1];
  function khalmyrOk() { const v = ATTR_IDS.map(a => +S.base[a]).sort((x, y) => y - x); return v.join() === KHALMYR.join(); }
  function rolar(met) {
    const d = n => 1 + Math.floor(Math.random() * n);
    const r4 = () => { const x = [d(6), d(6), d(6), d(6)].sort((a, b) => a - b); return x[1] + x[2] + x[3]; };
    if (met === 'rolagem') return ATTR_IDS.map(r4);
    if (met === 'classica') return ATTR_IDS.map(() => d(6) + d(6) + d(6));
    if (met === 'epica') return ATTR_IDS.map(() => { const x = [d(6), d(6), d(6)].sort((a, b) => a - b); return x[1] + x[2] + 6; });
    if (met === 'nimb') { const x = Array.from({ length: 7 }, () => d(20)).sort((a, b) => b - a); return x.slice(0, 6); }
    if (met === 'valkaria') return Array.from({ length: 7 }, () => d(6));
    return [];
  }
  function rAtributos(m) {
    const r = bonusRaca(), au = aumentos(), t = atributos(), gasto = pontosGastos(), P = pool(), fx = faixa().attr || {};
    const metodos = X.metodos.filter(x => !x.opc || on(x.src));
    const modoAtual = S.attrModo === 'rolagem' ? S.rolMetodo : S.attrModo;
    const met = X.metodos.find(x => x.id === modoAtual) || X.metodos[0];
    let ctl;
    if (S.attrModo === 'pontos') ctl = `<p>Pontos gastos: <b style="color:${gasto === P ? 'var(--ok)' : gasto > P ? 'var(--sangue)' : 'var(--aviso)'}">${gasto} / ${P}</b> · custo: –1 (+1 ponto), 0 (0), 1 (1), 2 (2), 3 (4), 4 (7).
        ${opc('pontosVariados') ? `<select id="fPool" style="width:auto;margin-left:.5rem">${[5, 10, 15].map(v => `<option ${P === v ? 'selected' : ''} value="${v}">${v} pontos</option>`).join('')}</select> <span class="tag">Pontos Variados (HdA)</span>` : ''}</p>`;
    else if (S.attrModo === 'rolagem') ctl = `<p>Digite o <b>valor rolado</b> de cada atributo (3–20); o builder converte pela tabela${S.rolMetodo === 'nimb' ? ' do método Nimb' : ''}. <button class="btn mini" id="bRolar"><i class="ic i-dado"></i> Rolar para mim</button> <span id="rolados" class="pequeno"></span></p>
        ${S.rolMetodo === 'valkaria' ? '<p class="pequeno muted">Valkaria: cada atributo começa em 8; some os dados de 7d6 que aplicar e digite o total.</p>' : ''}`;
    else if (S.attrModo === 'khalmyr') ctl = `<p>Distribua 3, 3, 2, 1, 0 e –1. ${khalmyrOk() ? '<span class="tag ok">ok</span>' : '<span class="tag fora"><i class="ic i-av"></i> valores não correspondem ao conjunto</span>'}</p>`;
    else ctl = '<p class="muted">Digite os modificadores base (antes de raça). Sem checagem de regra.</p>';
    const caixa = a => {
      let c;
      if (S.attrModo === 'pontos') c = `<div class="ctl"><button data-a="${a.id}" data-d="-1" ${S.base[a.id] <= -1 && !S.livre ? 'disabled' : ''}>−</button><button data-a="${a.id}" data-d="1" ${(S.base[a.id] >= 4 || gasto + custoInc(S.base[a.id]) > P) && !S.livre ? 'disabled' : ''}>+</button></div>`;
      else if (S.attrModo === 'rolagem') c = `<input type="number" data-rol="${a.id}" value="${S.rol[a.id]}" min="1" max="30" style="margin:.3rem auto 0;display:block;width:5rem"><div class="pequeno muted">valor ${S.rol[a.id]} → ${sinal(baseAttr(a.id))}</div>`;
      else if (S.attrModo === 'khalmyr') c = `<select data-man="${a.id}" style="margin:.3rem auto 0;display:block;width:5rem">${[3, 2, 1, 0, -1].map(v => `<option value="${v}" ${+S.base[a.id] === v ? 'selected' : ''}>${sinal(v)}</option>`).join('')}</select>`;
      else c = `<input type="number" data-man="${a.id}" value="${S.base[a.id]}" min="-5" max="10" style="margin:.3rem auto 0;display:block">`;
      const aj = ajuste('attr', a.id);
      return `<div class="attr ${aj ? 'fora-borda' : ''}">
        <div class="sig">${icoAttr(a.id, 'attr-ico')}${a.id}</div><div class="pequeno muted">${a.n}</div>
        <div class="val">${sinal(t[a.id])}</div>
        <div class="det">base ${sinal(baseAttr(a.id))}${r[a.id] ? ` · raça ${sinal(r[a.id])}` : ''}${fx[a.id] ? ` · idade ${sinal(fx[a.id])}` : ''}${au[a.id] ? ` · aum. ${sinal(au[a.id])}` : ''}${aj ? ` · <span class="fora">ajuste ${sinal(aj)} <i class="ic i-av"></i></span>` : ''}</div>
        ${c}
        <div class="pequeno" style="margin-top:.3rem">ajuste <input type="number" class="aj" data-ajattr="${a.id}" value="${aj || ''}" placeholder="0" title="Ajuste manual (fora das regras)"></div>
      </div>`;
    };
    m.innerHTML = `<h2>Atributos</h2>
      <div class="painel"><div class="faixa">Método</div>
        <div class="linha">${metodos.map(x => `<label class="chk"><input type="radio" name="modo" value="${x.id}" ${modoAtual === x.id ? 'checked' : ''}> ${esc(x.n)}${x.opc ? ' <span class="tag">HdA</span>' : ''}</label>`).join('')}</div>
        <p class="pequeno muted">${esc(met.d)}${met.p ? ` (${esc(met.src)}, p. ${met.p})` : ''}</p>${ctl}
      </div>
      <div class="painel"><div class="grade g6">${B.ATTRS.map(caixa).join('')}</div>
        <p class="pequeno muted">“Ajuste” soma um valor manual ao atributo final (fora das regras, fica marcado com <i class="ic i-av"></i>).</p></div>
      <div class="painel"><div class="faixa">Ao longo dos níveis</div><p class="pequeno">Aumentos de atributo são escolhidos como poder de classe na aba Poderes (uma vez por patamar para o mesmo atributo).</p>
        <table><tr><th>Nível</th>${ATTR_IDS.map(a => `<th class="num-c">${a}</th>`).join('')}</tr>${[1, 5, 11, 17, S.nivel].filter((v, i, a) => v <= S.nivel && a.indexOf(v) === i).sort((a, b) => a - b).map(n => { const at = atributos(n); return `<tr><td>${n}º</td>${ATTR_IDS.map(a => `<td class="num-c">${sinal(at[a])}</td>`).join('')}</tr>`; }).join('')}</table></div>`;
    m.querySelectorAll('[name=modo]').forEach(r2 => r2.onchange = () => set(() => {
      const v = r2.value;
      if (['rolagem', 'classica', 'epica', 'valkaria', 'nimb'].includes(v)) { S.attrModo = 'rolagem'; S.rolMetodo = v; }
      else { S.attrModo = v; if (v === 'pontos') ATTR_IDS.forEach(a => { S.base[a] = Math.max(-1, Math.min(4, +S.base[a] || 0)); }); if (v === 'khalmyr' && !khalmyrOk()) ATTR_IDS.forEach((a, i) => { S.base[a] = KHALMYR[i]; }); }
    }));
    m.querySelectorAll('[data-a]').forEach(b => b.onclick = () => set(() => { const v = S.base[b.dataset.a] + +b.dataset.d; S.base[b.dataset.a] = S.livre ? Math.max(-3, Math.min(6, v)) : Math.max(-1, Math.min(4, v)); }));
    m.querySelectorAll('[data-man]').forEach(i => i.onchange = () => set(() => { S.base[i.dataset.man] = parseInt(i.value, 10) || 0; }));
    m.querySelectorAll('[data-rol]').forEach(i => i.onchange = () => set(() => { S.rol[i.dataset.rol] = parseInt(i.value, 10) || 0; }));
    m.querySelectorAll('[data-ajattr]').forEach(i => i.onchange = () => set(() => { const v = parseInt(i.value, 10) || 0; if (v) S.ajustes.attr[i.dataset.ajattr] = v; else delete S.ajustes.attr[i.dataset.ajattr]; }));
    const fp = m.querySelector('#fPool'); if (fp) fp.onchange = () => set(() => { S.pontos = +fp.value; });
    const br = m.querySelector('#bRolar');
    if (br) br.onclick = () => {
      const v = rolar(S.rolMetodo);
      if (S.rolMetodo === 'valkaria') { m.querySelector('#rolados').textContent = `7d6: ${v.join(', ')} — some aos atributos (cada um começa em 8).`; return; }
      set(() => { ATTR_IDS.forEach((a, i) => { S.rol[a] = v[i]; }); });
      const el = document.getElementById('rolados'); if (el) el.textContent = `Rolados: ${v.join(', ')} (reorganize como quiser).`;
    };
  }
  const custoInc = v => (B.POINT_COST[String(v + 1)] ?? 99) - (B.POINT_COST[String(v)] ?? 0);

  // ------------------------------------------------------------------ 6. perícias
  function vagasPericias() {
    const c = classe(), r = raca() || {}, at = atributos();
    const meia = faixa().meiaOrigem && S.origem && !(ORIGENS.find(o => o.n === S.origem) || {}).core ? 1 : 0;
    const trocaVersatil = r.n === 'Humano' && S.slots.xhumano && S.slots.xhumano.n ? 1 : 0;
    const perConc = concessoesPoder().filter(x => x.ouPericia && ouPerEscolha(x) === 'pericia').length;
    return { classe: Math.max(0, (c ? c.choose : 0) + complMods().pericias - meia), int: Math.max(0, at.INT), raca: (r.bonusSkills || 0) - trocaVersatil + perConc };
  }
  function pendPericias() {
    const c = classe(), v = vagasPericias(); if (!c) return false;
    const fx = c.fixed.some((f, i) => Array.isArray(f) && !S.per.fixo[i]);
    return fx || S.per.classe.filter(Boolean).length < v.classe || S.per.int.filter(Boolean).length < v.int || S.per.raca.filter(Boolean).length < v.raca;
  }
  // o que cada perícia faz (resumo próprio, para os cartões)
  const PERICIA_DEF = {
    'Acrobacia': 'Equilíbrio, cambalhotas, escapar de amarras e passar por inimigos.',
    'Adestramento': 'Acalmar, treinar e conduzir animais; manejar parceiros.',
    'Atletismo': 'Correr, saltar, escalar, nadar e feitos de força bruta.',
    'Atuação': 'Cantar, dançar, tocar ou encenar para impressionar plateias.',
    'Cavalgar': 'Montar, conduzir e lutar sobre montarias.',
    'Conhecimento': 'Saber acadêmico: história, geografia, criaturas e idiomas.',
    'Cura': 'Primeiros socorros, tratar doenças, venenos e ferimentos.',
    'Diplomacia': 'Persuadir, negociar e mudar a atitude das pessoas.',
    'Enganação': 'Mentir, disfarçar-se, falsificar e fintar em combate.',
    'Fortitude': 'Resistir a venenos, doenças, cansaço e efeitos físicos.',
    'Furtividade': 'Esconder-se e mover-se sem ser notado.',
    'Guerra': 'Tática, estratégia e conhecimento de exércitos.',
    'Iniciativa': 'Agir primeiro: define a ordem dos turnos no combate.',
    'Intimidação': 'Assustar e coagir por ameaça ou presença.',
    'Intuição': 'Perceber mentiras, intenções e influências ocultas.',
    'Investigação': 'Procurar pistas, examinar objetos e pesquisar.',
    'Jogatina': 'Jogos de azar, apostas e ganhar dinheiro com sorte.',
    'Ladinagem': 'Abrir fechaduras, desarmar armadilhas e punga.',
    'Luta': 'Ataques corpo a corpo, com armas ou desarmado.',
    'Misticismo': 'Identificar magias, itens e fenômenos mágicos.',
    'Nobreza': 'Etiqueta, heráldica e leis da nobreza.',
    'Ofício': 'Fabricar e consertar itens do seu ofício.',
    'Percepção': 'Notar, ouvir e procurar o que está escondido.',
    'Pilotagem': 'Conduzir veículos: barcos, carroças e engenhocas.',
    'Pontaria': 'Ataques à distância com armas de disparo e arremesso.',
    'Reflexos': 'Esquivar de áreas, armadilhas e explosões.',
    'Religião': 'Deuses, ritos e criaturas divinas; usar itens sagrados.',
    'Sobrevivência': 'Rastrear, orientar-se e viver na natureza.',
    'Vontade': 'Resistir a medo, encantamentos e efeitos mentais.'
  };
  function rPericias(m) {
    const c = classe();
    if (!c) { m.innerHTML = '<h2>Perícias</h2><div class="painel">Escolha uma classe primeiro.</div>'; return; }
    const v = vagasPericias(), tr = periciasTreinadas();
    const grupo = (k, n, lista, rot) => {
      const sel = S.per[k] || [];
      return `<div class="painel"><div class="faixa">${rot} (${sel.filter(Boolean).length}/${n})</div><div class="cartoes">${lista.map(s => {
        const ss = sel.includes(s); const ja = !ss && tr.has(s); const cheio = !ss && sel.filter(Boolean).length >= n;
        const excesso = ss && sel.indexOf(s) >= n;
        return `<button class="cartao per-c ${ss ? 'sel' : ''} ${(ja || (cheio && !S.livre)) ? 'bloq' : ''} ${excesso ? 'fora-borda' : ''}" data-pk="${k}" data-s="${esc(s)}" data-n="${n}"><div class="s per-nm">${icoPericia(s, 'per-ico')}${esc(s)}${excesso ? ' <i class="ic i-av"></i>' : ''}<span class="per-at">${B.SKILLS.find(x => x.n === s).a}</span></div><div class="s per-def">${ja ? 'Já treinada por outra fonte.' : esc(PERICIA_DEF[s] || '')}</div></button>`;
      }).join('')}</div></div>`;
    };
    m.innerHTML = `<h2>Perícias</h2>
      <div class="painel"><div class="faixa">Perícias fixas da classe</div><div class="linha">${c.fixed.map((f, i) => Array.isArray(f)
        ? `<select data-fixo="${i}" style="width:auto"><option value="">${f.join(' ou ')}…</option>${f.map(s => `<option ${S.per.fixo[i] === s ? 'selected' : ''}>${s}</option>`).join('')}</select>`
        : `<span class="tag ok">${esc(f)}</span>`).join(' ')}</div>
        ${origemPericias().length ? `<p class="pequeno">Pela origem: ${origemPericias().map(x => `<span class="tag ok">${esc(x)}</span>`).join('')}</p>` : ''}</div>
      ${grupo('classe', v.classe, c.list, 'Perícias de classe')}
      ${v.int ? grupo('int', v.int, SKILL_NAMES, `Perícias por Inteligência (+${v.int})`) : '<div class="muted" style="margin-bottom:1rem">Inteligência 0 ou menor: sem perícias adicionais.</div>'}
      ${v.raca ? grupo('raca', v.raca, SKILL_NAMES, 'Perícias raciais') : ''}
      <div class="painel"><div class="faixa">Origem dos treinos</div><table><tr><th>Perícia</th><th>Origem</th><th>Realocar</th></tr>${[...tr].sort().map(sn => { const fixa = c.fixed.some((f, i) => Array.isArray(f) ? S.per.fixo[i] === sn : f === sn); const ori = origemPericias().includes(sn); const k = ['classe', 'int', 'raca', 'extra'].find(x => (S.per[x] || []).includes(sn)); const rot = fixa ? 'Classe (fixa)' : ori ? 'Origem' : k === 'classe' ? 'Classe' : k === 'int' ? 'Inteligência' : k === 'raca' ? (raca() && raca().n === 'Humano' ? 'Versátil' : 'Raça') : k === 'extra' ? 'Manual' : 'Poder ou habilidade'; return `<tr><td>${esc(sn)}</td><td>${esc(rot)}</td><td>${k ? `<select data-moveper="${esc(sn)}" data-from="${k}"><option value="${k}">manter</option>${[['classe', 'Classe', v.classe], ['int', 'Inteligência', v.int], ['raca', raca() && raca().n === 'Humano' ? 'Versátil' : 'Raça', v.raca]].filter(([x, , n]) => x !== k && n && (S.per[x] || []).length < n && (x !== 'classe' || c.list.includes(sn))).map(([x, r]) => `<option value="${x}">${r}</option>`).join('')}</select>` : '—'}</td></tr>`; }).join('')}</table><p class="pequeno muted">Realocar preserva o treino e apenas troca a vaga que o fornece.</p></div>
      ${S.livre ? `<div class="painel"><div class="faixa">Treino extra manual <i class="ic i-av"></i> (${(S.per.extra || []).length})</div><p class="pequeno muted">Fora das regras: marque perícias treinadas por motivos não previstos (itens, mestre, conteúdo do livro básico). Ficam sinalizadas na validação.</p><div class="cartoes">${SKILL_NAMES.map(sn => { const ss = (S.per.extra || []).includes(sn); const ja = !ss && periciasTreinadas().has(sn); return `<button class="cartao per-c ${ss ? 'sel fora-borda' : ''} ${ja ? 'bloq' : ''}" data-pk="extra" data-s="${esc(sn)}" data-n="99"><div class="s per-nm">${icoPericia(sn, 'per-ico')}${esc(sn)}</div><div class="s per-def">${esc(PERICIA_DEF[sn] || '')}</div></button>`; }).join('')}</div></div>` : ''}
      <div class="painel"><div class="faixa">Tabela de perícias (nível ${S.nivel})</div>
        <div class="tab-rola"><table><tr><th>Perícia</th><th class="num-c">Atr.</th><th class="num-c">Treino</th><th class="num-c">Outros</th><th class="num-c">Ajuste</th><th class="num-c">Total</th><th>Obs.</th></tr>${B.SKILLS.map(s => { const p = pericia(s.n); return `<tr><td class="per-td">${icoPericia(s.n, 'per-ico')}${defLink('pericia', s.n)}</td><td class="num-c">${s.a}</td><td class="num-c">${p.tr ? '<i class="ic i-ok"></i>' : ''}</td><td class="num-c">${p.outros ? sinal(p.outros) : ''}</td><td class="num-c"><input type="number" class="aj" data-ajper="${esc(s.n)}" value="${p.aj || ''}" placeholder="0" title="Ajuste manual (fora das regras)"></td><td class="num-c"><b>${p.usavel ? sinal(p.total) : '—'}</b>${p.aj ? ' <span class="fora" title="ajuste manual"><i class="ic i-av"></i></span>' : ''}</td><td class="pequeno muted">${s.t ? 'só treinada' : ''}${p.pen ? ` pen. armadura ${p.pen}` : ''}</td></tr>`; }).join('')}</table></div>
        <div class="muted">Total = metade do nível + atributo + treino (+2/+4/+6 nos níveis 1/7/15) + outros.</div></div>`;
    m.querySelectorAll('[data-fixo]').forEach(s => s.onchange = () => set(() => { S.per.fixo[s.dataset.fixo] = s.value; }));
    m.querySelectorAll('[data-ajper]').forEach(i => i.onchange = () => set(() => { const v = parseInt(i.value, 10) || 0; if (v) S.ajustes.per[i.dataset.ajper] = v; else delete S.ajustes.per[i.dataset.ajper]; }));
    m.querySelectorAll('[data-moveper]').forEach(i => i.onchange = () => set(() => { const sn = i.dataset.moveper, de = i.dataset.from, para = i.value; if (para === de) return; S.per[de] = (S.per[de] || []).filter(x => x !== sn); (S.per[para] = S.per[para] || []).push(sn); }));
    m.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => set(() => {
      const k = b.dataset.pk, s = b.dataset.s, arr = S.per[k] = S.per[k] || [];
      const i = arr.indexOf(s);
      if (i >= 0) arr.splice(i, 1); else if ((S.livre || arr.filter(Boolean).length < +b.dataset.n) && !periciasTreinadas().has(s)) arr.push(s);
    }));
  }

  // ------------------------------------------------------------------ 7. poderes
  // ------------------------------------------------------------------ poderes concedidos por raça, origem, distinção e classe
  // Lê textos como "recebe um poder geral a sua escolha", "um poder de combate ou da Tormenta à sua escolha",
  // "um poder de cavaleiro a sua escolha", "escolhido entre A, B e C" e "recebe o poder X" e gera vagas de poder
  // (escolhíveis) ou poderes ganhos automaticamente.
  const GERAIS_T = ['Combate', 'Destino', 'Magia', 'Tormenta', 'Raça', 'Grupo', 'Concedido'];
  const TIPO_TXT_PODER = { geral: GERAIS_T, combate: ['Combate'], destino: ['Destino'], magia: ['Magia'], tormenta: ['Tormenta'], concedido: ['Concedido'] };
  const CONC_LIDO = {};
  function lerConcPoder(txt) {
    const t = desresume(txt);
    if (CONC_LIDO[t]) return CONC_LIDO[t];
    const out = [], visto = new Set(), push = c => { const k = JSON.stringify(c); if (!visto.has(k)) { visto.add(k); out.push(c); } };
    let m;
    const reOp = /um poder de ([^,.]+?), escolhido entre ([^.]+)/gi;
    while ((m = reOp.exec(t))) { const ops = m[2].split(/,\s*|\s+e\s+|\s+ou\s+/).map(n => POWERS.find(p => norm(p.n) === norm(n)) || POWERS.find(p => norm(p.n.replace(/^[^:]{2,20}:\s*/, '')) === norm(n))).filter(Boolean).map(p => p.n); if (ops.length) push({ rot: 'um poder de ' + m[1].toLowerCase(), opcoes: [...new Set(ops)] }); }
    const re = /\bum poder ((?:geral|concedido|d[aeo] [A-Za-zÀ-ú]+)(?:\s+ou\s+(?:um poder\s+)?(?:geral|concedido|d[aeo] [A-Za-zÀ-ú]+))*)(?:\s*\([^)]*\))?\s+(?:a|à) sua escolha/gi;
    while ((m = re.exec(t))) {
      const tipos = new Set(), cls = [];
      m[1].split(/\s+ou\s+(?:um poder\s+)?/i).forEach(x => { const k = norm(x.replace(/^d[aeo] /i, '')); if (TIPO_TXT_PODER[k]) TIPO_TXT_PODER[k].forEach(y => tipos.add(y)); else { const c = CLASSES.find(c => norm(c.n) === k); if (c) { tipos.add('Classe'); cls.push(c.n); } } });
      if (!tipos.size) continue;
      const antes = t.slice(Math.max(0, m.index - 140), m.index);
      push(Object.assign({ rot: 'um poder ' + m[1].replace(/Tormenta/i, 'da Tormenta').replace(/da da /, 'da ').toLowerCase().replace('tormenta', 'Tormenta'), tipos: [...tipos] }, cls.length ? { clsList: cls } : {}, /treinad[oa] em uma perícia[^.]*\bou recebe\s*$/i.test(antes) ? { ouPericia: true } : {}));
    }
    const re2 = /recebe (?:também )?o poder (?:concedido |de [a-zà-ú]+ )?([A-ZÀ-Ú][^.;:]{2,70})/g;
    while ((m = re2.exec(t))) { const nz = norm(m[1]); const p = POWERS.filter(p => p.n.length >= 4 && (nz === norm(p.n) || nz.startsWith(norm(p.n) + ' '))).sort((a, b) => b.n.length - a.n.length)[0]; if (p) push({ fixo: p.n, id: p.id }); }
    return (CONC_LIDO[t] = out);
  }
  // nível do personagem em que a classe principal chega ao nível k
  const nivelPersDaClasse = k => { for (let n = 1; n <= 20; n++) if (nivelClasse(S.classe, n) >= k) return n; return 99; };
  let CACHE_CPOD = null, CACHE_CPOD_SIG = '';
  function concessoesPoder() {
    const sig = JSON.stringify([S.raca, S.origem, S.origemBen, S.distincao, S.classe, S.variante, S.nivel, S.multiNiveis, S.slots, (S.escolhas || {}).ouPer, S.racaOpc, (S.escolhas || {}).classeOp]);
    if (CACHE_CPOD && sig === CACHE_CPOD_SIG) return CACHE_CPOD;
    const out = [], r = raca(), o = ORIGENS.find(x => x.n === S.origem), d = S.distincao && L.distinctions.find(x => x.n === S.distincao);
    const add = (fonte, aba, nome, txt, base, lvl) => {
      let cs = lerConcPoder(txt);
      // alternativas ("• Caminho do Soldado… • Caminho do Governante…"): uma única vaga com as opções somadas
      const esc = cs.filter(c => !c.fixo && !c.opcoes);
      if (esc.length > 1 && /•|Se escolheu/.test(txt)) cs = cs.filter(c => !esc.includes(c)).concat([{ rot: esc.map(c => c.rot).join(' ou '), tipos: [...new Set(esc.flatMap(c => c.tipos))], clsList: [...new Set(esc.flatMap(c => c.clsList || []))] }].map(c => c.clsList.length ? c : (delete c.clsList, c)));
      cs.forEach((c, i) => out.push(Object.assign({ fonte, aba, nome, k: base + '|' + i, lvl: lvl || 1 }, c)));
    };
    // Versátil, Ambição Herdada e Deformidade já têm vagas próprias
    if (r) habsRaca(r).forEach(h => { if (!/^(Versátil|Ambição Herdada|Deformidade)$/.test(h.n)) add('Raça', 'raca', h.n, h.d, 'xr|' + r.n + '|' + h.n); });
    if (o) {
      if (o.core) (S.origemBen || []).forEach((b, i) => { if (!b || SKILL_NAMES.includes(b)) return; const p = POWERS.find(x => x.n === b); if (p) out.push({ fonte: 'Origem', aba: 'origem', nome: o.n, k: 'xo|' + o.n + '|b' + i, lvl: 1, fixo: p.n, id: p.id }); else add('Origem', 'origem', o.n, b, 'xo|' + o.n + '|b' + i); });
      else add('Origem', 'origem', o.n, [o.ben, o.trained ? 'Você é treinado em ' + o.trained : ''].join(' '), 'xo|' + o.n);
    }
    if (d && d.marca) add('Distinção', 'distincao', 'Marca: ' + String(d.marca).split(':')[0], d.marca, 'xd|' + d.n);
    const tab = S.classe && tabelaClasse();
    if (tab && !tab.core) Object.entries(tab.abil || {}).forEach(([n, txt]) => {
      const lvls = Object.keys(tab.levels || {}).map(Number).sort((a, b) => a - b), itens = l => String(tab.levels[l] || '').split(/,\s*/).map(x => norm(x)), nn = norm(n);
      const kc = lvls.find(l => itens(l).includes(nn)) || lvls.find(l => itens(l).some(x => x.startsWith(nn + ' ')));
      if (kc) add('Classe', 'classe', n + ' (' + kc + 'º nível de ' + (tab.n || S.classe).toLowerCase() + ')', textoComEscolha(n, txt), 'xv|' + (tab.n || S.classe) + '|' + n, nivelPersDaClasse(kc));
    });
    // poderes escolhidos que concedem outro poder ("recebe o poder X")
    Object.entries(S.slots || {}).forEach(([k, v]) => { if (!v || !v.n || /^x[rodvp]\|/.test(k) && !out.some(c => c.k === k)) return; const p = poderDoSlot({ k, ...v }); if (p) lerConcPoder(p.d).filter(c => c.fixo && c.fixo !== p.n).forEach((c, i) => out.push(Object.assign({ fonte: 'Poder', aba: 'poderes', nome: p.n, k: 'xp|' + p.n + '|' + i, lvl: nivelSlot(k) }, c))); });
    CACHE_CPOD_SIG = sig;
    return (CACHE_CPOD = out);
  }
  const ouPerEscolha = c => ((S.escolhas || {}).ouPer || {})[c.k] || 'poder';
  // vagas de poder vindas das concessões (as fixas viram poderes ganhos automaticamente em slotsAtivos)
  function slotsConcedidos() {
    return concessoesPoder().filter(c => !c.fixo && !(c.ouPericia && ouPerEscolha(c) === 'pericia')).map(c => ({
      k: c.k, lvl: c.lvl, fonte: c.fonte, aba: c.aba, origemNome: c.nome, conc: true,
      rot: `${c.fonte} · ${c.nome}: ${c.rot}${c.clsList && c.clsList.length ? '' : ''}`,
      tipos: c.opcoes ? null : c.tipos, opcoesFixas: c.opcoes, clsList: c.clsList, ouPericia: c.ouPericia
    }));
  }
  function poderesGanhos() { return concessoesPoder().filter(c => c.fixo && c.lvl <= S.nivel); }
  function slotsDefinidos() {
    const c = classe(), r = raca() || {}, out = [];
    if (!c) return out;
    const GERAIS = ['Combate', 'Destino', 'Magia', 'Tormenta', 'Raça', 'Grupo', 'Concedido'];
    if (S.divindade && !devocaoAmpla()) {
      let q = c.devoto === true || c.devoto === 'druida' || c.n === 'Frade' ? 2 : 1;
      if (S.fundamentalista) q += 1;
      for (let i = 0; i < q; i++) out.push({ aba: 'divindade', k: 'xdeus' + i, lvl: 1, rot: i >= q - (S.fundamentalista ? 1 : 0) && S.fundamentalista ? 'Poder concedido (fundamentalista)' : 'Poder concedido', tipos: ['Concedido'] });
    }
    if (opc('complicacoes') && S.complicacoes.filter(Boolean).length) out.push({ k: 'xcompl', lvl: 1, rot: 'Poder geral (pela complicação)', tipos: GERAIS });
    if (opc('idades') && faixa().poderExtra) out.push({ k: 'xidade', lvl: 1, rot: 'Poder geral (faixa etária ' + faixa().n + ')', tipos: GERAIS });
    if (r.n === 'Meio-Elfo') out.push({ aba: 'raca', k: 'xmeioelfo', lvl: 1, rot: 'Ambição Herdada', tipos: ['Combate', 'Destino', 'Magia', 'Tormenta', 'Raça', 'Grupo', 'Concedido'] });
    if (r.n === 'Humano') out.push({ aba: 'raca', k: 'xhumano', lvl: 1, rot: 'Versátil (opcional: troca 1 perícia)', tipos: ['Combate', 'Destino', 'Magia', 'Tormenta', 'Raça', 'Grupo'], opcional: true });
    if (r.n === 'Lefou') out.push({ aba: 'raca', k: 'xlefou', lvl: 1, rot: 'Deformidade (opcional)', tipos: ['Tormenta'], opcional: true });
    if (linhagem() === 'Rubra') out.push({ aba: 'classe', k: 'xrubra', lvl: 1, rot: 'Linhagem rubra: poder da Tormenta', tipos: ['Tormenta'] });
    if (linhagem() === 'Abençoada' && S.nivel >= 2) out.push({ aba: 'classe', k: 'xabencoada', lvl: 2, rot: `Linhagem abençoada: poder concedido${S.escolhas.linDeus ? ' de ' + S.escolhas.linDeus : ' (escolha o deus na etapa Classe)'}`, tipos: ['Concedido'], deus: S.escolhas.linDeus || '—' });
    const o = ORIGENS.find(x => x.n === S.origem);
    poderesGanhos().forEach(c => out.push({ k: c.k, lvl: c.lvl, rot: `${c.fonte} · ${c.nome}`, fixo: c.fixo, fonte: c.fonte, aba: c.aba, conc: true }));
    slotsConcedidos().forEach(sl => out.push(sl));
    for (let n = 2; n <= 20; n++) {
      const cn = classeDoNivel(n), k = nivelClasse(cn, n);
      if (cn !== S.classe && k === 1) { out.push({ k: 'c' + n, lvl: n, rot: `1º nível de ${cn.toLowerCase()} (multiclasse): habilidades de 1º nível, sem poder`, fixo: '—', multi: true }); continue; }
      out.push({ k: 'c' + n, lvl: n, cls: cn, rot: `Poder de ${cn.toLowerCase()}${cn !== S.classe || ehMulticlasse() ? ` (${k}º nível)` : ''}`, tipos: ['Classe', 'Combate', 'Destino', 'Magia', 'Tormenta', 'Raça', 'Grupo', 'Concedido', 'Distinção'] });
    }
    return out;
  }
  // escolhas em aberto por etapa (poderes "à sua escolha" + magias concedidas)
  const ORIGEM_ABA = { Raça: 'raca', Origem: 'origem', Distinção: 'distincao', Classe: 'classe' };
  function pendenciasEtapas() {
    const out = {};
    const soma = (a, n, t) => { if (n) (out[a] ||= []).push(`${n} ${t}${n > 1 ? 's' : ''} a escolher`); };
    ['raca', 'origem', 'classe', 'distincao', 'divindade'].forEach(a => soma(a, slotsDaAba(a).filter(sl => sl.lvl <= S.nivel && !sl.opcional && !(S.slots[sl.k] || {}).n).length, 'poder'));
    Object.entries(ORIGEM_ABA).forEach(([o, a]) => soma(a, concPendentes(o), 'magia'));
    const o = ORIGENS.find(x => x.n === S.origem); if (o && o.core) soma('origem', 2 - (S.origemBen || []).filter(Boolean).length, 'benefício');
    return out;
  }
  function slotsPendentes() { return slotsDefinidos().filter(s => s.lvl <= S.nivel && !s.fixo && !s.opcional && !(S.slots[s.k] || {}).n).length; }
  function opcoesPoder(slot) {
    if (slot.opcoesFixas) return POWERS.filter(p => slot.opcoesFixas.includes(p.n) && (on(p.src) || S.livre));
    if (S.livre) return POWERS.filter(p => on(p.src));
    return POWERS.filter(p => on(p.src) && !foraSlot(p, slot));
  }
  function jaTem(poder, exceto) {
    return slotsAtivos().some(s => s.k !== exceto && poderDoSlot(s)?.id === poder.id);
  }
  function distincaoInfo(d) {
    const a = avaliaPre(d.req, S.nivel);
    const marca = String(d.marca || ''), k = marca.indexOf(':');
    return `${chips([['Fonte', `${esc(FONTES[d.src] || d.src)}${d.p ? ' · p. ' + d.p : ''}`], ['Poderes', d.powers.length], ['Pré-requisitos', d.req ? (a.ok ? '<i class="ic i-ok"></i> cumpridos' : '<i class="ic i-no"></i> pendentes') : 'nenhum']])}
      ${d.req ? `<div class="bloco ${a.ok ? '' : 'alerta'}"><h5>Pré-requisitos</h5><p>${esc(d.req)} ${badgePre(d.req, S.nivel)}</p></div>` : ''}
      ${d.adm ? `<div class="lore"><div class="lore-b"><h5>Admissão</h5><p>${esc(d.adm)}</p></div></div>` : ''}
      ${marca ? `<h4 class="sub">Marca da distinção</h4>${habCards([{ n: k > 0 && k < 60 ? marca.slice(0, k) : 'Marca', d: k > 0 && k < 60 ? marca.slice(k + 1).trim() : marca, src: d.src, p: d.p }])}` : ''}
      ${(d.quadros || []).length ? `<h4 class="sub">Regras e opções da distinção</h4><p class="pequeno muted">Quadros do livro que explicam como os poderes funcionam e quais opções você pode escolher.</p>${d.quadros.map(q => `<details class="quadro-dist"><summary>${esc(q.t)}</summary><div class="quadro-txt">${fmtTexto(q.d)}</div></details>`).join('')}` : ''}`;
  }
  let DIST_VER = '', DIST_SO_OK = false;
  function rDistincao(m) {
    const distOk = L.distinctions.filter(d => on(d.src));
    const dist = L.distinctions.find(d => d.n === S.distincao);
    const st = d => avaliaPre(d.req, S.nivel);
    const nOk = distOk.filter(d => st(d).ok).length;
    if (!DIST_VER || !distOk.some(d => d.n === DIST_VER)) DIST_VER = dist ? dist.n : '';
    const ver = distOk.find(d => d.n === DIST_VER);
    const marcaNome = d => { const k = String(d.marca || '').indexOf(':'); return k > 0 && k < 60 ? d.marca.slice(0, k) : ''; };
    const lista = distOk.filter(d => !DIST_SO_OK || st(d).ok || d.n === S.distincao)
      .sort((x, y) => (y.n === S.distincao) - (x.n === S.distincao) || (st(y).ok - st(x).ok) || x.n.localeCompare(y.n));
    m.innerHTML = `<h2>Distinção</h2>
      <div class="painel dist-guia">
        ${dist ? `<div class="dist-atual"><span>Sua distinção:</span> <b>${esc(dist.n)}</b> ${st(dist).ok ? '<span class="tag ok">requisitos <i class="ic i-ok"></i></span>' : '<span class="tag fora">requisitos pendentes</span>'} <button class="btn sec" id="xDist">Remover</button></div>` : '<p class="dist-vazia">Nenhuma escolhida — esta etapa é opcional. Os poderes da distinção aparecem na etapa <button class="lnk" data-aba="poderes">Poderes</button>.</p>'}
      </div>
      <div class="dist-layout">
        <div class="painel dist-lista-p">
          <div class="dist-filtros"><input type="search" id="qDist" placeholder="Filtrar por nome…" autocomplete="off">
            <label class="chk"><input type="checkbox" id="okDist" ${DIST_SO_OK ? 'checked' : ''}> só as que posso pegar agora (${nOk}/${distOk.length})</label></div>
          <div class="dist-lista">${lista.map(d => { const a = st(d); return `<button class="dist-item ${d.n === DIST_VER ? 'ver' : ''} ${d.n === S.distincao ? 'escolhida' : ''}" data-dver="${esc(d.n)}" data-busca="${esc(norm(d.n + ' ' + (d.req || '') + ' ' + marcaNome(d)))}">
              <span class="di-st ${a.ok ? 'ok' : 'no'}" title="${a.ok ? 'requisitos cumpridos' : 'falta: ' + esc(a.falhas.join(', '))}">${a.ok ? '<i class="ic i-ok"></i>' : '<i class="ic i-no"></i>'}</span>
              <span class="di-txt"><span><b>${esc(d.n)}</b>${d.n === S.distincao ? ' <span class="tag ok">escolhida</span>' : ''}</span><small>${a.ok ? esc(marcaNome(d) ? 'Marca: ' + marcaNome(d) : (d.req || 'sem pré-requisitos')) : 'falta: ' + esc(a.falhas.join(', ') || d.req)}</small></span>
              <span class="di-src">${esc(d.src)}</span></button>`; }).join('') || '<p class="muted pequeno">Nenhuma distinção cumpre os requisitos agora. Desmarque o filtro para ver todas.</p>'}</div>
        </div>
        <div class="painel dist-det">${ver ? `<div class="faixa">${esc(ver.n)} ${fonteTag(ver.src, ver.p)}</div>
            <div class="dist-acao">${S.distincao === ver.n ? '<button class="btn sec" id="xDist2">Remover esta distinção</button>' : `<button class="btn" id="pegaDist">${st(ver).ok ? 'Escolher esta distinção' : S.livre ? 'Escolher mesmo assim <i class="ic i-av"></i>' : 'Escolher (requisitos pendentes)'}</button>`}</div>
            ${distincaoInfo(ver)}
            ${acord(`Poderes da distinção (${ver.powers.length}) <span class="pg">escolhidos na etapa Poderes</span>`, habCards(ver.powers.map(p => ({ n: p.n + (p.pre ? ' · ' + p.pre : ''), d: p.d, src: ver.src, p: ver.p }))), false)}`
          : `<div class="faixa">Detalhes</div><p class="muted">Clique em uma distinção da lista para ver pré-requisitos, admissão, marca e poderes.</p>`}</div>
      </div>${dist ? painelConcessoes('distincao') : ''}`;
    m.querySelectorAll('[data-dver]').forEach(b => b.onclick = () => { DIST_VER = b.dataset.dver; rDistincao(m); const d = m.querySelector('.dist-det'); if (d && window.innerWidth < 900) d.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    const q = m.querySelector('#qDist'); q.oninput = () => { const v = norm(q.value); m.querySelectorAll('.dist-item').forEach(it => { it.hidden = v && !it.dataset.busca.includes(v); }); };
    m.querySelector('#okDist').onchange = e => { DIST_SO_OK = e.target.checked; rDistincao(m); };
    const pg = m.querySelector('#pegaDist'); if (pg) pg.onclick = () => set(() => { S.distincao = DIST_VER; });
    ['#xDist', '#xDist2'].forEach(id => { const x = m.querySelector(id); if (x) x.onclick = () => set(() => { S.distincao = ''; }); });
    ligaConcessoes(m, 'distincao');
  }
  // resumo curto de um poder: a primeira frase com regra (pula a frase de ambientação)
  function resumoPoder(d, max = 150) {
    const t = String(d || '').replace(/\s+/g, ' ').replace(/•\s*/g, '').trim(); if (!t) return '';
    const frases = t.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [t];
    const regra = /\b(você|recebe|pode|PM|\+\d|–\d|soma|teste|dano|ação|ataque|Defesa|alcance|perícia|magia|PV|nível|deslocamento|uma vez)\b/i;
    let k = frases.findIndex(f => regra.test(f)); if (k < 0) k = 0;
    let r = frases[k].trim();
    if (r.length < 70 && frases[k + 1]) r += ' ' + frases[k + 1].trim();
    if (r.length > max) { r = r.slice(0, max); r = r.slice(0, r.lastIndexOf(' ')) + '…'; }
    return r;
  }
  const TIPO_ICONE = { Classe: 'Cl', Combate: 'Co', Destino: 'De', Magia: 'Ma', Tormenta: 'To', Concedido: 'Dv', Raça: 'Ra', Origem: 'Or', Distinção: 'Di', Grupo: 'Gr' };
  function rPoderes(m) {
    const c = classe();
    if (!c) { m.innerHTML = '<h2>Poderes</h2><div class="painel">Escolha uma classe primeiro.</div>'; return; }
    const slots = slotsDefinidos();
    const distOk = L.distinctions.filter(d => on(d.src));
    const dist = distOk.find(d => d.n === S.distincao);
    m.innerHTML = `<h2>Poderes</h2>
      <div class="painel"><div class="faixa">Como funciona</div><p class="pequeno">A cada nível a partir do 2º você recebe um poder de classe, que pode ser trocado por um poder geral (combate, destino, magia, Tormenta, raça, grupo ou concedido, se devoto). Opções que não cumprem os pré-requisitos <b>no nível em que são escolhidas</b> aparecem bloqueadas (<i class="ic i-no"></i>). Poderes de classe do livro básico podem ser digitados manualmente.</p></div>
      ${dist ? `<div class="bloco"><h5>Distinção: ${defLink('distincao', dist.n)}</h5><p class="pequeno">Os poderes de ${esc(dist.n)} aparecem nas escolhas abaixo, no lugar de poderes de classe. <button class="lnk" data-aba="distincao">Trocar distinção</button></p></div>` : ''}
      <div class="painel"><div class="faixa">Escolhas por nível</div><div id="slots"></div></div>`;
    montaSlots(m.querySelector('#slots'), slots.slice().sort((x, y) => x.lvl - y.lvl));
  }
  // linhas de escolha de poder (usadas na aba Poderes e nas abas de raça, origem, distinção e classe)
  function montaSlots(box, slots) {
    slots.forEach(sl => {
      const div = document.createElement('div');
      div.className = 'slot';
      const v = S.slots[sl.k];
      const inativo = sl.lvl > S.nivel;
      if (inativo && !(v && v.n)) return;
      const p = v && v.n ? poderDoSlot({ k: sl.k, ...v }) || { n: v.n, d: 'Entrada manual.', src: 'T20', pre: '' } : null;
      const aval = p ? avaliaPre(p.pre, sl.lvl) : null;
      const dup = p?.id && !p.repeat && jaTem(p, sl.k);
      let extra = '';
      if (p && p.n === 'Aumento de Atributo') {
        const usados = Object.entries(S.slots).filter(([k, x]) => k !== sl.k && x && x.n === 'Aumento de Atributo' && PATAMAR(nivelSlot(k)) === PATAMAR(sl.lvl)).map(([, x]) => x.attr);
        extra = `<select data-aum="${sl.k}" style="width:auto;margin-top:.3rem"><option value="">atributo…</option>${ATTR_IDS.map(a => `<option ${v.attr === a ? 'selected' : ''} ${usados.includes(a) ? 'disabled' : ''}>${a}</option>`).join('')}</select>`;
      }
      if (p && /^Treinamento em Perícia/.test(p.n)) extra = `<select data-aum="${sl.k}" style="width:auto;margin-top:.3rem"><option value="">perícia…</option>${SKILL_NAMES.map(a => `<option ${v.attr === a ? 'selected' : ''}>${a}</option>`).join('')}</select>`;
      if (p && p.n === 'Conhecimento Mágico') {
        extra = [0, 1].map(i => `<label>Magia ${i + 1}<select data-magpoder="${sl.k}" data-indice="${i}"><option value="">—</option>${S.magias.filter(n => n !== (v.magias || [])[1 - i]).map(n => `<option ${(v.magias || [])[i] === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>`).join('');
      }
      div.innerHTML = `<div class="nv">${sl.lvl}º</div><div>
          <div class="pequeno muted">${esc(sl.rot)}${inativo ? ' — <b>inativo (acima do nível atual)</b>' : ''}</div>
          ${sl.multi ? `<div class="pequeno muted">Ganha as habilidades de 1º nível da nova classe (veja a etapa Classe).</div>` : sl.fixo ? `<div class="escolhido poder-sel ganho"><div class="ps-topo"><span class="nm">${POWERS.some(x => x.n === sl.fixo) ? defLink('poder', sl.fixo) : esc(sl.fixo)}</span> <span class="tag ok">ganho automático</span></div>${(() => { const pf = POWERS.find(x => x.n === sl.fixo); return pf ? `<div class="ps-resumo">${esc(resumoPoder(pf.d))}</div>` : ''; })()}</div>` :
          p ? `<div class="escolhido poder-sel ${aval && !aval.ok || dup || foraSlot(p, sl) ? 'invalido' : ''}"><div class="ps-topo"><span class="ps-ico" aria-hidden="true">${TIPO_ICONE[p.tipo] || '•'}</span><span class="nm">${defLink('poder', p.n, p.n, p.id)}</span> <span class="tag">${esc(p.tipo || 'manual')}${p.cls && p.cls !== '*' ? ' · ' + esc(p.cls) : ''}</span>${fonteTag(p.src, p.p)}${(aval && !aval.ok) || dup || foraSlot(p, sl) ? ' <span class="tag fora"><i class="ic i-av"></i> fora das regras</span>' : ''}</div>
              <div class="ps-resumo">${esc(resumoPoder(p.d))}</div>${p.d && resumoPoder(p.d).length < p.d.trim().length ? `<details class="ps-mais"><summary>texto completo</summary><p class="pequeno">${esc(p.d)}</p></details>` : ''}${p.pre ? `<div class="pequeno ps-pre">Pré-req.: ${esc(p.pre)} ${badgePre(p.pre, sl.lvl)}</div>` : ''}${dup ? '<div class="pequeno" style="color:var(--sangue)">Já escolhido em outro nível (não acumulável).</div>' : ''}${extra}</div>`
          : `<div data-combo="${sl.k}"></div>`}
        </div><div>${p && !sl.fixo ? `<button class="x" data-limpa="${sl.k}" title="remover"><i class="ic i-x"></i></button>` : ''}</div>`;
      box.appendChild(div);
      const cb = div.querySelector('[data-combo]');
      if (cb) combo(cb, {
        placeholder: 'Escolher poder — digite para filtrar (nome, efeito, tipo)…',
        itens: q => opcoesPoder(sl).filter(x => filtro(q, x.n, x.d, x.tipo, x.cls, x.dist)).map(x => {
          const a = avaliaPre(x.pre, sl.lvl); const d2 = !x.repeat && jaTem(x, sl.k); const fs = foraSlot(x, sl);
          return { n: x.n, ref: ['poder', x.n, x.id], valor: { id: x.id, n: x.n, tipo: x.tipo, cls: x.cls || '', src: x.src || '' }, bloq: !a.ok || d2 || fs, html: `<div class="nm"><span class="ps-ico" aria-hidden="true">${TIPO_ICONE[x.tipo] || '•'}</span> ${esc(x.n)} <span class="tag">${esc(x.tipo)}${x.cls && x.cls !== '*' ? ' · ' + esc(x.cls) : ''}${x.dist ? ' · ' + esc(x.dist) : ''}</span>${fonteTag(x.src, x.p)}</div><div class="ds resumo">${esc(resumoPoder(x.d, 130))}</div>${x.pre ? `<div class="req">Pré-req.: ${esc(x.pre)}${a.falhas.length ? ' — falta: ' + esc(a.falhas.join(', ')) : ''}</div>` : ''}${d2 ? '<div class="req">já escolhido</div>' : ''}${fs ? '<div class="req">não disponível para este personagem/espaço</div>' : ''}` };
        }).sort((a, b) => (a.bloq - b.bloq) || a.n.localeCompare(b.n)),
        livre: t => ({ n: t, tipo: '' }),
        aoEscolher: val => set(() => { S.slots[sl.k] = typeof val === 'string' ? { n: val } : val; })
      });
    });
    box.querySelectorAll('[data-limpa]').forEach(b => b.onclick = () => set(() => { delete S.slots[b.dataset.limpa]; }));
    box.querySelectorAll('[data-aum]').forEach(s => s.onchange = () => set(() => { S.slots[s.dataset.aum].attr = s.value; }));
    box.querySelectorAll('[data-magpoder]').forEach(s => s.onchange = () => set(() => {
      const slot = S.slots[s.dataset.magpoder];
      (slot.magias ||= ['', ''])[+s.dataset.indice] = s.value;
    }));
  }
  function foraSlot(p, sl) {
    if (!p || !p.tipo) return false;
    if (sl.opcoesFixas) return !sl.opcoesFixas.includes(p.n);
    if (sl.tipos && !sl.tipos.includes(p.tipo)) return true;
    return !(classeAceita(p, sl) && racaAceita(p) && deusAceita(p, sl) && (p.tipo !== 'Distinção' || p.dist === S.distincao));
  }
  function badgePre(pre, lvl) {
    const a = avaliaPre(pre, lvl);
    if (!a.ok) return `<span class="tag">falta: ${esc(a.falhas.join(', '))}</span>`;
    if (a.suaves.length) return `<span class="tag av" title="verifique com o mestre">conferir: ${esc(a.suaves.join(', '))}</span>`;
    return '<span class="tag ok">ok</span>';
  }

  // ------------------------------------------------------------------ 8. magias
  const ehArea = t => /\b(área|raio|esfera|cone|cubo|quadrado|linha|nuvem|cilindro|muralha|círculo)\b/i.test(t || '');
  const decimal = v => String(v).replace('.', ',');
  const resumoMagia = sp => { const d = String(sp.d || ''); if (sp.resumo) return sp.resumo; const f = d.split(/(?<=[.!?])\s+/); let o = ''; for (const s of f) { if ((o + ' ' + s).length > 300 && o) break; o = (o ? o + ' ' : '') + s; } return o; };
  const escSlug = e => norm(e || '').replace(/\s+/g, '-');
  function cartaoMagia(sp, ctx) {
    const elem = (S.escolhas.magElem || {})[sp.n] || '';
    const k = conjurar(sp, { elem }), cm = ctx.cm, meta = k.meta, fonteExt = !!(meta.conc || meta.extra);
    const fora = !fonteExt && (sp.c > cm || !magiaPermitida(sp));
    const teu = !fonteExt && teurgia(sp);
    const aprs = aprsMagia(sp), dm = k.dano, cu = k.cura, at = atributos();
    const stats = [['Execução', sp.exe], ['Alcance', sp.alc], [ehArea(sp.alvo) ? 'Área' : 'Alvo', sp.alvo], ['Duração', sp.dur], sp.res ? ['Resistência', sp.res] : null].filter(x => x && x[1]);
    const rub = ctx.rubra && (S.escolhas.rubraMagias || []).includes(sp.n);
    const apo = temPoder('Apoteose Rubra') && dm && !fonteExt;
    const apoOn = (S.escolhas.apoteoseRubra || []).includes(sp.n);
    const origem = meta.conc ? `<span class="mg-orig" title="Magia concedida: não conta no limite de magias conhecidas">${esc(meta.origem)} · ${esc(meta.fonte)}</span>` : meta.extra ? `<span class="mg-orig">${esc(meta.extra.o || 'Outro')}</span>` : '';
    const partes = dm ? (dm.partes.length > 1 ? dm.partes.map(p => `<span class="mg-parte">${esc(p.txt)} <i>${esc(p.tipo)}</i></span>`).join('<em>+</em>') : `${esc(dm.txt)}${dm.tipo ? ' <i>' + esc(dm.tipo) + '</i>' : ''}`) : '';
    const conta = dm && dm.linhas.length > 1 ? `<details class="mg-conta"><summary>Como o dano é calculado</summary><ul>${dm.linhas.map(l => `<li><b>${esc(l.n)}</b><span>${esc(l.txt)}</span></li>`).join('')}</ul></details>` : '';
    const escT = dm && dm.escolhaTipo && dm.escolhaTipo.length > 1 ? `<label class="mg-elem">tipo <select data-magelem="${esc(sp.n)}" aria-label="Tipo de dano de ${esc(sp.n)}">${dm.escolhaTipo.map(t => `<option ${t === dm.tipoEsc ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` : '';
    const opc = k.mods.filter(x => !x.auto), opcN = opc.filter(x => !x.apr), aprP = opc.filter(x => x.apr);
    return `<article class="mg esc-${escSlug(sp.esc)} ${fora ? 'mg-fora' : ''} ${fonteExt ? 'mg-ext' : ''} ${ctx.mago && !fonteExt && !ctx.memo.includes(sp.n) ? 'mg-nao-memo' : ''}">
      <header class="mg-top">
        <span class="mg-circ" title="${sp.c}º círculo">${sp.c}º</span>
        <div class="mg-nm"><b>${defLink('magia', sp.n)}</b><span class="mg-tags"><span class="mg-esc">${esc(sp.esc)}</span><span class="mg-tipo">${esc(meta.tipo !== sp.tipo ? meta.tipo + ' (' + sp.tipo.toLowerCase() + ')' : sp.tipo)}</span>${fonteTag(sp.src, sp.p)}${teu ? ' <span class="tag ok" title="Teurgista Místico: uma magia do outro tipo neste círculo">Teurgista Místico</span>' : ''}${fora ? ' <span class="tag fora"><i class="ic i-av"></i> fora das regras</span>' : ''}</span>${origem}</div>
        <div class="mg-custo" title="Custo final, já com linhagem, poderes, distinção, parceiros e esotérico">${k.pm !== k.base ? `<s>${k.base}</s><i class="mg-seta" aria-hidden="true">→</i>` : ''}<b>${k.pm}</b><small>PM</small></div>
        ${fonteExt ? '' : `<button class="x" data-rm="${esc(sp.n)}" aria-label="Esquecer ${esc(sp.n)}"><i class="ic i-x"></i></button>`}
      </header>
      ${meta.conc && meta.conc.f.cond ? `<p class="mg-cond"><i class="ic i-av" aria-hidden="true"></i> ${esc(meta.conc.f.cond.charAt(0).toUpperCase() + meta.conc.f.cond.slice(1))}.</p>` : ''}
      <dl class="mg-stats">${stats.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}${a === 'Resistência' ? ` <span class="mg-cd">CD ${k.cd}</span>` : ''}</dd></div>`).join('')}${fonteExt ? `<div><dt>Atributo-chave</dt><dd>${meta.attrLivre ? `<select class="mg-attr" data-magattr="${esc(sp.n)}" aria-label="Atributo-chave de ${esc(sp.n)}">${ATTR_IDS.map(a => `<option value="${a}" ${a === meta.attr ? 'selected' : ''}>${a} ${sinal(at[a] || 0)}</option>`).join('')}</select>` : `${meta.attr} ${sinal(at[meta.attr] || 0)}`}</dd></div>` : ''}</dl>
      <p class="mg-d">${esc(resumoMagia(sp))}</p>
      ${dm ? `<div class="mg-dano"><small>Dano</small><b>${partes}</b>${escT}<span>média ${decimal(dm.med)} · ${dm.min}–${dm.max}${dm.maximiza ? ' · maximizado' : ''}</span></div>${conta}` : ''}
      ${cu ? `<div class="mg-dano mg-cura"><small>Cura</small><b>${esc(cu.txt)} <i>PV</i></b><span>média ${decimal(cu.med)} · ${cu.min}–${cu.max}</span></div>` : ''}
      ${k.ativos.length ? `<ul class="mg-mods">${k.ativos.map(x => `<li class="${k.redIgn.includes(x.n) ? 'ign' : ''}"><b>${esc(x.n)}</b> ${esc(x.txt || '')}${k.redIgn.includes(x.n) ? ` <em class="mg-ign" title="Livro Básico, p. 227: reduções de custo não são cumulativas">não soma: vale ${esc(k.redMaior)}</em>` : ''}</li>`).join('')}</ul>` : ''}
      ${opcN.length ? `<div class="mg-opc"><small>Opções ao conjurar</small><ul>${opcN.map(x => `<li><b>${esc(x.n)}</b> ${esc(x.txt || '')}</li>`).join('')}</ul></div>` : ''}
      ${aprs.length || aprP.length ? `<details class="mg-apr" data-mgk="${esc(sp.n)}" ${MG_ABERTO.has(sp.n) ? 'open' : ''}><summary>Aprimoramentos <span>${aprs.length + aprP.length}</span></summary><ul>${aprs.map(a => `<li class="${a.req > cm ? 'off' : ''}"><span class="apr-pm ${a.truque ? 'truque' : ''}">${a.truque ? 'Truque' : '+' + a.pm + ' PM'}</span><span class="apr-t">${a.acumula ? '<em class="apr-ac" title="Pode ser pago várias vezes">acumula</em>' : ''}${a.so ? `<em class="apr-so">só ${esc(a.so)}</em>` : ''}${a.req > cm ? `<em class="apr-req">requer ${a.req}º círculo</em>` : ''}${esc(a.t.replace(/\s*Requer \d\s*[º°o]? círculo\.?/i, ''))}</span></li>`).join('')}${aprP.map(x => `<li class="apr-poder"><span class="apr-pm">+${x.pmMais} PM</span><span class="apr-t"><em class="apr-pod">poder · ${esc(x.n)}</em>${esc(x.desc || x.txt)}</span></li>`).join('')}</ul></details>` : ''}
      <footer class="mg-pe">
        ${ctx.mago && !fonteExt ? `<label class="chk mg-memo"><input type="checkbox" data-memo="${esc(sp.n)}" ${ctx.memo.includes(sp.n) ? 'checked' : ''} ${!ctx.memo.includes(sp.n) && ctx.memo.length >= ctx.mMax ? 'disabled' : ''}> memorizada hoje</label>` : ''}
        ${ctx.rubra && !fonteExt ? `<label class="chk mg-memo"><input type="checkbox" data-rubra="${esc(sp.n)}" ${rub ? 'checked' : ''} ${!rub && (S.escolhas.rubraMagias || []).filter(n => S.magias.includes(n)).length >= nPoderesTormenta() ? 'disabled' : ''}> –1 PM (herança rubra)</label>` : ''}
        ${apo ? `<label class="chk mg-memo"><input type="checkbox" data-apoteose="${esc(sp.n)}" ${apoOn ? 'checked' : ''} ${!apoOn && (S.escolhas.apoteoseRubra || []).some(n => (SPELLS.find(x => x.n === n) || {}).c === sp.c) ? 'disabled' : ''}> Apoteose Rubra (psíquico)</label>` : ''}
        ${meta.extra ? `<select data-mexo="${ctx.exI}" aria-label="De onde vem">${ORIGEM_MAG.map(o => `<option ${meta.extra.o === o ? 'selected' : ''}>${o}</option>`).join('')}</select><input class="mg-nota" data-mexd="${ctx.exI}" value="${esc(meta.extra.d || '')}" placeholder="qual poder ou item?"><button class="lnk" data-mexrm="${ctx.exI}">remover</button>` : ''}
        <button class="lnk mg-usar" data-usaratk="${esc(sp.n)}">${dm || /ataque/i.test(sp.d) ? 'Conjurar na aba Ataques' : 'Calcular custo na aba Ataques'} <span aria-hidden="true">→</span></button>
      </footer>
    </article>`;
  }
  const MG_ABERTO = new Set();
  const CUSTO_CIRC = [0, 1, 3, 6, 10, 15], CUSTO_TXT = ['1º 1', '2º 3', '3º 6', '4º 10', '5º 15'];
  // todas as magias que o personagem lança, com a origem: classe, concedidas (raça, origem, poder, distinção) e anotadas
  function todasMagias() {
    const out = [];
    S.magias.forEach(n => { const sp = SPELLS.find(x => x.n === n); if (sp) out.push({ sp, origem: 'Classe' }); });
    magiasConcedidas().forEach(k => { if (!out.some(x => x.sp.n === k.sp.n)) out.push({ sp: k.sp, origem: k.f.origem, fonte: k.f.n }); });
    (S.magiasExtra || []).forEach(x => { const sp = SPELLS.find(y => y.n === x.n); if (sp && !out.some(y => y.sp.n === sp.n)) out.push({ sp, origem: x.o || 'Outro', fonte: x.d || '' }); });
    return out;
  }
  // poderes que pedem uma magia ou escola escolhida (guardadas no próprio poder)
  const PODER_MAGIA = { 'Foco em Magia': '–1 PM na magia escolhida', 'Especialização em Magia': '+2 CD na magia escolhida', 'Acólito Escudeiro': '–1 PM numa magia de 1º círculo' };
  function painelEscolhasMagia(lancaveis) {
    const linhas = [];
    const opts = (sel, filtro) => `<option value="">— escolher —</option>` + lancaveis.filter(filtro || (() => true)).map(sp => `<option ${sel === sp.n ? 'selected' : ''}>${esc(sp.n)}</option>`).join('');
    Object.entries(PODER_MAGIA).forEach(([nome, efeito]) => slotsDoPoder(nome).forEach((sl, i, l) => linhas.push(`<label class="mg-esc-l"><span><b>${esc(nome)}${l.length > 1 ? ' ' + (i + 1) : ''}</b><small>${esc(efeito)}</small></span><select data-slotmag="${sl.k}">${opts(sl.magia, nome === 'Acólito Escudeiro' ? sp => sp.c === 1 : null)}</select></label>`)));
    if (linhagem() === 'Dracônica') linhas.push(`<label class="mg-esc-l"><span><b>Linhagem dracônica</b><small>tipo de dano da herança</small></span><select id="fLinElemM">${ELEM_DRACO.map(e => `<option ${elemLinhagem() === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`);
    if (S.distincao === 'Dracomante Real') linhas.push(`<label class="mg-esc-l"><span><b>Mestre Dracônico</b><small>essência do Dragão-Real: +2 de dano (marca), Afinidade e Majestade</small></span><select id="fDracoMestre"><option value="">— escolher —</option>${Object.keys(MESTRES_DRACO).map(e => `<option ${S.escolhas.dracoMestre === e ? 'selected' : ''}>${esc(e)}</option>`).join('')}</select></label>`);
    if (temPoder('Especialista em Escola')) linhas.push(`<label class="mg-esc-l"><span><b>Especialista em Escola</b><small>+2 CD</small></span><select id="fEscolaEsp"><option value="">— escolher —</option>${ESCOLAS_MAG.map(e => `<option ${S.escolhas.escolaEsp === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`);
    if (temPoder('Mestre em Escola')) linhas.push(`<label class="mg-esc-l"><span><b>Mestre em Escola</b><small>–1 PM</small></span><select id="fEscolaMestre"><option value="">mesma do Especialista</option>${ESCOLAS_MAG.map(e => `<option ${S.escolhas.escolaMestre === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`);
    if (temPoder('Estilo de Combate Arcano')) linhas.push(`<label class="mg-esc-l"><span><b>Estilo de Combate Arcano</b><small>Encouraçado dispensa o teste em armadura</small></span><select id="fEstiloArc"><option value="">— escolher —</option>${['Encouraçado Místico', 'Dançarino Marcial'].map(e => `<option ${S.escolhas.estiloArcano === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`);
    return linhas.length ? `<div class="mg-escolhas">${linhas.join('')}</div>` : '';
  }
  // resumo dos efeitos que agem nas magias do personagem: o que está valendo e o que falta para destravar
  function painelEfeitosMagia(lista) {
    const fx = new Map();
    lista.forEach(({ sp }) => { const k = conjurar(sp, { elem: (S.escolhas.magElem || {})[sp.n] || '' }); k.mods.forEach(x => { const id = x.n + '|' + (x.auto ? 1 : 0); if (!fx.has(id)) fx.set(id, { x, mags: [] }); fx.get(id).mags.push(sp.n); }); });
    const futuros = [];
    const l = linhagem(), h = heranca();
    if (l && h < 2) futuros.push(`Herança ${l.toLowerCase()} aprimorada: ${LINHAGENS[l].h[1]} <i>(poder Herança Aprimorada, 6º nível)</i>`);
    if (l && h < 3) futuros.push(`Herança ${l.toLowerCase()} superior: ${LINHAGENS[l].h[2]} <i>(poder Herança Superior, 11º nível)</i>`);
    if (S.distincao === 'Dracomante Real' && !S.escolhas.dracoMestre) futuros.push('Escolha o Mestre Dracônico acima para ativar a marca (+2 de dano do tipo do mestre), Afinidade Dracônica (+2 CD) e Majestade Elemental.');
    slotsDoPoder('Foco em Magia').concat(slotsDoPoder('Especialização em Magia'), slotsDoPoder('Acólito Escudeiro')).filter(s => !s.magia).forEach(s => futuros.push(`${esc(s.n)}: escolha a magia acima.`));
    const itens = [...fx.values()].sort((a, b) => b.x.auto - a.x.auto);
    if (!itens.length && !futuros.length) return '';
    return `<div class="mg-efeitos"><h4>Efeitos nas suas magias</h4>${itens.length ? `<ul>${itens.map(({ x, mags }) => `<li class="${x.auto ? 'auto' : 'opc'}"><b>${esc(x.n)}</b> <span>${esc(x.txt || '')}</span><small>${x.auto ? 'sempre' : 'opcional ao conjurar'} · ${mags.length === lista.length && lista.length > 1 ? 'todas as magias' : esc(mags.slice(0, 4).join(', ') + (mags.length > 4 ? ` e mais ${mags.length - 4}` : ''))}</small></li>`).join('')}</ul>` : ''}${futuros.length ? `<p class="mg-futuro">${futuros.join('<br>')}</p>` : ''}</div>`;
  }
  // magias de raça, origem, poderes e distinção: escolhas e cartões
  // seletores das magias escolhidas de uma fonte (raça, origem, poder, distinção, classe)
  function selMagiaFonte(f) {
    const esc0 = S.escolhas.magFonte || {};
    const nRef = f.cls && f.cls !== '*' ? nivelClasse(f.cls) || S.nivel : S.nivel;
    return f.grupos.map((g, gi) => {
        if (!g.escolha) return g.nivel && nRef < g.nivel ? `<p class="pequeno muted">No ${g.nivel}º nível: ${esc(g.fixas.join(', '))}.</p>` : '';
        if (g.nivel && nRef < g.nivel) return '';
        const q = qtdEscolha(g), ops = opcoesConcessao(f, g), atual = (esc0[f.key + '#' + gi] || []);
        if (!q) return '';
        return `<div class="mg-fsel">${Array.from({ length: q }, (_, i) => `<select data-magfonte="${esc(f.key + '#' + gi)}" data-i="${i}" aria-label="Magia ${i + 1} de ${esc(f.n)}"><option value="">— escolher magia${q > 1 ? ' ' + (i + 1) : ''} —</option>${ops.filter(sp => sp.n === atual[i] || !atual.includes(sp.n)).map(sp => `<option ${atual[i] === sp.n ? 'selected' : ''} value="${esc(sp.n)}">${esc(sp.n)} (${sp.c}º, ${esc(sp.tipo.toLowerCase())})</option>`).join('')}</select>`).join('')}</div>`;
    }).join('');
  }
  function secaoConcedidas(ctx) {
    const fontes = fontesMagia(), esc0 = S.escolhas.magFonte || {}, conc = magiasConcedidas();
    if (!fontes.length) return '';
    const blocos = fontes.filter(f => !f.nivMin || nivelClasse(f.cls) >= f.nivMin).map(f => {
      const sel = selMagiaFonte(f);
      const cards = conc.filter(k => k.f.key === f.key).map(k => cartaoMagia(k.sp, ctx)).join('');
      return `<section class="mg-fonte"><h4><span class="tag">${esc(f.origem)}</span> ${esc(f.n)}${f.attr ? ` <small>atributo-chave ${f.attr}</small>` : ''}${f.desconto ? ' <small>se aprender de novo: –1 PM</small>' : ''}</h4>${sel}${cards ? `<div class="mg-grade">${cards}</div>` : ''}</section>`;
    }).join('');
    return `<div class="painel mg-conc"><div class="faixa">${ico('estrela', 'faixa-ico')}Magias de raça, origem, poderes, distinção e parceiros</div><p class="pequeno muted">Vêm das suas habilidades e não contam no limite de magias conhecidas. A CD usa o atributo-chave indicado pela habilidade.</p>${blocos}</div>`;
  }
  function painelGenese() {
    if (!temPoder('Gênese Elemental')) return '';
    const dano = todasMagias().filter(x => danoMagia(x.sp));
    return `<div class="painel mg-genese"><div class="faixa">${ico('estrela', 'faixa-ico')}Gênese Elemental — capangas</div>
      <p class="pequeno">Aprimoramento (+3 PM) em magias de dano: além do normal, a magia cria <b>1d4 + círculo</b> capangas elementais Pequenos adjacentes ao alvo ou na área. Eles somem a 0 PV ou no fim da cena. <span class="muted">Heróis de Arton, p. 82.</span></p>
      <dl class="mg-stats gen-stats"><div><dt>Tamanho</dt><dd>Pequeno</dd></div><div><dt>Deslocamento</dt><dd>9m</dd></div><div><dt>Defesa</dt><dd>15</dd></div><div><dt>Dano</dt><dd>1d6+1 do tipo da magia</dd></div><div><dt>Imunidades</dt><dd>atordoamento, cansaço, dano do seu elemento, dano não letal, metabolismo, paralisia</dd></div></dl>
      ${dano.length ? `<ul class="gen-lista">${dano.map(({ sp }) => { const k = conjurar(sp, { elem: (S.escolhas.magElem || {})[sp.n] || '', opcs: ['Gênese Elemental'] }); return `<li><b>${esc(sp.n)}</b> <span>${k.pm} PM com Gênese · ${esc('1d4+' + sp.c)} capangas · dano 1d6+1 ${esc(((k.dano || {}).tipo || '').split(' + ')[0] || 'do tipo da magia')}</span></li>`; }).join('')}</ul>` : '<p class="pequeno muted">Nenhuma magia de dano conhecida.</p>'}</div>`;
  }
  function rMagias(m) {
    const c = classeMag(), c0 = classe();
    const cm = circuloMax(), total = S.magias.length + S.magiasManuais.length, lim = magiasConhecidas();
    const at = atributos(), key = keyMag(c);
    const mago = caminho() === 'Mago', memo = memorizadas(), mMax = memorizadasMax(), rubra = linhagem() === 'Rubra' && heranca() >= 2;
    const ctx = { cm, mago, memo, mMax, rubra };
    const conhecidas = S.magias.map(n => SPELLS.find(s => s.n === n)).filter(Boolean);
    const todas = todasMagias();
    const eso = esotericosEmPunho();
    const tile = (r, v, s, cls = '') => `<div class="mg-tile ${cls}"><small>${r}</small><b>${v}</b>${s ? `<span>${s}</span>` : ''}</div>`;
    const corTotal = total > lim ? 'fora' : total === lim ? 'ok' : 'pend';
    const cam = caminho(), lin = linhagem();
    const extras = (S.magiasExtra || []).map((x, i) => ({ x, i, sp: SPELLS.find(y => y.n === x.n) }));
    const lancaveis = todas.map(x => x.sp).sort((a, b) => a.c - b.c || a.n.localeCompare(b.n));
    const pEsc = painelEscolhasMagia(lancaveis), pEf = painelEfeitosMagia(todas);
    m.innerHTML = `<h2>Magias</h2>
      ${c ? `<div class="painel mg-painel"><div class="faixa">${ico('estrela', 'faixa-ico')}Conjuração</div>
        <div class="mg-tiles">
          ${tile('Atributo-chave', `${key} ${sinal(at[key] || 0)}`, cam ? esc(cam.toLowerCase()) + (lin ? ' · ' + esc(lin.toLowerCase()) : '') : esc(nomeClasses()))}
          ${tile('CD base', cdMagia(), '10 + ½ nível + ' + key)}
          ${tile('Círculo máximo', cm + 'º', 'custo base ' + CUSTO_TXT.slice(0, cm).join(' · '))}
          ${(() => { const ref = conhecidas[0] || (todas[0] || {}).sp; const kl = ref ? conjurar(ref, {}) : null; const ex = kl ? kl.ativos.filter(x => x.limite) : []; return tile('Limite por magia', (kl ? kl.limite : limitePM()) + ' PM', ['nível na classe', ...ex.map(x => sinal(x.limite) + ' ' + x.n)].join(' · ')); })()}
          ${tile('PM totais', pm(), '')}
          ${tile('Conhecidas', `${total}/${lim}`, [total < lim ? `faltam ${lim - total}` : total > lim ? 'acima do limite' : 'completo', ...magiasExtrasPoderes().map(x => `+${x.q} de ${x.n}`)].join(' · '), 'st-' + corTotal)}
          ${fontesMagia().length ? (() => { const n = magiasConcedidas().length, pd = concPendentes(); return tile('Concedidas', n + (pd ? ` <small>+${pd} a escolher</small>` : ''), 'raça, origem, poderes, distinção · fora do limite', pd ? 'st-pend' : n ? 'st-ok' : ''); })() : ''}
          ${mago ? tile('Memorizadas', `${memo.length}/${mMax}`, 'metade das conhecidas', memo.length > mMax ? 'st-fora' : '') : ''}
        </div>
        <div class="mg-linha-info">
          <span><b>Tipo:</b> ${esc(classesMagicas().map(o => o.c.magic.tipo).join(' + '))}${temPoder('Teurgista Místico') ? ' · Teurgista Místico: uma magia de cada círculo pode ser do outro tipo' : ''}</span>
          <span><b>${eso.length > 1 ? 'Esotéricos em punho' : 'Esotérico em punho'}:</b> ${eso.length ? eso.map(o => esc(nomeSup(o.it.n, o.it, 'item'))).join(' + ') : 'nenhum'} <button class="lnk pequeno" data-ir="equipamento">equipamento →</button></span>
          ${cam === 'Bruxo' ? `<span><b>Foco:</b> ${esc(S.escolhas.foco || 'a definir')} · sem ele, Misticismo CD 20 + custo</span>` : ''}
          ${cam === 'Mago' ? `<span><b>Grimório:</b> ${esc(S.escolhas.foco || 'a definir')} · só lança as memorizadas</span>` : ''}
          ${armaduraArcanaTxt()}
          ${temCaminho() && !cam ? `<span class="aviso-txt">Escolha o caminho do arcanista na etapa Classe.</span>` : ''}
        </div>
        <div id="cMag" class="mg-busca"></div>
        <p class="pequeno muted">Busque por nome, escola ou efeito. Inclui as magias de Heróis de Arton, Deuses de Arton, Ameaças de Arton e Dragão Brasil.</p>
      </div>` : `<p class="mag-aviso">${c0 ? esc(nomeClasses()) + ' não lança magias por classe' : 'Sem classe conjuradora'}. Magias de raça, origem, poderes e distinção aparecem abaixo${fontesMagia().length ? ` (${magiasConcedidas().length} concedida${magiasConcedidas().length === 1 ? '' : 's'}${concPendentes() ? `, <b>${concPendentes()} a escolher</b>` : ''})` : ''}; outras podem ser anotadas no fim da página.</p>`}
      ${pEsc || pEf ? `<div class="painel mg-bonus"><div class="faixa">${ico('estrela', 'faixa-ico')}Escolhas e bônus de magia</div>${pEsc}${pEf}</div>` : ''}
      ${c ? [1, 2, 3, 4, 5].map(cc => { const l = conhecidas.filter(s => s.c === cc).sort((a, b) => a.n.localeCompare(b.n)); return l.length ? `<section class="mg-circulo"><h3 class="mg-circ-h"><span>${cc}º círculo</span><small>${CUSTO_CIRC[cc]} PM · ${l.length} magia${l.length > 1 ? 's' : ''}</small></h3><div class="mg-grade">${l.map(sp => cartaoMagia(sp, ctx)).join('')}</div></section>` : ''; }).join('') : ''}
      ${c && !conhecidas.length ? `<div class="painel mg-vazio"><p>Nenhuma magia de classe ainda. ${cam === 'Mago' ? 'Magos começam com 4 magias de 1º círculo.' : `Você começa com ${(c.magic || {}).ini || 2} magias de 1º círculo.`} Use a busca acima.</p></div>` : ''}
      ${S.magiasManuais.length ? `<div class="painel"><div class="faixa">Magias anotadas à mão</div><ul class="mag-ex">${S.magiasManuais.map((s, i) => `<li><div class="me-nm"><b>${esc(s.n)}</b> <span class="tag">${s.c}º círculo</span></div><button class="x" data-rmm="${i}" aria-label="Remover"><i class="ic i-x"></i></button></li>`).join('')}</ul></div>` : ''}
      ${S.variante === 'Necromante' && nivelClasse(S.classe) >= 4 ? `<div class="painel"><div class="faixa">Distorção Necrótica</div><label>Magia de 1º círculo
        <select id="fDistorcao"><option value="">— escolher —</option>${S.magias.map(n => SPELLS.find(x => x.n === n)).filter(x => x && x.c === 1).map(x => `<option ${S.escolhas.distorcao === x.n ? 'selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label><p class="pequeno muted">A ficha mostrará a CD efetiva desta magia separadamente.</p></div>` : ''}
      ${secaoConcedidas(ctx)}
      ${painelGenese()}
      <div class="painel mg-extra"><div class="faixa">Outras magias (itens, mestre, poderes não lidos) — ${extras.length}</div>
        <p class="pequeno muted">Para magias que vêm de itens, do mestre ou de habilidades que o site não reconheceu. Qualquer personagem pode adicionar, de qualquer círculo; não contam no limite de magias conhecidas.</p>
        <div id="cMagEx"></div>
        ${extras.length ? `<div class="mg-grade">${extras.map(({ x, i, sp }) => sp ? cartaoMagia(sp, Object.assign({}, ctx, { exI: i })) : `<article class="mg mg-ext"><header class="mg-top"><span class="mg-circ">?</span><div class="mg-nm"><b>${esc(x.n)}</b><span class="mg-tags"><span class="tag">manual</span></span></div></header><footer class="mg-pe"><select data-mexo="${i}" aria-label="De onde vem">${ORIGEM_MAG.map(o => `<option ${x.o === o ? 'selected' : ''}>${o}</option>`).join('')}</select><input class="mg-nota" data-mexd="${i}" value="${esc(x.d || '')}" placeholder="qual poder ou item?"><button class="lnk" data-mexrm="${i}">remover</button></footer></article>`).join('')}</div>` : ''}
      </div>`;
    if (c) combo(m.querySelector('#cMag'), {
      placeholder: 'Aprender magia (nome, escola, efeito)…',
      itens: q => SPELLS.filter(s => on(s.src) && filtro(q, s.n, s.esc, s.d, s.tipo)).map(s => {
        const motivo = !magiaPermitida(s) ? `magia ${s.tipo.toLowerCase()} — sua classe lança ${c.magic.tipo.toLowerCase()}${temPoder('Teurgista Místico') ? ' (Teurgista Místico: já há uma do outro tipo neste círculo)' : ''}` : s.c > cm ? `requer ${s.c}º círculo` : S.magias.includes(s.n) ? 'já conhecida' : total >= lim ? 'limite de magias conhecidas' : '';
        const dm = danoMagia(s), teu = !motivo && teurgia(s);
        return { n: s.n, ref: ['magia', s.n], bloq: !!motivo, html: `<div class="nm">${esc(s.n)} <span class="tag">${esc(s.tipo)} ${s.c} · ${esc(s.esc)}</span>${dm ? ` <span class="tag">${esc(dm.partes.map(p => p.dado + ' ' + p.tipo).join(' + '))}</span>` : ''}${teu ? ' <span class="tag ok">Teurgista Místico</span>' : ''}${fonteTag(s.src)}</div>${motivo ? `<div class="req">${esc(motivo)}</div>` : ''}<div class="ds">${esc(resumoMagia(s).slice(0, 160))}</div>` };
      }).sort((a, b) => a.bloq - b.bloq),
      aoEscolher: v => set(() => { if (!S.magias.includes(v)) S.magias.push(v); })
    });
    m.querySelectorAll('details.mg-apr').forEach(d => d.addEventListener('toggle', () => { if (d.open) MG_ABERTO.add(d.dataset.mgk); else MG_ABERTO.delete(d.dataset.mgk); }));
    m.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => set(() => {
      const nome = b.dataset.rm;
      S.magias = S.magias.filter(x => x !== nome);
      if (S.escolhas.distorcao === nome) S.escolhas.distorcao = '';
      S.escolhas.memo = (S.escolhas.memo || []).filter(x => x !== nome);
      Object.values(S.slots).forEach(slot => { if (slot?.magias) slot.magias = slot.magias.map(n => n === nome ? '' : n); });
      S.equip.itens.forEach(it => { if (it.magia === nome) it.magia = ''; });
    }));
    m.querySelectorAll('[data-memo]').forEach(b => b.onchange = () => set(() => { const n = b.dataset.memo, l = S.escolhas.memo = (S.escolhas.memo || []).filter(x => x !== n); if (b.checked) l.push(n); }));
    m.querySelectorAll('[data-rubra]').forEach(b => b.onchange = () => set(() => { const n = b.dataset.rubra, l = S.escolhas.rubraMagias = (S.escolhas.rubraMagias || []).filter(x => x !== n); if (b.checked) l.push(n); }));
    m.querySelectorAll('[data-apoteose]').forEach(b => b.onchange = () => set(() => { const n = b.dataset.apoteose, l = S.escolhas.apoteoseRubra = (S.escolhas.apoteoseRubra || []).filter(x => x !== n); if (b.checked) l.push(n); }));
    m.querySelectorAll('[data-magelem]').forEach(s => s.onchange = () => set(() => { (S.escolhas.magElem ||= {})[s.dataset.magelem] = s.value; }));
    m.querySelectorAll('[data-magattr]').forEach(s => s.onchange = () => set(() => { (S.escolhas.magAttr ||= {})[s.dataset.magattr] = s.value; }));
    m.querySelectorAll('[data-magfonte]').forEach(s => s.onchange = () => set(() => { const l = (S.escolhas.magFonte ||= {})[s.dataset.magfonte] ||= []; l[+s.dataset.i] = s.value; }));
    m.querySelectorAll('[data-slotmag]').forEach(s => s.onchange = () => set(() => { S.slots[s.dataset.slotmag].magia = s.value; }));
    m.querySelectorAll('[data-usaratk]').forEach(b => b.onclick = () => { const a = NOVO_ATAQUE(''); Object.assign(a, { modo: 'magia', nome: b.dataset.usaratk, magia: b.dataset.usaratk, apr: {}, opcs: [], elem: (S.escolhas.magElem || {})[b.dataset.usaratk] || '' }); S.ataques.push(a); aba = 'ataques'; render(); window.scrollTo(0, 0); });
    m.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { aba = b.dataset.ir; render(); window.scrollTo(0, 0); });
    m.querySelectorAll('[data-rmm]').forEach(b => b.onclick = () => set(() => { S.magiasManuais.splice(+b.dataset.rmm, 1); }));
    const liga = (id, f) => { const e = m.querySelector(id); if (e) e.onchange = () => set(() => f(e.value)); };
    liga('#fDistorcao', v => { S.escolhas.distorcao = v; });
    liga('#fEscolaEsp', v => { S.escolhas.escolaEsp = v; });
    liga('#fEscolaMestre', v => { S.escolhas.escolaMestre = v; });
    liga('#fEstiloArc', v => { S.escolhas.estiloArcano = v; });
    liga('#fLinElemM', v => { S.escolhas.linElem = v; });
    liga('#fDracoMestre', v => { S.escolhas.dracoMestre = v; });
    ligaMagiasExtra(m);
  }
  // magias de itens, mestre ou habilidades que o site não leu: qualquer classe pode ter, não contam no limite de magias conhecidas
  const ORIGEM_MAG = ['Poder', 'Item', 'Raça', 'Origem', 'Mestre', 'Outro'];
  function ligaMagiasExtra(m) {
    const el = m.querySelector('#cMagEx'); if (!el) return;
    S.magiasExtra = S.magiasExtra || [];
    combo(el, {
      placeholder: 'Adicionar magia (ex.: Invisibilidade, Visão Mística, Arma Mágica)…',
      itens: q => SPELLS.filter(sp => on(sp.src) && filtro(q, sp.n, sp.esc, sp.d, sp.tipo)).map(sp => { const ja = todasMagias().some(x => x.sp.n === sp.n); return { n: sp.n, ref: ['magia', sp.n], bloq: ja, html: `<div class="nm">${esc(sp.n)} <span class="tag">${esc(sp.tipo)} ${sp.c} · ${esc(sp.esc)}</span>${fonteTag(sp.src)}</div>${ja ? '<div class="req">você já lança esta magia</div>' : ''}<div class="ds">${esc(sp.resumo || sp.d.slice(0, 150))}</div>` }; }),
      livre: t => t,
      aoEscolher: v => set(() => { if (!S.magiasExtra.some(x => x.n === v)) S.magiasExtra.push({ n: v, o: 'Item', d: '' }); })
    });
    m.querySelectorAll('[data-mexo]').forEach(e => e.onchange = () => set(() => { S.magiasExtra[+e.dataset.mexo].o = e.value; }));
    m.querySelectorAll('[data-mexd]').forEach(e => e.onchange = () => set(() => { S.magiasExtra[+e.dataset.mexd].d = e.value; }));
    m.querySelectorAll('[data-mexrm]').forEach(b => b.onclick = () => set(() => { S.magiasExtra.splice(+b.dataset.mexrm, 1); }));
  }

  // ------------------------------------------------------------------ 9. equipamento
  function profArma(w) {
    const p = proficiencias();
    if (w.prof === 'Simples') return true;
    if (w.prof === 'Marciais') return p.has('marciais');
    const nomes = slotsAtivos().filter(s => s.n === 'Proficiência').length;
    return nomes > 0 ? null : false; // exóticas/fogo exigem o poder Proficiência
  }
  const SUP_ABERTO = new Set();
  const precoNumero = v => +(String(v || '').replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
  const precoItem = (item, sp) => precoNumero(item && item.pr) + precoSup(kindItem(item), item, sp);
  function supEditor(kind, i, item) {
    const sp = supDe(kind, i);
    const k = kind + '|' + (i == null ? '' : i), cat = supCat(kind, item), pesada = item && item.cat === 'Armaduras Pesadas';
    const nm = nMelhorias(sp), ne = nEncantos(kind, sp), ef = efeitoSup(kind, item, sp), pr = precoSup(kind, item, sp);
    const mels = SUP.melhorias.filter(m => m.n !== 'Material especial' && m.cat.includes(cat) && (on(m.src) || sp.mel.includes(m.n)) && !(kind === 'manopla' && m.n === 'Mira telescópica'));
    const melBox = m => {
      const tem = sp.mel.includes(m.n);
      const motivo = tem ? '' : nm >= 4 ? 'máximo de 4 melhorias' : m.so === 'pesada' && !pesada ? 'só armaduras pesadas' : m.exc && sp.mel.includes(m.exc) ? 'incompatível com ' + m.exc : m.pre && m.pre !== 'outra melhoria qualquer' && !sp.mel.includes(m.pre) ? 'exige ' + m.pre : m.pre === 'outra melhoria qualquer' && !nm ? 'exige outra melhoria' : m.n === 'Mira telescópica' && !/Distância/.test(item.cat || '') ? 'só armas de disparo' : '';
      return `<label class="opt ${tem ? 'on' : ''} ${motivo ? 'off' : ''}" title="${esc(m.d)}"><input type="checkbox" data-supmel="${k}|${esc(m.n)}" ${tem ? 'checked' : ''} ${motivo ? 'disabled' : ''}><span><b>${esc(m.n)}</b> <small>${esc(motivo || m.ef)}</small></span></label>`;
    };
    const mats = SUP.materiais.filter(m => m.preco[supMatKey(kind, item)] != null && (on(m.src) || sp.mat === m.n) && !(m.n !== 'Prata' && ['Veste de teia de aranha', 'Presa de serpente'].includes((item || {}).n)) && !(m.n === 'Cristal de Sol' && (kind === 'arma' || kind === 'manopla') && item && !/Corte|Perfura/.test(item.tipo || '')));
    const encs = encLista(kind).filter(x => (on(x.src) || sp.enc.includes(x.n)) && !(kind === 'manopla' && x.n === 'Arremesso'));
    const implic = encImplicitos(kind, sp.enc);
    const encBox = x => {
      const imp = implic.includes(x.n), tem = !imp && sp.enc.includes(x.n), pre = encPre(kind, x.n);
      const temPre = pre && sp.enc.includes(pre) && !implic.includes(pre);
      const motivo = tem || imp ? '' : pre && !temPre && !implic.includes(pre) ? 'exige ' + pre + ' (marque-o antes)' : !temPre && ne >= 3 ? 'máximo de 3 encantos' : '';
      const info = imp ? 'substituído por ' + sp.enc.filter(e => encExpandido(kind, [e]).includes(x.n) && e !== x.n).join(', ') : tem && pre ? x.ef + ' · substitui ' + pre.toLowerCase() : pre && !motivo ? x.ef + ' · substitui ' + pre.toLowerCase() + ' (mesmo espaço)' : x.ef;
      return `<label class="opt ${tem ? 'on' : ''} ${motivo || imp ? 'off' : ''} ${imp ? 'implicito' : ''}" title="${esc(x.d)}"><input type="checkbox" data-supenc="${k}|${esc(x.n)}" ${tem ? 'checked' : ''} ${motivo || imp ? 'disabled' : ''}><span><b>${esc(x.n)}</b> <small>${esc(motivo || info)}</small></span></label>`;
    };
    const resumo = supVazio(sp) ? 'item comum' : [nm ? `${nm} melhoria${nm > 1 ? 's' : ''}` : '', sp.mat, ne ? `${ne} encanto${ne > 1 ? 's' : ''} (${ne === 1 ? 'menor' : ne === 2 ? 'médio' : 'maior'})` : ''].filter(Boolean).join(' · ') + ` · +T$ ${pr.toLocaleString('pt-BR')}`;
    const mat = SUP.materiais.find(x => x.n === sp.mat);
    return `<details class="sup-ed" data-supk="${k}" ${SUP_ABERTO.has(k) ? 'open' : ''}><summary><span class="sup-t"><i class="ic i-brilho"></i> Aprimorar</span><span class="sup-r ${supVazio(sp) ? '' : 'ativo'}">${esc(resumo)}</span></summary>
      <div class="sup-c">
        <h5>Melhorias <small>item superior · ${nm}/4 · ${SUP.precos.map(x => `${x.n}: T$ ${x.preco.toLocaleString('pt-BR')}`).join(' · ')}</small></h5>
        <div class="opts">${mels.map(melBox).join('')}</div>
        <h5>Material especial <small>conta como uma melhoria</small></h5>
        <select data-supmat="${k}"><option value="">— nenhum —</option>${mats.map(x => `<option ${sp.mat === x.n ? 'selected' : ''} ${!sp.mat && nm >= 4 ? 'disabled' : ''} value="${esc(x.n)}">${esc(x.n)} (${x.raro ? 'raro, não vendido' : '+T$ ' + x.preco[supMatKey(kind, item)].toLocaleString('pt-BR')})</option>`).join('')}</select>
        ${mat ? `<p class="pequeno"><b>${esc(mat.n)}.</b> ${esc(kind === 'arma' || kind === 'manopla' ? mat.arma : mat.armadura)} <span class="muted">${esc(mat.lore)}</span></p>` : ''}
        ${encs.length ? `<h5>Encantos <small>item mágico · ${ne}/3 · ¹ T$ 18.000 · ² T$ 36.000 · ³ T$ 72.000 · encantos avançados substituem o pré-requisito e ocupam o mesmo espaço · bônus de encantos não se acumulam</small></h5><div class="opts">${encs.map(encBox).join('')}</div>` : ''}
        ${kind === 'item' && sp.mel.includes('Harmonizado') ? `<label>Magia harmonizada<select data-supmagia="${k}"><option value="">— escolher magia —</option>${[...new Set([...todasMagias().map(x => x.sp.n), ...S.magiasManuais.map(x => x.n)])].map(n => `<option ${sp.magia === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}
        ${!supVazio(sp) ? `<div class="sup-efeito"><b>Efeito na ficha:</b> ${[ef.atk ? `ataque ${sinal(ef.atk)}` : '', ef.dano ? `dano ${sinal(ef.dano)}` : '', ef.cd ? `CD de magia ${sinal(ef.cd)}` : '', sp.mel.includes('Harmonizado') ? `${esc(sp.magia || 'magia a escolher')} custa –1 PM` : '', ef.dados.length ? 'dano +' + ef.dados.join(' + ') : '', ef.margem ? `margem +${ef.margem}` : '', ef.dobra ? 'margem duplicada' : '', ef.mult ? `multiplicador +${ef.mult}` : '', ef.def ? `Defesa ${sinal(ef.def)}` : '', ef.defGlobal ? `Defesa ${sinal(ef.defGlobal)}` : '', ef.pen ? `penalidade ${ef.pen > 0 ? 'piora ' + ef.pen : 'reduz ' + (-ef.pen)}` : '', ef.res ? `resistências ${sinal(ef.res)}` : '', ef.desMax ? `aplica até ${ef.desMax} de Des na Defesa` : ''].filter(Boolean).join(' · ') || 'apenas efeitos descritivos'}${ef.notas.length ? `<ul>${ef.notas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</div>` : ''}
      </div></details>`;
  }
  function bindSup(m) {
    const alvo = k => { const [kind, i] = k.split('|'); return supDe(kind, i === '' ? null : +i); };
    m.querySelectorAll('details.sup-ed').forEach(d => d.addEventListener('toggle', () => { if (d.open) SUP_ABERTO.add(d.dataset.supk); else SUP_ABERTO.delete(d.dataset.supk); }));
    m.querySelectorAll('[data-supmel]').forEach(c => c.onchange = () => set(() => { const [kind, i, n] = c.dataset.supmel.split('|'); const sp = alvo(kind + '|' + i); if (c.checked) sp.mel.push(n); else { sp.mel = sp.mel.filter(x => x !== n); const dep = SUP.melhorias.filter(x => x.pre === n).map(x => x.n); sp.mel = sp.mel.filter(x => !dep.includes(x)); } }));
    m.querySelectorAll('[data-supenc]').forEach(c => c.onchange = () => set(() => { const [kind, i, n] = c.dataset.supenc.split('|'); const sp = alvo(kind + '|' + i); if (c.checked) { const pre = encPre(kind, n); sp.enc = sp.enc.filter(x => x !== pre); sp.enc.push(n); } else { sp.enc = sp.enc.filter(x => x !== n); const pre = encPre(kind, n); if (pre && !encExpandido(kind, sp.enc).includes(pre)) sp.enc.push(pre); } }));
    m.querySelectorAll('[data-supmat]').forEach(c => c.onchange = () => set(() => { alvo(c.dataset.supmat).mat = c.value; }));
    m.querySelectorAll('[data-supmagia]').forEach(c => c.onchange = () => set(() => { alvo(c.dataset.supmagia).magia = c.value; }));
  }
  function custoMelhorias() {
    const sp = S.equip.sup || {};
    return S.equip.armas.reduce((t, n, i) => t + precoSup('arma', ARMAS.find(a => a.n === n), (sp.armas || [])[i]), 0) + (itemArmadura() ? precoSup('armadura', itemArmadura(), sp.armadura) : 0) + (itemEscudo() ? precoSup('escudo', itemEscudo(), sp.escudo) : 0) + S.equip.itens.reduce((t, it) => { const x = ITENS.find(y => y.n === it.n); return t + (x ? precoSup(kindItem(x), x, it) : 0); }, 0);
  }
  // ---- painel de esotéricos: itens que canalizam magias, com o que fazem em cada magia conhecida
  const ELEM_CETRO = ['ácido', 'eletricidade', 'fogo', 'frio']; // Livro Básico, p. 159
  function painelEsotericos() {
    const lista = S.equip.itens.map((it, i) => ({ it, i })).filter(o => ehEsoterico(o.it));
    const magEso = S.equip.magicos.map((n, i) => ({ n, i, x: MAGICOS.find(y => y.n === n) })).filter(o => o.x && /Esotérico/.test(o.x.tipo || ''));
    const cam = caminho(), conj = !!classeMag();
    if (!conj && !lista.length && !magEso.length) return '';
    const punho = esotericosEmPunho().map(o => o.i), lim = limiteEsotericos();
    const minhas = todasMagias().map(x => x.sp);
    const ESC = ['Abjuração', 'Adivinhação', 'Convocação', 'Encantamento', 'Evocação', 'Ilusão', 'Necromancia', 'Transmutação'];
    const cartao = ({ it, i }) => {
      const x = itemDe(it) || { n: it.n }, nx = norm(x.n), em = punho.includes(i);
      // efeitos deste esotérico nas magias conhecidas
      const fx = new Map();
      minhas.forEach(sp => modsEsoterico({ it, i }, sp, danoMagia(sp)).forEach(e => { const k = e.n + '|' + e.txt; if (!fx.has(k)) fx.set(k, { e, mags: [] }); fx.get(k).mags.push(sp.n); }));
      const escolha = nx === 'cetro elemental' ? `<label>Elemento do cetro<select data-esoopc="${i}|elem">${ELEM_CETRO.map(e => `<option ${(it.elem || 'fogo') === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`
        : nx === 'tomo hermetico' ? `<label>Escola do tomo<select data-esoopc="${i}|escola"><option value="">— escolher —</option>${ESC.map(e => `<option ${it.escola === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`
        : nx === 'tomo do rancor' ? `<label>Tipo do dano extra<select data-esoopc="${i}|tipoRancor">${['corte', 'impacto', 'perfuração'].map(e => `<option ${(it.tipoRancor || 'corte') === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>`
        : (nx === 'estola' || nx === 'ostensorio santificado') && !(it.mel || []).includes('Harmonizado') ? `<label>Magia ligada ao item<select data-esoopc="${i}|magia"><option value="">— escolher —</option>${S.magias.map(n => `<option ${it.magia === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : '';
      const harm = (it.mel || []).includes('Harmonizado'), lanc = [...new Set(todasMagias().map(y => y.sp.n))];
      const harmSel = harm ? `<div class="eso-op eso-harm"><label>Magia harmonizada <small>custa –1 PM quando lançada com este item</small><select data-esoopc="${i}|magia"><option value="">— escolher magia —</option>${lanc.concat(it.magia && !lanc.includes(it.magia) ? [it.magia] : []).map(n => `<option ${it.magia === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>${it.magia ? '' : '<p class="pequeno aviso-txt">Escolha a magia para o desconto valer.</p>'}</div>` : '';
      const bloqPunho = !em && punho.length >= lim && it.punho;
      return `<div class="eso-card${em ? ' em' : ''}${it.ativo === false ? ' guardado' : ''}">
        <div class="eso-top"><span class="eso-ic" aria-hidden="true">${ico('varinha')}</span><span class="eso-nm"><b>${x.src ? defLink('item', x.n, nomeSup(x.n, it, 'item')) : esc(it.n)}</b><small>${esc(x.pr || '')}${x.src ? ' · ' + esc(x.src) : ''}</small></span>
          <label class="eso-punho"><input type="checkbox" data-esopunho="${i}" ${em ? 'checked' : ''} ${it.ativo === false || bloqPunho ? 'disabled' : ''}> em punho</label><button class="x" data-rmi="${i}" aria-label="Remover"><i class="ic i-x"></i></button></div>
        ${x.d ? `<p class="eso-d">${esc(x.d)}</p>` : ''}
        ${fx.size ? `<ul class="eso-fx">${[...fx.values()].map(({ e, mags }) => `<li class="${e.auto === false ? 'opc' : ''}"><b>${e.n !== x.n ? esc(e.n.replace(x.n, '').replace(/[()]/g, '').trim()) + ': ' : ''}${esc(e.txt)}</b>${e.auto === false ? ' <small>(opcional ao conjurar)</small>' : ''} <span>${mags.length === minhas.length ? 'todas as suas magias' : mags.map(esc).join(', ')}</span></li>`).join('')}</ul>` : `<p class="pequeno muted">${minhas.length ? 'Sem efeito numérico nas magias que você conhece.' : 'Aprenda magias para ver o efeito deste item nelas.'}</p>`}
        ${escolha ? `<div class="eso-op">${escolha}</div>` : ''}${harmSel}
        ${em ? '' : `<p class="pequeno muted">${it.ativo === false ? 'Guardado.' : 'Fora da mão: não afeta suas magias.'}</p>`}
        ${supEditor('item', i, x)}</div>`;
    };
    const foco = cam === 'Bruxo' || cam === 'Mago' ? `<div class="eso-card foco"><div class="eso-top"><span class="eso-ic" aria-hidden="true">${ico(CAMINHOS[cam].ico)}</span><span class="eso-nm"><b>${esc(S.escolhas.foco || (cam === 'Bruxo' ? 'Foco do bruxo' : 'Grimório'))}</b><small>${cam === 'Bruxo' ? 'foco arcano' : 'livro de magias'} · caminho do ${cam.toLowerCase()}</small></span></div>
        ${cam === 'Bruxo' ? chips([['RD', 10], ['PV', Math.floor(pv() / 2)], ['Sem ele', 'Misticismo CD 20 + PM']]) : chips([['Magias', S.magias.length], ['Memorizadas', `${memorizadas().length}/${memorizadasMax()}`], ['Perdido', 'sem novas memorizações']])}
        <p class="pequeno muted">${cam === 'Bruxo' ? 'Pode ser também um esotérico: se for, marque-o em punho abaixo.' : 'Escolha as magias memorizadas na aba Magias.'} Nome e detalhes na aba Classe.</p></div>` : '';
    return `<div class="painel eso-painel"><div class="faixa">Esotéricos e foco de magia</div>
      <p class="pequeno muted">Esotéricos só funcionam empunhados: marque <b>em punho</b> (${lim === 2 ? 'até 2, pelo poder Esoterismo' : 'um por vez; com o poder Esoterismo, dois'}). Os efeitos entram sozinhos nas magias, na aba Magias e nos ataques.</p>
      <div id="cEso" class="eso-busca"></div>
      <div class="eso-grade">${foco}${lista.map(cartao).join('')}${magEso.map(o => `<div class="eso-card em"><div class="eso-top"><span class="eso-ic" aria-hidden="true">${ico('varinha')}</span><span class="eso-nm"><b>${defLink('magico', o.x.n)}</b><small>esotérico mágico · ${esc(o.x.pr || '')}</small></span><button class="x" data-rmg="${o.i}" aria-label="Remover"><i class="ic i-x"></i></button></div><p class="eso-d">${esc((o.x.d || '').slice(0, 300))}</p></div>`).join('')}</div>
      ${!lista.length && !magEso.length ? '<p class="muted pequeno">Nenhum esotérico. Busque acima: varinha arcana, cajado arcano, orbe cristalino, tomo hermético, contas de oração…</p>' : ''}</div>`;
  }
  function ligaEsotericos(m) {
    const ac = m.querySelector('#cEso'); if (ac) combo(ac, { placeholder: 'Adicionar esotérico (varinha, cajado, orbe, tomo, estola…)', itens: q => [...ITENS.filter(x => /Esotéricos/i.test(x.cat || '') && on(x.src) && filtro(q, x.n, x.d)).map(x => ({ n: x.n, ref: ['item', x.n], html: `<div class="nm">${esc(x.n)} ${fonteTag(x.src)}</div><div class="ds">${esc(x.pr)} · ${esc((x.d || '').slice(0, 140))}</div>` })), ...MAGICOS.filter(x => /Esotérico/.test(x.tipo || '') && on(x.src) && filtro(q, x.n, x.d)).map(x => ({ n: x.n, valor: 'm|' + x.n, ref: ['magico', x.n], html: `<div class="nm">${esc(x.n)} <span class="tag">mágico</span>${fonteTag(x.src, x.p)}</div><div class="ds">${esc(x.pr || '')} · ${esc((x.d || '').slice(0, 140))}</div>` }))],
      aoEscolher: v => set(() => { if (String(v).startsWith('m|')) { S.equip.magicos.push(v.slice(2)); return; } const atuais = esotericosEmPunho().map(o => o.i); S.equip.itens.forEach((x, k) => { if (ehEsoterico(x)) x.punho = atuais.includes(k); }); const ja = atuais.length; S.equip.itens.push({ n: v, q: 1, ...SUPV(), punho: ja < limiteEsotericos() }); }) });
    m.querySelectorAll('[data-esopunho]').forEach(c => c.onchange = () => set(() => {
      const i = +c.dataset.esopunho, it = S.equip.itens[i];
      // fixa a escolha atual (o primeiro esotérico conta como em punho por padrão)
      const atuais = esotericosEmPunho().map(o => o.i);
      S.equip.itens.forEach((x, k) => { if (ehEsoterico(x)) x.punho = atuais.includes(k); });
      if (c.checked) { it.punho = true; const em = S.equip.itens.map((x, k) => k).filter(k => S.equip.itens[k].punho && ehEsoterico(S.equip.itens[k])); while (em.length > limiteEsotericos()) { const k = em.shift(); if (k !== i) S.equip.itens[k].punho = false; } }
      else it.punho = false;
    }));
    m.querySelectorAll('[data-esoopc]').forEach(s => s.onchange = () => set(() => { const [i, k] = s.dataset.esoopc.split('|'); S.equip.itens[+i][k] = s.value; }));
  }
  function rEquip(m) {
    const at = atributos();
    const arm = itemArmadura(), esc2 = itemEscudo(), p = proficiencias();
    const cartaoArm = (a, kind) => `<div class="item-card"><div class="item-top"><span class="nm">${defLink('armadura', a.n, nomeSup(a.n, (S.equip.sup || {})[kind], kind))}</span> ${a.src !== 'T20' ? fonteTag(a.src) : ''} <button class="x" id="${kind === 'armadura' ? 'xArm' : 'xEsc'}" aria-label="Remover"><i class="ic i-x"></i></button></div>
      ${(() => { const e = kind === 'armadura' ? efArmadura() : efEscudo(), aj = ajItem(kind); const dTot = num(a.def) + e.def + (+aj.def || 0), pTot = Math.min(0, num(a.pen) - e.pen + (+aj.pen || 0));
        return chips([['Defesa', sinal(dTot) + (dTot !== num(a.def) ? ` <small class="muted">(base ${esc(a.def)})</small>` : '')], ['Penalidade', (pTot ? sinal(pTot) : '0') + (pTot !== num(a.pen) ? ` <small class="muted">(base ${esc(a.pen)})</small>` : '')], ['Preço', esc(a.pr)], kind === 'armadura' ? ['Tipo', esc(a.cat.replace('Armaduras ', ''))] : null]); })()}
      ${(kind === 'armadura' ? a.cat === 'Armaduras Pesadas' && !p.has('pesadas') : !p.has('escudos')) ? `<div class="pequeno fora-txt">Sem proficiência ${kind === 'armadura' ? 'em armaduras pesadas' : 'em escudos'}.</div>` : ''}
      ${supEditor(kind, null, a)}
      <details class="sup-ed aj-arm" ${ajItem(kind).def || ajItem(kind).pen || ajItem(kind).nota ? 'open' : ''}><summary><span class="sup-t"><i class="ic i-lapis"></i> Editar características</span><span class="sup-r ${ajItem(kind).def || ajItem(kind).pen ? 'ativo' : ''}">${ajItem(kind).def || ajItem(kind).pen ? [ajItem(kind).def ? 'Defesa ' + sinal(+ajItem(kind).def) : '', ajItem(kind).pen ? 'penalidade ' + sinal(+ajItem(kind).pen) : ''].filter(Boolean).join(' · ') : 'bônus extras, material ou item combinado com o mestre'}</span></summary>
        <div class="sup-c aj-grade">
          <label>Bônus extra na Defesa<input type="number" data-ajarm="${kind}|def" value="${ajItem(kind).def || ''}" placeholder="0"></label>
          <label>Ajuste da penalidade <small>(+1 reduz a penalidade em 1)</small><input type="number" data-ajarm="${kind}|pen" value="${ajItem(kind).pen || ''}" placeholder="0"></label>
          <label class="aj-nota">Anotação<input data-ajarm="${kind}|nota" value="${esc(ajItem(kind).nota || '')}" placeholder="ex.: armadura de mitral do mestre, +1 de bênção…"></label>
        </div></details></div>`;
    m.innerHTML = `<h2>Equipamento</h2>
      <div class="painel"><div class="faixa">Proteção</div><div class="grade g2">
        <div><label>Armadura</label>${arm ? cartaoArm(arm, 'armadura') : '<div id="cArm"></div>'}</div>
        <div><label>Escudo</label>${esc2 ? cartaoArm(esc2, 'escudo') : '<div id="cEsc"></div>'}</div>
      </div>${chips([['Defesa total', defesa()], ['Penalidade de armadura', penalidadeArmadura()], efTotais().def ? ['Itens e efeitos', sinal(efTotais().def) + ' na Defesa'] : null])}</div>
      <div class="painel"><div class="faixa">Armas</div><div id="cArma"></div>
        <div class="itens-lista">${S.equip.armas.map((n, i) => { const w = ARMAS.find(a => a.n === n); if (!w) return ''; const k = calcAtaque(NOVO_ATAQUE(n));
          return `<div class="item-card"><div class="item-top"><span class="nm">${defLink('arma', w.n, nomeSup(w.n, ((S.equip.sup || {}).armas || [])[i]))}</span> <span class="tag">${esc(w.prof)}</span>${w.src !== 'T20' ? fonteTag(w.src) : ''} <button class="x" data-rma="${i}" aria-label="Remover"><i class="ic i-x"></i></button></div>
            ${chips([['Ataque', sinal(k.atk)], ['Dano', esc(k.dano)], ['Crítico', esc(k.crit)], ['Alcance', esc(w.alc)], ['Tipo', esc(w.tipo)], ['Preço', esc(w.pr)]])}
            ${k.prof === false ? '<div class="pequeno fora-txt">Não proficiente (–5 no ataque).</div>' : k.prof === null ? '<div class="pequeno muted">Confira o poder Proficiência.</div>' : ''}
            ${supEditor('arma', i, w)}</div>`; }).join('') || '<p class="muted">Nenhuma arma.</p>'}</div></div>
      ${painelEsotericos()}
      <div class="painel"><div class="faixa">Itens gerais e mágicos</div><div class="grade g2"><div><label>Itens gerais</label><div id="cItem"></div></div><div><label>Itens mágicos, poções, acessórios e artefatos</label><div id="cMag2"></div></div></div>
        ${S.equip.itens.some(it => !ehEsoterico(it)) || S.equip.magicos.some(n => !/Esotérico/.test((MAGICOS.find(y => y.n === n) || {}).tipo || '')) ? `<ul class="inv-lista">
        ${S.equip.itens.map((it, i) => { if (ehEsoterico(it)) return ''; const x = ITENS.find(y => y.n === it.n) || MUNICOES.find(y => y.n === it.n) || { n: it.n, pr: '—', src: '' }; const cat = supCat('item', x), aprimoravel = ['esoterico', 'vestuario', 'ferramenta', 'arma'].includes(cat); const nome = nomeSup(x.n, it, kindItem(x)); return `<li class="inv-item-edit"><div class="inv-nm"><b>${x.src ? defLink('item', x.n, nome) : esc(nome)}</b><small>${esc(x.cat || 'item')}${x.esp ? ' · ' + esc(x.esp) + ' esp.' : ''}</small><label class="chk pequeno"><input type="checkbox" data-itemativo="${i}" ${it.ativo !== false ? 'checked' : ''}> em uso</label></div><input type="number" min="1" value="${it.q || 1}" data-q="${i}" aria-label="Quantidade"><span class="inv-pr">${x.pr === '—' ? '—' : `T$ ${precoItem(x, it).toLocaleString('pt-BR')}`}</span><button class="x" data-rmi="${i}" aria-label="Remover"><i class="ic i-x"></i></button>${fxLinha(fxPor('i|' + x.n))}${aprimoravel ? `<div style="grid-column:1/-1">${supEditor(kindItem(x), i, x)}</div>` : ''}</li>`; }).join('')}
        ${S.equip.magicos.map((n, i) => { const x = MAGICOS.find(y => y.n === n) || { n, d: '' }; if (/Esotérico/.test(x.tipo || '')) return ''; return `<li class="inv-mag"><div class="inv-nm"><b>${x.src ? defLink('magico', x.n) : esc(x.n)}</b><small>${esc(x.tipo || 'mágico')}${x.god ? ' · ' + esc(x.god) : ''}</small>${x.god && S.divindade !== x.god ? `<small class="aviso-txt">Efeitos plenos apenas para devotos de ${esc(x.god)}.</small>` : ''}</div><span class="inv-q">mágico</span><span class="inv-pr">${esc(x.pr || '—')}</span><button class="x" data-rmg="${i}" aria-label="Remover">${ICO_X}</button>${fxLinha(fxPor('m|' + n))}</li>`; }).join('')}
        </ul>` : '<p class="muted pequeno" style="margin-top:.6rem">Nenhum item ainda.</p>'}</div>
      ${painelEfeitos()}
      ${painelParceiros()}
      ${painelResistencias()}
      <div class="painel"><div class="faixa">Carga e dinheiro</div>
        <div class="carga">
          <div class="carga-b"><div class="carga-top"><span>Espaços usados</span><b class="${cargaUsada() > cargaMax() ? 'fora' : ''}">${String(cargaUsada()).replace('.', ',')} / ${cargaMax()}</b></div>
            <div class="carga-barra ${cargaUsada() > cargaMax() ? 'excesso' : ''}"><i style="width:${Math.min(100, Math.round(100 * cargaUsada() / Math.max(1, cargaMax())))}%"></i></div>
            <small>Limite 10 + 2 × Força${cargaUsada() > cargaMax() ? ' · sobrecarregado' : ''}${custoMelhorias() ? ` · aprimoramentos T$ ${custoMelhorias().toLocaleString('pt-BR')}` : ''}</small></div>
          <label class="carga-tib"><span>Tibares</span><span class="tib">T$ <input type="number" id="fTib" value="${S.equip.tibares}" class="no-step"></span></label>
        </div></div>`;
    bindSup(m);
    const ac = (sel, lista) => { const el = m.querySelector(sel); if (el) combo(el, lista); };
    ac('#cArm', { placeholder: 'Buscar armadura…', itens: q => ARMADURAS.filter(a => on(a.src) && a.cat !== 'Escudos' && filtro(q, a.n, a.cat, a.d)).map(a => ({ n: a.n, ref: ['armadura', a.n], bloq: a.cat === 'Armaduras Pesadas' && !p.has('pesadas'), html: `<div class="nm">${esc(a.n)} ${fonteTag(a.src)}</div><div class="ds">${esc(a.cat)} · Def ${esc(a.def)} · pen ${esc(a.pen)} · ${esc(a.pr)}</div>${a.cat === 'Armaduras Pesadas' && !p.has('pesadas') ? '<div class="req">sem proficiência</div>' : ''}` })), aoEscolher: v => set(() => { S.equip.armadura = v; S.equip.sup.armadura = null; }) });
    ac('#cEsc', { placeholder: 'Buscar escudo…', itens: q => ARMADURAS.filter(a => on(a.src) && a.cat === 'Escudos' && filtro(q, a.n, a.d)).map(a => ({ n: a.n, ref: ['armadura', a.n], bloq: !p.has('escudos'), html: `<div class="nm">${esc(a.n)} ${fonteTag(a.src)}</div><div class="ds">Def ${esc(a.def)} · pen ${esc(a.pen)} · ${esc(a.pr)}</div>` })), aoEscolher: v => set(() => { S.equip.escudo = v; S.equip.sup.escudo = null; }) });
    ac('#cArma', { placeholder: 'Buscar arma (nome, tipo, categoria)…', itens: q => ARMAS.filter(w => on(w.src) && filtro(q, w.n, w.cat, w.tipo, w.prof, w.d)).map(w => { const ok = profArma(w); return { n: w.n, ref: ['arma', w.n], html: `<div class="nm">${esc(w.n)} <span class="tag">${esc(w.prof)}</span>${fonteTag(w.src)}</div><div class="ds">${esc(w.dano)} · ${esc(w.crit)} · ${esc(w.alc)} · ${esc(w.tipo)} · ${esc(w.pr)}</div>${ok === false ? '<div class="req">não proficiente (–5 no ataque)</div>' : ''}` }; }), aoEscolher: v => set(() => { S.equip.armas.push(v); (S.equip.sup.armas = S.equip.sup.armas || [])[S.equip.armas.length - 1] = null; if (S.ataquesInit && !S.ataques.some(x => x.arma === v)) S.ataques.push(NOVO_ATAQUE(v)); }) });
    ac('#cItem', { placeholder: 'Buscar item, alquímico, comida, veículo…', itens: q => [...ITENS.filter(x => !/Esotéricos/i.test(x.cat || '')), ...MUNICOES.map(x => ({ ...x, cat: 'Munição' }))].filter(x => on(x.src) && filtro(q, x.n, x.cat, x.d)).map(x => ({ n: x.n, ref: ['item', x.n], html: `<div class="nm">${esc(x.n)} <span class="tag">${esc(x.cat || '')}</span>${fonteTag(x.src)}</div><div class="ds">${esc(x.pr)} · ${esc(x.esp || '')} esp. ${esc((x.d || '').slice(0, 120))}</div>` })), livre: t => t, aoEscolher: v => set(() => { S.equip.itens.push({ n: v, q: 1, ...SUPV() }); }) });
    ac('#cMag2', { placeholder: 'Buscar item mágico, encanto, artefato…', itens: q => MAGICOS.filter(x => on(x.src) && !/Esotérico/.test(x.tipo || '') && filtro(q, x.n, x.tipo, x.d, x.god)).map(x => ({ n: x.n, ref: ['magico', x.n], html: `<div class="nm">${esc(x.n)} <span class="tag">${esc(x.tipo)}</span>${x.god ? `<span class="tag">${esc(x.god)}</span>` : ''}${fonteTag(x.src, x.p)}</div><div class="ds">${esc([x.cat, x.pr].filter(Boolean).join(' · '))} ${esc((x.d || '').slice(0, 130))}</div>` })), aoEscolher: v => set(() => { S.equip.magicos.push(v); }) });
    const bx = (id, fn) => { const e = m.querySelector(id); if (e) e.onclick = () => set(fn); };
    bx('#xArm', () => { S.equip.armadura = ''; S.equip.sup.armadura = null; }); bx('#xEsc', () => { S.equip.escudo = ''; S.equip.sup.escudo = null; });
    m.querySelectorAll('[data-rma]').forEach(b => b.onclick = () => set(() => { S.equip.armas.splice(+b.dataset.rma, 1); (S.equip.sup.armas || []).splice(+b.dataset.rma, 1); }));
    m.querySelectorAll('[data-rmi]').forEach(b => b.onclick = () => set(() => S.equip.itens.splice(+b.dataset.rmi, 1)));
    m.querySelectorAll('[data-rmg]').forEach(b => b.onclick = () => set(() => S.equip.magicos.splice(+b.dataset.rmg, 1)));
    m.querySelectorAll('[data-q]').forEach(i => i.onchange = () => set(() => { S.equip.itens[+i.dataset.q].q = Math.max(1, +i.value || 1); }));
    m.querySelectorAll('[data-itemativo]').forEach(i => i.onchange = () => set(() => { S.equip.itens[+i.dataset.itemativo].ativo = i.checked; }));
    m.querySelector('#fTib').onchange = e => set(() => { S.equip.tibares = +e.target.value || 0; });
    m.querySelectorAll('[data-ajarm]').forEach(i => i.onchange = () => set(() => { const [k, f] = i.dataset.ajarm.split('|'); const o = (S.equip.ajArm = S.equip.ajArm || {})[k] = ajItem(k); o[f] = f === 'nota' ? i.value : (parseInt(i.value, 10) || 0); }));
    ligaEsotericos(m);
    ligaEfeitos(m);
  }
  // ---- efeitos: linha do item, editor, painel de efeitos ativos e quadro de resistências
  const ICO_X = '<i class="ic i-x"></i>';
  let fxAberto = '';
  const fxPor = k => efTotais().fontes.find(f => f.k === k);
  const FX_CAMPOS = [['atk', 'Ataque (todos)'], ['atkCC', 'Ataque corpo a corpo'], ['atkDist', 'Ataque à distância'], ['atkDes', 'Ataque desarmado'], ['dano', 'Dano (todos)'], ['danoCC', 'Dano corpo a corpo'], ['danoDist', 'Dano à distância'], ['danoDes', 'Dano desarmado'], ['def', 'Defesa'], ['pv', 'PV máximos'], ['pvTemp', 'PV temporários'], ['pm', 'PM máximos'], ['pmTemp', 'PM temporários'], ['desl', 'Deslocamento (m)']];
  const FX_TEXTO = [['attr', 'Atributos', 'Força +2'], ['per', 'Perícias e resistências', 'Percepção +2, Vontade +1'], ['rd', 'Redução de dano', 'fogo 10, dano 2'], ['resist', 'Resistência a efeitos', 'medo +5, veneno +5'], ['imun', 'Imunidades', 'veneno, doenças'], ['dados', 'Dados de dano (todos os ataques)', '1d6 fogo'], ['dadosCC', 'Dados de dano corpo a corpo', '1d8'], ['dadosDist', 'Dados de dano à distância', '1d6']];
  function fxEditor(f) {
    const e = f.mod, ed = (efxEstado(f.k).ed) || {};
    const val = k => k === 'attr' || k === 'per' ? paresTxt(e[k]) : k === 'rd' || k === 'resist' ? paresRd(e[k]) : k === 'imun' ? e.imun.join(', ') : EFX_DADOS.includes(k) ? (e[k] || []).join(', ') : (e[k] || '');
    return `<div class="fx-grade">${FX_CAMPOS.map(([k, n]) => `<label class="${ed[k] !== undefined && ed[k] !== '' ? 'mexido' : ''}">${n}<input type="number" class="no-step" data-fxk="${esc(f.k)}" data-fxf="${k}" value="${e[k] || ''}" placeholder="0"></label>`).join('')}
      ${FX_TEXTO.map(([k, n, ph]) => `<label class="fx-largo ${ed[k] !== undefined ? 'mexido' : ''}">${n}<input data-fxk="${esc(f.k)}" data-fxf="${k}" value="${esc(val(k))}" placeholder="${ph}"></label>`).join('')}</div>
      <div class="fx-acoes">${f.editado ? `<button class="btn sec mini" data-fxreset="${esc(f.k)}">Voltar ao texto do livro</button>` : ''}<span class="muted pequeno">Valores lidos do texto do item. Ajuste se o mestre combinou outra coisa ou se o bônus depende de condição.</span></div>`;
  }
  function fxLinha(f) {
    if (!f) return '';
    const ch = efxChips(f.mod), tem = ch.length;
    return `<div class="inv-fx ${f.on && tem ? 'on' : ''}">
      ${tem ? `<label class="fx-tg" title="Ligar/desligar os efeitos deste item"><input type="checkbox" data-fxon="${esc(f.k)}" ${f.on ? 'checked' : ''}><span class="fx-sw"></span><span>${f.on ? 'ativo' : 'inativo'}</span></label>` : ''}
      <span class="fx-lst">${tem ? ch.map(c => `<span class="fx-c">${esc(c)}</span>`).join('') : '<span class="muted">sem efeito automático</span>'}</span>
      <details class="fx-det" data-fxdet="${esc(f.k)}" ${fxAberto === f.k ? 'open' : ''}><summary>${tem ? 'ajustar' : 'adicionar efeito'}</summary>${fxEditor(f)}</details></div>`;
  }
  function painelEfeitos() {
    const t = efTotais(), outras = t.fontes.filter(f => f.tipo === 'p' || f.tipo === 'x' || f.tipo === 'e' || f.tipo === 'h' || f.tipo === 'a');
    const usados = new Set((S.efeitosHab || []).map(x => x.t + '|' + x.n)), grupos = {}, auto = new Set(t.fontes.filter(f => f.tipo === 'a').map(f => f.n));
    fontesHabilidade().filter(h => !usados.has(h.t + '|' + h.n) && !auto.has(h.n)).forEach(h => { const g = h.t === 'Magia' ? 'Magias' : h.t === 'Poder' ? 'Poderes' : h.t === 'Personalizada' ? 'Habilidades personalizadas' : h.t === 'Habilidade de raça' ? 'Habilidades de raça' : 'Habilidades de classe'; (grupos[g] = grupos[g] || []).push(h); });
    const tot = efxChips(t);
    return `<div class="painel fx-painel"><div class="faixa">Efeitos ativos</div>
      <p class="muted pequeno">Itens, comidas, bebidas, bênçãos, magias e os bônus fixos de raça, origem e distinção que estão valendo agora. Bônus que só valem numa situação (no subterrâneo, sem armadura pesada) começam desligados. Tudo que tem efeito começa ligado: desligue o que não estiver valendo (comida já digerida, poção que acabou). Os bônus entram sozinhos em Defesa, golpes, perícias, PV e PM.</p>
      ${tot.length ? `<div class="fx-tot">${tot.map(c => `<span class="fx-c">${esc(c)}</span>`).join('')}</div>` : '<p class="muted pequeno">Nenhum efeito ligado.</p>'}
      ${t.pvTemp || t.pmTemp ? `<p class="fx-temp">${t.pvTemp ? `<b>${t.pvTemp} PV temporários</b>` : ''}${t.pvTemp && t.pmTemp ? ' e ' : ''}${t.pmTemp ? `<b>${t.pmTemp} PM temporários</b>` : ''} disponíveis pelos efeitos ativos (anote na ficha, em temporários, quando receber).</p>` : ''}
      ${outras.length ? `<ul class="inv-lista fx-outras">${outras.map(f => `<li><div class="inv-nm"><b>${esc(f.n)}</b><small>${esc(f.tipo === 'p' ? 'prato especial (culinária)' : f.tipo === 'e' || f.tipo === 'h' ? f.cat.toLowerCase() : f.tipo === 'a' ? f.cat.toLowerCase() + ' (automático)' + (f.nota ? ' · ' + f.nota : '') : 'efeito manual')}</small></div>${f.tipo === 'x' ? `<input data-fxnome="${f.idx}" value="${esc(f.n)}" aria-label="Nome do efeito" class="fx-nome">` : '<span></span>'}<span></span>${f.tipo === 'x' ? `<button class="x" data-fxrm="${f.idx}" aria-label="Remover">${ICO_X}</button>` : f.tipo === 'h' ? `<button class="x" data-fxhrm="${f.idx}" aria-label="Remover">${ICO_X}</button>` : '<span></span>'}${fxLinha(f)}</li>`).join('')}</ul>` : ''}
      ${Object.keys(grupos).length ? `<div class="fx-novo"><select id="fxHab" aria-label="Efeito de habilidade ou magia"><option value="">Efeito de uma habilidade, poder ou magia da ficha…</option>${Object.entries(grupos).map(([g, l]) => `<optgroup label="${esc(g)}">${l.map(h => `<option value="${esc(h.t + '|' + h.n)}">${esc(h.n)}</option>`).join('')}</optgroup>`).join('')}</select><button class="btn mini" id="fxHabAdd">Ligar efeito</button></div><p class="muted pequeno">Ao ligar, o site lê o texto (ataque, dano com dados, Defesa, perícias, resistências, RD, imunidades). Confira em "ajustar": efeitos com condição ou duração entram como se estivessem valendo.</p>` : ''}
      <div class="fx-novo"><input id="fxNovo" placeholder="Outro efeito: magia de aliado, bênção, condição, item do mestre…"><button class="btn mini" id="fxAdd">Adicionar efeito</button></div></div>`;
  }
  function painelParceiros() {
    const lst = S.parceiros || [], lim = limiteParceiros(), fontes = efTotais().fontes;
    const pod = temPoder('Parceiro');
    const opcPer = SKILL_NAMES.filter(n => !['Luta', 'Pontaria'].includes(n));
    return `<div class="painel pc-painel"><div class="faixa">Parceiros</div>
      <p class="muted pequeno">Parceiros não agem sozinhos: cada um dá um bônus a quem acompanha (Livro Básico, p. 260). Os bônus vão para as abas certas: ataque e dados de dano nos golpes, Defesa, perícias e resistências, deslocamento da montaria. O que depende de ação aparece como nota. ${pod ? '<b>Você tem o poder Parceiro:</b> um parceiro iniciante de um tipo à sua escolha.' : ''} Limite no seu nível: <b>${lim}</b>.</p>
      ${lst.length > lim ? `<p class="aviso-linha"><i class="ic i-av"></i> ${lst.length} parceiros, acima do limite de ${lim} para o seu nível; os excedentes não dão bônus (mas podem ser passados a aliados).</p>` : ''}
      ${lst.length ? `<ul class="pc-lista">${lst.map((x, i) => { const d = PARCEIROS.find(y => y.n === x.tipo) || {}, f = fontes.find(y => y.k === 'c|' + parceiroNome(x, i));
        return `<li><div class="pc-cab"><select data-pc="${i}" data-pck="tipo" aria-label="Tipo">${PARCEIROS.map(y => `<option ${y.n === x.tipo ? 'selected' : ''}>${esc(y.n)}</option>`).join('')}</select>
          <select data-pc="${i}" data-pck="nv" aria-label="Poder">${NV_PARC.map((n, k) => `<option value="${k}" ${k === (x.nv || 0) ? 'selected' : ''}>${n}</option>`).join('')}</select>
          <input data-pc="${i}" data-pck="nome" value="${esc(x.nome || '')}" placeholder="Nome (opcional)" aria-label="Nome do parceiro">
          <button class="x" data-pcrm="${i}" aria-label="Remover">${ICO_X}</button></div>
          <small class="muted">${esc(d.d || '')}${d.mont ? ' Montaria ' + esc(d.mont) + '.' : ''}</small>
          ${d.per ? `<div class="pc-per">${Array.from({ length: d.per(x.nv || 0) }, (_, k) => `<select data-pc="${i}" data-pck="per" data-pci="${k}" aria-label="Perícia ${k + 1}"><option value="">perícia…</option>${opcPer.map(n => `<option ${(x.per || [])[k] === n ? 'selected' : ''}>${n}</option>`).join('')}</select>`).join('')}</div>` : ''}
          ${d.elem ? `<div class="pc-per"><select data-pc="${i}" data-pck="elem" aria-label="Elemento">${GP_ELEM.map(t => `<option ${(x.elem || 'fogo') === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>` : ''}
          ${fxLinha(f)}</li>`; }).join('')}</ul>` : ''}
      <div class="fx-novo"><select id="pcTipo" aria-label="Tipo de parceiro"><option value="">Tipo de parceiro…</option><optgroup label="Parceiros">${PARCEIROS.filter(y => !y.mont && !y.esp && on(y.src)).map(y => `<option>${esc(y.n)}</option>`).join('')}</optgroup><optgroup label="Montarias">${PARCEIROS.filter(y => y.mont && !y.esp).map(y => `<option>${esc(y.n)}</option>`).join('')}</optgroup>${[['AmA', 'Ameaças de Arton'], ['BdA', 'Bestiário de Arton']].filter(([k]) => on(k)).map(([k, t]) => `<optgroup label="Especiais e montarias · ${t}">${PARCEIROS.filter(y => y.esp && y.src === k).map(y => `<option>${esc(y.n)}</option>`).join('')}</optgroup>`).join('')}</select><button class="btn mini" id="pcAdd">Adicionar parceiro</button></div></div>`;
  }
  function painelResistencias() {
    const d = defesasEspeciais();
    const vazio = !d.rd.length && !d.imun.length && !d.resist.length;
    return `<div class="painel fx-resist"><div class="faixa">Resistências e imunidades</div>
      ${vazio ? '<p class="muted pequeno">Nenhuma redução de dano ou imunidade. Elas aparecem aqui quando vêm da raça, de poderes, do material da armadura (adamante) ou de itens e efeitos ativos.</p>' : ''}
      ${d.rd.length ? `<table class="fx-tab"><thead><tr><th>Redução de dano</th><th>Total</th><th>De onde vem</th></tr></thead><tbody>${d.rd.map(r => `<tr><td>${esc(rdRotulo(r.t))}</td><td><b>${r.total}</b></td><td>${r.partes.map(p => `${esc(p.f)} <small>(${p.v})</small>`).join(' + ')}</td></tr>`).join('')}</tbody></table>` : ''}
      ${d.imun.length ? `<div class="fx-bloco"><h4 class="sub">Imunidades</h4><div class="fx-tot">${d.imun.map(i => `<span class="fx-c imune" title="${esc(i.f.join(', '))}">${esc(i.t)}</span>`).join('')}</div></div>` : ''}
      ${d.resist.length ? `<div class="fx-bloco"><h4 class="sub">Resistência a efeitos</h4><div class="fx-tot">${d.resist.map(i => `<span class="fx-c" title="${esc(i.f.join(', '))}">${esc(i.t)} +${i.v}</span>`).join('')}</div></div>` : ''}
      ${d.rd.length ? '<p class="muted pequeno">Reduções de fontes diferentes estão somadas; confira com o mestre se elas acumulam na sua mesa. Para adicionar uma resistência que não aparece, use "Outro efeito" acima.</p>' : ''}</div>`;
  }
  function ligaEfeitos(m) {
    const st = k => { const e = S.equip.efx = S.equip.efx || {}; return e[k] = e[k] || {}; };
    m.querySelectorAll('[data-fxdet]').forEach(d => d.ontoggle = () => { if (d.open) fxAberto = d.dataset.fxdet; else if (fxAberto === d.dataset.fxdet) fxAberto = ''; });
    m.querySelectorAll('[data-fxon]').forEach(i => i.onchange = () => set(() => { st(i.dataset.fxon).on = i.checked; }));
    m.querySelectorAll('[data-fxf]').forEach(i => i.onchange = () => set(() => {
      const o = st(i.dataset.fxk), f = i.dataset.fxf; o.ed = o.ed || {};
      o.ed[f] = FX_CAMPOS.some(c => c[0] === f) ? (i.value === '' ? 0 : +i.value || 0) : i.value;
      if (f === 'def' && i.dataset.fxk.startsWith('m|')) delete (S.equip.defMag || {})[i.dataset.fxk.slice(2)];
      if (o.on === undefined) o.on = true;
    }));
    m.querySelectorAll('[data-fxreset]').forEach(b => b.onclick = () => set(() => { const o = st(b.dataset.fxreset); delete o.ed; if (b.dataset.fxreset.startsWith('m|')) delete (S.equip.defMag || {})[b.dataset.fxreset.slice(2)]; }));
    m.querySelectorAll('[data-fxrm]').forEach(b => b.onclick = () => set(() => { const x = S.efeitos.splice(+b.dataset.fxrm, 1)[0]; if (x) delete (S.equip.efx || {})['x|' + x.n]; }));
    m.querySelectorAll('[data-fxnome]').forEach(i => i.onchange = () => set(() => { const x = S.efeitos[+i.dataset.fxnome], novo = i.value.trim(); if (!x || !novo) return; const e = S.equip.efx || {}; if (e['x|' + x.n]) { e['x|' + novo] = e['x|' + x.n]; delete e['x|' + x.n]; } x.n = novo; }));
    m.querySelectorAll('[data-fxhrm]').forEach(b => b.onclick = () => set(() => { const x = S.efeitosHab.splice(+b.dataset.fxhrm, 1)[0]; if (x) delete (S.equip.efx || {})['h|' + x.n]; }));
    const hAdd = m.querySelector('#fxHabAdd'), hSel = m.querySelector('#fxHab');
    if (hAdd) hAdd.onclick = () => { const v = hSel.value; if (!v) return; const i = v.indexOf('|'), t = v.slice(0, i), n = v.slice(i + 1); fxAberto = 'h|' + n; set(() => { (S.efeitosHab = S.efeitosHab || []).push({ t, n }); st('h|' + n).on = true; }); };
    // parceiros
    m.querySelectorAll('[data-pc]').forEach(el => el.onchange = () => set(() => { const x = S.parceiros[+el.dataset.pc], k = el.dataset.pck; if (!x) return; if (k === 'per') { x.per = x.per || []; x.per[+el.dataset.pci] = el.value; } else x[k] = k === 'nv' ? +el.value : el.value; }));
    m.querySelectorAll('[data-pcrm]').forEach(b => b.onclick = () => set(() => { S.parceiros.splice(+b.dataset.pcrm, 1); }));
    const pAdd = m.querySelector('#pcAdd');
    if (pAdd) pAdd.onclick = () => { const v = m.querySelector('#pcTipo').value; if (!v) return; set(() => { (S.parceiros = S.parceiros || []).push({ tipo: v, nv: 0 }); }); };
    const add = m.querySelector('#fxAdd'), inp = m.querySelector('#fxNovo');
    if (add) { const fn = () => { const n = inp.value.trim() || 'Efeito ' + ((S.efeitos || []).length + 1); if ((S.efeitos || []).some(x => x.n === n)) return; fxAberto = 'x|' + n; set(() => { (S.efeitos = S.efeitos || []).push({ n }); st('x|' + n).on = true; }); }; add.onclick = fn; inp.onkeydown = e => { if (e.key === 'Enter') fn(); }; }
  }

  // ------------------------------------------------------------------ ataques
  const NOVO_ATAQUE = (arma) => {
    const w = ARMAS.find(x => x.n === arma);
    const dist = w && /Distância/.test(w.cat);
    return { modo: 'ataque', nome: arma || 'Novo ataque', arma: arma || '', dano: '', crit: '', tipo: '', alc: '', area: '', pericia: dist ? 'Pontaria' : 'Luta', attrDano: dist ? '' : 'FOR', resistencia: '', sucesso: '', pmBase: 0, bCd: 0, bAtk: 0, bDano: 0, habs: [], nota: '' };
  };
  function parseCrit(c) {
    const t = String(c || '').replace(/\s/g, ''); let margem = 20, mult = 2, m;
    if ((m = t.match(/^(\d{1,2})(?:\/[x×](\d))?$/))) { margem = +m[1]; if (m[2]) mult = +m[2]; }
    else if ((m = t.match(/^[x×](\d)$/))) mult = +m[1];
    return { margem, mult };
  }
  // ------------------------------------------------------------------ golpes: passos de dano, soma de dados e habilidades automáticas
  // Tabela 3-2: Dano de Armas (Livro Básico, p. 143)
  const PASSOS = ['1', '1d2', '1d3', '1d4', '1d6', '1d8', '1d10', '1d12', '3d6', '4d6', '4d8', '4d10', '4d12'];
  const PASSOS_LINHA = { '2d8': ['1d10', '2d6', '2d8', '3d8', '4d8', '4d10'], '2d10': ['2d6', '2d8', '2d10', '3d10', '4d10', '4d12'] };
  const PASSO_EQUIV = { '2d4': '1d8', '2d6': '1d12', '3d4': '1d12' };
  function passoDano(d, n) {
    d = String(d || '').trim(); if (!n || !d) return d;
    if (d.includes('/')) return d.split('/').map(x => passoDano(x, n)).join('/');
    const lin = PASSOS_LINHA[d];
    if (lin) { const i = 2 + n; if (i >= 0 && i < lin.length) return lin[i]; return passoDano(lin[i < 0 ? 0 : lin.length - 1], i < 0 ? i : i - lin.length + 1); }
    const k = PASSOS.indexOf(PASSO_EQUIV[d] || d); if (k < 0) return d;
    return PASSOS[Math.max(0, Math.min(PASSOS.length - 1, k + n))];
  }
  // soma dados iguais: "1d8" + ["1d6", "2d6 fogo", "3"] + fixo → "1d8 + 3d6 + 7", com média e faixa
  function somaDano(base, extras, fixo) {
    const cnt = {}, tipos = []; let fx = fixo || 0, baseTxt = '';
    const termo = (t, ehBase) => {
      t = String(t).trim().replace(/^\+/, ''); if (!t || t === '—') return;
      const m = t.match(/^(\d*)d(\d+)\s*(.*)$/i);
      if (m) { cnt[m[2]] = (cnt[m[2]] || 0) + (+m[1] || 1); if (m[3] && !ehBase) tipos.push(`${m[1] || 1}d${m[2]} ${m[3]}`); return; }
      const n = t.match(/^([–-]?\d+)\s*(.*)$/); if (n) { fx += num(n[1]); if (n[2] && !ehBase) tipos.push(`${n[1]} ${n[2]}`); }
    };
    if (String(base).includes('/')) baseTxt = base; else termo(base, true);
    extras.forEach(e => String(e).split(/\s+\+\s+/).forEach(t => termo(t)));
    const faces = Object.keys(cnt).map(Number).sort((a, b) => b - a);
    const bm = String(base).match(/^\d*d(\d+)$/); if (bm) faces.sort((a, b) => (b === +bm[1]) - (a === +bm[1]));
    let min = fx, max = fx, med = fx;
    faces.forEach(f => { const q = cnt[f]; min += q; max += q * f; med += q * (f + 1) / 2; });
    if (baseTxt) { const p = baseTxt.split('/')[0].match(/^(\d*)d(\d+)$/); if (p) { const q = +p[1] || 1, f = +p[2]; min += q; max += q * f; med += q * (f + 1) / 2; } }
    const partes = [baseTxt, ...faces.map(f => cnt[f] + 'd' + f)].filter(Boolean);
    let txt = partes.join(' + ') || (fx ? '' : '—');
    if (fx) txt += txt ? (fx > 0 ? ' + ' : ' – ') + Math.abs(fx) : String(fx);
    return { txt, min: Math.max(min, partes.length ? 1 : min), max, med: Math.round(med * 10) / 10, medBruta: med, tipos, dados: faces.reduce((t, f) => t + cnt[f], 0) };
  }
  const ATTR_NOME = { 'Força': 'FOR', 'Destreza': 'DES', 'Constituição': 'CON', 'Inteligência': 'INT', 'Sabedoria': 'SAB', 'Carisma': 'CAR' };
  const nPoderTipo = t => slotsAtivos().filter(s => (POWERS.find(p => p.n === s.n) || {}).tipo === t).length;
  const cac = w => !w.n || !/Distância/.test(w.cat || '');
  // habilidades com escala automática (texto do Livro Básico). x = PM extras investidos (0..max)
  // custo de uma magia de bônus já com as reduções automáticas (linhagem, esotérico, Alta Arcana)
  function pmMagia(n, bruto) {
    const sp = SPELLS.find(x => x.n === n); if (!sp) return bruto;
    const k = conjurar(sp, {}); let pm = Math.max(1, bruto - k.reducao - Math.min(k.ativos.reduce((t, m) => t + (m.aprPM || 0), 0), Math.max(0, bruto - k.base)));
    if (k.alta) pm = Math.max(1, Math.floor(pm / 2));
    return pm;
  }
  const HAB_AUTO = {
    'fúria': { cls: 'Bárbaro', max: n => Math.floor(n / 5), f: (x, c) => { let b = 2 + x; if (c.n >= 20) b *= 2; return { atk: b, dano: b, pm: 2 + x, nota: 'corpo a corpo' + (c.n >= 20 ? ' · Fúria titânica (dobrado)' : '') }; } },
    'fúria divina': { f: () => ({ atk: 2, dano: 2, pm: 2, nota: 'corpo a corpo' }) },
    'instinto selvagem': { cls: 'Bárbaro', f: () => ({ dano: 0, nota: 'o +dano já entra pela ficha (Efeitos)' }) },
    'marca da presa': { cls: 'Caçador', max: n => [5, 9, 13, 17].filter(l => n >= l).length, f: x => ({ dano: '1d4 1d8 1d12 2d8 2d10'.split(' ')[x], pm: 1 + x, nota: 'contra a criatura marcada' }) },
    'duelo': { cls: 'Cavaleiro', max: n => Math.floor(n / 5), f: x => ({ atk: 2 + x, dano: 2 + x, pm: 2 + x, nota: 'contra o oponente escolhido' }) },
    'ataque especial': { cls: 'Guerreiro', max: n => Math.floor(n / 4), modos: ['dano', 'ataque', 'dividir'], f: (x, c, h) => { const b = 4 * (1 + x), m = h.modo || 'dano'; return { atk: m === 'ataque' ? b : m === 'dividir' ? b / 2 : 0, dano: m === 'dano' ? b : m === 'dividir' ? b / 2 : 0, pm: 1 + x }; } },
    'campeão': { cls: 'Guerreiro', f: () => ({ passos: 1 }) },
    'ataque furtivo': { cls: 'Ladino', f: (x, c) => ({ dano: Math.ceil(c.n / 2) + 'd6', nota: 'alvo desprevenido ou flanqueado, 1×/rodada' }) },
    'golpe divino': { cls: 'Paladino', max: n => Math.floor(n / 4), f: (x, c) => ({ atk: c.at.CAR, dano: (1 + x) + 'd8', pm: 2 + x, nota: 'corpo a corpo · soma Carisma no ataque' }) },
    'briga': { cls: 'Lutador', f: (x, c) => ({ base: c.n >= 20 ? '2d10' : c.n >= 17 ? '2d8' : c.n >= 13 ? '2d6' : c.n >= 9 ? '1d10' : c.n >= 5 ? '1d8' : '1d6', nota: 'dano desarmado' }) },
    'dono da rua': { cls: 'Lutador', f: () => ({ base: '2d10', nota: 'dano desarmado' }) },
    'ataque poderoso': { f: () => ({ atk: -2, dano: 5, nota: 'corpo a corpo' }) },
    'estilo de duas mãos': { f: () => ({ dano: 5 }) },
    'estilo de arremesso': { f: () => ({ dano: 2, atk: temPoder('Saque Rápido') ? 2 : 0 }) },
    'estilo de disparo': { f: () => ({ attr: 'DES' }) },
    'acuidade com arma': { f: () => ({ attrDano: 'DES', nota: 'usa Destreza no ataque e no dano' }) },
    'especialização em arma': { f: () => ({ dano: 2 }) },
    'mestre em arma': { f: () => ({ passos: 1 }) },
    'esgrimista': { f: () => ({ attr: 'INT', lim: true }) },
    'arqueiro': { f: () => ({ attr: 'SAB', lim: true }) },
    'trincado': { f: () => ({ attr: 'CON' }) },
    'urro divino': { f: () => ({ attr: 'CON', min1: true, pm: 1 }) },
    'sangue de ferro': { f: () => ({ dano: 2, pm: 3 }) },
    'conjurar arma': { f: () => ({ atk: 1, dano: 1, pm: 1 }) },
    // magias que fortalecem golpes: x = vezes que o aprimoramento "aumenta o bônus" foi pago (limite: círculo máximo)
    'arma mágica': { max: () => Math.max(0, circuloMax() - 1), def: 0, passoPm: 2, modos: ['normal', 'chave no ataque', '+1d6 energia', 'chave + 1d6', '+2d6 energia', 'chave + 2d6'], f: (x, c, h) => { const b = 1 + x, m = h.modo || 'normal', d6 = /2d6/.test(m) ? '2d6' : /1d6/.test(m) ? '1d6' : '', ch = /chave/.test(m) ? Math.max(0, (c.at[keyMag()] || 0) - (c.at[c.a && c.a.pericia === 'Pontaria' ? 'DES' : 'FOR'] || 0)) : 0; return { atk: b + ch, dano: d6 ? d6 + '+' + b : b, pm: pmMagia('Arma Mágica', 1 + 2 * x + (d6 === '1d6' ? 2 : d6 ? 5 : 0)), nota: 'bônus de encanto' + (ch ? ` · usa ${keyMag()} no ataque` : '') + (d6 ? ' · dano de ácido, eletricidade, fogo ou frio' : '') }; } },
    'arma de jade': { max: () => Math.max(0, circuloMax() - 1), def: 0, passoPm: 2, modos: ['normal', '+1d4 eletricidade'], f: (x, c, h) => { const b = 1 + x, d = /1d4/.test(h.modo || '') ? '1d4+' + b : b; return { atk: b, dano: d, pm: pmMagia('Arma de Jade', 1 + 2 * x + (/1d4/.test(h.modo || '') ? 1 : 0)), nota: 'bônus de encanto · dobrado contra espíritos' }; } },
    'arsenal de allihanna': { max: () => Math.max(0, circuloMax() - 1), def: 0, passoPm: 2, modos: ['normal', 'espinhos +1d6'], f: (x, c, h) => { const b = 1 + x, esp = /espinhos/.test(h.modo || ''); return { atk: b, dano: esp ? '1d6+' + b : b, pm: pmMagia('Arsenal de Allihanna', 1 + 2 * x + (esp ? 2 : 0)), nota: 'arma de madeira mágica' + (esp ? ' · alvo fica sangrando' : '') }; } },
    'bênção': { max: () => Math.max(0, circuloMax() - 1), def: 0, passoPm: 2, f: x => ({ atk: 1 + x, dano: 1 + x, pm: pmMagia('Bênção', 1 + 2 * x), nota: 'você e aliados · anula Perdição' }) },
    'oração': { max: () => Math.max(0, circuloMax() - 2), def: 0, passoPm: 2, f: x => ({ atk: 2 + x, dano: 2 + x, pm: pmMagia('Oração', 3 + 2 * x), nota: 'bônus em testes de perícia (inclui ataque) · cumulativo com outras magias' }) },
    'heroísmo': { modos: ['+4', '+6'], f: (x, c, h) => { const b = h.modo === '+6' ? 6 : 4; return { atk: b, dano: b, pm: pmMagia('Heroísmo', b === 6 ? 8 : 6), nota: 'contra o inimigo de maior ND · 40 PV temporários' }; } },
    'transformação de guerra': { max: () => 5, def: 0, passoPm: 2, f: x => ({ atk: 6 + x, dano: 6 + x, pm: pmMagia('Transformação de Guerra', 6 + 2 * x), nota: `corpo a corpo · +${6 + x} Defesa · ${30 + 10 * x} PV temporários · não lança magias` }) },
    'punho de mitral': { modos: ['+1', '+2'], f: (x, c, h) => { const b = h.modo === '+2' ? 2 : 1; return { atk: b, margem: b, pm: pmMagia('Punho de Mitral', b === 2 ? 3 : 1), nota: 'ataques desarmados com a mão livre' }; } },
    'toque do horizonte': { max: () => Math.max(0, circuloMax() - 1), def: 0, passoPm: 2, f: x => ({ atk: 1 + x, dano: 1 + x, pm: pmMagia('Toque do Horizonte', 2 + 2 * x), nota: 'à distância, dentro do alcance original · alcance um passo maior' }) },
    'euforia de valkaria': { max: () => Math.max(0, circuloMax() - 1), def: 0, passoPm: 2, f: x => ({ atk: 1 + x, pm: pmMagia('Euforia de Valkaria', 1 + 2 * x), nota: 'lutando em desvantagem · imune a medo' }) },
    'percepção rubra': { f: () => ({ atk: 1, pm: pmMagia('Percepção Rubra', 1), nota: '+1 em Reflexos e Defesa' }) },
    'piscar': { f: () => ({ atk: 2, pm: pmMagia('Piscar', 3), nota: 'seus ataques têm 25% de chance de falhar' }) },
    'armamento da natureza': { modos: ['+1 passo', '+1 passo e +1 ataque', '+1 passo e +2 ataque', '+2 passos e +2 ataque'], f: (x, c, h) => { const m = h.modo || '+1 passo', a = /\+2 ataque/.test(m) ? 2 : /\+1 ataque/.test(m) ? 1 : 0, p2 = /\+2 passos/.test(m); return { passos: p2 ? 2 : 1, atk: a, pm: pmMagia('Armamento da Natureza', 1 + (a ? 1 : 0) + (a > 1 ? 3 : 0) + (p2 ? 5 : 0)), nota: 'arma primitiva, natural ou desarmado' }; } },
    'concentração de combate': { f: () => ({ pm: pmMagia('Concentração de Combate', 1), nota: 'rola dois d20 no ataque e usa o melhor' }) },
    'velocidade': { f: () => ({ extra: 1, pm: pmMagia('Velocidade', 3), nota: 'ação padrão adicional por turno (não para magias)' }) },
    'execução de thwor': { f: () => ({ pm: pmMagia('Execução de Thwor', 1), nota: 'se acertar o próximo ataque, é crítico (crítico natural: +1 no multiplicador)' }) },
    'espada justiceira': { f: () => ({ passos: 1, pm: 1 }) },
    'escaramuça': { f: () => ({ dano: temPoder('Escaramuça Superior') ? '1d12' : '1d8', nota: 'após mover 6m' }) },
    'pistoleiro': { f: () => ({ dano: 2 }) },
    'touché': { f: () => ({ passos: 1, margem: 5, pm: 2 }) },
    'grudar o cano': { f: () => ({ passos: 1, nota: 'oponente adjacente, sem –5' }) },
    'abusar dos fracos': { f: () => ({ passos: 1 }) },
    'ataque acrobático': { f: () => ({ atk: 2, dano: 2 }) },
    'valentão': { f: () => ({ atk: 2, dano: 2 }) },
    'investida imprudente': { f: () => ({ dano: '1d12', nota: 'investida, Defesa –5' }) },
    'montaria corajosa': { f: () => ({ dano: '1d6' }) },
    'escudeiro': { f: () => ({ dano: 1 }) },
    'torre armada': { f: () => ({ dano: 5, pm: 1 }) },
    'visco rubro': { f: () => ({ dano: 1 + Math.floor(Math.max(0, nPoderTipo('Tormenta') - 1) / 2), pm: 1 }) },
    'corpo aberrante': { f: () => ({ passos: 1 + Math.floor(Math.max(0, nPoderTipo('Tormenta') - 1) / 4), nota: 'dano desarmado' }) },
    'pedra de amolar': { max: (n, c) => Math.max(0, c.at.INT - 1), f: x => ({ dano: 1 + x, pm: 1 + x }) },
    'ajuste de mira': { max: (n, c) => Math.max(0, c.at.INT - 1), f: x => ({ dano: 1 + x, pm: 1 + x }) },
    'julgamento divino: vindicação': { f: () => ({ atk: 1, dano: '1d8', pm: 2 }) },
    'enigma do aço': { f: () => ({ atk: 5, dadosArma: 2, nota: 'arma mundana' }) },
    'mago vermelho': { f: () => { const k = circuloMax(); return { atk: k, dano: k, nota: 'arma leve ou ágil · soma o círculo máximo' }; } },
    'golpe poderoso': { f: () => ({ dadosArma: 1, pm: 1, nota: 'ao acertar, corpo a corpo ou arremesso' }) },
    'na mosca': { f: () => ({ dadosArma: 1, pm: 1, nota: 'ataque à distância' }) },
    'cascos poderosos': { f: () => ({ dadosArma: 1, pm: 1, nota: 'ataque desarmado com os cascos' }) },
    'golpe imprudente': { f: () => ({ dadosArma: 1, nota: 'com Golpe Relâmpago' }) },
    'primeiro sangue': { f: () => ({ atk: 2, passos: 2, nota: 'primeira rodada do combate' }) },
    'investida convicta': { f: () => ({ attrAtk: 'CAR', attr: 'CAR', pm: 1, nota: 'em investida' }) },
    'ataque subjugante': { f: () => ({ attrAtk: 'CAR', dano: '1d8', pm: 2, nota: 'corpo a corpo' }) },
    'executor': { cls: 'Guerreiro', f: (x, c) => ({ dano: passoDano('1d6', Math.floor((c.n - 1) / 4)), nota: 'alvo abaixo da metade dos PV' }) },
    'precisão letal': { f: () => ({ margem: 1 }) },
    'crítico brutal': { f: () => ({ mult: 1, nota: 'corpo a corpo e arremesso' }) },
    'presas afiadas': { f: () => ({ margem: 2, nota: 'armas naturais' }) },
    'golpe cruel': { f: () => ({ margem: 1, nota: 'desarmado' }) },
    'golpe violento': { f: () => ({ mult: 1, nota: 'desarmado' }) },
    'espírito incisivo': { f: () => ({ mult: 1, nota: 'arma ancestral' }) },
    'estilo de uma arma': { f: () => ({ atk: 2, nota: 'uma arma, outra mão livre · +2 Defesa' }) },
    'ataque preciso': { f: () => ({ margem: 2, mult: 1, nota: 'uma arma, outra mão livre' }) },
    'armas da ambição': { f: () => ({ atk: 1, margem: 1 }) },
    'armas da destruição': { f: () => ({ dano: 1, mult: 1, nota: 'armas em que é proficiente' }) },
    'armas da selvageria': { f: () => ({ dano: 2, nota: 'armas naturais' }) },
    'imolação sagrada': { f: () => ({ dano: '1d6 fogo', pm: 1, nota: 'corpo a corpo, sustentada' }) },
    'adaga noturna': { f: () => ({ dano: '1d6 frio', pm: 1, nota: 'arma de perfuração, até o fim da cena' }) },
    'ushultt': { f: () => ({ atk: 2, dano: 2, nota: 'com o ushultt em alcance curto' }) },
    'inspiração': { cls: 'Bardo', max: n => Math.floor(n / 4), def: 0, passoPm: 2, f: x => ({ atk: 1 + x, pm: 2 + 2 * x, nota: '+ em testes de perícia (inclui ataque), até o fim da cena' }) },
    'golpe relâmpago': { cls: 'Lutador', f: () => ({ extra: 1, pm: 1, nota: 'ação agredir: +1 ataque desarmado' }) },
    'trocação': { cls: 'Lutador', max: () => 4, def: 1, rot: 'golpes', f: x => ({ cadeia: x, nota: x ? 'só continua enquanto acertar; PM crescente' : 'escolha quantos golpes extras encadear' }) },
    'golpe imprudente': { cls: 'Lutador', f: () => ({ dadosArma: 1, nota: 'com Golpe Relâmpago; –5 na Defesa' }) },
    'ataque elemental': { max: () => Math.max(0, circuloMax() - 1), f: x => ({ dano: (1 + x) + 'd8', pm: 1 + x, nota: 'dano do elemento da Afinidade' }) },
    'mordida de víbora': { f: () => ({ extra: 1, pm: 1, nota: 'ataque extra com a mordida (1d6)' }) },
    'arma natural hábil': { f: () => ({ extra: 1, pm: 1, nota: 'ataque extra com a arma natural' }) },
    'espírito animal': { f: () => ({ extra: 1, pm: 1, nota: 'ataque extra com a arma natural do espírito (1d6)' }) },
    'afinidade concentrada': { f: () => ({ atk: 2, nota: 'Ataque Elemental' }) },
    'aquecimento': { f: () => ({ attrAtk: 'CON', lim: true, nota: 'desarmado, após aquecer' }) },
    'armeiro': { f: () => ({ attrDano: 'INT', nota: 'Inteligência no ataque e dano corpo a corpo' }) },
    'balística': { f: () => ({ attrDano: 'INT', nota: 'Inteligência no ataque à distância' }) },
    'kyudo': { f: () => ({ attrDano: 'SAB', nota: 'Sabedoria no ataque à distância' }) },
    'aura vingadora': { f: () => ({ dano: '1d6', nota: 'luz, 1×/rodada, corpo a corpo' }) },
    // poderes de golpe dos suplementos; soSug = situacional (contra um tipo de alvo, montado…): fica só como sugestão
    'sequência dilaceradora': { soSug: true, f: () => ({ dano: '2d8', pm: 1, nota: 'no 2º ataque da Ambidestria, se acertar os dois' }) },
    'postura de combate: sequência blindada': { max: () => 3, f: x => ({ dano: 2 + x, pm: x, nota: 'arma corpo a corpo de duas mãos · PM além do custo da postura' }) },
    'criar oportunidade': { soSug: true, f: () => ({ dano: '1d10', pm: 1, nota: 'contra criatura sob seu Xadrez de Batalha' }) },
    'investida sagrada': { soSug: true, f: () => ({ dano: '1d8', pm: 1, nota: 'investida montada' }) },
    'sacrifício': { soSug: true, max: () => Math.max(0, patamarIdx(S.nivel) - 1), f: x => ({ dano: (x + 1) + 'd10', nota: `corpo a corpo · perde ${5 * (x + 1)} PV, 1×/rodada` }) },
    'estilo desarmado': { f: () => ({ base: '1d6', nota: 'dano desarmado' }) },
    'inimigo de tenebra': { soSug: true, f: () => ({ dano: '1d6', nota: 'contra mortos-vivos' }) },
    'lâminas feéricas': { f: () => { const nd = slotsAtivos().filter(sl => (poderDoSlot(sl) || {}).tipo === 'Distinção').length; return { dano: circuloMax(), margem: Math.floor(nd / 2), nota: 'espada longa ou florete' }; } },
    'quadridestria': { modos: ['4 armas', '3 armas'], f: (x, c, h) => ((c.a && c.a.habs) || []).some(y => norm(y.n) === 'estilo de duas armas') ? { extra: h.modo === '3 armas' ? 1 : 2, pm: 2, nota: 'com Estilo de Duas Armas: um ataque com cada arma empunhada (todas leves, menos uma)' } : { nota: 'só funciona junto com Estilo de Duas Armas neste golpe' } },
    'estilo de duas armas': { f: () => ({ atk: temPoder('Ambidestria') ? 0 : -2, extra: 1, nota: 'um ataque com cada arma' }) },
    'ambidestria': { f: () => ({ atk: -2, nota: 'dois ataques (um com cada arma)' }) },
    'combate defensivo': { f: () => ({ atk: -2, nota: '+5 Defesa até o próximo turno' }) },
    'bravura indômita': { f: () => ({ atk: 2, margem: 2, nota: 'adjacente a 2+ inimigos' }) },
    'mira apurada': { f: () => ({ atk: 2, margem: 2, nota: 'após mirar, à distância' }) },
    'tiro de abate': { f: () => ({ atk: 2, margem: 2, nota: 'após mirar, à distância' }) },
    'impiedoso': { f: () => ({ atk: 2, dano: 2, nota: 'contra criaturas vulneráveis' }) },
    'força da devoção': { f: () => ({ atk: 2, dano: 2, nota: 'próximo ataque corpo a corpo' }) },
    'armas da cavalaria': { f: () => ({ atk: 2, dano: 2, nota: 'armas de cavalaria' }) },
    'postura de combate: armamento pesado': { f: () => ({ dano: 2, nota: 'arma de duas mãos' }) },
    'ataque disciplinado': { f: () => ({ attr: 'SAB', lim: true, nota: 'arma ancestral' }) },
    'avalanche das três mãos': { f: () => ({ attr: 'CON', lim: true, nota: 'arma ancestral com duas mãos' }) },
    'corte da correnteza': { f: () => ({ margem: 2, nota: '+1d6 em críticos' }) },
    'fúria bestial': { f: () => ({ passos: 2, mult: 1, nota: 'armas naturais em fúria' }) },
    'fúria elemental': { f: () => ({ dano: '1d12', nota: 'em fúria' }) },
    'golpe elemental': { max: n => Math.floor(n / 4), f: x => ({ dano: (1 + x) + 'd6', pm: 1 + x, nota: 'sob Inspiração, ao acertar corpo a corpo' }) },
    'assassinar': { f: (x, c) => ({ dano: Math.ceil(nivelClasse('Ladino') / 2) + 'd6', pm: 3, nota: 'dobra os dados do Ataque Furtivo (use junto com ele)' }) },
    'predadora': { f: () => ({ dano: 1, pm: 2, nota: 'contra o inimigo analisado' }) },
    'controlar a respiração': { f: () => ({ dano: '1d8', pm: 2, nota: 'dano desarmado' }) },
    'fogo e aço': { max: () => Math.max(0, circuloMax() - 1), f: x => ({ atk: x + 1, dano: x + 1, nota: `após lançar magia de ${x + 1}º círculo` }) },
    'destruidor': { f: () => ({ nota: 'arma corpo a corpo de duas mãos: rerrola 1 e 2 nos dados da arma (já incluído na média)' }) },
    'golpe pessoal': { cls: 'Guerreiro', gp: true, f: (x, c, h) => golpePessoal(h) },
    'destruir anticriação': { f: () => ({ attrAtk: 'CAR', dano: '1d8', pm: 2, nota: 'corpo a corpo' }) }
  };
  // Golpe Pessoal (Guerreiro, Livro Básico p. 65-66; novos efeitos em Heróis de Arton p. 68)
  // [nome, custo, máximo de vezes, descrição curta, livro]
  const GP_EFEITOS = [
    ['Amplo', 3, 1, 'atinge todas as criaturas em alcance curto (um teste contra a Defesa de cada uma)'],
    ['Atordoante', 2, 1, 'quem sofrer dano fica atordoado 1 rodada (1×/cena; Fortitude CD For anula)'],
    ['Brutal', 1, 1, '+1 dado de dano do mesmo tipo da arma'],
    ['Conjurador', 1, 1, 'ao acertar, lança uma magia de 1º ou 2º círculo como ação livre (custo da magia + 1 PM)'],
    ['Destruidor', 2, 1, '+1 no multiplicador de crítico'],
    ['Distante', 1, 1, 'alcance aumenta um passo (corpo a corpo → curto → médio → longo)'],
    ['Elemental', 2, 4, '+2d6 de ácido, eletricidade, fogo ou frio por escolha'],
    ['Impactante', 1, 1, 'empurra o alvo 1,5m a cada 10 de dano'],
    ['Letal', 2, 2, 'margem de ameaça +2 (duas vezes: +5)'],
    ['Penetrante', 1, 1, 'ignora 10 de RD'],
    ['Preciso', 1, 1, 'rola dois dados no ataque e usa o melhor'],
    ['Qualquer Arma', 1, 1, 'funciona com qualquer arma'],
    ['Ricocheteante', 1, 1, 'a arma de arremesso volta para você'],
    ['Teleguiado', 1, 1, 'ignora camuflagem e cobertura leves'],
    ['Avanço', 1, 1, 'anda até o deslocamento em linha reta antes do golpe', 'HdA'],
    ['Brando', 0, 1, 'causa dano não letal', 'HdA'],
    ['Carregado', 1, 1, 'gasta uma ação padrão para energizar: +2d8 de dano', 'HdA'],
    ['Sequencial', 2, 1, '+1d6 de dano, que sobe um passo a cada acerto na cena', 'HdA'],
    ['Sifão', 2, 1, '1 PM temporário a cada 10 de dano (máx. nível por cena)', 'HdA'],
    ['Lento', -2, 1, 'exige uma ação completa'],
    ['Perto da Morte', -2, 1, 'só com 1/4 dos PV ou menos'],
    ['Sacrifício', -2, 1, 'perde 10 PV a cada uso'],
    ['Golpe de Abertura', -2, 1, 'só no primeiro turno do combate', 'HdA'],
    ['Truque Secreto', -2, 1, 'uma vez contra cada alvo por cena', 'HdA']
  ];
  const GP_ELEM = ['ácido', 'eletricidade', 'fogo', 'frio'];
  function golpePessoal(h) {
    const g = h.gp || {}, q = n => Math.max(0, Math.min((GP_EFEITOS.find(x => x[0] === n) || [])[2] || 1, +g[n] || 0));
    let custo = 0; const nota = [], dados = [];
    GP_EFEITOS.forEach(([n, c]) => { const k = q(n); if (!k) return; custo += c * k + (n === 'Conjurador' ? Math.max(0, +g.conjPm || 0) : 0); });
    const tomo = S.equip.magicos.includes('Tomo da técnica definitiva') ? Math.min(2, custo) : 0;
    custo = Math.max(1, custo - tomo);
    if (q('Elemental')) dados.push(2 * q('Elemental') + 'd6 ' + (g.elem || 'fogo'));
    if (q('Carregado')) dados.push('2d8');
    if (q('Sequencial')) dados.push('1d6');
    GP_EFEITOS.forEach(([n, , , d]) => { if (q(n) && !['Brutal', 'Destruidor', 'Elemental', 'Letal', 'Carregado', 'Sequencial'].includes(n)) nota.push(n + (n === 'Conjurador' && g.conjMagia ? ` (${g.conjMagia})` : '') + ': ' + d); });
    if (tomo) nota.push(`Tomo da técnica definitiva: –${tomo} PM`);
    if (custo > S.nivel) nota.push(`custo acima do limite de PM por rodada (${S.nivel})`);
    return { dano: dados.join(' + '), dadosArma: q('Brutal'), mult: q('Destruidor'), margem: q('Letal') === 2 ? 5 : q('Letal') ? 2 : 0, preciso: q('Preciso') > 0, pm: custo, nota: nota.join(' · ') || 'escolha os efeitos abaixo', gp: true };
  }
  function gpEditor(h, j) {
    const g = h.gp || {};
    return `<details class="gp-ed" ${h.gpAberto !== false ? 'open' : ''} data-gpdet="${j}"><summary>Montar o Golpe Pessoal</summary>
      <div class="gp-grade">${GP_EFEITOS.map(([n, c, mx, d, src]) => { const v = +g[n] || 0;
        return `<label class="gp-op ${v ? 'on' : ''} ${c < 0 ? 'neg' : ''}" title="${esc(d)}">${mx > 1 ? `<select data-gp="${j}" data-gpk="${esc(n)}">${Array.from({ length: mx + 1 }, (_, x) => `<option value="${x}" ${x === v ? 'selected' : ''}>${x ? '×' + x : '—'}</option>`).join('')}</select>` : `<input type="checkbox" data-gp="${j}" data-gpk="${esc(n)}" ${v ? 'checked' : ''}>`}
          <span class="gp-n"><b>${esc(n)}</b> <span class="gp-c">${n === 'Conjurador' ? 'magia + 1' : (c > 0 ? '+' : c < 0 ? '–' : '') + Math.abs(c)} PM</span>${src ? ` <small>${src}</small>` : ''}<small class="gp-d">${esc(d)}</small></span></label>`; }).join('')}</div>
      ${+g.Elemental ? `<label class="gp-extra">Tipo do dano elemental <select data-gp="${j}" data-gpk="elem">${GP_ELEM.map(t => `<option ${(g.elem || 'fogo') === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label>` : ''}
      ${+g.Conjurador ? `<label class="gp-extra">Magia <input data-gp="${j}" data-gpk="conjMagia" value="${esc(g.conjMagia || '')}" placeholder="ex.: Bola de Fogo"></label><label class="gp-extra">Custo da magia (PM) <input type="number" min="0" data-gp="${j}" data-gpk="conjPm" value="${+g.conjPm || 0}"></label>` : ''}
      <p class="muted pequeno">Custo mínimo 1 PM. Você não pode gastar em golpes pessoais, na mesma rodada, mais PM do que seu nível. Ao subir de nível, pode remontar o golpe e trocar a arma.</p></details>`;
  }
  const habAuto = h => HAB_AUTO[norm(h.n).replace(/\s*\(.*$/, '')] || HAB_AUTO[String(h.n || '').toLowerCase().replace(/\s*\(.*$/, '')];
  // leitura do texto de uma habilidade sem preset: sugere os valores ao adicionar
  function lerHabilidade(txt) {
    const t = String(txt || '').replace(/\s+/g, ' '), o = {};
    const NUM = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, 'três': 3 };
    const ATR = '(Força|Destreza|Constituição|Inteligência|Sabedoria|Carisma)';
    let m;
    // ataque + dano juntos ("+2 em testes de ataque e rolagens de dano", "+2 em testes de ataque, rolagens de dano e na CD", "no teste de ataque e na rolagem de dano")
    if ((m = t.match(/\+(\d+) (?:em|nos?|na) (?:seus )?testes? de ataque(?:[^.]{0,30}?)?(?:,| e) (?:nas? |em |nos )?rolage(?:m|ns) de dano/i) || t.match(/\+(\d+) em ataque e dano/i))) { o.atk = +m[1]; o.dano = m[1]; }
    else {
      if ((m = t.match(/\+(\d+) (?:em|nos?|na) (?:seus )?testes? de ataque/i) || t.match(/\+(\d+) em ataque\b/i))) o.atk = +m[1];
      if ((m = t.match(/\+(\d+d\d+|\d+) (?:em|nas?|de|na|no) (?:rolage(?:m|ns) de )?dano/i)) || (m = t.match(/causa \+?(\d+d\d+) (?:pontos de )?(?:de )?dano(?: extra)?/i)) || (m = t.match(/(\d+d\d+) de dano extra/i)) || (m = t.match(/\+(\d+d\d+) em (?:suas )?rolagens de dano/i)) || (m = t.match(/\+(\d+d\d+) (?:pontos )?(?:de dano )?(?:de|por) (?:ácido|eletricidade|fogo|frio|luz|trevas|essência|impacto|corte|perfuração|psíquico)/i))) o.dano = m[1];
    }
    if (!o.atk && (m = t.match(/sofre (?:uma penalidade de )?[–-](\d+) em (?:todos os )?(?:seus )?testes de ataque/i))) o.atk = -m[1];
    if (/dano[^.]{0,50}aumenta(?:m|do)? em dois passos/i.test(t)) o.passos = 2; else if (/dano[^.]{0,50}aumenta(?:m|do)? em um passo/i.test(t)) o.passos = 1;
    if ((m = t.match(/\+(\d+) (?:em testes de ataque e )?na margem de ameaça/i) || t.match(/margem de ameaça[^.]{0,60}?aumenta em \+(\d+)/i) || t.match(/\+(\d+) em testes de ataque e na margem/i))) o.margem = +m[1];
    if ((m = t.match(/multiplicador de crítico[^.]{0,70}?\+(\d+)/i) || t.match(/\+(\d+) no multiplicador de crítico/i) || t.match(/\+(\d+) nas rolagens de dano e no multiplicador/i))) o.mult = +m[1];
    if ((m = t.match(/\b(um|uma|dois|duas|três|\d+) dados? extras? de dano do mesmo tipo/i) || t.match(/\+(\d+) dados? de dano do mesmo tipo/i))) o.dadosArma = NUM[m[1].toLowerCase()] || +m[1] || 1;
    if ((m = t.match(new RegExp('soma (?:sua|seu) ' + ATR + ' (?:nos testes de ataque e |no teste de ataque e )?(?:nas|na|em) rolage', 'i')))) o.attr = ATTR_NOME[m[1]];
    if ((m = t.match(new RegExp('soma (?:sua|seu) ' + ATR + ' (?:em seus |nos |no |em )testes? de ataque', 'i')))) { o.attrAtk = ATTR_NOME[m[1]]; if (/nos testes de ataque e rolagens de dano|no teste de ataque e (?:na )?rolagem de dano/i.test(t)) o.attr = o.attrAtk; }
    if ((m = t.match(new RegExp('(?:usar|use) (?:sua|seu) ' + ATR + ' em vez de (?:Força|Destreza)[^.]{0,30}testes de ataque', 'i')))) o.troca = ATTR_NOME[m[1]];
    if ((o.attr || o.attrAtk) && /limitad[oa] pelo seu nível/i.test(t)) o.lim = true;
    if (/(?:fazer|faz|realizar|desferir) (?:um|uma) (?:ataque|golpe) (?:corpo a corpo |desarmado |à distância )?(?:extra|adicional)|(?:ataque|golpe) (?:corpo a corpo |desarmado )?(?:extra|adicional) (?:com|contra)/i.test(t)) o.extra = 1;
    if ((m = t.match(/gastar (\d+) PM/i) || t.match(/(?:^|[.;]\s*|\+ )(\d+) PM:/))) o.pm = +m[1];
    return o;
  }
  // efeito final de uma habilidade aplicada ao golpe
  function efHab(h, c) {
    const pr = habAuto(h);
    const vazio = !h.atk && !h.dano && !h.margem && !h.mult && !h.passos && !h.attr && !h.attrAtk && !h.troca && !h.dadosArma && !h.extra;
    const auto = pr && (h.auto === undefined ? vazio : h.auto || (vazio && !h.mexido));
    let e;
    if (auto) { if (pr.cls && nivelClasse(pr.cls)) c = { ...c, n: nivelClasse(pr.cls) }; else if (pr.cls && (duploHab() || {}).cls === pr.cls) c = { ...c, n: 1 }; const max = pr.max ? pr.max(c.n, c) : 0; const x = Math.max(0, Math.min(max, h.x == null ? (pr.def != null ? pr.def : max) : +h.x)); e = { ...pr.f(x, c, h), x, max, auto: true, modos: pr.modos }; }
    else e = { atk: +h.atk || 0, dano: h.dano, passos: +h.passos || 0, attr: h.attr || '', attrAtk: h.attrAtk || '', attrDano: h.troca || '', lim: h.lim, dadosArma: +h.dadosArma || 0, margem: +h.margem || 0, mult: +h.mult || 0, pm: +h.pm || 0, extra: +h.extra || 0 };
    e.atk = +e.atk || 0; e.margem = +e.margem || 0; e.mult = +e.mult || 0; e.pm = +e.pm || 0; e.passos = +e.passos || 0; e.extra = +e.extra || 0; e.cadeia = +e.cadeia || 0;
    if (e.attr) { let v = c.at[e.attr] || 0; if (e.lim) v = Math.min(v, c.n); if (e.min1) v = Math.max(v, 1); e.attrV = v; }
    if (e.attrAtk) { let v = c.at[e.attrAtk] || 0; if (e.lim) v = Math.min(v, c.n); e.atk += v; e.attrAtkV = v; }
    e.dadosArma = +e.dadosArma || 0;
    // Medalhão afiado (esotérico em punho): magias que dão bônus de ataque também dão +1 na margem
    if (e.atk > 0 && (h.t === 'Magia' || SPELLS.some(sp => norm(sp.n) === norm(h.n))) && esotericosEmPunho().some(o => norm(o.it.n) === 'medalhao afiado')) { e.margem += 1; e.nota = [e.nota, 'Medalhão afiado: +1 margem'].filter(Boolean).join(' · '); }
    return e;
  }
  // ---- magias na aba Ataques: conjuração com aprimoramentos, PM e dano
  const spDe = a => SPELLS.find(x => norm(x.n) === norm(a.magia || a.nome));
  const ehMagAtk = a => a.modo === 'resistencia' || a.modo === 'magia';
  const dec = v => String(v).replace('.', ',');
  function calcMagiaAtk(a, sp) {
    const k = conjurar(sp, { apr: a.apr || {}, opcs: a.opcs || [], bCd: a.bCd, elem: a.elem || (S.escolhas.magElem || {})[sp.n] || '' });
    const resistencia = k.res ? k.res.replace(/\s*\(.*$/, '').split(/\s/)[0] : '';
    const dist = /ataque à distância|à distância/i.test([sp.d, ...k.usados.map(u => u.t)].join(' ')) && !/corpo a corpo/i.test(sp.d || '');
    const per = dist ? 'Pontaria' : 'Luta';
    let atk = k.ataque ? pericia(per).total + (+a.bAtk || 0) : null, golpe = null;
    if (k.golpe) {
      const corpo = S.equip.armas.filter(n => !/Distância/.test((ARMAS.find(w => w.n === n) || {}).cat || ''));
      const arma = a.arma && (S.equip.armas.includes(a.arma) || a.arma === 'Ataque desarmado') ? a.arma : (corpo[0] || '');
      const g = calcAtaque(Object.assign(NOVO_ATAQUE(arma), { pericia: 'Luta', attrDano: 'FOR', habs: (a.habs || []).slice(), bAtk: +a.bAtk || 0, dano: arma ? '' : '1d3', tipo: arma ? '' : 'impacto' }));
      golpe = { arma: arma || 'Ataque desarmado', atk: g.atk, dano: g.dano, media: g.media, crit: g.crit, armas: corpo };
      atk = g.atk;
    }
    const d = k.dano;
    return { modo: 'magia', k, sp, atk, per, golpe, crit: golpe ? golpe.crit : '', dano: d ? d.txt + (d.tipo ? ' ' + d.tipo : '') : (sp.resumo || '—'), media: d ? d.med : 0, min: d ? d.min : 0, max: d ? d.max : 0, tipo: d ? d.tipo : '', alc: sp.alc || '', area: sp.alvo || '', resistencia, cd: k.cd, sucesso: k.res ? k.res.split(/\s+/).slice(1).join(' ') : '', pm: k.pm, golpes: 1, seq: [], detalhe: [], efs: [], prof: true, w: {}, nota: a.nota || '' };
  }
  function atkMagiaHtml(a, r) {
    const k = r.k, sp = r.sp, aprs = aprsMagia(sp), q = a.apr || {}, opcs = a.opcs || [];
    const cls = 'esc-' + escSlug(sp.esc || '');
    const tiles = [
      ['Custo', `${k.pm} <small>PM</small>`, `limite ${k.limite}${k.excede ? ' · excede!' : ''}`, k.excede ? 'ruim' : ''],
      k.res ? ['CD ' + (r.resistencia || ''), k.cd, r.sucesso ? 'sucesso: ' + r.sucesso : ''] : null,
      k.dano ? ['Dano', k.dano.partes.length > 1 ? k.dano.partes.map(p => `${esc(p.txt)} <small>${esc(p.tipo)}</small>`).join(' + ') : esc(k.dano.txt) + (k.dano.tipo ? ` <small>${esc(k.dano.tipo)}</small>` : ''), `média ${dec(k.dano.med)} · ${k.dano.min}–${k.dano.max}${k.dano.maximiza ? ' · maximizado' : ''}${k.dano.rer ? ' · rola de novo os 1' : ''}`] : null,
      k.cura ? ['Cura', esc(k.cura.txt) + ' <small>PV</small>', `média ${dec(k.cura.med)} · ${k.cura.min}–${k.cura.max}`] : null,
      k.genese ? ['Capangas', esc(k.genese.qtd), `Gênese Elemental · Def 15 · 1d6+1 ${esc(k.genese.tipo || '')}`] : null,
      r.golpe ? ['Golpe', sinal(r.atk), `${esc(r.golpe.arma)} · ${esc(r.golpe.dano)}${k.dano ? ` · total méd. ${dec(Math.round(((r.golpe.media || 0) + k.dano.med) * 10) / 10)}` : ''}`] : r.atk != null ? ['Ataque', sinal(r.atk), r.per + ' contra Defesa'] : null,
      (aa => aa && !aa.isento && tipoConj(sp) === 'Arcana' ? ['Armadura', aa.treinado ? sinal(aa.bonus) : '—', `Misticismo CD ${20 + k.pm}${aa.treinado ? (f => f <= 0 ? ' · não falha' : f >= 20 ? ' · sempre falha' : ` · falha com ${f} ou menos no d20`)(20 + k.pm - 1 - aa.bonus) : ' · sem treino'}`, 'ruim'] : null)(armaduraArcana()),
      ['Alcance', esc(sp.alc || '—'), esc(sp.alvo || '')],
      ['Execução', esc(sp.exe || '—'), esc(sp.dur ? 'duração ' + sp.dur : '')]
    ].filter(Boolean);
    const linhaApr = ap => {
      const n = +q[ap.i] || 0, bloq = ap.req > k.cm, fora = k.truque && !ap.truque;
      const ctl = ap.acumula && !ap.truque
        ? `<span class="am-step"><button data-aprq="${ap.i}" data-d="-1" ${n ? '' : 'disabled'} aria-label="Menos">−</button><b>${n}</b><button data-aprq="${ap.i}" data-d="1" ${bloq || fora || n >= 20 ? 'disabled' : ''} aria-label="Mais">+</button></span>`
        : `<input type="checkbox" data-apr="${ap.i}" ${n ? 'checked' : ''} ${bloq || fora ? 'disabled' : ''} aria-label="Usar aprimoramento">`;
      const custo = ap.truque ? 'Truque' : `+${ap.pm} PM`;
      return `<li class="am-ap${n ? ' on' : ''}${bloq || fora ? ' off' : ''}"><span class="am-ctl">${ctl}</span>
        <span class="am-txt"><span class="apr-pm">${custo}</span>${n > 1 ? `<span class="apr-tot">×${n} = +${ap.pm * n} PM</span>` : ''}${ap.acumula && !ap.truque ? '<span class="apr-ac" title="Aprimoramentos que começam com “aumenta” podem ser comprados várias vezes">repetível</span>' : ''}${ap.so ? `<span class="apr-so">só ${esc(ap.so)}</span>` : ''}${ap.req ? `<span class="apr-req${bloq ? ' ruim' : ''}">requer ${ap.req}º círculo</span>` : ''} ${esc(ap.t)}</span></li>`;
    };
    const auto = k.mods.filter(x => x.auto), opc = k.mods.filter(x => !x.auto && !x.apr), aprP = k.mods.filter(x => !x.auto && x.apr);
    const linhaAprP = x => { const on = opcs.includes(x.n); return `<li class="am-ap apr-poder${on ? ' on' : ''}"><span class="am-ctl"><input type="checkbox" data-opc="${esc(x.n)}" ${on ? 'checked' : ''} aria-label="Usar ${esc(x.n)}"></span><span class="am-txt"><span class="apr-pm">+${x.pmMais} PM</span><span class="apr-pod">poder · ${esc(x.n)}</span> ${esc(x.desc || x.txt)}</span></li>`; };
    const redTxt = k.reducao ? `reduções –${k.reducao}` + (k.redIgn.length ? ` (não cumulativas: vale ${k.redMaior})` : '') : '';
    const partes = [`base ${k.base}`, k.custoApr ? `aprimoramentos +${k.custoApr}` : '', k.pmMais ? `poderes +${k.pmMais}` : '', k.gratis ? `grátis –${k.gratis}` : '', redTxt, k.alta ? (dominioMorte(k.sp) ? 'Domínio sobre a Morte ÷2' : 'alta arcana ÷2') : ''].filter(Boolean);
    return `<div class="faixa"><input class="nomeatk" data-f="nome" value="${esc(a.nome)}"> <button class="x" data-rmatk title="remover ataque"><i class="ic i-x"></i></button></div>
      <div class="am-cab"><span class="mg-circ">${sp.c}º</span><span><b>${esc(sp.n)}</b> ${info('magia', sp.n)}<small>${esc(sp.esc || '')} · ${esc(sp.tipo || '')}${k.truque ? ' · truque' : ''}</small></span><span class="am-resumo">${esc(sp.resumo || '')}</span></div>
      <div class="am-tiles">${tiles.map(([l, v, s, c]) => `<div class="am-tile ${c || ''}"><small>${l}</small><b>${v}</b>${s ? `<i>${s}</i>` : ''}</div>`).join('')}</div>
      <p class="am-conta">${partes.join(' · ')} = <b>${k.pm} PM</b>${k.gasto !== k.pm ? ` <span class="muted">(conta para o limite: ${k.gasto} de ${k.limite})</span>` : ''}</p>
      ${k.excede ? `<p class="pequeno fora">O gasto (${k.gasto} PM) passa do limite de ${k.limite} PM por magia.</p>` : ''}
      ${k.bloqReq ? '<p class="pequeno fora">Há aprimoramento que exige um círculo que você ainda não lança.</p>' : ''}
      ${k.dano && k.dano.escolhaTipo && k.dano.escolhaTipo.length > 1 ? `<p class="am-elem"><label>Tipo de dano <select data-f="elem">${k.dano.escolhaTipo.map(t => `<option ${t === k.dano.tipoEsc ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label></p>` : ''}
      ${k.dano && k.dano.linhas.length > 1 ? `<details class="mg-conta"><summary>Como o dano é calculado</summary><ul>${k.dano.linhas.map(l => `<li><b>${esc(l.n)}</b><span>${esc(l.txt)}</span></li>`).join('')}</ul></details>` : ''}
      ${aprs.length || aprP.length ? `<h4 class="atk-h4">Aprimoramentos</h4><ul class="am-aprs">${aprs.map(linhaApr).join('')}${aprP.map(linhaAprP).join('')}</ul>` : '<p class="pequeno muted">Esta magia não tem aprimoramentos.</p>'}
      ${opc.length || auto.length ? `<h4 class="atk-h4">Poderes, linhagem e esotéricos</h4><div class="am-mods">
        ${auto.map(x => `<span class="am-mod auto${k.redIgn.includes(x.n) ? ' ign' : ''}" title="${k.redIgn.includes(x.n) ? 'Reduções de custo não são cumulativas (Livro Básico, p. 227)' : 'Sempre se aplica'}"><b>${esc(x.n)}</b> ${esc(x.txt || '')}${k.redIgn.includes(x.n) ? ' <em>· não soma</em>' : ''}</span>`).join('')}
        ${opc.map(x => `<label class="am-mod${opcs.includes(x.n) ? ' on' : ''}"><input type="checkbox" data-opc="${esc(x.n)}" ${opcs.includes(x.n) ? 'checked' : ''}><b>${esc(x.n)}</b> ${esc(x.txt || '')}</label>`).join('')}</div>` : ''}
      ${r.golpe ? `<p class="am-golpe"><b>Golpe com a magia:</b> você ataca com <select data-f="arma">${[...new Set([...r.golpe.armas, r.golpe.arma, 'Ataque desarmado'])].map(n => `<option ${n === r.golpe.arma ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select> e, se acertar, soma o dano da arma (${esc(r.golpe.dano)}, crítico ${esc(r.golpe.crit || '—')}) ao da magia.</p>` : ''}
      <div class="grade g3" style="margin-top:.6rem"><div><label>+ CD (outros)</label><input type="number" data-f="bCd" value="${a.bCd || 0}"></div>${r.atk != null ? `<div><label>+ Ataque (outros)</label><input type="number" data-f="bAtk" value="${a.bAtk || 0}"></div>` : ''}<div style="grid-column:span 2"><label>Notas</label><input data-f="nota" value="${esc(a.nota)}" placeholder="alvos, condições, duração…"></div></div>`;
  }
  function ligaAtkMagia(div, i, r) {
    const a = S.ataques[i];
    div.querySelectorAll('[data-f]').forEach(el => el.onchange = () => set(() => { a[el.dataset.f] = el.type === 'number' ? (+el.value || 0) : el.value; }));
    div.querySelector('[data-rmatk]').onclick = () => set(() => { S.ataques.splice(i, 1); });
    const aprs = aprsMagia(r.sp);
    div.querySelectorAll('[data-apr]').forEach(el => el.onchange = () => set(() => {
      a.apr = a.apr || {}; const ap = aprs[+el.dataset.apr];
      if (ap.truque && el.checked) a.apr = {};
      a.apr[ap.i] = el.checked ? 1 : 0;
    }));
    div.querySelectorAll('[data-aprq]').forEach(b => b.onclick = () => set(() => { a.apr = a.apr || {}; const j = +b.dataset.aprq; a.apr[j] = Math.max(0, Math.min(20, (+a.apr[j] || 0) + +b.dataset.d)); }));
    div.querySelectorAll('[data-opc]').forEach(el => el.onchange = () => set(() => { const n = el.dataset.opc; a.opcs = (a.opcs || []).filter(x => x !== n && !(el.checked && / \(catalisador\)$/.test(n) && / \(catalisador\)$/.test(x))); if (el.checked) a.opcs.push(n); }));
  }
  function calcAtaque(a) {
    if (a.modo === 'magia') { const sp = spDe(a); if (sp) return calcMagiaAtk(a, sp); }
    if (ehMagAtk(a)) {
      const sp = SPELLS.find(x => norm(x.n) === norm(a.nome));
      const resistencia = a.resistencia || (sp && String(sp.res || '').replace(/\s*\(.*$/, '').split(/\s/)[0]) || '';
      const item = S.equip.itens.find(it => it.n === a.esoterico && it.ativo !== false);
      const cd = (sp ? cdMagia({ ...sp, res: resistencia }) : cdMagia()) + (+a.bCd || 0) + (item?.mel?.includes('Poderoso') ? 1 : 0);
      const base = a.pmBase === '' || a.pmBase == null ? custoBaseMagia(sp) : +a.pmBase;
      const desconto = item?.mel?.includes('Harmonizado') && norm(item.magia) === norm(a.nome) ? 1 : 0;
      const pm = Math.max(base > 0 ? 1 : 0, base - desconto);
      return { modo: 'resistencia', atk: null, dano: a.dano || (sp && (sp.d?.match(/\b\d+d\d+ de dano de [\p{L}]+/u)?.[0] || sp.resumo)) || '—', crit: '', tipo: a.tipo || '', alc: a.alc || (sp && sp.alc) || '', area: a.area || (sp && sp.alvo) || '', resistencia, cd, sucesso: a.sucesso || (sp?.n === 'Miasma Mefítico' ? 'Metade do dano, sem enjoo' : sp?.res?.split(/\s+/).slice(1).join(' ') || ''), pm, golpes: 1, seq: [], detalhe: [], efs: [], prof: true, w: {}, nota: a.nota || '' };
    }
    const w = ARMAS.find(x => x.n === a.arma) || {};
    const at = atributos();
    const prof = w.n ? profArma(w) : true;
    const habs = a.habs || [];
    const ctx = { n: S.nivel, at, w, a };
    const efs = habs.map(h => efHab(h, ctx));
    const pAtk = a.pericia && B.SKILLS.find(k => k.n === a.pericia) ? pericia(a.pericia).total : 0;
    const iw = S.equip.armas.indexOf(a.arma), mnp = (a.pericia || 'Luta') === 'Luta' ? (a.natural ? manoplaAtiva(true) : !w.n || /desarmad/i.test(w.n) ? manoplaAtiva() : null) : null;
    const ef = mnp ? efeitoSup('manopla', mnp.x, mnp.it) : efeitoSup('arma', w, iw >= 0 ? ((S.equip.sup || {}).armas || [])[iw] : null);
    const troca = efs.find(e => e.attrDano);
    const attrDano = troca && a.attrDano ? troca.attrDano : a.attrDano;
    const pAtkTroca = troca && a.attrDano && a.pericia ? at[troca.attrDano] - at[(B.SKILLS.find(k => k.n === a.pericia) || {}).a || troca.attrDano] : 0;
    // efeitos de itens, comidas e outros ativos (Hidromel uivante, Rondel, Faixas do pugilista…)
    const fx = efTotais(), aDist = a.pericia ? a.pericia === 'Pontaria' : /Distância/.test(w.cat || '');
    const desarm0 = !w.n || /desarmad/i.test(w.n);
    const fxAtk = fx.atk + (aDist ? fx.atkDist : fx.atkCC) + (desarm0 ? fx.atkDes : 0), fxDano = fx.dano + (aDist ? fx.danoDist : fx.danoCC) + (desarm0 ? fx.danoDes : 0);
    const atk = pAtk + pAtkTroca + (+a.bAtk || 0) + ef.atk + fxAtk + efs.reduce((t, e) => t + e.atk, 0) + (prof === false ? -5 : 0);
    const cr = parseCrit(a.crit || w.crit);
    const mBase = ef.dobra ? 21 - 2 * (21 - cr.margem) : cr.margem;
    const margem = Math.max(2, mBase - ef.margem - efs.reduce((t, e) => t + e.margem, 0));
    const mult = cr.mult + ef.mult + efs.reduce((t, e) => t + e.mult, 0);
    // dano base: arma (ou Briga, se desarmado) + passos de tamanho e de habilidades
    const desarmado = !w.n || /desarmad/i.test(w.n);
    // golpe desarmado: Briga do lutador entra sozinha (habilidade inerente); sem ela, 1d3
    const brigaE = efs.find(e => e.base) || (desarmado && (a.pericia || 'Luta') === 'Luta' && nivelClasse('Lutador') ? efHab({ n: 'Briga' }, ctx) : null);
    const base0 = a.dano || (brigaE && desarmado ? brigaE.base : w.dano) || (desarmado && (a.pericia || 'Luta') === 'Luta' ? '1d3' : '');
    const pTam = w.n || brigaE ? tamanho().passos : 0;
    const passos = pTam + (ef.passos || 0) + efs.reduce((t, e) => t + e.passos, 0);
    const base = passoDano(base0, passos);
    const classica = escolhaHab('Escola de duelo') === 'escola classica' && !!w.n && !aDist && !/Duas Mãos|Distância|Arremesso/i.test(w.cat || '') && !itemEscudo() && !habs.some(h => norm(h.n) === 'estilo de duas armas');
    let fixo = (classica ? 2 : 0) + (attrDano ? at[attrDano] : 0) + (+a.bDano || 0) + ef.dano + fxDano + efs.reduce((t, e) => t + (e.attrV || 0), 0);
    const dados = [...ef.dados, ...fx.dados, ...(aDist ? fx.dadosDist : fx.dadosCC)];
    const nDA = efs.reduce((t, e) => t + e.dadosArma, 0), fb = String(base).match(/^\d*d(\d+)/);
    if (nDA && fb) dados.push(nDA + 'd' + fb[1]);
    efs.forEach(e => { const d = String(e.dano == null ? '' : e.dano).trim(); if (!d || d === '0') return; if (/^[+–-]?\d+$/.test(d)) fixo += num(d); else { const mm = d.replace(/^\+/, '').match(/^(\d+d\d+)\s*\+\s*(\d+)$/); if (mm) { dados.push(mm[1]); fixo += +mm[2]; } else dados.push(d.replace(/^\+/, '')); } });
    const soma = somaDano(base || '—', dados, fixo);
    // Destruidor (Bárbaro e Guerreiro): com arma corpo a corpo de duas mãos, rerrola 1 e 2 nos dados da arma
    const fBase = String(base).match(/^(\d*)d(\d+)$/), qBase = fBase ? (+fBase[1] || 1) : 0, faceArma = fBase ? +fBase[2] : 0;
    const destr = !!(fBase && /Duas Mãos/i.test(w.cat || '') && !/Distância|Arremesso/i.test(w.cat || '') && (a.pericia || 'Luta') === 'Luta' && (temPoder('Destruidor') || habs.some(h => norm(h.n) === 'destruidor')));
    const medDado = f => destr && f > 2 ? ((f + 1) + (f * (f + 1) / 2 - 3)) / f : (f + 1) / 2;
    const medBruta = soma.medBruta + (destr ? (qBase + nDA) * (medDado(faceArma) - (faceArma + 1) / 2) : 0);
    soma.med = Math.round(medBruta * 10) / 10;
    // crítico: só os dados da arma (com passos) são multiplicados; bônus fixos e dados extras não (Livro Básico, p. 225)
    const precisoGP = efs.some(e => e.preciso), pAmeaca = Math.min(1, Math.max(1, 21 - margem) / 20), pCrit = precisoGP ? 1 - (1 - pAmeaca) ** 2 : pAmeaca;
    const critExtra = (mult - 1) * qBase;
    const cF = ef.critFixo || 0;
    const crit = { chance: Math.round(pCrit * 1000) / 10, med: Math.round((medBruta + critExtra * medDado(faceArma) + cF) * 10) / 10, min: soma.min + critExtra + cF, max: soma.max + critExtra * faceArma + cF, dano: critExtra || cF ? somaDano(qBase * mult + 'd' + faceArma, dados, fixo + cF).txt : soma.txt };
    // sequência do turno: golpe principal + golpes extras (Golpe Relâmpago, Estilo de Duas Armas…) + encadeados (Trocação)
    if (ef.tollon) efs.forEach(e => { if (e.pm > 0) e.pm = Math.max(1, e.pm - 1); });
    const nExtra = efs.reduce((t, e) => t + e.extra, 0);
    const seq = [{ rot: 'Golpe principal', pm: 0 }];
    habs.forEach((h, j) => { for (let k = 0; k < efs[j].extra; k++) seq.push({ rot: h.n, pm: efs[j].pm / Math.max(1, efs[j].extra) }); });
    habs.forEach((h, j) => { for (let k = 0; k < efs[j].cadeia; k++) { const custo = seq.length; seq.push({ rot: h.n, pm: custo, cond: true }); efs[j].pm += custo; } });
    const pmT = efs.reduce((t, e) => t + e.pm, 0);
    const detalhe = [];
    if (passos) detalhe.push(`${base0} → ${base} (${passos > 0 ? '+' : '–'}${Math.abs(passos)} passo${Math.abs(passos) > 1 ? 's' : ''}${pTam ? ', tamanho ' + tamanho().n : ''}${ef.passos ? ', adamante' : ''})`);
    if (ef.tollon) detalhe.push('Madeira Tollon / Harmonizada: habilidades do golpe custam –1 PM');
    if (ef.critFixo) detalhe.push('Dilacerante: +10 de dano no crítico');
    if (classica) detalhe.push('Escola Clássica: +2 de dano (arma corpo a corpo numa mão e nada na outra)');
    if (mnp) detalhe.push(nomeSup(mnp.it.n, mnp.it, 'manopla') + (a.natural ? ': aplicada à arma natural' : ': dano desarmado letal') + (supVazio(mnp.it) ? '' : '; melhorias e encantos da manopla somados') + (ef.notas.length ? ' · ' + ef.notas.join(' · ') : ''));
    if (soma.tipos.length) detalhe.push('inclui ' + soma.tipos.join(', '));
    if (destr) detalhe.push(`Destruidor: rerrola 1 e 2 nos dados da arma (média do d${faceArma} sobe de ${String((faceArma + 1) / 2).replace('.', ',')} para ${String(Math.round(medDado(faceArma) * 100) / 100).replace('.', ',')})`);
    const golpes = seq.length;
    return { golpes, seq, nExtra, mediaTurno: Math.round(soma.med * golpes * 10) / 10, atk, dano: soma.txt, media: soma.med, min: soma.min, max: soma.max, nDados: soma.dados, detalhe, efs, crit: (margem < 20 ? margem + '/' : '') + 'x' + mult, critInfo: crit, destruidor: destr, margem, mult, pm: pmT, tipo: a.tipo || w.tipo || '', alc: a.alc || w.alc || '', prof, w, notas: ef.notas, fxAtk, fxDano };
  }
  function fontesHabilidade() {
    const out = [];
    slotsAtivos().forEach(sl => { const p = poderDoSlot(sl); out.push({ n: sl.n, t: 'Poder', ref: ['poder', sl.n, p?.id || sl.tipo], d: p ? p.d : '' }); });
    const hc = (T.classes[(variante() || {}).base || S.classe] || {}).hab || {};
    const dh0 = duploHab(); if (dh0) out.push({ n: dh0.n, t: `Habilidade de ${dh0.cls.toLowerCase()} (Duplo Feérico)`, d: dh0.d });
    habilidadesAte(S.nivel).filter(h => !dh0 || norm(h) !== norm(dh0.n) || nivelClasse(dh0.cls)).forEach(h => { const k = Object.keys(hc).find(x => norm(x) === norm(h)); out.push({ n: k || h.charAt(0).toUpperCase() + h.slice(1), t: 'Habilidade de classe', d: k ? hc[k].t : '' }); });
    ((raca() || {}).feats || []).forEach(f => out.push({ n: f.split(':')[0].split('(')[0].trim(), t: 'Habilidade de raça', ref: ['raca', S.raca], d: f }));
    racaEscolhidas().forEach(i => out.push({ n: i.n.replace(/^Herança d[aoe] /, ''), t: 'Habilidade de raça (' + i.grupo.toLowerCase() + ')', ref: ['raca', S.raca], d: i.d }));
    S.extras.filter(x => x.n).forEach(x => out.push({ n: x.n, t: 'Personalizada', d: x.d, pm: x.pm }));
    S.magias.forEach(n => { const sp = SPELLS.find(x => x.n === n); out.push({ n, t: 'Magia', ref: ['magia', n], d: sp ? sp.d : '' }); });
    S.magiasManuais.forEach(x => out.push({ n: x.n, t: 'Magia', d: '' }));
    (S.magiasExtra || []).forEach(x => { const sp = SPELLS.find(y => y.n === x.n); out.push({ n: x.n, t: 'Magia', ref: sp ? ['magia', x.n] : null, d: sp ? sp.d : x.d || '' }); });
    magiasConcedidas().forEach(k => out.push({ n: k.sp.n, t: 'Magia', ref: ['magia', k.sp.n], d: k.sp.d }));
    const seen = new Set(); return out.filter(x => { const k = x.t + x.n; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  // ---- habilidades que entram sozinhas em cada golpe: as da ficha que mexem em ataque/dano e servem para aquela arma.
  // O jogador pode tirar uma do golpe (fica lembrada em a.fora) e recolocá-la pelas sugestões.
  const REQ_HAB_ATK = {
    'estilo de duas armas': c => c.desarm || c.natural || (S.equip.armas.length >= 2 && !c.duasMaos && !c.dist),
    'quadridestria': c => REQ_HAB_ATK['estilo de duas armas'](c),
    'estilo de duas maos': c => c.duasMaos && !c.dist,
    'destruidor': c => c.duasMaos && !c.dist,
    'estilo de uma arma': c => !!c.w.n && !c.desarm && !c.dist && !c.duasMaos && !itemEscudo(),
    'estilo de arma e escudo': c => !!itemEscudo() && !c.dist,
    'estilo de disparo': c => c.dist && !c.arremesso,
    'estilo de arremesso': c => c.arremesso, 'arremessador': c => c.arremesso,
    'acuidade com arma': c => !c.dist && (/Leves/i.test(c.w.cat || '') || c.arremesso),
    'lanceiro': c => /lança/i.test(c.w.n || ''),
    'briga': c => c.desarm, 'estilo desarmado': c => c.desarm && !nivelClasse('Lutador'), 'laminas feericas': c => /espada longa|florete/i.test(c.w.n || ''), 'postura de combate sequencia blindada': c => c.duasMaos && !c.dist, 'dono da rua': c => c.desarm, 'golpe relampago': c => c.desarm, 'golpe cruel': c => c.desarm, 'golpe violento': c => c.desarm, 'corpo aberrante': c => c.desarm
  };
  function habServeAtaque(x, a) {
    if (a.modo === 'magia' || x.t === 'Magia') return false;
    const w = ARMAS.find(y => y.n === a.arma) || {};
    const desarm = !a.natural && (!w.n || /desarmad/i.test(w.n));
    const dist = a.pericia ? a.pericia === 'Pontaria' : /Distância/.test(w.cat || '');
    const c = { w, desarm, natural: !!a.natural, dist, duasMaos: /Duas Mãos/i.test(w.cat || ''), arremesso: /Arremesso/i.test(w.cat || '') || /arremess/i.test(w.prop || '') };
    const req = REQ_HAB_ATK[norm(x.n)]; if (req) return !!req(c);
    const h = habAuto(x); let pista = '';
    if (h) { try { pista = (h.f(0, { n: S.nivel, at: atributos(), w, a }, {}) || {}).nota || ''; } catch (e) { pista = ''; } }
    if (!pista) pista = String(x.d || '').split(/(?<=\.)\s/).slice(0, 2).join(' ');
    if (/desarmad/i.test(pista) && !/\barmas?\b(?! natura)/i.test(pista.replace(/ataques? desarmados?/gi, ''))) return desarm || c.natural;
    if (/corpo a corpo/i.test(pista) && !/distância/i.test(pista)) return !dist;
    if (/(?:à|a) distância|de disparo|arma de fogo/i.test(pista) && !/corpo a corpo/i.test(pista)) return dist;
    return true;
  }
  function addHabEm(a, x) {
          const hs = a.habs = a.habs || [];
          if (hs.some(h => norm(h.n) === norm(x.n))) return;
          if (habAuto(x)) { hs.push({ n: x.n, t: x.t, ref: x.ref, auto: true }); return; }
          const lido = lerHabilidade(x.d);
          const efeito = Object.keys(lido).some(k => k !== 'pm');
          hs.push({ n: x.n, t: x.t, ref: x.ref, auto: false, atk: lido.atk || 0, dano: lido.dano || '', passos: lido.passos || 0, attr: lido.attr || '', attrAtk: lido.attrAtk || '', troca: lido.troca || '', lim: !!lido.lim, dadosArma: lido.dadosArma || 0, margem: lido.margem || 0, mult: lido.mult || 0, extra: lido.extra || 0, pm: lido.pm || +x.pm || 0,
            nota: [efeito ? 'lido do texto — confira' : 'efeito descritivo: defina os números em “editar” se ele mudar o golpe', lido.attrAtk ? `soma ${lido.attrAtk} no ataque` : '', lido.troca ? `usa ${lido.troca} no ataque/dano` : '', lido.extra ? 'ataque extra no turno' : ''].filter(Boolean).join(' · ') });
  }
  function sincHabsAtaques() {
    if (!S.ataques || !S.ataques.length) return;
    const sug = sugestoesHab(), chaves = new Set(sug.map(x => norm(x.n)));
    S.ataques.forEach(a => {
      a.habs = a.habs || []; a.fora = a.fora || [];
      // tira as que entraram sozinhas e saíram da ficha (poder trocado, nível abaixado…)
      a.habs = a.habs.filter(h => !h.sinc || chaves.has(norm(h.n)));
      sug.forEach(x => { if ((habAuto(x) || {}).soSug || a.fora.includes(norm(x.n)) || a.habs.some(h => norm(h.n) === norm(x.n)) || !habServeAtaque(x, a)) return; addHabEm(a, x); a.habs[a.habs.length - 1].sinc = true; });
    });
  }
  // habilidades da ficha que mexem em ataque/dano (preset automático ou bônus lido do texto)
  function sugestoesHab() {
    return fontesHabilidade().filter(x => x.t === 'Magia' ? !!habAuto(x) : (habAuto(x) || Object.keys(lerHabilidade(x.d)).some(k => k !== 'pm' && !(k === 'atk' && lerHabilidade(x.d).atk < 0))));
  }
  function rAtaques(m) {
    // habilidades que entraram sem números (texto ausente ou só descritivo): relê o texto atual da ficha
    const fontesH = fontesHabilidade();
    S.ataques.forEach(a => (a.habs || []).forEach(h => {
      if (h.auto || h.mexido || habAuto(h) || h.atk || h.dano || h.margem || h.mult || h.passos || h.attr || h.attrAtk || h.troca || h.dadosArma || h.extra) return;
      const x = fontesH.find(f => f.t === h.t && norm(f.n) === norm(h.n)); if (!x) return;
      const lido = lerHabilidade(x.d); if (!Object.keys(lido).some(k => k !== 'pm')) return;
      Object.assign(h, { atk: lido.atk || 0, dano: lido.dano || '', passos: lido.passos || 0, attr: lido.attr || '', attrAtk: lido.attrAtk || '', troca: lido.troca || '', lim: !!lido.lim, dadosArma: lido.dadosArma || 0, margem: lido.margem || 0, mult: lido.mult || 0, extra: lido.extra || 0, pm: lido.pm || h.pm || 0, nota: 'lido do texto — confira' });
    }));
    if (!S.ataquesInit) { S.ataquesInit = true; if (!S.ataques.length && S.equip.armas.length) S.ataques = S.equip.armas.map(NOVO_ATAQUE); sincHabsAtaques(); salvar(); }
    m.innerHTML = `<h2>Ataques</h2>
      <div class="painel atk-novo">
        <p class="pequeno muted" style="margin:0 0 .6rem">Poderes e habilidades da ficha que mudam um golpe entram sozinhos em cada ataque em que servem (desarmado, corpo a corpo, à distância, duas mãos…). Tire com × o que não usar; os situacionais ficam como sugestão.</p>
        <div class="linha"><button class="btn" id="bNovoAtk">+ Novo ataque</button><div id="cAtkArma" style="flex:1;min-width:220px"></div><div id="cAtkMagia" style="flex:1;min-width:220px"></div></div>
        ${(() => { const an = armasNaturais().filter(x => !S.ataques.some(a => a.natural === x.n)); return an.length ? `<div class="sug-hab"><small>Armas naturais da sua raça:</small> ${an.map(x => `<button class="chip-add" data-natural="${esc(x.n)}" title="${esc(x.d.slice(0, 200))}">+ ${esc(x.n)} <span class="muted">${esc(x.dano)} ${esc(x.tipo)}</span></button>`).join('')}</div>` : ''; })()}</div>
      <div id="listaAtk"></div>`;
    const box = m.querySelector('#listaAtk');
    // magias criadas no modo antigo (resistência) passam a usar a conjuração completa
    S.ataques.forEach(a => { if (a.modo === 'resistencia' && spDe(a) && !a.dano && !a.pmBase && a.pmBase !== 0) Object.assign(a, { modo: 'magia', magia: spDe(a).n, apr: a.apr || {}, opcs: a.opcs || [] }); });
    S.ataques.forEach((a, i) => {
      const r = calcAtaque(a);
      const porResistencia = ehMagAtk(a);
      const div = document.createElement('div'); div.className = 'painel ataque';
      if (r.modo === 'magia') { div.classList.add('atk-mag', 'esc-' + escSlug(r.sp.esc || '')); div.innerHTML = atkMagiaHtml(a, r); box.appendChild(div); ligaAtkMagia(div, i, r); return; }
      div.innerHTML = `<div class="faixa"><input class="nomeatk" data-f="nome" value="${esc(a.nome)}"> <button class="x" data-rmatk title="remover ataque"><i class="ic i-x"></i></button></div>
        <div class="res-atk">${porResistencia ? `<span><small>Resistência</small><b>${esc(r.resistencia || '—')}</b></span><span><small>CD</small><b>${r.cd}</b></span><span><small>Dano / efeito</small><b>${esc(r.dano)}</b></span><span><small>Custo</small><b>${r.pm} PM</b></span><span><small>Alcance / área</small><b>${esc([r.alc, r.area].filter(Boolean).join(' · ') || '—')}</b></span>${r.sucesso ? `<span><small>No sucesso</small><b>${esc(r.sucesso)}</b></span>` : ''}` : `<span><small>Ataque</small><b>${sinal(r.atk)}</b></span><span><small>Dano</small><b>${esc(r.dano)}</b>${r.max ? `<small class="med">média ${String(r.media).replace('.', ',')} · ${r.min}–${r.max}</small>` : ''}</span><span><small>Crítico</small><b>${esc(r.crit)}</b>${r.critInfo && r.max ? `<small class="med">${String(r.critInfo.chance).replace('.', ',')}% de chance · ${esc(r.critInfo.dano)} · média ${String(r.critInfo.med).replace('.', ',')} · ${r.critInfo.min}–${r.critInfo.max}</small>` : ''}</span>${r.pm ? `<span><small>Custo no turno</small><b>${r.pm} PM</b></span>` : ''}${r.golpes > 1 ? `<span><small>Golpes no turno</small><b>${r.golpes}×</b><small class="med">média ${String(r.mediaTurno).replace('.', ',')} se todos acertarem</small></span>` : ''}<span><small>Tipo / alcance</small><b>${esc([r.tipo, r.alc].filter(x => x && x !== '—').join(' · ') || '—')}</b></span>`}</div>
        ${r.prof === false ? '<p class="pequeno fora">Sem proficiência com esta arma: –5 no ataque.</p>' : ''}
        ${r.detalhe.length ? `<p class="pequeno atk-det">${r.detalhe.map(esc).join(' · ')}</p>` : ''}
        ${r.golpes > 1 ? `<ol class="atk-seq" aria-label="Sequência do turno">${r.seq.map((g, k) => `<li class="${g.cond ? 'cond' : ''}"><b>${k + 1}º</b><span>${esc(g.rot)}</span><small>${sinal(r.atk)} · ${esc(r.dano)}${g.pm ? ` · ${g.pm} PM` : ''}${g.cond ? ' · se acertar' : ''}</small></li>`).join('')}</ol>` : ''}
        <div class="grade g4"><div><label>Modo</label><select data-f="modo"><option value="ataque" ${!porResistencia ? 'selected' : ''}>Ataque contra Defesa</option><option value="resistencia" ${porResistencia ? 'selected' : ''}>Resistência do alvo</option></select></div>
          ${porResistencia ? `
          <div><label>Resistência</label><select data-f="resistencia"><option value="">—</option>${['Fortitude', 'Reflexos', 'Vontade'].map(x => `<option ${a.resistencia === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div><label>+ CD</label><input type="number" data-f="bCd" value="${a.bCd || 0}"></div>
          <div><label>Custo base em PM</label><input type="number" min="0" data-f="pmBase" value="${a.pmBase ?? ''}"></div>
          <div><label>Esotérico usado<select data-f="esoterico"><option value="">—</option>${S.equip.itens.filter(it => it.ativo !== false && supCat('item', ITENS.find(x => x.n === it.n)) === 'esoterico').map(it => `<option ${a.esoterico === it.n ? 'selected' : ''}>${esc(it.n)}</option>`).join('')}</select></label></div>
          <div><label>Dano ou efeito</label><input data-f="dano" value="${esc(a.dano)}" placeholder="5d6 ácido"></div>
          <div><label>Alcance</label><input data-f="alc" value="${esc(a.alc)}" placeholder="médio"></div>
          <div><label>Área ou alvo</label><input data-f="area" value="${esc(a.area || '')}" placeholder="nuvem com 6m de raio"></div>
          <div><label>Efeito no sucesso</label><input data-f="sucesso" value="${esc(a.sucesso || '')}" placeholder="metade do dano"></div>` : `
          <div><label>Arma ${a.arma ? info('arma', a.arma) : ''}</label><div data-cb="arma"></div></div>
          <div><label>Perícia de ataque</label><select data-f="pericia">${['Luta', 'Pontaria', ...SKILL_NAMES.filter(k => !['Luta', 'Pontaria'].includes(k))].map(k => `<option ${a.pericia === k ? 'selected' : ''}>${k}</option>`).join('')}<option value="" ${!a.pericia ? 'selected' : ''}>(nenhuma)</option></select></div>
          <div><label>Atributo no dano</label><select data-f="attrDano"><option value="">nenhum</option>${ATTR_IDS.map(x => `<option ${a.attrDano === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div class="grade g2"><div><label>+ Ataque</label><input type="number" data-f="bAtk" value="${a.bAtk || 0}"></div><div><label>+ Dano</label><input type="number" data-f="bDano" value="${a.bDano || 0}"></div></div>
          <div><label>Dano base</label><input data-f="dano" value="${esc(a.dano)}" placeholder="${esc((r.w || {}).dano || 'ex.: 1d8')}"></div>
          <div><label>Crítico</label><input data-f="crit" value="${esc(a.crit)}" placeholder="${esc((r.w || {}).crit || 'ex.: 19/x3')}"></div>
          <div><label>Tipo de dano</label><input data-f="tipo" value="${esc(a.tipo)}" placeholder="${esc((r.w || {}).tipo || 'corte, impacto…')}"></div>
          <div><label>Alcance</label><input data-f="alc" value="${esc(a.alc)}" placeholder="${esc((r.w || {}).alc || '—')}"></div>`}
        </div>
        ${porResistencia ? '' : `<h4 class="atk-h4">Habilidades no golpe</h4>
        ${(a.habs || []).length ? `<div class="hab-atk-lista">${(a.habs || []).map((h, j) => { const e = r.efs[j]; const nome = `${h.ref ? defLink(h.ref[0], h.ref[1], h.n) : esc(h.n)}`;
          const fx = [e.atk ? ['Ataque', sinal(e.atk)] : null, e.base ? ['Dano base', e.base] : null, e.dano && String(e.dano) !== '0' ? ['Dano', /d/.test(e.dano) ? '+' + e.dano : sinal(+e.dano)] : null, e.dadosArma ? ['Dados', '+' + e.dadosArma + ' da arma'] : null, e.passos ? ['Passos', sinal(e.passos)] : null, e.attr ? [e.attr + ' no dano', sinal(e.attrV)] : null, e.attrAtk ? [e.attrAtk + ' no ataque', sinal(e.attrAtkV)] : null, e.attrDano ? ['Atributo', e.attrDano] : null, e.margem ? ['Margem', sinal(e.margem)] : null, e.mult ? ['Crítico', sinal(e.mult)] : null, e.extra ? ['Golpes', '+' + e.extra] : null, e.cadeia ? ['Encadeia', '+' + e.cadeia] : null, e.pm ? ['PM', e.pm] : null].filter(Boolean);
          const fxHtml = fx.length ? fx.map(([k, v]) => `<span class="fx"><small>${esc(k)}</small>${esc(v)}</span>`).join('') : '<span class="fx vazio">sem efeito numérico — use “editar” para definir</span>';
          if (e.auto) return `<div class="hab-atk auto"><div class="ha-top"><span class="ha-nm">${nome}</span><span class="tag">${esc(h.t || '')}</span><span class="tag ok" title="Calculado pelo nível e pelo texto da habilidade">auto</span><span class="ha-acoes">${e.max ? `<select data-h="${j}" data-hx title="Intensidade">${Array.from({ length: e.max + 1 }, (_, x) => `<option value="${x}" ${x === e.x ? 'selected' : ''}>${habAuto(h).rot === 'golpes' ? (x ? '+' + x + ' golpe' + (x > 1 ? 's' : '') : 'nenhum') : x ? '+' + x * (habAuto(h).passoPm || 1) + ' PM' : 'básico'}</option>`).join('')}</select>` : ''}${e.modos ? `<select data-h="${j}" data-hmodo>${e.modos.map(md => `<option ${(h.modo || 'dano') === md ? 'selected' : ''}>${md}</option>`).join('')}</select>` : ''}<button class="lnk pequeno" data-hman="${j}">editar</button><button class="x" data-rmh="${j}" aria-label="Remover"><i class="ic i-x"></i></button></span></div>
            <div class="ha-fx">${fxHtml}</div>${e.nota ? `<p class="ha-nota">${esc(e.nota)}</p>` : ''}${e.gp ? gpEditor(h, j) : ''}</div>`;
          const aberto = !fx.length || h.editando;
          return `<div class="hab-atk"><div class="ha-top"><span class="ha-nm">${nome}</span><span class="tag">${esc(h.t || '')}</span><span class="ha-acoes">${habAuto(h) ? `<button class="lnk pequeno" data-hauto="${j}">usar automático</button>` : ''}<button class="lnk pequeno" data-hed="${j}">${aberto ? 'fechar' : 'editar'}</button><button class="x" data-rmh="${j}" aria-label="Remover"><i class="ic i-x"></i></button></span></div>
            <div class="ha-fx">${fxHtml}</div>${h.nota ? `<p class="ha-nota">${esc(h.nota)}</p>` : ''}
            ${aberto ? `<div class="ha-edit">
              <label>Ataque<input type="number" class="no-step" data-h="${j}" data-hf="atk" value="${h.atk || ''}" placeholder="0"></label>
              <label>Dano extra<input data-h="${j}" data-hf="dano" value="${esc(h.dano || '')}" placeholder="1d6 ou 2"></label>
              <label title="+1 = dano da arma um passo acima">Passos<input type="number" class="no-step" data-h="${j}" data-hf="passos" value="${h.passos || ''}" placeholder="0"></label>
              <label>Atributo no dano<select data-h="${j}" data-hf="attr"><option value="">—</option>${ATTR_IDS.map(x => `<option ${h.attr === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
              <label title="+1 = ameaça 1 número abaixo">Margem<input type="number" class="no-step" data-h="${j}" data-hf="margem" value="${h.margem || ''}" placeholder="0"></label>
              <label>Mult. crítico<input type="number" class="no-step" data-h="${j}" data-hf="mult" value="${h.mult || ''}" placeholder="0"></label>
              <label title="Ataques extras que a habilidade dá no turno">Golpes extras<input type="number" class="no-step" min="0" data-h="${j}" data-hf="extra" value="${h.extra || ''}" placeholder="0"></label>
              <label>PM<input type="number" class="no-step" min="0" data-h="${j}" data-hf="pm" value="${h.pm || ''}" placeholder="0"></label>
              <label class="ha-nota-in">Nota<input data-h="${j}" data-hf="nota" value="${esc(h.nota || '')}" placeholder="condição, duração…"></label>
            </div>` : ''}</div>`; }).join('')}</div>` : '<p class="pequeno muted">Nenhuma habilidade aplicada. Adicione abaixo — o resultado e a sequência de golpes mudam na hora.</p>'}
        ${(() => { const ja = new Set((a.habs || []).map(h => h.t + h.n)); const sug = sugestoesHab().filter(x => !ja.has(x.t + x.n)); return sug.length ? `<div class="sug-hab"><small title="As habilidades da ficha que mudam este golpe entram sozinhas. Aqui ficam as situacionais e as que você tirou.">Situacionais ou tiradas deste golpe:</small> ${sug.map((x, k) => `<button class="chip-add" data-sug="${k}" title="${esc((x.d || '').slice(0, 200))}">+ ${esc(x.n)}</button>`).join('')} ${sug.length > 1 ? '<button class="lnk pequeno" data-sugtodas>adicionar todas</button>' : ''}</div>` : ''; })()}
        <div data-cb="hab" style="margin-top:.4rem"></div>`}
        <div style="margin-top:.5rem"><label>Notas</label><input data-f="nota" value="${esc(a.nota)}" placeholder="efeitos especiais, condições, munição…"></div>`;
      box.appendChild(div);
      const upd = (k, v) => set(() => { S.ataques[i][k] = v; });
      div.querySelectorAll('[data-f]').forEach(el => el.onchange = () => upd(el.dataset.f, el.type === 'number' && el.dataset.f !== 'pmBase' ? (+el.value || 0) : el.value));
      div.querySelector('[data-rmatk]').onclick = () => set(() => { S.ataques.splice(i, 1); });
      div.querySelectorAll('[data-hf]').forEach(el => el.onchange = () => set(() => { const h = S.ataques[i].habs[+el.dataset.h]; h[el.dataset.hf] = el.type === 'number' ? (+el.value || 0) : el.value; h.auto = false; h.mexido = true; }));
      div.querySelectorAll('[data-hx]').forEach(el => el.onchange = () => set(() => { S.ataques[i].habs[+el.dataset.h].x = +el.value; }));
      div.querySelectorAll('[data-gp]').forEach(el => el.onchange = () => set(() => { const h = S.ataques[i].habs[+el.dataset.gp], k = el.dataset.gpk; h.gp = h.gp || {}; h.gp[k] = el.type === 'checkbox' ? (el.checked ? 1 : 0) : el.type === 'number' || el.tagName === 'SELECT' && k !== 'elem' ? +el.value : el.value; }));
      div.querySelectorAll('[data-gpdet]').forEach(d => d.ontoggle = () => { const h = S.ataques[i].habs[+d.dataset.gpdet]; if (h) h.gpAberto = d.open; });
      div.querySelectorAll('[data-hmodo]').forEach(el => el.onchange = () => set(() => { S.ataques[i].habs[+el.dataset.h].modo = el.value; }));
      div.querySelectorAll('[data-hauto]').forEach(b => b.onclick = () => set(() => { const h = S.ataques[i].habs[+b.dataset.hauto]; h.auto = true; delete h.x; }));
      div.querySelectorAll('[data-hed]').forEach(b => b.onclick = () => set(() => { const h = S.ataques[i].habs[+b.dataset.hed]; h.editando = !h.editando; }));
      div.querySelectorAll('[data-hman]').forEach(b => b.onclick = () => set(() => { const j = +b.dataset.hman, h = S.ataques[i].habs[j], e = r.efs[j]; Object.assign(h, { auto: false, editando: true, atk: e.atk, dano: e.base ? '' : String(e.dano || ''), passos: e.passos, attr: e.attr || '', margem: e.margem, mult: e.mult, pm: e.pm, extra: e.extra + e.cadeia, dadosArma: e.dadosArma }); }));
      div.querySelectorAll('[data-rmh]').forEach(b => b.onclick = () => set(() => { const a = S.ataques[i], h = a.habs[+b.dataset.rmh]; if (h) { a.fora = a.fora || []; if (!a.fora.includes(norm(h.n))) a.fora.push(norm(h.n)); } a.habs.splice(+b.dataset.rmh, 1); }));
      const cbArma = div.querySelector('[data-cb="arma"]'); if (cbArma) combo(cbArma, {
        placeholder: a.arma || 'Arma…', valor: '',
        itens: q => [...S.equip.armas.map(n => ({ n, inv: true })), ...ARMAS.filter(w => on(w.src)).map(w => ({ n: w.n }))].filter((x, k, arr) => arr.findIndex(y => y.n === x.n) === k && filtro(q, x.n)).map(x => { const w = ARMAS.find(y => y.n === x.n) || {}; return { n: x.n, ref: ['arma', x.n], html: `<div class="nm">${esc(x.n)} ${x.inv ? '<span class="tag ok">inventário</span>' : ''}</div><div class="ds">${esc([w.dano, w.crit, w.tipo].filter(Boolean).join(' · '))}</div>` }; }),
        livre: t => t,
        aoEscolher: v => set(() => { const w = ARMAS.find(x => x.n === v); const o = S.ataques[i]; o.arma = w ? v : ''; if (!w) o.nome = v; else if (!o.nome || o.nome === 'Novo ataque' || ARMAS.some(x => x.n === o.nome)) o.nome = v; if (w) { const d = /Distância/.test(w.cat); o.pericia = d ? 'Pontaria' : 'Luta'; o.attrDano = d ? '' : 'FOR'; } })
      });
      const cbHab = div.querySelector('[data-cb="hab"]'); if (cbHab) combo(cbHab, {
        placeholder: '+ Adicionar habilidade da ficha a este ataque…',
        itens: q => fontesHabilidade().filter(x => filtro(q, x.n, x.t, x.d)).map(x => ({ n: x.n, valor: x, ref: x.ref, html: `<div class="nm">${esc(x.n)} <span class="tag">${esc(x.t)}</span></div><div class="ds">${esc((x.d || '').slice(0, 140))}</div>` })),
        livre: t => ({ n: t, t: 'Manual' }),
        aoEscolher: x => set(() => addHab(i, x))
      });
      const ja = new Set((a.habs || []).map(h => h.t + h.n)), sug = sugestoesHab().filter(x => !ja.has(x.t + x.n));
      div.querySelectorAll('[data-sug]').forEach(b => b.onclick = () => set(() => addHab(i, sug[+b.dataset.sug])));
      const bt = div.querySelector('[data-sugtodas]'); if (bt) bt.onclick = () => set(() => sug.forEach(x => addHab(i, x)));
    });
    function addHab(i, x) { const a = S.ataques[i]; a.fora = (a.fora || []).filter(n => n !== norm(x.n)); addHabEm(a, x); }
    m.querySelector('#bNovoAtk').onclick = () => set(() => { S.ataques.push(NOVO_ATAQUE('')); });
    m.querySelectorAll('[data-natural]').forEach(b => b.onclick = () => set(() => { const x = armasNaturais().find(y => y.n === b.dataset.natural); if (!x) return; S.ataques.push(Object.assign(NOVO_ATAQUE(''), { nome: x.n, natural: x.n, dano: x.dano, crit: x.crit, tipo: x.tipo, pericia: 'Luta', attrDano: 'FOR', nota: x.extra ? 'arma natural · com outra arma, 1 PM para um ataque extra com ela (1×/rodada)' : 'arma natural' })); }));
    combo(m.querySelector('#cAtkArma'), {
      placeholder: 'ou criar ataque a partir de uma arma…',
      itens: q => [...new Set([...S.equip.armas, ...ARMAS.filter(w => on(w.src)).map(w => w.n)])].filter(n => filtro(q, n)).map(n => ({ n, ref: ['arma', n], html: `<div class="nm">${esc(n)} ${S.equip.armas.includes(n) ? '<span class="tag ok">inventário</span>' : ''}</div>` })),
      aoEscolher: v => set(() => { S.ataques.push(NOVO_ATAQUE(v)); })
    });
    combo(m.querySelector('#cAtkMagia'), {
      placeholder: 'ou conjurar uma magia…',
      itens: q => todasMagias().filter(({ sp }) => filtro(q, sp.n, sp.res, sp.resumo)).map(({ sp, origem, fonte }) => ({ n: sp.n, ref: ['magia', sp.n], html: `<div class="nm">${esc(sp.n)} <span class="tag">${esc(sp.res || 'sem resistência')}</span>${origem !== 'Classe' ? ` <span class="tag">${esc(origem)}${fonte ? ': ' + esc(fonte) : ''}</span>` : ''}</div><div class="ds">${esc(sp.resumo || '')}</div>` })),
      aoEscolher: v => set(() => { const a = NOVO_ATAQUE(''); const sp = SPELLS.find(x => x.n === v); Object.assign(a, sp ? { modo: 'magia', nome: v, magia: v, apr: {}, opcs: [] } : { modo: 'resistencia', nome: v, pmBase: '' }); S.ataques.push(a); })
    });
  }

  // ------------------------------------------------------------------ opções & ajustes
  function rOpcoes(m) {
    const c = classe(), f = faixa();
    const opcs = X.opcionais.filter(o => on(o.src) && !['fundamentalista', 'abencoada', 'superacao'].includes(o.id));
    const complGer = X.complicacoes.gerais, complCls = X.complicacoes.classe;
    const complSel = S.complicacoes.filter(Boolean);
    const objs = X.objetivos.filter(o => X.objetivosMec[o.n]);
    m.innerHTML = `<h2>Opções & Ajustes</h2>
      <div class="painel"><div class="faixa">Regras opcionais</div>
        <div class="grade g2">${opcs.map(o => `<label class="chk opcao"><input type="checkbox" data-opc="${o.id}" ${opc(o.id) ? 'checked' : ''}> <b>${esc(o.n)}</b> ${fonteTag(o.src, o.p)} ${info('opcional', o.id)}<div class="pequeno muted">${esc(o.d)}</div></label>`).join('')}</div>
        <p class="pequeno muted">Regras opcionais dependem de aprovação do mestre. Elas são aplicadas automaticamente quando ligadas.</p></div>
      ${opc('idades') ? `<div class="painel"><div class="faixa">Faixa etária ${info('faixa', f.n)}</div>
        <div class="cartoes">${X.faixas.map(x => `<button class="cartao ${S.idade === x.n ? 'sel' : ''}" data-idade="${esc(x.n)}">${info('faixa', x.n)}<div class="t">${esc(x.n)}</div><div class="s">${esc(x.idade)} anos</div></button>`).join('')}</div>
        <ul class="pequeno">${Object.entries(f.attr).map(([a, v]) => `<li>${a} ${sinal(v)}</li>`).join('')}${f.efeitos.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
        <p class="pequeno muted">${esc(X.idadeRacas.nota)}</p>
        ${f.compl ? `<h4>Complicações de idade (${S.complIdade.filter(Boolean).length}/${f.compl}${f.complOpc ? ', opcional' : ''})</h4><div id="cIdade"></div>
          <div class="linha" style="margin-top:.4rem">${S.complIdade.filter(Boolean).map((n, i) => `<span class="escolhido mini"><span class="nm">${defLink('complicacao', n)}</span> <button class="x" data-rmid="${i}"><i class="ic i-x"></i></button></span>`).join('')}</div>` : ''}
        ${f.niveisExtras ? `<p class="pequeno"><b>Níveis extras:</b> ${f.niveisExtras} — ajuste o nível do personagem na aba Personagem, combinando com o mestre.</p>` : ''}
      </div>` : ''}
      ${opc('complicacoes') ? `<div class="painel"><div class="faixa">Complicação ${info('opcional', 'complicacoes')}</div>
        <p class="pequeno">Escolha <b>uma</b> complicação e receba um poder geral extra (aba Poderes, 1º nível). Complicações marcadas † não podem ser escolhidas por quem não usa o recurso afetado.</p>
        <div id="cCompl"></div>
        <div class="linha" style="margin-top:.4rem">${complSel.map((n, i) => { const k = [...complGer, ...complCls].find(x => x.n === n) || {}; const fora = (k.c && (!c || k.c !== c.n)) || i > 0; return `<span class="escolhido mini ${fora ? 'invalido' : ''}"><span class="nm">${defLink('complicacao', n)}</span>${fora ? ' <span class="tag fora"><i class="ic i-av"></i></span>' : ''} <button class="x" data-rmc="${i}"><i class="ic i-x"></i></button></span>`; }).join('')}</div>
      </div>` : ''}
      ${opc('objetivos') ? `<div class="painel"><div class="faixa">Objetivo heroico ${info('opcional', 'objetivos')}</div>
        <div class="grade g2"><div><label>Tipo</label><select id="fObj"><option value="">—</option>${objs.map(o => `<option ${S.objetivo.tipo === o.n ? 'selected' : ''}>${esc(o.n)}</option>`).join('')}</select></div>
        <div><label>Descrição do objetivo</label><input id="fObjAlvo" value="${esc(S.objetivo.alvo)}" placeholder="ex.: escalar o Monte do Dragão Adormecido"></div></div>
        ${S.objetivo.tipo && X.objetivosMec[S.objetivo.tipo] ? `<p class="pequeno"><b>Benefício:</b> ${esc(X.objetivosMec[S.objetivo.tipo][0])} · <b>Penalidade:</b> ${esc(X.objetivosMec[S.objetivo.tipo][1])} · <b>Conclusão:</b> ${esc(X.objetivosMec[S.objetivo.tipo][2])}</p>` : ''}
      </div>` : ''}
      ${opc('papeis') ? `<div class="painel"><div class="faixa">Papel no grupo ${info('opcional', 'papeis')}</div>
        <select id="fPapel"><option value="">—</option>${X.papeis.filter(p => p.n !== 'Introdução').map(p => `<option ${S.papel === p.n ? 'selected' : ''}>${esc(p.n)}</option>`).join('')}</select>
        ${S.papel ? `<p class="pequeno">${esc((X.papeis.find(p => p.n === S.papel) || {}).d || '')}</p>` : ''}</div>` : ''}
      ${opc('dominios') ? htmlDominio() : ''}
      ${opc('culinaria') ? htmlCulinaria() : ''}
      <div class="painel"><div class="faixa">Ajustes manuais <i class="ic i-av"></i></div>
        <p class="pequeno muted">Somados aos valores calculados. Use para itens, magias ativas, decisões do mestre ou conteúdo que o builder não calcula. Ficam sinalizados como fora das regras.</p>
        <div class="grade g4">${[['pv', 'PV'], ['pm', 'PM'], ['def', 'Defesa'], ['desl', 'Deslocamento (m)']].map(([k, n]) => `<div><label>${n}</label><input type="number" data-aj="${k}" value="${ajuste(k) || ''}" placeholder="0"></div>`).join('')}</div>
        <p class="pequeno">Ajustes de atributo: aba Atributos · ajustes de perícia: aba Perícias.</p></div>
      <div class="painel"><div class="faixa">Habilidades e poderes personalizados</div>
        <p class="pequeno muted">Para habilidades de classe do livro básico, poderes de itens, bênçãos, maldições, recompensas… Aparecem na ficha e podem ser usados nos ataques.</p>
        ${S.extras.map((x, i) => `<div class="linha extra"><input data-exn="${i}" value="${esc(x.n)}" placeholder="Nome" style="max-width:220px"><input data-exd="${i}" value="${esc(x.d)}" placeholder="Efeito / descrição"><input data-exp="${i}" value="${esc(x.pm || '')}" placeholder="PM" style="max-width:4.5rem"><button class="x" data-rmex="${i}"><i class="ic i-x"></i></button></div>`).join('')}
        <button class="btn mini" id="bAddEx">+ Adicionar habilidade</button></div>`;
    m.querySelectorAll('[data-opc]').forEach(cb => cb.onchange = () => set(() => { S.opc[cb.dataset.opc] = cb.checked; }));
    m.querySelectorAll('[data-idade]').forEach(b => b.onclick = () => set(() => { S.idade = b.dataset.idade; S.complIdade = S.complIdade.slice(0, (faixa().compl || 0)); }));
    const ci = m.querySelector('#cIdade');
    if (ci) combo(ci, { placeholder: 'Buscar complicação de idade…', itens: q => X.complicacoes.idade.filter(k => filtro(q, k.n, k.d)).map(k => ({ n: k.n, ref: ['complicacao', k.n], bloq: S.complIdade.includes(k.n) || S.complIdade.filter(Boolean).length >= f.compl, html: `<div class="nm">${esc(k.n)}</div><div class="ds">${esc(k.d.slice(0, 140))}</div>` })), aoEscolher: v => set(() => { if (!S.complIdade.includes(v)) S.complIdade.push(v); }) });
    m.querySelectorAll('[data-rmid]').forEach(b => b.onclick = () => set(() => { S.complIdade.splice(+b.dataset.rmid, 1); }));
    const cc = m.querySelector('#cCompl');
    if (cc) combo(cc, { placeholder: 'Buscar complicação (gerais e de classe)…', itens: q => [...complGer.map(k => ({ ...k, g: 'Geral' })), ...complCls.map(k => ({ ...k, g: k.c }))].filter(k => filtro(q, k.n, k.d, k.g)).map(k => { const motivo = k.c && (!c || k.c !== c.n) ? `apenas ${k.c}` : complSel.length ? 'apenas uma complicação' : ''; return { n: k.n, ref: ['complicacao', k.n], bloq: !!motivo, html: `<div class="nm">${esc(k.n)} <span class="tag">${esc(k.g)}</span></div>${motivo ? `<div class="req">${esc(motivo)}</div>` : ''}<div class="ds">${esc(k.d.slice(0, 140))}</div>` }; }), aoEscolher: v => set(() => { if (!S.complicacoes.includes(v)) S.complicacoes.push(v); }) });
    m.querySelectorAll('[data-rmc]').forEach(b => b.onclick = () => set(() => { S.complicacoes.splice(+b.dataset.rmc, 1); }));
    const fo = m.querySelector('#fObj'); if (fo) fo.onchange = () => set(() => { S.objetivo.tipo = fo.value; });
    const fa = m.querySelector('#fObjAlvo'); if (fa) fa.onchange = () => set(() => { S.objetivo.alvo = fa.value; });
    const fpp = m.querySelector('#fPapel'); if (fpp) fpp.onchange = () => set(() => { S.papel = fpp.value; });
    m.querySelectorAll('[data-aj]').forEach(i => i.onchange = () => set(() => { S.ajustes[i.dataset.aj] = parseInt(i.value, 10) || 0; }));
    m.querySelectorAll('[data-exn]').forEach(i => i.onchange = () => set(() => { S.extras[+i.dataset.exn].n = i.value; }));
    m.querySelectorAll('[data-exd]').forEach(i => i.onchange = () => set(() => { S.extras[+i.dataset.exd].d = i.value; }));
    m.querySelectorAll('[data-exp]').forEach(i => i.onchange = () => set(() => { S.extras[+i.dataset.exp].pm = i.value; }));
    m.querySelectorAll('[data-rmex]').forEach(b => b.onclick = () => set(() => { S.extras.splice(+b.dataset.rmex, 1); }));
    m.querySelector('#bAddEx').onclick = () => set(() => { S.extras.push({ n: '', d: '', pm: '' }); });
    if (opc('dominios')) ligaDominio(m);
    if (opc('culinaria')) ligaCulinaria(m);
  }

  // ------------------------------------------------------------------ domínio e culinária (Heróis de Arton, cap. 4)
  const TERRENOS = { Colinas: [5, 5], Deserto: [4, 6], Floresta: [4, 6], Montanha: [3, 7], 'Pântano': [3, 7], 'Planície': [6, 4], 'Subterrâneo': [2, 8] };
  const CORTES = { Inexistente: 'manutenção 0 LO · –2 em ações de domínio', Pobre: 'manutenção 1 LO', Comum: 'manutenção 3 LO · 1 conselheiro', Rica: 'manutenção 5 LO · 3 conselheiros · +1 ação' };
  const POPULAR = { Adorado: '+2', Popular: '+1', Tolerado: '0', Impopular: '–2', Odiado: '–5' };
  const CONS = () => C4.dominios.construcoes;
  function consMotivo(k, lista) {
    const d = S.dominio, out = [];
    if (k.req && !lista.includes(k.req)) out.push('exige ' + k.req);
    if (d.mistico && !['Misticismo', 'Religião'].includes(k.cat)) out.push('domínio místico: só Misticismo/Religião');
    if (/apenas florestas/.test(k.b) && d.terreno !== 'Floresta') out.push('apenas florestas');
    if (/apenas montanhas/.test(k.b) && !['Montanha', 'Subterrâneo'].includes(d.terreno)) out.push('apenas montanhas e subterrâneos');
    if (/apenas pântanos/.test(k.b) && d.terreno !== 'Pântano') out.push('apenas pântanos');
    return out.join('; ');
  }
  function fortificacao() { const l = S.dominio.construcoes; return (l.includes('Forte') ? (l.includes('Castelo') ? 5 : 2) : 0) + (l.includes('Paliçada') ? (l.includes('Muralha') ? 5 : 2) : 0); }
  function htmlDominio() {
    const d = S.dominio, max = 3 * (+d.nivel || 1), t = TERRENOS[d.terreno];
    return `<div class="painel"><div class="faixa">Domínio ${info('regra', 'dominios|Construções')}</div>
      <div class="grade g4">
        <div><label>Nome do domínio</label><input id="dNome" value="${esc(d.nome)}" placeholder="ex.: Baronato de Vale Cinzento"></div>
        <div><label>Nível</label><select id="dNivel">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option ${+d.nivel === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div><label>Terreno</label><select id="dTerreno"><option value="">—</option>${Object.keys(TERRENOS).map(n => `<option ${d.terreno === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div><label>Corte</label><select id="dCorte">${Object.keys(CORTES).map(n => `<option ${d.corte === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div><label>Popularidade</label><select id="dPop" ${d.mistico ? 'disabled' : ''}>${Object.keys(POPULAR).map(n => `<option ${d.popularidade === n ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div style="grid-column:span 3"><label class="chk"><input type="checkbox" id="dMist" ${d.mistico ? 'checked' : ''}> Domínio místico (exige a habilidade Magias; PM extra = nível², sem impostos nem popularidade)</label></div>
      </div>
      <p class="pequeno">${t ? `Terreno: nível máximo ${t[0]}, potencial mágico ${t[1]}${+d.nivel > t[0] ? ' <span class="tag fora"><i class="ic i-av"></i> nível acima do máximo do terreno</span>' : ''} · ` : ''}Corte: ${esc(CORTES[d.corte] || '')} · Fortificação ${fortificacao()} · Construções ${d.construcoes.length}/${max}</p>
      <div id="cCons"></div>
      <div class="linha" style="margin-top:.4rem">${d.construcoes.map((n, i) => { const k = CONS().find(x => x.n === n) || {}; const mt = consMotivo(k, d.construcoes); return `<span class="escolhido mini ${mt ? 'invalido' : ''}"><span class="nm">${defLink('construcao', n)}</span> <span class="muted pequeno">${esc(k.b || '')}</span>${mt ? ` <span class="tag fora" title="${esc(mt)}"><i class="ic i-av"></i></span>` : ''} <button class="x" data-rmcons="${i}"><i class="ic i-x"></i></button></span>`; }).join('')}</div>
      <p class="pequeno muted">Bônus numéricos de construções (PM, PV, perícias) entram automaticamente na ficha. Os demais aparecem na lista de habilidades.</p></div>`;
  }
  function ligaDominio(m) {
    const d = S.dominio, ch = (id, fn) => { const e = m.querySelector(id); if (e) e.onchange = () => set(() => fn(e)); };
    ch('#dNome', e => { d.nome = e.value; }); ch('#dNivel', e => { d.nivel = +e.value; }); ch('#dTerreno', e => { d.terreno = e.value; });
    ch('#dCorte', e => { d.corte = e.value; }); ch('#dPop', e => { d.popularidade = e.value; }); ch('#dMist', e => { d.mistico = e.checked; });
    combo(m.querySelector('#cCons'), { placeholder: 'Adicionar construção (nome, benefício, perícia)…',
      itens: q => CONS().filter(k => !d.construcoes.includes(k.n) && filtro(q, k.n, k.b, k.cat)).map(k => { const mt = consMotivo(k, d.construcoes) || (d.construcoes.length >= 3 * d.nivel ? 'limite de construções do nível' : ''); return { n: k.n, ref: ['construcao', k.n], bloq: !!mt, html: `<div class="nm">${esc(k.n)} <span class="tag">${esc(k.cat)}</span> <span class="muted pequeno">${k.custo} LO</span></div><div class="ds">${esc(k.b)}</div>${mt ? `<div class="req">${esc(mt)}</div>` : ''}` }; }),
      aoEscolher: v => set(() => { d.construcoes.push(v); }) });
    m.querySelectorAll('[data-rmcons]').forEach(b => b.onclick = () => set(() => { d.construcoes.splice(+b.dataset.rmcons, 1); }));
  }
  function htmlCulinaria() {
    const cu = S.culinaria, pr = C4.culinaria.pratos, tr = periciasTreinadas().has('Ofício'), lim = tr ? 1 + atributos().INT : 0;
    return `<div class="painel"><div class="faixa">Culinária avançada ${info('regra', 'culinaria|Pratos especiais')}</div>
      <p class="pequeno">Receitas conhecidas: ${cu.receitas.length}${tr ? ` / ${lim} (1 + Int, por ser treinado em Ofício)` : ' — treine Ofício (cozinheiro) para aprender 1 + Int receitas'}.</p>
      <div id="cRec"></div>
      <div class="linha" style="margin-top:.4rem">${cu.receitas.map((n, i) => `<span class="escolhido mini"><span class="nm">${defLink('prato', n)}</span> <button class="x" data-rmrec="${i}"><i class="ic i-x"></i></button></span>`).join('')}</div>
      <div style="margin-top:.6rem"><label>Prato especial de hoje</label><select id="cuPrato"><option value="">—</option>${pr.map(x => `<option ${cu.prato === x.n ? 'selected' : ''} value="${esc(x.n)}">${esc(x.n)} — ${esc(x.b)}</option>`).join('')}</select></div></div>`;
  }
  function ligaCulinaria(m) {
    const cu = S.culinaria;
    combo(m.querySelector('#cRec'), { placeholder: 'Aprender receita…', itens: q => C4.culinaria.pratos.filter(x => !cu.receitas.includes(x.n) && filtro(q, x.n, x.b, x.ing)).map(x => ({ n: x.n, ref: ['prato', x.n], html: `<div class="nm">${esc(x.n)} <span class="muted pequeno">CD ${x.cd}</span></div><div class="ds">${esc(x.b)} · ${esc(x.ing)}</div>` })), aoEscolher: v => set(() => { cu.receitas.push(v); }) });
    m.querySelectorAll('[data-rmrec]').forEach(b => b.onclick = () => set(() => { cu.receitas.splice(+b.dataset.rmrec, 1); }));
    const sp = m.querySelector('#cuPrato'); sp.onchange = () => set(() => { cu.prato = sp.value; });
  }

  // ------------------------------------------------------------------ 10. ficha + validação
  function avisos() {
    // tipos: 'erro' = viola regra · 'fora' = ajuste/decisão manual fora das regras · '' = pendente · 'ok'
    const out = [], c = classe(), r = raca();
    if (!r) out.push(['', 'Escolha uma raça.']);
    if (!S.origem && !faixa().semOrigem) out.push(['', 'Escolha uma origem.']);
    if (!c) out.push(['', 'Escolha uma classe.']);
    if (r && freeRaca(r) && S.racaLivre.filter(Boolean).length < freeRaca(r).n) out.push(['', `Distribua os bônus de atributo da raça (${freeRaca(r).n}).`]);
    if (r && r.opcoes) r.opcoes.filter(g => !g.opcional && (S.racaOpc[g.k] || []).filter(Boolean).length < g.n).forEach(g => out.push(['', `Escolha ${g.t.toLowerCase()} da raça (${g.n}).`]));
    if (r && opc('racasAbertas') && r.attr) { const u = Object.keys(r.attr).map(a => S.racaAberta[a] || a); if (new Set(u).size < u.length) out.push(['erro', 'Raças Abertas: dois modificadores no mesmo atributo.']); }
    if (r && r.duende) { const d = S.duende; if (!d.nat || !d.tam || d.dons.filter(Boolean).length < 2 || d.presentes.length < 3) out.push(['', 'Complete os 5 passos do duende.']); }
    if (S.attrModo === 'pontos') { const g = pontosGastos(), P = pool(); if (g !== P) out.push([g > P ? 'erro' : '', `Pontos de atributo: ${g}/${P}.`]); if (ATTR_IDS.some(a => S.base[a] < -1 || S.base[a] > 4)) out.push(['erro', 'Compra de pontos: atributos devem ficar entre –1 e 4.']); }
    if (S.attrModo === 'khalmyr' && !khalmyrOk()) out.push(['erro', 'Método Khalmyr: use exatamente 3, 3, 2, 1, 0 e –1.']);
    if (S.attrModo === 'manual') out.push(['fora', 'Atributos com valores livres (sem checagem de regra).']);
    if (S.attrModo === 'rolagem' && ATTR_IDS.some(a => S.rol[a] < 3 || S.rol[a] > (S.rolMetodo === 'nimb' ? 20 : S.rolMetodo === 'valkaria' ? 50 : 18))) out.push(['erro', 'Valores rolados fora do possível para o método.']);
    if (c && c.devoto && !S.divindade) out.push(['erro', `${c.n} precisa de uma divindade.`]);
    if (S.divindade) { const mt = devotoMotivo(S.divindade); if (mt) out.push(['erro', mt]); }
    if (S.fundamentalista && !S.divindade) out.push(['erro', 'Fundamentalista sem divindade.']);
    if (armasForaDogma().length) out.push(['fora', `Fundamentalista de ${S.divindade} usando armas fora do dogma (${armasForaDogma().join(', ')}); só a arma preferida (${armaPreferida(S.divindade)}).`]);
    if (c) { const v = vagasPericias(); [['classe', v.classe, 'de classe'], ['int', v.int, 'por Inteligência'], ['raca', v.raca, 'raciais']].forEach(([k, n, t]) => { const q = (S.per[k] || []).filter(Boolean).length; if (q > n) out.push(['erro', `Perícias ${t}: ${q}/${n}.`]); else if (q < n) out.push(['', `Faltam perícias ${t} (${q}/${n}).`]); }); if (c.fixed.some((f, i) => Array.isArray(f) && !S.per.fixo[i])) out.push(['', 'Escolha a perícia fixa da classe.']); }
    if ((S.per.extra || []).length) out.push(['fora', `Treino extra manual: ${S.per.extra.join(', ')}.`]);
    if (c && slotsPendentes()) out.push(['', `${slotsPendentes() === 1 ? '1 poder' : slotsPendentes() + ' poderes'} a escolher até o nível ${S.nivel}.`]);
    const sd = slotsDefinidos();
    slotsAtivos().forEach(s => {
      const p = poderDoSlot(s); if (!p) return;
      const sl = sd.find(x => x.k === s.k);
      const a = avaliaPre(p.pre, s.lvl);
      if (!a.ok) out.push(['erro', `${s.n} (${s.lvl}º): falta ${a.falhas.join(', ')}.`]);
      if (sl && foraSlot(p, sl)) out.push(['erro', `${s.n} (${s.lvl}º): não disponível para este personagem/espaço (${p.tipo}${p.cls && p.cls !== '*' ? ' de ' + p.cls : ''}${p.gods ? ' — ' + p.gods : ''}${p.dist ? ' — ' + p.dist : ''}).`]);
      if (!sl) out.push(['erro', `${s.n} (${s.lvl}º): espaço de poder que não existe mais para este personagem.`]);
      if (!p.repeat && jaTem(p, s.k)) out.push(['erro', `${s.n}: escolhido mais de uma vez.`]);
      if (p.n === 'Aumento de Atributo' && !s.attr) out.push(['', `Aumento de atributo do ${s.lvl}º nível sem atributo escolhido.`]);
      if (p.n === 'Aumento de Atributo' && s.attr && faixa().travaFisico && ['FOR', 'DES', 'CON'].includes(s.attr)) out.push(['erro', `Faixa etária ${faixa().n}: Aumento de Atributo bloqueado para atributos físicos.`]);
    });
    if (S.distincao) { const d = L.distinctions.find(x => x.n === S.distincao); if (d && !avaliaPre(d.req, S.nivel).ok) out.push(['erro', `Distinção ${d.n}: pré-requisitos não cumpridos.`]); }
    if (temCaminho() && !caminho()) out.push(['', 'Escolha o caminho do arcanista (bruxo, feiticeiro ou mago) na etapa Classe.']);
    if (caminho() === 'Feiticeiro' && !linhagem()) out.push(['', 'Escolha a linhagem do feiticeiro na etapa Classe.']);
    if (linhagem() === 'Abençoada' && !S.escolhas.linDeus) out.push(['', 'Linhagem abençoada: escolha o deus maior na etapa Classe.']);
    if (caminho() === 'Mago' && memorizadas().length > memorizadasMax()) out.push(['erro', `Mago: ${memorizadas().length} magias memorizadas, máximo ${memorizadasMax()} (metade das conhecidas).`]);
    if (classeMag() && S.magias.length + S.magiasManuais.length > magiasConhecidas()) out.push(['erro', `Magias conhecidas acima do limite (${S.magias.length + S.magiasManuais.length}/${magiasConhecidas()}).`]);
    S.magias.forEach(n => { const sp = SPELLS.find(x => x.n === n); if (!sp) return; if (sp.c > circuloMax()) out.push(['erro', `${n}: ${sp.c}º círculo acima do permitido no nível ${S.nivel}.`]); if (!magiaPermitida(sp)) out.push(['erro', `${n}: magia ${sp.tipo.toLowerCase()} fora das permissões da classe.`]); });
    if (S.escolhas.distorcao && !S.magias.includes(S.escolhas.distorcao)) out.push(['erro', 'Distorção Necrótica aponta para uma magia que não é conhecida.']);
    if (opc('complicacoes')) { const k = S.complicacoes.filter(Boolean); if (k.length > 1) out.push(['erro', 'Apenas uma complicação é permitida.']); k.forEach(n => { const x = X.complicacoes.classe.find(y => y.n === n); if (x && (!c || x.c !== c.n)) out.push(['erro', `Complicação ${n}: apenas para ${x.c}.`]); }); }
    if (opc('idades')) { const f = faixa(), q = S.complIdade.filter(Boolean).length; if (q > f.compl) out.push(['erro', `Complicações de idade: ${q}/${f.compl}.`]); else if (q < f.compl && !f.complOpc) out.push(['', `Escolha ${f.compl - q} ${f.compl - q === 1 ? 'complicação' : 'complicações'} de idade.`]); }
    if (opc('dominios')) { const d = S.dominio; if (d.construcoes.length > 3 * d.nivel) out.push(['erro', `Domínio: ${d.construcoes.length} construções (máximo ${3 * d.nivel}).`]); d.construcoes.forEach(n => { const k = CONS().find(x => x.n === n); const mt = k && consMotivo(k, d.construcoes); if (mt) out.push(['erro', `Construção ${n}: ${mt}.`]); }); if (d.mistico && !(c && c.magic)) out.push(['erro', 'Domínio místico exige a habilidade Magias.']); const t = TERRENOS[d.terreno]; if (t && d.nivel > t[0]) out.push(['erro', `Domínio acima do nível máximo do terreno (${t[0]}).`]); }
    if (opc('culinaria')) { const tr = periciasTreinadas().has('Ofício'), lim = tr ? 1 + atributos().INT : 0; if (S.culinaria.receitas.length > lim) out.push(['fora', `Receitas conhecidas acima do normal (${S.culinaria.receitas.length}/${lim}); aprender novas custa 1 dia e T$ 100.`]); }
    if (cargaUsada() > cargaMax()) out.push(['', 'Carga acima do limite (sobrecarregado).']);
    const ar = itemArmadura(); if (ar && ar.cat === 'Armaduras Pesadas' && !proficiencias().has('pesadas')) out.push(['erro', 'Armadura pesada sem proficiência.']);
    const es = itemEscudo(); if (es && !proficiencias().has('escudos')) out.push(['erro', 'Escudo sem proficiência.']);
    const aj = [['pv', 'PV'], ['pm', 'PM'], ['def', 'Defesa'], ['desl', 'Deslocamento']].filter(([k]) => ajuste(k)).map(([k, n]) => `${n} ${sinal(ajuste(k))}`);
    ATTR_IDS.forEach(a => { if (ajuste('attr', a)) aj.push(`${a} ${sinal(ajuste('attr', a))}`); });
    Object.entries(S.ajustes.per || {}).forEach(([k, v]) => { if (v) aj.push(`${k} ${sinal(+v)}`); });
    if (aj.length) out.push(['fora', `Ajustes manuais: ${aj.join(', ')}.`]);
    if (!out.length) out.push(['ok', 'Ficha válida segundo as regras implementadas.']);
    return out;
  }
  const SVG = {
    escudo: '<svg viewBox="0 0 100 116" aria-hidden="true"><path d="M50 4 L94 18 C94 62 80 94 50 112 C20 94 6 62 6 18 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 12 L86 24 C86 60 74 86 50 102 C26 86 14 60 14 24 Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>',
    coracao: '<svg viewBox="0 0 100 92" aria-hidden="true"><path d="M50 88 C20 66 4 48 4 28 C4 13 16 4 28 4 C38 4 46 10 50 18 C54 10 62 4 72 4 C84 4 96 13 96 28 C96 48 80 66 50 88 Z" fill="none" stroke="currentColor" stroke-width="3"/></svg>',
    cristal: '<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M50 4 L90 36 L50 106 L10 36 Z M10 36 H90 M50 4 L34 36 L50 106 L66 36 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    estrela: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 3 L62 37 L97 38 L69 59 L79 94 L50 73 L21 94 L31 59 L3 38 L38 37 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
    seta: '<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M4 18 H78 V4 L116 30 L78 56 V42 H4 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>'
  };
  // constantes para o PDF recalcular sozinho (o que não depende de nível/atributos fica embutido)
  function calcPdf(at) {
    const c = classe(); if (!c) return null;
    const r = raca() || {}, n = S.nivel, a = itemArmadura(), ea = efArmadura();
    const pesada = !!(a && a.cat === 'Armaduras Pesadas');
    const desParte = pesada ? Math.min(Math.max(at.DES, 0), ea.desMax) : at.DES;
    const vit = temPoder('Vitalidade') ? 1 : 0;
    const pmLvl = c.pm + (r.pmPerLevel || 0) + (temPoder('Poder Mágico', 'Arcanista') ? 1 : 0);
    const pmAttr = S.variante === 'Necromante' ? 'INT' : '';
    const pmPatamar = ((S.origemBen || []).includes('Coração Heroico') || temPoder('Coração Heroico')) ? 3 : 0;
    const cMag = classeMag();
    return {
      pv: { k: pv() - at.CON * n - (c.pvl + vit) * (n - 1), pvl: c.pvl + vit },
      pm: { k: pm() - pmLvl * n - (pmAttr ? at[pmAttr] : 0) - pmPatamar * patamarIdx(n), lvl: pmLvl, attr: pmAttr, patamar: pmPatamar },
      def: { k: defesa() - desParte, pesada, desMax: pesada ? ea.desMax : 99 },
      cd: cMag ? { attr: keyMag(cMag), k: cdMagia() - 10 - Math.floor(n / 2) - at[keyMag(cMag)] } : null
    };
  }
  // ficha: redução de dano, imunidades e resistências a efeitos (texto corrido)
  function textoRD() {
    const d = defesasEspeciais();
    return {
      rd: d.rd.map(r => `${r.t === 'dano' ? 'RD' : /^dano\//.test(r.t) ? 'RD (' + r.t.slice(5) + ')' : r.t} ${r.total}`).join(', '),
      imun: d.imun.map(i => i.t).join(', '),
      resist: d.resist.map(i => `${i.t} +${i.v}`).join(', ')
    };
  }
  function fichaRD() {
    const t = textoRD(); if (!t.rd && !t.imun && !t.resist) return '';
    return `<dl class="fx-rd">${t.rd ? `<dt>Redução de dano</dt><dd>${esc(t.rd)}</dd>` : ''}${t.imun ? `<dt>Imunidades</dt><dd>${esc(t.imun)}</dd>` : ''}${t.resist ? `<dt>Resistências</dt><dd>${esc(t.resist)}</dd>` : ''}</dl>`;
  }
  // linhas de equipamento usadas na ficha e no PDF: [{grupo, n, det, fx}]
  function linhasEquip() {
    const out = [], arm = itemArmadura(), es = itemEscudo(), sp = S.equip.sup || {};
    const prot = (a, kind) => { const e = kind === 'armadura' ? efArmadura() : efEscudo(), aj = ajItem(kind); const d = num(a.def) + e.def + (+aj.def || 0), pn = Math.min(0, num(a.pen) - e.pen + (+aj.pen || 0)); return { grupo: 'Proteção', n: nomeSup(a.n, sp[kind], kind), det: `Defesa ${sinal(d)} · penalidade ${pn || 0}${aj.nota ? ' · ' + aj.nota : ''}`, fx: [...e.notas] }; };
    if (arm) out.push(prot(arm, 'armadura'));
    if (es) out.push(prot(es, 'escudo'));
    S.equip.armas.forEach((n, i) => { const w = ARMAS.find(a => a.n === n); if (!w) return; const k = calcAtaque(NOVO_ATAQUE(n)); out.push({ grupo: 'Armas', n: nomeSup(n, (sp.armas || [])[i]), det: `${sinal(k.atk)} · ${k.dano} · ${k.crit} · ${[w.tipo, w.alc].filter(x => x && x !== '—').join(' · ')}`, fx: k.notas || [] }); });
    const fx = efTotais().fontes;
    S.equip.itens.forEach(it => { const x = ITENS.find(y => y.n === it.n) || MUNICOES.find(y => y.n === it.n); const f = fx.find(y => y.k === 'i|' + it.n); out.push({ grupo: 'Itens', n: it.n + (it.q > 1 ? ' ×' + it.q : ''), det: x ? [x.cat, x.esp ? x.esp + ' esp.' : ''].filter(Boolean).join(' · ') : '', fx: f ? efxChips(f.mod) : [], on: f ? f.on : true }); });
    S.equip.magicos.forEach(n => { const x = MAGICOS.find(y => y.n === n) || {}; const f = fx.find(y => y.k === 'm|' + n); out.push({ grupo: 'Itens mágicos', n, det: [x.tipo, x.cat].filter(Boolean).join(' · '), fx: f ? efxChips(f.mod) : [], on: f ? f.on : true }); });
    fx.filter(f => f.tipo === 'c').forEach(f => out.push({ grupo: 'Parceiros', n: f.n, det: f.cat.replace(/^Parceiro /, ''), fx: efxChips(f.mod), on: f.on }));
    fx.filter(f => f.tipo === 'x' || f.tipo === 'p' || f.tipo === 'h' || f.tipo === 'a').forEach(f => out.push({ grupo: f.tipo === 'a' ? 'Ganhos de raça, origem e distinção' : 'Outros efeitos', n: f.n, det: f.tipo === 'p' ? 'prato especial' : f.tipo === 'h' || f.tipo === 'a' ? f.cat.toLowerCase() : 'efeito', fx: efxChips(f.mod), on: f.on }));
    return out;
  }
  function fichaEquip() {
    const L = linhasEquip(), grupos = [...new Set(L.map(l => l.grupo))];
    const t = efTotais(), ativos = efxChips(t);
    return `${grupos.map(g => `<div class="fx-eq-g"><h4>${esc(g)}</h4><ul class="fx-eq">${L.filter(l => l.grupo === g).map(l => `<li class="${l.on === false ? 'off' : ''}"><b>${esc(l.n)}</b>${l.det ? `<small>${esc(l.det)}</small>` : ''}${l.fx.length ? `<span class="fx-eq-fx">${l.on === false ? '(desligado) ' : ''}${esc(l.fx.join(' · '))}</span>` : ''}</li>`).join('')}</ul></div>`).join('') || '<p class="fx-nota">Nenhum equipamento.</p>'}
      ${ativos.length ? `<p class="fx-nota fx-eq-tot"><b>Efeitos ativos somados:</b> ${esc(ativos.join(' · '))}</p>` : ''}
      <p class="fx-nota">Carga ${String(cargaUsada()).replace('.', ',')} / ${cargaMax()} espaços · T$ ${esc(S.equip.tibares)}${custoMelhorias() ? ' · aprimoramentos T$ ' + custoMelhorias().toLocaleString('pt-BR') : ''}</p>`;
  }
  function rFicha(m) {
    const c = classe(), r = raca(), at = atributos(), o = ORIGENS.find(x => x.n === S.origem);
    const pods = slotsAtivos().sort((a, b) => a.lvl - b.lvl);
    const sd = slotsDefinidos();
    const aviso = (k, sub) => ajuste(k, sub) ? `<span class="fora-mini" title="inclui ajuste manual ${sinal(ajuste(k, sub))}"><i class="ic i-av"></i></span>` : '';
    const ataques = S.ataques.length ? S.ataques.map(a => ({ a, k: calcAtaque(a) })) : S.equip.armas.map(n => { const a = NOVO_ATAQUE(n); return { a, k: calcAtaque(a) }; });
    const compl = complAtivas(), f = faixa(), avs = avisos();
    const meio = Math.floor(S.nivel / 2), tr = TREINO(S.nivel);
    // decomposição: pequenos quadros com rótulo embaixo
    const dec = parts => `<div class="fx-dec">${parts.map(([v, l]) => `<span><b>${v}</b><i>${l}</i></span>`).join('')}</div>`;
    const quadro = (rot, val, extra, cls) => `<div class="fx-q ${cls || ''}"><span class="fx-r">${rot}</span><b class="fx-v">${val}</b>${extra || ''}</div>`;
    const sec = (t, corpo, cls) => `<section class="fx-sec ${cls || ''}"><h3 class="fx-t">${t}</h3>${corpo}</section>`;
    // defesa
    const arm = itemArmadura(), esc_ = itemEscudo(), pesada = arm && arm.cat === 'Armaduras Pesadas';
    const dDes = pesada ? 0 : at.DES, dArm = arm ? num(arm.def) + efArmadura().def + (+ajItem('armadura').def || 0) : 0, dEsc = esc_ ? num(esc_.def) + efEscudo().def + (+ajItem('escudo').def || 0) : 0;
    const dOut = defesa() - 10 - dDes - dArm - dEsc - ajuste('def');
    // resistências
    const resist = n => { const p = pericia(n); return `<div class="fx-res">${quadro(n, sinal(p.total) + aviso('per', n))}${dec([[sinal(meio), '½ nív'], [sinal(at[p.a]), p.a], [p.tr ? sinal(tr) : '—', 'trein.'], [sinal(p.total - meio - at[p.a] - (p.tr ? tr : 0) - p.aj), 'outr.']])}</div>`; };
    const perc = pericia('Percepção'), ini = pericia('Iniciativa');
    const prof = proficiencias();
    const profs = [['Armas simples', true], ['Armas marciais', prof.has('marciais')], ['Armaduras leves', true], ['Armaduras pesadas', prof.has('pesadas')], ['Escudos', prof.has('escudos')], ['Armas exóticas / de fogo', slotsAtivos().some(s => s.n === 'Proficiência')]];
    const cMag = classeMag(), cdMagiaBase = cMag ? cdMagia() : null;
    const listaMagias = [...todasMagias().map(({ sp, origem, fonte }) => ({ c: sp.c, h: defLink('magia', sp.n), ex: origem !== 'Classe' ? origem + (fonte ? ': ' + fonte : '') : '' })), ...S.magiasManuais.map(s => ({ c: s.c, h: esc(s.n) })), ...(S.magiasExtra || []).filter(x => !SPELLS.some(y => y.n === x.n)).map(x => ({ c: 0, h: esc(x.n), ex: x.o + (x.d ? ': ' + x.d : '') }))].sort((a, b) => a.c - b.c);
    const magFicha = x => { const n = x.h.replace(/<[^>]+>/g, ''); const sp = SPELLS.find(s => s.n === n); const k = sp && conjurar(sp, { elem: (S.escolhas.magElem || {})[sp.n] || '' }); return `${x.h} <small>${x.c ? x.c + 'º' : ''}${k ? ` · ${k.pm} PM` : ''}${sp && sp.res && k.cd ? ` · CD ${k.cd} (${esc(sp.res)})` : ''}${k && k.dano ? ` · ${esc(k.dano.txt)}${k.dano.partes.length === 1 && k.dano.tipo ? ' ' + esc(k.dano.tipo) : ''}` : ''}${x.ex ? ' · ' + esc(x.ex) : ''}</small>`; };
    // magias em tabela: círculo, nome e origem, custo, CD, dano/cura e efeitos que valem sempre
    const tabMagias = () => listaMagias.length ? `<div class="fx-mtab"><div class="fx-mrow fx-mcab"><span>Círc.</span><span>Magia</span><span>PM</span><span>CD</span><span>Dano / cura</span></div>${listaMagias.map(x => {
      const n = x.h.replace(/<[^>]+>/g, ''), sp = SPELLS.find(y => y.n === n), k = sp && conjurar(sp, { elem: (S.escolhas.magElem || {})[sp.n] || '' });
      const dn = k && k.dano ? (k.dano.partes.length > 1 ? k.dano.partes.map(pt => esc(pt.txt) + ' <i>' + esc(pt.tipo || '') + '</i>').join(' + ') : esc(k.dano.txt) + (k.dano.tipo ? ' <i>' + esc(k.dano.tipo) + '</i>' : '')) : k && k.cura ? esc(k.cura.txt) + ' <i>PV</i>' : '—';
      const mods = k ? k.ativos.filter(y => !k.redIgn.includes(y.n) && (y.pmMenos || y.cd || y.dadoExtra || y.dados || y.fixo || y.porDado || y.limite)).map(y => y.n) : [];
      return `<div class="fx-mrow"><span class="fx-mc">${x.c ? x.c + 'º' : '—'}</span><span class="fx-mn"><b>${x.h}</b>${sp ? `<small>${esc([sp.esc, sp.exe, sp.alc, sp.alvo].filter(Boolean).join(' · '))}</small>` : ''}${x.ex ? `<small class="fx-morig">${esc(x.ex)}</small>` : ''}${mods.length ? `<small class="fx-mmods">${esc(mods.join(' · '))}</small>` : ''}</span><span class="fx-mpm">${k ? k.pm : '—'}</span><span class="fx-mcd">${sp && sp.res && k ? k.cd + `<small>${esc(String(sp.res).split(/\s/)[0])}</small>` : '—'}</span><span class="fx-md">${dn}</span></div>`; }).join('')}</div>` : '<p class="fx-nota">—</p>';
    const marca = S.distincao && (L.distinctions.find(d => d.n === S.distincao) || {}).marca;
    const dhF = duploHab(), linF = linhagem();
    const prato = S.culinaria.prato && C4.culinaria.pratos.find(p => p.n === S.culinaria.prato);
    const V = S.vida;
    m.innerHTML = `<h2 class="no-print">Ficha</h2>
      <div class="painel no-print fx-validacao">
        <div class="faixa">Validação <span class="muted">${avs.filter(a => a[0] !== 'ok').length ? '' : '· tudo certo'}</span></div>
        <ul class="avisos">${avs.map(([t, x]) => `<li class="${t}">${esc(x)}</li>`).join('')}</ul>
        <div class="linha" style="margin-top:.8rem"><button class="btn" id="btPdf"><i class="ic i-baixar"></i> Baixar ficha em PDF editável</button> <button class="btn sec" onclick="window.print()">Imprimir</button></div>
        <p class="pequeno muted no-print">O PDF recalcula sozinho perícias, PV, PM, Defesa, iniciativa, ataques e CD de magia quando você muda o nível, os atributos, o treino ou a coluna “Outros”. Funciona no Adobe Acrobat Reader, Foxit e no leitor do Firefox; alguns leitores simples não executam os cálculos.</p>
        <p class="muted pequeno" style="margin-top:.4rem">O PDF tem campos preenchíveis: abra no Acrobat, navegador ou leitor de PDF e edite PV atuais, condições, inventário e anotações durante o jogo.</p>
      </div>
      <article class="ficha">
        <header class="fx-cab">
          <div class="fx-titulo"><span class="fx-sobre">Tormenta20</span><span class="fx-nome-ficha">Ficha de Personagem</span></div>
          <div class="fx-campo fx-nome"><b>${esc(S.nome || ' ')}</b><i>Nome do personagem</i></div>
          <div class="fx-campo"><b>${esc(S.jogador || ' ')}</b><i>Jogador</i></div>
          <div class="fx-estrela">${SVG.estrela}<b>${S.nivel}</b><i>Nível</i><small>${esc(PATAMAR(S.nivel))}</small></div>
        </header>
        <div class="fx-ident">
          <div class="fx-campo"><b>${r ? defLink('raca', r.n) : ' '}${S.heranca ? ` <small>(${esc(S.heranca)})</small>` : ''}</b><i>Raça</i></div>
          <div class="fx-campo"><b>${S.origem ? defLink('origem', S.origem) : ' '}</b><i>Origem</i></div>
          <div class="fx-campo"><b>${ehMulticlasse() ? classesPersonagem().map(o => `${o.c.n === S.classe && S.variante ? defLink('variante', S.variante) : defLink('classe', o.c.n)} ${o.niv}`).join(' / ') : S.variante ? defLink('variante', S.variante) + ` <small>(${esc(S.classe)})</small>` : S.classe ? defLink('classe', S.classe) : ' '}</b><i>Classe${ehMulticlasse() ? ' (multiclasse)' : ''}</i></div>
          <div class="fx-campo"><b>${S.divindade ? defLink('deus', S.divindade) : ' '}${S.fundamentalista ? ' <small>(fund.)</small>' : ''}</b><i>Divindade</i></div>
          ${S.distincao ? `<div class="fx-campo"><b>${defLink('distincao', S.distincao)}</b><i>Distinção</i></div>` : ''}
          ${opc('idades') ? `<div class="fx-campo"><b>${esc(f.n)}</b><i>Idade</i></div>` : ''}
        </div>
        <div class="fx-attrs">${B.ATTRS.map(a => `<div class="fx-attr"><span class="fx-r">${a.id}</span><b>${sinal(at[a.id])}${aviso('attr', a.id)}</b><i>${esc(a.n)}</i></div>`).join('')}</div>

        <div class="fx-corpo">
          <div class="fx-col">
            ${sec('Defesas', `
              <div class="fx-def">
                <div class="fx-escudo">${SVG.escudo}<b>${defesa()}${aviso('def')}</b><i>Defesa</i></div>
                ${dec([['10', 'base'], [dDes ? sinal(dDes) : (pesada ? '—' : '+0'), 'Des'], [sinal(dArm), 'armad.'], [sinal(dEsc), 'escudo'], [sinal(dOut), 'outros']])}
              </div>
              <p class="fx-nota">${esc(arm ? arm.n : 'Sem armadura')}${esc_ ? ' + ' + esc(esc_.n) : ''} · penalidade ${penalidadeArmadura()}</p>
              <div class="fx-resists">${['Fortitude', 'Reflexos', 'Vontade'].map(resist).join('')}</div>
              ${fichaRD()}`)}
            ${sec('Vida e mana', `
              <div class="fx-vida">
                <div class="fx-coracao">${SVG.coracao}<b>${pv()}${aviso('pv')}</b><i>PV máx.</i></div>
                <label class="fx-in"><input type="text" inputmode="numeric" data-vida="pv" value="${esc(V.pv)}" aria-label="PV atuais"><i>atuais</i></label>
                <label class="fx-in"><input type="text" inputmode="numeric" data-vida="temp" value="${esc(V.temp)}" aria-label="PV temporários"><i>temporários${efTotais().pvTemp ? ` <small class="fx-tmp">itens: ${efTotais().pvTemp}</small>` : ''}</i></label>
              </div>
              <div class="fx-vida">
                <div class="fx-coracao fx-mana">${SVG.cristal}<b>${pm()}${aviso('pm')}</b><i>PM máx.</i></div>
                <label class="fx-in"><input type="text" inputmode="numeric" data-vida="pm" value="${esc(V.pm)}" aria-label="PM atuais"><i>atuais</i></label>
                <label class="fx-in"><input type="text" data-vida="cond" value="${esc(V.cond)}" aria-label="Condições"><i>condições</i></label>
              </div>`)}
            ${sec('Movimento e sentidos', `
              <div class="fx-mov">
                <div class="fx-seta">${SVG.seta}<b>${deslocamento()}m${aviso('desl')}</b><i>Deslocamento</i></div>
                ${quadro('Percepção', sinal(perc.total))}${quadro('Iniciativa', sinal(ini.total))}
              </div>
              <p class="fx-nota">Tamanho ${esc(tamanho().n)} (manobras ${sinal(tamanho().man)}) · Carga ${String(cargaUsada()).replace('.', ',')} / ${cargaMax()} espaços · T$ ${esc(S.equip.tibares)}</p>`)}
            ${sec('Proficiências', `<ul class="fx-profs">${profs.map(([n, ok]) => `<li class="${ok ? 'tem' : ''}"><span class="fx-chk"></span>${n}</li>`).join('')}</ul>`)}
          </div>

          ${sec('Perícias', `<div class="fx-pericias">
              <div class="fx-per fx-per-cab"><span></span><span>Perícia</span><span>Total</span><span title="Metade do nível">½ nív</span><span title="Atributo">atr.</span><span title="Bônus de treinamento">trein.</span><span title="Outros bônus e penalidades">outr.</span></div>
              ${B.SKILLS.map(s => { const p = pericia(s.n); const outros = p.total - meio - at[s.a] - (p.tr ? tr : 0) - p.aj; return `<div class="fx-per ${p.usavel ? '' : 'inutil'}"><span class="fx-chk ${p.tr ? 'tem' : ''}" title="${p.tr ? 'Treinada' : 'Não treinada'}"></span><span class="fx-pn">${esc(s.n)}${s.t ? '<sup title="Somente treinada">*</sup>' : ''}${s.p ? '<sup title="Sofre penalidade de armadura">+</sup>' : ''} <small>${s.a}</small></span><b class="fx-pt">${p.usavel ? sinal(p.total) + aviso('per', s.n) : '—'}</b><span>${sinal(meio)}</span><span>${sinal(at[s.a])}</span><span>${p.tr ? sinal(tr) : ''}</span><span>${outros ? sinal(outros) : ''}</span></div>`; }).join('')}
              <p class="fx-nota">* somente treinada · + penalidade de armadura</p>
            </div>`, 'fx-col-per')}
        </div>

        ${sec('Efeitos da sessão', `<div class="grade g3">
          <label>Espíritos de Agrilhoar os Caídos<input type="number" min="0" data-vida="espiritos" value="${esc(V.espiritos)}"></label>
          <label><input type="checkbox" data-vida="armaduraArcana" ${V.armaduraArcana ? 'checked' : ''}> Armadura Arcana ativa</label>
          <label>RD reativa<input data-vida="rdReativa" value="${esc(V.rdReativa)}"></label>
        </div>`)}
        ${sec('Golpes', ataques.length ? `<div class="fx-golpes">${ataques.map(({ a, k }) => `<div class="fx-golpe">
            <div class="fx-q fx-atk"><span class="fx-r">${ehMagAtk(a) && k.atk != null && !k.resistencia ? (k.golpe ? 'Golpe mágico' : 'Ataque mágico') : ehMagAtk(a) ? esc(k.resistencia || 'Resistência') : /Distância/.test((k.w || {}).cat || '') || a.pericia === 'Pontaria' ? 'À distância' : 'Corpo a corpo'}</span><b class="fx-v">${ehMagAtk(a) && !(k.atk != null && !k.resistencia) ? 'CD ' + k.cd : sinal(k.atk)}</b></div>
            <div class="fx-gn"><b>${esc(a.nome || a.arma || 'Ataque')}</b>${k.pm ? ` <small>${k.pm} PM</small>` : ''}${k.prof === false ? ' <span class="tag fora">sem prof. –5</span>' : ''}
              <i>${ehMagAtk(a) ? esc([k.alc, k.area].filter(Boolean).join(' · ') || '—') : `${esc(a.pericia || '—')}${(a.habs || []).length ? ' · ' + (a.habs || []).map(h => esc(h.n)).join(', ') : ''}`}</i></div>
            <div class="fx-gd"><span><b>${esc(k.golpe ? k.golpe.dano + ' + ' + k.dano : k.dano)}</b><i>${ehMagAtk(a) ? (k.pm != null ? k.pm + ' PM · ' : '') + (k.max ? 'méd. ' + String(k.media).replace('.', ',') : 'dano / efeito') : `dano${k.max ? ` · méd. ${String(k.media).replace('.', ',')}` : ''}`}</i></span>${ehMagAtk(a) && !k.golpe ? `<span><b>${esc(k.sucesso || '—')}</b><i>no sucesso</i></span>` : `<span><b>${esc(k.crit)}</b><i>crítico${k.critInfo && k.max ? ` · ${String(k.critInfo.chance).replace('.', ',')}% · méd. ${String(k.critInfo.med).replace('.', ',')}` : ''}</i></span>`}<span><b>${esc(k.tipo || '—')}</b><i>tipo</i></span><span><b>${esc(k.alc || '—')}</b><i>alcance</i></span></div>${a.nota ? `<p class="fx-nota">${esc(a.nota)}</p>` : ''}
          </div>`).join('')}</div>` : '<p class="fx-nota">Nenhum ataque — adicione armas em Equipamento ou crie em Ataques.</p>')}

        ${cMag ? sec('Magias', `<div class="fx-magia">${quadro('CD base', cdMagiaBase)}${quadro('Atributo-chave', esc(keyMag(cMag)))}${caminho() ? quadro('Caminho', esc(caminho() + (linhagem() ? ' · ' + linhagem().toLowerCase() : ''))) : ''}${quadro('Círculo máx.', circuloMax() + 'º')}${(() => { const ref = (todasMagias()[0] || {}).sp; return ref ? quadro('Limite / magia', conjurar(ref, {}).limite + ' PM') : ''; })()}${quadro('Tipo', esc(classesMagicas().map(o => o.c.magic.tipo).join(' + ')))}</div>
          ${tabMagias()}`) : listaMagias.length ? sec('Magias', tabMagias()) : ''}

        <div class="fx-duas">
          ${sec('Poderes', `<ul class="fx-itens">${pods.map(s => { const p = poderDoSlot(s) || { d: '' }; const sl = sd.find(x => x.k === s.k); const fora = (p.n && sl && foraSlot(p, sl)) || (p.pre && !avaliaPre(p.pre, s.lvl).ok); return `<li><small>${s.lvl}º</small> <b>${p.n ? defLink('poder', s.n, s.n, p.id) : esc(s.n)}${s.attr ? ' (' + esc(s.attr) + ')' : ''}</b>${fora ? ' <span class="fora-mini" title="fora das regras"><i class="ic i-av"></i></span>' : ''}<span class="fx-desc">${esc(p.d)}</span></li>`; }).join('') || '<li class="muted">—</li>'}
            ${S.extras.filter(x => x.n).map(x => `<li><small><i class="ic i-est"></i></small> <b>${esc(x.n)}</b>${x.pm ? ` <small>${esc(x.pm)} PM</small>` : ''}<span class="fx-desc">${esc(x.d)}</span></li>`).join('')}</ul>`)}
          ${sec('Habilidades', `<ul class="fx-itens">
            ${classesPersonagem().map(({ c: cc, niv }) => linhasProgressao(cc).filter(x => x.n <= niv).map(x => `<li><small>${ehMulticlasse() ? esc(cc.n.slice(0, 3)) + ' ' : ''}${x.n}º</small> ${esc(x.txt)}</li>`).join('')).join('')}
            ${r ? `<li><small>Raça</small> ${esc(featsFicha(r).join(' · '))}${r.duende ? ' · Presentes: ' + esc(S.duende.presentes.join(', ')) : ''}</li>` : ''}
            ${o ? `<li><small>Origem</small> ${o.core ? (S.origemBen.filter(Boolean).length ? esc(S.origemBen.filter(Boolean).join(', ')) : '<span class="muted">benefícios ainda não escolhidos</span>') : esc(o.ben)}</li>` : ''}
            ${opc('idades') && f.efeitos.length ? `<li><small>Idade</small> ${esc(f.efeitos.join(' · '))}</li>` : ''}
            ${marca ? `<li><small>Distinção</small> <b>${esc(String(marca).split(':')[0])}</b> <span class="fx-desc">${esc(String(marca).split(':').slice(1).join(':').trim())}</span></li>` : ''}
            ${dhF ? `<li><small>Duplo</small> <b>${esc(dhF.n)}</b> <span class="fx-desc">habilidade de ${esc(dhF.cls.toLowerCase())} (Duplo Feérico)</span></li>` : ''}
            ${caminho() ? `<li><small>Caminho</small> <b>${esc(caminho())}</b>${linF ? ` · linhagem ${esc(linF.toLowerCase())}${linF === 'Dracônica' ? ' (' + esc(elemLinhagem()) + ')' : ''}<span class="fx-desc">${esc(LINHAGENS[linF].h.slice(0, heranca()).join(' '))}</span>` : ''}</li>` : ''}
          </ul>`)}
        </div>

        ${compl.length || (opc('objetivos') && S.objetivo.tipo) || (opc('papeis') && S.papel) || (opc('dominios') && S.dominio.nome) || prato ? `<div class="fx-duas">
          ${compl.length || (opc('objetivos') && S.objetivo.tipo) || (opc('papeis') && S.papel) ? sec('Histórico', `<ul class="fx-itens">
            ${compl.map(n => `<li><small>Compl.</small> <b>${defLink('complicacao', n)}</b></li>`).join('')}
            ${opc('objetivos') && S.objetivo.tipo ? `<li><small>Objetivo</small> <b>${esc(S.objetivo.tipo)}</b>${S.objetivo.alvo ? ': ' + esc(S.objetivo.alvo) : ''}${X.objetivosMec[S.objetivo.tipo] ? `<span class="fx-desc">${esc(X.objetivosMec[S.objetivo.tipo][0])} ${esc(X.objetivosMec[S.objetivo.tipo][1])}</span>` : ''}</li>` : ''}
            ${opc('papeis') && S.papel ? `<li><small>Papel</small> <b>${esc(S.papel)}</b></li>` : ''}</ul>`) : ''}
          ${(opc('dominios') && S.dominio.nome) || prato ? sec('Domínio e mesa', `<ul class="fx-itens">
            ${opc('dominios') && S.dominio.nome ? `<li><small>Domínio</small> <b>${esc(S.dominio.nome)}</b> — nível ${esc(S.dominio.nivel)}${S.dominio.terreno ? ', ' + esc(S.dominio.terreno) : ''} · corte ${esc(S.dominio.corte)} · ${esc(S.dominio.popularidade)}${S.dominio.mistico ? ' · místico' : ''}${S.dominio.construcoes.length ? `<span class="fx-desc">${S.dominio.construcoes.map(n => defLink('construcao', n)).join(', ')}</span>` : ''}</li>` : ''}
            ${prato ? `<li><small>Prato</small> <b>${defLink('prato', prato.n)}</b><span class="fx-desc">${esc(prato.b)}</span></li>` : ''}</ul>`) : ''}
        </div>` : ''}

        ${sec('Equipamento', fichaEquip(), 'fx-equip')}
        ${sec('Anotações', `<textarea id="fNotas" class="no-print fx-notas" placeholder="Aparência, história, aliados, segredos…">${esc(S.notas)}</textarea><p class="so-print fx-lista" style="white-space:pre-wrap">${esc(S.notas)}</p>`)}
        <footer class="fx-pe">Forja de Heróis · ${esc(new Date().toLocaleDateString('pt-BR'))}</footer>
      </article>`;
    m.querySelector('#fNotas').onchange = e => set(() => { S.notas = e.target.value; });
    m.querySelector('#btPdf').onclick = () => {
      const txt = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
      const dados = {
        nome: S.nome, jogador: S.jogador, nivel: S.nivel,
        raca: r ? r.n + (S.heranca ? ' (' + S.heranca + ')' : '') : '', origem: S.origem || '',
        classe: ehMulticlasse() ? nomeClasses() : S.variante ? S.variante + ' (' + S.classe + ')' : (S.classe || ''), divindade: (S.divindade || '') + (S.fundamentalista ? ' (fund.)' : ''),
        attrs: B.ATTRS.map(a => ({ k: a.id, n: a.n, v: sinal(at[a.id]) })),
        pv: pv(), pm: pm(), defesa: defesa(), desl: deslocamento() + 'm', tamanho: tamanho().n + ' · manobras ' + sinal(tamanho().man), iniciativa: sinal(ini.total),
        defesaDet: `10 base ${dDes ? sinal(dDes) : '+0'} Des ${sinal(dArm)} armadura ${sinal(dEsc)} escudo ${sinal(dOut)} outros — ${arm ? arm.n : 'sem armadura'}${esc_ ? ' + ' + esc_.n : ''}`,
        pen: penalidadeArmadura(), carga: String(cargaUsada()).replace('.', ',') + ' / ' + cargaMax(),
        pericias: B.SKILLS.map(s => { const p = pericia(s.n); return { n: s.n, a: s.a, ak: s.a, so: s.t, pen: s.p, tr: !!p.tr, total: p.usavel ? sinal(p.total) : '—', outros: p.total - Math.floor(S.nivel / 2) - at[s.a] - (p.tr ? TREINO(S.nivel) : 0) }; }),
        ataques: ataques.map(({ a, k }) => { const per = !ehMagAtk(a) && a.pericia && B.SKILLS.some(x => x.n === a.pericia) ? a.pericia : ''; return ehMagAtk(a) ? { n: a.nome || 'Magia', atk: k.atk != null && !k.resistencia ? sinal(k.atk) : `${k.resistencia || 'Res.'} CD ${k.cd}`, dano: (k.golpe ? k.golpe.dano + ' + ' : '') + k.dano + (k.pm != null ? ` (${k.pm} PM)` : ''), crit: k.sucesso || '—', tipo: [k.alc, k.area, a.nota].filter(Boolean).join(' · '), per: '', k: 0 } : { n: a.nome || a.arma || 'Ataque', atk: sinal(k.atk), dano: k.dano, crit: k.crit, tipo: [k.tipo, k.alc, a.nota].filter(Boolean).join(' · '), per, k: per ? k.atk - pericia(per).total : 0 }; }),
        calc: calcPdf(at),
        vida: V,
        golpesDetalhes: ataques.map(({a, k}) => [a.nome || a.arma, ehMagAtk(a) ? [k.resistencia, k.resistencia || k.atk == null ? 'CD ' + k.cd : 'ataque ' + sinal(k.atk) + (k.golpe ? ' com ' + k.golpe.arma + ' (' + k.golpe.dano + ' +)' : ''), k.dano, k.alc, k.area, k.pm + ' PM', k.sucesso && 'No sucesso: ' + k.sucesso].filter(Boolean).join(' · ') : '', a.nota].filter(Boolean).join(' — ')).join('\n'),
        proficiencias: profs.filter(x => x[1]).map(x => x[0]).join(', ') + '.\nResistências — Fortitude ' + sinal(pericia('Fortitude').total) + ', Reflexos ' + sinal(pericia('Reflexos').total) + ', Vontade ' + sinal(pericia('Vontade').total) + ' · Percepção ' + sinal(perc.total),
        habilidades: [...classesPersonagem().flatMap(({ c: cc, niv }) => linhasProgressao(cc).filter(x => x.n <= niv).map(x => (ehMulticlasse() ? cc.n + ' ' : '') + x.n + 'º: ' + x.txt)), r ? 'Raça: ' + featsFicha(r).join(' · ') : '', o ? 'Origem: ' + o.ben + (o.core && S.origemBen.some(Boolean) ? ' (' + S.origemBen.filter(Boolean).join(', ') + ')' : '') : '', opc('idades') && f.efeitos.length ? 'Idade: ' + f.efeitos.join(' · ') : '', marca ? 'Distinção (' + S.distincao + '): ' + marca : '', dhF ? 'Duplo Feérico: ' + dhF.n + ' (' + dhF.cls + ')' : '', caminho() ? 'Caminho: ' + caminho() + (linF ? ' · linhagem ' + linF.toLowerCase() + ' — ' + LINHAGENS[linF].h.slice(0, heranca()).join(' ') : '') : '', ...compl.map(n => 'Complicação: ' + n)].filter(Boolean).join('\n'),
        poderes: [...pods.map(s => { const p = poderDoSlot(s) || { d: '' }; const d = String(p.d || ''); return `${s.lvl}º ${s.n}${p.cls && p.cls !== '*' ? ' [' + p.cls + ']' : ''}${s.attr ? ' (' + s.attr + ')' : ''}: ${d.length > 230 ? d.slice(0, 227) + '…' : d}`; }), ...S.extras.filter(x => x.n).map(x => `* ${x.n}${x.pm ? ' (' + x.pm + ' PM)' : ''}: ${x.d || ''}`)].join('\n'),
        cd: cdMagiaBase == null ? '—' : cdMagiaBase, attrChave: cMag ? (keyMag(cMag)) : '—', circulo: cMag ? circuloMax() + 'º' : '—', tipoMagia: cMag ? classesMagicas().map(o => o.c.magic.tipo).join(' + ') : '—',
        nMagias: listaMagias.length,
        magias: listaMagias.map(x => { const n = txt(x.h); const s = SPELLS.find(y => y.n === n); const k = s && conjurar(s, {}); return `${x.c ? x.c + 'º ' : ''}${n}${k ? ` · ${k.pm} PM` : ''}${s && s.res && k.cd ? ` · CD ${k.cd} (${s.res})` : ''}${k && k.dano ? ' · ' + k.dano.txt + (k.dano.partes.length === 1 && k.dano.tipo ? ' ' + k.dano.tipo : '') : k && k.cura ? ' · cura ' + k.cura.txt : ''}${x.ex ? ' [' + x.ex + ']' : ''}${s && s.resumo ? ' — ' + s.resumo : ''}`; }).join('\n'),
        ...(() => { const le = linhasEquip(), t = efTotais(), rd = textoRD();
          const prot = le.filter(l => l.grupo === 'Proteção').map(l => l.n + ' — ' + l.det + (l.fx.length ? ' · ' + l.fx.join(' · ') : ''));
          const itens = le.filter(l => l.grupo !== 'Proteção' && l.grupo !== 'Armas').map(l => ({ n: l.n, fx: (l.on === false && l.fx.length ? '(desligado) ' : '') + l.fx.join(' · ') }));
          const armas = le.filter(l => l.grupo === 'Armas').map(l => l.n).join(', ');
          const ativos = efxChips(t).filter(c => !/^RD |^redução de |^resistência a |^imune a /.test(c));
          const linhasFx = [ativos.length ? 'Efeitos ativos: ' + ativos.join(' · ') : '', rd.rd ? 'Redução de dano: ' + rd.rd : '', rd.imun ? 'Imunidades: ' + rd.imun : '', rd.resist ? 'Resistências: ' + rd.resist : ''].filter(Boolean);
          return { protecao: [arm ? prot[0] : '', esc_ ? prot[arm ? 1 : 0] : ''], itens, efeitosTxt: linhasFx.join('\n'), condicoes: linhasFx.join('\n'), inventario: armas ? 'Armas: ' + armas : '' }; })(),
        tibares: S.equip.tibares, notas: S.notas || '',
        estado: JSON.stringify(S)
      };
      const arq = (S.nome || 'personagem').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'personagem';
      window.FichaPDF.baixar(dados, 'ficha-' + arq + '.pdf');
    };
    m.querySelectorAll('[data-vida]').forEach(i => { i.onchange = () => { S.vida[i.dataset.vida] = i.type === 'checkbox' ? i.checked : i.value; salvar(); }; });
  }

  // ------------------------------------------------------------------ 12. compêndio (visualizador de regras)
  const CP = { cat: 'regras', q: '', lim: 60, aberto: '' };
  function catsCompendio() {
    const P = t => POWERS.filter(p => p.tipo === t);
    const it = (t, n, sub, busca, x) => ({ t, n, sub, busca: busca || '', x });
    return [
      ['regras', 'Regras do builder', null],
      ['opcionais', 'Regras opcionais (HdA)', null],
      ['racas', 'Raças', RACAS.map(r => it('raca', r.n, `${r.src} · ${txtAttr(r)}`, r.feats.join(' ')))],
      ['classes', 'Classes', CLASSES.map(c => it('classe', c.n, `${c.src} · PV ${c.pv}+${c.pvl}/nív · PM ${c.pm}`, c.lv1))],
      ['variantes', 'Variantes de classe', VARIANTES.map(v => it('variante', v.n, `${v.src} · variante de ${v.base}`, Object.values(v.levels).join(' ')))],
      ['deuses', 'Divindades', B.DEUSES.map(d => it('deus', d, (X.perfis[d] || {})['Áreas de Influência'] || '', JSON.stringify(X.perfis[d] || {})))],
      ['origens', 'Origens', ORIGENS.map(o => it('origem', o.n, `${o.src}${o.reg ? ' · ' + o.reg : ''}`, (o.ben || '') + ' ' + (o.items || '')))],
      ...['Combate', 'Destino', 'Magia', 'Tormenta', 'Classe', 'Concedido', 'Raça', 'Grupo'].map(t => ['p-' + t, 'Poderes · ' + (POD_TIPO_TXT[t] || t).replace(/^Poder (de |da )?/, ''), P(t).map(p => it('poder', p.n, `${p.src}${p.cls && p.cls !== '*' ? ' · ' + p.cls : ''}${p.gods ? ' · ' + p.gods : ''}${p.races ? ' · ' + p.races : ''}${p.pre ? ' · Pré: ' + p.pre : ''}`, p.d, p.tipo))]),
      ['distincoes', 'Distinções', L.distinctions.map(d => it('distincao', d.n, `${d.src} · ${d.powers.length} poderes`, (d.req || '') + ' ' + d.powers.map(p => p.n + ' ' + p.d).join(' ')))],
      ['parceiros', 'Parceiros especiais e montarias', [AM.bestaDeCarga ? it('parceiro', 'Besta de carga', 'AmA · novo tipo de parceiro', AM.bestaDeCarga.d) : null, ...(AM.parceirosEsp || []).filter(o => on(o.src)).map(o => it('parceiro', o.n, `${o.src} p.${o.p} · ${o.tipo}`, o.d || ''))].filter(Boolean)],
      ['magias', 'Magias', SPELLS.slice().sort((a, b) => a.c - b.c || a.n.localeCompare(b.n)).map(s => it('magia', s.n, `${s.tipo} ${s.c}º · ${s.esc} · ${s.src}`, s.d))],
      ['armas', 'Armas', [...ARMAS, ...MUNICOES.filter(x => x.dano)].map(w => it('arma', w.n, `${w.prof || ''} · ${w.dano || ''} ${w.crit || ''} · ${w.pr || ''}`, w.d))],
      ['armaduras', 'Armaduras & escudos', ARMADURAS.map(a => it('armadura', a.n, `${a.cat} · Def ${a.def} · pen ${a.pen}`, a.d))],
      ['itens', 'Itens gerais', [...ITENS, ...MUNICOES.filter(x => !x.dano)].map(i => it('item', i.n, `${i.cat || ''} · ${i.pr || ''}`, i.d))],
      ['magicos', 'Itens mágicos & artefatos', MAGICOS.map(i => it('magico', i.n, `${i.tipo || ''}${i.god ? ' · ' + i.god : ''} · ${i.pr || ''}`, i.d))],
      ['melhorias', 'Itens superiores · melhorias', [...SUP.melhorias.map(x => it('melhoria', x.n, `T20 · ${x.ef}`, x.d)), ...X.melhorias.filter(x => !SUP.melhorias.some(y => norm(y.n) === norm(x.n))).map(x => it('melhoria', x.n, `${x.src} p.${x.p}`, x.d))]],
      ['materiais', 'Materiais especiais', SUP.materiais.filter(x => on(x.src)).map(x => it('material', x.n, (x.src || 'T20') + ' p.' + (x.p || 166), x.lore + ' ' + x.arma + ' ' + x.armadura))],
      ['encantos', 'Encantos de armas e armaduras', [...ENC_ARMA.map(x => it('encanto', x.n, 'Arma · ' + x.ef, x.d, 'arma')), ...ENC_ARMD.map(x => it('encanto', x.n, 'Armadura/escudo · ' + x.ef, x.d, 'armadura'))]],
      ['condicoes', 'Condições', T.condicoes.map(x => it('condicao', x.n, x.tipo || 'Condição', x.d))],
      ['maldicoes', 'Maldições de itens', X.maldicoes.map(x => it('maldicao', x.n, x.tipo, x.d))],
      ['combate', 'Combate avançado', C4.combate.map(r => it('regra', 'combate', `HdA p.${r.p}`, r.d, r.n)).map(e => ({ ...e, n: e.x, nome: 'combate' }))],
      ['culinaria', 'Culinária avançada', [...C4.culinaria.regras.map(r => ({ t: 'regra', n: r.n, nome: 'culinaria', x: r.n, sub: 'Regra · HdA p.' + r.p, busca: r.d })), ...C4.culinaria.pratos.map(x => it('prato', x.n, `CD ${x.cd} · ${x.b}`, x.ing))]],
      ['masmorras', 'Exploração de masmorras', C4.masmorras.map(r => ({ t: 'regra', n: r.n, nome: 'masmorras', x: r.n, sub: 'HdA p.' + r.p, busca: r.d }))],
      ['dominios', 'Domínios', [...C4.dominios.regras.map(r => ({ t: 'regra', n: r.n, nome: 'dominios', x: r.n, sub: 'Regra · HdA p.' + r.p, busca: r.d })), ...C4.dominios.construcoes.map(k => it('construcao', k.n, `${k.cat} · ${k.custo} LO · ${k.b}`, k.req || ''))]],
      ['complicacoes', 'Complicações', [...X.complicacoes.gerais.map(k => it('complicacao', k.n, 'Geral', k.d)), ...X.complicacoes.classe.map(k => it('complicacao', k.n, 'Classe · ' + k.c, k.d)), ...X.complicacoes.idade.map(k => it('complicacao', k.n, 'Idade', k.d))]],
      ['pericias', 'Perícias', B.SKILLS.map(k => it('pericia', k.n, `${k.a}${k.t ? ' · só treinada' : ''}${k.p ? ' · penalidade de armadura' : ''}`))]
    ];
  }
  function htmlRegrasBuilder() {
    return `<div class="texto-regra">
      <h3>Como o builder calcula a ficha</h3><ul>
        <li><b>Atributos</b> — escolha um método (aba Atributos). Os valores finais são modificadores (–1 a 4+), somando raça, aumentos de atributo, faixa etária e ajustes manuais.</li>
        <li><b>Perícias</b> — ½ nível + atributo + treino (+2 nos níveis 1–6, +4 nos 7–14, +6 nos 15–20). Perícias “só treinadas” ficam indisponíveis sem treino. Acrobacia, Furtividade e Ladinagem sofrem penalidade de armadura.</li>
        <li><b>Pontos de vida</b> — PV inicial da classe + Con; a cada nível, +PV/nível + Con.</li>
        <li><b>Pontos de mana</b> — PM/nível da classe × nível (+ bônus raciais, devoção ampla e ajustes).</li>
        <li><b>Defesa</b> — 10 + Des (sem Des com armadura pesada) + armadura + escudo.</li>
        <li><b>Poderes</b> — um poder por nível a partir do 2º (de classe ou geral). Os pré-requisitos são checados no nível em que o poder foi escolhido.</li>
        <li><b>Devotos</b> — recebem 1 poder concedido (clérigo, druida e frade: 2). As restrições de raça e classe por divindade vêm do <i>Deuses de Arton</i>.</li>
        <li><b>Magias</b> — limitadas ao tipo da classe (arcana ou divina; universais para todos), ao círculo máximo do nível e ao número de magias conhecidas.</li>
        <li><b>Ataques</b> — perícia (Luta/Pontaria) + bônus; dano da arma + atributo; crítico da arma, modificado pelas habilidades adicionadas ao ataque (–5 se não houver proficiência).</li>
        <li><b>Carga</b> — 10 + 2×Força espaços.</li></ul>
      <h3>Modo livre e marcações</h3>
      <p>Com o <b>modo livre</b> ligado (aba Personagem), nada é bloqueado: tudo o que sai das regras recebe a marca <span class="tag fora"><i class="ic i-av"></i> fora das regras</span> e aparece na validação da ficha. No modo estrito, opções inválidas ficam bloqueadas (<i class="ic i-no"></i>).</p>
      <h3>Devoção</h3><p>${esc(X.regrasDevocao.nota)}</p><p>${esc(X.regrasDevocao.devocaoAmpla)}</p>
      <p class="pequeno muted">Os textos são resumos de mecânica com página de referência (ex.: HdA p.54). Para o texto integral, consulte o livro.</p></div>`;
  }
  function htmlOpcionais() {
    const sec = (t, h) => `<details class="regra"><summary>${t}</summary><div class="corpo">${h}</div></details>`;
    return `<div class="texto-regra">
      ${X.opcionais.map(o => sec(`${esc(o.n)} ${fonteTag(o.src, o.p)}`, `<p>${esc(o.d)}</p>`)).join('')}
      ${sec('Métodos de geração de atributos', X.metodos.map(x => `<p><b>${esc(x.n)}</b> ${fonteTag(x.src, x.p)} ${x.opc ? '<span class="tag">opcional</span>' : ''}<br>${esc(x.d)}</p>`).join(''))}
      ${sec('Faixas etárias', X.faixas.map(f => `<p><b>${esc(f.n)}</b> (${esc(f.idade)} anos) — ${Object.entries(f.attr).map(([a, v]) => a + ' ' + sinal(v)).join(', ') || 'sem modificadores'}${f.efeitos.length ? '; ' + f.efeitos.map(esc).join('; ') : ''}</p>`).join('') + `<p class="pequeno muted">${esc(X.idadeRacas.nota)}</p>`)}
      ${sec('Objetivos heroicos', X.objetivos.map(o => { const mm = X.objetivosMec[o.n]; return `<p><b>${esc(o.n)}</b> ${fonteTag('HdA', o.p)}<br>${esc(o.d)}${mm ? `<br><i>Benefício:</i> ${esc(mm[0])} <i>Penalidade:</i> ${esc(mm[1])} <i>Conclusão:</i> ${esc(mm[2])}` : ''}</p>`; }).join(''))}
      ${sec('Papéis no grupo', X.papeis.map(p => `<p><b>${esc(p.n)}</b> ${fonteTag('HdA', p.p)}<br>${esc(p.d)}</p>`).join(''))}
      ${sec('Capangas', `<p style="white-space:pre-line">${esc(X.capangas)}</p>`)}
      ${sec('Autoridade eclesiástica', `<p>${esc(X.autoridadeBase)}</p>` + Object.entries(X.autoridades).map(([d, t]) => `<p><b>${esc(d)}.</b> ${esc(t)}</p>`).join(''))}
    </div>`;
  }
  function rCompendio(m) {
    const cats = catsCompendio();
    const q = norm(CP.q);
    let lista = null, titulo = '';
    if (q.length >= 2) {
      lista = []; cats.forEach(([id, n, arr]) => (arr || []).forEach(e => { if (norm(e.n).includes(q) || norm(e.sub).includes(q) || norm(e.busca).includes(q)) lista.push({ ...e, cat: n }); }));
      lista.sort((a, b) => (norm(b.n).includes(q) - norm(a.n).includes(q)) || a.n.localeCompare(b.n));
      titulo = `Busca: “${esc(CP.q)}” — ${lista.length} resultado(s)`;
    } else { const c = cats.find(x => x[0] === CP.cat) || cats[0]; lista = c[2]; titulo = c[1]; }
    const ent = e => { const k = e.t + '|' + (e.nome || e.n) + '|' + (e.x || ''); return `<details class="ent" data-k="${esc(k)}" ${CP.aberto === k ? 'open' : ''}><summary><span class="nm">${esc(e.n)}</span>${e.cat ? ` <span class="tag">${esc(e.cat)}</span>` : ''} <span class="muted pequeno">${esc(e.sub || '')}</span></summary><div class="corpo">${CP.aberto === k ? defHtml(e.t, e.nome || e.n, e.x) : ''}</div></details>`; };
    m.innerHTML = `<h2>Compêndio</h2>
      <div class="compendio">
        <nav class="cp-cats">${cats.map(([id, n, arr]) => `<button class="${CP.cat === id && q.length < 2 ? 'sel' : ''}" data-cat="${id}">${esc(n)}${arr ? ` <span class="muted">${arr.length}</span>` : ''}</button>`).join('')}</nav>
        <div class="cp-corpo">
          <input id="cpBusca" type="search" placeholder="Buscar em todos os livros (nome ou texto)…" value="${esc(CP.q)}">
          <h3 class="cp-titulo">${titulo}</h3>
          ${lista ? lista.slice(0, CP.lim).map(ent).join('') + (lista.length > CP.lim ? `<button class="btn mini" id="cpMais">Mostrar mais (${lista.length - CP.lim})</button>` : '') + (!lista.length ? '<p class="muted">Nada encontrado.</p>' : '')
            : CP.cat === 'regras' ? htmlRegrasBuilder() : htmlOpcionais()}
        </div></div>`;
    const busca = m.querySelector('#cpBusca');
    busca.oninput = () => { CP.q = busca.value; CP.lim = 60; const pos = busca.selectionStart; rCompendio(m); const b = m.querySelector('#cpBusca'); b.focus(); b.setSelectionRange(pos, pos); };
    m.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { CP.cat = b.dataset.cat; CP.q = ''; CP.lim = 60; CP.aberto = ''; rCompendio(m); window.scrollTo(0, 0); });
    const mais = m.querySelector('#cpMais'); if (mais) mais.onclick = () => { CP.lim += 100; rCompendio(m); };
    m.querySelectorAll('details.ent').forEach(d => d.addEventListener('toggle', () => {
      if (d.open) { const [t, n, x] = d.dataset.k.split('|'); CP.aberto = d.dataset.k; const c = d.querySelector('.corpo'); if (!c.innerHTML) c.innerHTML = defHtml(t, n, x); }
      else if (CP.aberto === d.dataset.k) CP.aberto = '';
    }));
  }

  // versão pública: o " …" que fecha cada resumo vira uma marca "resumo" que explica onde está a regra completa
  const RESUMO_RE = / …(?=\s|$)/;
  function marcaResumos(raiz) {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, { acceptNode: n => RESUMO_RE.test(n.nodeValue) && n.parentElement && !n.parentElement.closest('.resumo-tag, .resumo-nota, script, style, textarea, select, option') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const ns = []; while (w.nextNode()) ns.push(w.currentNode);
    ns.forEach(n => {
      const partes = n.nodeValue.split(RESUMO_RE), frag = document.createDocumentFragment();
      partes.forEach((t, i) => { if (t) frag.append(t); if (i < partes.length - 1) { const b = document.createElement('span'); b.className = 'resumo-tag'; b.setAttribute('role', 'button'); b.tabIndex = 0; b.title = 'Resumo: toque para saber onde ler a regra completa'; b.textContent = 'resumo'; frag.append(' ', b); } });
      n.replaceWith(frag);
    });
  }
  let marcaPend = false;
  if (typeof MutationObserver === 'function') new MutationObserver(() => { if (marcaPend) return; marcaPend = true; requestAnimationFrame(() => { marcaPend = false; marcaResumos(document.body); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  const abreResumo = (e, t) => {
    e.preventDefault(); e.stopPropagation();
    const prox = t.nextElementSibling; if (prox && prox.classList.contains('resumo-nota')) { prox.remove(); return; }
    const nota = document.createElement('span'); nota.className = 'resumo-nota';
    nota.textContent = 'Texto resumido: esta versão do site traz só um resumo das regras. A regra completa está no livro e na página indicados junto do nome (ex.: "Tormenta20 p. 44").';
    t.after(nota);
  };
  document.addEventListener('click', e => { const t = e.target.closest('.resumo-tag'); if (t) abreResumo(e, t); else if (e.target.closest('.resumo-nota')) e.stopPropagation(); }, true);
  document.addEventListener('keydown', e => { const t = e.target.closest && e.target.closest('.resumo-tag'); if (t && (e.key === 'Enter' || e.key === ' ')) abreResumo(e, t); }, true);

  abertura();
  render();
})();
