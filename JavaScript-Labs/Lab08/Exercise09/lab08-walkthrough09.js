/* Exercise 8.9 – Functions as objects */
var isCanadian = true;

// Bước 1: các hàm ban đầu
// function taxRate() {
//   // remember : variables defined outside of a function have global scope
//   if (isCanadian) { return 0.05; } else { return 0.0; }
// }
// function calculateTax(amount) {
//   return amount * taxRate();
// }
// function calculateTotal(price, quantity) {
//   return (price * quantity) + calculateTax(price * quantity);
// }

// Bước 3: lồng taxRate() vào trong calculateTax()
// function calculateTax(amount) {
//     return amount * taxRate();
//     function taxRate() {
//         if (isCanadian) { return 0.05; } else { return 0.0; }
//     }
// }

// Bước 4: hàm là một đối tượng gán vào biến
// function calculateTax(amount) {
//     // define a function as an object
//     var tax = function taxRate() {
//         if (isCanadian) { return 0.05; } else { return 0.0; }
//     };
//     // now invoke the function using the object
//     return amount * tax();
// }

// Bước 5: bỏ tên hàm -> hàm ẩn danh
//     var tax = function () { ... };

// Bước 6: truyền hàm ẩn danh làm tham số (phiên bản đang chạy)
function calculateTax(amount, tax) {
    return amount * tax();
}

function calculateTotal(price, quantity) {
    var amount = price * quantity;
    return amount + calculateTax(amount, function () {
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    });
}
