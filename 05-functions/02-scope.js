let tenMoiTruong = "STAGING";
let baseUrl = "https://staging.neko.vn";

function chayTest() {
    // hàm này bên trong nhưng vẫn nhìn thấy biến GLOBAL ở bên ngoài
    console.log(`Đang chạy test trên ${tenMoiTruong}`);
    console.log(`URL: ${baseUrl}`);
}

function chayTestKhac() {
    console.log(`Hàm khác cũng thấy ${tenMoiTruong}`);
}
chayTest(); 
chayTestKhac();
////////
const user222 = {
    // property - thuộc tính bên trong object
    //js ko tự biến tên thành biến riêng trong scope hiện tại
    ten: "neko",
};
console.log(user222.ten);
