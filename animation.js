const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// 解読演出の設定
const UPDATE_INTERVAL = 25;
const DECODE_INTERVAL = 75;

// ランダムなアルファベットを取得
function randomLetter() {
    return ALPHABET[
        Math.floor(Math.random() * ALPHABET.length)
    ];
}

// 指令の解読アニメーション
export function decodeText(element, text) {
    return new Promise((resolve) => {

        const characters = Array.from(text);
        const startTime = performance.now();

        element.textContent = characters
            .map(() => randomLetter())
            .join("");

        const timer = setInterval(() => {

            const elapsed = performance.now() - startTime;

            const fixedCount = Math.min(
                Math.floor(elapsed / DECODE_INTERVAL),
                characters.length
            );

            element.textContent = characters
                .map((character, index) => {
                    if (index < fixedCount) {
                        return character;
                    }

                    return randomLetter();
                })
                .join("");

            if (fixedCount >= characters.length) {
                clearInterval(timer);
                element.textContent = text;
                resolve();
            }

        }, UPDATE_INTERVAL);
    });
}