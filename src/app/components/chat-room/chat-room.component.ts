import { Component } from '@angular/core';
import { AudioRecorderService } from 'src/app/services/audio-recorder.service';
import { SocketServiceService } from 'src/app/services/socket-service.service';

@Component({
  selector: 'app-chat-room',
  templateUrl: './chat-room.component.html',
  styleUrls: ['./chat-room.component.css']
})
export class ChatRoomComponent {

  constructor(private socketService: SocketServiceService, private audioRecorderService: AudioRecorderService){

  }

  initialized = false;


  initChat(){
    
  }

}
