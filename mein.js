const messageBox = document.getElementById('messageBox');
const checkButton = document.getElementById('checkButton');
checkButton.addEventListener('click', function() {
    // .value で中身の文字列を取り出す
    const textData = messageBox.value;
    // コンソールに表示してみる（改行もそのまま維持されます）
    console.log(textData);
    alert("コンソールにテキストを出力しました！");
});