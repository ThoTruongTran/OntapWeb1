function validateForm() {
  // Lấy giá trị
  let fullname = document.getElementById("fullname").value.trim();
  let email = document.getElementById("email").value.trim();
  let phonenum = document.getElementById("phonenum").value.trim();
  let facebook = document.getElementById("facebook").value.trim();

  // Regex
  let fullnameRegex = /^[A-Za-z\s]{2,50}$/;
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let phoneRegex = /^(0[0-9]{9})$/;

  // Validate họ tên
  if (fullname === "") {
    alert("Vui lòng nhập họ và tên");
    return false;
  }
  if (!fullnameRegex.test(fullname)) {
    alert("Tên không hợp lệ");
    return false;
  }

  // Validate email
  if (email === "") {
    alert("Vui lòng nhập email");
    return false;
  }
  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ");
    return false;
  }

  // Validate số điện thoại
  if (phonenum === "") {
    alert("Vui lòng nhập số điện thoại");
    return false;
  }
  if (!phoneRegex.test(phonenum)) {
    alert("Số điện thoại không hợp lệ (10 số, bắt đầu bằng 0)");
    return false;
  }

  // Validate facebook
  if (facebook === "") {
    alert("Vui lòng nhập link Facebook");
    return false;
  }
  if (!facebook.startsWith("http")) {
    alert("Link Facebook phải bắt đầu bằng http hoặc https");
    return false;
  }

  // Thành công
  alert("Gửi thông tin thành công!");
  return true; // cho phép submit
}
