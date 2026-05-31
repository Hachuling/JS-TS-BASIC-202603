//1. ví dụ vòng lập for

for(let i = 1;i<=5; i++){
    console.log(`Đang chạy vòng thứ ${i}`);
    
}
//2. ví dụ vòng lập for
let soLuongAccount = 3;
for (let i = 1 ; i<= soLuongAccount ; i++){
    let emailTest = `nguoiDung_${i}@gmail.com`;
    console.log(`Đã tạo tài khoản ${emailTest}`);
}

// 3. ví dụ duyệt array bằng index
let sanPham2 = ["Quần đùi", "Áo cộc", "váy"];
for (let i = 0 ; i < sanPham2.length; i++) {
    console.log(`Sản phẩm #${i +1} : ${sanPham2[i]}`);
    
}

// Duyệt object
let config2 = {
    browser : "Firefox",
    timeout : 2000,
    healess : true,
};
// object ko dùng đc for cổ điển
let keys = Object.keys(config2);
// ["browser", "timeout" , "headless"]
for (let i = 0; i < keys.length; i++) {
    let key = keys[1];
    let value = keys[i];
    console.log(`${key}: ${value}`);
}
// // =>>> giải thích code (trace)
// 1. Tạo object confi2 với 3 thuộc tính :
//     browser = "Firefox",
//     timeout = 2000,
//     healess = true
// 2. gọi object.key(config2) để lấy mảng tên thuộc tính :
//  keys = ["browser", "timeout", "headless"]

//  3. Vòng lặp for bắt đầu với i = 0, điều kiện i < key.length(3). 
//  - lần 1 : i = 0
//    key = "browser"
//    value = config2["browser"] = "Firefox"
//    In ra : browser: Firefox
//  - Lần 2 : i = 1
//     key = "timeout"
//     value = config2["timeout"] = 2000
//     In ra : timeout : 2000
//  - Lần 3 : i = 2
//     key = "headless"
//     value = config2["headless"] = true
//     In ra : headless : true
// 4. Sau lần lập cuối, i tăng thành 3.
//  Điều kiện 3<3 là sai nên vòng lặp dừng

// những lỗi kinh điển hay gặp
let arr = ["A", "B", "C"]; arr = ["A", "B", "C"]
// IN ra console log 3 phần tử trong mảng
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
    
}

// bài tập : mình muốn tạo nhanh 5 mã đơn hàng để test màn hình quản lý đơn hàng
// dữ liệu đầu vào

let soLuongDon = 5;
// yêu cầu 
//1. dùng for cổ điển lặp từ 1>5
// mỗi vòng tạo biến maDonHang theo mẫu ORDER-1, ORDER-2,...
// in từng mã ra đơn hàng ra màn hình

// for (let i = 0; i < Number.soLuongDon; i++){
//     console.log(`ORDER-${soLuongDon[i]}`);   // tự làm sai rồi
    
// // }
// for (let i = 1; i <= soLuongDon; i++) {
//     let maDonHang = `ORDER-${i}`;
//     console.log(maDonHang);
// }
// // cách khác 
// for (let i = 1; i <= soLuongDon; i++) {
//     console.log(`ORDER-${i}`);
    
// }

//// 1. ví dụ Vòng lặp for...of 
let fruits = ["Táo", "Cam", "Ổi"]
// viết bằng vòng lặp for cổ điển
for (let i = 0; i < fruits.length; i++){
    console.log(fruits[i]);   
}
// viết bằng for...of
for (let traiCay of fruits){
    console.log(traiCay);
    
}

// 2. các cách dùng thường gặp
// duyệt array đơn giản
// duyệt string
let matKhau = "mika@123";
for (let kyTu of matKhau){
    console.log(`Ký tự: ${kyTu}`);
}

//Duyệt array of object
let danhSachUser = [
    {ten : "Mika", role : "admin"},
    {ten : "Mika1", role : "guest"},
    {ten : "Mika2", role : "user"},
];
for (let user of danhSachUser){
    console.log(`${user.ten} - Quyền ${user.role}`);
}

//3. Ví dụ về for...of + object.entries
let config = { browser : "chrome", timeout : 5000};
console.log(Object.entries(config));   // lấy ra cặp [browser : "chrome"] , [timeout : 5000]
for (let cap of Object.entries(config)){
    console.log(`${cap[0]} - ${cap[1]}`);
}

// Bài tập for of
let danhSachUrl = ["/login" , "/dashboard" , "/profile"];
// dùng for...of mỗi vòng lặp lấy ra 1 url và in ra câu "Đang kiểm tra : url"
for (let url of danhSachUrl){
    console.log(`Đang kiểm tra : ${url}`);
    
}

// 4. Ví dụ for...in
for (let key in config){
    console.log(`${key} - ${config[key]}`);
    
}

// Sumary
// Dùng vòng lặp nào cho array và Object
// while : không biết trước số lần lặp -> lặp đến khi điều kiện sai 
// for cổ điển : biết chính xác số lần lặp -> kiểm soát tuyệt đối biến đếm
// có array, chỉ cần giá trị -> for...of 
// duyệt Object... -> dùng for ò + biến hình hoặc for in 

// Bài tập
let products = [
{ten : "iphone", gia: 200000 },
{ten : "airpods", gia: 300000 },
{ten : "macbook", gia: 10000 },
];
// yêu cầu sử dụng for...of + for...in để in ra tên và giá của products
// mỗi lần lặp cần có dấu --- phân cách giữa các sản phẩm đầu ra
// ten: iphone
// gia: 200000
// ---
// ten: airpods
// gia: 300000
// ---
for (let product of products) {
  for (let key in product) {
    console.log(key + ": " + product[key]);
  }
  console.log("---");
}
// ví dụ break
// từ 1-> 100 tìm số chia hết cho 7 đầu tiên
for (let i = 1; i<=100 ; i++){
    if (i % 7 ===0){
        console.log(`Tìm thấy ${i}`);
        break;
        
    }
}

// Bài tập : tìm sảm phẩm hết hàng đầu tiên
let sanPham = [
{ten : "iphone", conHang: true },
{ten : "airpods", conHang: false },
{ten : "macbook", conHang: false },
];
for (let sp of sanPham){
    if (sp.conHang === false){
        console.log(`Sản phẩm đầu tiên hết hàng là : ${sp.ten}`);
    break;        // tìm đc thì dừng luôn
    }
}
// cách 2 dùng dấu ! phủ định
for (let sp1 of sanPham){
    if(!sp1.conHang){
        console.log(`Sản phẩm hết hàng đầu tiên là : ${sp1.ten}`);
        break;
        
    }
}
// in ra sản phầm còn hàng
for (let sp3 of sanPham){
    if (sp3.conHang === false){
        continue;   
    }
        console.log(`Sản phẩm còn hàng là : ${sp3.ten}`);
}

// ví dụ về countrie : Nói ngắn gọn: continue giống như “skip” — 
// bỏ qua lần lặp hiện tại nếu điều kiện đúng, còn break thì dừng hẳn vòng lặp.
for (let i =1; i<=10 ; i++){
    if (i%2 ===0){
        continue;
    } 
    console.log(`Số lẻ ${i}`);
    
}

//Bài tập 5 :
// ví dụ đang test trang spTiki,lấy được danh sách giá 6 sản phẩm. Yêu cầu
// lọc ra những sản phẩm có giá lớn hơn 100k và đếm xem có bao nhiêu sản phẩm là sp Vip 
// tạo 1 array rỗng danhSachVip
// nếu giá > 100000 thì ta cho sản phẩm vào danh sách Vip
// và làm tiếp yêu cầu đề bài,là in ra danh sách vip và số lượng
let danhSachGia = [5000, 120000, 80000, 30000, 25000, 50000];
// tạo array rỗng để chứa sản phẩm Vip
let danhSachVip = [];

// duyệt qua từng giá sản phẩm
for (let gia of danhSachGia) {
    if (gia > 100000) {
        // nếu giá > 100000 thì thêm vào danh sách Vip
        //Nếu gia > 100000 thì dùng push() để thêm vào danhSachVip.
        danhSachVip.push(gia);
    }
}

// in ra danh sách Vip
console.log("Danh sách sản phẩm Vip:", danhSachVip);

// in ra số lượng sản phẩm Vip
console.log("Số lượng sản phẩm Vip:", danhSachVip.length);