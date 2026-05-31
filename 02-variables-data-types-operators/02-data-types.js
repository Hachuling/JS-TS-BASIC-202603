// let loiChao = "Xin chào các bạn!";
// let loiChao2 = 'Xin chào các bạn!';
// let loiChao3 = `Xin chào các bạn!`;
// let myName = "John";

// const tenHocVien = "Mỹ Mỹ";
// // dung backstick nhúng biến tên học viên vào giữa câu hoặc 1 chuỗi khác
// const loiGioiThieu = `Tôi tên là ${tenHocVien}, tôi đang học JavaScript.`;
// console.log(loiChao);
// console.log(loiGioiThieu);

// const productName = "iPhone 13 Pro Max";
// const productSelector = `h2:has-text("${productName}")`;
// console.log(productSelector);

// // ví dụ về number

// let tuoi = 25;
// const tuoiAm = 199.99;
// let discount = 0.15;

// let ketQua = (tuoi - 5) * discount;
// console.log(ketQua);

// // ví dụ về boolean
// let dangHoc = true;
// let daTotNghiep = false;

// // ví dụ đến length của string
// let tenDangNhap = "myusername";
// let matKhau = "123456789";
// console.log(tenDangNhap.length);
// console.log(matKhau.length);

// //ví dụ dùng trim() để loại bỏ khoảng trắng ở đầu và cuối chuỗi
// let emailCaNhan = "  myemail@example.com  ";
// let emailCorrected = emailCaNhan.trim();
// console.log(emailCorrected);
// console.log(emailCorrected.length);
// console.log(emailCaNhan.length);

// //toUpperCase() và toLowerCase()
// let tenSinhVien = "nguyEn vAn a";
// console.log(tenSinhVien.toUpperCase());
// console.log(tenSinhVien.toLowerCase());

// // ví dụ về includes() để kiểm tra xem chuỗi có chứa một phần tử nào đó hay không
// let messThongBao = "Đăng nhập thất bại. Sai tên đăng nhập hoặc mật khẩu.";
// console.log(messThongBao.includes("thất bại")); // true
// console.log(messThongBao.includes("thành công")); // false
//             // trường hợp kiếm tra phân biệt hoa / thường
// console.log(messThongBao.includes("Thất bại")); // false vì có chữ "T" hoa
// console.log(messThongBao.includes("thất bại")); // true vì có chữ "t" thường

// // so sánh 2 thằng có giống nhau nhưng khác nhau về hoa thường
// let tenDangNhap1 = "myusername";
// let tenDangNhap2 = "MyUsername";
// console.log(tenDangNhap1.toLocaleLowerCase === tenDangNhap2.toLocaleLowerCase); // false vì khác nhau về hoa thường 

// // ví dụ về includes có check khoảng trắng
// let s = "Xin chào các bạn!"
//  console.log(s.includes(" chào "));// true vì có khoảng trắng giữa các từ
//  console.log(s.includes("chào "));
//  console.log(s.includes(" chào"));

// // ví dụ về replace() để thay thế một phần tử nào đó trong chuỗi
// let giaTien = "Giá sản phẩm: 1000 USD";
// let giaQuyDoi = giaTien.replace("USD", "VND");
// console.log(giaQuyDoi);
// // ví vụ về việc replace chỉ thay thế phần tử đầu tiên tìm được
// let currency = "USD 100 USD";
// console.log(currency.replace("USD ", ""));
// // thay đổi tất cả
// console.log(currency.replaceAll("USD", ""));

// //ví dụ về tìm vị trí indexOf()
// let profileUrl = "https://www.linkedin.com/in/";
// console.log(profileUrl.indexOf("linkedin"));

// // kết hợp với substring() để lấy phần tử  từ vị trí tìm được
// let errorMsg = "Lỗi: Tên đăng nhập hoặc mật khẩu không đúng.";
// console.log(errorMsg.substring(errorMsg.indexOf(":") + 2));

// // slice số âm
// let fileName = "report_2026.pdf";
// console.log(fileName.slice(-4)); 
// console.log(fileName.substring(7, 11));


// //Bài tập ví dụ : 
// let rawText = "    Order ID: ORD-2026-123  | Status : Completed    ";
// // yêu cầu lấy ra được ORD-2026-123
// // dùng indexOf + length + slice để lấy 
// //Cách 1
// let startIndex = rawText.indexOf("Order ID:") + "Order ID:".length;
// let endIndex = rawText.indexOf("|");
// let orderId = rawText.slice(startIndex, endIndex).trim();
// console.log(orderId);
// // Cách 2
// let start = rawText.indexOf(":") + 1;
// let end = rawText.indexOf("|");
// let result = rawText.substring(start, end).trim();
// console.log(result);

// ////////

// //Number()
// let s1 = "100";
// let s2 = "100px";
// console.log(Number(s1)); // 100
// console.log(Number(s2)); // NaN vì có chữ "px" nên không thể chuyển thành số được
// console.log(parseInt(s2)); // đọc trừ trái sang phải,bỏ chữ,lấy số
// console.log(parseInt("3.14abc")); // đọc trừ trái sang phải,bỏ chữ,lấy số
// console.log(parseFloat("3.14abc")); // đọc trừ trái sang phải,bỏ chữ,lấy số có dấu thập phân


// console.log((19.956).toFixed(2)); // giữ 2 chữ số,lớn hơn 5 thì làm tròn lên
// console.log((19.954).toFixed(2)); // giữ 2 chữ số,lớn hơn 5 thì làm tròn lên
// console.log((19.9).toFixed(2)); // thiếu số thì tự động thêm số 0

// //Math 
// let min = 50;
// let max = 55;
// let soLuong = Math.floor(Math.random() * (max - min + 1)) + min; // tạo số nguyên ngẫu nhiên trong khoảng từ min đến max
// console.log(soLuong);
// let randomNum = Math.random() * (max - min) + min; // tạo số ngẫu nhiên trong khoảng từ min đến max
// console.log(randomNum);


// let diem = 4.2;
// console.log(Math.ceil(diem)); //làm tròn lên
// console.log(Math.floor(diem)); //làm tròn xuống

// // Min Max
// console.log(Math.max(10, 5, 6, 20));
// console.log(Math.min(10, 5, 6, 20));
// // giá trị tuyệt đối
// console.log(Math.abs(-15));


// let ngay = 5;
// //do padStar là phương thức của String,ko dùng cho number
// // ép kiểu
// let chuoiNgay = String(ngay);
// let ngayDep = chuoiNgay.padStart(2, 0);    // độ dài là 2, nếu thiếu thì thêm số 0 vào đầu chuỗi
// console.log(ngayDep);

// // Bài tập 2
// // cho let maSanPham = "5";
// // Dùng backtick để ra SP-00005

// let orderNumber = "5";
// let orderNumberStr = String(orderNumber);
// // Cách 1: ép kiểu sang string rồi dùng padStart
// let orderNumberFormatted = `SP-${orderNumberStr.padStart(5, "0")}`;
// console.log(orderNumberFormatted);
// // Cách 2 : dùng padStart rồi mới dùng backtick ``
// let orderID = orderNumberStr.padStart(5, "0");
// console.log(`SP-${orderID}`);

// // padEnd
// let sanPham = "iPhone 13 Pro Max";
// let gia = "1000VND";
// console.log(sanPham.padEnd(20, ".") + gia);

// //In ra màn hình
// let userName = "Neko";
// let age = 18;
// // dấu cộng
// console.log("Tên: " + userName +  " Tuổi: " + age);
// // dấu phẩy
// console.log("Tên: ", userName, " Tuổi: ", age);
// // backtick
// console.log(`Tên : ${userName} - Tuổi : ${age}`);


// // Bài tập về nhà 1

// // Tình huống Automation: Bạn cần kiểm tra xem tính năng Giảm giá (Discount)
// //  trên trang Shopee hoạt động có đúng logic toán học không.
// // Dữ liệu đầu vào:
// // Giá gốc (Lấy từ UI - String): " 1.000.000 đ "
// // Phần trăm giảm (Lấy từ DB - Number): 20 (tức là 20%)
// // Giá sau giảm (Lấy từ UI - String): " 800.000 đ "
// // Yêu cầu: Viết code để:
// // Làm sạch và chuyển đổi Giá gốc về Number.
// // Tính toán giá mong đợi: Giá gốc * (100 - 20) / 100.

// let giaGocStr = " 1.000.000 đ ";
// let phanTramGiam = 20;
// let giaSauGiamStr = " 800.000 đ ";
//  // Step 1 : Làm sạch và chuyển đổi Giá gốc về Number
//  let giaGocNumber = Number(giaGocStr.replaceAll(".", "").replace("đ", "").trim());
//          //  .replaceAll(".", "") // xoá dấu .
//         // .replace("đ", "")    // xoá chữ đ
//        // .trim()              // xoá khoảng trắng
// console.log(giaGocNumber);
// // Step 2 : Làm sạch giá sau giảm
// let giaSauGiamNumber = Number(giaSauGiamStr.replaceAll(".", "").replace("đ", "").trim());
// console.log(giaSauGiamNumber);
// // Step 3 : Tính toán giá mong đợi
// let giaMongDoi = giaGocNumber * (100 - 20) / 100;
// console.log(giaMongDoi);

// // Bài tập về nhà 2

// let tenSanPham = "   macbook pro m3   ";
// let giaGoc = "Price: 30,000,000 vnđ";
// let soLuong = "Sl: 2 máy";
// let maGiamGia = "DISCOUNT CODE: 10% OFF";

// // "Bạn phải viết code xử lý để khi chạy console.log, màn hình hiện ra y hệt như sau:"
// // HÓA ĐƠN THANH TOÁN - ID:#0002
// // Sản phẩm: MACBOOK PRO M3
// // Đơn giá: 30000000
// // Số lượng: 2
// // Tổng tiền (Gốc): 60000000
// // Giảm giá: 10%
// // THÀNH TIỀN: 54.000.000 VNĐ

// let tenSanPhamClean = tenSanPham.trim().toUpperCase();
// let giaGocClean = Number(giaGoc.replaceAll(",", "").replace("vnđ", "").replaceAll("Price:", "").trim());
// let soLuongClean = Number(soLuong.replaceAll("Sl:", "").replaceAll("máy", "").trim());
// let maGiamGiaClean = maGiamGia.replace("DISCOUNT CODE:", "").replace("% OFF", "").trim();
// // Tinh toan
// let tongTienGoc = giaGocClean * soLuongClean;
// // 100 - 10 = 90 => 90 / 100 = 0.9 => tongTienGoc * 0.9
// let thanhTien = tongTienGoc * (100 - Number(maGiamGiaClean)) / 100;
// // Thanh tien dung format
// let thanhTienFormatted = thanhTien.toLocaleString("vi-VN");

// console.log("HÓA ĐƠN THANH TOÁN - ID:#0002");
// console.log(`Sản phẩm: ${tenSanPhamClean}`);
// console.log(`Đơn giá: ${giaGocClean}`);
// console.log(`Số lượng: ${soLuongClean}`);
// console.log(`Tổng tiền (Gốc): ${tongTienGoc}`);
// console.log(`Giảm giá: ${maGiamGiaClean}%`);
// console.log(`THÀNH TIỀN: ${thanhTienFormatted} VNĐ`);

// Bài tập 3
// có 1 chuỗi slug = "Playwright basic first test"
// -> đầu ra là playright-basic-frist-test

let slug = " Playwright basic first test ";
let slugFormatted = slug.trim().toLowerCase().replaceAll(" ", "-");
console.log(slugFormatted);


// Ví dụ
let text = "   sale "
let textFormatted = text.trim().toUpperCase().includes("SALE");
//includes("SALE") sẽ trả về true nếu chuỗi đã được làm sạch và chuyển thành chữ hoa có chứa từ "SALE", ngược lại sẽ trả về false
console.log(textFormatted);

// Ví dụ 2
let amount = 9.5;
//->  "009.50"
let amountFormatted = amount.toFixed(2).padStart(6, "0");
// padStart(6, "0") có nghĩa là độ dài của chuỗi sau khi đã được làm tròn sẽ là 6, nếu thiếu thì thêm số 0 vào đầu chuỗi
//toFixed(2) có nghĩa là giữ lại 2 chữ số sau dấu thập phân, nếu thiếu thì tự động thêm số 0 vào cuối chuỗi
console.log(amountFormatted);


// ví dụ 3
let text 2 = "ASDFGHTM";
// cách đếm  01234567
// đếm ngược -8-7-6-5-4-3-2-1
// slice có thể nhận vào 1 tham số (star) ->> nếu ko có end,nó sẽ lấy đến hết chuỗi
// slice dùng 1 tham số, dùng số dương
// lấy GH
let result = text2.slice(1, -2);
console.log(result);


//VÍ DỤ 4 dùng slice
const finalPrice = "54000000";

let result =
    finalPrice.slice(0, 2) + "." +
    finalPrice.slice(2, 5) + "." +
    finalPrice.slice(5);

console.log(result);