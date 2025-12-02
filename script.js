    
const menu = document.querySelectorAll('nav a li');
const btnLogin = document.getElementById('btnLogin');
const btnFechar = document.getElementById('btnFechar');
const formOrcamento = document.querySelector('#orcamento form');
const orcamento = document.getElementById('orcamento');
const formLogin = document.querySelector('#login form');
const login = document.getElementById('login');
const nome = document.getElementById('nome'); 
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const duracao = document.getElementById('duracao');
const local = document.getElementById('local');
const tipo = document.getElementById('tipo'); 
const impressoes = document.getElementById('impressoes'); 
const qtdeFotos = document.getElementById('qtdeFotos');
const detalhes = document.getElementById('detalhes');

var dadosUsuarios = JSON.parse(localStorage.getItem('pvSubLogin')) || [];
var dadosOrcamentos = JSON.parse(localStorage.getItem('pvSubOrcamento')) || [];

/*** Início Login ***/
btnLogin.onclick = function(){
    login.showModal();
}

btnFechar.onclick = function(){
    login.close();
}

if(dadosUsuarios == ""){
    let novosUsuarios = [
        { nome: "user", email: "email@email.com", senha: "123" },
        { nome: "aluno", email: "aluno@email.com", senha: "aluno" },
        { nome: "root", email: "root@email.com", senha: "root" },
    ];

    localStorage.setItem('pvSubLogin', JSON.stringify(novosUsuarios));
}


formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let usuario = document.getElementById('usuario').value;
    let senha = document.getElementById('senha').value;
    let msgErro = document.querySelector('.erro');

    if(msgErro){
        login.removeChild(msgErro);
    }

    dadosUsuarios.forEach(item =>{
        if(usuario == item.nome && senha == item.senha){
            sessionStorage.setItem('usuarioLogado', 'true');
            sessionStorage.setItem('nomeUsuario', usuario);
            window.location.href="./admin/index.html";
        }
    });
    
    var usuarioLogado = sessionStorage.getItem('usuarioLogado');

    if(!usuarioLogado){        
        erro = document.createElement('p');
        erro.classList.add('erro');
        erro.innerText = 'Login ou senha inválido!';
        login.insertBefore(erro, login.firstChild.nextSibling);
        formLogin.reset();
    }
});
/*** Fim Login ***/

/*** Início Paralax ***/
document.querySelectorAll('nav ul a').forEach(link => {
    
    link.addEventListener('click', evento => {
        evento.preventDefault();
        const href = link.getAttribute('href');
        const alvo = document.querySelector(href);

        if (alvo) {
            window.scroll({
                top: alvo.offsetTop -40,
                behavior: 'smooth'
            });
        }
   })
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        menu.forEach( m =>{
            m.classList.add('shrink');
        });
    } else {
        menu.forEach( m =>{
            m.classList.remove('shrink');
        });
    }
});
/*** Fim Paralax ***/

/*** Início Orçamento ***/
formOrcamento.addEventListener('submit', (e) =>{
    e.preventDefault();

    let novoNome = nome.value;
    let novoEmail = email.value;
    let novoTelefone = telefone.value;
    let novoDuracao = duracao.value;
    let novoLocal = local.value;
    let novoTipo = tipo.value;
    let novoImpressoes = impressoes.value;
    let novoQtdeFotos = qtdeFotos.value;
    let novoDetalhes = detalhes.value;

    dadosOrcamentos.push({
        nome: novoNome,
        email: novoEmail,
        telefone: novoTelefone,
        duracao: novoDuracao,
        local: novoLocal,
        tipo: novoTipo,
        impressoes: novoImpressoes,
        fotos: novoQtdeFotos,
        detalhes: novoDetalhes
    });

    localStorage.setItem('pvSubOrcamento', JSON.stringify(dadosOrcamentos));  

        erro = document.createElement('p');
        erro.classList.add('success');
        erro.innerText = 'Formulário Cadastrado com sucesso!';
        orcamento.insertBefore(erro, orcamento.firstChild.nextSibling);
        formOrcamento.reset();
});
/*** Fim Orçamento ***/