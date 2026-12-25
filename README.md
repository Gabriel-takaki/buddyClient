<img align="right" src="src/assets/images/buddyicon.png" width="108" alt="Robô do Buddy com um microfone">

# Buddy · Inglês no navegador

[English](README.en.md) · **Interface** em Angular e TypeScript · [Servidor de voz](https://github.com/Gabriel-takaki/falaAiServer) · [Testes de áudio](test/audio-processor.test.cjs)

O Buddy é um protótipo de prática de inglês por voz. Você fala, ouve uma resposta e pode consultar as correções na própria conversa.

## Da fala ao feedback

1. O [gravador](src/app/services/audio-recorder.service.ts) abre o microfone e conecta a entrada de áudio a um `AudioWorklet`.
2. O [processador](src/assets/audio-processor.js) agrupa amostras, converte o sinal para PCM de 16 bits e envia blocos ao servidor via Socket.IO.
3. A [sala de conversa](src/app/screens/chat-room/chat-room.component.ts) recebe a resposta falada e a análise gramatical em eventos separados. Ao passar o cursor sobre uma palavra destacada, a pessoa lê a explicação.

Uma correção pode chegar antes da resposta em áudio. Separar esses dois eventos permite que a pessoa consulte a revisão assim que ela estiver pronta.

## Teste o áudio sem microfone

Com Node.js 24, execute o comando abaixo na raiz do projeto. Este teste usa sinais sintéticos e dispensa a instalação do Angular.

~~~sh
node --test test/audio-processor.test.cjs
~~~

Os três testes exercitam o processador usado pelo navegador. Eles verificam o silêncio, o agrupamento dos blocos e a rejeição de uma taxa de saída superior à de entrada.

## Rode a interface

~~~sh
npm ci --ignore-scripts
npm run build -- --configuration development
npm start
~~~

Abra [localhost:4200](http://localhost:4200) e use uma matrícula fictícia. A tela de entrada é demonstrativa. Para testar a conversa, inicie também o [servidor local](https://github.com/Gabriel-takaki/falaAiServer#readme) na porta 5000 e autorize o microfone apenas quando for usar a voz.

**Limites do protótipo** · A configuração de conversa usa valores predefinidos. O processador assume entrada a 44,1 kHz e saída a 16 kHz. A conversa real depende de serviços externos e pode gerar custos. Para encerrar a captura, feche a aba.
