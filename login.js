// login.js

// Inicializar banco de dados do LocalStorage com chaves padronizadas
function inicializarBancoDados() {
    if (!localStorage.getItem('gameficacao_alunos')) {
        localStorage.setItem('gameficacao_alunos', JSON.stringify({}));
    }
    
    if (!localStorage.getItem('gameficacao_professor')) {
        localStorage.setItem('gameficacao_professor', JSON.stringify({
            usuario: "professor",
            senha: "admin123"
        }));
    }
    
    if (!localStorage.getItem('gameficacao_historico')) {
        localStorage.setItem('gameficacao_historico', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('gameficacao_totalHoje')) {
        localStorage.setItem('gameficacao_totalHoje', "0");
    }
}


function mudarTab(tipo) {
    const tabAluno = document.getElementById('tabAluno');
    const tabProfessor = document.getElementById('tabProfessor');
    const btns = document.querySelectorAll('.tab-btn');
    
    if (tabAluno && tabProfessor && btns.length >= 2) {
        if (tipo === 'aluno') {
            tabAluno.classList.add('active');
            tabProfessor.classList.remove('active');
            btns[0].classList.add('active');
            btns[1].classList.remove('active');
        } else {
            tabAluno.classList.remove('active');
            tabProfessor.classList.add('active');
            btns[0].classList.remove('active');
            btns[1].classList.add('active');
        }
    }
    if(document.getElementById('errorMsg')) document.getElementById('errorMsg').style.display = 'none';
}


function mostrarErro(mensagem) {
    const errorDiv = document.getElementById('errorMsg');
    if(errorDiv) {
        errorDiv.textContent = message = mensagem; 
        errorDiv.style.display = 'block';
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 4000);
    }
}


function loginAluno(event) {
    event.preventDefault();
    const nome = document.getElementById('alunoNome').value.trim();
    const senha = document.getElementById('alunoSenha').value;
    
    if (!nome || !senha) {
        mostrarErro("❌ Preencha todos os campos!");
        return;
    }
    
    let alunos = JSON.parse(localStorage.getItem('gameficacao_alunos')) || {};
    
    
    if (!alunos[nome]) {
        alunos[nome] = { 
            xp: 0, 
            nivel: 1, 
            conquistas: 0, 
            missoes: 0, 
            ranking: 0, 
            ofensiva: 1, 
            senha: senha, 
            historico: []
        };
        localStorage.setItem('gameficacao_alunos', JSON.stringify(alunos));
    } 

    if (alunos[nome].senha !== senha) {
        mostrarErro("❌ Esse nome já está em uso com outra senha!");
        return;
    }
    
   
    localStorage.setItem('gameficacao_alunoLogado', nome);
    window.location.href = 'aluno.html';
}


function loginProfessor(event) {
    event.preventDefault();
    const usuario = document.getElementById('professorUsuario').value.trim();
    const senha = document.getElementById('professorSenha').value;
    
    const professor = JSON.parse(localStorage.getItem('gameficacao_professor'));
    
    if (professor.usuario === usuario && professor.senha === senha) {
        window.location.href = 'professor.html';
    } else {
        mostrarErro("❌ Usuário ou senha do professor incorretos!");
    }
}


inicializarBancoDados();