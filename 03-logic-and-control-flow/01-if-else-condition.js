// let password = "123456";
// if(password.length >= 6) {
//     console.log("Password is strong");
// } else {
//     console.log("Password is weak");
// }

// // Cách viết 1
// let age = 20;
// let hasTikcet = false;
// if(age >=18 && hasTikcet === true) {
//     console.log("You can enter the concert");
// } else {
//     console.log("You cannot enter the concert");
// }

// // viết tách ra thành 1 biến
// let age = 21;
// let hasTikcet = false;
// let canEnterConcert = age >=18 && hasTikcet === true;
// if(canEnterConcert) {
//     console.log("You can enter the concert");
// } 
// if(age >=18){
//     console.log("Đủ tuổi");
// }
// else {
//     console.log("You cannot enter the concert");
// }

// // Ứng dụng ví dụ trong AT
// // Dữ liệu từ UI
// let successMessage = "Login successful";
// if(successMessage === "Login successful") {
//     console.log("Hiển thị thông báo đăng nhập thành công");
// } else {
//     console.log("Hiển thị thông báo đăng nhập thất bại");
// }

// let score = 95;
// if(score >=50) {
//     console.log(Đậu);
// } else if (score >= 90) {
//     console.log("Xuất sắc");
// }
// // Ứng dụng trong AT
// let statusCode = 404;
// if(statusCode === 200){
//     console.log("APT hoạt động OK");
    
// } else if (statusCode === 404) {
//     console.log("Không tìm thấy trang");
// } else if (statusCode === 400) {
//     console.log("Yêu cầu không hợp lệ");
// } else {
//     //else cuối cùng để xử lý các trường hợp còn lại
//     console.log("Lỗi không xác định");
// }

// // Bài tập nhỏ 
// let loginStatus = "locked";
// // 1. nếu logicStatus === "success" => Hiển thị thông báo đăng nhập thành công
// // 2. nếu logicStatus === "locked" => Hiển thị thông báo tài khoản bị khóa
// // 3. các th còn lại -> in "Test failed : login thất bại"
// if(loginStatus === "success"){
//     console.log("Test pass : Login thành công");
// } else if(loginStatus === "locked") {
//     console.log("Tài khoản bị khoá");
// }else {    console.log("Test failed : login thất bại");
// }

// // ví dụ mình sẽ trả kết quả result dựa trên score2
// let score2 = 95;
// let result;
// if(score2 >= 90) {
//     result = "Xuất sắc";
// } else if(score2 >= 50) {
//     result = "Đậu";
// } else {
//     result = "Rớt";
// }
// console.log(result);

// // // Cách viết tắt bằng ? syntax
// let result = score2 >=9 ? "Xuất sắc" : score2 >= 50 ? "Đậu" : "Rớt";
// // nếu score2 >= 90 thì trả về "Xuất sắc", nếu không thì tiếp tục kiểm tra điều kiện score2 >= 50, nếu đúng thì trả về "Đậu", nếu không thì trả về "Rớt"
// console.log(result);


// //Ví dụ về ? syntax
// //cách bth
// let diem = 8;
// // let trangThai;
// // if(diem >=5){
// //     console.log("PASS");
    
// // }else {    console.log("FAIL");
// // }

// // cách dùng ? và : syntax
// let trangThai = diem >=5 ? "PASS" : "FAIL";
// //cách viết tắt của if else, nếu điều kiện ở trước dấu ? đúng thì trả về giá trị sau dấu ? còn nếu sai thì trả về giá trị sau dấu :
// console.log(trangThai);

// 

// // bài tập 
// let faiedTest = 2;
// let suiteStatus =
//  failedTest === 0 ? "PASS" : faiedTest <= 2 ? "WARNING" : "FAIL";
//  // yêu cầu -> viết lại code trên bằng if else

//     if (faiedTest === 0) {
//         suiteStatus = "PASS";
//     } else if (failedTest <=2) {
//         suiteStatus = "WARNING";
//     } else {
//         suiteStatus = "FAIL";
//     }   
// console.log(suiteStatus);

// //ví dụ 
// let age3 = 18;
// if(age3){
//     console.log("Điều kiện đúng");
    
// }
// console.log(typeof age3);

// // ví dụ Truthy vs Falsy
// if ("0") {
//     console.log("Có chạy vào đây ko với string 0");
    
// }
// if (0){
//     console.log("có chạy vào đây ko");
    
// }
// // ví dụ truthy và falsy
// let userName = "    ";
// if (userName){
//     console.log("đã nhập username");
    
// }if (userName.trim()){
//     console.log("đã nhập");
    
// }else {
//     console.log("username rỗng");
    
// }

// 

// bài tập ví dụ truthy và falsy
let rawUserName = "    ";
//mình cần check xem rawUserName có hợp lệ hay ko,nếu rỗng là ko hợp lệ,và ngược lại
// viết câu điều kiện để check xem
if (rawUserName.trim()){
    console.log("hợp lệ");
    
}else{
    console.log("ko hợp lệ");
    
}

// ví dụ switch case 
let role = "admin";
switch (role){
    case "admin":
        console.log(" cấp quyền truy cập vào toàn bộ hệ thống");
        break;
        case "editor":
            console.log("cấp quyền chỉnh sửa");
            break

        default:
            console.log("lỗi ko hợp lệ");
        
}

// ví dụ về Switch case 2
let httpStatus = 404;
switch(httpStatus){
    case 200:
        console.log("OK");
        break;
    case 301:
        console.log("Redirect");
        break;
    default :
        console.log("unknow status");
        
}
///////
let isVip = true;
 
switch(isVip) {
    case true:
        console.log("Khách Vip");
        break
    case false:
        console.log("Khách normal");
        break;
}
/////// ví dụ về gom nhóm 
let browerName = "firefox"
switch (browerName){
    case "chrome":
    case "edge":
        // gom nhóm
        console.log("Khởi động driver");
    break;
        
}
