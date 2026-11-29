# Monitor de la Deuda Argentina

Sitio web estático e instalable (PWA) que muestra la deuda del BCRA, la deuda del Tesoro, las reservas brutas y netas y la deuda consolidada de Argentina, con apertura por instrumento, moneda y año de vencimiento. En español e inglés.

## Estructura

- `docs/` — el sitio (lo publica GitHub Pages). `index.html`, `assets/app.js`, `assets/styles.css`, `manifest.webmanifest` y `sw.js` (funciona sin conexión y se puede instalar en el celular).
- `docs/data/` — los datos en CSV:
  - `bcra.csv`: último Estado Resumido de Activos y Pasivos del BCRA de cada mes, en millones de pesos, con el tipo de cambio A3500.
  - `tesoro.csv`: deuda bruta de la Administración Central por instrumento y moneda (Boletín mensual de deuda), en millones de USD.
  - `vencimientos.csv`: perfil anual de vencimientos de capital del Tesoro (datos trimestrales, hoja A.3.7) y plazos supuestos.
  - `ajustes.csv`: **supuestos propios** para reservas netas (swap con China, REPO, swap con EE.UU.). Se editan a mano.
  - `meta.json`: fechas de actualización y archivos de origen.
- `scripts/update_data.py` — baja los archivos oficiales y regenera los CSV. Si algún control de consistencia falla, no escribe nada.
- `.github/workflows/update-data.yml` — corre el script los días 8 y 22 de cada mes (y a pedido desde la pestaña Actions) y guarda los cambios.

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
