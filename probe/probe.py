import requests,re
UA={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
B="https://www.indec.gob.ar/ftp/cuadros/economia/"
t=requests.get(B+"serie_ipc_divisiones.csv",headers=UA,timeout=60).content.decode("latin-1").splitlines()
print(*[l for l in t if ";202611;" in l and l.endswith("Nacional")],sep="\n")
print(*[l for l in t if l.startswith("0;") and l.endswith("Nacional")][-3:],sep="\n")
for f in ["sh_oferta_demanda_09_26.xls","serie_ipc_aperturas.csv","sh_ipc_aperturas.xls","sh_ipc_12_26.xls"]:
    r=requests.head(B+f,headers=UA,timeout=60);print(f,r.status_code,r.headers.get("content-type"),r.headers.get("content-length"))
