// ví dụ while vòng lặp
// yếu tố 1
let soLanClick = 1
//yếu tố 2
while (soLanClick <=3){
    //thực hiên hành động
    console.log(`Đang click lần thứ ${soLanClick}`);
    // Yếu tố 3
    soLanClick++;
}
console.log("Đã click xong 3 lần. thoát vòng lặp");

// // ví dụ 2

// let bungDoi = true;
// while (bungDoi === true) {
//     console.log("Đang ăn thịt nướng");
    
// }

// // ví dụ 3
// let miengThit = 5;
// while (miengThit >0){
//     console.log(`Đang ăn...Còn lại ${miengThit} miếng`);
//     miengThit--;
    
// }
// console.log("Đã ăn hết,no bụng");

//trong AT sẽ có cơ chế retry - thử lại tối đa N lần
// viết cpde tìm nút thanh toán, cứ 1sec tìm 1 lần,tìm tối đa 5 lần,nếu thấy thì dừng,nếu qá 5 lần thì báo lỗi

let maxRetry = 5 // số lần thửu tối đa
let currentRetry = 1 // lần thử hiện tại
let isFound = false // trạng thái tìm thấy nút

while (isFound === false && currentRetry <= maxRetry){
    console.log(`Đang tìm nút thanh toán trên màn hình....`);

    // giả lập tìm kiếm là chi tỉ lệ tìm kiếm <0.3
let toolGiaLap = Math.random();
let searchResult = Math.random() > 0.3
console.log(`Search result : ${toolGiaLap}`);


if (searchResult === true){
    isFound = true // tìm thấy rồi. đổi trạng thái đổi thoát vòng lặp
    console.log("Đã tìm thấy nút thanh toán. Bấm click ngay");
    
}else {
    console.log( "không thấy, chuẩn bị thử lại");
    currentRetry++; //tăng siis lần thử lên 1 bước nhảy
    
}
}
// xử lý kết quả
if (isFound === false){
    console.log("Failed, đã thử 5 lần nhưng ko tìm thấy nút");
    
}

//Bài tập nhỏ :
// có 1 hệ thống đăng nhập. -> rule là : hệ thống cho phép nhập sai MK tối đa 3 lần, nếu nhập đúng trước khi hết lượt
// -> hiển thị đăng nhập thành công. Nếu sai -> kháo tài khoản

// let matKhauDung = "1234";
// let maxLanThu = 3;

// yêu cầu :
// 1. dùng while để mô phỏng quá trình nhập mật khẩu (tối đa 3 lần)
// 2. ở mỗi lần thử, giả lập người dùng nhập mật khẩu bằng cách, 
// gán cứng giá trị cho biến matKhauNhap "0000", matKhauNhap = "9999" (dùng if else)
// nếu nhập đúng in ra "Đăng nhâp thành công"
// nếu nhập sai in ra "Sai mật khẩu"
// Check sau khi thoát vòng lập. kiểm tra nếu đã dùng hết 3 lần mà vẫn sai ->> in ra Tài khảon bị khoá

// ví dụ
// if (lanThu ===1){
//     matKhauNhap = "0000"
// } else if (lanThu ===2){
//     matKhauNhap = "9999"
// }
let matKhauDung = "1234";
let maxLanThu = 3;
let lanThu = 1;
let daDangNhap = false;

while (lanThu <= maxLanThu) {
    let matKhauNhap;

    // Giả lập user nhập mật khẩu
    if (lanThu === 1) {
        matKhauNhap = "0000";
    } else if (lanThu === 2) {
        matKhauNhap = "9999";
    } else {
        matKhauNhap = "1234";
    }

    // Kiểm tra mật khẩu
    if (matKhauNhap === matKhauDung) {
        console.log("Đăng nhập thành công");
        daDangNhap = true;
        break; // break hợp lệ vì nằm trong while
    } else {
        console.log("Sai mật khẩu");
    }

    lanThu++;
}

// Sau vòng lặp
if (!daDangNhap) {
    console.log("Tài Khoản bị khoá");
}