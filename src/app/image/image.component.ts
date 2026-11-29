import { booleanAttribute, Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-image',
  templateUrl: './image.component.html',
})
export class ImageComponent {
  @Input() nom: string = '';
  @Input() ample: string = '';
  @Input() altura: string = '';
  @Input() alt: string = '';
  @Input() amples: string = '';
  @Input() sizes: string = '';
  @Input({ transform: booleanAttribute }) eager = false;

  get srcsetAvif(): string {
    return this.srcset('avif');
  }

  get srcsetWebp(): string {
    return this.srcset('webp');
  }

  private srcset(format: string): string {
    if (!this.amples) {
      return `/img/${this.nom}.${format}`;
    }
    return `/img/${this.nom}-${this.amples}.${format} ${this.amples}w, /img/${this.nom}.${format} ${this.ample}w`;
  }
}