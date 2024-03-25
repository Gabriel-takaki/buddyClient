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

  messages: any = [
    // {
    //   "by": "me",
    //   "message": [
    //     {
    //       "text": "Hi, how are you? ",
    //       "explanation": "",
    //       "hasError": false
    //     }
    //   ]
    // },
    // {
    //   "by": "me",
    //   "message": [
    //     {
    //       "text": "I did had  ",
    //       "explanation": "In this case, the verb 'did' is unnecessary because the sentence is already in the past tense with 'had'. Therefore, it should be corrected to 'I had a good day today",
    //       "hasError": true
    // },
    // {
    //   "text": "a good day today ",
    //   "explanation": "",
    //   "hasError": false
    // }]}
  ]

  errorMessage: any  = null

  initialized = false;

  constructor(private socketService: SocketServiceService, private audioRecorderService: AudioRecorderService, private cd: ChangeDetectorRef) {
    this.initializeAudioContext();
    this.socketService.onEvent('buddyAudio').subscribe((data) => {
      // console.log('buddyAudio', data);
      this.pushNewMessage(data);
      this.playAudio(data);
    })
    this.socketService.onEvent('gptAnalyze').subscribe((data) => {
      // console.log('myAudio', data);
      this.analyzeMessage(data)
    })
  }


  initChat() {
    this.audioRecorderService.initRecording();
  }


  async analyzeMessage(data: any) {
    const object = JSON.parse(data)
    console.log(object, object.recievedSentence, object.corrections, typeof (object))
    this.createCorrectionObject(object.recievedSentence, object.corrections)
  }



  createCorrectionObject(receivedSentence: string, corrections: Array<any>) {
    console.log(receivedSentence, corrections)
    // substitui o spaço por um \n
    let receivedSentenceWithNoSpace = receivedSentence.replaceAll(' ', '*_*');
    console.log(receivedSentenceWithNoSpace)
    corrections.forEach((correction, index) => {
      console.log(correction.index.replace(' ', '*_*'))
      const indexWithNoSpace = correction.index.replace(' ', '*_*');
      receivedSentenceWithNoSpace = receivedSentenceWithNoSpace.replace(indexWithNoSpace, `correctionIndex_${index}`)
    })
    // console.log(receivedSentenceWithNoSpace)
    const receivedSentenceArray = receivedSentenceWithNoSpace.split('*_*');
    console.log(receivedSentenceArray)
    let newArray: any = []
    receivedSentenceArray.forEach((word, index) => {
      let correctionApplied = false; // Flag to track if correction applied for the current word
      corrections.forEach((correction, correctionIndex) => {
        if (word === `correctionIndex_${correctionIndex}`) {
          newArray.push({ text: correction.index + ' ', explanation: correction.explanation, hasError: true });
          correctionApplied = true; // Set flag to true if correction applied
        }
      });

      // If no correction applied for the word, push it without error
      if (!correctionApplied) {
        newArray.push({ text: word + ' ', explanation: '', hasError: false });
      }
    });

    console.log(newArray);

    const object = {
      by: "me",
      message: newArray
    }

    // console.log(newArray)
    this.messages.unshift(object);
    this.cd.detectChanges();
  }

  normalizeStrings(string: string){
  }

  stopChat() {
  }

  initializeAudioContext() {
    AudioContext = window.AudioContext;
    const audioContent = new AudioContext();
    this.audioContext = audioContent;
  }

  async pushNewMessage(data: any) {
    console.log(data)
    data = {
      by: 'buddy',
      message: data.message,
    }
    this.messages.unshift(data);
    this.cd.detectChanges();
  }

  async playAudio(data: any) {
    // stop the audio if it is playing
    if (this.audioContext!.state === 'running') {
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

  stopMic() {
  }

  showErrorMessage(text: any){
    this.errorMessage = text;
  }
  initGoogleCloudStream() {
    this.audioRecorderService.initRecording();
  }


}
