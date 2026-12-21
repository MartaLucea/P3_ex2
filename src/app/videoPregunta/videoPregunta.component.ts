import { Component, signal } from '@angular/core';
import { PreguntaComponent } from './pregunta/pregunta.component';
@Component({
  imports: [PreguntaComponent],
  selector: 'app-videoPregunta',
  templateUrl: './videoPregunta.component.html',
})
export class videoPreguntaComponent {
  errorVideo=signal(false)
  momentResposta = 0;
  preguntaMostrada = false;
  preguntaVisible = signal(false);
  darreraResposta = signal("");
  missatge = signal("");

  comprovarTemps(video: HTMLVideoElement) {
      const t = video.currentTime;

      if (t >= 2 && !this.preguntaMostrada) {
        this.preguntaMostrada = true;
        video.pause();
        this.preguntaVisible.set(true);
      }

      if (this.darreraResposta() && Math.abs(t - this.momentResposta) > 9) {
        this.darreraResposta.set('');
      }

      if (video.currentTime >= 23 && video.currentTime < 38) {
        this.missatge.set(
          "Aquesta escena fa referència al seu primer videoclip, on es presentaven amb els seus noms escrits en alfabet llatí. En canvi, aquí apareixen en hangul (l'alfabet coreà), reivindicant la seva identitat i els seus orígens."
        );      
      } else if (video.currentTime >= 114 && video.currentTime < 127){
        this.missatge.set(
          "Si t'hi fixes, estan col·locats segons l'edat: a l'esquerra hi ha els hyungs (els més grans), al centre hi ha el líder, que per edat queda al mig, i a la dreta hi ha la maknae line (els més petits)."
        );   
      } else if (video.currentTime >= 159 && video.currentTime < 177){
        this.missatge.set(
          "De esquerra a detra: Min Yoon-gi (Suga),  Kim Seok-jin (Jin), Park Ji-min (Jimin), Jung Ho-seok (J-Hope), Jeon Jung-kook (Junkook), Kim Tae-hyung (V) i Kim Nam-joon (RM)."
        );   
      }else
      {
      this.missatge.set(""); 
    }
  }

  respondre(video: HTMLVideoElement, resposta: string) {
    this.momentResposta = video.currentTime;
      if (resposta === "7") {
      this.darreraResposta.set("Correcte! Desde la seva formació BTS ha estat compost per 7 persones");
      } else {
      this.darreraResposta.set(
          "Resposta incorrecta. BTS sempre ha sigut i sempre seran 7 persones.",
      );
      }

      this.preguntaVisible.set(false);

      video.play();
  }

  adelantar(video: HTMLVideoElement, segons: number){
    video.currentTime = segons;
    video.play()
  }
}
