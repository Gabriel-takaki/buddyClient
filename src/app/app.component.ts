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

  constructor( private socketService: SocketServiceService, private audioRecorderService: AudioRecorderService){
    this.initializeAudioContext();
    this.socketService.onEvent('buddyAudio').subscribe((data) => {
      this.audioRecorderService.stopRecording()
      // console.log('buddyAudio', data);
      this.playAudio(data);
    })
    // detect when the playAudio finishes

  }

  initializeAudioContext(){
    AudioContext = window.AudioContext ;
    const audioContent = new AudioContext();
    this.audioContext = audioContent;
  }

  async playAudio(data: any){
    const audioBuffer = await this.audioContext!.decodeAudioData(data); 
    const source = this.audioContext!.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(this.audioContext!.destination);
    source.start();
    this.audioRecorderService.initRecording();
  }

  sendInitialData(){
    this.socketService.emit('initial_data', {data: 'initial data'});
  }

  initGoogleCloudStream(){
    // this.socketService.emit('startGoogleCloudStream',  {
    //   config: {
    //     encoding: 'LINEAR16',
    //     sampleRateHertz: 16000,
    //     languageCode: 'en-US',
    //     profanityFilter: false,
    //     enableWordTimeOffsets: true,
    //   },
    //   interimResults: true, // If you want interim results, set this to true
    // });
    this.audioRecorderService.initRecording();
  }

  sendBinaryMockedData(){
    const mocked = new Uint8Array(1024);
    this.socketService.emit('binaryData', mocked);
  }
}


