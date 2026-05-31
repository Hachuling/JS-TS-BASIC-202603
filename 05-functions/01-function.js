// // // ví dụ 1 :function :taiKhoan và matKhau là tham số (cái phễu chờ sẵn)
// // function dangNhap(taiKhoan, matKhau){
// //     console.log(`Đăng nhập user : ${taiKhoan}`);
// //     console.log(`Đăng nhập password : ${matKhau}`);
// //     console.log(`Click nút login`);    
// // }
// // console.log("TC01");

// // // Khởi động hàm và nhét nguyên liệu thật (đối số ) vào
// // dangNhap("adminNeko", "abc");
// // console.log("TC02");
// // dangNhap("adminNeko2", "abc02")

// // // Ví dụ 2 : return
// // function tinhTongTien(a, b){
// //     const result = a + b;
// //     console.log(result);
// //     return result
// // }
// // let tienThanhToan = tinhTongTien(100, 2);
// // console.log(tienThanhToan);

// // // trong function
// // // return results -> trả giá trị ra bên ngoài -> tienThanhToan

// // function laySoMayMan(){
// //     return 8;
// // }
// // // ví dụ 3
// // let ketQua = laySoMayMan();
// // function layTenHienThi(){
// //     return "neko";
// // }

// // // ví dụ 4 : boolean
// // let tenHienThiUi = layTenHienThi();
// // function laAdult(tuoi){
// //     return tuoi >= 18;
// // }
// // console.log(laAdult(20));
// // console.log(laAdult(6));

// // // ví dụ 5 
// // function demoReturn(){
// //     console.log("Bat Dau");
// //     return "Xong";
// //     console.log("Dong này sẽ ko chạy");
// // }
// //     console.log(demoReturn());
    
// // // bài tập ví dụ 1 :
// // //yêu cầu viết 1 hàm tên là cleanPrice(rawString). Hàm này nhận vào là 1 chuỗi giá tiền lấy từ UI
// // // ví dụ "  Giá: 25.000.000 VND  ". hàm phải tự động dọn dẹp và return về 1 số number nguyên
// // // ví dụ 25000000
// // // nếu đầu vào là falsy thì trả về 0 luôn cho an toàn

// // // test case
// // // sp1 = "  Giá: 25.000.000 VND  ";
// // // sp2 = "  250.000 VND";
// // // sp3 = "";
// // // output
// // // 15000000
// // // 250000
// // // 0

// // function cleanPrice(rawString) {
// //     // Nếu đầu vào là falsy (null, undefined, "", 0, false) thì trả về 0
// //     if (!rawString) {
// //         return 0;
// //     }

// //     // Loại bỏ khoảng trắng thừa ở đầu/cuối
// //     // Loại bỏ tất cả ký tự không phải số
// //     // /\D/g loại bỏ tất cả các ký tự đặt biệt chỉ chừa lại 0>9
// //     let cleaned = rawString.trim().replace(/\D/g, "");

// //     // Nếu sau khi loại bỏ mà rỗng thì trả về 0
// //     if (cleaned === "") {
// //         return 0;
// //     }

// //     // Chuyển thành số nguyên
// //     return Number(cleaned);
// // }

// // // Test case
// // let sp1 = "  Giá: 25.000.000 VND  ";
// // let sp2 = "  250.000 VND";
// // let sp3 = "";

// // console.log(cleanPrice(sp1)); // 25000000
// // console.log(cleanPrice(sp2)); // 250000
// // console.log(cleanPrice(sp3)); // 0

// // // Ví dụ Hoisting

// // xinChao();
// // // tạo hàm sau
// // function xinChao(){
// //     console.log("Hoisting");
    
// // }
// // // // VÍ DỤ : HOISTING FUNCTION DECLARATION
// // // let loginStatus = checkLoginStatus()
// // //     console.log(loginStatus);
    
// // // function checkLoginStatus(){
// // //     return true;
// // // }

// // // ví dụ 2
// // const checkLoginStatus = function (){
// //     return true;
// // };
// // const loginStatus = checkLoginStatus();
// // console.log(loginStatus);

// // // // ví dụ 3
// // // function tinh(a, b){
// // //     return a + b;
// // // }
// // // function tinh (a, b){
// // //     return a * b;
// // // }
// // // console.log(tinh(2, 3));

// // // ví dụ 4
// // const utils = {
// //     lamSach : function(text){
// //         return text.trim().toLowerCase();
        
// //     },
// // };
// // console.log(utils.lamSach("   HELLO  "));
// // // VÍ DỤ 5
// // const moiTruong = "staging";
// // const layUrl = moiTruong === "staging"
// //     ? function (){
// //         return "https://staging.neko.vn"
// //     }
// //     : function (){
// //         return "https://neko.vn";
// //     };

// //     console.log(layUrl());

//     // // Viết theo kiểu function expression (cũ)
//     // const tinhTongExpression = function (a,b){
//     //     return a+b;
//     // };
//     // // rút gọn
//     // const tinhTongSieuNgan = (a, b) => a + b;
    

//     // cách xử dụng thực tế
//     // câu hỏi là lúc nào dùng loại nào ???
//     // viết method bên trong object
//     // VÍ DỤ
//     const sanPham = {
//         ten: "iphone 17",
//         gia: 2000000,
    
//     // cách 1 : function expression kiểu cổ điển
//     hienThiExpression: function () {
//         console.log(`${this.ten} - ${this.gia} VNĐ`);
//     },
//     // cách 2 : để viết 1 hàm. method shorthand -> nên dùng
//     hienThiShorthan (){
//         console.log(`${this.ten} ${this.gia} VNĐ` );
//     },
//     // cách 3 : ko sử dụng arrow khi viết method trong object
//     hienThiArrow: () => {
//         console.log(`${this.ten} ${this.gia} VNĐ` );
        
//     },
//     };
//     sanPham.hienThiExpression();
//     sanPham.hienThiShorthan();
//     sanPham.hienThiArrow();

//     // METHOD ở trong object hay sử dụng trong các trường
//     // ví dụ 1 object có cả data lẫn hành vi. ví dụ 1 object tên cart có dữ liệu iterm và method getSumary() để mổ tả
//     const cart = {
//         item: 3,
//         getSumary() {
//             return `có ${this.item} sản phẩm`
//         },
//     };
//     console.log(cart.getSumary());

//     // object config : ví dụ object có cấu hình,timeout, baseurl -> có 1 method buildUrl( để ghép link hoàn chỉnh)
//     //object formatter có các method formartPrice, formatDate() -> object tiện ích
//     // ví dụ : 1 object cụ thể,viết nhanh dùng ngay -> method bên trong object là hợp lý
//     // nhưng nếu nhiều object cùng form như cart1, cart2, cart3 -> cùng CLASS dễ tổ chức hơn
    
//     // B. truyền hàm làm call back. -> callback là truyền 1 hàm vào chỗ khác dể nó được gọi sau
//     // -> arrow function là lựa chọn ưu tiên hàng đâu

//     const giaSanPham = [15000, 20000, 40000]; // giải theo 3 cách
//     // declaration 
//     function locGiaCao(gia){
//         return gia > 20000;
//     }
//     const ketQua1 = giaSanPham.filter(locGiaCao);
//     // expression
//     const ketQua2 = giaSanPham.filter(function (gia){
//         return gia > 20000 ;
//     })
//     //arrow
//     const ketQua3 = giaSanPham.filter((gia) => gia > 20000);

//     // sự thật : là arrow function hoàn toàn thay thế function expression ở rất nhiều code base
//     // cả 2 đều dùng const, vào ko có hoisting. nhưng arrow thfi ngắn hơn
//     // function expression chỉ xuất hiện ở 1 số trường hợp
//     // code cũ khi arrow chưa ra đời thì người ta dùng nhiều
//     // -> kết luận > code mới chỉ nhớ 2 loại : declaration và arrow

//     //nếu khai 2 hàm cùng tên,hàm khai báo sau sẽ ghi đè hàm trước

//     function guiThongBao(message, target){
//         if (typeof target === "undefined"){
//             console.log(`${message}`);
//              return;
//         }
//         if (typeof target === "number"){
//             console.log(`${message}, ${target}`);
//             return;
//         }
//         console.log(`targer ko hợp lệ`);
        
//     }
//     guiThongBao("deloyxong");
//     guiThongBao("deloyxong", 101);
//     // đây là phong cách viết 1 hàm nhiều cách gọi


//     //ví dụ 3 :
//     function timSo(arr) {
//         for (let i = 0; i < arr.length; i++){
//             if (arr[i] === 5){
//                 break;
//             }
//             console.log(arr[i]);
//         }
//         console.log("Đã xong");
        
//     }
//     // break ở đây chỉ dưng for,ko kết thúc function ngay
//     function timSo2(arr){
//         for (let i = 0; i < arr.length; i++){
//             if (arr[i] === 5){
//                 return;
//             }
//             console.log(arr[i]);
            
//         }
//         console.log("Đã xong");
//     }
//     // gặp 5 là kết thúc luôn cả hàm
//     timSo ([1, 2, 3, 4, 5, 6, 7]);
//     timSo2 ([1, 2, 3, 4, 5, 6, 7])

//     // ví dụ 4 :
//     function dangNhap(user, pass, moiTruong = "staging"){
//         console.log(`${moiTruong} Đăng nhập : ${user} - ${pass}`);
        
//     }
//     dangNhap("admin", "123456");
//     dangNhap("admin", "123456", "dev");

//     //Rest parameters
// function tongTien(...danhSachGia){
//     // danhsachgia là 1 mảng
//     let tong = 0;
//     for (const gia of danhSachGia){
//         tong += gia;
//     }
//     return tong;
// }
//     console.log(tongTien(100000));
//     console.log(tongTien(1000, 2000, 3000, 4000));
    
// // ví dụ 5
// function taoTestUser (ten, tuoi = 25, email, vaiTro = "Tester"){
//     console.log(`${ten}, ${tuoi}, ${email}, ${vaiTro}`);
// }
// taoTestUser("NEKO", "neko@gmail.com");
// taoTestUser("NEKO2", undefined, "neko2@gmail.com")
    
//     // option object cách 1
//     function taoUser(options) {
//         // bóc tách (destructuring) object ra từng biến riêng biệt
//         const {ten, tuoi = 25, email, vaiTro = "test"} = options;
//         console.log(`${ten}, ${tuoi}, ${email}, ${vaiTro}`);
//     }
//     // cách 2
//     function taoUser2 ({ten, tuoi = 25, email, vaiTro = "Tester"}) {
//         console.log(`${ten}, ${tuoi}, ${email}, ${vaiTro}`);
        
//     }

//     // gọi hàm
//     taoUser({
//         ten: "neko",
//         email: "neki@gm.com"
//     })
//      taoUser2({
//         ten: "neko",
//         tuoi: 100,
//         email: "neki@gm.com"
//     })

//     // Ví dụ 6A : 
//     const danhSach = ["admin", "123456", "staging"];
//     // const user = danhSach[0];
//     // const pass = danhSach[1];
//     // destruct // thay vì viết như trên
//     const [user, pass, moiTruong2] = ["admin", "123456", "staging"];
//     console.log(user);
//     console.log(pass);
//     console.log(moiTruong2);
//     // ví dụ 6B :
//     const [firstName,  , city] = ["neko", 25, "hanoi"];
//     console.log(firstName);
//     console.log(city);
//     //Ví dụ 6C
//     const [a, b, c = "n/a"] = ["hello", "world"];
//     // giá trị mặc định
//     console.log(c);

//     //object destruct
//     // =>> cú pháp gặp nhiều nhất -> bóc táhc thuộc tính object ra biến riêng biệt theo tên thuộc tính
//     // (ko theo thứ tự như array)

//     const respone = {status: 200, body} = {status: 200, body: "ok", headers: {}};
//     console.log(status);
//     console.log(body);

//     // đổi tên biến
//     const {status: statusCode, body: noiDung} = {
//         status: 200,
//         body: "ok",
//         headers: {},
//     };
//     console.log(statusCode);
//     console.log(noiDung);

//     // giá trị mặc định + đổi tên
//     const {ten, tuoi = 18, vaiTro: role = "viewer"} = {ten: "neko"};
//     console.log(ten);
//     console.log(tuoi);
//     console.log(role);
    


//    // Bài tập 1 : khi chạy AT nhận được 1 danh sách KQ như sau
//    const testRun = [testRun = [...], [...], [...], [...
//     [
//         "  login smoke  ",
//         {browser: "   chromium   ", env:  "   staging  "},
//         "   PASS  ",
//     ],

//     [
//         "  CHECKOUT PAYMENT  ",
//         {browser: "   firefox   ", env:  "   prod  "},
//         "   FAIL  ",
//     ],

//     [
//         "  search product  ",
//         {browser: "   webkit   ", env:  "   staging  "},
//         "   PASS  ",
//     ],

//     ["  ",{browser: "   chromium   ", env:  "   dev  "},"   PASS  "],
//    ]
    
//  viết 1 hàm taoBaoCaoTest(testRuns) để:
//  dùng destruct để bóc tách array : gợi ý : const [rawTestName, {browser, env}, rawStatus] = item
// tương ứng rawTestName, meta, status 
// RULE : 
// NẾU testName : rỗng thì tăng invalid và bỏ qua dòng đó
// Nếu status ko phải PASS hoặc FAIL thì tăng invalid và bỏ qua
// Nếu hợp lệ :
// tạo chuỗi dạng testName - browser - env (ví dụ login smoke - chromiun - staging)
// nếu PASS thì đưa vào mảng PASSED 
// FAILE THÌ đưa vào mảng FAILED 

// Kết quả mong đợi 
// Hàm cần trả về dữ liệu theo dạng : 
// {
//     totalValid: 3,
//     invalid: 1,
//     passed: [
//         "login smoke - chromiun - staging"
//     ],
//     failed: [
//         "checkout payment - firefox - prod"
//     ]
// } 

function taoBaoCaoTest(testRuns) {
    let passed = [];
    let failed = [];
    let invalid = 0;

    for (const item of testRuns) {
        // destructuring array
        const [rawTestName, { browser, env }, rawStatus] = item;

        // loại bỏ khoảng trắng thừa
        const testName = rawTestName.trim().toLowerCase();
        const cleanBrowser = browser.trim().toLowerCase();
        const cleanEnv = env.trim().toLowerCase();
        const status = rawStatus.trim().toUpperCase();

        // RULE 1: testName rỗng → invalid
        if (testName === "") {
            invalid++;
            continue;
        }

        // RULE 2: status không phải PASS/FAIL → invalid
        if (status !== "PASS" && status !== "FAIL") {
            invalid++;
            continue;
        }

        // Nếu hợp lệ → tạo chuỗi báo cáo
        const reportLine = `${testName} - ${cleanBrowser} - ${cleanEnv}`;

        if (status === "PASS") {
            passed.push(reportLine);
        } else if (status === "FAIL") {
            failed.push(reportLine);
        }
    }

    return {
        totalValid: passed.length + failed.length,
        invalid,
        passed,
        failed,
    };
}
// Test thử
const testRun = [
    ["  login smoke  ", { browser: "   chromium   ", env: "   staging  " }, "   PASS  "],
    ["  CHECKOUT PAYMENT  ", { browser: "   firefox   ", env: "   prod  " }, "   FAIL  "],
    ["  search product  ", { browser: "   webkit   ", env: "   staging  " }, "   PASS  "],
    ["  ", { browser: "   chromium   ", env: "   dev  " }, "   PASS  "],
];
console.log(taoBaoCaoTest(testRun));

// spread operator - sao chép và gộp mảng
const mangGoc = [1, 2, 3];
// clone mảng gốc -> dùng spread operator
const mangSaoChep = [...mangGoc];
mangSaoChep.push(9999);
console.log(mangGoc);
console.log(mangSaoChep);

// gộp 2 mảng lại > 1
const mang1 = ["A", "B"];
const mang2 = ["B", "C"];

const mangGop = [...mang1, ...mang2];
console.log(mangGop);

// [0,...4,5]
const mangMoi = [0, ...mangGoc, 4, 5];

/////////////////////
const configMacDinh = {
    baseUrl: 'staging.mika.vn',
    timeout: 30000,
    headless : true,
    retries: 2,
};
// ghi đè 2 files,và giữ nguyên phần còn lại
    const configProd = {
        ...configMacDinh,
    baseUrl: 'UPDATEstaging.mika.vn',
    retries: 0,
    };
    console.log(configProd);
    
// tiếp tục ghi đè
const configDebug = {...configMacDinh, headless: false };
console.log(configDebug);

// spread trong tham số hàm
const danhSachGia = [10000, 20000, 30000];
const giaMax = Math.max(...danhSachGia);
console.log(giaMax);

// bài tập 3 
// có dữ liệu như sau

// yếu cầu 
// viết 1 hàm taoCauHinhChayTest()
// dùng object spread để tạo configCuoi từ configMacDinh và config ghi đè
// dùng array spread để gộp tagsMacDinh và tagsThem thanh 1 mang mới
// sau đó xử lý mảng mới bằng cách là bỏ tag rỗng, đổi về lowerCase
// Làm sạch tenSuiteRaw
// nếu tenSuiteRaw rỗng thì dùng mặc định là "unknow-suite"
// tìm thời gian phản hồi lớn nhất dùng spread với Math.Max
// trả về object có dạng
//  {
//     suiteName : "Payment Flow",
//     config:{
//          baseUrl: 'staging.mika.vn', // địa chỉ mặc định đang trỏ tới môi trường staging
//          timeout: 30000,  // thời gian chờ tối đa là 30 giây
//          headless : true,   // chạy trình duyệt ở chế độ ko hiển thị giao diện
//          retries: 2,
//     }
//     tags: ['smoke',  'login', 'checkout', 'regression']
//     slowestRespone : 3400
//  }


const configMacDinhBaiTap = {
    baseUrl: 'staging.mika.vn',
    timeout: 30000,
    headless : true,
    retries: 2,
};
const configGhiDe = {
    timeout: 10000,
    headless: false,
};
const tagsMacDinh = [" smoke  ", "   login  "];
const tagsThem = ["   check out  ", "  smoke  ", "  regression  "];
const tocDoPhanHoi = [1200, 3400, 800, 1500];
const tenSuiteRaw = "   Payment  Flow  ";

// Giải
function taoCauHinhChayTest() {
    // 1. Dùng object spread để gộp config
    const configCuoi = { ...configMacDinhBaiTap, ...configGhiDe };

    // 2. Dùng array spread để gộp tags
    const allTags = [...tagsMacDinh, ...tagsThem]
        .map(tag => tag.trim().toLowerCase()) // bỏ khoảng trắng, đổi về lowerCase
        .filter(tag => tag !== "");           // bỏ tag rỗng
// 3. Làm sạch tên suite
    let suiteName = tenSuiteRaw.trim();
    if (suiteName === "") {
        suiteName = "unknow-suite";
    }

    // 4. Tìm thời gian phản hồi lớn nhất
    const slowestRespone = Math.max(...tocDoPhanHoi);

    // 5. Trả về object kết quả
    return {
        suiteName,
        config: configCuoi,
        tags: [...new Set(allTags)], // loại bỏ trùng lặp
        slowestRespone
    };
}

// Test thử
console.log(taoCauHinhChayTest());

// ví dụ 6
// CALL BACK
// Bước 1 : tạo sđt -> callback
function quayLaiAn(){
    console.log("Đã quay lại rồi !!!");
    
}
//Bước 2 : Nhân viên call back làm tham số
function choBanTrong(soDienThoaiCuaKhach){
    console.log("Đang dọn bàn...");
    // Bước 3 : xử lý xong -> lôi hàm ra và gọi để chạy
    // đây chính là lúc callBack đc gọi lại
    soDienThoaiCuaKhach();
}
//Bước 4 : Chạy
choBanTrong(quayLaiAn);
console.log(choBanTrong);


// // Call back
// function thongBaoKetQua(tenBaiTest, ketQua) {
//   console.log(`${tenBaiTest} - ${ketQua}`);
// }

// function chayTest(tenTest, callBack) {
//   console.log(`đang chạy ${tenTest}`);

//   // Giả lập: pass nếu test chứa "login", fail nếu không
//   const pass = tenTest.includes("login");
//   callBack(tenTest, pass ? "Chạy passed" : "chạy fail");
// }

// // Gọi thử
// chayTest("login thành công", thongBaoKetQua);
// chayTest("đăng kí thiếu email", thongBaoKetQua);

// // ví dụ 1 call back (cách viết cổ điển)
// function inThongBao(){
//     console.log("đã đợi xong");
    
// }
// setInterval(inThongBao, 5000);
// // ví dụ 2 call back viết bên trong hàm nhận
// setTimeout(function (){
//     console.log("đã đợi xong 2");
    
// }, 3000);

// // cách 3 -> dùng arrow function
// setTimeout(() => {
//     console.log("đã đợi xong 3");
    
// }, 3000);

// // Call back thưởng xảy ra ở các hàm xử lý array

// const giaSanPhamUI = [100000, 250000, 500000];
// const giaMoi = giaSanPhamUI.map((gia) => {
//     return gia *2;
// });
// console.log(giaMoi);


// ví dụ 4
const giaSanPhamUI = [100000, 250000, 500000];

function giaNhanDoi(value, index, array) {
  console.log("value", value);        // giá trị hiện tại trong mảng
  console.log("index", index);        // vị trí của phần tử trong mảng
  console.log("array", array);        // toàn bộ mảng gốc
  console.log("value x2", value * 2); // giá trị nhân đôi

  return value * 2; // trả về giá trị mới cho phần tử đó
}

const giaMoi = giaSanPhamUI.map(giaNhanDoi);
console.log(giaMoi);


// ví dụ 5 : 
const users = [
    { ho: "nguyen", ten: "neko" },
    { ho: "Tran", ten: "New" }
];

// 2. Sử dụng .map() để gộp Họ và Tên thành một mảng mới
const hoTen = users.map(u => `${u.ho} ${u.ten}`);

// 3. In kết quả ra màn hình console
console.log(hoTen);


// ví dụ filter
const sanPhamUI = [
    { ten: "Chuột", gia: 150000, tonKho: true },
    { ten: "Bàn phím", gia: 500000, tonKho: false },
    { ten: "Màn hình", gia: 3000000, tonKho: true },
    { ten: "Tai nghe", gia: 200000, tonKho: true },
];


//cách viết khi dùng for
// ví dụ 6 Tạo một mảng rỗng để chứa các sản phẩm còn hàng
const sanPhamConHangFor = [];

// Dùng vòng lặp for...of để duyệt qua từng sản phẩm
for (const sp of sanPhamUI) {
    if (sp.tonKho === true) { 
        sanPhamConHangFor.push(sp); // Thêm sản phẩm hợp lệ vào mảng mới
    }
}

console.log("Kết quả dùng vòng lặp FOR:", sanPhamConHangFor);

// cách viết khi dùng filter
// 2. Dùng .filter() để lọc các sản phẩm còn hàng (tonKho là true)
const sanPhamConHang = sanPhamUI.filter(sp => sp.tonKho === true);

// 3. In kết quả ra kiểm tra
console.log(sanPhamConHang);

// Định nghĩa hàm bằng const trước (Arrow function) => tìm sp dưới 200000
// dùng filter để lọc sản phẩm có giá < 200000
const spDuoi200k = sanPhamUI.filter(sp => sp.gia < 200000);

console.log(spDuoi200k);


// ví dụ dùng Find()
const users001 = [
  { id: 1, ten: "neko", role: "admin" },
  { id: 2, ten: "mew", role: "tester" },
  { id: 3, ten: "Cat", role: "tester" },
];

// dùng find để tìm phần tử có role = "admin"
const adminUser = users001.find(user => user.role === "admin");

console.log(adminUser);