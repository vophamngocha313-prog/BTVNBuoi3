/* Exercise 10.5 – Inserting DOM elements */
$(function () {
    // tạo phần tử mới (ảnh nằm ở ../images/ so với thư mục Exercise)
    var img = $('<img src="../images/art/thumbs/13030.jpg" >');
    var panel = $('.panel');

    // Các cách chèn đã thử lần lượt (bước 2-8). Bỏ comment từng dòng để so sánh:
    // panel.after(img);       // bước 2: sau panel
    // panel.before(img);      // bước 3: trước panel
    // panel.append(img);      // bước 4: cuối bên trong panel
    // panel.prepend(img);     // bước 5: đầu bên trong panel
    // img.appendTo(panel);    // bước 6: giống append
    // img.prependTo(panel);   // bước 7: giống prepend
    img.insertBefore(panel);   // bước 8: giống before
});
