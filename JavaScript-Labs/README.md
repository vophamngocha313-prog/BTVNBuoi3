# JavaScript Labs – Lab 08, Lab 09, Lab 10

Môn **Phát triển ứng dụng thương mại điện tử** · Chương 4: JavaScript

## Thông tin sinh viên
- Họ và tên: Võ Phạm Ngọc Hà
- Mã số sinh viên: **89244020034**
- Lớp học phần: **Phát triển ứng dụng TMĐT**
- GitHub: https://github.com/vophamngocha313-prog

## Mục tiêu
- **Lab 08 – JavaScript 1: Language Foundations:** nhúng JavaScript vào HTML, dùng Console, làm việc với String, Date, Array, hàm và object.
- **Lab 09 – JavaScript 2: DOM and Events:** chọn và thay đổi phần tử bằng DOM, tạo/xóa phần tử, xử lý sự kiện, làm việc với form và kiểm tra dữ liệu.
- **Lab 10 – JavaScript 3: jQuery:** dùng jQuery selectors, sự kiện, thao tác DOM, animation và GET request với jqXHR.

## Đường dẫn GitHub Pages
- Trang chủ: https://vophamngocha313-prog.github.io/BTVNBuoi3/JavaScript-Labs/
- Lab 08: https://vophamngocha313-prog.github.io/BTVNBuoi3/JavaScript-Labs/Lab08/
- Lab 09: https://vophamngocha313-prog.github.io/BTVNBuoi3/JavaScript-Labs/Lab09/
- Lab 10: https://vophamngocha313-prog.github.io/BTVNBuoi3/JavaScript-Labs/Lab10/

## Cấu trúc thư mục
```
JavaScript-Labs/
├── index.html            Trang chủ (thông tin cá nhân, giới thiệu, liên kết 3 Lab, tự đánh giá; ảnh đại diện dùng chung ảnh portrait-ha.png ở thư mục gốc repository)
├── README.md
├── css/style.css         CSS dùng chung cho trang chủ và các trang danh sách Lab (font Montserrat nạp từ Google Fonts)
├── js/main.js            JavaScript của trang chủ (lọc danh sách Exercise)
├── Lab08/
│   ├── index.html        Danh sách Exercise 8.1 – 8.11
│   ├── css/, flags/      Tài nguyên dùng chung của Lab 08
│   └── Exercise01/ … Exercise11/   Mỗi bài có index.html + file JavaScript tương ứng
├── Lab09/
│   ├── index.html        Danh sách Exercise 9.1 – 9.8
│   ├── css/, images/
│   └── Exercise01/ … Exercise08/
└── Lab10/
    ├── index.html        Danh sách Exercise 10.1 – 10.10
    ├── css/, images/, js/jquery-3.1.1.min.js (bản dự phòng), data/cities.json
    └── Exercise01/ … Exercise10/
```

## Nội dung từng Lab
| Lab | Exercise | Nội dung |
|---|---|---|
| Lab 08 | 8.1 – 8.5 | Bật/tắt JavaScript, embedded và external script, noscript, Console |
| Lab 08 | 8.6 – 8.11 | Built-in objects, mảng, hàm, hàm là object, tạo object, mảng object |
| Lab 09 | 9.1 – 9.3 | Chọn phần tử, quan hệ cha con, tạo và xóa phần tử trong DOM |
| Lab 09 | 9.4 – 9.6 | Xử lý sự kiện, load event, gỡ lỗi sự kiện |
| Lab 09 | 9.7 – 9.8 | Làm việc với form, kiểm tra dữ liệu nhập |
| Lab 10 | 10.1 – 10.5 | Nạp jQuery, selectors, listeners, chèn phần tử DOM |
| Lab 10 | 10.6 – 10.8 | Animation đơn giản và phức tạp |
| Lab 10 | 10.9 – 10.10 | GET request, xử lý kết quả bằng jqXHR |

## Hướng dẫn truy cập
1. Mở trang chủ `JavaScript-Labs/`, chọn Lab ở mục **Danh sách Lab** hoặc dùng bộ lọc để mở thẳng từng Exercise.
2. Mỗi trang Lab có một thẻ cho từng Exercise, bấm **Mở bài** để xem kết quả. Mã nguồn HTML và JavaScript nằm trong thư mục của từng Exercise.
3. Một số Exercise (8.2, 9.5, 10.10) có hộp thoại alert; Exercise 9.6 cần mở DevTools để đặt breakpoint.
4. jQuery được nạp từ CDN (https) và có bản dự phòng trong `Lab10/js/`.
