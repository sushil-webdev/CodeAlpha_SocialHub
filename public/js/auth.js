// ================= REGISTER =================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!fullName || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    const data = await apiRequest("/auth/register", "POST", {
      fullName,
      email,
      password,
    });

    if (data.success) {
      alert("🎉 Registration Successful!");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Registration Failed!");
    }
  });
}

// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Please enter Email and Password.");
      return;
    }

    const data = await apiRequest("/auth/login", "POST", {
      email,
      password,
    });

    if (data.success) {
      localStorage.setItem("token", data.token);
      alert("✅ Login Successful!");
      window.location.href = "index.html";
    } else {
      alert(data.message || "Invalid Credentials");
    }
  });
}

// ================= LOGOUT =================

function logout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("token");
    window.location.href = "login.html";
  }
}