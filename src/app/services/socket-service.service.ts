import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Socket } from 'ngx-socket-io';


@Injectable({
  providedIn: 'root'
})
export class SocketServiceService {

  constructor(private socket: Socket) { }


  emit(event: string, data: any){
    this.socket.emit(event, data);
  }

  recieveData(){
    
  }

  onEvent(event: string): Observable<any>{
    return this.socket.fromEvent(event);
  }
}
