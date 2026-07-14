const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const user = users.find(u =>
        u.role === role &&
        u.username === username &&
        u.password === password
    );

    if(!user){
        alert("Username, Password atau Role salah!");
        return;
    }

    localStorage.setItem("userLogin", JSON.stringify(user));

    alert("Selamat datang, " + user.nama);

    if(role === "admin"){

        window.location.href = "admin.html";

    }else if(role === "bos"){

        window.location.href = "bos.html";

    }else if(role === "nahkoda"){

        window.location.href = "nahkoda.html";

    }

}); 

// ==========================
// SHOW / HIDE PASSWORD
// ==========================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function(){

    if(password.type === "password"){

        password.type = "text";
        togglePassword.innerHTML = "🙈";

    }else{

        password.type = "password";
        togglePassword.innerHTML = "👁️";

    }

});