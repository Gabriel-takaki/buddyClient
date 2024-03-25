import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SocketServiceService } from 'src/app/services/socket-service.service';

@Component({
  selector: 'app-intit-room',
  templateUrl: './intit-room.component.html',
  styleUrls: ['./intit-room.component.css']
})
export class IntitRoomComponent {

  constructor(private router: Router,  private socketService: SocketServiceService){

  }

  registrationNumber: string = ''

  proefficiency: number = 0

  step: number = 0

  getRegistrationNumber(num: any){
    console.log(num)
    this.step ++
  }

  initSettings(settings: Object){
      this.socketService.emit('initSettings', settings)
      this.router.navigate(['/chat-room'])
  }


}
