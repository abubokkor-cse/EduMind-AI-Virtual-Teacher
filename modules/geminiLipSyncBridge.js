/**
 * Reusable zero-dependency Gemini Live PCM16 -> 3D Avatar Lip-Sync Bridge.
 *
 * Converts little-endian 16-bit PCM chunks (24 kHz from Gemini Live API) into
 * normalized Float32 audio, smoothed RMS amplitude, and ARKit/Oculus viseme
 * blendshape weights, while coordinating TalkingHead / custom avatar streaming
 * lifecycle (start, chunk buffering, barge-in interruption, and turn end).
 */

/**
 * Decode little-endian signed 16-bit PCM bytes into normalized Float32 samples in [-1, 1].
 *
 * @param {ArrayBuffer | Uint8Array} pcmInput
 * @returns {Float32Array}
 */
export function pcm16ToFloat32(pcmInput) {
    const bytes = pcmInput instanceof Uint8Array
        ? pcmInput
        : new Uint8Array(pcmInput);
    const sampleCount = Math.floor(bytes.byteLength / 2);
    const out = new Float32Array(sampleCount);
    const view = new DataView(bytes.buffer, bytes.byteOffset, sampleCount * 2);
    for (let i = 0; i < sampleCount; i += 1) {
        out[i] = view.getInt16(i * 2, true) / 32768;
    }
    return out;
}

/**
 * Compute scaled RMS amplitude in [0, 1] from normalized Float32 audio samples.
 *
 * @param {Float32Array} samples
 * @param {number} [gain=4]
 * @returns {number}
 */
export function computeRmsAmplitude(samples, gain = 4) {
    if (!samples || samples.length === 0) {
        return 0;
    }
    let sumSquares = 0;
    for (let i = 0; i < samples.length; i += 1) {
        const s = samples[i];
        sumSquares += s * s;
    }
    const rms = Math.sqrt(sumSquares / samples.length);
    return Math.min(1, Math.max(0, rms * gain));
}

/**
 * Map a normalized speech amplitude [0, 1] and optional zero-crossing rate [0, 1]
 * to ARKit/Oculus morph target weights for real-time 3D avatar lip sync.
 *
 * @param {number} amplitude - Clamped RMS amplitude in [0, 1]
 * @param {number} [zeroCrossingRate=0.15] - High ZCR favors narrower/fricative mouth shapes
 * @returns {{ mouthOpen: number, jawOpen: number, viseme_sil: number, viseme_aa: number, viseme_O: number, viseme_E: number }}
 */
export function mapAmplitudeToVisemes(amplitude, zeroCrossingRate = 0.15) {
    const clamped = Math.min(1, Math.max(0, Number.isFinite(amplitude) ? amplitude : 0));
    const zcr = Math.min(1, Math.max(0, Number.isFinite(zeroCrossingRate) ? zeroCrossingRate : 0.15));

    if (clamped < 0.04) {
        return {
            mouthOpen: 0,
            jawOpen: 0,
            viseme_sil: 1,
            viseme_aa: 0,
            viseme_O: 0,
            viseme_E: 0,
        };
    }

    const vowelWeight = 1 - Math.min(0.7, zcr * 1.4);
    const fricativeWeight = 1 - vowelWeight;

    return {
        mouthOpen: Number((clamped * 0.85).toFixed(4)),
        jawOpen: Number((clamped * 0.65 * vowelWeight).toFixed(4)),
        viseme_sil: 0,
        viseme_aa: Number((clamped * 0.8 * vowelWeight).toFixed(4)),
        viseme_O: Number((clamped * 0.35 * vowelWeight).toFixed(4)),
        viseme_E: Number((clamped * 0.7 * fricativeWeight).toFixed(4)),
    };
}

/**
 * Coordinates Gemini Live API audio events with a TalkingHead-compatible avatar
 * or custom morph-target renderer, handling async stream startup buffering and
 * immediate barge-in interruption cleanup.
 */
export class GeminiLiveLipSyncBridge {
    /**
     * @param {object} [options]
     * @param {number} [options.sampleRate=24000]
     * @param {string} [options.lipsyncLang='en']
     * @param {number} [options.smoothing=0.3]
     * @param {object | null} [options.avatar=null] - TalkingHead-compatible adapter
     * @param {(weights: ReturnType<typeof mapAmplitudeToVisemes>, amplitude: number) => void} [options.onVisemeFrame]
     */
    constructor(options = {}) {
        this.sampleRate = options.sampleRate ?? 24000;
        this.lipsyncLang = options.lipsyncLang ?? 'en';
        this.smoothing = options.smoothing ?? 0.3;
        this.avatar = options.avatar ?? null;
        this.onVisemeFrame = options.onVisemeFrame ?? null;

        this.streamStarted = false;
        this.streamReady = false;
        this.pendingChunks = [];
        this._smoothedAmplitude = 0;
        this._generation = 0;
    }

    /**
     * Feed a raw PCM16 chunk received from Gemini Live API.
     * Buffers chunks arriving while `avatar.streamStart()` is initializing and
     * drops stale chunks if an interruption occurs mid-startup.
     *
     * @param {ArrayBuffer | Uint8Array} pcmChunk
     */
    async pushPcm16(pcmChunk) {
        const bytes = pcmChunk instanceof Uint8Array
            ? pcmChunk
            : new Uint8Array(pcmChunk);

        if (!this.streamStarted) {
            this.streamStarted = true;
            this.streamReady = false;
            this.pendingChunks = [bytes];
            const gen = this._generation;

            if (this.avatar && typeof this.avatar.streamStart === 'function') {
                await this.avatar.streamStart({
                    sampleRate: this.sampleRate,
                    lipsyncLang: this.lipsyncLang,
                });
            }

            // If interrupted while awaiting streamStart, discard buffered audio.
            if (gen !== this._generation) {
                this.pendingChunks = [];
                return;
            }

            this.streamReady = true;
            const queued = this.pendingChunks;
            this.pendingChunks = [];
            for (const chunk of queued) {
                this._emitChunk(chunk);
            }
            return;
        }

        if (!this.streamReady) {
            this.pendingChunks.push(bytes);
            return;
        }

        this._emitChunk(bytes);
    }

    _emitChunk(bytes) {
        if (this.avatar && typeof this.avatar.streamAudio === 'function') {
            this.avatar.streamAudio({ audio: bytes });
        }

        if (this.onVisemeFrame) {
            const samples = pcm16ToFloat32(bytes);
            const rawAmp = computeRmsAmplitude(samples);
            this._smoothedAmplitude =
                this._smoothedAmplitude * this.smoothing +
                rawAmp * (1 - this.smoothing);

            let zeroCrossings = 0;
            for (let i = 1; i < samples.length; i += 1) {
                if ((samples[i - 1] >= 0 && samples[i] < 0) || (samples[i - 1] < 0 && samples[i] >= 0)) {
                    zeroCrossings += 1;
                }
            }
            const zcr = samples.length > 1 ? zeroCrossings / (samples.length - 1) : 0;
            const weights = mapAmplitudeToVisemes(this._smoothedAmplitude, zcr);
            this.onVisemeFrame(weights, this._smoothedAmplitude);
        }
    }

    /**
     * Signal end of the current Gemini Live turn so buffered audio drains cleanly.
     */
    endTurn() {
        this.streamStarted = false;
        this.streamReady = false;
        this.pendingChunks = [];
        this._smoothedAmplitude = 0;
        if (this.avatar && typeof this.avatar.streamNotifyEnd === 'function') {
            this.avatar.streamNotifyEnd();
        }
        if (this.onVisemeFrame) {
            this.onVisemeFrame(mapAmplitudeToVisemes(0), 0);
        }
    }

    /**
     * Immediately interrupt playback & lip sync on user barge-in.
     */
    interrupt() {
        this._generation += 1;
        this.streamStarted = false;
        this.streamReady = false;
        this.pendingChunks = [];
        this._smoothedAmplitude = 0;
        if (this.avatar && typeof this.avatar.streamInterrupt === 'function') {
            this.avatar.streamInterrupt();
        }
        if (this.onVisemeFrame) {
            this.onVisemeFrame(mapAmplitudeToVisemes(0), 0);
        }
    }
}
