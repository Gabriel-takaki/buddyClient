import { Component } from '@angular/core';
import { SocketServiceService } from './services/socket-service.service';
import { AudioRecorderService } from './services/audio-recorder.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  audioContext: AudioContext | null = null;

  constructor(){
 
    // detect when the playAudio finishes

  }

}


