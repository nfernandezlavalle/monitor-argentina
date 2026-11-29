/* Tablero de Control Argentina — landing ("Inicio"): circle with the map and four groups */
(function () {
  'use strict';
  const M = window.MDA;

  const X = {
    es: {
      tabHome: 'Inicio',
      hero: '¿Cómo leer la economía argentina?',
      intro: 'Cuatro piezas alcanzan para entender dónde está parada la economía: cuánto produce y crece, cuánto vale el peso, cuánto debe el Estado y cómo se maneja el dinero. Elegí una pieza del círculo para ver sus indicadores y entrar a cada gráfico.',
      ver: 'Ver gráfico', elegi: 'Tocá una pieza del círculo',
      groups: {
        actividad: ['Actividad y crecimiento', 'Cuánto produce la economía, cuánto vende al mundo y cuánto ganan los trabajadores.'],
        tc: ['Tipo de cambio', 'Cuánto vale el peso frente al dólar, dentro de qué bandas se mueve y cuánto confía el mercado.'],
        deuda: ['Deuda', 'Cuánto deben el Tesoro y el Banco Central, en qué moneda, y si el Estado gasta más de lo que recauda.'],
        monetaria: ['Política monetaria', 'Inflación, tasas de interés y cuánto dinero y crédito circula en la economía.']
      },
      items: {
        emae: ['Actividad mensual (EMAE)', 'El "PIB del mes": muestra si la economía se expande o se achica.', 'interanual'],
        pib: ['Crecimiento del PIB', 'Variación del PIB real contra el mismo trimestre del año anterior.', 'interanual'],
        comercio: ['Comercio exterior', 'Exportaciones, importaciones y saldo comercial en dólares.', 'saldo últimos 12 meses, M USD'],
        salarios: ['Salarios (RIPTE)', 'Si los sueldos formales le ganan o pierden contra la inflación.', 'real, interanual'],
        cotizaciones: ['Cotizaciones del dólar', 'Oficial, mayorista, blue, MEP, CCL, tarjeta y cripto.', 'mayorista, $ por USD'],
        bandas: ['Bandas cambiarias', 'El piso y el techo dentro de los que flota el dólar mayorista.', 'margen hasta el techo'],
        brecha: ['Brecha cambiaria', 'Cuánto más caros están los dólares financieros que el mayorista.', 'brecha CCL'],
        riesgo: ['Riesgo país', 'Lo que el mercado le cobra de más a la Argentina para prestarle.', 'puntos básicos'],
        reservas: ['Reservas', 'Los dólares del Banco Central, brutos y netos de pasivos.', 'netas, M USD'],
        consolidada: ['Deuda consolidada', 'Deuda del Tesoro más la del BCRA, sin contar lo que se deben entre ellos.', 'M USD'],
        tesoro: ['Deuda del Tesoro', 'Deuda bruta del Estado nacional por instrumento y moneda.', 'M USD'],
        bcra: ['Deuda del BCRA', 'Títulos y pases que paga intereses el Banco Central.', 'M USD'],
        composicion: ['Composición de la deuda', 'Abrí la deuda por instrumento, moneda y año de vencimiento.', 'del Tesoro en moneda extranjera'],
        fiscal: ['Resultado fiscal', 'Si el Estado nacional gasta más o menos de lo que recauda, antes y después de intereses.', 'financiero, % PIB 12 meses'],
        inflacion: ['Inflación', 'IPC general, núcleo y precios mayoristas, mes a mes.', 'IPC del último mes'],
        tasas: ['Tasas de interés', 'TAMAR, BADLAR y plazo fijo, comparadas con la inflación.', 'TAMAR, TNA'],
        indices: ['UVA y CER', 'Los índices que ajustan créditos, bonos y plazos fijos por inflación.', 'UVA, interanual'],
        dinero: ['Dinero y crédito', 'Base monetaria, depósitos y préstamos en pesos.', 'préstamos en pesos, real interanual'],
        dolaresBancos: ['Dólares en los bancos', 'Depósitos y préstamos en dólares del sector privado.', 'depósitos, M USD'],
        cajaTesoro: ['Depósitos del Tesoro en el BCRA', 'La caja en pesos que usa el Tesoro para pagar deuda.', 'billones de $']
      }
    },
    en: {
      tabHome: 'Home',
      hero: 'How to read the Argentine economy?',
      intro: 'Four pieces are enough to see where the economy stands: how much it produces and grows, what the peso is worth, how much the state owes and how money is managed. Pick a piece of the circle to see its indicators and open each chart.',
      ver: 'View chart', elegi: 'Tap a piece of the circle',
      groups: {
        actividad: ['Activity and growth', 'How much the economy produces, sells abroad, and what workers earn.'],
        tc: ['Exchange rate', 'What the peso is worth against the dollar, the band it moves in, and how much markets trust it.'],
        deuda: ['Debt', 'What the Treasury and the Central Bank owe, in which currency, and whether the state spends more than it collects.'],
        monetaria: ['Monetary policy', 'Inflation, interest rates, and how much money and credit circulate.']
      },
      items: {
        emae: ['Monthly activity (EMAE)', 'The "monthly GDP": shows whether the economy grows or shrinks.', 'year on year'],
        pib: ['GDP growth', 'Real GDP versus the same quarter a year earlier.', 'year on year'],
        comercio: ['Foreign trade', 'Exports, imports and the trade balance in dollars.', '12-month balance, USD M'],
        salarios: ['Wages (RIPTE)', 'Whether formal wages beat inflation.', 'real, year on year'],
        cotizaciones: ['Dollar rates', 'Official, wholesale, blue, MEP, CCL, card and crypto.', 'wholesale, ARS per USD'],
        bandas: ['Exchange-rate bands', 'The floor and ceiling within which the wholesale dollar floats.', 'room to the ceiling'],
        brecha: ['Exchange-rate gap', 'How much pricier financial dollars are than the wholesale rate.', 'CCL gap'],
        riesgo: ['Country risk', 'The extra yield markets demand to lend to Argentina.', 'basis points'],
        reservas: ['Reserves', 'Central Bank dollars, gross and net of liabilities.', 'net, USD M'],
        consolidada: ['Consolidated debt', 'Treasury plus Central Bank debt, netting out what they owe each other.', 'USD M'],
        tesoro: ['Treasury debt', 'Gross national government debt by instrument and currency.', 'USD M'],
        bcra: ['Central Bank debt', 'Interest-bearing securities and repos of the Central Bank.', 'USD M'],
        composicion: ['Debt composition', 'Break debt down by instrument, currency and maturity year.', 'of Treasury debt in foreign currency'],
        fiscal: ['Fiscal balance', 'Whether the national state spends more or less than it collects, before and after interest.', 'overall, % GDP 12 months'],
        inflacion: ['Inflation', 'Headline CPI, core and wholesale prices, month by month.', 'CPI, latest month'],
        tasas: ['Interest rates', 'TAMAR, BADLAR and time deposits, compared with inflation.', 'TAMAR, annual rate'],
        indices: ['UVA and CER', 'The indices that adjust loans, bonds and deposits for inflation.', 'UVA, year on year'],
        dinero: ['Money and credit', 'Monetary base, peso deposits and loans.', 'peso loans, real year on year'],
        dolaresBancos: ['Dollars in banks', 'Private-sector dollar deposits and loans.', 'deposits, USD M'],
        cajaTesoro: ['Treasury deposits at the Central Bank', 'The peso cash the Treasury uses to pay debt.', 'ARS trillions']
      }
    }
  };
  const x = () => X[M.state.lang];

  // Group order clockwise from the top; colors from the palette.
  const GROUPS = [
    { id: 'actividad', color: 'var(--g1)', items: ['emae', 'pib', 'comercio', 'salarios'] },
    { id: 'tc', color: 'var(--g2)', items: ['cotizaciones', 'bandas', 'brecha', 'riesgo', 'reservas'] },
    { id: 'deuda', color: 'var(--g3)', items: ['consolidada', 'tesoro', 'bcra', 'composicion', 'fiscal'] },
    { id: 'monetaria', color: 'var(--g4)', items: ['inflacion', 'tasas', 'indices', 'dinero', 'dolaresBancos', 'cajaTesoro'] }
  ];
  const LINK = {
    emae: ['actividad', 'sec-actividad'], pib: ['actividad', 'sec-pib'], comercio: ['actividad', 'sec-comercio'], salarios: ['actividad', 'sec-salarios'],
    cotizaciones: ['tc', 'sec-fxPrecios'], bandas: ['tc', 'sec-fxBandas'], brecha: ['tc', 'sec-fxBrecha'], riesgo: ['tc', 'sec-fxRiesgo'], reservas: ['reservas', 'reservas'],
    consolidada: ['resumen', 'consolidada'], tesoro: ['resumen', 'tesoro'], bcra: ['resumen', 'bcra'], composicion: ['composicion', null], fiscal: ['fiscal', 'sec-fiscal'],
    inflacion: ['pesos', 'sec-inflacion'], tasas: ['pesos', 'sec-tasas'], indices: ['pesos', 'sec-indices'], dinero: ['pesos', 'sec-dinero'], dolaresBancos: ['pesos', 'sec-dineroUsd'], cajaTesoro: ['pesos', 'sec-tesoroBcra']
  };

  // ---------- Metrics: latest value + sparkline ----------
  const nf = (d) => M.nf(d);
  const pctS = (v, d) => (v === null || v === undefined || isNaN(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(d === undefined ? 1 : d).format(Math.abs(v)) + '%');
  const lastN = (arr, n) => arr.filter((v) => v !== null && v !== undefined && !isNaN(v)).slice(-n);
  const lastOf = (rows, k) => { for (let i = rows.length - 1; i >= 0; i--) if (rows[i][k] !== null && rows[i][k] !== undefined && !isNaN(rows[i][k])) return rows[i]; return null; };

  function metric(key) {
    const MD = window.MDA_MACRO && window.MDA_MACRO.data ? window.MDA_MACRO.data() : null;
    const DD = M.data ? M.data() : null;
    if (!MD || !DD) return { v: '—', s: [] };
    const A = MD.act, P = MD.pesos, F = MD.fx, S = DD.serie, Q = MD.pib;
    const col = (rows, k, n) => lastN(rows.map((r) => r[k]), n || 36);
    const fxWeekly = (k) => lastN(F.filter((r, i) => i % 5 === 0 || i === F.length - 1).map((r) => (typeof k === 'function' ? k(r) : r[k])), 80);
    const sv = (k) => { const r = lastOf(S, k); return r ? r[k] : null; };
    switch (key) {
      case 'emae': { const r = lastOf(A, 'emae_ia'); return { v: pctS(r && r.emae_ia), s: col(A, 'emae_desest') }; }
      case 'pib': { const q = Q.filter((z) => z.ia !== null).slice(-1)[0]; return { v: pctS(q && q.ia), s: lastN(Q.map((z) => z.ia), 16), bars: true }; }
      case 'comercio': { const r = lastOf(A, 'saldo_comercial_12'); return { v: r ? nf(0).format(r.saldo_comercial_12) : '—', s: col(A, 'saldo_comercial', 24), bars: true }; }
      case 'salarios': { const r = lastOf(A, 'ripte_real_ia'); return { v: pctS(r && r.ripte_real_ia), s: col(A, 'ripte_real') }; }
      case 'cotizaciones': { const r = lastOf(F, 'mayorista'); return { v: r ? nf(0).format(r.mayorista) : '—', s: fxWeekly('mayorista') }; }
      case 'bandas': { const r = lastOf(F, 'banda_techo'); return { v: r ? nf(1).format((r.banda_techo / r.mayorista - 1) * 100) + '%' : '—', s: fxWeekly((z) => (z.banda_techo && z.mayorista ? (z.banda_techo / z.mayorista - 1) * 100 : null)) }; }
      case 'brecha': { const r = lastOf(F, 'brecha_ccl'); return { v: pctS(r && r.brecha_ccl), s: fxWeekly('brecha_ccl') }; }
      case 'riesgo': { const r = lastOf(F, 'riesgo_pais'); return { v: r ? nf(0).format(r.riesgo_pais) : '—', s: fxWeekly('riesgo_pais') }; }
      case 'reservas': return { v: nf(0).format(sv('res_netas_usd')), s: col(S, 'res_netas_usd') };
      case 'consolidada': return { v: nf(0).format(sv('consolidada_usd')), s: col(S, 'consolidada_usd') };
      case 'tesoro': return { v: nf(0).format(sv('tesoro_usd')), s: col(S, 'tesoro_usd') };
      case 'bcra': return { v: nf(0).format(sv('bcra_deuda_usd')), s: col(S, 'bcra_deuda_usd') };
      case 'composicion': {
        const sh = DD.tesoro.map((t) => (+t.moneda_extranjera_usd && +t.deuda_bruta_usd ? (+t.moneda_extranjera_usd / +t.deuda_bruta_usd) * 100 : null));
        const l = lastN(sh, 36); return { v: l.length ? nf(1).format(l[l.length - 1]) + '%' : '—', s: l };
      }
      case 'fiscal': { const r = lastOf(A, 'resultado_financiero_pib'); return { v: r ? nf(2).format(r.resultado_financiero_pib) + '%' : '—', s: col(A, 'resultado_financiero_pib') }; }
      case 'inflacion': { const r = lastOf(P, 'ipc_m'); return { v: r ? nf(1).format(r.ipc_m) + '%' : '—', s: col(P, 'ipc_m', 24), bars: true }; }
      case 'tasas': { const r = lastOf(P, 'tamar'); return { v: r ? nf(1).format(r.tamar) + '%' : '—', s: col(P, 'tamar', 24) }; }
      case 'indices': { const r = lastOf(P, 'uva'); const i = P.indexOf(r); const p = P[i - 12]; return { v: r && p ? pctS((r.uva / p.uva - 1) * 100) : '—', s: col(P, 'uva') }; }
      case 'dinero': {
        const r = lastOf(P, 'prestamos_pesos'); const i = P.indexOf(r); const p = P[i - 12];
        const real = (z) => (z && z.prestamos_pesos ? z.prestamos_pesos * MD.defl(z.mes) : null);
        return { v: r && p ? pctS((real(r) / real(p) - 1) * 100) : '—', s: lastN(P.map(real), 36) };
      }
      case 'dolaresBancos': { const r = lastOf(P, 'depositos_usd'); return { v: r ? nf(0).format(r.depositos_usd) : '—', s: col(P, 'depositos_usd') }; }
      case 'cajaTesoro': { const r = lastOf(P, 'depositos_tesoro_bcra'); return { v: r ? nf(1).format(r.depositos_tesoro_bcra / 1e6) : '—', s: lastN(P.map((z) => (z.depositos_tesoro_bcra ? z.depositos_tesoro_bcra / 1e6 : null)), 24), bars: true }; }
      default: return { v: '—', s: [] };
    }
  }
  // Headline shown inside each ring piece
  const HEAD = { actividad: 'emae', tc: 'cotizaciones', deuda: 'consolidada', monetaria: 'inflacion' };
  const HEADLBL = {
    es: { actividad: 'EMAE interanual', tc: 'Mayorista $/USD', deuda: 'Consolidada M USD', monetaria: 'Inflación mensual' },
    en: { actividad: 'EMAE y/y', tc: 'Wholesale ARS/USD', deuda: 'Consolidated USD M', monetaria: 'Monthly inflation' }
  };

  function spark(vals, color, bars) {
    const W = 132, H = 38, ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('aria-hidden', 'true');
    if (vals.length < 2) return svg;
    let lo = Math.min(...vals), hi = Math.max(...vals);
    if (bars) { lo = Math.min(0, lo); hi = Math.max(0, hi); }
    if (lo === hi) hi = lo + 1;
    const y = (v) => H - 3 - ((v - lo) / (hi - lo)) * (H - 6);
    if (bars) {
      const bw = W / vals.length;
      vals.forEach((v, i) => { const r = document.createElementNS(ns, 'rect'); r.setAttribute('x', i * bw + bw * 0.15); r.setAttribute('width', bw * 0.7); r.setAttribute('y', Math.min(y(v), y(0))); r.setAttribute('height', Math.max(1, Math.abs(y(v) - y(0)))); r.setAttribute('fill', color); r.setAttribute('opacity', v < 0 ? 0.45 : 0.9); svg.append(r); });
    } else {
      const d = vals.map((v, i) => (i ? 'L' : 'M') + ((i / (vals.length - 1)) * (W - 4) + 2).toFixed(1) + ',' + y(v).toFixed(1)).join('');
      const area = document.createElementNS(ns, 'path'); area.setAttribute('d', d + `L${W - 2},${H}L2,${H}Z`); area.setAttribute('fill', color); area.setAttribute('opacity', 0.12); svg.append(area);
      const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', color); p.setAttribute('stroke-width', 2); p.setAttribute('stroke-linejoin', 'round'); svg.append(p);
      const c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', W - 2); c.setAttribute('cy', y(vals[vals.length - 1])); c.setAttribute('r', 3); c.setAttribute('fill', color); svg.append(c);
    }
    return svg;
  }

  // ---------- Circle ----------
  let sel = null;
  function wheel(container) {
    const S = 560, c = S / 2, R = 262, r = 160, gap = 2.2;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = d3.select(container).append('svg').attr('viewBox', `0 0 ${S} ${S}`).attr('class', 'mda-wheel').attr('role', 'group').attr('aria-label', x().hero);
    const arc = d3.arc().innerRadius(r).outerRadius(R).cornerRadius(10).padAngle((gap * Math.PI) / 180);
    const g = svg.append('g').attr('transform', `translate(${c},${c})`);
    // center: disc + map
    g.append('circle').attr('r', r - 14).attr('class', 'mda-wheel-core');
    const map = window.MDA_MAPA;
    if (map) {
      const h = (r - 14) * 1.62, k = h / map.h, w = map.w * k;
      const mg = g.append('g').attr('transform', `translate(${-w / 2 + 4},${-h / 2}) scale(${k})`).attr('class', 'mda-map');
      mg.append('path').attr('d', map.ar);
      mg.append('path').attr('d', map.mv);
    }
    GROUPS.forEach((grp, i) => {
      const a0 = -Math.PI / 4 + (i * Math.PI) / 2, a1 = a0 + Math.PI / 2; // top piece centered at 12 o'clock
      const mid = (a0 + a1) / 2;
      const active = sel === grp.id;
      const off = active ? 12 : 0;
      const piece = g.append('g').attr('class', 'mda-piece' + (active ? ' is-active' : '') + (sel && !active ? ' is-dim' : ''))
        .attr('transform', `translate(${Math.sin(mid) * off},${-Math.cos(mid) * off})`)
        .attr('tabindex', 0).attr('role', 'button').attr('aria-pressed', active ? 'true' : 'false').attr('aria-label', x().groups[grp.id][0]);
      piece.append('path').attr('d', arc({ startAngle: a0, endAngle: a1 })).style('fill', grp.color);
      const tr = (r + R) / 2, tx = Math.sin(mid) * tr, ty = -Math.cos(mid) * tr;
      const t = piece.append('text').attr('x', tx).attr('y', ty).attr('text-anchor', 'middle').attr('class', 'mda-piece-label');
      const words = x().groups[grp.id][0].split(' ');
      const lines = words.length > 2 ? [words.slice(0, 1).join(' '), words.slice(1).join(' ')] : words.length === 2 && words.join(' ').length > 12 ? words : [words.join(' ')];
      const m = metric(HEAD[grp.id]);
      const y0 = -((lines.length - 1) * 17 + 30) / 2 + 4;
      lines.forEach((ln, j) => t.append('tspan').attr('x', tx).attr('dy', j ? 17 : y0).text(ln));
      piece.append('text').attr('x', tx).attr('y', ty + y0 + (lines.length - 1) * 17 + 26).attr('text-anchor', 'middle').attr('class', 'mda-piece-value').text(m.v);
      piece.append('text').attr('x', tx).attr('y', ty + y0 + (lines.length - 1) * 17 + 41).attr('text-anchor', 'middle').attr('class', 'mda-piece-sub').text(HEADLBL[M.state.lang][grp.id]);
      const pick = () => { sel = grp.id; render(); const p = document.getElementById('mda-group-panel'); if (p && window.innerWidth <= 860) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      piece.on('click', pick).on('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
    });
    void ns;
  }

  function groupPanel(host) {
    const grp = GROUPS.find((gg) => gg.id === sel);
    host.replaceChildren();
    if (!grp) { host.append(M.el('p', { class: 'mda-def mda-pick' }, x().elegi)); return; }
    const [h, d] = x().groups[grp.id];
    const head = M.el('div', { class: 'mda-group-head' }, M.el('h2', {}, h), M.el('p', { class: 'mda-def' }, d));
    head.style.setProperty('--gc', grp.color);
    host.append(head);
    const list = M.el('div', { class: 'mda-items' });
    grp.items.forEach((k) => {
      const [title, desc, unitTxt] = x().items[k];
      const m = metric(k);
      const a = M.el('a', { class: 'mda-item', href: '#' + LINK[k][0] });
      a.style.setProperty('--gc', grp.color);
      const txt = M.el('div', { class: 'mda-item-txt' }, M.el('span', { class: 'mda-item-title' }, title), M.el('span', { class: 'mda-item-desc' }, desc));
      const num = M.el('div', { class: 'mda-item-num' }, M.el('span', { class: 'mda-item-value' }, m.v), M.el('span', { class: 'mda-item-unit' }, unitTxt));
      const sp = M.el('div', { class: 'mda-item-spark' }); sp.append(spark(m.s, grp.color, m.bars));
      a.append(txt, M.el('div', { class: 'mda-item-right' }, num, sp), M.el('span', { class: 'mda-item-go' }, x().ver + ' →'));
      a.addEventListener('click', (ev) => { ev.preventDefault(); M.go(LINK[k][0], LINK[k][1]); });
      list.append(a);
    });
    host.append(list);
  }

  function render() {
    const panel = document.getElementById('panel-inicio');
    if (!panel) return;
    if (!sel) sel = 'actividad';
    panel.replaceChildren();
    const hero = M.el('div', { class: 'mda-hero' }, M.el('h2', { class: 'mda-hero-title' }, x().hero), M.el('p', { class: 'mda-hero-intro' }, x().intro));
    panel.append(hero);
    const grid = M.el('div', { class: 'mda-landing' });
    const w = M.el('div', { class: 'mda-wheel-wrap' });
    const side = M.el('div', { class: 'mda-group-panel', id: 'mda-group-panel' });
    grid.append(w, side); panel.append(grid);
    wheel(w);
    groupPanel(side);
  }

  window.MDA_LANDING = { text: X, render: render };
})();
