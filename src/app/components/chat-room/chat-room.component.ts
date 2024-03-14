import { ChangeDetectorRef, Component } from '@angular/core';
import { AudioRecorderService } from 'src/app/services/audio-recorder.service';
import { SocketServiceService } from 'src/app/services/socket-service.service';

@Component({
  selector: 'app-chat-room',
  templateUrl: './chat-room.component.html',
  styleUrls: ['./chat-room.component.css']
})
export class ChatRoomComponent {

  audioContext: AudioContext | null = null;

  messages: any = []

  constructor(private socketService: SocketServiceService, private audioRecorderService: AudioRecorderService, private cd : ChangeDetectorRef) { 
    this.initializeAudioContext();
    this.socketService.onEvent('buddyAudio').subscribe((data) => {
      // console.log('buddyAudio', data);
      this.pushNewMessage(data);
      this.playAudio(data);
    })
    this.socketService.onEvent('gptAnalyze').subscribe((data) =>{
      // console.log('myAudio', data);
      
    })
  }

  initialized = false;


  initChat(){
    this.audioRecorderService.initRecording();
  }

  stopChat(){

  }

  initializeAudioContext(){
    AudioContext = window.AudioContext ;
    const audioContent = new AudioContext();
    this.audioContext = audioContent;
  }

  async pushNewMessage(data: any){
    data = {
      by: 'buddy',
      message: data.transcript,
    }
    this.messages.push(data);
    this.cd.detectChanges();
  }

  async playAudio(data: any){
    // stop the audio if it is playing
    if(this.audioContext!.state === 'running'){
      this.audioContext!.close();
      this.initializeAudioContext();
    }
    const audioBuffer = await this.audioContext!.decodeAudioData(data.audio); 
    const source = this.audioContext!.createBufferSource();
    // mata o microfone
    this.stopMic()
    source.buffer = audioBuffer;
    source.connect(this.audioContext!.destination);
    source.start();
    source.addEventListener('ended', () => {
    })
  }

  stopMic(){
  }


  initGoogleCloudStream(){
    this.audioRecorderService.initRecording();
  }


}
