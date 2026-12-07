/* Exercise 9.5 – Responding to load events */
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

// Bước 2-3: chạy alert ngay khi script nạp -> LỖI vì DOM chưa tải xong (chụp lỗi trong Console):
//   var divToGet = document.getElementById("div1");
//   alert(divToGet.innerHTML);
// Bước 4: đưa vào sự kiện load để chạy sau khi DOM sẵn sàng
window.addEventListener("load", function () {
    var divToGet = document.getElementById("div1");
    alert(divToGet.innerHTML);
});
