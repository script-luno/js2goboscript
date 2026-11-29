const fileInput = document.getElementById('fileInput');
fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0]; // 選ばれたファイル
    if (file) {
        // 1. FileReaderの設計図からインスタンス（実体）を作る
        const reader = new FileReader();
        // 2. ファイルの読み込みが「完了したとき」の動きをあらかじめ決めておく
        reader.onload = function(e) {
            // e.target.result の中にファイルの中身（テキストデータ）が入っている
            const fileContent = e.target.result;
            console.log("ファイルの中身：", fileContent);
            alert("ファイルの中身をコンソールに読み込みました！");
        };
        // 3. ファイルをテキストとして読み込み開始する
        reader.readAsText(file, 'UTF-8'); // 文字コード（UTF-8など）を指定できます
    };
});