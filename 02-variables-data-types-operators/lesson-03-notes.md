Toán tử (Operatoer)
- phép cộng +
phép nguy hiểm nhất,vì có tính chất lưỡng cực
nếu cả 2 là số : nó làm toán 10+5 = 15
nếu 1 trong 2 là chuỗi : =>> nó là là 10+5 = 105

- phép trừ - 
JS luôn có gắng ép kiểu chuỗi thành số khi gặp dấu trừ
- phép nhân,tương tự dấu -
- phép chia lấy dư %
-> trả về phần dư của phép chua
-> 10 % 3 = 1 (dư 1)
-> dủng để check chẳn hay lẻ
- Toán tử gán
dùng dấu bằng,quy tắc phải sang trái
let diemSo = 10

diemSo = diem so + 5
// b1 : tinhs ben phai truoc (10+5 = 15)
// b2 : gan 15 nguoc lai vao hop diem so

- toán tử gán rút gon
rất hay gặp case x = x + 5,
1. =. -> x= 10 -> x = 10
2. += -> x +=5 -> x= x+5
3. -= -> x -=5 -> x = x -5
4. \*= -> x *=5 -> x = x * 5

- Toan tu so sanh
> lon hon
< nho hon
>= lon hon hoac bang
<=

bang nhau == voi bang nhau tuyet doi
1. toán tử == so sánh lỏng lẻo 
nó chỉ quan tam giá trị,ko quan tâm kiểu dữ liệu
nên nếu kiểu dữ liệu khác nhau,nó sẽ tự động ép kiểu để cố bằng cho chúng = nhau

2. Toán tử === so sánh nghiêm ngặc
nó kiểm tra cả giá trị lẫn kiểu dữ liệu

- So sánh khác nhau
!==

3. Toán tử logic
- Phép và (&& - logic And)
Quy tắc : chỉ trả về true khi tất cả các điều kiện là true. chỉ cần 1 cái false -> false
- phép hoặc (|| - logic hoặc)
quy tắc : chỉ trả về TRUE nếu có ít nhất 1 điều kiện là True, chỉ trả về false khi tất cả các điều kiện là false

4. Phép phủ định
quy tắc : Đảo ngược giá trị boolean. ĐANG True thì thành FALSE,và ngược lại
cách đọc toán tử ! cho đúng
3 cách đọc quen thuộc : 
Không
Không phải
Phủ Định của
 ví dụ
 spin loading -> check xem nó có quay tròn hay ko
 !isLoading -> đọc là không loading, không phải đang loading
 !isSuccess -> ko thành công
 !hasPermission -> ko có quyền

 luôn dịch thành 1 câu phủ định

 5. Toán tử tăng/giảm (prefix và post fix)
 cú pháp
 postfix (i++) : trả về giá trị cũ của i,rồi sau đó mới tăng i lên 1
 prefix (++i) : tăng i lên 1 trước,rồi mới trả về giá trị mới
 postfix (i--) : trả về giá trị cũ của i,rồi sau đó mới giảm i xuống 1

 sẻ ra 2 câu hỏi
 giá trị của cả biểu thức i++ hoặc ++i là gì ?
 giá trị cuối cùng của biến i sau khi dòng code chạy là gì

 Nơi dùng toán tử đc nhét vào : 
 phép gán : let y = i++
 phép tính : let total = ++i \ *2
 hàm .console.log(i++ >5)
 Điểm mấu chốt : nơi đang dùng nó luôn nhận giá trị của cả biểu thức,chứ ko phải cứ nhìn biến sau cùng là đủ


// Bets pratise là nên viết 1 dòng riêng biệt
 Lưu ý khi dùng ++/--
 khi ++/-- đứng 1 mình trên 1 dòng riêng biệt,nó hoàn toàn vô hại,prefix hay postfix đều cho KQ GIỐNG NHAU
 
 ý chỉnh khi code,1 dòng chỉ nên làm 1 việc chính
 