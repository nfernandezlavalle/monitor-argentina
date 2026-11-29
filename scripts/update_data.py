#!/usr/bin/env python3
"""Refresh the Monitor de la Deuda Argentina data files.

Downloads:
  * BCRA weekly balance sheet series (XLS)          -> docs/data/bcra.csv
  * BCRA statistics API (reserves USD, A3500 rate)  -> columns of bcra.csv
  * Finance Secretariat monthly debt bulletin       -> docs/data/tesoro.csv
  * Finance Secretariat quarterly debt data (A.3.7) -> Treasury rows of docs/data/vencimientos.csv
Keeps docs/data/ajustes.csv (manual net-reserve assumptions), adding rows for new months.
Nothing is written unless every consistency check passes.
"""
import csv
import datetime as dt
import io
import json
import re
import sys
import time
import unicodedata
from pathlib import Path

import openpyxl
import requests
import xlrd

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "docs" / "data"
FIRST_YEAR = 2019
UA = {"User-Agent": "Mozilla/5.0 (monitor-deuda-argentina data refresh)"}

BCRA_XLS = "https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/estados-resumidos-activos-pasivos-bcra-serie-anual-1998-actualidad.xls"
BCRA_API = "https://api.bcra.gob.ar/estadisticas/v4.0/monetarias/{var}"
BCRA_A3500_XLS = "https://www.bcra.gob.ar/Pdfs/PublicacionesEstadisticas/com3500.xls"
FIN_MENSUAL_PAGE = "https://www.argentina.gob.ar/datos-mensuales-de-la-deuda/datos"
FIN_TRIM_PAGE = "https://www.argentina.gob.ar/economia/finanzas/datos-trimestrales-de-la-deuda"


def log(*a):
    print(*a, flush=True)


def get(url, **kw):
    last = None
    for i in range(4):
        try:
            r = requests.get(url, headers=UA, timeout=90, **kw)
            r.raise_for_status()
            return r
        except requests.RequestException as e:  # noqa: PERF203
            last = e
            time.sleep(5 * (i + 1))
    raise RuntimeError(f"download failed: {url}: {last}")


def norm(s):
    s = "" if s is None else str(s)
    s = re.sub(r"\.{2,}|…", "", s)
    s = re.sub(r"\s+", " ", s).strip()
    return re.sub(r"^-\s?", "", s)


def plain(s):
    s = unicodedata.normalize("NFKD", norm(s)).encode("ascii", "ignore").decode()
    return re.sub(r"^[.\-\s]+", "", s).strip().upper()


def r1(x):
    return None if x is None else round(float(x), 1)


# ---------------------------------------------------------------- BCRA balance
BCRA_CODES = [
    ("A01", r"^ORO, DIVISAS"), ("A01a", r"^Oro"), ("A01b", r"^Divisas"), ("A01c", r"^Colocaciones realizables"),
    ("A01d", r"^Instrumentos Derivados sobre"), ("A01e", r"^Convenios Multilaterales"),
    ("A02", r"^TITULOS PUBLICOS"), ("A02a", r"(?i)^T[íi]tulos bajo Ley Extranjera"), ("A02b", r"(?i)^T[íi]tulos bajo Ley Nacional"),
    ("A02b1", r"^Bono Consolidado"), ("A02b2", r"^Letras Intransferibles"), ("A02b3", r"^Otros$"), ("A02c", r"^Regularizaci"),
    ("A02d", r"(?i)^PREVISI[ÓO]N POR DESVALORIZACI"), ("A02e", r"^CARTERA DE PASES"), ("A03", r"^ADELANTOS TRANSITORIOS"),
    ("A04", r"(?i)^CREDITOS AL SISTEMA"), ("A04a", r"^Entidades financieras"), ("A04b", r"^Previsi[óo]n por incobrabilidad"),
    ("A05", r"^APORTES A ORGANISMOS|^POR CUENTA DEL GOB"), ("A06", r"^DERECHOS PROVENIENTES|^FINANCIEROS DERIVADOS"),
    ("A07", r"^DERECHOS POR OPERACIONES DE PASE"), ("A08", r"^OTROS ACTIVOS"), ("A99", r"^TOTAL DEL ACTIVO"),
    ("P01", r"^BASE MONETARIA"), ("P01a", r"^Circulaci[óo]n Monetaria"), ("P01b", r"^Cuentas Corrientes en Pesos"),
    ("P02", r"^MEDIOS DE PAGO EN OTRAS"), ("P03", r"^CUENTAS CORRIENTES EN OTRAS"), ("P04", r"^DEPOSITOS DEL GOBIERNO"),
    ("P05", r"^OTROS DEPOSITOS VARIOS"), ("P06", r"^ASIGNACIONES DE DEG"), ("P06a", r"^Asignaciones de DEG"),
    ("P07", r"^OBLIGACIONES CON ORGANISMOS"), ("P07a", r"^Obligaciones$"), ("P07b", r"^Contrapartida del Uso"),
    ("P08", r"^TITULOS EMITIDOS POR EL"), ("P08a", r"(?i)^-?en Moneda Extranjera"), ("P08b", r"(?i)^-?en Moneda Nacional"),
    ("P09", r"^CONTRAPARTIDA DE APORTES|^A ORGANISMOS INTERNACIONALES"), ("P10", r"^OBLIGACIONES PROVENIENTES|^FINANCIEROS DERIVADOS"),
    ("P11", r"^OBLIGACIONES POR OPERACIONES DE PASE"), ("P12", r"^DEUDAS POR CONVENIOS"), ("P13", r"^OTROS PASIVOS"),
    ("P14", r"^PREVISIONES"), ("P99", r"^TOTAL DEL PASIVO$"), ("PN", r"^TOTAL DEL PATRIMONIO"),
]


def excel_date(v):
    return dt.date(1899, 12, 30) + dt.timedelta(days=int(v))


def bcra_balance():
    log("BCRA balance sheet XLS ...")
    wb = xlrd.open_workbook(file_contents=get(BCRA_XLS).content)
    out = {}
    for sh in wb.sheets():
        m = re.match(r"(?i)serie semanal (\d{4})", sh.name.strip())
        if not m or int(m.group(1)) < FIRST_YEAR:
            continue
        rows = [sh.row_values(i) for i in range(sh.nrows)]
        hdr = next(i for i, r in enumerate(rows) if sum(1 for v in r[1:] if isinstance(v, float) and 40000 < v < 60000) > 3)
        cols = [j for j, v in enumerate(rows[hdr]) if j > 0 and isinstance(v, float) and 40000 < v < 60000]
        by_month = {}
        for j in cols:
            d = excel_date(rows[hdr][j])
            k = d.strftime("%Y-%m")
            if k not in by_month or excel_date(rows[hdr][by_month[k]]) < d:
                by_month[k] = j
        has_val = lambda r: any(isinstance(v, float) for v in r[1:])  # noqa: E731
        ptr, rowmap = hdr + 1, {}
        for code, rx in BCRA_CODES:
            for i in range(ptr, len(rows)):
                if re.search(rx, norm(rows[i][0])):
                    r = i if has_val(rows[i]) or i + 1 >= len(rows) else i + 1
                    rowmap[code], ptr = r, i + 1
                    break
        for k, j in by_month.items():
            rec = {"mes": k, "fecha": excel_date(rows[hdr][j]).isoformat()}
            for code, _ in BCRA_CODES:
                v = rows[rowmap[code]][j] if code in rowmap and j < len(rows[rowmap[code]]) else None
                rec[code] = r1(v / 1000) if isinstance(v, float) else None
            out[k] = rec
    log(f"  {len(out)} months, last {max(out)}")
    return dict(sorted(out.items()))


def api_series(var, desde):
    vals, off = {}, 0
    while True:
        r = get(BCRA_API.format(var=var), params={"desde": desde, "hasta": dt.date.today().isoformat(), "limit": 1000, "offset": off})
        js = r.json()
        res = js.get("results") or []
        det = res[0].get("detalle", res) if res and isinstance(res[0], dict) and "detalle" in res[0] else res
        for x in det:
            vals[x["fecha"][:10]] = float(x["valor"])
        if len(det) < 1000:
            break
        off += 1000
    return vals


def a3500_from_xls():
    wb = xlrd.open_workbook(file_contents=get(BCRA_A3500_XLS).content)
    sh = wb.sheet_by_index(0)
    vals = {}
    for i in range(sh.nrows):
        r = sh.row_values(i)
        nums = [v for v in r if isinstance(v, float)]
        if len(nums) >= 2 and 30000 < nums[0] < 60000 and 0 < nums[1] < 100000:
            vals[excel_date(nums[0]).isoformat()] = nums[1]
    return vals


def on_or_before(series, day):
    keys = sorted(k for k in series if k <= day)
    return series[keys[-1]] if keys else None


# ---------------------------------------------------------------- Finanzas
TES_SEQ_A1 = [
    ("deuda_bruta", r"^A- DEUDA BRUTA"), ("pago_normal", r"^I- DEUDA EN SITUACION DE PAGO NORMAL"),
    ("mediano_largo_plazo", r"^MEDIANO Y LARGO PLAZO"), ("titulos_mlp", r"^TITULOS PUBLICOS$"),
    ("titulos_mlp_pesos", r"^MONEDA NACIONAL$"), ("boncap", r"^BONCAP$"), ("boncer", r"^BONCER$"),
    ("titulos_mlp_me", r"^MONEDA EXTRANJERA$"), ("letra_bcra_fda", r"^LETRA BCRA FDA"), ("letra_bcra_foi", r"^LETRA BCRA FOI"),
    ("letra_bcra", r"^LETRA BCRA$"), ("bonar_bonte_usd", r"^BONAR / BONTE"), ("globales_usd", r"^BONO GLOBAL U\$S"),
    ("letras_mlp", r"^LETRAS DEL TESORO$"), ("letras_mlp_pesos", r"^MONEDA NACIONAL$"), ("lecap_mlp", r"^LECAP$"),
    ("letras_mlp_me", r"^MONEDA EXTRANJERA$"), ("prestamos", r"^PRESTAMOS$"), ("organismos_internacionales", r"^ORGANISMOS INTERNACIONALES"),
    ("fmi", r"^FMI$"), ("organismos_oficiales", r"^ORGANISMOS OFICIALES"), ("adelantos_mlp", r"^ADELANTOS TRANSITORIOS"),
    ("corto_plazo", r"^CORTO PLAZO"), ("adelantos_cp", r"^ADELANTOS TRANSITORIOS"), ("titulos_cp", r"^TITULOS PUBLICOS$"),
    ("letras_cp", r"^LETRAS DEL TESORO$"), ("letras_cp_pesos", r"^MONEDA NACIONAL$"), ("lecap_cp", r"^LECAP$"),
    ("letras_cp_me", r"^MONEDA EXTRANJERA$"), ("pago_diferido", r"^II- DEUDA EN SITUACION DE PAGO DIFERIDO"),
    ("elegible_pendiente", r"^III- DEUDA ELEGIBLE"),
]
TES_SEQ_A3 = [("moneda_local", r"^MONEDA LOCAL"), ("pesos_no_cer", r"^DEUDA NO AJUSTABLE POR CER"),
              ("pesos_cer", r"^DEUDA AJUSTABLE POR CER"), ("moneda_extranjera", r"^MONEDA EXTRANJERA")]
TES_COLS = [k for k, _ in TES_SEQ_A1] + [k for k, _ in TES_SEQ_A3]
MESES = {"ene": 1, "feb": 2, "mar": 3, "abr": 4, "may": 5, "jun": 6, "jul": 7, "ago": 8, "sep": 9, "oct": 10, "nov": 11, "dic": 12}


def find_link(page, pattern):
    html = get(page).text
    links = re.findall(r'href="([^"]+)"', html)
    hits = [l for l in links if re.search(pattern, l, re.I)]
    if not hits:
        raise RuntimeError(f"no link matching {pattern} on {page}")
    return [requests.compat.urljoin(page, h) for h in hits]


def month_of(v):
    if isinstance(v, (dt.datetime, dt.date)):
        return v.strftime("%Y-%m")
    if isinstance(v, (int, float)) and 40000 < v < 60000:
        return excel_date(v).strftime("%Y-%m")
    if isinstance(v, str):
        m = re.match(r"\s*([a-záé]{3})[a-z]*[-/ ](\d{2,4})", v.strip().lower())
        if m and m.group(1)[:3] in MESES:
            y = int(m.group(2))
            return f"{y + 2000 if y < 100 else y}-{MESES[m.group(1)[:3]]:02d}"
    return None


def sheet_rows(ws):
    return [list(r) for r in ws.iter_rows(values_only=True)]


def parse_monthly_sheet(rows, seq, min_months=12):
    hdr = next(i for i, r in enumerate(rows) if sum(1 for v in r if month_of(v)) >= min_months)
    cols = {j: month_of(v) for j, v in enumerate(rows[hdr]) if month_of(v)}
    label_col = 1
    ptr, found = hdr + 1, {}
    for key, rx in seq:
        for i in range(ptr, len(rows)):
            if re.search(rx, plain(rows[i][label_col] if len(rows[i]) > label_col else "")):
                found[key], ptr = i, i + 1
                break
    out = {}
    for j, mes in cols.items():
        out[mes] = {k: (r1(rows[i][j]) if isinstance(rows[i][j], (int, float)) else None) for k, i in found.items()}
    missing = [k for k, _ in seq if k not in found]
    return out, missing


def finanzas_mensual():
    url = sorted(find_link(FIN_MENSUAL_PAGE, r"boletin_mensual.*\.xlsx$"))[-1]
    log("Finanzas monthly:", url)
    wb = openpyxl.load_workbook(io.BytesIO(get(url).content), data_only=True, read_only=True)
    a1, miss1 = parse_monthly_sheet(sheet_rows(wb["A.1"]), TES_SEQ_A1)
    a3, miss3 = parse_monthly_sheet(sheet_rows(wb["A.3"]), TES_SEQ_A3)
    if miss1 or miss3:
        log("  labels not found:", miss1 + miss3)
    out = {}
    for mes in sorted(a1):
        rec = dict(a1[mes]); rec.update(a3.get(mes, {}))
        out[mes] = rec
    log(f"  {len(out)} months, last {max(out)}")
    return out, url


TRIM_ROWS = {"total": r"^TOTAL$", "prestamos": r"^PRESTAMOS$", "oi": r"^ORGANISMOS INTERNACIONALES$", "fmi": r"^FMI$",
             "at": r"^ADELANTOS TRANSITORIOS", "titulos": r"^TITULOS PUBLICOS Y LETRAS", "li": r"^LETRA INTRANSFERIBLE",
             "letras": r"^LETRAS DEL TESORO$", "pesos": r"^TOTAL DEUDA DENOMINADA EN PESOS", "me": r"^TOTAL DEUDA EN MONEDA EXTRANJERA"}


def finanzas_trimestral():
    links = find_link(FIN_TRIM_PAGE, r"deuda_publica_\d{2}-\d{2}-\d{4}.*\.xlsx$")
    def fecha(u):
        d, m, y = re.search(r"(\d{2})-(\d{2})-(\d{4})", u).groups()
        return f"{y}-{m}-{d}"
    url = max(links, key=fecha)
    log("Finanzas quarterly:", url)
    wb = openpyxl.load_workbook(io.BytesIO(get(url).content), data_only=True, read_only=True)
    rows = sheet_rows(wb["A.3.7"])
    hdr = next(i for i, r in enumerate(rows) if sum(1 for v in r if isinstance(v, (int, float)) and 2000 < v < 2100) >= 8)
    ycols = {j: int(v) for j, v in enumerate(rows[hdr]) if isinstance(v, (int, float)) and 2000 < v < 2100}
    rest_cols = [j for j, v in enumerate(rows[hdr]) if isinstance(v, str) and re.match(r"\d{4}\s*-\s*\d{4}", v)]
    found = {}
    for key, rx in TRIM_ROWS.items():
        for i in range(hdr + 1, len(rows)):
            if re.search(rx, plain(rows[i][1] if len(rows[i]) > 1 else "")):
                found[key] = i
                break
    if len(found) < len(TRIM_ROWS):
        raise RuntimeError(f"A.3.7 rows not found: {set(TRIM_ROWS) - set(found)}")
    y0 = min(ycols.values())
    def buckets(key):
        r = rows[found[key]]
        val = lambda j: float(r[j]) if j < len(r) and isinstance(r[j], (int, float)) else 0.0  # noqa: E731
        by = {}
        for j, y in ycols.items():
            lab = str(y) if y < y0 + 5 else (f"{y0 + 5}-{y0 + 9}" if y < y0 + 10 else f"{y0 + 10} y más")
            by[lab] = by.get(lab, 0.0) + val(j)
        for j in rest_cols:
            lab = f"{y0 + 10} y más"
            by[lab] = by.get(lab, 0.0) + val(j)
        return by
    B = {k: buckets(k) for k in TRIM_ROWS}
    labels = list(B["total"].keys())
    groups = {
        "Bonos": {l: B["titulos"][l] - B["li"][l] - B["letras"][l] for l in labels},
        "Letras del Tesoro": B["letras"], "Letras Intransferibles (BCRA)": B["li"], "FMI": B["fmi"],
        "Otros organismos internacionales": {l: B["oi"][l] - B["fmi"][l] for l in labels},
        "Otros préstamos": {l: B["prestamos"][l] - B["oi"][l] for l in labels},
        "Adelantos transitorios (BCRA)": B["at"],
    }
    for l in labels:
        s = sum(g[l] for g in groups.values())
        if abs(s - B["total"][l]) > 5 or abs(B["pesos"][l] + B["me"][l] - B["total"][l]) > 5:
            raise RuntimeError(f"A.3.7 totals do not add up for {l}")
    rows_out = []
    for g, v in groups.items():
        rows_out += [["Tesoro", "instrumento", g, l, round(v[l])] for l in labels]
    for g, k in (("Pesos", "pesos"), ("Moneda extranjera", "me")):
        rows_out += [["Tesoro", "moneda", g, l, round(B[k][l])] for l in labels]
    return rows_out, fecha(url), url


# ---------------------------------------------------------------- Checks and output
def check_bcra(rec):
    f = lambda k: rec.get(k) or 0.0  # noqa: E731
    A = sum(f(k) for k in "A01 A02 A03 A04 A05 A06 A07 A08".split())
    P = sum(f(k) for k in "P01 P02 P03 P04 P05 P06 P07 P08 P09 P10 P11 P12 P13 P14".split())
    errs = [A - f("A99"), P - f("P99"), f("A99") - f("P99") - f("PN")]
    return all(abs(e) <= 2 for e in errs)


def check_tesoro(rec):
    f = lambda k: rec.get(k) or 0.0  # noqa: E731
    tol = max(2.0, f("deuda_bruta") * 0.002)
    return (abs(f("pago_normal") - f("mediano_largo_plazo") - f("corto_plazo")) <= tol
            and abs(f("deuda_bruta") - f("pago_normal") - f("pago_diferido") - f("elegible_pendiente")) <= tol
            and abs(f("moneda_local") + f("moneda_extranjera") - f("pago_normal")) <= tol)


def write_csv(path, header, rows):
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh, lineterminator="\n")
        w.writerow(header)
        w.writerows(rows)


def fmtv(v):
    if v is None:
        return ""
    return str(int(v)) if float(v).is_integer() else str(v)


def main():
    bal = bcra_balance()
    bad = [m for m, r in bal.items() if not check_bcra(r)]
    if bad:
        raise SystemExit(f"BCRA balance checks failed for {bad}")

    desde = f"{FIRST_YEAR}-01-01"
    try:
        tc = api_series(5, desde)
        res = api_series(1, desde)
    except Exception as e:  # noqa: BLE001
        log("  BCRA API unavailable, using A3500 XLS:", e)
        tc, res = a3500_from_xls(), {}

    tes, url_m = finanzas_mensual()
    bad = [m for m, r in tes.items() if not check_tesoro(r)]
    if bad:
        raise SystemExit(f"Treasury checks failed for {bad}")
    venc_rows, perfil_fecha, url_q = finanzas_trimestral()

    bcra_cols = [("mes", None), ("fecha", None), ("tc_a3500", None), ("reservas_brutas_usd_api", None), ("reservas_ars", "A01"),
                 ("oro_ars", "A01a"), ("divisas_ars", "A01b"), ("colocaciones_ars", "A01c"), ("derivados_reservas_ars", "A01d"),
                 ("convenios_multilaterales_ars", "A01e"), ("titulos_publicos_ars", "A02"), ("letras_intransferibles_ars", "A02b2"),
                 ("adelantos_transitorios_ars", "A03"), ("base_monetaria_ars", "P01"), ("encajes_usd_en_ars", "P03"),
                 ("titulos_bcra_ars", "P08"), ("titulos_bcra_me_ars", "P08a"), ("titulos_bcra_mn_ars", "P08b"),
                 ("pases_pasivos_ars", "P11"), ("depositos_gobierno_ars", "P04"), ("total_activo_ars", "A99"), ("total_pasivo_ars", "P99"), ("patrimonio_neto_ars", "PN")]
    out_bcra = []
    for mes, r in bal.items():
        t = on_or_before(tc, r["fecha"])
        if t is None:
            raise SystemExit(f"no exchange rate for {r['fecha']}")
        rv = on_or_before(res, r["fecha"]) if res else (r["A01"] / t if r["A01"] else None)
        out_bcra.append([mes, r["fecha"], round(t, 4), fmtv(round(rv)) if rv else ""] + [fmtv(r[c]) for _, c in bcra_cols[4:]])
    write_csv(DATA / "bcra.csv", [c for c, _ in bcra_cols], out_bcra)

    write_csv(DATA / "tesoro.csv", ["mes"] + [c + "_usd" for c in TES_COLS],
              [[mes] + [fmtv(r.get(c)) for c in TES_COLS] for mes, r in tes.items() if mes >= f"{FIRST_YEAR}-01"])

    # Maturity profile: replace Treasury rows, keep the assumption rows.
    old = list(csv.reader(open(DATA / "vencimientos.csv", encoding="utf-8")))
    keep = [r for r in old[1:] if r and r[0] != "Tesoro"]
    write_csv(DATA / "vencimientos.csv", old[0], venc_rows + keep)

    # Net-reserve assumptions: carry the last row forward for new months.
    aj = list(csv.reader(open(DATA / "ajustes.csv", encoding="utf-8")))
    have = {r[0] for r in aj[1:]}
    for mes in bal:
        if mes not in have:
            aj.append([mes] + aj[-1][1:])
    write_csv(DATA / "ajustes.csv", aj[0], sorted(aj[1:], key=lambda r: r[0]))

    meta = {"actualizado": dt.date.today().isoformat(), "bcra_ultima_fecha": list(bal.values())[-1]["fecha"],
            "tesoro_ultimo_mes": max(tes), "perfil_fecha": perfil_fecha,
            "fuentes": {"bcra_balance": BCRA_XLS, "finanzas_mensual": url_m, "finanzas_trimestral": url_q}}
    (DATA / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    log("Done:", meta)


if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except Exception as e:  # noqa: BLE001
        log("ERROR:", e)
        sys.exit(1)
