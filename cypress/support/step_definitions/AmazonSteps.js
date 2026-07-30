import {
    Given,
    When,
    Then
} from "@badeball/cypress-cucumber-preprocessor";

import amazonFunctions from "../../e2e/functions/AmazonFunctions";

Given("que acesso a página inicial da Amazon", () => {
    amazonFunctions.acessarPaginaInicial();
});

Given(
    "que pesquisei na Amazon pelo produto {string}",
    (produto) => {
        amazonFunctions.acessarPaginaInicial();
        amazonFunctions.pesquisarProduto(produto);
        amazonFunctions.validarResultadosDaPesquisa(produto);
    }
);

When("pesquiso pelo produto {string}", (produto) => {
    amazonFunctions.pesquisarProduto(produto);
});

When("consulto o primeiro produto encontrado", () => {
    amazonFunctions.abrirPrimeiroProduto();
});

Then("devo visualizar a página inicial da Amazon", () => {
    amazonFunctions.validarPaginaInicial();
});

Then(
    "devo visualizar resultados para o produto {string}",
    (produto) => {
        amazonFunctions.validarResultadosDaPesquisa(produto);
    }
);

Then("devo validar os detalhes do produto", () => {
    amazonFunctions.validarPaginaDeDetalhes();
});