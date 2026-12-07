/* Exercise 9.4 – Simple event handling */

// Bước 2: handler đơn giản gắn vào sự kiện click
// function simpleHandler(event) {
//     alert("button was clicked");
// }
// var btn = document.getElementById("testButton");
// btn.addEventListener("click", simpleHandler);

var btn = document.getElementById("testButton");

// Bước 5: nút Hide/Show chỉ đổi display
// function simpleHandler(event) {
//     var content = document.getElementById("content");
//     if (btn.innerHTML == "Hide") {
//         content.style.display = "none";
//         btn.innerHTML = "Show";
//     }
//     else {
//         content.style.display = "block";
//         btn.innerHTML = "Hide";
//     }
// }

// Bước 6: dùng CSS transition và setTimeout (phiên bản đang chạy)
function simpleHandler(event) {
    var content = document.getElementById("content");
    if (btn.innerHTML == "Hide") {
        btn.innerHTML = "Show";
        content.className = "makeItDisappear";
        // change the display mode after a 1000 millisecond delay
        setTimeout(function () {
            content.style.display = "none";
        }, 1000);
    }
    else {
        btn.innerHTML = "Hide";
        content.style.display = "block";
        // change the class after a 500 millisecond delay
        setTimeout(function () {
            content.className = "makeItNormal";
        }, 500);
    }
}
btn.addEventListener("click", simpleHandler);

// Bước 3-4: mouseover / mouseout trên ảnh
var img = document.getElementById("mainImage");
/* changes the style of the image when it is moused over */
img.addEventListener("mouseover", function (event) {
    img.className = "makeItGray";
});
/* remove the styling when mouse leaves image */
img.addEventListener("mouseout", function (event) {
    img.className = "makeItNormal";
});
