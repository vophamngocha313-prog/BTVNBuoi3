/* Exercise 10.9 – GET requests */
// Dịch vụ web của sách (PDF dùng http://, ở đây dùng https:// vì GitHub Pages chạy https).
// Nếu dịch vụ này không trả dữ liệu (ngừng hoạt động / bị chặn),
// đổi dòng dưới thành:  var CITIES_URL = "../data/cities.json";  (file mẫu có trong repo)
var CITIES_URL = "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";

// Bước 3: lấy dữ liệu, duyệt bằng vòng for
// $(function() {
//     $("#consume").click(function() {
//         var url = CITIES_URL;
//         $.get(url, function (data, status) {
//             var list = "";
//             // loop through JSON data and add each city to list
//             for (var i=0; i < data.length; i++) {
//                 list += data[i].name + "<br>";
//             }
//             $("#results").html(list);
//         });
//     });
// });

// Bước 4: thêm kiểm tra status
//         if (status == "success") {
//             var list = "";
//             for (var i=0; i < data.length; i++) { list += data[i].name + "<br>"; }
//             $("#results").html(list);
//         }

// Bước 5: dùng $.each() của jQuery (phiên bản đang chạy)
$(function () {
    $("#consume").click(function () {
        var url = CITIES_URL;
        $("#results").html("<ul></ul>");
        $.get(url, function (data, status) {
            if (status == "success") {
                $.each(data, function (index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            }
        });
    });
});
