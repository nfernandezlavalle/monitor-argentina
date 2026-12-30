"""Readers for the files INDEC publishes on its own site (same day as each press release).

datos.gob.ar republishes these series weeks later, so update_macro.py takes INDEC first.
Every reader returns {column: {"YYYY-MM": value}} (GDP uses the quarter's first month).
"""
import csv
import datetime as dt
import io
import re

import requests
import xlrd

BASE = "https://www.indec.gob.ar/ftp/cuadros/economia/"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) monitor-argentina"}
MES = {"ene": 1, "feb": 2, "mar": 3, "abr": 4, "may": 5, "jun": 6, "jul": 7, "ago": 8, "sep": 9, "set": 9, "oct": 10, "nov": 11, "dic": 12}


class NoFile(RuntimeError):
    """INDEC answered, but with its HTML 'not found' page instead of a data file."""


def fetch(name):
    last = None
    for _ in range(3):
        try:
            r = requests.get(BASE + name, headers=UA, timeout=90)
            r.raise_for_status()
            if "html" in r.headers.get("content-type", ""):
                raise NoFile(f"{name}: not published")
            return r.content
        except requests.RequestException as e:
            last = e
    raise RuntimeError(f"{name}: {last}")


def num(v):
    return float(v) if isinstance(v, (int, float)) else None


def year(v):
    """2026.0, '1990', '2026 (2)', '2026*' -> int"""
    m = re.match(r"\s*((?:19|20)\d{2})(?!\d)", str(v))
    return int(m.group(1)) if m else None


def month(v):
    return MES.get(str(v).strip().lower()[:3]) if isinstance(v, str) else None


def by_rows(sheet, cols):
    """Tables with the year in column A (first month only), the month name in column B."""
    out, y = {k: {} for k in cols}, None
    for i in range(sheet.nrows):
        r = sheet.row_values(i)
        y = year(r[0]) or y
        m = month(r[1])
        if y and m:
            for k, j in cols.items():
                if num(r[j]) is not None:
                    out[k][f"{y}-{m:02d}"] = num(r[j])
    return out


def header_col(sheet, text, rows=6):
    for i in range(rows):
        for j, v in enumerate(sheet.row_values(i)):
            if str(v).strip().lower().startswith(text.lower()):
                return j
    raise RuntimeError(f"header '{text}' not found; layout changed")


def ipc():
    rows = csv.DictReader(io.StringIO(fetch("serie_ipc_divisiones.csv").decode("latin-1")), delimiter=";")
    out = {"ipc": {}, "ipc_nucleo": {}}
    for r in rows:
        k = {"0": "ipc", "Núcleo": "ipc_nucleo"}.get(r["Codigo"].strip())
        if k and r["Region"].strip() == "Nacional" and r["Indice_IPC"] not in ("", "NA"):
            out[k][f"{r['Periodo'][:4]}-{r['Periodo'][4:6]}"] = float(r["Indice_IPC"].replace(",", "."))
    return out


def ipim():
    sh = xlrd.open_workbook(file_contents=fetch("series_sipm_dic2015.xls")).sheet_by_name("IPIM")
    rows = [sh.row_values(i) for i in range(sh.nrows)]
    h = next(i for i, r in enumerate(rows) if sum(1 for v in r if month(v)) > 24)
    ng = next(r for r in rows if str(r[0]).strip() == "NG")
    out, y = {}, None
    for j in range(2, len(ng)):
        y = year(rows[h - 1][j]) or y
        m = month(rows[h][j])
        if y and m and num(ng[j]) is not None:
            out[f"{y}-{m:02d}"] = num(ng[j])
    return {"ipim": out}


def emae():
    sh = xlrd.open_workbook(file_contents=fetch("sh_emae_mensual_base2004.xls")).sheet_by_index(0)
    return by_rows(sh, {"emae": header_col(sh, "Índice Serie Original"), "emae_desest": header_col(sh, "Índice Serie Desestacionalizada")})


def comercio():
    sh = xlrd.open_workbook(file_contents=fetch("balanmensual.xls")).sheet_by_index(0)
    return by_rows(sh, {"exportaciones": header_col(sh, "Exportaciones"), "importaciones": header_col(sh, "Importaciones"),
                        "saldo_comercial": header_col(sh, "Saldo")})


def pib():
    """The file name carries the month of release: try from this month backwards."""
    today, book = dt.date.today(), None
    for back in range(8):
        n = today.year * 12 + today.month - 1 - back
        try:
            book = xlrd.open_workbook(file_contents=fetch(f"sh_oferta_demanda_{n % 12 + 1:02d}_{n // 12 % 100:02d}.xls"))
            break
        except NoFile:
            continue
    if book is None:
        raise RuntimeError("sh_oferta_demanda: no file in the last 8 months")
    out = {}
    for key, name, unit in (("pib_real_2004_ars_mm", "cuadro 1", "precios de 2004"), ("pib_corriente_ars_mm", "cuadro 8", "corrientes")):
        sh = book.sheet_by_name(name)
        rows = [sh.row_values(i) for i in range(sh.nrows)]
        if unit not in str(rows[1][0]):
            raise RuntimeError(f"GDP {name}: unexpected title {rows[1][0]!r}")
        h = next(i for i, r in enumerate(rows) if sum(1 for v in r if "trimestre" in str(v)) > 8)
        g = next(r for r in rows if str(r[1]).strip() == "Producto Interno Bruto")
        out[key], y = {}, None
        for j in range(2, len(g)):
            y = year(rows[h - 1][j]) or y
            m = re.match(r"\s*([1-4])\D*trimestre", str(rows[h][j]))
            if y and m and num(g[j]) is not None:
                out[key][f"{y}-{int(m.group(1)) * 3 - 2:02d}"] = num(g[j])
    return out


READERS = {"IPC": ipc, "IPIM": ipim, "EMAE": emae, "comercio exterior": comercio, "PIB": pib}
TOL = 0.06  # INDEC revises EMAE, trade and GDP; a larger gap against datos.gob.ar means a misread file


def check(name, got, ref, step):
    for k, s in got.items():
        keys = sorted(m for m in s if m >= "2018-01")
        idx = [int(m[:4]) * 12 + int(m[5:]) for m in keys]
        if len(keys) < 30 or any(b - a != step for a, b in zip(idx, idx[1:])):
            raise RuntimeError(f"{name}/{k}: missing periods")
        if k == "saldo_comercial":
            if any(abs(got["exportaciones"][m] - got["importaciones"][m] - s[m]) > 1 for m in keys):
                raise RuntimeError("trade balance != exports - imports")
            continue
        bad = [m for m in keys if s[m] <= 0 or (ref.get(k, {}).get(m) and abs(s[m] / ref[k][m] - 1) > TOL)]
        if bad:
            raise RuntimeError(f"{name}/{k}: differs from datos.gob.ar in {bad[:5]}")


def load(ref):
    """Return (series, failures). A source that fails or looks wrong is left out, never half-used."""
    out, failed = {}, []
    for name, fn in READERS.items():
        try:
            got = fn()
            check(name, got, ref, 3 if name == "PIB" else 1)
            out.update(got)
            print(f"INDEC {name}: up to {max(max(s) for s in got.values())}", flush=True)
        except Exception as e:  # noqa: BLE001
            failed.append(f"{name}: {e}")
            print(f"::warning::INDEC {name} failed: {e}", flush=True)
    return out, failed
