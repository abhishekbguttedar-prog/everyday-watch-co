// Everyday Watch Co. - Authentication

const API_URL = "http://127.0.0.1:5000";

// Customer Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("authMessage");

        message.textContent = "Signing in...";
        message.className = "auth-message";

        try {
            const response = await fetch(`${API_URL}/api/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("user", JSON.stringify(data.user));

            message.textContent = "Login successful! Redirecting...";
            message.className = "auth-message success";

            setTimeout(() => {
                window.location.href = "products.html";
            }, 1000);

        } catch (error) {
            message.textContent = error.message;
            message.className = "auth-message error";
        }
    });
}
// Customer Registration

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("authMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.className = "auth-message error";
            return;
        }

        message.textContent = "Creating your account...";
        message.className = "auth-message";

        try {
            const response = await fetch(`${API_URL}/api/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    full_name: fullName,
                    email: email,
                    phone: phone,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }

            message.textContent = "Account created successfully! Please sign in.";
            message.className = "auth-message success";

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            message.textContent = error.message;
            message.className = "auth-message error";
        }
    });
}
