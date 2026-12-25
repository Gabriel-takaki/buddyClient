const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

// Run the same processor the browser loads, with a local stand-in for its port.
function processor() {
  const frames = [];
  let Worklet;
  runInNewContext(readFileSync(join(__dirname, '../src/assets/audio-processor.js'), 'utf8'), {
    AudioWorkletProcessor: class {
      port = { postMessage: data => frames.push(data) };
    },
    registerProcessor(name, type) {
      assert.equal(name, 'recorder.worklet');
      Worklet = type;
    }
  });
  return { audio: new Worklet(), frames };
}

test('a silent input produces a silent 16 kHz PCM frame', () => {
  const { audio } = processor();
  const pcm = new Int16Array(audio.downSampleBuffer(new Float32Array(441), 44100, 16000));
  assert.equal(pcm.length, 160);
  assert.ok(pcm.every(sample => sample === 0));
});

test('worklet batches render blocks before posting a mono frame', () => {
  const { audio, frames } = processor();
  const block = new Float32Array(128).fill(0.5);
  for (let i = 0; i < 16; i++) audio.process([[block]]);
  assert.equal(frames.length, 0);
  audio.process([[block]]);
  assert.equal(frames.length, 1);
  const pcm = new Int16Array(frames[0]);
  assert.equal(pcm.length, Math.round(2048 * 16000 / 44100));
  assert.ok(pcm.every(sample => sample === 16383));
});

test('rejects an unsupported conversion to a higher sample rate', () => {
  const { audio } = processor();
  assert.throws(() => audio.downSampleBuffer(new Float32Array(128), 8000, 16000), /Down Sampling/);
});
