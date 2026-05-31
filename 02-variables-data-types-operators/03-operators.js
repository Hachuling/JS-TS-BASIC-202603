// //ví dụ
// console.log(10 + 5);
// //->> 15
// console.log("10" + 5);
// // -->> "105"
// // ép kiểu chuỗi
// console.log(Number("10") + 5);

// console.log("10" - 5);
// console.log("Mười" - 5);
// console.log("10" / 2);


// // lúc đầu giả hàng rỗng
// let tongTien = 0;
// const giaAo = 100000;
// tongTien += giaAo;
// const giaQuan = 150000;
// tongTien += giaQuan;
// console.log(`Tong hoa don : ${tongTien}`);

// // gia tri so sanh
// let passwordLength = 5;
// let isPasswordValid = passwordLength >= 8;
// console.log(isPasswordValid);

// // ví dụ so sánh
// console.log(10 == "10");
// console.log(0 == false);

// console.log(10 === "10");
// console.log(0 === false);

// let giaUI = "50000";
// let giaUIsoSanh = 50000;
// console.log(giaUI == giaUIsoSanh);
// console.log(giaUI === giaUIsoSanh); 

// let isEmailValid = true;
// let isPasswordValid = false;

// let canLogin = isEmailValid && isPasswordValid;
// console.log(canLogin);

// // nhap sai ten
// let searchByName = false;
// // Nhap dung ma san pham
// let searchBySKU = true;
// let isProductFound = searchByName || searchBySKU;
// console.log(`Tìm đc sản phẩm : ${isProductFound}`);

// bài tập : mình cần test chức năng đk TK, nút đăng ký chỉ sáng lên (enabled) khi đủ 3 điều kiện
// 3 điều kiện
// 1. tuổi từ 18 trở lên
// 2. mk có đúng 8 ký tự
// 3. check box đồng ý phải được tích
// let age = 20;
// let password = "Mika1234";
// let isChecked = true;

// let canRegister = age >= 18 && password.length === 8 && isChecked;
// console.log(`Đk đăng ký : ${canRegister}`);

// //Toán tử tăng/giảm (prefix và post fix)
// let a = 5;
// let ketQua = a++ ; // post fix
// console.log(ketQua);
// console.log(a);
// //vì biểu thức a++ trả ra 5 sau khi dùng xong a mới tăng lên 1 : kết quả 5 và 6


// //prefix
// let b = 5;
// let ketQua2 = ++b; // prefix
// console.log(ketQua2);
// console.log(b);
// //vì biểu thức ++b sẽ tăng b lên 1 trước khi trả về giá trị : kết quả 6 và 6    

// let x1 = 5;
// console.log(x1++);


// let count = 0;
// count++;
// console.log(count);


// // viết thế này rất khó nhìn,khó debug
// let count2 = 3;
// let resultPostfix = count2++ *2 ;
// console.log(resultPostfix);
// console.log(count2);

// // viết thế này dễ nhìn hơn
// let count3 = 3;
// let resultPrefix = count3 * 2;
// ++count3;
// console.log(resultPrefix);
// console.log(count3);


// // ví dụ
// let retries = 2;
// let firstLog = retries++;// post fix
// let secondLog = ++retries;// prefix
// let thirdLog = retries-- > 3;// post fix
// console.log(firstLog);
// console.log(secondLog);
// console.log(thirdLog);
// console.log(retries);

// Bài Tập
// Có 1 promation : Rule : nếu khách hàng > 18 TUỔI,VÀ LÀ thành viên VIP, thì được giảm giá 30% giá vé,ngược lại vẫn giữ nguyên

let rawAge = " 25 tuổi";
let rawVip = "true";
let rawTicketPrice = "  500.000 đ ";

// yêu cầu
// 1. làm sạch và ép kiểu
// 2. kiểm tra kiều kiện,nếu đủ tính giá sau giảm 30%, ngược lại giữ nguyên
// 3. in ra kết quả
let age = Number(rawAge.replaceAll('tuổi', '').trim());
let isVip = rawVip.trim() === "true";
let ticketPrice = Number(rawTicketPrice.replaceAll('đ', '').replaceAll('.', '').trim());
let isDiscounted = age > 18 && isVip;
let finalPrice = (ticketPrice *(100 - 30)) / 100;

console.log(`Giá vé sau khi áp dụng khuyến mãi: ${finalPrice} đ`);
