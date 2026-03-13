let test = Number(prompt("Điểm kiểm tra"));
let mid = Number(prompt("Điểm giữa kỳ"));
let final = Number(prompt("Điểm cuối kỳ"));

let avg = (test + mid + final) / 3;

if (avg >= 9) {
    alert("Xuất Sắc");
} 
else if (avg >= 8) {
    alert("Giỏi");
} 
else if (avg >= 6.5) {
    alert("Khá");
} 
else if (avg >= 9) {
    alert("Trung Bình");
} 
else {
    alert("Yếu");
}