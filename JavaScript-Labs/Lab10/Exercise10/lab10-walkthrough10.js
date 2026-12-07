/* Exercise 10.10 – jqXHR handling */
// Nếu dịch vụ web không trả dữ liệu, đổi thành "../data/cities.json" (xem Exercise 10.9)
var CITIES_URL = "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";

$(function () {
    $('.animLoading').hide();
    $("#consume").click(function () {
        $('.animLoading').show();
        $("#results ul").empty();

        $.get(CITIES_URL)
            // done chạy trước
            .done(function (data) {
                $.each(data, function (index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            })
            // nếu có lỗi thì chạy fail, trước always()
            .fail(function (xhr, status, error) {
                alert("failed loading data - status=" + status + " error=" + error);
            })
            // always luôn ở cuối
            .always(function (data) {
                $('.animLoading').fadeOut("slow");
            });
    });
});
