class AmazonPage {

    logoAmazon() {
        return cy.get("#nav-logo-sprites");
    }

    campoPesquisa() {
        return cy.get("#twotabsearchtextbox");
    }

    botaoPesquisar() {
        return cy.get("#nav-search-submit-button");
    }

    produtosEncontrados() {
        return cy.get(
            "[data-component-type='s-search-result']"
        );
    }

    primeiroProduto() {
        return this
            .produtosEncontrados()
            .first();
    }

    linksDosProdutos() {
        return cy.get(
            "[data-component-type='s-search-result'] a[href]"
        );
    }

    tituloProduto() {
        return cy.get("#productTitle");
    }
}

export default new AmazonPage();