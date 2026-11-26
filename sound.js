// 効果音の設定
const HIGH_FREQUENCY = 5100;
const LOW_FREQUENCY = 2900;
const SOUND_INTERVAL = 75;
const SOUND_DURATION = 45;

let audioContext;
let soundTimer = null;
let volume = 0.3;

// 音声機能の初期化
export async function initSound() {
    if (!audioContext) {
        audioContext = new AudioContext();
    }

    await audioContext.resume();
}

// 音量の設定
export function setVolume(value) {
    volume = value / 100;
}

// 電子音の生成
function beep(frequency, delay = 0) {
    if (!audioContext || volume === 0) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    const start = audioContext.currentTime + delay;
    const duration = SOUND_DURATION / 1000;
    const amplitude = volume * 0.06;

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0, start);

    gain.gain.linearRampToValueAtTime(
        amplitude, start + 0.002
    );

    gain.gain.setValueAtTime(
        amplitude, start + duration - 0.003
    );

    gain.gain.linearRampToValueAtTime(
        0, start + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(start);
    oscillator.stop(start + duration);

    oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
    };
}

// 解読音の開始
export function startDecodeSound() {
    stopDecodeSound();

    beep(HIGH_FREQUENCY);

    soundTimer = setInterval(() => {
        beep(HIGH_FREQUENCY);
    }, SOUND_INTERVAL);
}

// 解読音の停止
export function stopDecodeSound() {
    clearInterval(soundTimer);
    soundTimer = null;
}

// 解読完了音
export function playCompleteSound() {
    stopDecodeSound();

    beep(LOW_FREQUENCY);
    beep(LOW_FREQUENCY, SOUND_INTERVAL / 1000);
}