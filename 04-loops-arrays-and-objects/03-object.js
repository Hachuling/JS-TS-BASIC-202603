// // ví dụ json
// let userTest = {
//     hoTen : "Neko Nguyen",
//     tuoi : 30,
//     isVip : true,
//     asscess : ["read", "write"]
// }
// console.log(userTest);
// console.log(userTest.asscess);


// // ví dụ json
// let apiData = {
//     "first-name" : "neko",
//     "content-type" : "text/html",
//     "so dien thoai" : "01234566"
// }
// console.log(apiData);
// console.log(apiData["first-name"]);

// Trường hợp rất hay dùng trong AT : khi key đc lưu trong 1 biếnk hác
// (dynamic key)
let userTest2 = {
    hoTen : "Neko Nguyen",
    email : "neko@gmail.com",
}
let thongTinCanLay = "email";
console.log(userTest2[thongTinCanLay]); // dùng []

// ví dụ CRUD Object
// trong object dùng dấu `` ko in ra đc
let config = {browser : "Chrome", timeout : 5000};
console.log("Ban đầu", config);

//TH : Sửa dữ liệu
config.timeout = 10000;
console.log("Sau khi sửa timeout", config);

// TH : thêm dữ liệu (gọi tên key chưa tồn tại + giá trị)
config.isHeadless = true;
console.log("Sau khi thêm isHeadless", config);

// TH : xoá dữ liệu (dùng từ khoá delete)
delete config.browser
console.log("Sau Khi Xoá", config);

const user3 = {ten : "neko"};
//vẫn thêm sửa xoá đc ruột bên trong, const chỉ cấm bạn gán lại cả object bằng dấu bằng

user3.ten = "meo";
console.log(user3);

//1. ví dụ gom tất cả key thành 1 mảng : object.key()
let spTiki = {id : "SP01", ten : "bàn phím", gia : 5000 };
let danhSachKey = Object.keys(spTiki);
console.log(danhSachKey);
console.log(danhSachKey.includes("gia"));

//2. ví dụ object.value() gom tất cả gúa trị thành 1 mảng
let danhSachValue = Object.values(spTiki);
console.log(danhSachValue);
console.log(danhSachValue.includes("bàn phím"));
//3. ví dụ object.entries () ->> gom các nhãn lẫn giá trị
let danhSachCap = Object.entries(spTiki);
console.log(danhSachCap);
// {id : "SP01", ten : "bàn phím", gia : 5000 };
console.log(danhSachCap[0]);  // số 0 là vị trí của ID SP01
//4.  ví dụ  Object.hasOwn( - kiểm tra key có phải của chính nó ko)
console.log(Object.hasOwn(spTiki, "id2"));   // ko có id2


// Bài tập 
let apiResponse = {
    userId : 9999,
    userNam : "neko_auto",
    role : "admin",
    isAcive : "yes",
};

// Dùng Object.keys để đếm xem API trả về bao nhiêu trường
let keys = Object.keys(apiResponse);  // Đếm số lượng trường
console.log("Số trường API trả về:", keys.length);

// dùng object.hasOwn() để kiểm tra 3 trường require "userID", "email", "role"
console.log(`có userId,  ${Object.hasOwn(apiResponse, "userId")}`);
console.log(`có email,   ${Object.hasOwn(apiResponse, "email")}`);
console.log(`có role,    ${Object.hasOwn(apiResponse, "role")}`);

// kiểm tra xem giá trị isActive có đúng kiểu bôlean không (dùng typeOf), nếu sai kiểu,in ra cảnh báo
if (typeof apiResponse.isAcive !== "boolean"){
     console.log("Cảnh báo: isActive không phải kiểu boolean!");
}else{
     console.log("isActive đúng kiểu boolean");
}
// dùng object.value + includes để kiểm tra xem có giá trị nào là "admin"

let listValue = Object.values(apiResponse).includes("admin");
console.log(listValue);

// ví dụ Array of Object
let danhSachUser = [
    {id: 2, ten: "Nam", role: "user"},
    {id: 3, ten: "Nam2", role: "user2"},
]
danhSachUser[0]

