# Belo TV — plugin para ZUPER TV (formato Kino)

Canales de televisión abierta en español, en vivo, para la app ZUPER TV.

La lista general (`lista-espanol-v2.m3u`, 1.372 canales) y la segunda
lista (`lista-deportes-peliculas-v2.m3u`, 111 enlaces verificados de
deportes, películas y documentales en español) se armaron con datos
públicos de **iptv-org** — un proyecto abierto que solo indexa señales
gratuitas y de acceso libre — y cada enlace fue verificado uno por uno
antes de publicarse. Los archivos llevan `-v2` en el nombre desde la
versión 1.1.2 para que ZUPER descargue las listas nuevas en vez de
reusar las guardadas con el enlace anterior. No incluyen canales premium, no rompen DRM ni
bloqueos de pago y no alojan ningún video: cada canal se reproduce
desde el servidor de su propio broadcaster. El 2026-12-09 se quitaron
de todas las listas las entradas de marcas de TV de pago (ESPN, HBO,
Cinemax, TNT, etc.): aunque respondían, son restreams de señales de
pago, no TV abierta.

## Cómo instalarlo en ZUPER

1. En ZUPER, abre la pestaña **Plugins**.
2. Toca **Agregar**.
3. Pega esto, sin letras de más:

   `elpepegutierrez55-ux/belo-tv`

4. Revisa la ficha del plugin (autor, versión, a qué servidores se
   conecta) y confirma. La app pedirá aprobar que los canales pueden
   venir de cualquier servidor: es lo normal en una lista IPTV, porque
   cada canal vive en el servidor de su emisora.

La guía de programación (EPG) viene declarada en el plugin. Si un canal
no muestra guía, sigue sonando igual: la guía es un extra, no el canal.

## Cómo se actualizan las listas

Las listas viven en este repositorio (`lista-espanol.m3u` y
`lista-deportes-peliculas.m3u`). Para regenerarlas:

1. En `~/workspace/tv-mundial/`, corre `reconstruir_listas.py` para
   rearmar las listas desde la lista mundial ya verificada, sin volver
   a comprobar enlaces; o `generar_lista.py` para verificar todo desde
   cero (tarda unos 20 minutos y guarda el avance si se interrumpe).
   La lista de deportes, películas y documentales se regenera con
   `generar_lista_deportes.py`, que verifica solo esos canales.
2. Copia los nuevos `.m3u` a este repositorio, sin cambiarles el
   nombre.
3. ZUPER/Kino vuelve a descargar las listas solo (cada 24 horas,
   según `refreshHours` del plugin).

## Notas honestas

- Los enlaces de TV abierta cambian con frecuencia: un canal que hoy
  funciona puede dejar de responder mañana. Regenerar la lista es la
  forma de mantenerla al día.
- Cada canal trae hasta 2 enlaces (respaldo) cuando iptv-org lista más
  de uno.
- Algunos canales solo responden con un referrer o user-agent concreto:
  eso ya va dentro de la lista como líneas `#EXTVLCOPT`.
- Algunos canales pueden estar bloqueados por región (geo-bloqueo del
  broadcaster). Eso no se puede quitar desde el plugin.
- La guía de programación cubre solo una parte de los canales (en la
  lista general, unos 29 de 1.238 identificadores distintos). Los
  canales sin guía igual suenan.
- En los datos públicos no hay canales de lucha libre ni de MMA en
  español: la segunda lista trae lo que sí existe en abierto
  (deportes, películas y documentales), sin inventar nada.

## Archivos

- `kino-plugin.json` — manifiesto del plugin (formato Kino).
- `plugin.js` — el código: solo declara las listas; no hace llamadas
  de red.
- `lista-espanol.m3u` — la lista general de canales verificada.
- `lista-deportes-peliculas.m3u` — deportes, películas y
  documentales en español, verificados.
- `lista-mundial.m3u` — la lista mundial verificada, para cargarla
  aparte como lista M3U en ZUPER.
- `sdk/` — el kit de pruebas de Kino, para validar el plugin con
  `node sdk/validate.mjs .` (no es parte del plugin en sí).
