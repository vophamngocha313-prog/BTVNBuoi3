/* Exercise 10.4 – jQuery listeners */
/* Bước 2-4 (các cách gắn click cho .panel):
   $(".panel").click(function() { $("#message").html("You clicked in the panel"); });
   $(".panel").on("click", function() { ... });
   $(function () { $(".panel").on("click", function() { ... }); });                       */

// Bước 5: gắn nhiều sự kiện nối tiếp (chaining); click sẽ tắt mousemove
$(function () {
    $(".panel")
        .on("mousemove", function (e) {
            $("#message").html("x=" + e.pageX + " y=" + e.pageY);
        })
        .on("mouseleave", function (e) {
            $("#message").html("goodbye!");
        })
        .on("click", function () {
            $("#message").html("stopped move reporting");
            $(".panel").off("mousemove");
        });
});
