// //1 ví dụ array
// let sanPham = ["AoThun", "AoSoMi", "MuLuoiTrai"];
// console.log(sanPham[1]);
// console.log(sanPham[2]);
// console.log(sanPham[0]);
// console.log(sanPham[10]);

// //2 VI DU DEM TRONG ARRAY
// let ketQuaTimKiem = ["iphone 13", "iphone 20"];
// console.log(ketQuaTimKiem.length);

// //3 ví dụ push trong array
// let danhSachLoi = [];
// // chay test...phat hien ra loi
// danhSachLoi.push("Nut dang nhap ko bam dc");
// danhSachLoi.push("Sai mau chu o footer")
// console.log(danhSachLoi);

// // 4. includes trong array =>> trạng thái thực tế nằm trong phần cho phép
// let cacTrangThaiChoChoPhep = ["Pending", "Approval", "Shipped"]
// let trangThaiThucTe = "Approval";
// if (cacTrangThaiChoChoPhep.includes(trangThaiThucTe)){
//     console.log("TEST PASS : TRANG THAI HIEN THU DUNG LOGIC");
    
// }else {
//     console.log("Test fail");
    
// }

// ví dụ .pop
let lichSuDuyetWeb = ["trang chủ", "sản phẩm", "giỏ hàng"];
let trangVuaThoat = lichSuDuyetWeb.pop();
console.log(lichSuDuyetWeb);
console.log(trangVuaThoat);
// ví dụ .shift
let hangChoHoTro = ["khách a", "khách b", "khách c"]
let uuTien = hangChoHoTro.shift();
console.log(uuTien);
console.log(hangChoHoTro);
// ví dụ .unshift
let khachVipS2 = ["KHACH VIP 1" , "KHACH VIP 2"]
khachVipS2.unshift("Khach VIP S000")
console.log(khachVipS2);

// ví dụ join()
let tags = ["automation", "playwright", "javascript"]
let tagString = tags.join(", ") // nối dấu phẩy và cách
console.log(tagString);

// ví dụ indexOf()
let danhSachMenu = ["Home", "About", "Service"];
console.log(danhSachMenu.indexOf("About"));

// bài tập 1
let gioHang = ["bàn phím cơ", "chuột gaming", "màn hình 27 inch", "tai nghe bluetooth"];
//1 in ra tổng số sản phẩm
console.log(gioHang.length);
// 2. in ra sản phẩm đầu tiên
console.log(gioHang[0]);
//3. in ra sản phẩm cuối cùng
console.log(gioHang[3]);
//4. thêm 1 cái lót chuột vào cuối giỏ hàng
gioHang.push("lót chuột");
console.log(gioHang);

