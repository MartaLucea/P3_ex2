import { Component, signal, computed } from '@angular/core';
@Component({
  selector: 'app-llistaAudio',
  styleUrl: './llistaAudio.component.css',
  templateUrl: './llistaAudio.component.html',
})
export class LlistaAudioComponent {
    pistes = ['IDOL-240818.mp3', 'Dynamite-210820.mp3', 'MIC_Drop-241117.mp3', 'Normal-200326.mp3', 'Swim-200326.mp3'];
    indexPista = signal(0);
    pistaActual = computed(() => 'music/'+this.pistes[this.indexPista()]);
    avis = signal('');
    private reproduccioPendent = false;

    nom(ruta: string): string {
        const arxiu = ruta.split('/').pop() || '';
        return arxiu.split('-')[0];
    }

    dataLlancament(ruta: string): string {
        const data = ruta.split('-')[1].split('.')[0];
        const dia = +data.slice(0, 2);
        const mes = +data.slice(2, -2) - 1;
        const any = 2000 + +data.slice(-2);

        const dataObj = new Date(any, mes, dia);

        
        return dataObj.toLocaleDateString('ca-ES', { dateStyle: 'long' });
    }


    seleccionar(audio: HTMLAudioElement, index: number) {
        if (index === this.indexPista()) {
            void audio.play().catch(() => this.avis.set('Prem Reproduir.'));
            return;
        }
        audio.pause();
        this.reproduccioPendent = true;
        this.indexPista.set(index);
    }

    anterior(audio: HTMLAudioElement) {
        this.seleccionar(audio, (this.indexPista() + this.pistes.length - 1) % this.pistes.length);
    }

    seguent(audio: HTMLAudioElement) {
        this.seleccionar(audio, (this.indexPista() + 1) % this.pistes.length);
    }

    // Esperem que el nou src estigui disponible abans de cridar play().
    reproduirPendent(audio: HTMLAudioElement) {
        if (this.reproduccioPendent) {
            this.reproduccioPendent = false;
            void audio.play().catch(() => this.avis.set('Prem Reproduir.'));
        }
    }
}
