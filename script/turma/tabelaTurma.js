document.addEventListener("DOMContentLoaded", async function () {

    let parametros = {
        idTabela: 'tabelaTurma',
        url: 'http://localhost:8080/AppCorporativaMavenWeb/turmas',

        colunas: [
            { titulo: 'ID', dado: 'id' },
            { titulo: 'Quantidade', dado: 'quantidade' },
            { titulo: 'Disciplina', dado: 'disciplina.nome' }
        ],

        exibeEditar: true,
        idEnvio: 'id',

        exibeRemover: true,
        urlRemover: 'http://localhost:8080/AppCorporativaMavenWeb/turmas',

        urlEditar: 'formulario.html?id='
    };

    await appCorporativa.criarTabela(parametros);
});
