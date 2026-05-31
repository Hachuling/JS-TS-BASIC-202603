1. vòng lập While
dịch ra trong tiếng việt là (trong khi...)
Logic sẽ là : trong khi (bụng còn đói) {đi lấy thêm thức ăn}

cú pháp : có 3 yếu tố cốt lõi

// biến khởi tạo -> khai báo trước khi vào vòng lặp
let bienDem = gia_tri_ban_dau

while (điều kiện lặp (nằm trong ngoặc tròn)){
    // khối lệnh thực thi
    thuchienhanhdong()

    //bước nhảy cậo nhập biến đếm
    capnhatbiendem
}

yếu tố 1 : biến khởi tạo. ->> đây là vạch xuất phát
ví dụ : let soLanClick = 1 (bắt đầu click từ lần đầu tiên)
yếu tố 2 : điều kiện lặp ()

đây là người gác cổng -> đánh giá nếu truly -> code bên trong đc chạy, nếu falsy -> kết thúc
ví dụ (soLanClick <=3){
    ....
}

yếu tố 3 : bước nhảy
-> cửa thoát hiểm ; bắt buộc phải nằm bên trong dấu ngoặc nhọn
-> nhiệm vụ là thay đổi biến khởi tạo -> để đến 1 lúc nào đó (yếu tố 2) trở thành false từ đó vòng lập ngừng lại

- ví dụ : soLanClick++

Quy tắc vàng : Dùng while khi bạn không biết số lần lập,chỉ biết điều kiện dừng
while(chưa buồn ngủ){
    thì lướt video tiếp
}


2. Mảng (Array)
bản chất : let ten = "Hoang"
- hiểu bản chất array giống như là 1 cái tủ nhiều ngăn kéo
- chỉ có 1 cái tên (tên chiếc tủ - giống tên biến)
có thể chứ vô số món đồ bên trong (mỗi ngắn kéo là 1 món)
các món đồ đc đặt cạnh nhau,có thứ tự
cú pháp : dùng dấu ngoặc vuông []
các món đồ đc đặt trong dấu ngoặc vuông và cách nhau bởi dấu phẩy
ví dụ
let danhSachUser =["admin" , "test_01", ""user_vip]
// array chứ toàn number
let danhSachGia = [1000, 2000, 3000]

// hoặc cái tủ rỗng
let danhSachLoi = [] -> này là truthy

lưu ý " trong nhiều ngôn ngữ khác,array chỉ đựng 1 loại dữ liệu, nhưng js có thể chứ tạp nham lại dữ liệu
let thapCam = ["Neko", 30, true null] ->> tuy nhiên nghiêm cấm sử dụng
cố gắng giữ cho dữ liệu đồng nhất để dễ xử lý

cú pháp để lấy phần tử
tenBien [viTri] index bắt đầu = 0
let sanPham = ["aoThun", "quanJean"]
console.log(sanPham[1])
console.log(sanPham[10]) =>> in ra undefine

bộ đồ nghề xử lý
A. length đếm số lượng phần tử
tenMang.lenght() -> trả ra number là tổng số phần tử trong mảng

B. push() nhét đồ vào cuối mảng
tenMang.push(giaTri) -> đầu ra : số lượng phẩn tử mới của mảng sau khi thêm
tác dụng phụ -> mảng gốc bị thay đổi

3. includes - kiểm tra phân tử có tồn tại ko
tenMang.includes(giaTri)

4. .POP() RÚT RA PHẦN TỬ CUỐI CÙNG RA NGOÀI 
 ĐẦU RA phần tử cuối cùng bị rút ra
 tác dụng phụ : mảng góc bị thay đổi

 5. .shift() - rút phần từ đầu ra ngoài
 6. .unshift - thêm phần tử vào đầu mãng

 7. join () - gộp tất cả phần tử thành 1 chuỗi
 cú pháp : tenMang.join(ký tự nối)

 8. indexOf() - trả ra index nếu tìm thấy, -1 nếu ko có


 // 
 1. Object là 1 cái tủ có dán nhãn =>> khi mình muốn lấy 1 cái ngăn kéo -> thì lấy qa tên ngắn kéo
 Quy tắc vàng : dùng array khi bạn có 1 danh sach nhiều thứ giống nhau (danh sach user, giá...)
 dùng object khi cần 1 mô tả chi tiết 1 thứ duy nhất (1 user, 1 sản phẩm, 1 cấu hình test)

 cú pháp để tạo 1 object -> ta dùng dấu ngoặc nhọn {} bên trong là các cặp KEY_VALUE (Paris),
 ngăn cách bởi dấu phẩy

 json ()
 khoá Key : cái tên thuộc tính (cái nhãn dán trên ngăn kéo)
 giá trị value : đồ vật nằm trong ngắn kéo (có thể là string,number,array,boolean, hay là 1 function)
 let userTest = {
    hoTen : "Neko Nguyen",
    tuoi : 30,
    isVip : true,
    asscess : ["read", "write"]
 }
 quy tắt đặt tên KEY
 KEY trong OBJECT tuân theo quy tắt đặt tên
 khi không cần dấu nháy "" (90% là các trường hợp)
 nếu key là tên hợp lệ theo quy tắt biến -> thì ta bỏ dấu nhát kép
 nếu key có chứa dấu cách,dấu gạch ngang-> phải bọc lại trong nháy kép

 cách trích xuất dữ liệu :
 .lây theo 2 kiểu chính
 A. dùng dấu chấm - cách dùng 90%
 tênobject.key -> khi key ko chứa dấu nháy kép
 B. Dùng dấu ngoặc vuông[]
 dùng cho trường hợp còn lại khi dấu nháy kép
 tênobject["tênkey"
 
2. thêm sửa xoá CRUD trong object

3. Các phương thức của object
A. object.key() ->> gom tất cả key thành 1 mãng
B. object.value() ->> gom tất cả gúa trị thành 1 mảng
C. object.entries () ->> gom các nhãn lẫn giá trị
d. Object.hasOwn( - kiểm tra key có phải của chính nó ko)
cú pháp : Object.hasOwn(tenObject, "tenKey")

4. Array of Object
Cấu trúc này đc bao bên ngoài ngoặc vuông mảng [], bên trong chứ object {}

5. Vòng lập for (quan trọng)
lập lại có cấu trúc
A. vòng lặp for cổ điểnm,giống như cụ tổ,mạnh mẽ nhất,xuất hiện ở hầu hết mọi ngôn ngữ lập trình
cú pháp : 
for ([1. khởi tạo]; [2. điều kiện dừng]; [3. bước nhảy]){
    khối lệnh bên trong
}
[1] khởi tạom tạo biến đếm,chỉ chạy đúng 1 lần duy nhất
[2] điều kiện dừng : kiểm tra trước mỗi vòng, true -> chạy tiếp, false -> dừng
[3] bước nhảy : cập nhật biến đếm sau mỗi vòng. Thường là i++,i--,
 ba phần cách nhau bởi dấu chấm phảy; (ko phải dấu ,)



 B. Vòng lặp for...of (dành cho array)
 Cú pháp 
 for (let phanTu of danhSach){
    phanTu tự động nhận giá trị của từng phẩn tử trong danh sach
 }
 danhSach : 1 array (hoặc 1 string) mà muốn duyệt qua
 phanTu : biến tạm, tự động nhận giá trị của từng phần tử trong mỗi vòng lặp

of : từ khoá

C. for...in (dành riêng cho Object)
nó sẽ duyển thẳng qa từng tên thuộc tính (key) mà ko cần biến hình trước
for (let key in tenObject){
}
tenObject : object mà đang muốn duyệt qa
key : biến tạm, tự động nhận tên thuộc tính (key), trong mỗi vòng lặp
in : từ khoá
KO Dùng cho array

Break và countinue - 
khi chạy vòng lặp - . đôi khi mình muốn can thiệp ngay giữa chừng
-> thầy thấy rồi, mà ko cần tìm nữa - > dừng ngay !break
-> cái này ko quan tâm,bỏ qa đi -> nhảy sang vòng lặp tiếp theo (contriue)
được dùng trong
for cổ điển, while, for...of,...for in
(for each -> ko dùng đc)
syntax
 break
 for(...){
    if(điều kiện){
        break// nhảy ra ngoài vòng lặp,chạy code phía dưới
    }
 }
với break
thoát khỏi vòng lặp
nên code ở dưới break trong lần đó ko chạy
các lần sau cũng ko chạy luôn


 // 
 for (...){
    if(điều kiện){
        contrinue ///
    }
    // bỏ qa dòng code ở đây,sẽ ko đc chạy
 }
 với countrie 
 ko thoát vòng lập
 chỉ bỏ qua phần code phía dưới trong lần lặp hiện tại
 rồi nhảy sang lần lặp tiếp theo
 Nói ngắn gọn: continue giống như “skip” — bỏ qua lần lặp hiện tại nếu điều kiện đúng, còn break thì dừng hẳn vòng lặp.