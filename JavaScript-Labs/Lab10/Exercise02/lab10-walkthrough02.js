/* Exercise 10.2 – Basic selectors */
// Bước 2
var msg = $('#msgArea');
msg.val("here is some new text");

// Bước 3
$('#first').html("new Title");

// Bước 4
$('#msgArea').val("My class is " + $('#msgArea').attr("class"));

// Bước 5: đổi nền mọi <button>, không cần vòng lặp
var buttons = $('button');
buttons.css('background-color', 'red');

// Bước 6
var temp = $('body');
temp.css("background-color", "ivory");

// Bước 7
$('.center-icons').addClass('selected');
