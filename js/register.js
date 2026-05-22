function register(){

  const user =
    document.getElementById("reg-user").value;

  const pass =
    document.getElementById("reg-pass").value;

  if(!user || !pass){

    alert("Nhập đầy đủ thông tin");

    return;
  }

  const users = JSON.parse(
    localStorage.getItem("users")
  ) || [];

  const exist = users.find(
    u => u.username === user
  );

  if(exist){

    alert("Tài khoản đã tồn tại");

    return;
  }

  users.push({
    username:user,
    password:pass
  });

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  alert("Đăng ký thành công");

  window.location.href = "login.html";
}