import { Component } from '@angular/core';
import { GalleryComponent } from '../gallery/gallery.component';
import { VideoPlayerComponent } from '../video-player/video-player.component';
@Component({
  imports: [GalleryComponent, VideoPlayerComponent],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
