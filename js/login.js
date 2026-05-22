    function login(){

      const user =
        document.getElementById("log-user").value;

      const pass =
        document.getElementById("log-pass").value;

      const users = JSON.parse(
        localStorage.getItem("users")
      ) || [];

      const found = users.find(
        u => u.username === user
        && u.password === pass
      );

      if(found){

        localStorage.setItem(
          "currentUser",
          user
        );

        alert("Đăng nhập thành công");

        window.location.href = "home.html";

      }else{

        alert("Sai tài khoản hoặc mật khẩu");
      }
    }