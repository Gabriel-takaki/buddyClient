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
      this.analyzeMessage(data)
    })
  }

  initialized = false;

  async analyzeMessage(data: any){
    // console.log(data.message)
    data= {recievedSentence: 'how much years she have',
    corrections: [{"index": "how much", "explanation": "The correct syntax for a question in English is 'how many?' In this case.'."}, {"index": "she have", "explanation": "the correct syntax for the verb 'have' in the third person singular is 'has'."}],
    correctSentence: "How many years she has?"}
   
   const newObject = this.createCorrectionObject(data.recievedSentence, data.corrections)
   console.log(newObject)
  }

  initChat(){
    this.audioRecorderService.initRecording();
  }

  createCorrectionObject(receivedSentence: string, corrections: Array<any>){
    // {recievedSentence: 'how many years you have',
//     [{"index": "how many years you have", "explanation": "The correct syntax for a question in English is 'how many years do you have?' In this case, the auxiliary verb 'do' is needed before the subject 'you'."},
// correctSentence: "How many years do you have?"}

    // // transforms received sentence into an array of words
    // const receivedSentenceArray = receivedSentence.split(' ');
    // // creates a new array to store the corrected sentence
    // const length = corrections[0].index.length;
    // receivedSentenceArray.forEach((word: string) => {
    //   if(corrections[0].index.includes(word)){
    //     const index = corrections[0].index.indexOf(word);
    //     receivedSentenceArray[index] = corrections[0].correctSentence.split(' ')[index]
    //   }
    // })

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
        if(word === `correctionIndex_${correctionIndex}`){
          newArray.push({text: correction.index, explanation: correction.explanation, hasError: true});
          correctionApplied = true; // Set flag to true if correction applied
        }
      });
      
      // If no correction applied for the word, push it without error
      if (!correctionApplied) {
        newArray.push({text: word, explanation: '', hasError: false});
      }
    });
    
    console.log(newArray);
    
    console.log(newArray)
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
