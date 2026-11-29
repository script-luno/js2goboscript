// HTMLの「fileInput」というIDがついた要素を取得する
const fileInput = document.getElementById('fileInput');

// ファイルが選択されたときの処理
fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0]; // 選ばれたファイル
    if (file) {
        alert(file.name + ' が選択されました！');
    }
});