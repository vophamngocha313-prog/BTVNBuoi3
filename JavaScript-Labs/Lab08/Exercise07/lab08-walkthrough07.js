/* Exercise 8.7 – Arrays */

// Bước 2: tạo mảng Mon–Fri và in ra
// var daysOfWeek = new Array("Mon","Tues","Wed","Thur", "Fri");
// document.write(daysOfWeek+"<br>");

// Bước 3: thêm Saturday vào cuối bằng push()
// Bước 4: thêm Sunday vào đầu bằng unshift()
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
// document.write(daysOfWeek+"<br/>");
daysOfWeek.unshift("Sun");
// document.write(daysOfWeek + "<br/>");   // Bước 5: đã comment lệnh in mảng

// Bước 6: duyệt mảng và in thành bảng
// document.write("<table border=1>");
// document.write("<tr>");
// for (var i = 0; i < daysOfWeek.length; i++){
//     document.write("<th>" + daysOfWeek[i] + "</th>");
// }
// document.write("</tr>");
// document.write("</table>");

// Bước 7: ngày dài hơn 3 ký tự (Tues, Thur) in nghiêng
document.write("<table border=1>");
document.write("<tr>");
for (i = 0; i < daysOfWeek.length; i++) {
    if (daysOfWeek[i].length < 4)
        day = daysOfWeek[i];
    else
        day = "<em>" + daysOfWeek[i] + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// Bước 8: các ngày 1..30, giả sử tháng bắt đầu vào Chủ nhật
for (var d = 1; d <= 30; d++) {
    if ((d - 1) % 7 === 0) document.write("<tr>");   // mở hàng mới mỗi 7 ngày
    document.write("<td>" + d + "</td>");
    if (d % 7 === 0 || d === 30) document.write("</tr>");
}
document.write("</table>");
