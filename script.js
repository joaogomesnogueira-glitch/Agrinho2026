document.getElementById('agroForm').addEventListener('submit', function(event) {
    // Impede o envio padrão do formulário (recarregar a página)
    event.preventDefault();

    // Captura os valores digitados
    const nome = document.getElementById('nome').value;
    const feedbackDiv = document.getElementById('feedback');

    // Cria a mensagem de sucesso dinamicamente
    feedbackDiv.textContent = `Obrigado por colaborar, ${nome}! Sua ideia verde foi registrada com sucesso. Juntos pelo Agrinho 2026!`;
    
    // Mostra a div de feedback com estilo de sucesso
    feedbackDiv.className = "success"; 

    // Limpa os campos do formulário
    document.getElementById('agroForm').reset();
});