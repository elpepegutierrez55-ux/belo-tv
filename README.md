# Belo TV — plugin para ZUPER TV (formato Kino)

Canales de televisión abierta en español, en vivo, para la app ZUPER TV.

La lista (`lista-espanol.m3u`, 1.401 canales) se armó con datos públicos
de **iptv-org** — un proyecto abierto que solo indexa señales gratuitas y
de acceso libre — y cada enlace fue verificado uno por uno antes de
publicarse. No incluye canales premium, no rompe DRM ni bloqueos de pago
y no aloja ningún video: cada canal se reproduce desde el servidor de su
propio broadcaster.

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

## Cómo se actualiza la lista

La lista vive en este repositorio (`lista-espanol.m3u`). Para regenerarla:

1. En `~/workspace/tv-mundial/`, corre `reconstruir_listas.py` para
   rearmar las listas desde la lista mundial ya verificada, sin volver
   a comprobar enlaces; o `generar_lista.py` para verificar todo desde
   cero (tarda unos 20 minutos y guarda el avance si se interrumpe).
2. Copia el nuevo `lista-espanol.m3u` a este repositorio, sin cambiarle
   el nombre.
3. ZUPER/Kino vuelve a descargar la lista sola (cada 24 horas, según
   `refreshHours` del plugin).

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

## Archivos

- `kino-plugin.json` — manifiesto del plugin (formato Kino).
- `plugin.js` — el código: solo declara la lista; no hace llamadas de red.
- `lista-espanol.m3u` — la lista de canales verificada.
- `sdk/` — el kit de pruebas de Kino, para validar el plugin con
  `node sdk/validate.mjs .` (no es parte del plugin en sí).
