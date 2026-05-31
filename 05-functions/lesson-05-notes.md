Function : tư duy nó như 1 máy xay sinh tố
mỉnh tưởng tượng function là 1 máy xay có 3 thành phần cốt lỗi
- đầu vào (input/parameter) : bạn cho trái cây,đường sữa, (nguyên liệu)
- Quy trình xử lý (body) : lưỡi dao quay , trộn đều mọi thứ (logic code)
- đầu ra (output/return) : nó rót cho chúng ta 1 ly sinh tố (kết quả)

TC01
console.log("Nhập userName : abc");
console.log("Nhập matKhau : abc");

TC02
console.log("Nhập userName : abc2");
console.log("Nhập matKhau : abc3");

TC03
console.log("Nhập userName : abc4");
console.log("Nhập matKhau : abc5");
- phần giống nhau được gom vào 1 nơi
- mỗi lần cần dùng chỉ việc gọi lại
- nó gắn liền với tư duy DRY : ĐỪNG LẶP LẠI CÙNG 1 ĐOẠN CODE NHIỀU NƠI 

sẽ có 3 loại funciton trong JS()
CÚ pháp cơ bản thì ta sẽ dùng sau đây là function declaration (hàm tự định nghĩa)

- Syntax 
function tênHam(đầu vào){
    //body
    //đầu ra
}

/// đầu vào (parameter)

tham số : parameter : -> lỗ hổng chờ sẵn khi bạn chế tạo máy
đối số : argument : -> nguyên liệu thật nhét  vào lúc chạy máy

2. body : 
là logic code xử lý
từ khoá return - Đầu ra
return (trả về) : nó lấy kểy quả tính toán được và giao lại cho dòng code bên ngoài mang đi làm việc khác
nói ngắn gọn 
return trả về 1 giá trị từ bên trong function ra bên ngoài
giá trị đó có thể là number, string, boolean, object, array...

nơi gọi hàm sẽ nhận lại giá trị đó
khi đã gặp return, function sẽ dừng ngay tại đó

3. Hoisting
// gọi hàm trước khi khởi tạo
xinChao()

//tạo hàm sau
function xinChao(){
    console.log(`Hoisting`)
}
Ứng dụng
Viết các kịch bản test ở đâu,và vứt hết các hàm hỗ trợ (helper, clean data) ->> vất hết các hàm hỗ trợ xuống tít dưới cùng của file để đở chật chỗ
hoisting ko phải áp dụng cho tất cả các loại hàm. nó phụ thuộc vào mình viết hàm kiểu nào

các môn phái viết hàm trong Javasrcipt
- Phái cố điển; function declaration (hàm khái báo)
Đây là cách viết truyền thống giống như chúng ta học ở đầu buổi. bắt buộc phải bắt đầu bằng chữ function và có 1 cái tên
- Hỗ trợ 100% HOISTING
- Ưu điểm : được hoisting,gọi đâu cũng chạy
tên hàm rỏ ràng -> code dễ đọc,dễ debug (lỗi sẽ hiện tên hàm trong stack trace)
nhược điểm : cú pháp dài dòng hơn so với arrow function
có this riêng -> có thể ảnh hưởng khi dùng call back (học sau)

Môn phái thực dụng : function expression
cú pháp : 
const tenHam = function(){
    ...thân hàm
}
ko được hỗ trợ HOSTING
CÓ 1 SỐ UEU ĐIỂM so với declaration
.An toàn hơn nhờ const, với declararation, mình có thể vô tình khai báo trừng tên hàm ở chỗ khác ->
hàm cũ bị ghi đè âm thầm mà ko hề báo lỗi
- linh hoạt - truyền hàm như 1 món đồ: vì hàm đc cất trong biến -> có thể truyền vào hàm khác
- CHỌN HÀM THEO ĐIỀU KIỆN

ưu điểm : dùng const -> ngăn việc khai bái lại hàm trùng tên
có thể gán vào biến -> linh hoạt truyền hàm
nhược điểm : ko có hostring
cú pháp dài dòng. vẫn phải viết chữ function

4. Arrow function (hãm mũi tên)
-> là phiền bản nâng cấp của function expression nhưng rút gọn tối đa cú pháp

cú pháp
// dạng đầy đủ
const tenHam = (thamso1,...) => {
    //thân hàm
}

// dạng rút gọn
const tenHam = (thamso1) => clg('abc')
ko có chữ function như ở expression. thêm dấy mũi tên =>> vào giữa dấu () và {}

KO HỖ TRỢ HOISTING
ƯU điểm : cú pháp siêu ngắn -> rất hay sử dụng khi viết call back (.map, filter())
-> ko có this riêng -> an toàn khi sử dụng với setTimeout, .forEach...()

Nhược điểm : 
ko có hoisting
ko có this riêng -> lưu ý khi viết với object
khi debug lỗi sẽ ko hiển tên trong stack trace

//kỹ thuẩ xử lý tham số nâng cao
cách viết hàm cơ bản -> nâng cao hơn 1 chút vì thực tế ko đơn giản

- Function overloading - 1 hàm nhiều cách gọi
-> 1 số ngôn ngữ như java, c# bạn có thể tjao nhiều hàm cùng tên, nhưng khác nhau về số lượng hoặc kiểu tham số
nhưng Javaascript ko hỗ trợ overloading kiểu đó
-> cách giải quyết -> nó dùng 1 hàm duy nhất,rồi tự kiểm tra dữ liệu đầu vào để xử lý theo từng trường hợp

- Rest parameter (...args) -> nhận bao nhiu tham số cũng đc
dấu ...()gom tất cả tham số vào 1 mảng
- option object
nếu 1 hàm có nhiều hơn 3 tham số. thay vì truyền các tham số lẻ tẻ rất dễ nhầm thứ tự,hãy gói tất cả vào một object
đây là 1 pattern nâng cao được dùng rất phổ biến

5. Destructuring và spread operator
const {page} = await browser.newContext()
- `{ ...defaultConfig, timeout: 4000 }`

- **Destructuring** (phân rã)
  - Cú pháp cho phép bóc tách giá trị từ `array` hoặc `object` thành các biến riêng lẻ chỉ trong một dòng code.

- **Array destructuring**
  - Bóc tách giá trị từ mảng.
- **Spread operator**
  - Dùng dấu `...` đặt trước tên biến của một `array` hoặc `object` để trải toàn bộ nội dung của nó ra.
  - Nếu có thuộc tính trùng tên, giá trị ở bên phải sẽ ghi đè giá trị ở bên trái.
  - Spread không làm thay đổi `object` cũ mà tạo ra một `object` mới.

## Hàm callback (gọi lại)

- Ví dụ thực tế:
  - Bạn đến một nhà hàng đang đông khách.
  - Nhân viên order nói: “Anh để lại số điện thoại, khi nào có bàn tôi sẽ gọi lại.”
  - Bạn đưa số điện thoại.
  - Nhân viên tiếp tục làm việc khác.
  - Khi có bàn, nhân viên lấy số điện thoại của bạn ra và thực hiện hành động gọi.

- Từ ví dụ trên:
  - Callback là một hàm `A` được truyền vào làm tham số cho một hàm khác `B`.
  - Khi hàm `B` làm xong việc, nó sẽ gọi hàm `A` để chạy.

## Bản chất của hàm trong JavaScript

- Hàm trong JavaScript là **first-class citizen**.
- Nghĩa là hàm có quyền “bình đẳng” như số, chuỗi, mảng...
- Ta có thể:
  - gán hàm vào biến,
  - truyền hàm vào hàm khác,
  - trả về hàm từ một hàm khác.

## Có `()` và không có `()`

- Có `()`:
  - Thực thi ngay lập tức.
  - Giống như bấm nút để máy xay sinh tố chạy ngay.

- Không có `()`:
  - Là truyền chính hàm đó đi, chưa chạy ngay.
  - Giống như đưa cái máy xay cho người khác, để lúc nào họ muốn thì tự cắm điện và chạy.

- Một hàm không có `return` thì sau khi chạy xong, JavaScript sẽ tự trả về giá trị mặc định là `undefined`.

## Quy tắc cần nhớ

- Khi truyền callback, luôn viết **tên hàm trần**, **không có `()`**.

## Array callback methods

### `map()`

- Dùng để biến đổi mảng cũ thành một mảng mới.
- Callback thường nhận 3 tham số, nhưng thực tế hay chỉ dùng tham số đầu tiên.

```js
const mangMoi = mangCu.map((phanTu, index, mangGoc) => {
  // phanTu: phần tử hiện tại
  // index: vị trí của phần tử
  // mangGoc: mảng ban đầu

  return giaTriMoi; // bắt buộc phải return
});
```

### `filter()`

- Dùng để lọc ra các phần tử thỏa mãn điều kiện.

```js
const mangLoc = mangGoc.filter((phanTu, index, mangGoc) => {
  return dieuKien;
});
```

- Nếu callback trả về `true` thì giữ lại phần tử.
- Nếu trả về `false` thì loại bỏ phần tử.

### `find()`

- Dùng để tìm **phần tử đầu tiên** thỏa mãn điều kiện.

```js
const phanTu = mang.find((phanTu) => dieuKien);
```

- Trả về **phần tử đầu tiên** thỏa mãn.
- **Không** trả về mảng.

Scope

- Là phạm vi quy định một biến được phép tồn tại và được nhìn thấy ở đâu trong đoạn code.

- **A. Global scope** (phạm vi toàn cục)
  - **Đặc điểm:** Biến được khai báo lộ thiên, không nằm trong bất kỳ cặp ngoặc `{}` hay `function` nào.
  - **Quyền lực:** Là “vua” — gần như mọi nơi trong file code đều có thể nhìn thấy và sử dụng nó.

- **B. Function scope** (phạm vi hàm)
  - **Đặc điểm:** Biến được khai báo **bên trong một hàm**.
  - **Quyền lực:** Chỉ hoạt động trong phạm vi của hàm đó.
  - Những gì sinh ra trong hàm sẽ “chết” khi hàm chạy xong.
  - Thế giới bên ngoài **không thể nhìn thấy** nó.

- **C. Block scope** (phạm vi khối)
  - Bất kỳ thứ gì nằm trong ngoặc nhọn `{}` của `if`, `for`, `while`,... đều tạo thành một block scope.
  - Những gì xảy ra trong ngoặc nhọn sẽ ở lại trong đó.
  - Nên dùng `let` hoặc `const`, **không dùng `var`** nếu muốn có block scope.

- **D. Cạm bẫy: `object` không phải là một scope**
  - Hình thức có thể giống nhau, nhưng vai trò và bản chất hoàn toàn khác nhau.
  - **Scope** là vùng nhìn thấy biến.
  - **Object** là hộp dữ liệu chứa các cặp `key-value`.
  - Scope trả lời câu hỏi: **“Biến này đứng ở đây còn nhìn thấy không?”**
  - Object trả lời câu hỏi: **“Dữ liệu này nằm trong property nào?”**
  - **Object không tạo ra scope.**

- **Scope chain**
  - Khi tìm biến, JavaScript tìm **từ trong ra ngoài**, không bao giờ tìm từ ngoài vào trong.
  - Hàm con nhìn thấy biến của hàm cha.
  - Hàm cha **không** nhìn thấy biến của hàm con.

  Closure
  Định nghĩa : Closure là 1 hàm ghi nhớ các biến xung quanh nơi nó đc sinh ra và gom vào 1 cái balo,dù sau này
  cái hàm đó đc mang đi chạy ở nơi khác nó vẫ xách theo cái balo đó đi để dùng
  CÚ PHÁP :closre ko có từ khoá riêng, mình sẽ nhận biết qa 3 dấu hiệu
  function hamCha(){
    // có khái báo biến trong hàm cha
    let bienRiengTu = 0
    // có hàm con bên trong - hàm này sử dụng biến của cha
    function hamCon(){
      bienRiengTu ++
      return bienRiengTu
    }
    return hamCan
  }
  // 3 dấu hiệu chính khi nhận biết 1 closure
  - hàm lồng trong gàm *hàm con nằm trong hàm cha
  - hàm con sử dụng biến của hàm cha
  - khi hàm con chạy nó vẫn truy cập đc biến của hàm

  This ---
  this là gì : bản chất của this giống đại từ nhân xưng "tôi" trong đời sống
  cùng từ tôi nhưng ai nói thì tôi là người đó
  Quy tắc : this ko mang giá trị cố định - giá trị của nó phụ thuộc hoàn toàn vài AI  là ng gọi
  this. trong object
  A. quy tắc vàng. kẻ đứng trước dấu chấm = this
  các nhận dạng của this
  gọi qua object (object.ham()) -> this trỏ về đúng cái object đó -> user.gioithieu -> this = user
  gọi khơi khơi (ham()) -> undefined -> gioiThieu() -> this = undefined
  arrowFunction (() =>{

  }) -> kế thừa this từ scope bên ngoài -> ko có this riêng
  so sánh cơ chết this của 2 loại hàm
  hàm thường trong object -> có this riêng đc qđ bởi cách gọi -> this = object (vì qua cách
  gọi object.method) -> khi callback bên trong object (this = window - vì call back gọi khơi khơi)
  arrow function -> ko kế thừa this -> this = global (vì object ko phải là scope!!!)-> trong
  call back this = object