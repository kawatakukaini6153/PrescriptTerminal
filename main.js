import { decodeText } from "./animation.js";
import { generatePrescript } from "./generator.js";

import {
    initSound,
    setVolume,
    startDecodeSound,
    stopDecodeSound,
    playCompleteSound
} from "./sound.js";

const receiveButton = document.getElementById("receive");
const prescript = document.getElementById("prescript");
const status = document.getElementById("status");
const volumeSlider = document.getElementById("volume");
const roleSelector = document.getElementById("role");

// 初期音量
setVolume(Number(volumeSlider.value));

// 音量調整
volumeSlider.addEventListener("input", () => {
    setVolume(Number(volumeSlider.value));
});

// 指令受信ボタン
receiveButton.addEventListener("click", async () => {

    receiveButton.disabled = true;
    roleSelector.disabled = true;

    try {
        await initSound();

        status.textContent = "指令受信中";

        // 選択された役割を取得
        const role = roleSelector.value;

        // 指令をランダム生成
        const text = await generatePrescript(role);

        status.textContent = "指令原文解読中";

        startDecodeSound();

        await decodeText(prescript, text);

        playCompleteSound();

        status.textContent = "解読完了";

    } catch (error) {
        stopDecodeSound();
        status.textContent = "処理エラー";
        console.error(error);

    } finally {
        receiveButton.disabled = false;
        roleSelector.disabled = false;
    }
});