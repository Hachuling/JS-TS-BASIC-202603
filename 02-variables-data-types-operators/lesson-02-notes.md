1. cách khai báo biến :
cú pháp
 [từ khoá] [tên biến] = [giá trị]
 let
 Const : dùng khi biết giá trị không bao h thay đổi
2. Kiểu dữ liệu data type
- Nhóm kiểu dữ liệu nguyên thuỷ (primitive types)
string (chuỗi kí tự)
sẽ bao bọc qua dấu nháy đơn ('') hoặc nháy kép (")
hoặc có thể dùng dấu backtrick (``)
- Nếu chuỗi bình thường mà ko cần nhúng biến thì dùng "" hay '' đều đc
  Nếu chuỗi có dấu ' bên trong có "
  nếu chuỗi có dấu " bên trong thì dùng nháy kép
  nếu cần nhúng biến,dùng dấu backtrick
- Number (số)
ko phân biệt số nguyên 10 hay thập phân 3.14 =>> chỉ gọi chung là number
quy tắc đóng gói number : viết ko cần bao quanh bởi gì cả
số thập phân là dấu . ko phải dấu ,
- Boolean (đúng sai)- chỉ có 2 trạng thái 1 là true 2 là false
quy tắc đóng gói viết trực tiếp trua hoặc false ko cần "" ::
- Xử lý string
. length - dùng để đếm xem chuỗi có bn ký tự (tính cả dấu cách)
cú pháp : tenBien.length ( lưu ý ko có dấu ngoặc () vì đây là thuộc tính,ko phải method)
- trim() - làm gọn các khoảng cách 2 đầu của giá trị
ví dụ imput "    hm@gmail.com.  " =>> "hm@gmail.com"
cú pháp 
- toUpperCase() và toLowerCase(). - đổi chữ hoa - thường
cú pháp : tenBien.toUpperCase () vs...

- includes() tìm kiếm
kiểm tra xem 1 chuỗi có nằm trong chuỗi mẹ hay ko
ket quả = trả về true hay false
phân biệt HOA/thường , include so khớp chính xác từng ký tự bao gồm chữ hoa và thường ví dụ Error và error
có check cả khoảng trắng
- replace - xoa và sua loi
có đặt điểm là mặc định nó chỉ thay thê chỗ đầu tiên nó tìm thấy
cú pháp : tenBien.replace("cũ", "mới")
- replaceAll() thay đổi tất cả

- indexOf() - tìm vị trí
(index) tìm vị trí đầu tiên của 1 chuỗi con trong chuỗi mẹ,nếu ko thấy trả về -1
cú pháp : chuoime.indexof("chuoi con")
kết quả : trả về số ("vị trí bắt đầu tính từ 0")
- substring() - slice()
cat lấy 1 phần của chuỗi dựa trên vị trí bắt đầu và vị trí kết thúc
điểm quan trọng
strar : được tính vào
end : không đc tính vào
ví dụ maDon = "ORD-2026-00567"
substring(4,8) => 2026   vì JS lấy từ số 0
slice cắt tương tự nhưng có hỗ trợ số âm

muốn lấy đuôi chuỗi,đuôi file -> slice
cắt đơn giản từ trái qa phải -> cái nào cũng đc
nếu truyền vào nó ko có end nó sẽ lấy từ star đến hết chuỗi

SUMARY Nội Dung lại
1. Dữ liệu có bẩn ko : -> DÙNG trim(), replace(); replaceAll(), toLowerCase()
2. Mình có cần biết sự tồn tại hay ko -> dùng includes()
3. Mốc bắt đầu nằm ở đâu : indexOf()
4. Sau khi biết vị trí rồi,cắt ở đâu ,đoạn nào : Slice, subtring()
5. kqa cuối cùng có cần chuẩn hoá nữa ko : trim(), toLowerCase(), split()
công thức : Làm sạch -> tìm mốc -> cắt/tách -> chuẩn hoá -> kiểm tra


/////////////////
Bộ xử lý string
ép kiểu
để tính toán bắt buộc phải chuyển về Number
A. Number ()
có gắng biến toàn bộ chuỗi thành số. nếu chưỡi chứa dù chỉ 1 ký tự lạ -> báo lỗi NaN (Not a number)
B. ParseInt() ->> lọc số nguyên
đọc từ trái sang phải,gặp số thì lấy,gặp chữ thì bỏ qa,bỏ qa thập phân
C. ParseFloat() ->> giống ParseInt nhưng lọc số thập phân

1 số phương thức làm việc với Number
- toFixed() chốt số thập phân ()
giữ lại n số sau dấu phẩy

cú pháp : so.toFixed(so le muon lay) -> tự động làm tròn-> nhìn vào chữ số ngay sau vị trí muốn giữ
>=5 -> làm tròn lên
<=5 -> làm tròn xuống
thiếu thì số 0


D. Đối tượng toán học (Math object)
- làm tròn nguyên
Math.round() : làm tròn theo nguyên tắc toán học
Math.celi (): làm tròn lên trần nhà,luôn tăng ví dụ 4.1 > 5
Math.floor() : làm tròn xuống 4.9 > 4

- Tạo số ngẫu nhiên
Match.random() -> trả về 1 số lẻ từ 0 -> sát 1 (ví dụ 0,1123,, 0,9999999)

- Tạo số ngẫu nhiên từ min -> max
cú pháp : Math.floor(Math.random() * (max - min +1)) + min
ví dụ ta muốn random từ 50>55 (50 51 52 53 54 55)
phân tích
B1. Math.random () trả về luôn từ 0>0.99999999
B2. Max - min + 1   : 55 - 50 + 1 = 6 -> tính tổng số kết quả có thể có (50 51 52 53 54 54 = 6)
B3. Math.random() *6 => 0-> 5.99999 =>>> kéo giãn khoảng ra 6 đơn vị
B4. Math.floor () -> sẽ là 0 1 2 3 4 5 ->> làm tròn xuống ->> ra 6 số nguyên 0>5
B5. Min dịch chuyển lên vị trí min : 50 51 52 53,....

E. Min Max
F. padStar() , padEnd()
Ngày tháng : 01 02 thực ra là 1 2
Đồng hồ : 00:05

padStar là lấp đầy chỗ trống phía trước,hàm này dungf để chèn thêm ký tự vào đầu chưỡi cho đến khi chuỗi đó đạt đủ độ dài mong muốn
lưu ý padStar là phương thức của string, ko phải number,dùng thì ép kiểu số sang chuỗi trc
cú pháp : chuoi.padStart (do dai mong muon, ký tự chèn)
độ dài tổng bao gồm cả đệm,muốn độ dài là n,nếu thiếu thì bù ký tự chèn vào

padEnd : cũng là chèn vào mà chèn vào phía sau


//// Sumary kiến thức 
1. Đầu vào hiện tại là text hay number : nếu là text phải nghĩ tới ép kiểu
2. cần ép kiểu nghiêm khắc hay linh hoạt : Number , parseInt,ParseFloat
3. Sau khi thành số rồi =>> cần tính gì, cộng trừ nhân chia min max
4. Có làm tròn ko
5. Có cần hiển thị đẹp ko -> to fixed, padStar,padEnd

In ra màn hình (console.log)
1. cách 1 : nối chuỗi bằng dấu +
2. nối chuỗi bằng dấu phải
3. DÙng backtick hay gọi là tempalte literal


Method chaining là gì :
có 1 chuỗi slug = "Playwright basic first test"
-> đầu ra là playright-basic-frist-test
