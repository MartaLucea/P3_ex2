import { Component, signal } from '@angular/core';
import { GalleryComponent } from '../gallery/gallery.component';
import { VideoPlayerComponent } from '../video-player/video-player.component';
import { PreguntaComponent } from '../videoPregunta/pregunta/pregunta.component';
import { videoPreguntaComponent } from '../videoPregunta/videoPregunta.component';
import { VideoInteractiuComponent } from '../videoInteractiu/videoInteractiu.component';
import { LlistaAudioComponent } from '../llistaAudio/llistaAudio.component';

@Component({
  imports: [GalleryComponent, videoPreguntaComponent, VideoInteractiuComponent, LlistaAudioComponent],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {
    
}
