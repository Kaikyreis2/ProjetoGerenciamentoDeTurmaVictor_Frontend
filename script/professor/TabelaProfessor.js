document.addEventListener("DOMContentLoaded", async function () {

    let parametros = {
        idTabela: 'tabelaProfessor',
        url: 'http://localhost:8080/AppCorporativaMavenWeb/professores',

        colunas: [
            { titulo: 'ID', dado: 'id' },
            { titulo: 'Nome', dado: 'nome' },
            { titulo: 'Email', dado: 'email' },
            { titulo: 'Telefone', dado: 'telefone' },
            { titulo: 'CPF', dado: 'cpf' },
            { titulo: 'CRP', dado: 'crp' },
        ],

        exibeEditar: true,
        idEnvio: 'id',

        exibeRemover: true,
        urlRemover: 'http://localhost:8080/AppCorporativaMavenWeb/professores',

        urlEditar: 'formulario.html?id='
    };

    await appCorporativa.criarTabela(parametros);
});
