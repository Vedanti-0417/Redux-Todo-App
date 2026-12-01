// Cat sounds are synthesised with the Web Audio API, so no audio files are needed.

let ctx = null;
let master = null;
let enabled = true;
let stopPurr = null;

export const setSoundEnabled = (on) => {
    enabled = on;
    if (!on && stopPurr) {
        stopPurr();
        stopPurr = null;
    }
};

function getContext() {
    if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;

        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.6;
        master.connect(ctx.destination);
    }

    return ctx;
}
// Browsers only allow audio after a user gesture, so warm it up on the first tap.
if (typeof window !== 'undefined') {
    window.addEventListener('pointerdown', getContext, { once: true });
}

function noise(c, seconds) {
    const buffer = c.createBuffer(1, Math.floor(c.sampleRate * seconds), c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
}

// One cat "voice": a buzzy saw wave pushed through a sweeping vowel filter ("mee-ow").
function voice(c, out, t, { dur, pitch, formant, gain = 0.5, rough = 0 }) {
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch[0], t);
    osc.frequency.linearRampToValueAtTime(pitch[1], t + dur * 0.4);
    osc.frequency.linearRampToValueAtTime(pitch[2], t + dur);

    const vibrato = c.createOscillator();
    vibrato.frequency.value = 6;
    const vibratoDepth = c.createGain();
    vibratoDepth.gain.value = pitch[1] * 0.012;
    vibrato.connect(vibratoDepth);
    vibratoDepth.connect(osc.frequency);

    const vowel = c.createBiquadFilter();
    vowel.type = 'bandpass';
    vowel.Q.value = 3.5;
    vowel.frequency.setValueAtTime(formant[0], t);
    vowel.frequency.linearRampToValueAtTime(formant[1], t + dur * 0.35);
    vowel.frequency.linearRampToValueAtTime(formant[2], t + dur);

    const body = c.createBiquadFilter();
    body.type = 'lowpass';
    body.frequency.value = 900;
    const bodyGain = c.createGain();
    bodyGain.gain.value = 0.35;

    const tremolo = c.createGain();
    tremolo.gain.value = 1 - rough / 2;
    const growl = c.createOscillator();
    growl.frequency.value = 38;
    const growlDepth = c.createGain();
    growlDepth.gain.value = rough / 2;
    growl.connect(growlDepth);
    growlDepth.connect(tremolo.gain);

    // The vowel filter removes a lot of energy, so make the level back up.
    const level = gain * 2.8;
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(level, t + 0.05);
    env.gain.setValueAtTime(level, t + dur * 0.6);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(vowel);
    vowel.connect(tremolo);
    osc.connect(body);
    body.connect(bodyGain);
    bodyGain.connect(tremolo);
    tremolo.connect(env);
    env.connect(out);

    [osc, vibrato, growl].forEach((n) => {
        n.start(t);
        n.stop(t + dur + 0.05);
    });
}

function hiss(c, out, t, dur = 0.75, gain = 0.5) {
    const src = c.createBufferSource();
    src.buffer = noise(c, dur + 0.1);
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 3500;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 7000;
    bp.Q.value = 0.6;
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(hp);
    hp.connect(bp);
    bp.connect(env);
    env.connect(out);
    src.start(t);
    src.stop(t + dur + 0.1);
}

export function purrSynth(c, out, t, dur = 2.6) {
    const src = c.createBufferSource();
    src.buffer = noise(c, 2);
    src.loop = true;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    const rumble = c.createGain();
    rumble.gain.value = 1.4;
    const am = c.createGain();
    am.gain.value = 0.5;
    const lfo = c.createOscillator();
    lfo.frequency.value = 26; // the purr "engine" rate
    const lfoDepth = c.createGain();
    lfoDepth.gain.value = 0.5;
    lfo.connect(lfoDepth);
    lfoDepth.connect(am.gain);
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.7, t + 0.3);
    env.gain.setValueAtTime(0.7, t + dur - 0.5);
    env.gain.linearRampToValueAtTime(0.0001, t + dur);
    src.connect(lp);
    lp.connect(rumble);
    rumble.connect(am);
    am.connect(env);
    env.connect(out);
    src.start(t);
    lfo.start(t);
    src.stop(t + dur + 0.1);
    lfo.stop(t + dur + 0.1);

    return () => {
        const now = c.currentTime;
        try {
            env.gain.cancelScheduledValues(now);
            env.gain.setValueAtTime(Math.max(env.gain.value, 0.0001), now);
            env.gain.linearRampToValueAtTime(0.0001, now + 0.15);
        } catch {
            /* already finished */
        }
    };
}

export const SOUNDS = {
    // short, curious "mew" (new task)
    mew: (c, o, t) => voice(c, o, t, { dur: 0.3, pitch: [650, 980, 780], formant: [600, 2100, 900], gain: 0.45 }),
    // full "mee-ow"
    meow: (c, o, t) => voice(c, o, t, { dur: 0.8, pitch: [480, 820, 520], formant: [500, 2300, 700], gain: 0.5 }),
    // happy double chirp (motivation, task done)
    chirp: (c, o, t) => {
        voice(c, o, t, { dur: 0.17, pitch: [780, 1150, 1000], formant: [700, 2300, 1500], gain: 0.4 });
        voice(c, o, t + 0.22, { dur: 0.22, pitch: [900, 1350, 1100], formant: [700, 2500, 1600], gain: 0.42 });
    },
    // chirp + a long proud meow (everything done)
    victory: (c, o, t) => {
        SOUNDS.chirp(c, o, t);
        voice(c, o, t + 0.5, { dur: 1, pitch: [560, 1050, 680], formant: [500, 2400, 700], gain: 0.5 });
    },
    // hiss + rough low growl
    angry: (c, o, t) => {
        hiss(c, o, t, 0.75, 0.55);
        voice(c, o, t + 0.1, { dur: 0.9, pitch: [330, 430, 240], formant: [450, 900, 500], gain: 0.3, rough: 0.9 });
    },
};

export async function playCat(name) {
    if (!enabled) return;

    const c = getContext();
    if (!c) return;

    try {
        if (c.state === 'suspended') {
            await c.resume();
        }
    } catch (error) {
        console.error('Audio could not start:', error);
        return;
    }

    if (c.state !== 'running') return;

    const t = c.currentTime + 0.02;

    if (name === 'purr') {
        if (stopPurr) stopPurr();
        stopPurr = purrSynth(c, master, t);
        return;
    }

    if (name === 'angry' && stopPurr) {
        stopPurr();
        stopPurr = null;
    }

    SOUNDS[name]?.(c, master, t);
}
