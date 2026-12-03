# CSS Cơ Bản – Lab 04: Introduction to CSS

Môn **Phát triển ứng dụng thương mại điện tử** · Chương 3: CSS

## Thông tin sinh viên
- Họ và tên: Võ Phạm Ngọc Hà
- Mã số sinh viên: **89244020034**
- Lớp học phần: **Phát triển ứng dụng TMĐT**
- GitHub: https://github.com/vophamngocha313-prog

## Mục tiêu Lab 04
- Dùng CSS để định dạng và trình bày tài liệu HTML.
- Phân biệt inline, embedded và external style sheets.
- Dùng các bộ chọn: element, class, id, attribute, pseudo-class, contextual.
- Hiểu cascade, specificity và CSS Box Model.
- Định dạng nền, font chữ, kích thước chữ và đoạn văn.

## Đường dẫn GitHub Pages
- Trang chủ: https://vophamngocha313-prog.github.io/Baitaptrenlop1NgocHa/CSS-CoBan/
- Danh sách Exercise: https://vophamngocha313-prog.github.io/Baitaptrenlop1NgocHa/CSS-CoBan/Lab04/

## Cấu trúc thư mục
```
CSS-CoBan/
├── index.html            Trang chủ (portfolio + liên kết các Exercise)
├── README.md
├── css/
│   └── style.css         CSS dùng chung cho trang chủ và các trang danh sách (giao diện giống portfolio)
├── fonts/                Font Montserrat (cùng font với portfolio), tự lưu để không cần Internet
├── images/
│   └── avatar.jpg        Ảnh đại diện
└── Lab04/
    ├── index.html        Danh sách 13 Exercise
    ├── newyork.html      Trang minh hoạ cho liên kết "New York City" trong các Exercise
    ├── images/           Ảnh của bài Lab (central-park, flags, social, square, sprite...)
    ├── Exercise01/ ... Exercise13/
    │   ├── index.html
    │   └── lab04-exerciseNN.css   (riêng Exercise 01 và 02 dùng inline/embedded nên không có file CSS)
```

## Nội dung các nhóm Exercise
| Nhóm | Nội dung |
|---|---|
| 4.1 – 4.3 | Adding Styles (inline), Embedded Style Sheets, External Style Sheets |
| 4.4 – 4.7 | Element/Class/ID, Attribute, Pseudo Selectors and Lists, Contextual Selectors |
| 4.8 – 4.10 | CSS Cascade, Borders/Margins/Padding, Background Style |
| 4.11 – 4.13 | CSS Font Sizes, CSS Fonts (Google Fonts), CSS Paragraphs |

## Quy ước giao diện
- Trang chủ `index.html`, `Lab04/index.html` và `Lab04/newyork.html` dùng chung `css/style.css` với **một font duy nhất là Montserrat**, cùng bảng màu và phong cách với trang portfolio.
- 13 trang Exercise **không dùng** `css/style.css`: mỗi bài giữ nguyên HTML/CSS riêng theo đúng từng bước trong `Lab04.pdf` (kể cả font Georgia, Trebuchet MS, Lobster, Lato… là nội dung bài học).

Exercise 4.2 có thêm trang `buoc2-inline-ghi-de-embedded.html` để minh hoạ bước 2: inline style ghi đè embedded style.

## Hướng dẫn truy cập
1. Mở trang chủ ở đường dẫn GitHub Pages phía trên.
2. Bấm vào từng Exercise trong mục **Danh sách Exercise**, hoặc vào thẳng `Lab04/`.
3. Muốn xem mã nguồn, mở file `index.html` và `lab04-exerciseNN.css` trong thư mục của bài đó.
4. Quay về trang CV (bài trước) bằng liên kết **Portfolio CV** trên thanh menu.
5. Exercise 4.12 cần có Internet để tải font Lobster và Lato từ Google Fonts.
