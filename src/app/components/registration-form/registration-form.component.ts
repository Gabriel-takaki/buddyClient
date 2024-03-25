import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css']
})
export class RegistrationFormComponent {

  @Output() registNumber = new EventEmitter<string>();

  registrationNum = ''

  submitForm(){
    this.registNumber.emit(this.registrationNum)
  }
}
