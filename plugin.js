// Belo TV: canales de televisión abierta en español.
//
// Las listas M3U (lista-espanol-v2.m3u y
// lista-deportes-peliculas-v2.m3u) vienen de datos públicos de
// iptv-org (solo TV abierta, sin canales premium) y fueron
// verificadas enlace por enlace. Los nombres llevan -v2 para que
// ZUPER descargue las listas nuevas en vez de reusar las de ayer
// guardadas con el enlace anterior. Este archivo no hace
// llamadas de red: Kino/ZUPER descarga las listas y la guía
// directamente, desde los servidores declarados en el manifiesto.

const PLAYLIST_URL =
  "https://raw.githubusercontent.com/elpepegutierrez55-ux/belo-tv/main/lista-espanol-v2.m3u";
const PLAYLIST_DEPORTES_URL =
  "https://raw.githubusercontent.com/elpepegutierrez55-ux/belo-tv/main/lista-deportes-peliculas-v2.m3u";
const EPG_URL = "https://epg.kanya.io/us/guide.xml.gz";

export async function home() {
  return [];
}

export async function resolve(ref) {
  if (typeof ref === "string" && /^https?:\/\//i.test(ref)) {
    const stream = { url: ref };
    const sinConsulta = ref.split(/[?#]/)[0];
    if (sinConsulta.toLowerCase().endsWith(".m3u8")) {
      stream.mime = "application/vnd.apple.mpegurl";
    }
    return stream;
  }
  throw new Error("Belo TV: referencia no reproducible");
}

export async function liveCategories() {
  return [
    {
      playlist: {
        url: PLAYLIST_URL,
        format: "m3u",
        epg: { url: EPG_URL, format: "xmltv" },
        refreshHours: 24,
      },
    },
    {
      playlist: {
        url: PLAYLIST_DEPORTES_URL,
        format: "m3u",
        epg: { url: EPG_URL, format: "xmltv" },
        refreshHours: 24,
      },
    },
  ];
}

export async function liveChannels() {
  return { items: [] };
}
