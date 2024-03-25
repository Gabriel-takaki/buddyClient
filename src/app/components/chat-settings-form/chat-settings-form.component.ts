import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-chat-settings-form',
  templateUrl: './chat-settings-form.component.html',
  styleUrls: ['./chat-settings-form.component.css']
})
export class ChatSettingsFormComponent {

  @Output() emmitSetting = new EventEmitter();

  skillLevel = 0;
  conversationTheme = '';
  genderVoice = '';

  submitForm(){
    const settings = {
      skillLevel: 0,
      conversationTheme: 'differences between american and brazilians',
      genderVoice : 'MALE'
    }
    this.emmitSetting.emit(settings)
  }
}
