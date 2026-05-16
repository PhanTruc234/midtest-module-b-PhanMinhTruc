const listCharacters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function generatorId(length, prefix = "") {
    // Xử lý và return về kết quả
    if (!Number.isInteger(length) || length <= 0 || length >= 100) {
        return "Length không hợp lệ";
    }
    for (let i = 0; i < length; i++) {
        const random = Math.floor(Math.random() * listCharacters.length)
        prefix += listCharacters[random]
    }
    return prefix
}
console.log(generatorId(8, "user"));
console.log(generatorId(4, "product - "));
console.log(generatorId(10));