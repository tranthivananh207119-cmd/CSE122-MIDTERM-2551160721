let gioHang=[];

let cacMon = document.querySelectorAll(".mon");
//cách gần giống c++,e tự tìm hiểu
cacMon.forEach(function(mon) {
    mon.querySelector(".btn-them").onclick = function() {
           let id = mon.dataset.id;
        let ten = mon.dataset.name;
        let gia = Number(mon.dataset.price);
        let co = false;
         for (let i = 0; i < gioHang.length; i++) {
            if (gioHang[i].id == id) {
                gioHang[i].soLuong++;
                co = true;
                break;
            }
        }

        if (co == false) {
            gioHang.push({
                id: id,
                ten: ten,
                gia: gia,
                soLuong: 1
            });
        }
hienThi();
    };
});

function hienThi() {
    let html = "";
    let tongTien = 0;
    let tongSoLuong = 0;

    for (let i = 0; i < gioHang.length; i++) {
        let sp = gioHang[i];
        let thanhTien = sp.gia * sp.soLuong;

        tongTien += thanhTien;
        tongSoLuong += sp.soLuong;

        html += `
            <tr>
                <td>${sp.ten}</td>
                <td>${sp.gia.toLocaleString("vi-VN")} đ</td>
                <td>
                    <button onclick="giam(${i})">-</button>
                    ${sp.soLuong}
                    <button onclick="tang(${i})">+</button>
                </td>
                <td>${thanhTien.toLocaleString("vi-VN")} đ</td>
                <td><button onclick="xoa(${i})">Xóa</button></td>
            </tr>
        `;
    }

    document.getElementById("cart-items").innerHTML = html;
    document.getElementById("cart-count").textContent = tongSoLuong;
    document.getElementById("cart-total").textContent =
        tongTien.toLocaleString("vi-VN") + " đ";
}

function tang(i) {
    gioHang[i].soLuong++;
    hienThi();

}

function giam(i) {
    if (gioHang[i].soLuong > 1) {
        gioHang[i].soLuong--;
    }
 hienThi();
}

function xoa(i) {
    gioHang.splice(i, 1);
    hienThi();
}
document.getElementById("clear-cart").onclick = function() {
    gioHang = [];
    hienThi();
};

let ten = document.getElementById("fullname").value;
let email = document.getElementById("email").value;
let sdt = document.getElementById("phone").value;
let msg = document.getElementById("order-msg");

if (ten == "" || email == "" || sdt == "") {
    msg.textContent = "Vui lòng nhập đầy đủ thông tin!";
} 

else if (gioHang.length == 0) {
    msg.textContent = "Giỏ hàng đang trống!";
} 
else {
    msg.textContent = "Đặt hàng thành công! Cảm ơn " + ten;
}
//tự học và hiểu rõ cơ chế hd
