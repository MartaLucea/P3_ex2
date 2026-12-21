import { Component, input, output } from '@angular/core';
@Component({
  selector: 'app-pregunta',
  templateUrl: './pregunta.component.html',
})
export class PreguntaComponent {
  pregunta = input.required<string>();

  respostaSeleccionada = output<string>();

  respondre(resposta: string) {
    this.respostaSeleccionada.emit(resposta);
  }
}
