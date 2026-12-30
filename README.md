# Tablero de Control Argentina

Sitio web estático e instalable (PWA) que muestra la deuda del BCRA, la deuda del Tesoro, las reservas brutas y netas y la deuda consolidada de Argentina, con apertura por instrumento, moneda y año de vencimiento. Suma tres pestañas: **Tipo de cambio** (todos los dólares, bandas cambiarias, brecha y riesgo país), **Mercado de pesos** (inflación, UVA, CER, tasas, dinero y crédito, depósitos del Tesoro en el BCRA) y **Fiscal y actividad** (resultado fiscal, EMAE, PIB, comercio exterior, RIPTE). En español e inglés.

## Estructura

- `docs/` — el sitio (lo publica GitHub Pages). `index.html`, `assets/app.js`, `assets/styles.css`, `manifest.webmanifest` y `sw.js` (funciona sin conexión y se puede instalar en el celular).
- `docs/data/` — los datos en CSV:
  - `bcra.csv`: último Estado Resumido de Activos y Pasivos del BCRA de cada mes, en millones de pesos, con el tipo de cambio A3500.
  - `tesoro.csv`: deuda bruta de la Administración Central por instrumento y moneda (Boletín mensual de deuda), en millones de USD.
  - `vencimientos.csv`: perfil anual de vencimientos de capital del Tesoro (datos trimestrales, hoja A.3.7) y plazos supuestos.
  - `tipo_cambio.csv`: cotizaciones diarias (oficial, mayorista, blue, MEP, CCL, tarjeta, cripto), piso y techo de la banda y riesgo país.
  - `pesos.csv`: IPC, IPC núcleo, IPIM, CER, UVA, TAMAR, BADLAR, plazo fijo, base monetaria, depósitos, préstamos y depósitos del Tesoro en el BCRA (mensual).
  - `actividad.csv`: ingresos, gasto primario, resultados e intereses del SPN (millones de $), EMAE, exportaciones, importaciones y RIPTE (mensual).
  - `pib.csv`: PIB trimestral real y nominal (anualizado).
  - `ajustes.csv`: **supuestos propios** para reservas netas (swap con China, REPO, swap con EE.UU.). Se editan a mano.
  - `meta.json`: fechas de actualización y archivos de origen.
- `scripts/update_data.py` — baja los archivos oficiales y regenera los CSV. Si algún control de consistencia falla, no escribe nada.
- `scripts/update_macro.py` — regenera `tipo_cambio.csv`, `pesos.csv`, `actividad.csv` y `pib.csv` (ArgentinaDatos, API del BCRA, INDEC, datos.gob.ar, IMIG de Hacienda). Usa `bcra.csv`, así que corre después de `update_data.py`.
- `scripts/indec.py` — lee IPC, IPIM, EMAE, comercio exterior y PIB de los archivos del INDEC, que salen el mismo día que cada informe. Si un archivo falla, se conserva lo ya publicado y la corrida termina en rojo.
- `.github/workflows/update-data.yml` — corre `update_data.py` los días 8 y 22 de cada mes y `update_macro.py` cada día hábil (y ambos a pedido desde la pestaña Actions), y guarda los cambios.

## Publicar con GitHub Pages

1. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, carpeta `/docs`.
2. Para usar un dominio propio (por ejemplo `monitordeuda.com.ar`): Settings → Pages → Custom domain. En el DNS del dominio, crear un registro `CNAME` de `www` hacia `<usuario>.github.io`, o registros `A` del dominio raíz hacia 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153. Después activar *Enforce HTTPS*.

## Actualizar a mano

```bash
pip install -r scripts/requirements.txt
python scripts/update_data.py
```

## Fuentes

- BCRA: Estados Resumidos de Activos y Pasivos (serie semanal) y API de estadísticas monetarias (variables 1 y 5).
- Secretaría de Finanzas: datos mensuales y trimestrales de la deuda.

Los supuestos de `ajustes.csv` y la división de BOPREAL por serie no son datos oficiales.
