# BTS · Web amb contingut multimèdia en Angular

Web sobre BTS (Bangtan Sonyeondan) feta amb Angular. Inclou una pàgina d'inici, una galeria de fotos, una pàgina de membres amb fitxa individual, reproductor d'àudio i reproductor de vídeo.

Exercici 2 · *Integració i optimització de contingut multimèdia en Angular*.

## Com executar-lo

Requisits: Node.js i npm.

```bash
npm install
npm start
```

Obre `http://localhost:4200`.

## Pàgines

| Ruta | Contingut |
| --- | --- |
| `/` | Presentació del grup, galeria de fotos (polaroids) i dos vídeos |
| `/integrants` | Targetes dels 7 membres; en triar-ne un s'obre la seva fitxa amb biografia, àudio de l'àlbum, vídeo i àlbum destacat |

## Estructura del projecte

```
src/app/
├── gallery/           GalleryComponent: galeria d'imatges
├── image/             ImageComponent: <picture> amb AVIF + WebP
├── audioPlayer/       AudioPlayerComponent: reproductor d'àudio
├── video-player/      VideoPlayerComponent: reproductor de vídeo
├── home/              Pàgina d'inici
├── integrans/         Llista de membres i fitxa (info-integrant, portada-integrant)
├── header/ footer/    Capçalera, navegació i peu
└── app.component.*    Component principal amb el router
public/
├── img/{grupales,integrants,discos}/   Imatges en AVIF i WebP
├── music/                               Àudio en MP3 i OGG
└── videos/                              Vídeo en MP4 i WebM + subtítols .vtt
```

Tots els components són *standalone*, cadascun amb els seus fitxers `.ts` i `.html` (i `.css` quan té estils propis). Els estils globals, la paleta i les utilitats són a `src/styles.css` (Tailwind CSS v4).

## Contingut multimèdia

### Imatges (`GalleryComponent` + `ImageComponent`)

- **Formats:** cada imatge existeix en **AVIF** i **WebP**. `ImageComponent` genera un `<picture>` amb una font AVIF i, com a alternativa, la imatge WebP.
- **Responsive:** la galeria usa `srcset` amb descriptors d'ample i `sizes`. Hi ha una versió petita (`nom-400.avif/webp`) i l'original, de manera que el navegador tria la que li convé segons la pantalla.
- **Accessibilitat:** totes les imatges porten `alt` descriptiu.
- **Càrrega:** les imatges de la primera pantalla porten l'atribut `eager` (càrrega immediata); la resta, `loading="lazy"`.
- **Ordre:** les imatges són a la carpeta d'estàtics `public/img`.

Ús del component:

```html
<app-image
  nom="grupales/2020"
  ample="800"
  amples="400"
  sizes="(min-width: 768px) 50vw, 100vw"
  eager
  alt="Descripció de la imatge"/>
```

Per crear les versions de 400 px d'ample amb el script del projecte:

```bash
npm i --no-save sharp
node redimensiona.mjs public/img/grupales
```

### Àudio (`AudioPlayerComponent`)

- Dues fonts, **OGG** i **MP3**, amb elements `<source>`.
- `controls` natius i `preload="none"`.
- Missatge alternatiu amb enllaç de descàrrega per a navegadors sense suport.
- Sense reproducció automàtica.

### Vídeo (`VideoPlayerComponent`)

- Dues fonts, **MP4** i **WebM**.
- `controls` i `preload="none"`.
- Subtítols **WebVTT** amb l'element `<track>`.
- **Càrrega diferida:** un `IntersectionObserver` assigna les fonts només quan el vídeo s'apropa a la zona visible. Si el navegador no el suporta, es carreguen directament.
- Missatge alternatiu per a navegadors sense suport de vídeo.
- Sense reproducció automàtica.

## Compatibilitat

Taula orientadora. Cal consultar-la i contrastar-la a [Can I Use](https://caniuse.com/).

| Recurs | Suport | Alternativa al projecte |
| --- | --- | --- |
| AVIF | Navegadors moderns; els més antics no el suporten | Imatge WebP dins del mateix `<picture>` |
| WebP | Tots els navegadors actuals | — |
| OGG (àudio) | No és universal; Safari històricament no el suporta | MP3 com a segona font |
| MP3 | Universal | — |
| WebM (vídeo) | Navegadors moderns | MP4 com a segona font |
| MP4 (vídeo) | Universal | — |
| `<track>` / WebVTT | Navegadors moderns | — |
| `IntersectionObserver` | Navegadors moderns | Càrrega directa si no existeix |

## Accessibilitat

- Text alternatiu a totes les imatges.
- Controls de reproducció natius i visibles a l'àudio i al vídeo.
- Subtítols als vídeos.
- Cap reproducció automàtica.
- Atributs `lang` a la pàgina (`ca`) i als textos en coreà.
- La rotació del vinil respecta `prefers-reduced-motion`.
- Disseny pla amb contrast alt: text clar sobre fons fosc, en tons lila i blau, amb el vermell com a color d'accent.