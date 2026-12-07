/* Exercise 10.3 – Advanced selectors */
// Bước 2 (đã comment ở bước 3):
// $(':password').css('background-color', 'yellow');

// Bước 4: mỗi phần tử con thứ 4 trong form
$('form :nth-child(4n)').css('background-color', 'yellow');

// Bước 5: label có chứa chữ "word"
$('label:contains("word")').css("color", "black");
