import amazonPage from "../pages/AmazonPage";

class AmazonFunctions {

    acessarPaginaInicial() {
        cy.visit("/", {
            timeout: 120000,
            failOnStatusCode: false
        });

        cy.location("hostname", {
            timeout: 120000
        }).should("include", "amazon.com.br");
    }

    validarPaginaInicial() {
        amazonPage
            .logoAmazon()
            .should("be.visible");

        amazonPage
            .campoPesquisa()
            .should("be.visible")
            .and("be.enabled");

        amazonPage
            .botaoPesquisar()
            .should("be.visible");
    }

    pesquisarProduto(produto) {
        amazonPage
            .campoPesquisa()
            .should("be.visible")
            .and("be.enabled")
            .clear()
            .type(produto)
            .type("{enter}");

        cy.location("pathname", {
            timeout: 120000
        }).should("include", "/s");
    }

    validarResultadosDaPesquisa(produto) {
        cy.url()
            .should("include", "/s")
            .and("include", "k=");

        amazonPage
            .produtosEncontrados()
            .should("have.length.greaterThan", 0);

        amazonPage
            .primeiroProduto()
            .should("be.visible");

        cy.get("body")
            .invoke("text")
            .then((textoDaPagina) => {
                expect(
                    textoDaPagina.toLowerCase()
                ).to.include(produto.toLowerCase());
            });
    }

    abrirPrimeiroProduto() {
        amazonPage
            .linksDosProdutos()
            .filter((indice, elemento) => {
                const href =
                    elemento.getAttribute("href") || "";

                const linkDireto =
                    href.includes("/dp/")
                    || href.includes("/gp/product/");

                const linkPatrocinado =
                    href.includes("/sspa/click");

                return linkDireto || linkPatrocinado;
            })
            .should("have.length.greaterThan", 0)
            .first()
            .then(($link) => {
                const href = $link.attr("href");

                expect(
                    href,
                    "O produto deveria possuir um link"
                ).to.be.a("string").and.not.be.empty;

                cy.wrap($link)
                    .invoke("removeAttr", "target")
                    .click();
            });

        cy.location("pathname", {
            timeout: 120000
        }).should((caminhoAtual) => {
            const paginaDeProduto =
                caminhoAtual.includes("/dp/")
                || caminhoAtual.includes("/gp/product/");

            expect(
                paginaDeProduto,
                "A URL deveria pertencer a uma página de produto"
            ).to.equal(true);
        });
    }

    validarPaginaDeDetalhes() {
        amazonPage
            .tituloProduto()
            .should("be.visible")
            .invoke("text")
            .then((titulo) => {
                expect(
                    titulo.trim(),
                    "O produto deveria possuir um título"
                ).not.to.equal("");
            });
    }
}

export default new AmazonFunctions();