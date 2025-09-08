// Script para mostrar um alerta quando o formulário de contato for enviado
document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio real do formulário
    alert("Obrigado por entrar em contato! Responderemos em breve.");
});

// Esconde o loader quando a página terminar de carregar
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.display = 'none';
});
