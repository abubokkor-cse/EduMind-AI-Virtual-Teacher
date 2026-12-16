import test from 'node:test';
import assert from 'node:assert/strict';

import {
    GeminiLiveClient,
    arrayBufferToBase64,
    base64ToArrayBuffer,
} from '../modules/liveChat.js';
import {
    GeminiLiveLipSyncBridge,
    computeRmsAmplitude,
    mapAmplitudeToVisemes,
    pcm16ToFloat32,
} from '../modules/geminiLipSyncBridge.js';

function makeSinePcm16(sampleCount = 480, amplitude = 0.5, freqHz = 300, sampleRate = 24000) {
    const buf = new ArrayBuffer(sampleCount * 2);
    const view = new DataView(buf);
    for (let i = 0; i < sampleCount; i += 1) {
        const s = Math.sin((2 * Math.PI * freqHz * i) / sampleRate) * amplitude;
        view.setInt16(i * 2, Math.round(s * 32767), true);
    }
    return new Uint8Array(buf);
}

test('base64 PCM16 round-trip preserves bytes without window global', () => {
    const pcm = makeSinePcm16(32, 0.7);
    const encoded = arrayBufferToBase64(pcm.buffer);
    const decoded = new Uint8Array(base64ToArrayBuffer(encoded));
    assert.deepEqual(decoded, pcm);
});

test('GeminiLiveClient processes bundled audio & transcription before turnComplete', () => {
    const client = new GeminiLiveClient('test-key');
    const events = [];
    client.on('audio', (buf) => events.push(['audio', buf.byteLength]));
    client.on('aioutput', (text) => events.push(['aioutput', text]));
    client.on('turncomplete', () => events.push(['turncomplete']));
    client.on('aitranscript', (text) => events.push(['aitranscript', text]));

    const pcm = makeSinePcm16(16, 0.5);
    const b64 = arrayBufferToBase64(pcm.buffer);

    client.handleMessage({
        serverContent: {
            outputTranscription: { text: 'Hello class!' },
            modelTurn: {
                parts: [
                    { inlineData: { mimeType: 'audio/pcm;rate=24000', data: b64 } },
                ],
            },
            turnComplete: true,
        },
    });

    assert.deepEqual(events, [
        ['aioutput', 'Hello class!'],
        ['audio', 32],
        ['turncomplete'],
        ['aitranscript', 'Hello class!'],
    ]);
});

test('pcm16ToFloat32 and computeRmsAmplitude handle silence and active speech', () => {
    const silence = new Uint8Array(64);
    const silentSamples = pcm16ToFloat32(silence);
    assert.equal(silentSamples.length, 32);
    assert.equal(computeRmsAmplitude(silentSamples), 0);

    const speech = makeSinePcm16(240, 0.5);
    const speechSamples = pcm16ToFloat32(speech);
    const amp = computeRmsAmplitude(speechSamples);
    assert.ok(amp > 0.8 && amp <= 1, `expected strong amplitude, got ${amp}`);
});

test('mapAmplitudeToVisemes returns closed silence below threshold and open vowels above', () => {
    const quiet = mapAmplitudeToVisemes(0.01);
    assert.equal(quiet.viseme_sil, 1);
    assert.equal(quiet.mouthOpen, 0);

    const vowel = mapAmplitudeToVisemes(0.8, 0.05);
    assert.equal(vowel.viseme_sil, 0);
    assert.ok(vowel.viseme_aa > vowel.viseme_E);
    assert.ok(vowel.mouthOpen > 0.5);
});

test('GeminiLiveLipSyncBridge buffers startup chunks and drops stale chunks on barge-in interrupt', async () => {
    let resolveStart;
    const streamed = [];
    let interrupted = 0;
    let ended = 0;

    const avatar = {
        streamStart: () => new Promise((r) => { resolveStart = r; }),
        streamAudio: ({ audio }) => streamed.push(audio.byteLength),
        streamInterrupt: () => { interrupted += 1; },
        streamNotifyEnd: () => { ended += 1; },
    };

    const visemes = [];
    const bridge = new GeminiLiveLipSyncBridge({
        avatar,
        onVisemeFrame: (w) => visemes.push(w),
    });

    const p1 = bridge.pushPcm16(makeSinePcm16(20, 0.6));
    await bridge.pushPcm16(makeSinePcm16(30, 0.6));
    assert.equal(streamed.length, 0);

    resolveStart();
    await p1;
    assert.deepEqual(streamed, [40, 60]);
    assert.equal(visemes.length, 2);

    bridge.endTurn();
    assert.equal(ended, 1);
    assert.equal(visemes.at(-1).viseme_sil, 1);

    // Interrupt while streamStart is still pending drops buffered chunks.
    const p2 = bridge.pushPcm16(makeSinePcm16(25, 0.6));
    bridge.interrupt();
    resolveStart();
    await p2;
    assert.equal(interrupted, 1);
    assert.deepEqual(streamed, [40, 60]);
});
