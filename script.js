// ======= MENU RESPONSIVO =======
const menuToggle = document.getElementById("menu-toggle");
const navbarMenu = document.getElementById("navbar-menu");

menuToggle.addEventListener("click", () => {
    navbarMenu.classList.toggle("active");
});

// ======= TEMA CLARO/ESCURO =======
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ======= VALIDAÇÃO E SIMULAÇÃO DO FORMULÁRIO =======
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita envio real

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Validação de e-mail simples
    const emailValido = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);

    if (!nome || !email || !mensagem) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    if (!emailValido) {
        alert("Por favor, insira um e-mail válido (ex: usuario@dominio.com).");
        return;
    }

    // Simulação de envio
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos
    form.reset();
});
