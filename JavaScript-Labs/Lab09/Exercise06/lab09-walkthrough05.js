/* Exercise 9.6 – Debugging events (dùng lại trang của 9.5) */
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

// Bước 7: gắn mouseover cho từng .movingDiv. Đặt breakpoint ở dòng alert(...) trong DevTools > Sources,
// rồi xem biến e và e.target (bước 2-6, 9).
window.addEventListener("load", function () {
    var divs = document.querySelectorAll(".movingDiv");
    for (i = 0; i < divs.length; i++) {
        divs[i].addEventListener("mouseover", function (e) {
            alert("triggered by " + e.target.id);
        });
    }
});
