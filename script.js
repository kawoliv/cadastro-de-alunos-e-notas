const alunos = [];

function adicionarAluno() {
    const nome = document.getElementById('nome').value.trim();
    const nota = parseFloat(document.getElementById('nota').value);

    if (nome === '' || isNaN(nota) || nota < 0 || nota > 10) {
        alert("Digite um nome válido e uma nota entre 0 e 10.");
        return;
    }

    const aluno = { nome, nota };
    alunos.push(aluno);

    document.getElementById('nome').value = '';
    document.getElementById('nota').value = '';
    
    atualizarDados();
}

function atualizarDados() {
    // Atualizar contador
    document.getElementById('contador').textContent = alunos.length;

    // Calcular média com reduce
    const soma = alunos.reduce((acc, aluno) => acc + aluno.nota, 0);s
    const media = (soma / alunos.length).toFixed(2);
    document.getElementById('media').textContent = media;

    // Verifica se algum aluno tirou 10
    const nota10 = alunos.some(aluno => aluno.nota === 10);
    document.getElementById('nota10').textContent = nota10 ? "Sim" : "Não";

    // Lista de recuperação
    const lista = document.getElementById('lista-recuperacao');
    lista.innerHTML = '';
    const recuperacao = alunos.filter(aluno => aluno.nota < 6);

    recuperacao.forEach(aluno => {
        const item = document.createElement('li');
        item.textContent = `${aluno.nome} - Nota: ${aluno.nota}`;
        lista.appendChild(item);
    });
}
