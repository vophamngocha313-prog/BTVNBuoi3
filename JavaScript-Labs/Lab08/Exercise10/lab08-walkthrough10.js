/* Exercise 8.10 – Creating JavaScript objects */

// Bước 1: new Object() rồi gán thuộc tính
// var order = new Object();
// order.product = "Self Portrait in a Straw Hat";
// order.price = 15.0;
// order.quantity = 2;
// order.total = function() { return this.price * this.quantity; };
// document.write("Product=" + order.product);
// document.write("<br>Price=" + order.price);
// document.write("<br>Quantity=" + order.quantity);
// document.write("<br>Total=" + order.total());
// Bước 3: bỏ ngoặc  order.total  -> in ra nội dung hàm thay vì chạy hàm

// Bước 4-5: var order = {};  rồi gán bằng dấu ngoặc vuông
// order["product"] = "Self Portrait in a Straw Hat";
// order["price"] = 15.0;
// order["quantity"] = 2;
// order["total"] = function() { return this.price * this.quantity; };

// Bước 6: object literal notation
// var order = {
//     product: "Self Portrait in a Straw Hat",
//     price: 15.0,
//     quantity: 2,
//     total: function() { return this.price * this.quantity; }
// };

// Bước 7: constructor function (cho phép tạo nhiều đối tượng cùng loại)
// function order(product, price, quantity) {
//     this.product = product;
//     this.price = price;
//     this.quantity = quantity;
//     this.total = function() { return this.price * this.quantity; }
// }
// Bước 9: in từng thuộc tính của example1 và example2
// document.write("<p>Product=" + example1.product);
// document.write("<br>Price=" + example1.price);
// document.write("<br>Quantity=" + example1.quantity);
// document.write("<br>Total=" + example1.total());
// (tương tự cho example2)

// Bước 10: thêm phương thức output() vào constructor (phiên bản đang chạy)
function order(product, price, quantity) {
    this.product = product;
    this.price = price;
    this.quantity = quantity;
    this.total = function () { return this.price * this.quantity; };
    this.output = function () {
        document.write("<p>Product=" + this.product);
        document.write("<br>Price=" + this.price);
        document.write("<br>Quantity=" + this.quantity);
        document.write("<br>Total=" + this.total());
    };
}

// Bước 8, 11: tạo 2 đối tượng và in ra
var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);

example1.output();
example2.output();
