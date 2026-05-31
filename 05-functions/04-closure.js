// // hình thái 1 : return ra 1 hàm khác - cổ điển
 
// function taoMayChao(ten){
//     function loiChao(){
//         console.log((` Xin Chao, ${ten}`));
        
//     }
//     return loiChao;
// }
// const chaoNeko = taoMayChao("Neko")
// chaoNeko();
// // taoMayChao("Neko")
// // + tao bien Neko 
// // + tao Ham loi chao 
// // + return loiChao ra ngoai 

// // chaoNeko()
// // loiChao van nho ten = Neko

// // hình thái 2 : callBackk chạy trễ sau đó - ko cần return
// // kiểu này hay gặp trong setTimeout, setInterval
// function demoHenGio(){
//     let message = "Tôi vẫn còn sống"

//     setTimeout(function(){
//         console.log(message);
//     }, 100);
// }
// demoHenGio

// // hình thái 3 : Dùng object có sẵn scope bên ngoài
// const testContext = {
//     env: 'staging',
//     retry: 0,
// };
// function taoLoggerKetQua(){
//     return function (testName){
//         console.log(
//             `${testName} - ${testContext.env} - retry ${testContext.retry}`
//         );  
//     };
// }
// const logResult = taoLoggerKetQua();
// logResult("Login");
// testContext.retry = 2;
// logResult("login");

// // vì sao đây vẫn là closure
// // gàm đc return nằm trong hàm cha 
// // dùng biến testContext từ bên ngoài
// // khi chạy nó vẫn truy cập đc testContext 
// // -> điểm lưu ý: close ko sao chép nguyên object -> nó giữ quyền truy cập tới biến trỏ tới object

// // Closure giải quyết vấn đề gì
// let soThuTu = 0;

// function taoIdTest(){
//     soThuTu++
//     return `USERT_TEST_${soThuTu}`;
// }
// console.log(taoIdTest());
// console.log(taoIdTest());

// soThuTu = 999;
// console.log(taoIdTest());

// //
// function mayTaoId() {
//   // khai báo biến đếm
//   let soThuTu = 0;

//   function tangId() {
//     soThuTu++;
//     return `USER_TEST_${soThuTu}`;
//   }

//   return tangId;
// }
// console.log(layIdMoi()); // "USER_TEST_1"
// console.log(layIdMoi()); // "USER_TEST_2"

// // khi mayTaoId chạu xong -> theo quy tắt ScriptProcessorNode, biến soThuTu sẽ chết. 
// // Nhưng !!! vì chúng ta đã tạo ra return tangId, và hàm tangId đang closure (bao đóng)
// // biến soThuTu vào balo ký ức. Do đó biến soThuTu bất tử và tiếp tục tăng lên mỗi lần
// // gọi layIdMoi()

// //Ứng dụng data factory
// function taoNhaMaySinhEmail(domain){
//     let dem = 0;
//     return function (){
//         dem++;
//         return `Tester_${dem}@${domain}`;
//     };
// }
// const sinhEmailStaging = taoNhaMaySinhEmail("staging.neko.vn");
// const sinhEmailProd = taoNhaMaySinhEmail("NEKO.COM");

// console.log(sinhEmailStaging());
// console.log(sinhEmailStaging());
// console.log(sinhEmailProd());
// console.log(sinhEmailProd());
//
// //Hình thái 4
// function taoBoDem() {
//   let count = 0;
//   return {
//     tang() {
//       count++;
//       console.log(`Count = ${count}`);
//     },
//     reset() {
//       count = 0;
//       console.log("reset Xong");
//     },
//   };
// }

// // Tạo một bộ đếm mới
// const boDem = taoBoDem();

// // Chạy thử các method
// boDem.tang();   // Count = 1
// boDem.tang();   // Count = 2
// boDem.reset();  // reset Xong
// boDem.tang();   // Count = 1

// bài tập
// viết 1 hàm taoBoDem(tenNut) trả về 1 object với 2 method
// - click() - tăng số lần click lên 1 và in ra "tên nút số click clicks"
// - reset() - đặt lại click = 0 và in ra "tên nút reset"

// ví dụ kết quả mong muốn
// const nutLogin = taoBoDem("Login Button");
// nutLogin.click() -> login button: 1 clicks
// nutLogin.click() -> login button: 2 clicks
// nutLogin.reset()
// nutLogin.click() -> login button: 1 clicks

function taoBoDem(tenNut) {
    let count = 0;

    return {
        click: function () {
            count++;
            console.log(`${tenNut}: ${count} clicks`);
        },
        reset: function () {
            count = 0;
            console.log(`${tenNut} reset`);
        }
    };
}

// Ví dụ sử dụng
const nutLogin = taoBoDem("Login Button");
nutLogin.click(); // Login Button: 1 clicks
nutLogin.click(); // Login Button: 2 clicks
nutLogin.reset(); // Login Button reset
nutLogin.click(); // Login Button: 1 clicks



