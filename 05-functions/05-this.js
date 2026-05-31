const user = {
    hoTen: "neko",
    tuoi: 18,
    gioiThieu() {
        console.log(`Tôi là ${this.hoTen}, ${this.tuoi} tuổi`);
        
    },
};
// khi gọi user.gioiThieu() -> kẻ đứng trước dấu chấm = user -> this = user
user.gioiThieu();
////


 const sanPham = {
    ten: "iphone 15",
    gia: 2500000,
    soLuong: 10,
    inThongTin(){
        console.log(this);
        console.log(this.ten);
        console.log(this.gia);
    },
    giamGia(phanTram){
        this.gia = this.gia * (1 - phanTram/ 100);
        console.log(`${this.ten} sau giảm giá: ${this.gia.toLocaleString()}đ`);
        
    },
};
sanPham.inThongTin();
sanPham.giamGia(20);

function inRaThis(){
    console.log(this);
}
inRaThis();

const sanPham2 = {
    ten: "iphone 00",
    inten: () => {
        console.log(`Tên là {this.ten}`);
        
    },
};
sanPham2.inten(); 
//nhưng nếu có callback
//callback bên trong object
const giohang = {
    items: ["chuột", "bàn phím", "màn hình"],
    inDanhSach(){
        console.log(`giỏ hàng ${this.items.length} sản phẩm`);
        //function thường bên trong forEach ->
        this.items.forEach(function(item){
            console.log(`${item} (giỏ ${this.items.length}) `);
            
        });
    },
};
giohang.inDanhSach();