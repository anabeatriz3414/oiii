
let dadosAlunos = {};
let totalPontosHoje = 0;
let historicoGeral = [];

function carregarDadosProfessor() {
    const saved = localStorage.getItem('gameficacao_alunos');
    dadosAlunos = saved ? JSON.parse(saved) : {};
    
    historicoGeral = JSON.parse(localStorage.getItem('gameficacao_historico') || '[]');
    totalPontosHoje = parseInt(localStorage.getItem('gameficacao_totalHoje') || '0');
    
    document.getElementById('totalPontosHoje').textContent = totalPontosHoje;
    document.getElementById('totalAlunos').textContent = Object.keys(dadosAlunos).length;
    atualizarLogVisual();
}

function mostrarSugestoes() {
    const input = document.getElementById('nomeAluno').value.toLowerCase();
    const div = document.getElementById('suggestions');
    if (!input) return div.innerHTML = '';
    
    const matches = Object.keys(dadosAlunos).filter(n => n.toLowerCase().includes(input));
    div.innerHTML = matches.slice(0, 5).map(n => 
        `<span class="suggestion-tag" onclick="document.getElementById('nomeAluno').value='${n}'; document.getElementById('suggestions').innerHTML='';">${n}</span>`
    ).join('');
}

function mostrarNotificacao(msg, tipo = 'success') {
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerHTML = `<i class="fas ${icons[tipo]}"></i><span>${msg}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.style.transform = 'translateX(0)', 10);
    setTimeout(() => { toast.style.transform = 'translateX(400px)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

function salvarXP() {
    const nomeInput = document.getElementById('nomeAluno').value.trim();
    const pontosInput = parseInt(document.getElementById('pontos').value) || 0;
    const motivoInput = document.getElementById('motivo').value.trim() || "Pontos atribuídos pelo professor";

    if (!nomeInput) {
        mostrarNotificacao("Por favor, digite ou selecione o nome do aluno.", "error");
        return;
    }
    if (pontosInput <= 0 || pontosInput > 1000) {
        mostrarNotificacao("Insira uma quantidade de XP válida (1 a 1000).", "error");
        return;
    }

    if (!dadosAlunos[nomeInput]) {
        dadosAlunos[nomeInput] = {
            xp: 0,
            nivel: 1,
            conquistas: 0,
            missoes: 0,
            ranking: 0,
            ofensiva: 1,
            senha: "123", 
            historico: []
        };
    }

    const nivelAntigo = dadosAlunos[nomeInput].nivel || 1;
    
   
    dadosAlunos[nomeInput].xp += pontosInput;
    dadosAlunos[nomeInput].nivel = Math.floor(dadosAlunos[nomeInput].xp / 1000) + 1;

    const dataAtual = new Date();
    const novaAtividade = {
        aluno: nomeInput,
        motivo: motivoInput,
        pontos: pontosInput,
        data: dataAtual.toLocaleDateString('pt-BR'),
        hora: dataAtual.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    
    dadosAlunos[nomeInput].historico.unshift(novaAtividade);
    historicoGeral.unshift(novaAtividade);
    totalPontosHoje += pontosInput;

    
    localStorage.setItem('gameficacao_alunos', JSON.stringify(dadosAlunos));
    localStorage.setItem('gameficacao_historico', JSON.stringify(historicoGeral));
    localStorage.setItem('gameficacao_totalHoje', totalPontosHoje);

    
    document.getElementById('totalPontosHoje').textContent = totalPontosHoje;
    document.getElementById('nomeAluno').value = "";
    document.getElementById('pontos').value = "";
    document.getElementById('motivo').value = "";
    
    atualizarLogVisual();

    if (dadosAlunos[nomeInput].nivel > nivelAntigo) {
        mostrarNotificacao(`🎉 ${nomeInput} subiu para o Nível ${dadosAlunos[nomeInput].nivel}!`, "success");
    } else {
        mostrarNotificacao(`⭐ +${pontosInput} XP enviado para ${nomeInput}!`, "success");
    }
}

function atualizarLogVisual() {
    document.getElementById('logCount').textContent = historicoGeral.length;
    document.getElementById('logEmpty').style.display = historicoGeral.length ? 'none' : 'block';
    document.getElementById('logList').innerHTML = historicoGeral.slice(0, 10).map(a => `
        <div class="log-item">
            <div class="log-icon"><i class="fas fa-user-check"></i></div>
            <div class="log-details">
                <div class="log-title"><strong>${a.aluno}</strong> <span class="log-points">+${a.pontos} XP</span></div>
                <div class="log-reason"><i class="fas fa-comment"></i> ${a.motivo}</div>
                <div class="log-time"><i class="far fa-clock"></i> ${a.data} às ${a.hora}</div>
            </div>
        </div>
    `).join('');
}


document.addEventListener("DOMContentLoaded", carregarDadosProfessor);