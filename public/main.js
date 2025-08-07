document.addEventListener("DOMContentLoaded", () => {
const app = document.getElementById("app");
route(); // Load the correct view on page load
window.addEventListener("hashchange", route); // Handle client-side navigation

function route() {
    const hash = location.hash || "#form";
    if (hash === "#form") {
    loadForm();
    } else if (hash === "#thankyou") {
    loadThankYou();
    }
}

function loadForm() {
    app.innerHTML = `
    <div class="card shadow-sm p-4">
        <h2>User Registration</h2>
        <form id="form">
        <div class="mb-3">
            <label class="form-label">Name</label>
            <input type="text" id="name" class="form-control">
        </div>

        <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" id="email" class="form-control">
        </div>

        <div class="mb-3">
            <label class="form-label">Password</label>
            <input type="password" id="password" class="form-control">
            <small id="passwordHint" class="text-muted"></small>
        </div>

        <button type="submit" class="btn btn-primary">Submit</button>
        </form>
    </div>
    `;

    // Add event listener for validation
    const form = document.getElementById("form");
    const passwordInput = document.getElementById("password");
    const hint = document.getElementById("passwordHint");

    passwordInput.addEventListener("input", () => {
    const strength = getPasswordStrength(passwordInput.value);
    hint.textContent = `Strength: ${strength}`;
    hint.className = `text-${strengthColor(strength)}`;
    });

    form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    if (!email.includes("@")) {
        alert("Invalid email.");
        return;
    }

    if (getPasswordStrength(password) === "Weak") {
        alert("Please choose a stronger password.");
        return;
    }

    location.hash = "#thankyou"; // Simulate navigation
    });
}

function getPasswordStrength(pw) {
    if (pw.length < 6) return "Weak";
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw) && pw.length >= 8) return "Strong";
    return "Medium";
}

function strengthColor(level) {
    return level === "Strong" ? "success" : level === "Medium" ? "warning" : "danger";
}

function loadThankYou() {
    app.innerHTML = `
    <div class="card shadow-sm p-4 text-center">
        <h2 class="text-success">Thank You!</h2>
        <p>Your form was submitted successfully.</p>
        <a href="#form" class="btn btn-link">Submit Another</a>
    </div>
    `;
}
});
