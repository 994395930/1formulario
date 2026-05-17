const formularioLogin = document.getElementById('formularioLogin');

formularioLogin.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const senha = document.getElementById('loginSenha').value;

    const dadosLogin = {
        email: email,
        senha: senha
    };

    // Envia os dados para uma rota nova no servidor chamada '/login'
    fetch('http://127.0.0.1:3000/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosLogin)
    })
    .then(resposta => {
        if (resposta.status === 200) {
            return resposta.json().then(dados => {
                alert(dados.mensagem); // "Login efetuado com sucesso!"
                // Aqui no futuro podemos mandar o usuário para uma página restrita
            });
        } else {
            return resposta.json().then(dados => {
                alert('Erro: ' + dados.mensagem); // "E-mail ou senha incorretos"
            });
        }
    })
    .catch(erro => {
        console.error('Erro ao conectar:', erro);
        alert('Não foi possível conectar ao servidor.');
    });
});