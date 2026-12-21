import { Component, signal } from '@angular/core';
@Component({
  selector: 'app-videoInteractiu',
  templateUrl: './videoInteractiu.component.html',
})
export class VideoInteractiuComponent {
  tempsActual = signal(0);
    durada = signal(0);
    subtitolsActius = signal(true);
    errorVideo = signal(false);

    // Les metadades ens donen el màxim de la barra.
    carregarDurada(video: HTMLVideoElement) {
        this.durada.set(video.duration);
    }

    actualitzarTemps(video: HTMLVideoElement) {
        this.tempsActual.set(video.currentTime);
    }

    canviarTemps(video: HTMLVideoElement, valor: string) {
        video.currentTime = Number(valor);
    }

    canviarVolum(video: HTMLVideoElement, valor: string) {
        video.volume = Number(valor);
    }

    alternarSubtitols(video: HTMLVideoElement) {
        const track = video.textTracks[0];
        if (!track) return;

        const actius = track.mode === 'showing';
        track.mode = actius ? 'hidden' : 'showing';
        this.subtitolsActius.set(!actius);
    }
}
