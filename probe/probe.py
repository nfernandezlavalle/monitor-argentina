import requests,xlrd,io,re,datetime as dt
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
B="https://www.indec.gob.ar/ftp/cuadros/economia/"
def g(u):
    try:
        r=requests.get(u,headers=UA,timeout=60); print("##",r.status_code,len(r.content),r.headers.get("content-type"),r.headers.get("last-modified"),u,flush=True)
        return r.content if r.ok and b"<html" not in r.content[:600].lower() else None
    except Exception as e: print("##ERR",u,repr(e)[:200],flush=True)
def x(c):
    try: wb=xlrd.open_workbook(file_contents=c)
    except Exception as e: print(repr(e),c[:80]);return
    for s in wb.sheets():
        print("--sheet",s.name,s.nrows,s.ncols)
        for i in [*range(min(12,s.nrows)),*range(max(12,s.nrows-9),s.nrows)]:
            print(i,[v for v in s.row_values(i)[:9]],"...",s.row_values(i)[-4:])
for f in ["serie_ipc_divisiones.csv","serie_ipc_categorias.csv"]:
    c=g(B+f)
    if c: t=c.decode("latin-1").splitlines(); print(*t[:4],*[l for l in t if "202611" in l][:60],sep="\n")
for f in ["sh_emae_mensual_base2004.xls","balanmensual.xls","series_sipm_dic2015.xls","sh_oferta_demanda_12_26.xls","sh_ipc_12_26.xls"]:
    c=g(B+f)
    if c: x(c)
for u in ["https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31","https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-9-48","https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-9-47","https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-2-40","https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-32"]:
    try:
        r=requests.get(u,headers=UA,timeout=60); print("##",r.status_code,u,sorted(set(re.findall(r'[^"\'>\s]+\.(?:xlsx?|csv)',r.text)))[:40])
    except Exception as e: print("ERR",u,repr(e)[:150])
for i in ["148.3_INIVELNAL_DICI_M_26","148.3_INUCLEONAL_DICI_M_19","450.1_NIVEL_GENERAL_0_0_13_92","143.3_NO_PR_2004_A_21","143.3_NO_PR_2004_A_31","74.3_IET_0_M_16","4.2_OGP_2004_T_17","9.2_PPC_2004_T_22","9.2_PDPC_2004_T_30","158.1_REPTE_0_0_5"]:
    r=requests.get("https://apis.datos.gob.ar/series/api/series/",params={"ids":i,"last":3,"metadata":"full"},headers=UA,timeout=60).json()
    m=r["meta"][1]; print(i,r["data"],m["field"].get("description"),m["field"].get("units"),m["distribution"].get("downloadURL"))
