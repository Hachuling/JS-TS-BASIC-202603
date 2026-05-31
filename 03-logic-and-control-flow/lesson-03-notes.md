- Rẻ nhánh kịch bản - If/Else
cấu trúc if/else....nếu...thì
syntax :

If(điều kiện đúng){
    //làm việc A
}Else {
    //làm việc B
}
tạm thời hiểu điêu kiện là 1 biểu thức trả Boolean : true hoặc false

ví dụ : age >18, score <5. status ==='success'
- nếu điều kiện cho ra true -> chui vào cửa if
- nếu điều kiện cho ra false -> chui vào else

Có nên viết điều kiện thành 1 biến riêng ko ?
Có, nên làm như khi điều kiện bắt đầu dài hoặc khi bạn muốn cái tên của điều kiện nói rõ ý nghĩa nghiệp vụ

sẽ cố cô lập các TCs ra thành các khối, tránh phụ thuộc vào nhau

- Cấu trúc if/else if/else - Ngã tư nhiều lối rẽ

If (đk1){
    chạy nếu đk 1 đúng
}else(đk2) {
    chạy nếu nđk 1 sai,nhưng đk 2 đúng
}else if (đk3){
    chạy nếu đk trên đều sai nhưng đk 3 đúng
}else {
    chạy nếu tất cả các đk trên là sai
}

quy tắc
luôn bắt đầu bằng if
có thể 0,1 hoặc nhiều else if
elsse là tuỳ chọn ko bắt buộc
nếu có else thì nó luôn dùng cuối cùng
trong cả cụm này,máy tính chỉ chạy 1 nhánh duy nhất
nếu đk nào đúng đầu tiền thì nó chạy vào nhánh đó dù các nhánh sau có đúng đi nữa (bỏ qa các nhánh cuối)

2. Toán tử 3 ngôi, lối tắt của if else
vì nó có 3 thành phần
syntax : 
- let bien = điều kiện ? giá trị nếu đúng : giá trị nếu sai
dấu ? mang ý nghĩa : hỏi xem điều kiện đúng hay sai
dấu : mang ý nghĩa : ngắn cách giữa đúng (bên trái) và sai bên phải
->> cách đọc ; nếu điều kiện đúng thì lấy vế bên trái dấu :, còn sai thì lấy bên phải 

- BEST PRACTICE : KHI NÀO DÙNG
...if else là câu lệnh rẻ nhánh : dùng để quyết định chạy khối code nào
toán tử 3 ngôi ? : là biểu thức dùng tạo ra 1 giá trị
khi nào ưu tiên toán tử 3 ngôi - khi bạn chỉ cần chọn 1 giá trị
bài toán chỉ có 2 kết quả : đúng sai (ngắn )

3. Gán text cho biến
chọn config
return 1 giá trị ngắn
hiển thị nhãn đơn giản

dùng if else khi
trong mỗi nhánh có nhiều hành động
bạn cần clg, click, screenshot, gọi api,...
bạn cần đọc code thật rõ từng bước
..biết là sẽ mở rộng thêm logic

4. Truthy và Falsy
bình thường,câu lệnh (if đk) đòi hỏi cái đk bên trong phải là kiểu boolean (true or false)
nếu bạn đưa vào 1 string,number, 1 object...nó thường ko báo lỗi ngay
=. thay vào đố nó sẽ làm 1 bước ngậm gọi là ép kiểu

Hiểu đởn giản
if (giá trị bất kỳ){
    ....
}
JS sẽ xử lý kiểu
. giá trị bất kỳ đã là true hoặc failse chưa
. nếu chưa hãy tạm thời đổi nó sang boolean
. nếu kqa true -> vào if và ngược lại

If ko hỏi này thuọc kiểu dữ liệu gì
mà sẽ hỏi : trong ngữ cảnh điều kiện,tao nên xem mày là đúng hay sai

đó là lý do tại sao sinh 2 khái niệm
TRUTHY : ko phải boolean thật,nhưng khi đưa nào if thì xem là true
FALSY : ko phải boolean thật, nhưng khi đưa vào if thì xem là false

Quy tắc 
những giá trị mang năng lượng tiêu tực,trống rỗng,vô nghĩ -> bị ép thành false -> gọi là falsy
còn tất cả  Những case còn lại -> bị ép thành True -> Truthy

List 6 thằng Falsy
false
0 (số 0)
"" (chuỗi rỗng)
null (rỗng)
undifine (chưa xác định)

// trò lừa bằng string
"0" : mộit chưỡi chứa số 0 -> truthy
"false" -> truthy
"  " -> Truthy
//object / array
[] : 1 cái mảng rỗng -> truthy
{} : 1 cái object rỗng -> truthy

- Switch case
mình tưởng tượng switch case haotj động như 1 chiếc máy bán nước tự động
. bạn nhét tiền và bấm mã số đó case()
máy sẽ dò tím đúng ô chứa mã số đó case()
nhả ra chai nước (code thưc thi)
nếu bám mã ko tồn tại,thì refund hay thông báo lỗi (default)

cú pháp
switch (biểu thức) : nơi bạn truyền vào biến cần kiểm tra
case giá trị : điểm dừng (lưu ý dấu : ở cuối)
break lệnh ngắt : gặp lệnh này sẽ thoát khỏi switch
dafault : giống như else

nếu ko có break -> thì chạy đúng vào case đầu tiên khớ,nhưng sau đó nó chạy tuột xuống tất cả các case bên dưới mà ko thèm kiểm tra đk

- Khi nào dùng switch, khi nào dùng if/else
điều kiện : dùng if else khi điều kiện đa dạng,phức tạp (>,<>=), điều kiện lồng nhau,nhiều biến
dùng sswitch case khi có 1 biểu duy nhất trong switch, rồi mỗi case là 1 giá trị cố định để so khớp ===

số lươngk : ít nhánh (2-3 trường hợp)
stich case : rất nhiều nhánh từ 4 th
nói ngắn gọn : sswtich ko mạnh ở đk logic mà mạnh ở so khớp nhiều giá trị cố định của 1 biến hay biểu thức