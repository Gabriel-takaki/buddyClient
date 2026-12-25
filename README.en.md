# Buddy · Spoken English in the browser

[Português](README.md) · [Node.js server](https://github.com/Gabriel-takaki/falaAiServer/blob/main/README.en.md)

Buddy is an Angular prototype for practicing spoken English. Speak into the microphone, listen to a reply and inspect corrections in the transcript.

## Follow a frame

1. The [recorder](src/app/services/audio-recorder.service.ts) requests microphone access and connects an AudioWorklet to the input.
2. The [processor](src/assets/audio-processor.js) batches samples, downsamples to 16 kHz and sends 16-bit PCM frames over Socket.IO.
3. The [chat room](src/app/screens/chat-room/chat-room.component.ts) receives spoken replies and grammar reviews independently. Hover over a highlighted phrase to see the explanation.

## Run the audio tests

With Node.js 24, run `node --test test/audio-processor.test.cjs`. Three tests use synthetic samples to check silence, batching and unsupported sample-rate conversion. No microphone access or package installation is required.

## Start the UI

~~~sh
npm ci --ignore-scripts
npm run build -- --configuration development
npm start
~~~

Open [localhost:4200](http://localhost:4200). The registration screen is a placeholder. Use fictional input. Live conversations require the backend on port 5000 and third-party voice services that may incur charges. The processor assumes 44.1 kHz input and the conversation settings are preset. Close the tab to stop recording.
