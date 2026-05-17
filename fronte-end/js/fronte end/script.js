const formulario = document.getElementById('meuFormulario');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Impede a página de recarregar

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (senha.length < 6) {
        alert('Erro: A senha deve ter pelo menos 6 dígitos!');
        return;
    }

    // 1. Organiza os dados digitados em um formato padrão (Objeto)
    const dadosParaEnviar = {
        nome: nome,
        email: email,
        senha: senha
    };

    // 2. Usa o FETCH para enviar esses dados através da rede para o Back-end
    fetch('http://127.0.0.1:3000/cadastro', {
        method: 'POST', // POST serve para ENVIAR dados
        headers: {
            'Content-Type': 'application/json' // Avisa ao servidor que estamos mandando texto em formato JSON
        },
        body: JSON.stringify(dadosParaEnviar) // Transforma o objeto em texto para viajar pela rede
    })
    .then(resposta => resposta.json()) // Espera a resposta do servidor e a transforma em JSON
    .then(dadosDoServidor => {
        // Mostra na tela do navegador a mensagem de sucesso que veio lá do Back-end!
        alert(dadosDoServidor.mensagem);
        formulario.reset(); // Limpa as caixas de texto do formulário
    })
    .catch(erro => {
        console.error('Erro ao conectar com o servidor:', erro);
        alert('Ops! Não foi possível conectar ao servidor Back-end.');
    });
});