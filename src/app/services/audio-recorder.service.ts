import { Injectable } from '@angular/core';
import { SocketServiceService } from './socket-service.service';
let bufferSize = 2048,
  AudioContext;


const constraints = {
  audio: true,
  video: false,
};
@Injectable({
  providedIn: 'root'
})
export class AudioRecorderService {


  input!: MediaStreamAudioSourceNode | null;
  globalStream: MediaStream | undefined;
  processor!: AudioWorkletNode | null;
  audioContext!: AudioContext | null;

  constructor(private socketService: SocketServiceService) { }

 

  initRecording() {
    console.log('initRecording');
    this.socketService.emit('startGoogleCloudStream', {
      config: {
        encoding: 'LINEAR16',
        sampleRateHertz: 16000,
        languageCode: 'en-US',
        profanityFilter: false,
        enableWordTimeOffsets: true,
      },
      interimResults: true, // If you want interim results, set this to true
    });

    AudioContext = window.AudioContext;
    this.audioContext = new AudioContext({
      latencyHint: 'interactive'
    });
   
    const handleSuccess = async (stream: MediaStream) => {
      this.globalStream = stream;
      this.input = this.audioContext!.createMediaStreamSource(stream);
      await this.audioContext!.audioWorklet.addModule(
        '/assets/audio-processor.js'
      );
      this.audioContext!.resume();
      this.processor = new AudioWorkletNode(
        this.audioContext!,
        'recorder.worklet'
      );
      this.processor.connect(this.audioContext!.destination);
      this.audioContext!.resume();
      this.input.connect(this.processor);

      this.processor.port.onmessage = (event: MessageEvent<ArrayBufferLike>) => {
        const audioData = event.data;
          this.sendAudio(audioData);
      }
    };
    navigator.mediaDevices.getUserMedia(constraints).then(handleSuccess);
  }

stopRecording() {
    this.closeAll();
  }

  pauseMic(){
   // interrupt the audio record for a while

  }

  /**
   * Stops recording and closes everything down. Runs on error or on stop.
   */
  closeAll() {
    // Clear the listeners (prevents issue if opening and closing repeatedly)
    let tracks = this.globalStream ? this.globalStream.getTracks() : null;
    let track = tracks ? tracks[0] : null;
    if (track) {
      track.stop();
    }

    if (this.processor) {
      if (this.input) {
        try {
          this.input.disconnect(this.processor);
        } catch (error) {
          console.warn('Attempt to disconnect input failed.');
        }
      }
      this.processor.disconnect(this.audioContext!.destination);
    }
    if (this.audioContext) {
      this.audioContext.close().then(() => {
        this.input = null;
        this.audioContext = null;
        AudioContext = null;
      });
    }
  }

  sendAudio(buffer: ArrayBufferLike) {
    console.log('sendAudio');
    this.socketService.emit('binaryData', buffer);
    // this.socket.emit('binaryAudioData', buffer);
  }
}
