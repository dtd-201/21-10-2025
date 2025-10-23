const btnLogin = document.querySelector(".btn");
btnLogin.addEventListener("click", function (e) {
    e.preventDefault();
    const email = document.querySelector("#contactForm input[type = text]").value.trim();
    const password = document.querySelector("#contactForm input[type = password]").value.trim();
    if (email === "admin" && password === "123456") {
        window.location.href = "qlsv.html";
    } else {
        alert("Sai tài khoản hoặc mật khẩu!");
    }
})