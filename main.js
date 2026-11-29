// 1. 要素を取得する
const messageBox = document.getElementById('messageBox');
const checkButton = document.getElementById('checkButton');

// 2. ボタンがクリックされたときの処理
checkButton.addEventListener('click', async function() {
    // .value で中身の文字列を取り出す
    const textData = messageBox.value;
    // コンソールに表示してみる（改行もそのまま維持されます）
    console.log(textData);
});
function GoboLp(code,irasut){
};