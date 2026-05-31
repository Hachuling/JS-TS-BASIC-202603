// - người dùng gõ thừa khoảng trắng
// - role viết hoa viết thường lung tung
// - checkbox `remember me` lúc thì là `true`, lúc là `"yes"`, lúc là `"on"`
// - dev truyền object input vào nhiều nơi, chỉ cần sửa trực tiếp nhầm một lần là bug dây chuyền

// object trong JS được truyền theo dạng tham chiếu

const input = {
    email: " A@gmail.com ",
    role: "admin",
};

function normalize(data) {
    data.email = data.email.trim();
    data.role = data.role.toLowerCase();
}

function logOriginal(data) {
    console.log(data.email);
}

// vấn đề
//normalize ko tạo object mới -> nó sửa luôn input gốc -> nếu chỗ khác vẫn nghĩ input là dữ liệu ban đầu
// thì sẽ lỗi logic

function normalizeInput(input) {
    return{
        ...input,
        email: input.email.trim(),
        role: input.role.toLowerCase(),
    };
}
logOriginal(input);
normalize(input);
logOriginal(input);