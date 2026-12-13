// ALTERAR: email da empresa que recebe os pedidos de orçamento
const COMPANY_EMAIL = "geral@exemplo.pt";

// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
});

nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    });
});

// Contact form: the site has no server, so it opens the visitor's
// email app with the request already written.
document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.target);

    const subject = `Pedido de orçamento: ${data.get("servico")}`;
    const body = [
        `Nome: ${data.get("nome")}`,
        `Telefone: ${data.get("telefone")}`,
        `Localidade: ${data.get("localidade") || "-"}`,
        `Serviço: ${data.get("servico")}`,
        "",
        data.get("mensagem") || "",
    ].join("\n");

    window.location.href =
        `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
