

let alunoLogado = localStorage.getItem('gameficacao_alunoLogado');
let dadosAlunos = {};

function carregarDadosAluno() {
    const saved = localStorage.getItem('gameficacao_alunos');
    dadosAlunos = saved ? JSON.parse(saved) : {};

    if (!alunoLogado) {
        if(document.getElementById('alunoLogado')) document.getElementById('alunoLogado').innerHTML = "Visitante";
        if(document.getElementById('nomeAluno')) document.getElementById('nomeAluno').innerHTML = "Estudante";
        return;
    }

    if (!dadosAlunos[alunoLogado]) {
        dadosAlunos[alunoLogado] = { 
            xp: 0, 
            nivel: 1, 
            conquistas: 0, 
            missoes: 0, 
            ranking: 0, 
            ofensiva: 1, 
            historico: []
        };
        localStorage.setItem('gameficacao_alunos', JSON.stringify(dadosAlunos));
    }
    
    atualizarRankings();
    atualizarDashboard();
}

function atualizarRankings() {
    if (Object.keys(dadosAlunos).length === 0) return;

   
    const rankingArray = Object.entries(dadosAlunos)
        .map(([nome, dados]) => ({ nome, xp: dados.xp }))
        .sort((a, b) => b.xp - a.xp);
    
    rankingArray.forEach((aluno, index) => {
        if (dadosAlunos[aluno.nome]) {
            dadosAlunos[aluno.nome].ranking = index + 1;
        }
    });

    localStorage.setItem('gameficacao_alunos', JSON.stringify(dadosAlunos));
}

function atualizarDashboard() {
    const aluno = dadosAlunos[alunoLogado];
    if (!aluno) return;
    
    if(document.getElementById('nomeAluno')) document.getElementById('nomeAluno').innerHTML = alunoLogado.split(' ')[0];
    if(document.getElementById('alunoLogado')) document.getElementById('alunoLogado').innerHTML = alunoLogado;
    if(document.getElementById('welcomeEmoji')) document.getElementById('welcomeEmoji').innerHTML = '👩‍🎓';
    if(document.getElementById('pontosXP')) document.getElementById('pontosXP').textContent = aluno.xp;
    
   
    const nivel = Math.floor(aluno.xp / 1000) + 1;
    const xpNoNivel = aluno.xp % 1000;
    const xpNecessario = 1000;
    const percentual = (xpNoNivel / xpNecessario) * 100;
    
    if(document.getElementById('nivelAtual')) document.getElementById('nivelAtual').textContent = String(nivel).padStart(2, '0');
    if(document.getElementById('nivelBadge')) document.getElementById('nivelBadge').innerHTML = `<i class="fas fa-crown"></i> Nível ${String(nivel).padStart(2, '0')}`;
    
    if(document.getElementById('percent-text')) document.getElementById('percent-text').textContent = `${Math.floor(percentual)}%`;
    if(document.getElementById('barraProgresso')) document.getElementById('barraProgresso').style.width = `${percentual}%`;
    
    const xpFaltante = xpNecessario - xpNoNivel;
    if(document.getElementById('xp-faltante')) document.getElementById('xp-faltante').textContent = xpFaltante;
    if(document.getElementById('proximoNivel')) document.getElementById('proximoNivel').textContent = nivel + 1;
    
    if(document.getElementById('ranking')) document.getElementById('ranking').textContent = aluno.ranking > 0 ? `#${aluno.ranking}` : '--';
    if(document.getElementById('ofensiva')) document.getElementById('ofensiva').textContent = aluno.ofensiva || 0;
    if(document.getElementById('conquistas')) document.getElementById('conquistas').textContent = aluno.conquistas || 0;
    if(document.getElementById('missoes')) document.getElementById('missoes').textContent = aluno.historico ? aluno.historico.length : 0;
    
    atualizarListaAtividades();
}

function atualizarListaAtividades() {
    const aluno = dadosAlunos[alunoLogado];
    const lista = document.getElementById('listaAtividades');
    if (!lista) return;
    
    if (!aluno || !aluno.historico || aluno.historico.length === 0) {
        lista.innerHTML = `
            <div class="activity-empty">
                <i class="fas fa-history"></i>
                <p>Nenhuma atividade recente</p>
                <small>As atividades enviadas pelo professor aparecerão aqui!</small>
            </div>
        `;
        return;
    }
    
    lista.innerHTML = aluno.historico.slice(0, 5).map(ativ => `
        <div class="activity-item">
            <div class="activity-icon">🎯</div>
            <div class="activity-details">
                <div class="activity-title">${ativ.motivo}</div>
                <div class="activity-meta">
                    <span><i class="fas fa-star"></i> +${ativ.pontos} XP</span>
                    <span><i class="far fa-clock"></i> ${ativ.data} às ${ativ.hora}</span>
                </div>
            </div>
        </div>
    `).join('');
}


window.addEventListener('storage', function(e) {
    if (e.key === 'gameficacao_alunos' || e.key === 'gameficacao_alunoLogado') {
        alunoLogado = localStorage.getItem('gameficacao_alunoLogado');
        carregarDadosAluno();
    }
});

document.addEventListener("DOMContentLoaded", carregarDadosAluno);