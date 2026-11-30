/* Tablero de Control Argentina — static site / installable web app */
(function () {
  'use strict';

  // ---------- Texts ----------
  const T = {
    es: {
      title: 'Tablero de Control Argentina', month: 'Mes', compare: 'Comparar con', currency: 'Moneda',
      usdOption: 'Millones de USD', arsOption: 'Billones de pesos', tabSummary: 'Monitor de la deuda', tabComposition: 'Composición de la deuda',
      gActividad: 'Actividad y crecimiento', gTc: 'Tipo de cambio', gDeuda: 'Deuda', gMonetaria: 'Política monetaria',
      view_tc: 'Dólar y bandas', view_reservas: 'Reservas', view_resumen: 'Monitor de la deuda', view_composicion: 'Composición de la deuda', view_fiscal: 'Resultado fiscal',
      compTitle: 'Composición', compIntro: 'Elegí qué mirar y cómo abrirlo. Usa el mes y la moneda de arriba; el perfil de vencimientos del Tesoro es el último publicado por la Secretaría de Finanzas.',
      indicator: 'Indicador', breakdown: 'Abrir por', byInstrument: 'Instrumento', byCurrency: 'Moneda', byMaturity: 'Año de vencimiento',
      total: 'Total', category: 'Categoría', amount: 'Monto', share: '% del total',
      methodTitle: 'Metodología, fuentes y advertencias', install: 'Instalar app',
      footer: 'Datos: BCRA, INDEC, Secretarías de Finanzas y de Hacienda, y ArgentinaDatos. Los supuestos de reservas netas son propios.',
      unitUSD: 'millones de USD', unitARS: 'billones de $',
      bcraDebt: 'Deuda del BCRA', treasuryDebt: 'Deuda del Tesoro', reserves: 'Reservas internacionales', consolidated: 'Deuda consolidada',
      updated: (d) => 'Datos actualizados al ' + d + '.',
      lead: (mes, v, u, dir, dv, comp, rn) => `En ${mes}, la deuda consolidada del Tesoro y el BCRA era de ${v} ${u}, ${dir} ${dv} ${u} frente a ${comp}. Las reservas netas eran de ${rn} ${u}.`,
      up: 'con un aumento de', down: 'con una baja de', vs: 'vs',
      sec: {
        bcra: ['1. Deuda del BCRA', 'Pasivos remunerados del Banco Central: los títulos que emite (LELIQ hasta 2024, BOPREAL hoy) y los pases pasivos. No incluye la base monetaria ni los encajes.'],
        tesoro: ['2. Deuda del Tesoro', 'Deuda bruta de la Administración Central según la Secretaría de Finanzas. Incluye la deuda del Tesoro que está en manos del BCRA.'],
        reservas: ['3. Reservas internacionales', 'Por defecto, las netas restan a las brutas los encajes en dólares de los bancos, el swap con China, los REPO con bancos internacionales y el swap con EE.UU. activado. Debajo del gráfico podés elegir qué se resta.'],
        consolidada: ['4. Deuda consolidada', 'Deuda del Tesoro más deuda del BCRA, menos los títulos y adelantos del Tesoro que el BCRA tiene en cartera (a su valor en el balance del BCRA).']
      },
      m: {
        bcra_deuda: 'Deuda del BCRA', bcra_titulos: 'Títulos del BCRA (LELIQ, BOPREAL)', bcra_pases: 'Pases pasivos',
        tesoro: 'Deuda bruta del Tesoro', tesoro_local: 'En moneda local', letras: 'Letras del Tesoro (LECAP y otras)',
        res_brutas: 'Reservas brutas', res_netas: 'Reservas netas', res_restas: 'Pasivos restados (brutas menos netas)',
        consolidada: 'Deuda consolidada', suma: 'Tesoro + BCRA, sin consolidar', tenencias: 'Deuda del Tesoro en el BCRA (se resta)',
        titulos_short: 'Títulos', tesoro_short: 'Deuda bruta', solo_tesoro: 'Solo Tesoro', suma_short: 'Tesoro + BCRA'
      },
      c: {
        bopreal: 'BOPREAL (títulos en moneda extranjera)', bcraTitPesos: 'Títulos del BCRA en pesos', bcraTitSinAp: 'Títulos del BCRA (sin apertura)', pases: 'Pases pasivos del BCRA',
        me: 'Moneda extranjera', pesosNoCer: 'Pesos no ajustables por CER', pesosCer: 'Pesos ajustables por CER', bcraTitSinApMon: 'Títulos del BCRA sin apertura por moneda', pasesSinApMon: 'Pases del BCRA, sin apertura por moneda',
        bonosPesos: 'Bonos en pesos', bonosME: 'Bonos en moneda extranjera', li: 'Letras Intransferibles (en el BCRA)', letras: 'Letras del Tesoro (LECAP y otras)', fmi: 'FMI', otrosOI: 'Otros organismos internacionales',
        otrosPrest: 'Otros préstamos', at: 'Adelantos transitorios del BCRA', otrosTes: 'Otros (corto plazo y deuda no regularizada)', noReg: 'Deuda no regularizada',
        oro: 'Oro', divisas: 'Divisas', colocaciones: 'Colocaciones realizables en divisas', derivados: 'Derivados sobre reservas', convenios: 'Convenios multilaterales de crédito', divisasYOtros: 'Divisas y otros activos en moneda extranjera',
        resta: '(−) Deuda del Tesoro en el BCRA',
        g_Bonos: 'Bonos', 'g_Letras del Tesoro': 'Letras del Tesoro', 'g_Letras Intransferibles (BCRA)': 'Letras Intransferibles (BCRA)', g_FMI: 'FMI', 'g_Otros organismos internacionales': 'Otros organismos internacionales',
        'g_Otros préstamos': 'Otros préstamos', 'g_Adelantos transitorios (BCRA)': 'Adelantos transitorios (BCRA)', g_pases: 'Pases pasivos del BCRA', g_bopreal: 'BOPREAL', g_bcraTitPesos: 'Títulos del BCRA en pesos', g_bcraTit: 'Títulos del BCRA',
        'g_Encajes en USD': 'Encajes en USD', 'g_REPO con bancos internacionales': 'REPO con bancos internacionales', 'g_Swap con China': 'Swap con China', 'g_Swap con el Tesoro de EE.UU.': 'Swap con el Tesoro de EE.UU.', g_otros: 'Otros pasivos',
        y_vista: 'A la vista', y_sindato: 'Sin dato', y_mas: 'y más'
      },
      notes: {
        'sin-tesoro': 'La Secretaría de Finanzas todavía no publicó la deuda del Tesoro de este mes: elegí un mes anterior.',
        'reservas-moneda': 'El balance del BCRA no abre las reservas por moneda: se separa el oro del resto de los activos externos.',
        'reservas-vencimiento': 'Las reservas no vencen: se muestran los pasivos que se restan para llegar a las netas, según cuándo vencen (encajes a la vista, REPO en 2028, swap con China renovado en 2026 por cinco años).',
        'bcra-vencimiento': 'Los pases vencen en días y se ubican en el año del mes elegido. BOPREAL: la Serie 4 (unos USD 845 millones) vence en 2028 y el resto, Serie 1, en octubre de 2027; la división es una estimación. Los títulos del BCRA en pesos no tienen dato de vencimiento.',
        'bcra-moneda': 'Los pases pasivos no se abren por moneda en el balance. Antes de 2026 el balance tampoco separa los títulos del BCRA por moneda.',
        'tesoro-vencimiento': (f) => `Vencimientos de capital de la deuda en situación de pago normal al ${f}; el primer año cubre solo los meses restantes. No depende del mes elegido arriba.`,
        'consolidada-vencimiento': 'Suma los vencimientos del Tesoro (sin las Letras Intransferibles ni los adelantos, que son con el BCRA) y los del BCRA. Los otros bonos del Tesoro que tiene el BCRA siguen incluidos porque no hay apertura por vencimiento.',
        'consolidada-instrumento': 'La deuda del Tesoro en el BCRA se resta a su valor en el balance del BCRA, que es menor al nominal.',
        'consolidada-moneda': 'La deuda del Tesoro en el BCRA se resta en una línea aparte porque incluye bonos en pesos y en dólares sin apertura.'
      },
      method: [
        'Balance del BCRA: Estados Resumidos de Activos y Pasivos, serie semanal. Cada mes toma el último balance publicado en ese mes (en diciembre suele ser el del día 23).',
        'Deuda del Tesoro: Boletín mensual de deuda de la Secretaría de Finanzas, en millones de USD al tipo de cambio oficial. Los últimos meses son preliminares.',
        'Conversión: los pasivos del BCRA se pasan a dólares, y la deuda del Tesoro a pesos, con el tipo de cambio A3500 de la fecha del balance de cada mes.',
        'Reservas netas: el swap con China se toma fijo en USD 18.291 millones; los REPO en USD 1.000 millones desde ene-2025, 3.000 desde jun-2025 y 6.000 desde ene-2026; el swap con EE.UU. figura en cero por falta de fechas firmes. Son supuestos propios, no datos oficiales.',
        'Consolidación: el BCRA registra las Letras Intransferibles muy por debajo de su valor nominal, así que restar su valor contable hace que la deuda consolidada sea mayor que si se restara el nominal. Tomala como orden de magnitud.',
        'Fuentes: bcra.gob.ar (Estados Resumidos de Activos y Pasivos; API de estadísticas monetarias) y argentina.gob.ar/economia/finanzas (datos mensuales y trimestrales de la deuda).'
      ],
      months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
      locale: 'es-AR', noData: 'Sin datos para esta combinación.', loadError: 'No se pudieron cargar los datos.'
    },
    en: {
      title: 'Argentina Dashboard', month: 'Month', compare: 'Compare with', currency: 'Currency',
      usdOption: 'USD millions', arsOption: 'ARS trillions', tabSummary: 'Debt monitor', tabComposition: 'Debt composition',
      gActividad: 'Activity and growth', gTc: 'Exchange rate', gDeuda: 'Debt', gMonetaria: 'Monetary policy',
      view_tc: 'Dollar and bands', view_reservas: 'Reserves', view_resumen: 'Debt monitor', view_composicion: 'Debt composition', view_fiscal: 'Fiscal balance',
      compTitle: 'Composition', compIntro: 'Pick what to look at and how to break it down. It uses the month and currency above; the Treasury maturity profile is the latest one published by the Finance Secretariat.',
      indicator: 'Indicator', breakdown: 'Break down by', byInstrument: 'Instrument', byCurrency: 'Currency', byMaturity: 'Maturity year',
      total: 'Total', category: 'Category', amount: 'Amount', share: '% of total',
      methodTitle: 'Methodology, sources and caveats', install: 'Install app',
      footer: 'Data: BCRA, INDEC, Argentina\'s Finance and Treasury Secretariats, and ArgentinaDatos. Net-reserve assumptions are our own.',
      unitUSD: 'USD millions', unitARS: 'ARS trillions',
      bcraDebt: 'Central Bank debt', treasuryDebt: 'Treasury debt', reserves: 'International reserves', consolidated: 'Consolidated debt',
      updated: (d) => 'Data updated as of ' + d + '.',
      lead: (mes, v, u, dir, dv, comp, rn) => `In ${mes}, consolidated Treasury and Central Bank debt stood at ${v} ${u}, ${dir} ${dv} ${u} compared with ${comp}. Net reserves were ${rn} ${u}.`,
      up: 'an increase of', down: 'a decrease of', vs: 'vs',
      sec: {
        bcra: ['1. Central Bank (BCRA) debt', 'Interest-bearing liabilities of the Central Bank: the securities it issues (LELIQ until 2024, BOPREAL today) and reverse repos. Excludes the monetary base and bank reserve requirements.'],
        tesoro: ['2. Treasury debt', 'Gross debt of the central administration according to the Finance Secretariat. Includes Treasury debt held by the Central Bank.'],
        reservas: ['3. International reserves', 'By default, net reserves subtract from gross reserves banks\' USD reserve requirements, the China swap, repos with international banks and any activated US Treasury swap. Pick what is subtracted below the chart.'],
        consolidada: ['4. Consolidated debt', 'Treasury debt plus Central Bank debt, minus the Treasury securities and advances the Central Bank holds (at their Central Bank book value).']
      },
      m: {
        bcra_deuda: 'Central Bank debt', bcra_titulos: 'Central Bank securities (LELIQ, BOPREAL)', bcra_pases: 'Reverse repos',
        tesoro: 'Treasury gross debt', tesoro_local: 'In local currency', letras: 'Treasury bills (LECAP and others)',
        res_brutas: 'Gross reserves', res_netas: 'Net reserves', res_restas: 'Liabilities subtracted (gross minus net)',
        consolidada: 'Consolidated debt', suma: 'Treasury + Central Bank, unconsolidated', tenencias: 'Treasury debt held by the Central Bank (subtracted)',
        titulos_short: 'Securities', tesoro_short: 'Gross debt', solo_tesoro: 'Treasury only', suma_short: 'Treasury + Central Bank'
      },
      c: {
        bopreal: 'BOPREAL (foreign-currency securities)', bcraTitPesos: 'Central Bank peso securities', bcraTitSinAp: 'Central Bank securities (no breakdown)', pases: 'Central Bank reverse repos',
        me: 'Foreign currency', pesosNoCer: 'Pesos, not inflation-linked', pesosCer: 'Pesos, inflation-linked (CER)', bcraTitSinApMon: 'Central Bank securities, no currency breakdown', pasesSinApMon: 'Central Bank reverse repos, no currency breakdown',
        bonosPesos: 'Peso bonds', bonosME: 'Foreign-currency bonds', li: 'Non-transferable notes (held by the Central Bank)', letras: 'Treasury bills (LECAP and others)', fmi: 'IMF', otrosOI: 'Other international organizations',
        otrosPrest: 'Other loans', at: 'Central Bank temporary advances', otrosTes: 'Other (short-term and non-performing debt)', noReg: 'Non-performing debt',
        oro: 'Gold', divisas: 'Foreign currency', colocaciones: 'Deposits and placements abroad', derivados: 'Derivatives on reserves', convenios: 'Multilateral credit agreements', divisasYOtros: 'Foreign currency and other external assets',
        resta: '(−) Treasury debt held by the Central Bank',
        g_Bonos: 'Bonds', 'g_Letras del Tesoro': 'Treasury bills', 'g_Letras Intransferibles (BCRA)': 'Non-transferable notes (Central Bank)', g_FMI: 'IMF', 'g_Otros organismos internacionales': 'Other international organizations',
        'g_Otros préstamos': 'Other loans', 'g_Adelantos transitorios (BCRA)': 'Temporary advances (Central Bank)', g_pases: 'Central Bank reverse repos', g_bopreal: 'BOPREAL', g_bcraTitPesos: 'Central Bank peso securities', g_bcraTit: 'Central Bank securities',
        'g_Encajes en USD': 'USD reserve requirements', 'g_REPO con bancos internacionales': 'Repos with international banks', 'g_Swap con China': 'China swap', 'g_Swap con el Tesoro de EE.UU.': 'US Treasury swap', g_otros: 'Other liabilities',
        y_vista: 'On demand', y_sindato: 'No data', y_mas: 'and later'
      },
      notes: {
        'sin-tesoro': 'The Finance Secretariat has not yet published Treasury debt for this month: pick an earlier month.',
        'reservas-moneda': 'The Central Bank balance sheet does not break reserves down by currency: gold is shown apart from the other external assets.',
        'reservas-vencimiento': 'Reserves do not mature: this shows the liabilities subtracted to reach net reserves, by when they fall due (reserve requirements on demand, repos in 2028, China swap renewed in 2026 for five years).',
        'bcra-vencimiento': 'Reverse repos mature within days and are placed in the year of the selected month. BOPREAL: Series 4 (about USD 845 million) matures in 2028 and the rest, Series 1, in October 2027; the split is an estimate. Central Bank peso securities have no maturity data.',
        'bcra-moneda': 'The balance sheet does not break reverse repos down by currency. Before 2026 it does not split Central Bank securities by currency either.',
        'tesoro-vencimiento': (f) => `Principal maturities of performing debt as of ${f}; the first year covers only the remaining months. It does not depend on the month selected above.`,
        'consolidada-vencimiento': 'Adds Treasury maturities (excluding non-transferable notes and advances, which are owed to the Central Bank) and Central Bank maturities. Other Treasury bonds held by the Central Bank remain included because there is no maturity breakdown.',
        'consolidada-instrumento': 'Treasury debt held by the Central Bank is subtracted at its Central Bank book value, which is below face value.',
        'consolidada-moneda': 'Treasury debt held by the Central Bank is subtracted as a separate line because it mixes peso and dollar bonds without a breakdown.'
      },
      method: [
        'Central Bank balance sheet: weekly Summary Statement of Assets and Liabilities. Each month uses the last statement published that month (in December usually the 23rd).',
        'Treasury debt: Finance Secretariat monthly debt bulletin, in USD millions at the official exchange rate. The latest months are preliminary.',
        'Conversion: Central Bank liabilities are converted to dollars, and Treasury debt to pesos, at the A3500 exchange rate on each month\'s balance-sheet date.',
        'Net reserves: the China swap is fixed at USD 18,291 million; repos at USD 1,000 million from Jan-2025, 3,000 from Jun-2025 and 6,000 from Jan-2026; the US swap is set to zero for lack of firm dates. These are our assumptions, not official data.',
        'Consolidation: the Central Bank carries non-transferable notes far below face value, so subtracting their book value makes consolidated debt larger than subtracting face value would. Treat it as an order of magnitude.',
        'Sources: bcra.gob.ar (Summary Statement of Assets and Liabilities; monetary statistics API) and argentina.gob.ar/economia/finanzas (monthly and quarterly debt data).'
      ],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      locale: 'en-US', noData: 'No data for this combination.', loadError: 'Data could not be loaded.'
    }
  };

  const METRICS = {
    bcra_deuda: 'down', bcra_titulos: 'down', bcra_pases: 'down', tesoro: 'down', tesoro_local: 'down', letras: 'down',
    res_brutas: 'up', res_netas: 'up', res_restas: 'down', consolidada: 'down', suma: 'down', tenencias: null
  };
  const SECTIONS = [
    { id: 'bcra', cards: ['bcra_deuda', 'bcra_titulos', 'bcra_pases'], series: [['bcra_deuda', 'bcra_deuda'], ['bcra_titulos', 'titulos_short'], ['bcra_pases', 'bcra_pases']] },
    { id: 'tesoro', cards: ['tesoro', 'tesoro_local', 'letras'], series: [['tesoro', 'tesoro_short'], ['tesoro_local', 'tesoro_local'], ['letras', 'letras']] },
    { id: 'reservas', cards: ['res_brutas', 'res_netas', 'res_restas'], series: [['res_brutas', 'res_brutas'], ['res_netas', 'res_netas']] },
    { id: 'consolidada', cards: ['consolidada', 'suma', 'tenencias'], series: [['suma', 'suma_short'], ['consolidada', 'consolidada'], ['tesoro', 'solo_tesoro']] }
  ];
  const COLORS = ['--c1', '--c2', '--c3', '--c4', '--c5', '--c6', '--c7', '--c8', '--c9'].map((v) => `var(${v})`);

  // ---------- State ----------
  // Views (leaf pages) grouped under the four landing groups
  const RN_KEYS = ['encajes', 'swap_china', 'repo', 'swap_eeuu', 'otros', 'bopreal'];
  const TABS = ['inicio', 'actividad', 'tc', 'reservas', 'resumen', 'composicion', 'fiscal', 'pesos'];
  const MACRO_TABS = ['actividad', 'tc', 'pesos', 'fiscal'];
  const DEBT_TABS = ['resumen', 'composicion', 'reservas'];
  const GROUP_VIEWS = { inicio: ['inicio'], actividad: ['actividad'], tc: ['tc', 'reservas'], deuda: ['resumen', 'composicion', 'fiscal'], monetaria: ['pesos'] };
  const groupOf = (t) => Object.keys(GROUP_VIEWS).find((g) => GROUP_VIEWS[g].includes(t)) || 'inicio';
  const qs = new URLSearchParams(location.search);
  const saved = (() => { try { return JSON.parse(localStorage.getItem('mda-state') || '{}'); } catch (e) { return {}; } })();
  const state = {
    lang: qs.get('lang') || saved.lang || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'),
    mes: qs.get('mes') || null, comp: qs.get('comp') || '2023-12',
    moneda: qs.get('moneda') || saved.moneda || 'USD',
    punto: qs.get('punto') || 'bcra', dim: qs.get('dim') || 'instrumento',
    rn: new Set((qs.get('rn') || 'encajes,swap_china,repo,swap_eeuu,otros').split(',').filter((k) => RN_KEYS.includes(k))),
    per: ['12', '24', 'milei', 'all'].includes(qs.get('per')) ? qs.get('per') : 'all', val: qs.get('val') || 'nominal',
    tab: TABS.includes((location.hash || '').replace('#', '')) ? location.hash.replace('#', '') : 'inicio'
  };
  let D = null; // data

  const tr = () => T[state.lang];
  const num = (v) => (v === null || v === undefined || v === '' ? null : +v);
  const add = (...xs) => (xs.some((x) => x === null) ? null : xs.reduce((a, b) => a + b, 0));
  const parseM = d3.utcParse('%Y-%m');
  const mesLabel = (m) => { const d = parseM(m); return d ? tr().months[d.getUTCMonth()] + '-' + d.getUTCFullYear() : m; };
  const ars = () => state.moneda === 'ARS';
  const nf = (dec) => new Intl.NumberFormat(tr().locale, { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const fmt = (v) => (v === null || v === undefined || isNaN(v) ? '—' : nf(ars() ? 1 : 0).format(v));
  const signed = (v) => (v === null || v === undefined || isNaN(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(ars() ? 1 : 0).format(Math.abs(v)));
  const pct = (v) => (v === null || v === undefined || isNaN(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + nf(1).format(Math.abs(v)) + '%');
  const unit = () => (ars() ? tr().unitARS : tr().unitUSD);
  const el = (tag, attrs, ...kids) => { const e = document.createElement(tag); Object.entries(attrs || {}).forEach(([k, v]) => { if (k === 'class') e.className = v; else e.setAttribute(k, v); }); kids.forEach((k) => e.append(k)); return e; };

  function saveState() {
    try { localStorage.setItem('mda-state', JSON.stringify({ lang: state.lang, moneda: state.moneda })); } catch (e) { /* ignore */ }
    const p = new URLSearchParams({ lang: state.lang, mes: state.mes, comp: state.comp, moneda: state.moneda, punto: state.punto, dim: state.dim, per: state.per, val: state.val, rn: [...state.rn].join(',') });
    try { history.replaceState(null, '', '?' + p.toString() + (state.tab !== 'inicio' ? '#' + state.tab : '')); } catch (e) { /* sandboxed preview */ }
  }

  // ---------- Calculations ----------
  function buildSerie(bcra, tesoro, ajustes) {
    const tBy = new Map(tesoro.map((t) => [t.mes, t]));
    const aBy = new Map(ajustes.map((a) => [a.mes, a]));
    return bcra.map((b) => {
      const tc = num(b.tc_a3500), t = tBy.get(b.mes), a = aBy.get(b.mes) || {};
      const usd = (x) => (x === null ? null : x / tc);
      const titulos = usd(num(b.titulos_bcra_ars)), pases = usd(num(b.pases_pasivos_ars));
      const bcraDeuda = add(titulos, pases);
      const tes = t ? num(t.deuda_bruta_usd) : null;
      const tesLocal = t ? num(t.moneda_local_usd) : null;
      const letras = t ? add(num(t.letras_mlp_usd), num(t.letras_cp_usd)) : null;
      const brutas = usd(num(b.reservas_ars));
      const comp = { encajes: usd(num(b.encajes_usd_en_ars)), swap_china: num(a.swap_china_usd) || 0, repo: num(a.repo_usd) || 0, swap_eeuu: num(a.swap_eeuu_usd) || 0, otros: num(a.otros_usd) || 0, bopreal: usd(num(b.titulos_bcra_me_ars)) || 0 };
      const restas = comp.encajes === null ? null : RN_KEYS.reduce((acc, k) => acc + (state.rn.has(k) ? comp[k] || 0 : 0), 0);
      const netas = brutas === null || restas === null ? null : brutas - restas;
      const tenencias = usd(add(num(b.titulos_publicos_ars), num(b.adelantos_transitorios_ars)));
      const suma = tes === null ? null : tes + bcraDeuda;
      const consolidada = suma === null ? null : suma - tenencias;
      const vals = { bcra_deuda: bcraDeuda, bcra_titulos: titulos, bcra_pases: pases, tesoro: tes, tesoro_local: tesLocal, letras: letras, res_brutas: brutas, res_netas: netas, res_restas: restas, consolidada: consolidada, suma: suma, tenencias: tenencias };
      const row = { mes: b.mes, tc: tc, d: parseM(b.mes),
        // net-reserve components, USD millions
        rn_brutas: brutas, rn_encajes: comp.encajes, rn_swap_china: comp.swap_china, rn_repo: comp.repo, rn_swap_eeuu: comp.swap_eeuu, rn_otros: comp.otros, rn_bopreal: usd(num(b.titulos_bcra_me_ars)) };
      Object.keys(vals).forEach((k) => { row[k + '_usd'] = vals[k]; row[k + '_ars'] = vals[k] === null ? null : (vals[k] * tc) / 1e6; });
      return row;
    });
  }

  function comparacion() {
    const suf = ars() ? '_ars' : '_usd';
    const A = D.serie.find((r) => r.mes === state.mes), B = D.serie.find((r) => r.mes === state.comp);
    const out = {};
    Object.keys(METRICS).forEach((m) => {
      const actual = A ? A[m + suf] : null, base = B ? B[m + suf] : null;
      const v = actual === null || base === null || actual === undefined || base === undefined ? null : actual - base;
      out[m] = { actual: actual, base: base, var: v, var_pct: v === null || !base ? null : (v / Math.abs(base)) * 100 };
    });
    return out;
  }

  const ordenVenc = (l) => (l === 'A la vista' ? 0 : l === 'Sin dato' ? 9999 : parseInt(l, 10) || 5000);

  function composicion() {
    const p = state, out = new Map();
    const b = D.bcra.find((r) => r.mes === p.mes);
    if (!b) return [];
    const t = D.tesoro.find((r) => r.mes === p.mes);
    const a = D.ajustes.find((r) => r.mes === p.mes) || {};
    const tc = num(b.tc_a3500);
    const perfilMes = (D.meta && D.meta.perfil_fecha) ? D.meta.perfil_fecha.slice(0, 7) : null;
    const bPerfil = perfilMes ? D.bcra.find((r) => r.mes === perfilMes) : null;
    const tcPerfil = bPerfil ? num(bPerfil.tc_a3500) : tc;
    const deArs = (x) => (x === null ? null : ars() ? x / 1e6 : x / tc);
    const deUsd = (x, tcx) => (x === null ? null : ars() ? (x * (tcx || tc)) / 1e6 : x);
    const push = (cat, grp, val) => {
      if (val === null || val === undefined || isNaN(val)) return;
      const k = cat + '|' + grp, prev = out.get(k);
      out.set(k, { categoria: cat, grupo: grp, valor: (prev ? prev.valor : 0) + val });
    };
    const year = p.mes.slice(0, 4);

    const bcraItems = (dim) => {
      const me = num(b.titulos_bcra_me_ars), mn = num(b.titulos_bcra_mn_ars), tot = num(b.titulos_bcra_ars), pases = num(b.pases_pasivos_ars);
      if (dim === 'instrumento') {
        if (me !== null) { push('bopreal', 'bcra', deArs(me)); push('bcraTitPesos', 'bcra', deArs(mn)); } else push('bcraTitSinAp', 'bcra', deArs(tot));
        push('pases', 'bcra', deArs(pases));
      } else if (dim === 'moneda') {
        if (me !== null) { push('me', 'bcra', deArs(me)); push('pesosNoCer', 'bcra', deArs(mn)); } else push('bcraTitSinApMon', 'bcra', deArs(tot));
        push('pasesSinApMon', 'bcra', deArs(pases));
      } else {
        push(year, 'g_pases', deArs(pases));
        if (me !== null) {
          const s4 = D.venc.find((v) => v.entidad === 'BCRA' && v.grupo === 'BOPREAL Serie 4');
          const meUsd = me / tc, s4usd = s4 ? Math.min(num(s4.usd), meUsd) : 0;
          push(s4 ? s4.anio : '2028', 'g_bopreal', deUsd(s4usd));
          push('2027', 'g_bopreal', deUsd(meUsd - s4usd));
          push('Sin dato', 'g_bcraTitPesos', deArs(mn));
        } else push('Sin dato', 'g_bcraTit', deArs(tot));
      }
    };
    const tesoroItems = (dim, sinBcra) => {
      if (dim === 'vencimiento') {
        D.venc.filter((v) => v.entidad === 'Tesoro' && v.dimension === 'instrumento')
          .filter((v) => !sinBcra || (v.grupo !== 'Letras Intransferibles (BCRA)' && v.grupo !== 'Adelantos transitorios (BCRA)'))
          .forEach((v) => push(v.anio, 'g_' + v.grupo, deUsd(num(v.usd), tcPerfil)));
        return;
      }
      if (!t) return;
      const g = (k) => num(t[k + '_usd']) || 0;
      if (dim === 'instrumento') {
        const li = g('letra_bcra_fda') + g('letra_bcra_foi') + g('letra_bcra');
        const items = [['bonosPesos', g('titulos_mlp_pesos')], ['bonosME', g('titulos_mlp_me') - li], ['li', li], ['letras', g('letras_mlp') + g('letras_cp')], ['fmi', g('fmi')],
          ['otrosOI', g('organismos_internacionales') - g('fmi')], ['otrosPrest', g('prestamos') - g('organismos_internacionales')], ['at', g('adelantos_mlp') + g('adelantos_cp')]];
        items.push(['otrosTes', g('deuda_bruta') - items.reduce((s, x) => s + x[1], 0)]);
        items.forEach(([c, v]) => push(c, 'tesoro', deUsd(v)));
      } else {
        push('pesosNoCer', 'tesoro', deUsd(g('pesos_no_cer')));
        push('pesosCer', 'tesoro', deUsd(g('pesos_cer')));
        push('me', 'tesoro', deUsd(g('moneda_extranjera')));
        push('noReg', 'tesoro', deUsd(g('pago_diferido') + g('elegible_pendiente')));
      }
    };

    if (p.punto === 'bcra') bcraItems(p.dim);
    else if (p.punto === 'tesoro') tesoroItems(p.dim, false);
    else if (p.punto === 'reservas') {
      if (p.dim === 'instrumento') {
        [['oro', 'oro_ars'], ['divisas', 'divisas_ars'], ['colocaciones', 'colocaciones_ars'], ['derivados', 'derivados_reservas_ars'], ['convenios', 'convenios_multilaterales_ars']].forEach(([c, k]) => push(c, 'res', deArs(num(b[k]))));
      } else if (p.dim === 'moneda') {
        push('oro', 'res', deArs(num(b.oro_ars)));
        push('divisasYOtros', 'res', deArs(num(b.reservas_ars) - num(b.oro_ars)));
      } else {
        const plazo = (g) => { const v = D.venc.find((x) => x.entidad === 'Reservas' && x.grupo === g); return v ? v.anio : 'Sin dato'; };
        if (state.rn.has('encajes')) push(plazo('Encajes en USD'), 'g_Encajes en USD', deArs(num(b.encajes_usd_en_ars)));
        if (state.rn.has('repo')) push(plazo('REPO con bancos internacionales'), 'g_REPO con bancos internacionales', deUsd(num(a.repo_usd) || 0));
        if (state.rn.has('swap_china')) push(plazo('Swap con China'), 'g_Swap con China', deUsd(num(a.swap_china_usd) || 0));
        if (state.rn.has('swap_eeuu')) push(plazo('Swap con el Tesoro de EE.UU.'), 'g_Swap con el Tesoro de EE.UU.', deUsd(num(a.swap_eeuu_usd) || 0));
        if (state.rn.has('otros')) push('Sin dato', 'g_otros', deUsd(num(a.otros_usd) || 0));
        if (state.rn.has('bopreal')) push('Sin dato', 'g_bopreal', deArs(num(b.titulos_bcra_me_ars)));
      }
    } else {
      tesoroItems(p.dim, true);
      bcraItems(p.dim);
      if (p.dim !== 'vencimiento' && (t || p.dim === 'instrumento')) push('resta', 'resta', -deArs(num(b.titulos_publicos_ars) + num(b.adelantos_transitorios_ars)));
    }
    const rows = [...out.values()].filter((r) => Math.abs(r.valor) > 1e-9);
    if (p.dim === 'vencimiento') rows.sort((x, y) => ordenVenc(x.categoria) - ordenVenc(y.categoria));
    else rows.sort((x, y) => (x.valor < 0) - (y.valor < 0) || y.valor - x.valor);
    return rows;
  }

  const catLabel = (c) => {
    const L = tr().c;
    if (L[c]) return L[c];
    if (c === 'A la vista') return L.y_vista;
    if (c === 'Sin dato') return L.y_sindato;
    if (/y más$/.test(c)) return c.replace('y más', L.y_mas);
    return c;
  };

  // ---------- Charts ----------
  function tooltip(container) {
    const tip = el('div', { class: 'mda-tip' }); tip.hidden = true; container.append(tip);
    return {
      show(ev, lines) {
        tip.replaceChildren(...lines.map((l) => el('div', {}, l))); tip.hidden = false;
        const [px, py] = d3.pointer(ev, container); const W = container.clientWidth;
        tip.style.left = Math.max(0, Math.min(px + 12, W - tip.offsetWidth)) + 'px';
        tip.style.top = Math.max(0, py - tip.offsetHeight - 10) + 'px';
      },
      hide() { tip.hidden = true; }
    };
  }

  function measure(svg, texts) {
    const g = svg.append('g'); let w = 0;
    texts.forEach((t) => { const n = g.append('text').style('font-size', '11px').text(t); w = Math.max(w, n.node().getComputedTextLength()); });
    g.remove(); return w;
  }

  // ---------- Per-chart date range ----------
  const RANGES = {};
  const RT = {
    es: { d30: '30 días', d180: '180 días', d365: 'Último año', def: 'Todo', custom: 'Personalizado', desde: 'Desde', hasta: 'Hasta', aria: 'Rango de fechas del gráfico' },
    en: { d30: '30 days', d180: '180 days', d365: 'Last year', def: 'All', custom: 'Custom', desde: 'From', hasta: 'To', aria: 'Chart date range' }
  };
  const isoD = d3.utcFormat('%Y-%m-%d');
  // Draws the range buttons at the top of container and returns the active [from, to].
  function rangeBar(container, id, ext, defFrom, redraw) {
    const t = RT[state.lang];
    const r = RANGES[id] || (RANGES[id] = { mode: 'def' });
    const bar = el('div', { class: 'mda-range', role: 'group', 'aria-label': t.aria });
    [['30', t.d30], ['180', t.d180], ['365', t.d365], ['def', t.def], ['custom', t.custom]].forEach(([k, lab]) => {
      const b = el('button', { type: 'button', class: 'mda-range-btn', 'aria-pressed': r.mode === k ? 'true' : 'false' }, lab);
      b.addEventListener('click', () => { r.mode = k; if (k === 'custom' && !r.from) { r.from = isoD(d3.utcDay.offset(ext[1], -365)); r.to = isoD(ext[1]); } redraw(); });
      bar.append(b);
    });
    if (r.mode === 'custom') {
      const mk = (lab, key) => { const i = el('input', { type: 'date', min: isoD(ext[0]), max: isoD(ext[1]), value: r[key] || '' }); i.addEventListener('change', () => { if (i.value) { r[key] = i.value; redraw(); } }); return el('label', { class: 'mda-range-date' }, el('span', {}, lab), i); };
      bar.append(mk(t.desde, 'from'), mk(t.hasta, 'to'));
    }
    container.append(bar);
    const to = r.mode === 'custom' && r.to ? new Date(r.to + 'T00:00:00Z') : ext[1];
    let from;
    if (r.mode === 'custom') from = r.from ? new Date(r.from + 'T00:00:00Z') : ext[0];
    else if (r.mode === 'def') from = defFrom || ext[0];
    else from = d3.utcDay.offset(ext[1], -(+r.mode));
    if (from > to) from = ext[0];
    return [from < ext[0] ? ext[0] : from, to];
  }
  // Keeps points inside [from, to] plus the last one before, so monthly lines still draw on short ranges.
  function clip(rows, getD, from, to) {
    const inside = rows.filter((r) => getD(r) >= from && getD(r) <= to);
    const prev = rows.filter((r) => getD(r) < from).slice(-1);
    return prev.concat(inside);
  }

  function lineChart(container, series, id) {
    container.replaceChildren();
    const redraw = () => lineChart(container, series, id);
    const suf0 = ars() ? '_ars' : '_usd';
    const withData = D.serie.filter((r) => series.some(([k]) => r[k + suf0] !== null && r[k + suf0] !== undefined));
    const [from, to] = rangeBar(container, id || 'debt', d3.extent(withData, (r) => r.d), null, redraw);
    const suf = ars() ? '_ars' : '_usd';
    const S = series.map(([k, lab], i) => ({ key: k + suf, label: tr().m[lab], color: COLORS[i] }));
    const legend = el('div', { class: 'mda-legend' });
    S.forEach((s) => { const i = el('i'); i.style.background = s.color; legend.append(el('span', {}, i, s.label)); });
    container.append(legend);
    const rows = clip(withData, (r) => r.d, from, to), W = Math.max(280, container.clientWidth || 600), H = 260;
    const span = (to - rows[0].d) / 864e5;
    const svg = d3.select(container).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', S.map((s) => s.label).join(', '));
    const vals = rows.flatMap((r) => S.map((s) => r[s.key])).filter((v) => v !== null && v !== undefined);
    const lo = Math.min(0, d3.min(vals) ?? 0), hi = d3.max(vals) ?? 1;
    const y = d3.scaleLinear().domain([lo, hi]).nice();
    const mL = Math.ceil(measure(svg, y.ticks(5).map((v) => nf(0).format(v)))) + 14;
    const m = { t: 8, r: 16, b: 24, l: mL };
    const x = d3.scaleUtc().domain(d3.extent(rows, (r) => r.d)).range([m.l, W - m.r]);
    y.range([H - m.b, m.t]);
    const xAx = d3.axisBottom(x);
    if (rows.length <= Math.max(2, Math.round((W - m.l) / 70))) xAx.tickValues(rows.map((r) => r.d)); else xAx.ticks(Math.min(8, Math.max(2, Math.round((W - m.l) / 70))));
    svg.append('g').attr('transform', `translate(0,${H - m.b})`).call(xAx.tickFormat(span < 800 ? ((d) => tr().months[d.getUTCMonth()] + '-' + String(d.getUTCFullYear()).slice(2)) : d3.utcFormat('%Y')).tickSizeOuter(0));
    svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickFormat((v) => nf(0).format(v)).tickSize(-(W - m.l - m.r))).call((g) => g.select('.domain').remove());
    if (lo < 0) svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(0)).attr('y2', y(0)).style('stroke', 'var(--axis)');
    const sel = parseM(state.mes || '');
    if (sel) svg.append('line').attr('x1', x(sel)).attr('x2', x(sel)).attr('y1', m.t).attr('y2', H - m.b).style('stroke', 'var(--axis)').style('stroke-dasharray', '3 3');
    S.forEach((s) => {
      svg.append('path').datum(rows).attr('fill', 'none').style('stroke', s.color).attr('stroke-width', 2)
        .attr('d', d3.line().defined((r) => r[s.key] !== null && r[s.key] !== undefined).x((r) => x(r.d)).y((r) => y(r[s.key])));
    });
    const tt = tooltip(container), dots = svg.append('g'), bis = d3.bisector((r) => r.d).center;
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const r = rows[bis(rows, x.invert(d3.pointer(ev)[0]))]; if (!r) return;
        dots.selectAll('*').remove();
        S.forEach((s) => { const v = r[s.key]; if (v !== null && v !== undefined) dots.append('circle').attr('cx', x(r.d)).attr('cy', y(v)).attr('r', 3.5).style('fill', s.color); });
        tt.show(ev, [mesLabel(r.mes)].concat(S.map((s) => s.label + ': ' + fmt(r[s.key]))));
      })
      .on('pointerleave', () => { tt.hide(); dots.selectAll('*').remove(); });
  }

  function barsH(container, rows) {
    const W = Math.max(280, container.clientWidth || 600);
    const probe = d3.select(container).append('svg').attr('width', W).attr('height', 10);
    const labels = rows.map((r) => catLabel(r.categoria));
    const lw = measure(probe, labels); probe.remove();
    const narrow = lw > W * 0.45, bh = 22, gap = narrow ? 18 : 8, extra = narrow ? 14 : 0;
    const m = { t: 4, r: 76, b: 4, l: narrow ? 8 : Math.ceil(lw) + 16 };
    const H = m.t + m.b + rows.length * (bh + gap + extra);
    const svg = d3.select(container).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', labels.join(', '));
    const lo = Math.min(0, d3.min(rows, (r) => r.valor)), hi = Math.max(0, d3.max(rows, (r) => r.valor));
    const x = d3.scaleLinear().domain([lo, hi]).range([m.l, W - m.r]);
    const tt = tooltip(container);
    rows.forEach((r, i) => {
      const y0 = m.t + i * (bh + gap + extra), yb = y0 + extra;
      svg.append('text').attr('x', narrow ? m.l : m.l - 8).attr('y', narrow ? y0 + 10 : yb + bh / 2 + 4).attr('text-anchor', narrow ? 'start' : 'end').style('font-size', '11px').style('fill', 'var(--fg)').text(labels[i]);
      svg.append('rect').attr('x', Math.min(x(0), x(r.valor))).attr('y', yb).attr('width', Math.max(1, Math.abs(x(r.valor) - x(0)))).attr('height', bh).attr('rx', 3)
        .style('fill', r.valor < 0 ? 'var(--c9)' : COLORS[0])
        .on('pointermove', (ev) => tt.show(ev, [labels[i], fmt(r.valor) + ' ' + unit()])).on('pointerleave', () => tt.hide());
      svg.append('text').attr('x', r.valor < 0 ? x(0) + 6 : x(r.valor) + 6).attr('y', yb + bh / 2 + 4).style('font-size', '11px').style('fill', 'var(--muted)').text(fmt(r.valor));
    });
    svg.append('line').attr('x1', x(0)).attr('x2', x(0)).attr('y1', 0).attr('y2', H).style('stroke', 'var(--axis)');
  }

  function stacked(container, rows) {
    const years = [...new Set(rows.map((r) => r.categoria))];
    const groups = [...new Set(rows.map((r) => r.grupo))];
    const color = (g) => COLORS[groups.indexOf(g) % COLORS.length];
    const legend = el('div', { class: 'mda-legend' });
    groups.forEach((g) => { const i = el('i'); i.style.background = color(g); legend.append(el('span', {}, i, catLabel(g))); });
    container.append(legend);
    const W = Math.max(280, container.clientWidth || 600), H = 300;
    const st = years.map((yv) => { let acc = 0; const parts = groups.map((g) => { const r = rows.find((z) => z.categoria === yv && z.grupo === g); const v = r ? r.valor : 0; const s = { g: g, y0: acc, y1: acc + v, v: v }; acc += v; return s; }); return { year: yv, total: acc, parts: parts }; });
    const y = d3.scaleLinear().domain([0, d3.max(st, (s) => s.total) || 1]).nice();
    const svg = d3.select(container).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', years.map(catLabel).join(', '));
    const m = { t: 18, r: 8, b: 26, l: Math.ceil(measure(svg, y.ticks(5).map((v) => nf(0).format(v)))) + 12 };
    const x = d3.scaleBand().domain(years).range([m.l, W - m.r]).padding(0.25);
    y.range([H - m.b, m.t]);
    svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickFormat((v) => nf(0).format(v)).tickSize(-(W - m.l - m.r))).call((g) => g.select('.domain').remove());
    svg.append('g').attr('transform', `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickFormat(catLabel).tickSizeOuter(0));
    const tt = tooltip(container);
    st.forEach((s) => {
      s.parts.filter((p) => p.v > 0).forEach((p) => {
        svg.append('rect').attr('x', x(s.year)).attr('width', x.bandwidth()).attr('y', y(p.y1)).attr('height', Math.max(0, y(p.y0) - y(p.y1))).style('fill', color(p.g))
          .on('pointermove', (ev) => tt.show(ev, [catLabel(s.year) + ' · ' + tr().total + ' ' + fmt(s.total)].concat(s.parts.filter((q) => q.v > 0).map((q) => catLabel(q.g) + ': ' + fmt(q.v))))).on('pointerleave', () => tt.hide());
      });
      svg.append('text').attr('x', x(s.year) + x.bandwidth() / 2).attr('y', y(s.total) - 4).attr('text-anchor', 'middle').style('font-size', '11px').style('fill', 'var(--muted)').text(fmt(s.total));
    });
  }

  // ---------- Rendering ----------
  function renderStatic() {
    document.documentElement.lang = state.lang;
    document.title = tr().title;
    const mx = Object.assign({}, window.MDA_MACRO ? window.MDA_MACRO.text[state.lang] : {}, window.MDA_LANDING ? window.MDA_LANDING.text[state.lang] : {});
    document.querySelectorAll('[data-i18n]').forEach((n) => { const k = n.dataset.i18n; const v = tr()[k] !== undefined ? tr()[k] : mx[k]; if (typeof v === 'string') n.textContent = v; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === state.lang ? 'true' : 'false'));
    const ml = document.getElementById('method-list'); ml.replaceChildren(...tr().method.concat(mx.method || []).map((x) => el('li', {}, x)));
  }

  function fillSelect(sel, values, current, labeler) {
    sel.replaceChildren(...values.map((v) => { const o = new Option(labeler(v), v); return o; }));
    sel.value = current;
  }

  function renderResumen() {
    const C = comparacion();
    const pR = document.getElementById('panel-resumen'), pRes = document.getElementById('panel-reservas');
    pR.replaceChildren(); pRes.replaceChildren();
    SECTIONS.forEach((sec) => {
      const panel = sec.id === 'reservas' ? pRes : pR;
      const [h, def] = tr().sec[sec.id];
      const s = el('section', { class: 'mda-section', id: sec.id }, el('h2', {}, h.replace(/^\d+\.\s*/, '')), el('p', { class: 'mda-def' }, def));
      const cards = el('div', { class: 'mda-cards' });
      sec.cards.forEach((mk) => {
        const r = C[mk];
        const chg = el('span', { class: 'mda-chg' }, `${signed(r.var)} (${pct(r.var_pct)}) ${tr().vs} ${mesLabel(state.comp)}`);
        const good = METRICS[mk];
        if (r.var !== null && r.var !== 0 && good) chg.classList.add((good === 'up') === (r.var > 0) ? 'is-ok' : 'is-bad');
        cards.append(el('div', { class: 'mda-card' }, el('span', { class: 'mda-card-label' }, tr().m[mk]), el('span', { class: 'mda-card-value' }, fmt(r.actual)), el('span', { class: 'unit' }, unit()), chg));
      });
      s.append(cards);
      const chart = el('div', { class: 'mda-chart' });
      s.append(chart);
      panel.append(s);
      lineChart(chart, sec.series, 'debt-' + sec.id);
      if (sec.id === 'reservas' && window.MDA_MACRO && window.MDA_MACRO.rnToggles) window.MDA_MACRO.rnToggles(s);
    });
    const c = C.consolidada;
    document.getElementById('lead').textContent = tr().lead(mesLabel(state.mes), fmt(c.actual), unit(), c.var !== null && c.var < 0 ? tr().down : tr().up, fmt(c.var === null ? null : Math.abs(c.var)), mesLabel(state.comp), fmt(C.res_netas.actual));
  }

  function renderComposicion() {
    const rows = composicion();
    const total = rows.reduce((s, r) => s + r.valor, 0);
    document.getElementById('comp-total').textContent = rows.length ? fmt(total) : '—';
    const key = state.punto + '-' + state.dim;
    const hasT = D.tesoro.some((r) => r.mes === state.mes);
    let note = null;
    if ((state.punto === 'tesoro' || state.punto === 'consolidada') && state.dim !== 'vencimiento' && !hasT) note = tr().notes['sin-tesoro'];
    else if (tr().notes[key]) note = typeof tr().notes[key] === 'function' ? tr().notes[key](D.meta.perfil_fecha || '') : tr().notes[key];
    const n = document.getElementById('comp-note'); n.hidden = !note; n.textContent = note || '';
    const chart = document.getElementById('chart-composicion'); chart.replaceChildren();
    if (!rows.length) chart.append(el('p', { class: 'mda-aviso' }, tr().noData));
    else if (state.dim === 'vencimiento') stacked(chart, rows); else barsH(chart, rows);
    const agg = new Map(); rows.forEach((r) => agg.set(r.categoria, (agg.get(r.categoria) || 0) + r.valor));
    document.getElementById('comp-tbody').replaceChildren(...[...agg.entries()].map(([cat, v]) => el('tr', {}, el('td', {}, catLabel(cat)), el('td', {}, fmt(v)), el('td', {}, total ? nf(1).format((v / total) * 100) + '%' : '—'))));
  }

  function render() {
    renderStatic();
    document.querySelectorAll('.unit').forEach((u) => { u.textContent = unit(); });
    const months = D.serie.map((r) => r.mes).slice().reverse();
    fillSelect(document.getElementById('sel-mes'), months, state.mes, mesLabel);
    fillSelect(document.getElementById('sel-comp'), months, state.comp, mesLabel);
    document.getElementById('sel-moneda').value = state.moneda;
    document.getElementById('sel-punto').value = state.punto;
    document.getElementById('sel-dim').value = state.dim;
    const grp = groupOf(state.tab);
    document.querySelectorAll('.mda-tab').forEach((b) => b.setAttribute('aria-selected', b.dataset.group === grp ? 'true' : 'false'));
    const sub = document.getElementById('subtabs'); const views = GROUP_VIEWS[grp];
    sub.hidden = views.length < 2;
    sub.replaceChildren(...(views.length < 2 ? [] : views.map((v) => { const b = el('button', { type: 'button', class: 'mda-subtab', 'aria-pressed': v === state.tab ? 'true' : 'false' }, tr()['view_' + v] || v); b.addEventListener('click', () => { state.tab = v; render(); }); return b; })));
    const act = document.querySelector('.mda-tab[aria-selected="true"]'), bar = act && act.parentElement;
    if (bar && (act.offsetLeft < bar.scrollLeft || act.offsetLeft + act.offsetWidth > bar.scrollLeft + bar.clientWidth)) bar.scrollLeft = act.offsetLeft - 16;
    TABS.forEach((t) => { document.getElementById('panel-' + t).hidden = state.tab !== t; });
    const macro = MACRO_TABS.includes(state.tab);
    const home = state.tab === 'inicio';
    document.getElementById('debt-controls').hidden = !DEBT_TABS.includes(state.tab);
    document.getElementById('lead').hidden = grp !== 'deuda';
    document.getElementById('macro-controls').hidden = !macro || home;
    document.getElementById('sel-per').value = state.per;
    document.getElementById('sel-val').value = state.val;
    document.getElementById('val-wrap').hidden = state.tab === 'tc' || state.tab === 'actividad';
    if (D.meta && D.meta.actualizado) document.getElementById('updated').textContent = tr().updated(D.meta.actualizado);
    renderResumen();
    if (state.tab === 'reservas' && window.MDA_MACRO && window.MDA_MACRO.renderReservas) window.MDA_MACRO.renderReservas(document.getElementById('panel-reservas'));
    if (state.tab === 'composicion') renderComposicion();
    if (macro && window.MDA_MACRO) window.MDA_MACRO.render(state.tab);
    if (home && window.MDA_LANDING) window.MDA_LANDING.render();
    saveState();
  }

  // ---------- Events ----------
  function bind() {
    const on = (id, key) => document.getElementById(id).addEventListener('change', (e) => { state[key] = e.target.value; render(); });
    on('sel-mes', 'mes'); on('sel-comp', 'comp'); on('sel-moneda', 'moneda'); on('sel-punto', 'punto'); on('sel-dim', 'dim'); on('sel-per', 'per'); on('sel-val', 'val');
    document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { state.lang = b.dataset.lang; render(); }));
    document.querySelectorAll('.mda-tab').forEach((b) => b.addEventListener('click', () => { state.tab = GROUP_VIEWS[b.dataset.group][0]; render(); }));
    let w = window.innerWidth;
    window.addEventListener('resize', () => { if (Math.abs(window.innerWidth - w) > 30) { w = window.innerWidth; render(); } });
    let deferred = null;
    const btn = document.getElementById('install-btn');
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; btn.hidden = false; });
    btn.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; btn.hidden = true; });
  }

  // ---------- Boot ----------
  async function boot() {
    renderStatic();
    bind();
    try {
      const v = Date.now().toString().slice(0, -5);
      const macroLoad = window.MDA_MACRO ? window.MDA_MACRO.load(v).catch((e) => console.error(e)) : Promise.resolve();
      const [bcra, tesoro, ajustes, venc, meta] = await Promise.all([
        d3.csv('data/bcra.csv?v=' + v), d3.csv('data/tesoro.csv?v=' + v), d3.csv('data/ajustes.csv?v=' + v), d3.csv('data/vencimientos.csv?v=' + v),
        d3.json('data/meta.json?v=' + v).catch(() => ({}))
      ]);
      D = { bcra: bcra, tesoro: tesoro, ajustes: ajustes, venc: venc, meta: meta || {} };
      D.serie = buildSerie(bcra, tesoro, ajustes);
      const lastT = tesoro.length ? tesoro[tesoro.length - 1].mes : null;
      if (!state.mes || !D.serie.some((r) => r.mes === state.mes)) state.mes = lastT && D.serie.some((r) => r.mes === lastT) ? lastT : D.serie[D.serie.length - 1].mes;
      if (!D.serie.some((r) => r.mes === state.comp)) state.comp = D.serie[0].mes;
      await macroLoad;
      render();
    } catch (e) {
      document.getElementById('lead').replaceChildren(el('span', { class: 'mda-err' }, tr().loadError));
      console.error(e);
    }
    try { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* not available */ }
  }
  // Toggle a net-reserve item: rebuild the series so every card, chart and the lead use the same measure
  function setRn(k, on) {
    if (on) state.rn.add(k); else state.rn.delete(k);
    D.serie = buildSerie(D.bcra, D.tesoro, D.ajustes);
    const y = window.scrollY; render(); window.scrollTo(0, y);
  }
  function resetRn() { state.rn = new Set(['encajes', 'swap_china', 'repo', 'swap_eeuu', 'otros']); setRn('encajes', true); }
  function go(tab, anchor) {
    state.tab = tab; render();
    const target = anchor ? document.getElementById(anchor) : document.querySelector('.mda-tabs');
    if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
  }
  window.MDA = { state: state, tr: tr, el: el, nf: nf, tooltip: tooltip, measure: measure, COLORS: COLORS, data: () => D, go: go, rangeBar: rangeBar, clip: clip, setRn: setRn, resetRn: resetRn, RN_KEYS: RN_KEYS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
})();
