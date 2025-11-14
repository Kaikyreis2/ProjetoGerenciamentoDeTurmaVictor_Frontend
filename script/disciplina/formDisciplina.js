document.addEventListener("DOMContentLoaded", async function () {

    let parametros = {
        idFormulario: 'formDisciplina',
        colunas: [
            { titulo: 'ID', dado: 'id', tipo: 'oculto' },
            { titulo: 'Nome', dado: 'nome', tipo: 'textoCurto', obrigatorio: true },
            { titulo: 'Créditos', dado: 'creditos', tipo: 'numero', obrigatorio: true },
        ],

        urlCadastrar: 'http://localhost:8080/AppCorporativaMavenWeb/disciplinas',
        urlEditar: 'http://localhost:8080/AppCorporativaMavenWeb/disciplinas',
        urlCargaDados: 'http://localhost:8080/AppCorporativaMavenWeb/disciplinas/id=',
    };

    appCorporativa.criarFormulario(parametros);
});
