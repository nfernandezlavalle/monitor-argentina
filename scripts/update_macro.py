#!/usr/bin/env python3
"""Refresh the data for the tabs Tipo de cambio, Mercado de pesos and Fiscal y actividad.

Writes (only if every check passes):
  docs/data/tipo_cambio.csv  daily (weekdays) from 2019: dollar quotes, exchange-rate band, country risk
  docs/data/pesos.csv        monthly from 2019: CPI, core CPI, IPIM, CER, UVA, rates, money, Treasury deposits at BCRA
  docs/data/actividad.csv    monthly from 2019: fiscal (IMIG), EMAE, trade, RIPTE
  docs/data/pib.csv          quarterly from 2018: GDP real, nominal ARS and USD (annualized)

Sources: ArgentinaDatos API, BCRA statistics API and band series, INDEC files (scripts/indec.py), datos.gob.ar API, IMIG CSV.
CPI, IPIM, EMAE, trade and GDP: INDEC first; if a file fails, what is already on the site; then datos.gob.ar (it lags weeks).
Depósitos del Tesoro en el BCRA come from docs/data/bcra.csv (balance code P04), so run update_data.py first.
"""
import csv
import datetime as dt
import io
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

import requests

sys.path.insert(0, str(Path(__file__).resolve().parent))
import indec  # noqa: E402
import update_data as ud  # noqa: E402  (reuses the BCRA balance parser and helpers)

DATA = ud.DATA
UA = ud.UA
FX_START = "2019-01-01"
MONTH_START = "2019-01"

AD_DOLARES = "https://api.argentinadatos.com/v1/cotizaciones/dolares"
AD_RIESGO = "https://api.argentinadatos.com/v1/finanzas/indices/riesgo-pais"
BANDAS_XLSX = "https://www.bcra.gob.ar/archivos/Pdfs/PublicacionesEstadisticas/serie-completa-bandas-cambiarias.xlsx"
SERIES_API = "https://apis.datos.gob.ar/series/api/series/"
IMIG_CSV = "https://infra.datos.gob.ar/catalog/sspm/dataset/452/distribution/452.3/download/imig-mensual.csv"

CASAS = {"oficial": "oficial", "mayorista": "mayorista", "blue": "blue", "mep": "bolsa", "ccl": "contadoconliqui", "tarjeta": "tarjeta", "cripto": "cripto"}
BCRA_VARS = {"cer": (30, "last"), "uva": (31, "last"), "tamar": (44, "avg"), "badlar": (7, "avg"), "plazo_fijo": (12, "avg"),
             "base_monetaria": (15, "last"), "depositos_pesos": (91, "last"), "depositos_usd": (107, "last"),
             "prestamos_pesos": (117, "last"), "prestamos_usd": (125, "last"), "a3500_prom": (5, "avg")}
DG_MONTHLY = {"ipc": "148.3_INIVELNAL_DICI_M_26", "ipc_nucleo": "148.3_INUCLEONAL_DICI_M_19",
              "emae": "143.3_NO_PR_2004_A_21", "emae_desest": "143.3_NO_PR_2004_A_31", "exportaciones": "74.3_IET_0_M_16",
              "importaciones": "74.3_IIT_0_M_25", "saldo_comercial": "74.3_ISC_0_M_19", "ripte": "158.1_REPTE_0_0_5"}
DG_QUARTERLY = {"pib_real_2004_ars_mm": "4.2_OGP_2004_T_17", "pib_corriente_ars_mm": "9.2_PPC_2004_T_22", "pib_corriente_usd_mm": "9.2_PDPC_2004_T_30"}


def get(url, **kw):
    for i in range(3):
        try:
            r = requests.get(url, headers=UA, timeout=90, **kw)
            r.raise_for_status()
            return r
        except Exception as e:  # noqa: BLE001
            ud.log("retry", url, e)
            if i == 2:
                raise
    return None


def months(start, end):
    y, m = map(int, start.split("-"))
    out = []
    while f"{y:04d}-{m:02d}" <= end:
        out.append(f"{y:04d}-{m:02d}")
        m += 1
        if m == 13:
            y, m = y + 1, 1
    return out


# ---------- Exchange rate ----------
def bandas():
    """Daily floor/ceiling: own calculation 14/4/2025–31/12/2025, official BCRA series from 2026."""
    out = {}
    d0 = dt.date(2025, 4, 14)
    d = d0
    while d <= dt.date(2025, 12, 31):
        t = (d - d0).days
        out[d.isoformat()] = (1000 * 0.99 ** (t / 30), 1400 * 1.01 ** (t / 30))
        d += dt.timedelta(days=1)
    z = zipfile.ZipFile(io.BytesIO(get(BANDAS_XLSX).content))
    ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", ns):
            shared.append("".join(t.text or "" for t in si.iter("{%s}t" % ns["m"])))
    sheet = sorted(n for n in z.namelist() if n.startswith("xl/worksheets/sheet"))[0]
    n_off = 0
    for row in ET.fromstring(z.read(sheet)).iter("{%s}row" % ns["m"]):
        vals = []
        for c in row.findall("m:c", ns):
            v = c.find("m:v", ns)
            txt = v.text if v is not None else ""
            if c.get("t") == "s" and txt:
                txt = shared[int(txt)]
            vals.append(txt)
        nums = []
        for v in vals:
            try:
                nums.append(float(v))
            except (TypeError, ValueError):
                pass
        # rows look like: Excel date serial, floor, ceiling
        if len(nums) >= 3 and 45000 < nums[0] < 60000 and 0 < nums[1] < nums[2]:
            day = (dt.date(1899, 12, 30) + dt.timedelta(days=int(nums[0]))).isoformat()
            out[day] = (nums[1], nums[2])
            n_off += 1
    if n_off < 20:
        raise RuntimeError(f"Band series: only {n_off} official rows parsed")
    return out


def tipo_cambio():
    usd = get(AD_DOLARES).json()
    rp = {x["fecha"]: x["valor"] for x in get(AD_RIESGO).json()}
    by = {}
    for x in usd:
        if x["fecha"] >= FX_START and x.get("venta") is not None:
            by.setdefault(x["fecha"], {})[x["casa"]] = x["venta"]
    band = bandas()
    days = sorted(set(by) | {f for f in rp if f >= FX_START})
    rows, last = [], {}
    for f in days:
        if dt.date.fromisoformat(f).weekday() >= 5:
            continue
        o = by.get(f, {})
        r = {"fecha": f}
        for k, casa in CASAS.items():
            v = o.get(casa, last.get(k))
            r[k] = v
            last[k] = v
        # source quirk: stale wholesale quote after the Dec-2023 devaluation
        if r["mayorista"] and r["oficial"] and r["mayorista"] < 0.6 * r["oficial"]:
            r["mayorista"] = None
        b = band.get(f)
        if b is None and f >= "2025-04-14":
            b = last.get("band")
        if b:
            last["band"] = b
        r["banda_piso"], r["banda_techo"] = (round(b[0], 2), round(b[1], 2)) if b else (None, None)
        v = rp.get(f, last.get("rp"))
        r["riesgo_pais"] = v
        last["rp"] = v
        rows.append(r)
    if len(rows) < 1500 or not rows[-1]["mayorista"]:
        raise RuntimeError("Exchange-rate series looks incomplete")
    return rows


# ---------- Monthly series ----------
def previous(name, key, cols):
    """Values already published in one of our CSVs, so a source outage never removes a data point."""
    out = {c: {} for c in cols}
    with open(DATA / name, encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            k = r[key]
            if "-T" in k:
                k = f"{k[:4]}-{int(k[-1]) * 3 - 2:02d}"
            for c in cols:
                if r.get(c):
                    out[c][k] = float(r[c])
    return out



def bcra_monthly():
    out = {}
    for k, (var, mode) in BCRA_VARS.items():
        det, off = [], 0
        while True:
            r = get(ud.BCRA_API.format(var=var), params={"desde": "2019-01-01", "hasta": dt.date.today().isoformat(), "limit": 1000, "offset": off})
            d = r.json()["results"][0]["detalle"]
            det += d
            if len(d) < 1000:
                break
            off += 1000
        g = {}
        for x in sorted(det, key=lambda z: z["fecha"]):
            g.setdefault(x["fecha"][:7], []).append(x["valor"])
        out[k] = {m: (sum(v) / len(v) if mode == "avg" else v[-1]) for m, v in g.items()}
        if not out[k]:
            raise RuntimeError(f"BCRA variable {var} returned nothing")
    return out


def series(ids, start):
    r = get(SERIES_API, params={"ids": ",".join(ids), "start_date": start, "limit": 1000, "format": "json"}).json()
    return {i: {row[0][:7]: row[j + 1] for row in r["data"] if row[j + 1] is not None} for j, i in enumerate(ids)}


def fiscal():
    rows = list(csv.reader(io.StringIO(get(IMIG_CSV).content.decode("utf-8-sig"))))
    h = rows[0]
    idx = {c: i for i, c in enumerate(h)}
    need = ["resultado_primario", "intereses_netos", "resultado_financiero", "fondo_federal_solidario", "ingresos_capital", "iva_neto_reintegros", "jubilaciones_pensiones_contributivas"]
    for c in need:
        if c not in idx:
            raise RuntimeError(f"IMIG: column {c} missing; layout changed")
    i_ing = (idx["iva_neto_reintegros"], idx["ingresos_capital"])
    i_gas = (idx["jubilaciones_pensiones_contributivas"], idx["fondo_federal_solidario"])
    out = {}
    f = lambda v: float(v) if v not in ("", None) else 0.0  # noqa: E731
    for r in rows[1:]:
        if not r or r[0][:7] < MONTH_START:
            continue
        ing = sum(f(v) for v in r[i_ing[0]:i_ing[1] + 1])
        gas = sum(f(v) for v in r[i_gas[0]:i_gas[1] + 1])
        prim = f(r[idx["resultado_primario"]])
        if abs(ing - gas - prim) > 5:
            raise RuntimeError(f"IMIG {r[0]}: revenue - primary spending != primary balance")
        out[r[0][:7]] = {"ingresos": round(ing), "gasto_primario": round(gas), "resultado_primario": round(prim),
                         "intereses": round(f(r[idx["intereses_netos"]])), "resultado_financiero": round(f(r[idx["resultado_financiero"]]))}
    return out


def tesoro_bcra():
    """P04 (Depósitos del Gobierno Nacional, ARS millions), exported to bcra.csv by update_data.py."""
    out = {}
    for r in csv.DictReader(open(DATA / "bcra.csv", encoding="utf-8")):
        if r.get("depositos_gobierno_ars"):
            out[r["mes"]] = float(r["depositos_gobierno_ars"])
    return out


def fmt(v, dec):
    return "" if v is None else f"{v:.{dec}f}"


def write(name, cols, rows):
    with open(DATA / name, "w", newline="") as fh:
        w = csv.DictWriter(fh, cols, lineterminator="\n", restval="")
        w.writeheader()
        w.writerows(rows)
    ud.log("wrote", name, len(rows))


def main():
    fx = tipo_cambio()
    bc = bcra_monthly()
    dg = series(list(DG_MONTHLY.values()), "2018-01-01")
    dq = series(list(DG_QUARTERLY.values()), "2018-01-01")
    # INDEC > already published > datos.gob.ar. IPIM has no datos.gob.ar fallback: its series 450.1 is really the IPP.
    ref = {k: dg[i] for k, i in DG_MONTHLY.items()} | {k: dq[i] for k, i in DG_QUARTERLY.items()}
    off, failed = indec.load(ref)
    old = (previous("pesos.csv", "mes", ["ipc", "ipc_nucleo", "ipim"])
           | previous("actividad.csv", "mes", ["emae", "emae_desest", "exportaciones", "importaciones", "saldo_comercial"])
           | previous("pib.csv", "trimestre", ["pib_real_2004_ars_mm", "pib_corriente_ars_mm"]))
    ofi = {k: {**ref.get(k, {}), **old[k], **off.get(k, {})} for k in old}
    ofi["ripte"] = ref["ripte"]
    fis = fiscal()
    tb = tesoro_bcra()
    end = dt.date.today().strftime("%Y-%m")
    M = months(MONTH_START, end)

    fx_cols = ["fecha"] + list(CASAS) + ["banda_piso", "banda_techo", "riesgo_pais"]
    fx_rows = [{k: ("" if r[k] is None else r[k]) for k in fx_cols} for r in fx]

    dec = {"ipc": 4, "ipc_nucleo": 4, "ipim": 4, "cer": 4, "uva": 2, "tamar": 3, "badlar": 3, "plazo_fijo": 3, "base_monetaria": 0, "depositos_pesos": 0,
           "depositos_usd": 0, "prestamos_pesos": 0, "prestamos_usd": 0, "a3500_prom": 4, "depositos_tesoro_bcra": 0}
    pesos_cols = ["mes", "ipc", "ipc_nucleo", "ipim", "cer", "uva", "tamar", "badlar", "plazo_fijo", "base_monetaria", "depositos_pesos",
                  "depositos_usd", "prestamos_pesos", "prestamos_usd", "a3500_prom", "depositos_tesoro_bcra"]
    pesos = []
    for m in M:
        r = {"mes": m}
        for k in pesos_cols[1:]:
            if k in ofi:
                v = ofi[k].get(m)
            elif k == "depositos_tesoro_bcra":
                v = tb.get(m)
            else:
                v = bc[k].get(m)
            r[k] = fmt(v, dec[k])
        pesos.append(r)

    act_cols = ["mes", "ingresos", "gasto_primario", "resultado_primario", "intereses", "resultado_financiero", "emae", "emae_desest",
                "exportaciones", "importaciones", "saldo_comercial", "ripte"]
    act = []
    for m in M:
        r = {"mes": m, **{k: fis.get(m, {}).get(k, "") for k in act_cols[1:6]}}
        for k in act_cols[6:]:
            r[k] = fmt(ofi[k].get(m), 2)
        # source quirk: RIPTE sometimes repeats an earlier month's value exactly (seen for Aug-2026 = Jun-2026)
        if r["ripte"] and any(p["ripte"] == r["ripte"] for p in act[-3:]):
            r["ripte"] = ""
        if any(r[k] != "" for k in act_cols[1:]):
            act.append(r)

    real, ars = ofi["pib_real_2004_ars_mm"], ofi["pib_corriente_ars_mm"]
    usd = dict(ref["pib_corriente_usd_mm"])
    pib = []
    for q in sorted(k for k in set(real) | set(ars) if k >= "2018-01"):
        y, mm = int(q[:4]), int(q[5:])
        # GDP in dollars is not in INDEC's quarterly file: until datos.gob.ar has it, pesos / average A3500 of the
        # quarter (within 0.5% of the official figure in every quarter since 2019).
        tc = [bc["a3500_prom"].get(f"{y}-{k:02d}") for k in range(mm, mm + 3)]
        if q not in usd and ars.get(q) and all(tc):
            usd[q] = ars[q] / (sum(tc) / 3)
        pib.append({"trimestre": f"{y}-T{(mm - 1) // 3 + 1}", "pib_real_2004_ars_mm": fmt(real.get(q), 1),
                    "pib_corriente_ars_mm": fmt(ars.get(q), 1), "pib_corriente_usd_mm": fmt(usd.get(q), 1)})

    # Checks
    if not pesos[-2]["cer"] or not any(r["ipc"] for r in pesos[-4:]):
        raise RuntimeError("Peso-market series look stale")
    if len(fis) < 80:
        raise RuntimeError("Fiscal series too short")
    if len(pib) < 30:
        raise RuntimeError("GDP series too short")

    write("tipo_cambio.csv", fx_cols, fx_rows)
    write("pesos.csv", pesos_cols, pesos)
    write("actividad.csv", act_cols, act)
    write("pib.csv", list(pib[0].keys()), pib)
    if failed:  # data is saved, but the workflow must end in red so somebody looks at it
        raise SystemExit("INDEC sources failed: " + " | ".join(failed))


if __name__ == "__main__":
    main()
