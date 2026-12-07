/* Exercise 8.8 – JavaScript functions */

// Bước 1: hàm tự in ra trang (trang HTML gọi outputBox();)
// function outputBox() {
//    document.write("<div class='movingDiv' id='div1'>");
//    document.write("This is div 1");
//    document.write("</div>");
// }

// Bước 4: hàm trả về chuỗi (trang HTML gọi document.write(outputBox());)
// function outputBox() {
//    var box = "<div class='movingDiv' id='div1'>";
//    box += "This is div 1";
//    box += "</div>";
//    return box;
// }

// Bước 6: thêm tham số num (trang HTML gọi trong vòng for count = 1..5)
// function outputBox(num) {
//    var box = "<div class='movingDiv' id='div" + num + "'>";
//    box += "This is div " + num;
//    box += "</div>";
//    return box;
// }

// Bước 8: biến toàn cục boxClass (phiên bản đang chạy)
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
    var box = "<div class='" + boxClass + "' id='div" + num + "'>";
    box += "This is div " + num;
    box += "</div>";
    return box;
}
// Bước 9: console.log(box); đặt SAU vòng for trong trang HTML sẽ báo lỗi vì box chỉ có phạm vi trong hàm.
// Bước 10: bỏ "var" trước box -> box thành biến global (nguồn gây lỗi, nên luôn khai báo var).
