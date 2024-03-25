import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChatRoomComponent } from './screens/chat-room/chat-room.component';
import { IntitRoomComponent } from './screens/intit-room/intit-room.component';

const routes: Routes = [
  {
    path: 'init-room',
    component: IntitRoomComponent
  },
  {
    path: 'chat-room',
    component: ChatRoomComponent
  },
  {
    path: '',
    redirectTo: 'init-room',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
