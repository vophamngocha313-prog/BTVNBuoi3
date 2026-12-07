/* Exercise 9.1 – Basic DOM selection */
// Bước 2
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// Bước 3-4: đổi tiêu đề (cách ngắn gọn không cần biến tạm)
var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";

// Bước 5-6: innerHTML (kèm thẻ) so với innerText (chỉ chữ)
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// Bước 7: đọc thuộc tính class
msg.value = "My class is " + msg.getAttribute("class");

// Bước 8: chọn theo tên thẻ
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

// Bước 9: tất cả thẻ <span>
elem = document.getElementsByTagName("span");
for (i = 0; i < elem.length; i++) {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

// Bước 10: chọn theo class
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (i = 0; i < counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

// Bước 11-12: querySelector / querySelectorAll
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;
ps = document.querySelectorAll("#first p");
for (i = 0; i < ps.length; i++) {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}

// Bước 13: ẩn textarea bằng class "hidden" của Bootstrap
document.getElementById("msgArea").setAttribute("class", "hidden");

// Bước 14: đổi màu nền
document.getElementById("features").style.backgroundColor = "green";
