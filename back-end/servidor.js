const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = '127.0.0.1';
const porta = 3000;
const caminhoArquivoDb = path.join(__dirname, 'usuarios.json');

const servidor = http.createServer((requisicao, response) => {
    // Configurações de segurança (CORS)
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (requisicao.method === 'OPTIONS') {
        response.statusCode = 200;
        response.end();
        return;
    }

    // ==========================================
    // ROTA 1: CADASTRO DE USUÁRIO (POST /cadastro)
    // ==========================================
    if (requisicao.method === 'POST' && requisicao.url === '/cadastro') {
        let corpo = '';
        requisicao.on('data', pedaco => { corpo += pedaco; });
        requisicao.on('end', () => {
            const novoUsuario = JSON.parse(corpo);
            let listaUsuarios = [];
            
            if (fs.existsSync(caminhoArquivoDb)) {
                const dadosAntigos = fs.readFileSync(caminhoArquivoDb, 'utf-8');
                if (dadosAntigos) { listaUsuarios = JSON.parse(dadosAntigos); }
            }

            listaUsuarios.push(novoUsuario);
            fs.writeFileSync(caminhoArquivoDb, JSON.stringify(listaUsuarios, null, 2), 'utf-8');

            console.log(`\n💾 SUCESSO: ${novoUsuario.nome} foi salvo no arquivo.`);
            response.statusCode = 201;
            response.setHeader('Content-Type', 'application/json');
            response.end(JSON.stringify({ mensagem: 'Usuário cadastrado e salvo com sucesso!' }));
        });

    // ==========================================
    // ROTA 2: LOGIN DE USUÁRIO (POST /login)
    // ==========================================
    } else if (requisicao.method === 'POST' && requisicao.url === '/login') {
        let corpo = '';
        requisicao.on('data', pedaco => { corpo += pedaco; });
        requisicao.on('end', () => {
            const dadosLogin = JSON.parse(corpo);
            
            // 1. Se o banco de dados não existir, ninguém está cadastrado ainda
            if (!fs.existsSync(caminhoArquivoDb)) {
                response.statusCode = 400;
                response.setHeader('Content-Type', 'application/json');
                response.end(JSON.stringify({ mensagem: 'Nenhum usuário cadastrado no sistema!' }));
                return;
            }

            // 2. Ler os usuários salvos no arquivo JSON
            const dadosArquivo = fs.readFileSync(caminhoArquivoDb, 'utf-8');
            const listaUsuarios = JSON.parse(dadosArquivo);

            // 3. Procurar um usuário que tenha o e-mail digitado
            const usuarioEncontrado = listaUsuarios.find(user => user.email === dadosLogin.email);

            // 4. Fazer as verificações de segurança
            response.setHeader('Content-Type', 'application/json');
            
            if (!usuarioEncontrado) {
                console.log(`\n❌ TENTATIVA FALHOU: O e-mail [${dadosLogin.email}] não foi encontrado.`);
                response.statusCode = 400;
                response.end(JSON.stringify({ mensagem: 'E-mail não encontrado ou incorreto.' }));
            } else if (usuarioEncontrado.senha !== dadosLogin.senha) {
                console.log(`\n❌ TENTATIVA FALHOU: Senha incorreta para o usuário ${usuarioEncontrado.nome}.`);
                response.statusCode = 400;
                response.end(JSON.stringify({ mensagem: 'Senha incorreta.' }));
            } else {
                console.log(`\n🔑 LOGIN COM SUCESSO: ${usuarioEncontrado.nome} entrou no sistema!`);
                response.statusCode = 200;
                response.end(JSON.stringify({ mensagem: `Seja bem-vindo(a), ${usuarioEncontrado.nome}! Login efetuado com sucesso!` }));
            }
        });

    } else {
        response.statusCode = 200;
        response.setHeader('Content-Type', 'text/plain; charset=utf-8');
        response.end('Servidor rodando! Pronto para cadastrar ou fazer login.');
    }
});

servidor.listen(porta, hostname, () => {
    console.log(`Servidor rodando em http://${hostname}:${porta}/`);
});