document.addEventListener("DOMContentLoaded", async function () {

    let parametros = {
        idFormulario: 'formTurma',
        colunas: [
            { titulo: 'ID', dado: 'id', tipo: 'oculto' },

            { titulo: 'Quantidade', dado: 'quantidade', tipo: 'numero', obrigatorio: true },

            {
                titulo: 'Disciplina',
                dado: 'disciplina',
                dadoExibicao: 'nome',
                urlConsulta: 'http://localhost:8080/AppCorporativaMavenWeb/disciplinas',
                tipo: 'relacionamento',
                obrigatorio: true
            },

            {
                titulo: 'Alunos',
                dado: 'alunos',
                dadoExibicao: 'nome',
                urlConsulta: 'http://localhost:8080/AppCorporativaMavenWeb/alunos',
                tipo: 'relacionamentoMultiplo',
                obrigatorio: false
            },
        ],

        urlCadastrar: 'http://localhost:8080/AppCorporativaMavenWeb/turmas',
        urlEditar: 'http://localhost:8080/AppCorporativaMavenWeb/turmas',
        urlCargaDados: 'http://localhost:8080/AppCorporativaMavenWeb/turmas/id=',
    };

    appCorporativa.criarFormulario(parametros);
});
