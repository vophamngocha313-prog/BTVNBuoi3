/* main.js – tương tác cho trang chủ JavaScript-Labs: lọc danh sách Exercise theo Lab */
(function () {
    var buttons = document.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll("#exerciseList li");

    function applyFilter(lab) {
        for (var i = 0; i < items.length; i++) {
            items[i].hidden = !(lab === "all" || items[i].getAttribute("data-lab") === lab);
        }
        for (var j = 0; j < buttons.length; j++) {
            var active = buttons[j].getAttribute("data-filter") === lab;
            buttons[j].classList.toggle("is-active", active);
            buttons[j].setAttribute("aria-pressed", active);
        }
    }

    for (var k = 0; k < buttons.length; k++) {
        buttons[k].addEventListener("click", function (e) {
            applyFilter(e.currentTarget.getAttribute("data-filter"));
        });
    }
})();
