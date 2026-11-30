/* Tablero de Control Argentina — tabs Tipo de cambio, Mercado de pesos, Fiscal y actividad */
(function () {
  'use strict';
  const M = window.MDA; // helpers exposed by app.js

  // ---------- Texts ----------
  const X = {
    es: {
      tabFx: 'Tipo de cambio', tabPesos: 'Mercado de pesos', tabFiscal: 'Fiscal y actividad',
      period: 'Período', p12: 'Últimos 12 meses', p24: 'Últimos 24 meses', pMilei: 'Desde dic-2023', pAll: 'Desde 2019',
      values: 'Valores en pesos', nominal: 'Nominales', real: 'Reales (a precios de hoy)',
      legendHint: 'Tocá una serie de la leyenda para ocultarla o mostrarla.',
      vsPrev: (d) => 'vs ' + d, mensual: 'mensual', interanual: 'interanual', ultimo: 'Último dato',
      sec: {
        fxPrecios: ['Cotizaciones del dólar', 'Precio de venta de cada dólar en pesos. Oficial: Banco Nación minorista. Mayorista: mercado de cambios (MLC). MEP y CCL: dólar que surge de comprar y vender bonos en pesos y en dólares, local o en el exterior. Tarjeta: oficial con percepciones de impuestos. Cripto: dólar en stablecoins.'],
        fxBandas: ['Bandas cambiarias', 'Desde el 14 de abril de 2025 el mayorista flota entre un piso y un techo. El BCRA compra si el precio toca el piso y vende si toca el techo. Hasta dic-2025 el piso bajaba y el techo subía 1% por mes; desde ene-2026 se mueven al ritmo del último dato de inflación del INDEC (con dos meses de rezago).'],
        fxBrecha: ['Brecha cambiaria', 'Diferencia porcentual de cada dólar contra el mayorista.'],
        fxRiesgo: ['Riesgo país', 'Sobretasa que pagan los bonos argentinos en dólares sobre los del Tesoro de EE.UU. (índice EMBI de JP Morgan), en puntos básicos: 100 puntos = 1 punto porcentual.'],
        inflacion: ['Inflación', 'Variación mensual de los precios al consumidor (IPC nivel general y núcleo, que excluye estacionales y regulados) y de los precios mayoristas (IPIM), según el INDEC.'],
        indices: ['UVA y CER', 'Índices que ajustan créditos hipotecarios (UVA) y bonos y plazos fijos (CER) por la inflación pasada. Se muestran con base 100 al inicio del gráfico.'],
        tasas: ['Tasas de interés', 'Tasas nominales anuales (TNA) promedio del mes. TAMAR: depósitos de más de $1.000 millones en bancos privados. BADLAR: depósitos de más de $1 millón en bancos privados. Plazo fijo: tasa a 30 días del total de bancos.'],
        dinero: ['Dinero y crédito', 'Saldos a fin de mes. Base monetaria: billetes y monedas más las cuentas de los bancos en el BCRA. Depósitos y préstamos al sector privado no financiero en pesos y en dólares.'],
        dineroUsd: ['Depósitos y préstamos en dólares', 'Saldos a fin de mes, en millones de USD.'],
        tesoroBcra: ['Depósitos del Tesoro en el BCRA', 'Pesos del Gobierno Nacional depositados en el Banco Central (balance del BCRA, último dato de cada mes). Es la caja que usa el Tesoro para pagar deuda y comprar dólares.'],
        fiscal: ['Resultado fiscal', 'Sector Público Nacional no financiero, base caja (Secretaría de Hacienda). Los gráficos muestran la suma de los últimos 12 meses como % del PIB; las tarjetas, el último mes.'],
        fiscalFlujos: ['Ingresos y gastos', 'Suma de 12 meses, como % del PIB.'],
        actividad: ['Actividad económica', 'EMAE: estimador mensual de actividad del INDEC, desestacionalizado. PIB: trimestral, a precios de 2004; el gráfico muestra el crecimiento contra el mismo trimestre del año anterior.'],
        pib: ['Crecimiento del PIB', 'Variación interanual del PIB trimestral a precios constantes.'],
        comercio: ['Comercio exterior', 'Exportaciones e importaciones de bienes por mes, en millones de USD (INDEC, ICA). Las barras son el saldo.'],
        salarios: ['Salarios (RIPTE)', 'Remuneración imponible promedio de los trabajadores estables. El gráfico la muestra en términos reales (descontada la inflación), base 100 al inicio del gráfico.']
      },
      l: {
        oficial: 'Oficial (BNA)', mayorista: 'Mayorista', blue: 'Blue', mep: 'MEP', ccl: 'CCL', tarjeta: 'Tarjeta', cripto: 'Cripto',
        banda: 'Banda cambiaria', banda_piso: 'Piso de la banda', banda_techo: 'Techo de la banda', distTecho: 'Distancia del mayorista al techo', distPiso: 'Distancia al piso',
        riesgo: 'Riesgo país', bp: 'puntos básicos',
        ipc: 'IPC nivel general', ipc_nucleo: 'IPC núcleo', ipim: 'Precios mayoristas (IPIM)', ipc_ia: 'IPC interanual',
        cer: 'CER', uva: 'UVA', tamar: 'TAMAR', badlar: 'BADLAR', plazo_fijo: 'Plazo fijo 30 días', caucion: 'Caución',
        base_monetaria: 'Base monetaria', depositos_pesos: 'Depósitos en pesos', prestamos_pesos: 'Préstamos en pesos', depositos_usd: 'Depósitos en dólares', prestamos_usd: 'Préstamos en dólares',
        depositos_tesoro_bcra: 'Depósitos del Tesoro en el BCRA', enUsd: 'Equivalente en USD',
        ingresos: 'Ingresos', gasto_primario: 'Gasto primario', resultado_primario: 'Resultado primario', intereses: 'Intereses de la deuda', resultado_financiero: 'Resultado financiero (consolidado)',
        emae: 'EMAE desestacionalizado', pib_real: 'PIB a precios constantes', pib_usd: 'PIB en dólares (anualizado)', pib_ars: 'PIB en pesos (anualizado)',
        exportaciones: 'Exportaciones', importaciones: 'Importaciones', saldo_comercial: 'Saldo comercial', ripte: 'RIPTE', ripte_real: 'RIPTE real',
        u_ars: '$ por USD', u_pct: '%', u_tna: '% TNA', u_bill: 'billones de $', u_musd: 'millones de USD', u_pib: '% del PIB (12 meses)', u_idx: 'índice', u_pesos: '$ por mes',
        vsMes: 'vs mes anterior', vs30: 'vs hace 30 días', ia: 'interanual', acum12: 'Últimos 12 meses', mesLbl: 'Mes',
        sinCaucion: 'La tasa de caución no se publica en una fuente oficial abierta y gratuita, así que no se incluye.',
        reales: (m) => 'Valores reales a precios de ' + m + '.'
      },
      method: [
        'Tipo de cambio y riesgo país: API pública de ArgentinaDatos (argentinadatos.com), que recopila cotizaciones de cierre de fuentes públicas. Valores diarios (días hábiles) desde 2019. Algunas series empiezan después porque no existían antes: tarjeta (dic-2019), cripto (feb-2023), TAMAR (oct-2024) y bandas cambiarias (abr-2025).',
        'Bandas cambiarias: hasta dic-2025, cálculo propio con la regla del BCRA (piso $1.000 y techo $1.400 desde el 14/4/2025, ±1% mensual con ajuste diario); desde ene-2026, la serie oficial del BCRA.',
        'Inflación: INDEC (IPC base dic-2016 e IPIM base 2015) vía la API de series de tiempo de datos.gob.ar. UVA, CER, tasas, base monetaria, depósitos y préstamos: API de estadísticas del BCRA. Caución: sin fuente oficial abierta.',
        'Fiscal: Informe mensual de ingresos y gastos del Sector Público Nacional no financiero (Secretaría de Hacienda, base caja). Ingresos y gasto primario son la suma de sus componentes. El % del PIB suma, para los últimos 12 meses, cada flujo mensual dividido por el PIB nominal anualizado de su trimestre (INDEC); después del último trimestre publicado, el PIB se extiende con el IPC. El RIPTE de ago-2026 se dejó en blanco porque la fuente repite el valor de junio.',
        'Actividad, comercio y salarios: INDEC (EMAE, PIB trimestral, ICA) y Secretaría de Trabajo (RIPTE), vía datos.gob.ar. Los valores reales se deflactan con el IPC nacional.'
      ]
    },
    en: {
      tabFx: 'Exchange rate', tabPesos: 'Peso market', tabFiscal: 'Fiscal & activity',
      period: 'Period', p12: 'Last 12 months', p24: 'Last 24 months', pMilei: 'Since Dec-2023', pAll: 'Since 2019',
      values: 'Peso values', nominal: 'Nominal', real: 'Real (today\'s prices)',
      legendHint: 'Tap a legend item to hide or show it.',
      vsPrev: (d) => 'vs ' + d, mensual: 'monthly', interanual: 'year on year', ultimo: 'Latest',
      sec: {
        fxPrecios: ['Dollar exchange rates', 'Selling price of each dollar in pesos. Official: Banco Nación retail. Wholesale: foreign exchange market (MLC). MEP and CCL: implied rate from buying and selling bonds in pesos and dollars, locally or abroad. Card: official plus tax surcharges. Crypto: dollar stablecoins.'],
        fxBandas: ['Exchange-rate bands', 'Since 14 April 2025 the wholesale rate floats between a floor and a ceiling. The Central Bank buys if it hits the floor and sells if it hits the ceiling. Until Dec-2025 the floor fell and the ceiling rose 1% a month; since Jan-2026 they move at the pace of INDEC\'s latest monthly inflation (two-month lag).'],
        fxBrecha: ['Exchange-rate gap', 'Percentage difference of each dollar versus the wholesale rate.'],
        fxRiesgo: ['Country risk', 'Spread of Argentine dollar bonds over US Treasuries (JP Morgan EMBI), in basis points: 100 points = 1 percentage point.'],
        inflacion: ['Inflation', 'Monthly change in consumer prices (headline CPI and core, which excludes seasonal and regulated items) and wholesale prices (IPIM), per INDEC.'],
        indices: ['UVA and CER', 'Indices that adjust mortgages (UVA) and bonds and time deposits (CER) for past inflation. Shown as 100 at the start of the chart.'],
        tasas: ['Interest rates', 'Monthly average nominal annual rates (TNA). TAMAR: deposits over ARS 1 billion at private banks. BADLAR: deposits over ARS 1 million at private banks. Time deposit: 30-day rate, all banks.'],
        dinero: ['Money and credit', 'End-of-month balances. Monetary base: notes and coins plus bank reserves at the Central Bank. Private non-financial sector deposits and loans in pesos and dollars.'],
        dineroUsd: ['Dollar deposits and loans', 'End-of-month balances, USD millions.'],
        tesoroBcra: ['Treasury deposits at the Central Bank', 'National Government pesos held at the Central Bank (BCRA balance sheet, last statement of each month). It is the cash the Treasury uses to pay debt and buy dollars.'],
        fiscal: ['Fiscal balance', 'Non-financial National Public Sector, cash basis (Treasury Secretariat). Charts show the 12-month sum as % of GDP; cards show the latest month.'],
        fiscalFlujos: ['Revenue and spending', '12-month sum, % of GDP.'],
        actividad: ['Economic activity', 'EMAE: INDEC\'s monthly activity estimator, seasonally adjusted. GDP: quarterly, at 2004 prices; the chart shows growth versus the same quarter a year earlier.'],
        pib: ['GDP growth', 'Year-on-year change in quarterly real GDP.'],
        comercio: ['Foreign trade', 'Monthly goods exports and imports, USD millions (INDEC). Bars show the balance.'],
        salarios: ['Wages (RIPTE)', 'Average taxable wage of stable workers. The chart shows it in real terms (net of inflation), 100 at the start of the chart.']
      },
      l: {
        oficial: 'Official (BNA)', mayorista: 'Wholesale', blue: 'Blue (informal)', mep: 'MEP', ccl: 'CCL', tarjeta: 'Card', cripto: 'Crypto',
        banda: 'Exchange-rate band', banda_piso: 'Band floor', banda_techo: 'Band ceiling', distTecho: 'Wholesale distance to ceiling', distPiso: 'Distance to floor',
        riesgo: 'Country risk', bp: 'basis points',
        ipc: 'Headline CPI', ipc_nucleo: 'Core CPI', ipim: 'Wholesale prices (IPIM)', ipc_ia: 'CPI year on year',
        cer: 'CER', uva: 'UVA', tamar: 'TAMAR', badlar: 'BADLAR', plazo_fijo: '30-day time deposit', caucion: 'Caución (repo)',
        base_monetaria: 'Monetary base', depositos_pesos: 'Peso deposits', prestamos_pesos: 'Peso loans', depositos_usd: 'Dollar deposits', prestamos_usd: 'Dollar loans',
        depositos_tesoro_bcra: 'Treasury deposits at the Central Bank', enUsd: 'USD equivalent',
        ingresos: 'Revenue', gasto_primario: 'Primary spending', resultado_primario: 'Primary balance', intereses: 'Interest on debt', resultado_financiero: 'Overall balance (after interest)',
        emae: 'EMAE, seasonally adjusted', pib_real: 'Real GDP', pib_usd: 'GDP in dollars (annualized)', pib_ars: 'GDP in pesos (annualized)',
        exportaciones: 'Exports', importaciones: 'Imports', saldo_comercial: 'Trade balance', ripte: 'RIPTE', ripte_real: 'Real RIPTE',
        u_ars: 'ARS per USD', u_pct: '%', u_tna: '% annual rate', u_bill: 'ARS trillions', u_musd: 'USD millions', u_pib: '% of GDP (12 months)', u_idx: 'index', u_pesos: 'ARS per month',
        vsMes: 'vs previous month', vs30: 'vs 30 days ago', ia: 'year on year', acum12: 'Last 12 months', mesLbl: 'Month',
        sinCaucion: 'The caución (stock-exchange repo) rate is not published in a free, open official source, so it is not included.',
        reales: (m) => 'Real values at ' + m + ' prices.'
      },
      method: [
        'Exchange rates and country risk: ArgentinaDatos public API (argentinadatos.com), which compiles closing quotes from public sources. Daily values (business days) since 2019. Some series start later because they did not exist before: card (Dec-2019), crypto (Feb-2023), TAMAR (Oct-2024) and exchange-rate bands (Apr-2025).',
        'Exchange-rate bands: until Dec-2025, our own calculation from the Central Bank rule (floor ARS 1,000 and ceiling 1,400 from 14/4/2025, ±1% a month with daily adjustment); from Jan-2026, the official Central Bank series.',
        'Inflation: INDEC (CPI base Dec-2016 and IPIM base 2015) via the datos.gob.ar time-series API. UVA, CER, rates, monetary base, deposits and loans: Central Bank statistics API. Caución: no open official source.',
        'Fiscal: monthly revenue and spending report for the non-financial National Public Sector (Treasury Secretariat, cash basis). Revenue and primary spending are the sum of their components. % of GDP adds, over the last 12 months, each monthly flow divided by the annualized nominal GDP of its quarter (INDEC); after the last published quarter, GDP is extended with the CPI. RIPTE for Aug-2026 is left blank because the source repeats the June value.',
        'Activity, trade and wages: INDEC (EMAE, quarterly GDP, trade) and the Labor Secretariat (RIPTE), via datos.gob.ar. Real values are deflated with the national CPI.'
      ]
    }
  };
  const x = () => X[M.state.lang];
  const L = (k) => x().l[k] || k;

  // ---------- Data ----------
  const D = {};
  const pD = d3.utcParse('%Y-%m-%d'), pM = d3.utcParse('%Y-%m');
  const n = (v) => (v === '' || v === undefined || v === null ? null : +v);
  async function load(v) {
    const [fx, pesos, act, pib] = await Promise.all(['tipo_cambio', 'pesos', 'actividad', 'pib'].map((f) => d3.csv('data/' + f + '.csv?v=' + v)));
    D.fx = fx.map((r) => { const o = { d: pD(r.fecha), fecha: r.fecha }; Object.keys(r).forEach((k) => { if (k !== 'fecha') o[k] = n(r[k]); }); return o; });
    const mon = (rows) => rows.map((r) => { const o = { d: pM(r.mes), mes: r.mes }; Object.keys(r).forEach((k) => { if (k !== 'mes') o[k] = n(r[k]); }); return o; });
    D.pesos = mon(pesos); D.act = mon(act);
    D.pib = pib.map((r) => { const [y, q] = r.trimestre.split('-T'); return { q: r.trimestre, d: new Date(Date.UTC(+y, (+q - 1) * 3, 1)), real: n(r.pib_real_2004_ars_mm), ars: n(r.pib_corriente_ars_mm), usd: n(r.pib_corriente_usd_mm) }; });
    derive();
    D.ok = true;
  }

  function derive() {
    // IPC monthly and yoy changes; deflator
    const P = D.pesos;
    P.forEach((r, i) => {
      ['ipc', 'ipc_nucleo', 'ipim'].forEach((k) => {
        const p1 = P[i - 1], p12 = P[i - 12];
        r[k + '_m'] = p1 && r[k] && p1[k] ? (r[k] / p1[k] - 1) * 100 : null;
        r[k + '_ia'] = p12 && r[k] && p12[k] ? (r[k] / p12[k] - 1) * 100 : null;
      });
    });
    D.ipcBy = new Map(P.filter((r) => r.ipc).map((r) => [r.mes, r.ipc]));
    const lastIpc = P.filter((r) => r.ipc).slice(-1)[0];
    D.ipcLast = lastIpc;
    D.defl = (mes) => { let m = mes; let v = D.ipcBy.get(m); if (!v) v = lastIpc.ipc; return lastIpc.ipc / v; };
    // GDP annual (avg of last 4 annualized quarters ending at or before month)
    // Annualized nominal GDP of each month's quarter; past the last quarter, extended with the CPI.
    const qAr = D.pib.filter((q) => q.ars);
    const lastQ = qAr[qAr.length - 1];
    const lastQm = lastQ ? d3.utcFormat('%Y-%m')(d3.utcMonth.offset(lastQ.d, 1)) : null;
    const gdpM = (r) => {
      const q = qAr.find((z) => r.d >= z.d && r.d < d3.utcMonth.offset(z.d, 3));
      if (q) return q.ars;
      if (!lastQ || r.d < lastQ.d) return null;
      const a = D.ipcBy.get(r.mes) || lastIpc.ipc, b = D.ipcBy.get(lastQm);
      return b ? lastQ.ars * a / b : null;
    };
    const A = D.act;
    A.forEach((r, i) => {
      const w = A.slice(Math.max(0, i - 11), i + 1);
      ['ingresos', 'gasto_primario', 'resultado_primario', 'intereses', 'resultado_financiero'].forEach((k) => {
        r[k + '_pib'] = w.length === 12 && w.every((z) => z[k] !== null && gdpM(z)) ? d3.sum(w, (z) => z[k] / gdpM(z)) * 100 : null;
      });
      ['exportaciones', 'importaciones', 'saldo_comercial'].forEach((k) => { r[k + '_12'] = w.length === 12 && w.every((z) => z[k] !== null) ? d3.sum(w, (z) => z[k]) : null; });
      const p12 = A[i - 12], p1 = A[i - 1];
      r.emae_m = p1 && r.emae_desest && p1.emae_desest ? (r.emae_desest / p1.emae_desest - 1) * 100 : null;
      r.emae_ia = p12 && r.emae && p12.emae ? (r.emae / p12.emae - 1) * 100 : null;
      r.ripte_ia = p12 && r.ripte && p12.ripte ? (r.ripte / p12.ripte - 1) * 100 : null;
      const ipcNow = D.ipcBy.get(r.mes), ipc12 = p12 ? D.ipcBy.get(p12.mes) : null;
      r.ripte_real_ia = r.ripte_ia !== null && ipcNow && ipc12 ? ((1 + r.ripte_ia / 100) / (ipcNow / ipc12) - 1) * 100 : null;
      r.ripte_real = r.ripte && ipcNow ? r.ripte / ipcNow : null;
    });
    D.pib.forEach((q, i) => { const p = D.pib[i - 4]; q.ia = p && q.real && p.real ? (q.real / p.real - 1) * 100 : null; });
    // FX gaps and band distance
    D.fx.forEach((r) => {
      ['oficial', 'blue', 'mep', 'ccl', 'tarjeta', 'cripto'].forEach((k) => { r['brecha_' + k] = r[k] && r.mayorista ? (r[k] / r.mayorista - 1) * 100 : null; });
    });
  }

  // ---------- Helpers ----------
  const ST = M.state;
  const desde = () => {
    const now = new Date();
    if (ST.per === '12') return d3.utcMonth.offset(d3.utcMonth.floor(now), -12);
    if (ST.per === '24') return d3.utcMonth.offset(d3.utcMonth.floor(now), -24);
    if (ST.per === 'milei') return new Date(Date.UTC(2023, 11, 1));
    return new Date(Date.UTC(2019, 0, 1));
  };
  const inRange = (rows) => rows; // charts clip themselves (per-chart range); cards use full data
  const f = (dec) => (v) => (v === null || v === undefined || isNaN(v) ? '—' : M.nf(dec).format(v));
  const fp = (dec) => (v) => (v === null || v === undefined || isNaN(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + M.nf(dec).format(Math.abs(v)) + '%');
  const fpp = (dec) => (v) => (v === null || v === undefined || isNaN(v) ? '—' : M.nf(dec).format(v) + '%');
  const last = (rows, k) => { for (let i = rows.length - 1; i >= 0; i--) if (rows[i][k] !== null && rows[i][k] !== undefined) return rows[i]; return null; };
  const before = (rows, k, row, days) => { const t = d3.utcDay.offset(row.d, -days); let best = null; rows.forEach((r) => { if (r[k] !== null && r.d <= t) best = r; }); return best; };
  const mesLbl = (d) => M.tr().months[d.getUTCMonth()] + '-' + d.getUTCFullYear();
  const diaLbl = (d) => d3.utcFormat('%d/%m/%Y')(d);
  const real = () => ST.val === 'real';

  function card(label, value, unitTxt, chg, cls, sub) {
    const c = M.el('div', { class: 'mda-card' }, M.el('span', { class: 'mda-card-label' }, label), M.el('span', { class: 'mda-card-value' }, value), M.el('span', { class: 'unit' }, unitTxt));
    if (chg) { const s = M.el('span', { class: 'mda-chg' }, chg); if (cls) s.classList.add(cls); c.append(s); }
    if (sub) c.append(M.el('span', { class: 'mda-chg' }, sub));
    return c;
  }
  const tone = (v, goodUp) => (v === null || v === 0 || goodUp === null ? null : (v > 0) === goodUp ? 'is-ok' : 'is-bad');

  function section(panel, key, extra) {
    const [h, def] = x().sec[key];
    const s = M.el('section', { class: 'mda-section', id: 'sec-' + key }, M.el('h2', {}, h), M.el('p', { class: 'mda-def' }, def));
    if (extra) s.append(M.el('p', { class: 'mda-aviso' }, extra));
    panel.append(s); return s;
  }

  // Generic time-series chart. series: [{key,label,color,pts:[{d,v}],kind:'line'|'bar'}]; opt: {fmt, band:{lo:[],hi:[]}, zero, dayAxis, unit, h}
  const hidden = new Set(['tarjeta']);
  function tsChart(container, seriesAll, opt) {
    container.replaceChildren();
    opt = opt || {};
    // per-chart date range
    const allDates = seriesAll.flatMap((s) => s.pts.filter((p) => p.v !== null && p.v !== undefined).map((p) => p.d)).concat(opt.band ? opt.band.lo.filter((p) => p.v !== null).map((p) => p.d) : []);
    if (!allDates.length) { container.append(M.el('p', { class: 'mda-aviso' }, M.tr().noData)); return; }
    const opt0 = opt;
    const [from, to] = M.rangeBar(container, container.dataset.id || 'c', d3.extent(allDates), desde(), () => tsChart(container, seriesAll, opt0));
    const cut = (pts) => M.clip(pts, (p) => p.d, from, to);
    const series = seriesAll.map((s) => {
      let p = cut(s.pts);
      if (s.rebase) { const b = p.find((q) => q.v !== null && q.v !== undefined); p = b ? p.map((q) => ({ d: q.d, v: q.v === null ? null : (q.v / b.v) * 100 })) : p; }
      return Object.assign({}, s, { pts: p });
    });
    if (opt.band) opt = Object.assign({}, opt, { band: { lo: cut(opt.band.lo), hi: cut(opt.band.hi), full: opt.band.full || opt.band } });
    const fmtv = opt.fmt || f(0);
    const legend = M.el('div', { class: 'mda-legend' });
    const items = series.slice();
    if (opt.band) items.unshift({ key: 'banda', label: L('banda'), color: 'var(--band)', isBand: true });
    items.forEach((s) => {
      const i = M.el('i'); i.style.background = s.color; if (s.isBand) { i.style.height = '10px'; i.style.opacity = '0.6'; }
      const sp = M.el('span', { role: 'button', tabindex: '0', 'aria-pressed': hidden.has(s.key) ? 'false' : 'true' }, i, s.label);
      if (hidden.has(s.key)) sp.classList.add('is-off');
      const tog = () => { if (hidden.has(s.key)) hidden.delete(s.key); else hidden.add(s.key); tsChart(container, series, opt); };
      sp.addEventListener('click', tog); sp.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tog(); } });
      legend.append(sp);
    });
    container.append(legend);
    const vis = series.filter((s) => !hidden.has(s.key));
    const showBand = opt.band && !hidden.has('banda');
    const W = Math.max(280, container.clientWidth || 600), H = opt.h || 280;
    const svg = d3.select(container).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', series.map((s) => s.label).join(', '));
    const allPts = vis.flatMap((s) => s.pts).concat(showBand ? opt.band.lo.concat(opt.band.hi) : []);
    const dates = series.flatMap((s) => s.pts.map((p) => p.d)).concat(opt.band ? opt.band.lo.map((p) => p.d) : []);
    if (!dates.length) { container.append(M.el('p', { class: 'mda-aviso' }, M.tr().noData)); return; }
    const vals = allPts.map((p) => p.v).filter((v) => v !== null && !isNaN(v));
    let lo = d3.min(vals) ?? 0, hi = d3.max(vals) ?? 1;
    if (opt.zero || vis.some((s) => s.kind === 'bar')) { lo = Math.min(0, lo); hi = Math.max(0, hi); }
    if (lo === hi) { hi = lo + 1; }
    const y = d3.scaleLinear().domain([lo, hi]).nice();
    const tf = opt.tick || f(0);
    const mL = Math.ceil(M.measure(svg, y.ticks(5).map(tf))) + 14;
    const m = { t: 8, r: 16, b: 24, l: mL };
    const ext = d3.extent(dates);
    const x = d3.scaleUtc().domain(ext).range([m.l, W - m.r]);
    y.range([H - m.b, m.t]);
    const spanDays = (ext[1] - ext[0]) / 864e5;
    const mlab = (d) => M.tr().months[d.getUTCMonth()] + '-' + String(d.getUTCFullYear()).slice(2);
    const maxT = Math.max(2, Math.floor((W - m.l - m.r) / 62));
    let xt, tfmt;
    const uniq = [...new Set(dates.map((d) => +d))].sort((a, b) => a - b).map((t) => new Date(t));
    if (!opt.dayAxis && uniq.length <= maxT) { xt = uniq; tfmt = opt.quarter ? ((d) => d.getUTCFullYear() + '-T' + (Math.floor(d.getUTCMonth() / 3) + 1)) : mlab; }
    else if (spanDays < 120) { xt = x.ticks(Math.min(6, maxT)); tfmt = d3.utcFormat('%d/%m'); }
    else if (spanDays < 2200) { const steps = [1, 2, 3, 6, 12]; const st = steps.find((k) => spanDays / 30.4 / k <= maxT) || 12; xt = x.ticks(d3.utcMonth.every(st)); tfmt = st === 12 ? d3.utcFormat('%Y') : mlab; }
    else { xt = x.ticks(d3.utcYear.every(Math.ceil(spanDays / 365 / maxT))); tfmt = d3.utcFormat('%Y'); }
    svg.append('g').attr('transform', `translate(0,${H - m.b})`).call(d3.axisBottom(x).tickValues(xt).tickFormat(tfmt).tickSizeOuter(0));
    svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickFormat(tf).tickSize(-(W - m.l - m.r))).call((g) => g.select('.domain').remove());
    if (lo < 0) svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(0)).attr('y2', y(0)).style('stroke', 'var(--axis)');
    if (showBand) {
      const byD = new Map(opt.band.hi.map((p) => [+p.d, p.v]));
      const bp = opt.band.lo.filter((p) => p.v !== null && byD.get(+p.d) !== null && byD.get(+p.d) !== undefined).map((p) => ({ d: p.d, lo: p.v, hi: byD.get(+p.d) }));
      svg.append('path').datum(bp).style('fill', 'var(--band)').style('opacity', 0.35).attr('d', d3.area().x((p) => x(p.d)).y0((p) => y(p.lo)).y1((p) => y(p.hi)));
      ['lo', 'hi'].forEach((k) => svg.append('path').datum(bp).attr('fill', 'none').style('stroke', 'var(--band-line)').attr('stroke-width', 1.2).style('stroke-dasharray', '4 3').attr('d', d3.line().x((p) => x(p.d)).y((p) => y(p[k]))));
    }
    // bars
    vis.filter((s) => s.kind === 'bar').forEach((s) => {
      const pts = s.pts.filter((p) => p.v !== null);
      const step = pts.length > 1 ? (x(pts[pts.length - 1].d) - x(pts[0].d)) / (pts.length - 1) : 20;
      const bw = Math.max(2, step * 0.7);
      svg.append('g').selectAll('rect').data(pts).join('rect').attr('x', (p) => x(p.d) - bw / 2).attr('width', bw)
        .attr('y', (p) => y(Math.max(0, p.v))).attr('height', (p) => Math.max(0.5, Math.abs(y(p.v) - y(0)))).style('fill', (p) => (p.v < 0 && s.neg ? s.neg : s.color)).style('opacity', 0.85);
    });
    vis.filter((s) => s.kind !== 'bar').forEach((s) => {
      svg.append('path').datum(s.pts).attr('fill', 'none').style('stroke', s.color).attr('stroke-width', s.w || 2)
        .attr('d', d3.line().defined((p) => p.v !== null && p.v !== undefined && !isNaN(p.v)).x((p) => x(p.d)).y((p) => y(p.v)));
    });
    // tooltip
    const tt = M.tooltip(container), dots = svg.append('g');
    const allD = [...new Set(dates.map((d) => +d))].sort((a, b) => a - b).map((t) => new Date(t));
    const bis = d3.bisector((d) => d).center;
    const at = (pts, d) => { const p = pts.find((q) => +q.d === +d); return p ? p.v : null; };
    svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const d = allD[bis(allD, x.invert(d3.pointer(ev)[0]))]; if (!d) return;
        dots.selectAll('*').remove();
        const lines = [opt.dayAxis ? diaLbl(d) : opt.quarter ? (d.getUTCFullYear() + '-T' + (Math.floor(d.getUTCMonth() / 3) + 1)) : mesLbl(d)];
        if (showBand) { const a = at(opt.band.lo, d), b = at(opt.band.hi, d); if (a !== null) lines.push(L('banda_piso') + ': ' + fmtv(a)); if (b !== null) lines.push(L('banda_techo') + ': ' + fmtv(b)); }
        vis.forEach((s) => { const v = at(s.pts, d); if (v !== null && v !== undefined && !isNaN(v)) { lines.push(s.label + ': ' + fmtv(v)); if (s.kind !== 'bar') dots.append('circle').attr('cx', x(d)).attr('cy', y(v)).attr('r', 3.5).style('fill', s.color); } });
        tt.show(ev, lines);
      })
      .on('pointerleave', () => { tt.hide(); dots.selectAll('*').remove(); });
  }
  const C = M.COLORS;
  const pts = (rows, k, tfn) => rows.map((r) => ({ d: r.d, v: r[k] === null || r[k] === undefined ? null : tfn ? tfn(r[k], r) : r[k] }));
  const chartBox = (s) => { const c = M.el('div', { class: 'mda-chart' }); c.dataset.id = s.id + '-' + s.querySelectorAll('.mda-chart').length; s.append(c); return c; };
  const cards = (s, list) => { const w = M.el('div', { class: 'mda-cards' }); list.forEach((c) => w.append(c)); s.append(w); };

  // ---------- Tab: Tipo de cambio ----------
  function renderFx(panel) {
    const R = D.fx, V = inRange(R);
    const keys = ['oficial', 'mayorista', 'blue', 'mep', 'ccl', 'tarjeta', 'cripto'];
    let s = section(panel, 'fxPrecios');
    cards(s, keys.map((k) => {
      const r = last(R, k); const p = r ? before(R, k, r, 30) : null;
      const ch = r && p ? (r[k] / p[k] - 1) * 100 : null;
      return card(L(k), f(2)(r ? r[k] : null), L('u_ars') + (r ? ' · ' + diaLbl(r.d) : ''), fp(1)(ch) + ' ' + L('vs30'), null);
    }));
    // Bands
    s = section(panel, 'fxBandas');
    const rb = last(R, 'banda_techo');
    if (rb) {
      const dT = (rb.banda_techo / rb.mayorista - 1) * 100, dP = (rb.mayorista / rb.banda_piso - 1) * 100;
      cards(s, [
        card(L('banda_piso'), f(2)(rb.banda_piso), L('u_ars') + ' · ' + diaLbl(rb.d)),
        card(L('banda_techo'), f(2)(rb.banda_techo), L('u_ars') + ' · ' + diaLbl(rb.d)),
        card(L('mayorista'), f(2)(rb.mayorista), L('u_ars')),
        card(L('distTecho'), fpp(1)(dT), '', L('distPiso') + ': ' + fpp(1)(dP))
      ]);
    }
    const ser = keys.map((k, i) => ({ key: k, label: L(k), color: C[i], pts: pts(V, k), w: k === 'mayorista' ? 2.6 : 1.6 }));
    tsChart(chartBox(s), ser, { fmt: f(2), band: { lo: pts(V, 'banda_piso'), hi: pts(V, 'banda_techo') }, dayAxis: true, h: 340 });
    s.append(M.el('p', { class: 'mda-def' }, x().legendHint));
    // Gap
    s = section(panel, 'fxBrecha');
    const gk = ['oficial', 'blue', 'mep', 'ccl', 'cripto'];
    tsChart(chartBox(s), gk.map((k) => ({ key: 'brecha_' + k, label: L(k), color: C[keys.indexOf(k)], pts: pts(V, 'brecha_' + k) })), { fmt: fp(1), tick: (v) => M.nf(0).format(v) + '%', dayAxis: true, zero: true });
    // Riesgo país
    s = section(panel, 'fxRiesgo');
    const rr = last(R, 'riesgo_pais'), rp = rr ? before(R, 'riesgo_pais', rr, 30) : null, r0 = R.find((r) => r.riesgo_pais !== null && r.d >= desde());
    cards(s, [
      card(L('riesgo'), f(0)(rr && rr.riesgo_pais), L('bp') + (rr ? ' · ' + diaLbl(rr.d) : ''), (rr && rp ? (rr.riesgo_pais - rp.riesgo_pais > 0 ? '+' : '') + M.nf(0).format(rr.riesgo_pais - rp.riesgo_pais) : '—') + ' ' + L('vs30'), rr && rp ? tone(rr.riesgo_pais - rp.riesgo_pais, false) : null),
      card(L('riesgo') + ' · ' + (r0 ? diaLbl(r0.d) : ''), f(0)(r0 && r0.riesgo_pais), L('bp'))
    ]);
    tsChart(chartBox(s), [{ key: 'rp', label: L('riesgo'), color: C[4], pts: pts(V, 'riesgo_pais') }], { fmt: f(0), dayAxis: true, zero: true });
  }

  // ---------- Tab: Mercado de pesos ----------
  function renderPesos(panel) {
    const P = D.pesos, V = inRange(P);
    // Inflation
    let s = section(panel, 'inflacion');
    cards(s, ['ipc', 'ipc_nucleo', 'ipim'].map((k) => { const r = last(P, k + '_m'); return card(L(k), fpp(1)(r && r[k + '_m']), x().mensual + (r ? ' · ' + mesLbl(r.d) : ''), null, null, fpp(1)(r && r[k + '_ia']) + ' ' + x().interanual); }));
    tsChart(chartBox(s), ['ipc', 'ipc_nucleo', 'ipim'].map((k, i) => ({ key: k + '_m', label: L(k), color: C[i], pts: pts(V, k + '_m') })), { fmt: fpp(1), tick: (v) => M.nf(0).format(v) + '%', zero: true });
    // UVA / CER
    s = section(panel, 'indices');
    cards(s, ['uva', 'cer'].map((k) => { const r = last(P, k), p = r ? P[P.indexOf(r) - 1] : null, p12 = r ? P[P.indexOf(r) - 12] : null; return card(L(k), f(k === 'cer' ? 2 : 2)(r && r[k]), L('u_idx') + (r ? ' · ' + mesLbl(r.d) : ''), fp(1)(r && p ? (r[k] / p[k] - 1) * 100 : null) + ' ' + L('vsMes'), null, fp(1)(r && p12 ? (r[k] / p12[k] - 1) * 100 : null) + ' ' + L('ia')); }));
    tsChart(chartBox(s), ['uva', 'cer'].map((k, i) => ({ key: k, label: L(k), color: C[i + 1], pts: pts(V, k), rebase: true })).concat([{ key: 'ipcidx', label: L('ipc'), color: C[4], pts: pts(V, 'ipc'), rebase: true }]), { fmt: f(1), tick: f(0) });
    // Rates
    s = section(panel, 'tasas', L('sinCaucion'));
    cards(s, ['tamar', 'badlar', 'plazo_fijo'].map((k) => { const r = last(P, k), p = r ? P[P.indexOf(r) - 1] : null; const dv = r && p ? r[k] - p[k] : null; return card(L(k), fpp(1)(r && r[k]), L('u_tna') + (r ? ' · ' + mesLbl(r.d) : ''), (dv === null ? '—' : (dv > 0 ? '+' : dv < 0 ? '−' : '') + M.nf(1).format(Math.abs(dv)) + ' p.p.') + ' ' + L('vsMes')); }));
    tsChart(chartBox(s), ['tamar', 'badlar', 'plazo_fijo'].map((k, i) => ({ key: k, label: L(k), color: C[i], pts: pts(V, k) })).concat([{ key: 'ipc_anual', label: L('ipc_ia'), color: C[4], pts: pts(V, 'ipc_ia'), w: 1.4 }]), { fmt: fpp(1), tick: (v) => M.nf(0).format(v) + '%', zero: true });
    // Money (ARS)
    const lr = D.ipcLast;
    const rl = real() ? x().l.reales(mesLbl(lr.d)) : null;
    s = section(panel, 'dinero', rl);
    const tv = (v, r) => (v / 1e6) * (real() ? D.defl(r.mes) : 1);
    const mk = ['base_monetaria', 'depositos_pesos', 'prestamos_pesos'];
    cards(s, mk.map((k) => { const r = last(P, k), p = r ? P[P.indexOf(r) - 1] : null, p12 = r ? P[P.indexOf(r) - 12] : null; const rv = (q) => (q ? q[k] * D.defl(q.mes) : null); return card(L(k), f(1)(r && r[k] / 1e6), L('u_bill') + (r ? ' · ' + mesLbl(r.d) : ''), fp(1)(r && p ? (r[k] / p[k] - 1) * 100 : null) + ' ' + L('vsMes'), null, fp(1)(r && p12 ? (rv(r) / rv(p12) - 1) * 100 : null) + ' ' + L('ia') + ' (' + x().real.split(' ')[0].toLowerCase() + ')'); }));
    tsChart(chartBox(s), mk.map((k, i) => ({ key: k, label: L(k), color: C[i], pts: pts(V, k, tv) })), { fmt: f(1), zero: true });
    s = section(panel, 'dineroUsd');
    const uk = ['depositos_usd', 'prestamos_usd'];
    cards(s, uk.map((k) => { const r = last(P, k), p = r ? P[P.indexOf(r) - 1] : null; return card(L(k), f(0)(r && r[k]), L('u_musd') + (r ? ' · ' + mesLbl(r.d) : ''), fp(1)(r && p ? (r[k] / p[k] - 1) * 100 : null) + ' ' + L('vsMes')); }));
    tsChart(chartBox(s), uk.map((k, i) => ({ key: k, label: L(k), color: C[i + 3], pts: pts(V, k) })), { fmt: f(0), zero: true });
    // Treasury deposits
    s = section(panel, 'tesoroBcra', rl);
    const rt = last(P, 'depositos_tesoro_bcra'), pt = rt ? P[P.indexOf(rt) - 1] : null;
    const tcm = rt ? rt.a3500_prom : null;
    cards(s, [
      card(L('depositos_tesoro_bcra'), f(1)(rt && rt.depositos_tesoro_bcra / 1e6), L('u_bill') + (rt ? ' · ' + mesLbl(rt.d) : ''), fp(1)(rt && pt ? (rt.depositos_tesoro_bcra / pt.depositos_tesoro_bcra - 1) * 100 : null) + ' ' + L('vsMes')),
      card(L('enUsd'), f(0)(rt && tcm ? rt.depositos_tesoro_bcra / tcm : null), L('u_musd'))
    ]);
    tsChart(chartBox(s), [{ key: 'dt', label: L('depositos_tesoro_bcra'), color: C[0], pts: pts(V, 'depositos_tesoro_bcra', tv), kind: 'bar' }], { fmt: f(1), zero: true });
  }

  // ---------- Tab: Fiscal y actividad ----------
  function renderFiscal(panel) {
    const A = D.act, V = inRange(A);
    const rl = real() ? x().l.reales(mesLbl(D.ipcLast.d)) : null;
    let s = section(panel, 'fiscal', rl);
    const fk = ['ingresos', 'gasto_primario', 'resultado_primario', 'intereses', 'resultado_financiero'];
    const good = { ingresos: null, gasto_primario: null, resultado_primario: true, intereses: false, resultado_financiero: true };
    cards(s, fk.map((k) => {
      const r = last(A, k); const v = r ? (r[k] / 1e6) * (real() ? D.defl(r.mes) : 1) : null;
      const sub = r && r[k + '_pib'] !== null ? M.nf(2).format(r[k + '_pib']) + '% ' + (M.state.lang === 'es' ? 'del PIB, 12 meses' : 'of GDP, 12 months') : null;
      const cl = r && r[k + '_pib'] !== null && good[k] !== null ? (good[k] ? (r[k] >= 0 ? 'is-ok' : 'is-bad') : null) : null;
      return card(L(k), f(2)(v), L('u_bill') + (r ? ' · ' + mesLbl(r.d) : ''), sub, cl);
    }));
    tsChart(chartBox(s), [
      { key: 'resultado_primario_pib', label: L('resultado_primario'), color: C[3], pts: pts(V, 'resultado_primario_pib') },
      { key: 'intereses_pib', label: L('intereses'), color: C[4], pts: pts(V, 'intereses_pib') },
      { key: 'resultado_financiero_pib', label: L('resultado_financiero'), color: C[0], pts: pts(V, 'resultado_financiero_pib'), w: 2.6 }
    ], { fmt: (v) => M.nf(2).format(v) + '%', tick: (v) => M.nf(1).format(v) + '%', zero: true });
    s = section(panel, 'fiscalFlujos');
    tsChart(chartBox(s), [
      { key: 'ingresos_pib', label: L('ingresos'), color: C[1], pts: pts(V, 'ingresos_pib') },
      { key: 'gasto_primario_pib', label: L('gasto_primario'), color: C[2], pts: pts(V, 'gasto_primario_pib') }
    ], { fmt: (v) => M.nf(2).format(v) + '%', tick: (v) => M.nf(0).format(v) + '%' });
  }

  function renderActividad(panel) {
    const A = D.act, V = inRange(A);
    let s = section(panel, 'actividad');
    const re = last(A, 'emae_desest'), q = D.pib.filter((z) => z.ia !== null).slice(-1)[0], qu = D.pib.filter((z) => z.usd).slice(-1)[0];
    cards(s, [
      card(L('emae'), fp(1)(re && re.emae_m), x().mensual + (re ? ' · ' + mesLbl(re.d) : ''), null, null, fp(1)(re && re.emae_ia) + ' ' + x().interanual),
      card(L('pib_real'), fp(1)(q && q.ia), x().interanual + (q ? ' · ' + q.q : '')),
      card(L('pib_usd'), f(0)(qu && qu.usd / 1000), (M.state.lang === 'es' ? 'miles de millones de USD' : 'USD billions') + (qu ? ' · ' + qu.q : '')),
      card(L('pib_ars'), f(0)(qu && qu.ars / 1e6), L('u_bill') + (qu ? ' · ' + qu.q : ''))
    ]);
    tsChart(chartBox(s), [{ key: 'emae', label: L('emae'), color: C[0], pts: pts(V, 'emae_desest') }], { fmt: f(1), tick: f(0) });
    s = section(panel, 'pib');
    const PQ = D.pib;
    tsChart(chartBox(s), [{ key: 'pibia', label: L('pib_real') + ' (' + x().interanual + ')', color: C[1], neg: 'var(--c5)', pts: PQ.map((z) => ({ d: z.d, v: z.ia })), kind: 'bar' }], { fmt: fp(1), tick: (v) => M.nf(0).format(v) + '%', zero: true, quarter: true });
    // Trade
    s = section(panel, 'comercio');
    const tk = ['exportaciones', 'importaciones', 'saldo_comercial'];
    cards(s, tk.map((k) => { const r = last(A, k); return card(L(k), f(0)(r && r[k]), L('u_musd') + (r ? ' · ' + mesLbl(r.d) : ''), null, k === 'saldo_comercial' && r ? (r[k] >= 0 ? 'is-ok' : 'is-bad') : null, L('acum12') + ': ' + f(0)(r && r[k + '_12'])); }));
    tsChart(chartBox(s), [
      { key: 'saldo_comercial', label: L('saldo_comercial'), color: C[6], neg: 'var(--c5)', pts: pts(V, 'saldo_comercial'), kind: 'bar' },
      { key: 'exportaciones', label: L('exportaciones'), color: C[3], pts: pts(V, 'exportaciones') },
      { key: 'importaciones', label: L('importaciones'), color: C[4], pts: pts(V, 'importaciones') }
    ], { fmt: f(0), zero: true });
    // Wages
    s = section(panel, 'salarios');
    const rr = last(A, 'ripte');
    cards(s, [
      card(L('ripte'), f(0)(rr && rr.ripte * (real() ? D.defl(rr.mes) : 1)), L('u_pesos') + (rr ? ' · ' + mesLbl(rr.d) : '')),
      card(L('ripte') + ' · ' + x().interanual, fp(1)(rr && rr.ripte_ia), M.state.lang === 'es' ? 'nominal' : 'nominal'),
      card(L('ripte_real') + ' · ' + x().interanual, fp(1)(rr && rr.ripte_real_ia), M.state.lang === 'es' ? 'descontada la inflación' : 'net of inflation', null, rr ? tone(rr.ripte_real_ia, true) : null)
    ]);
    tsChart(chartBox(s), [{ key: 'ripte_real', label: L('ripte_real') + ' (100 = ' + (M.state.lang === 'es' ? 'inicio del gráfico' : 'chart start') + ')', color: C[0], pts: pts(V, 'ripte_real'), rebase: true }], { fmt: f(1), tick: f(0) });
  }


  // ---------- Reservas netas: composition with toggles ----------
  const RN_ITEMS = ['encajes', 'swap_china', 'repo', 'swap_eeuu', 'otros', 'bopreal'];
  const RN_ON = new Set(['encajes', 'swap_china', 'repo', 'swap_eeuu', 'otros']); // default = site's net reserves
  const RNX = {
    es: {
      title: 'Composición de las reservas netas',
      def: 'Partimos de las reservas brutas y restamos los pasivos en dólares que no son de libre disponibilidad. Marcá o desmarcá cada concepto para armar tu propio cálculo; las tarjetas y los gráficos se actualizan al instante. Por defecto se usa el mismo criterio que el resto del sitio.',
      brutas: 'Reservas brutas', netas: 'Reservas netas (tu cálculo)', restas: 'Total restado', mes: (m) => 'Mes: ' + m, oficial: 'dato del balance del BCRA', supuesto: 'supuesto propio', reset: 'Volver al criterio del sitio',
      wf: 'De brutas a netas', serie: 'Brutas y netas en el tiempo', pasivos: 'Pasivos que se restan', unit: 'millones de USD',
      items: {
        encajes: ['Encajes en dólares de los bancos', 'Dólares de los depósitos que los bancos dejan en el BCRA; son de los ahorristas.'],
        swap_china: ['Swap con China', 'Línea en yuanes con el Banco Popular de China; se resta el total, activado o no.'],
        repo: ['REPO con bancos internacionales', 'Préstamos de bancos con garantía de bonos, que hay que devolver.'],
        swap_eeuu: ['Swap con el Tesoro de EE.UU.', 'Monto activado de la línea con EE.UU. (en cero hasta tener fechas firmes).'],
        otros: ['Otros pasivos de corto plazo', 'Otros compromisos en dólares, si los hubiera.'],
        bopreal: ['BOPREAL', 'Bonos del BCRA en dólares para importadores. Algunos analistas también los restan. El balance los separa recién desde 2026.']
      }
    },
    en: {
      title: 'Net reserves breakdown',
      def: 'We start from gross reserves and subtract dollar liabilities that are not freely available. Tick or untick each item to build your own measure; cards and charts update instantly. By default it matches the rest of the site.',
      brutas: 'Gross reserves', netas: 'Net reserves (your measure)', restas: 'Total subtracted', mes: (m) => 'Month: ' + m, oficial: 'Central Bank balance sheet', supuesto: 'our assumption', reset: 'Back to the site\'s measure',
      wf: 'From gross to net', serie: 'Gross and net over time', pasivos: 'Liabilities subtracted', unit: 'USD millions',
      items: {
        encajes: ['Banks\' USD reserve requirements', 'Depositors\' dollars that banks keep at the Central Bank.'],
        swap_china: ['China swap', 'Yuan line with the People\'s Bank of China; the full amount is subtracted, activated or not.'],
        repo: ['Repos with international banks', 'Bond-backed bank loans that must be repaid.'],
        swap_eeuu: ['US Treasury swap', 'Activated amount of the US line (zero until firm dates are known).'],
        otros: ['Other short-term liabilities', 'Other dollar commitments, if any.'],
        bopreal: ['BOPREAL', 'Central Bank dollar bonds for importers. Some analysts also subtract them. The balance sheet separates them only from 2026.']
      }
    }
  };
  const RN_SRC = { encajes: 'oficial', swap_china: 'supuesto', repo: 'supuesto', swap_eeuu: 'supuesto', otros: 'supuesto', bopreal: 'oficial' };
  const RN_COL = { encajes: 'var(--c2)', swap_china: 'var(--c5)', repo: 'var(--c3)', swap_eeuu: 'var(--c6)', otros: 'var(--c9)', bopreal: 'var(--c8)' };

  function waterfall(container, steps) {
    container.replaceChildren();
    const W = Math.max(280, container.clientWidth || 600), bh = 22, lab = 18, gap = 10, row = lab + bh + gap;
    const m = { t: 2, r: 70, b: 2, l: 2 };
    const H = m.t + m.b + steps.length * row - gap;
    const svg = d3.select(container).append('svg').attr('width', W).attr('height', H).attr('role', 'img').attr('aria-label', steps.map((st) => st.label + ' ' + M.nf(0).format(st.v)).join(', '));
    const lo = Math.min(0, d3.min(steps, (st) => Math.min(st.a, st.b))), hi = d3.max(steps, (st) => Math.max(st.a, st.b));
    const x = d3.scaleLinear().domain([lo, hi]).range([m.l, W - m.r]);
    steps.forEach((st, i) => {
      const y = m.t + i * row;
      const x0 = x(Math.min(st.a, st.b));
      const tl = svg.append('text').attr('x', st.total ? m.l : x0).attr('y', y + 12).attr('text-anchor', 'start').attr('class', 'mda-wf-label' + (st.total ? ' is-total' : '')).text(st.label);
      const tw = tl.node().getComputedTextLength ? tl.node().getComputedTextLength() : 0;
      if (!st.total && x0 + tw > W - 2) tl.attr('x', Math.max(m.l + tw, x(Math.max(st.a, st.b)))).attr('text-anchor', 'end');
      svg.append('rect').attr('x', x0).attr('y', y + lab).attr('width', Math.max(1.5, Math.abs(x(st.b) - x(st.a)))).attr('height', bh).attr('rx', 3).style('fill', st.color);
      svg.append('text').attr('x', x(Math.max(st.a, st.b)) + 6).attr('y', y + lab + bh / 2).attr('dy', '0.35em').attr('class', 'mda-wf-value').text((st.total ? '' : '−') + M.nf(0).format(Math.abs(st.v)));
      if (i < steps.length - 1) svg.append('line').attr('x1', x(st.b)).attr('x2', x(st.b)).attr('y1', y + lab + bh).attr('y2', y + row + lab).style('stroke', 'var(--axis)').style('stroke-dasharray', '2 2');
    });
    if (lo < 0) svg.append('line').attr('x1', x(0)).attr('x2', x(0)).attr('y1', m.t).attr('y2', H - m.b).style('stroke', 'var(--axis)');
  }

  function renderReservas(panel) {
    let sec = document.getElementById('sec-reservasNetas');
    if (!sec) { sec = M.el('section', { class: 'mda-section', id: 'sec-reservasNetas' }); panel.append(sec); }
    const t = RNX[M.state.lang];
    const DD = M.data();
    const S = DD.serie;
    const row = S.find((r) => r.mes === M.state.mes) || S[S.length - 1];
    const net = (r) => (r.rn_brutas === null ? null : r.rn_brutas - RN_ITEMS.reduce((acc, k) => acc + (RN_ON.has(k) ? r['rn_' + k] || 0 : 0), 0));
    const redraw = () => renderReservas(panel);
    sec.replaceChildren(M.el('h2', {}, t.title), M.el('p', { class: 'mda-def' }, t.def));
    // toggles
    const list = M.el('div', { class: 'mda-rn-list' });
    RN_ITEMS.forEach((k) => {
      const [lab, desc] = t.items[k];
      const v = row['rn_' + k];
      const cb = M.el('input', { type: 'checkbox' }); cb.checked = RN_ON.has(k);
      cb.addEventListener('change', () => { if (cb.checked) RN_ON.add(k); else RN_ON.delete(k); redraw(); });
      const sw = M.el('i', { class: 'mda-rn-sw' }); sw.style.background = RN_COL[k];
      const item = M.el('label', { class: 'mda-rn-item' + (RN_ON.has(k) ? ' is-on' : '') }, cb, sw,
        M.el('span', { class: 'mda-rn-txt' }, M.el('span', { class: 'mda-rn-name' }, lab), M.el('span', { class: 'mda-rn-desc' }, desc + ' · ' + (RN_SRC[k] === 'oficial' ? t.oficial : t.supuesto))),
        M.el('span', { class: 'mda-rn-val' }, v === null || v === undefined ? '—' : M.nf(0).format(v)));
      list.append(item);
    });
    const reset = M.el('button', { type: 'button', class: 'mda-range-btn' }, t.reset);
    reset.addEventListener('click', () => { RN_ON.clear(); ['encajes', 'swap_china', 'repo', 'swap_eeuu', 'otros'].forEach((k) => RN_ON.add(k)); redraw(); });
    sec.append(M.el('p', { class: 'mda-def' }, t.mes(mesLbl(row.d)) + ' · ' + t.unit), list, M.el('div', { class: 'mda-rn-reset' }, reset));
    // cards
    const tot = RN_ITEMS.reduce((acc, k) => acc + (RN_ON.has(k) ? row['rn_' + k] || 0 : 0), 0);
    const n = net(row);
    cards(sec, [
      card(t.brutas, f(0)(row.rn_brutas), t.unit),
      card(t.restas, f(0)(tot), t.unit),
      card(t.netas, f(0)(n), t.unit, null, n !== null && n < 0 ? 'is-bad' : null)
    ]);
    // waterfall
    const steps = [{ label: t.brutas, a: 0, b: row.rn_brutas, v: row.rn_brutas, color: 'var(--accent)', total: true }];
    let lvl = row.rn_brutas;
    RN_ITEMS.filter((k) => RN_ON.has(k) && row['rn_' + k]).forEach((k) => { const v = row['rn_' + k]; steps.push({ label: t.items[k][0], a: lvl, b: lvl - v, v: v, color: RN_COL[k] }); lvl -= v; });
    steps.push({ label: t.netas, a: 0, b: lvl, v: lvl, color: lvl < 0 ? 'var(--c5)' : 'var(--c4)', total: true });
    sec.append(M.el('h3', { class: 'mda-sub' }, t.wf));
    const wf = M.el('div', { class: 'mda-chart mda-wf' }); sec.append(wf); waterfall(wf, steps);
    // time series
    sec.append(M.el('h3', { class: 'mda-sub' }, t.serie));
    const c1 = M.el('div', { class: 'mda-chart' }); c1.dataset.id = 'rn-serie'; sec.append(c1);
    tsChart(c1, [
      { key: 'rn_brutas', label: t.brutas, color: 'var(--accent)', pts: S.map((r) => ({ d: r.d, v: r.rn_brutas })) },
      { key: 'rn_netas', label: t.netas, color: 'var(--c4)', pts: S.map((r) => ({ d: r.d, v: net(r) })), w: 2.6 }
    ], { fmt: f(0), zero: true });
    const on = RN_ITEMS.filter((k) => RN_ON.has(k));
    if (on.length) {
      sec.append(M.el('h3', { class: 'mda-sub' }, t.pasivos));
      const c2 = M.el('div', { class: 'mda-chart' }); c2.dataset.id = 'rn-pasivos'; sec.append(c2);
      tsChart(c2, on.map((k) => ({ key: 'rn_' + k, label: t.items[k][0], color: RN_COL[k], pts: S.map((r) => ({ d: r.d, v: r['rn_' + k] === undefined ? null : r['rn_' + k] })) })), { fmt: f(0), zero: true });
    }
  }

  // ---------- Public ----------
  window.MDA_MACRO = {
    text: X,
    load: load,
    ready: () => !!D.ok,
    renderReservas: renderReservas,
    data: () => (D.ok ? D : null),
    render(tab) {
      const panel = document.getElementById('panel-' + tab);
      if (!panel) return;
      panel.replaceChildren();
      if (!D.ok) { panel.append(M.el('p', { class: 'mda-aviso' }, M.tr().loadError)); return; }
      if (tab === 'tc') renderFx(panel); else if (tab === 'pesos') renderPesos(panel); else if (tab === 'fiscal') renderFiscal(panel); else if (tab === 'actividad') renderActividad(panel);
    }
  };
})();
