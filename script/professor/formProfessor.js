document.addEventListener("DOMContentLoaded", async function () {

    let parametros = {
        idFormulario: 'formProfessor',
        colunas: [
            { titulo: 'ID', dado: 'id', tipo: 'oculto' },
            { titulo: 'Nome', dado: 'nome', tipo: 'textoCurto', obrigatorio: true },
            { titulo: 'Email', dado: 'email', tipo: 'textoCurto', obrigatorio: true },
            { titulo: 'Telefone', dado: 'telefone', tipo: 'textoCurto', obrigatorio: true },
            { titulo: 'CPF', dado: 'cpf', tipo: 'textoCurto', obrigatorio: true },
            { titulo: 'CRP', dado: 'crp', tipo: 'textoCurto', obrigatorio: true },
        ],

        urlCadastrar: 'http://localhost:8080/AppCorporativaMavenWeb/professores',
        urlEditar: 'http://localhost:8080/AppCorporativaMavenWeb/professores',
        urlCargaDados: 'http://localhost:8080/AppCorporativaMavenWeb/professores/id=',
    };

    appCorporativa.criarFormulario(parametros);
});
