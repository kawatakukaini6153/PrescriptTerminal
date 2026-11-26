// 配列からランダムに一つ選択
function random(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// JSONファイルの読み込み
async function loadJSON(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error("読み込み失敗: " + path);
    }

    return await response.json();
}

// 指令の生成
export async function generatePrescript(role) {

    // 辞書とテンプレートの読み込み
    const [common, specific, templates] = await Promise.all([
        loadJSON("./data/common.json"),
        loadJSON(`./data/${role}.json`),
        loadJSON("./data/templates.json")
    ]);

    // 共通辞書と役割別辞書を結合
    const dictionary = {};

    for (const source of [common, specific]) {
        for (const key of Object.keys(source)) {
            dictionary[key] = [
                ...(dictionary[key] || []),
                ...source[key]
            ];
        }
    }

    // 文章構造をランダムに選択
    const template = random(templates);

    // テンプレートに単語を代入
    return template.replace(/\{([^{}]+)\}/g, (_, key) => {

        if (!dictionary[key]?.length) {
            throw new Error("辞書に存在しない分類: " + key);
        }

        return random(dictionary[key]);
    });
}