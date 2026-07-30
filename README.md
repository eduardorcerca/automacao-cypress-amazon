# Automação Cypress Amazon

Projeto de automação web da Amazon Brasil desenvolvido com JavaScript, Cypress, Cucumber e Gherkin.

A suíte valida o acesso à página inicial, pesquisas por diferentes produtos e a consulta dos detalhes de um produto.

## Tecnologias

- JavaScript
- Node.js 22
- npm
- Cypress 15
- Cucumber
- Gherkin
- Esbuild
- Page Objects
- Screenshots
- Vídeos

## Arquitetura

O projeto utiliza o fluxo:

```text
Feature
  → Step Definitions
    → Functions
      → Pages
        → Cypress
```

### Pages

As Pages contêm somente os seletores dos elementos:

```javascript
class AmazonPage {

    campoPesquisa() {
        return cy.get("#twotabsearchtextbox");
    }

    produtosEncontrados() {
        return cy.get(
            "[data-component-type='s-search-result']"
        );
    }
}

export default new AmazonPage();
```

### Functions

As Functions contêm as interações e a lógica da automação:

```javascript
pesquisarProduto(produto) {
    amazonPage
        .campoPesquisa()
        .should("be.visible")
        .and("be.enabled")
        .clear()
        .type(produto)
        .type("{enter}");
}
```

### Step Definitions

Os Steps ligam os cenários Gherkin às Functions:

```javascript
When("pesquiso pelo produto {string}", (produto) => {
    amazonFunctions.pesquisarProduto(produto);
});
```

### Features

As Features descrevem o comportamento esperado em Gherkin e estão separadas por funcionalidade.

## Estrutura do projeto

```text
automacao-cypress-amazon
├── cypress
│   ├── e2e
│   │   ├── features
│   │   │   ├── pagina_inicial.feature
│   │   │   ├── pesquisa_produtos.feature
│   │   │   └── detalhes_produto.feature
│   │   ├── functions
│   │   │   └── AmazonFunctions.js
│   │   └── pages
│   │       └── AmazonPage.js
│   ├── fixtures
│   └── support
│       ├── step_definitions
│       │   └── AmazonSteps.js
│       ├── commands.js
│       └── e2e.js
├── .cypress-cucumber-preprocessorrc.json
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Cenários implementados

A suíte possui cinco execuções distribuídas em três Features.

### Página inicial

Arquivo:

```text
cypress/e2e/features/pagina_inicial.feature
```

Cenário:

```gherkin
@paginaInicial @smoke @positivo
Cenário: Acessar a página inicial da Amazon
```

Valida:

- Acesso à Amazon Brasil
- Exibição do logotipo
- Exibição do campo de pesquisa
- Disponibilidade do botão de pesquisa

### Pesquisa de produtos

Arquivo:

```text
cypress/e2e/features/pesquisa_produtos.feature
```

O Esquema do Cenário executa pesquisas por:

- whey
- creatina
- vitamina C

```gherkin
@busca @regressivo @positivo
Esquema do Cenário: Pesquisar produtos com sucesso
```

Valida:

- Preenchimento do campo de pesquisa
- Envio da busca com Enter
- Navegação para a listagem
- Presença de resultados
- Presença do termo pesquisado

### Detalhes do produto

Arquivo:

```text
cypress/e2e/features/detalhes_produto.feature
```

Cenário:

```gherkin
@detalhes @regressivo @positivo
Cenário: Consultar os detalhes do primeiro produto
```

Valida:

- Pesquisa por whey
- Presença de links de produtos
- URL válida de produto
- Resposta HTTP da página
- Presença do título do produto

A consulta utiliza `cy.request()` porque as páginas de produto da Amazon podem manter scripts e recursos externos carregando continuamente, impedindo o evento `load` esperado pelo Cypress.

## Pré-requisitos

- Node.js 20, 22 ou 24+
- npm
- Google Chrome, Microsoft Edge ou Mozilla Firefox
- IntelliJ IDEA, WebStorm ou outro editor JavaScript
- Plugin Gherkin

Verifique:

```powershell
node --version
npm.cmd --version
git --version
```

## Instalação

Clone:

```powershell
git clone https://github.com/eduardorcerca/automacao-cypress-amazon.git
```

Entre no projeto:

```powershell
cd automacao-cypress-amazon
```

Instale:

```powershell
npm.cmd install
```

Verifique o Cypress:

```powershell
npx.cmd cypress verify
```

## Configuração

Arquivo:

```text
cypress.config.js
```

URL principal:

```javascript
baseUrl: "https://www.amazon.com.br"
```

Tempos configurados:

```javascript
defaultCommandTimeout: 20000,
pageLoadTimeout: 120000,
requestTimeout: 30000,
responseTimeout: 30000
```

## Abrir o Cypress

```powershell
npm.cmd run cy:open
```

Na interface:

```text
E2E Testing
→ Chrome
→ Start E2E Testing
→ Selecionar uma Feature
```

## Executar a suíte completa

```powershell
npm.cmd run cy:chrome
```

Ou:

```powershell
npm.cmd run cy:run
```

## Executar por tags

Página inicial:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@paginaInicial"
```

Pesquisas:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@busca"
```

Detalhes:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@detalhes"
```

Smoke:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@smoke"
```

Regressão:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@regressivo"
```

Cenários positivos:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@positivo"
```

Toda a Amazon:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@amazon"
```

Combinação:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@amazon and @positivo"
```

Exclusão:

```powershell
npx.cmd cypress run --browser chrome --env TAGS="@amazon and not @detalhes"
```

## Executar uma Feature

Página inicial:

```powershell
npx.cmd cypress run --browser chrome --spec "cypress/e2e/features/pagina_inicial.feature"
```

Pesquisas:

```powershell
npx.cmd cypress run --browser chrome --spec "cypress/e2e/features/pesquisa_produtos.feature"
```

Detalhes:

```powershell
npx.cmd cypress run --browser chrome --spec "cypress/e2e/features/detalhes_produto.feature"
```

## Navegadores

Chrome:

```powershell
npm.cmd run cy:chrome
```

Firefox:

```powershell
npm.cmd run cy:firefox
```

Edge:

```powershell
npm.cmd run cy:edge
```

## Evidências

Screenshots de falhas:

```text
cypress/screenshots
```

Vídeos:

```text
cypress/videos
```

Downloads:

```text
cypress/downloads
```

Essas pastas são ignoradas pelo Git.

## Observações sobre a Amazon

A Amazon é uma aplicação externa e pode apresentar:

- CAPTCHA
- Bloqueios contra automação
- Alterações de layout
- Conteúdo personalizado por localização
- Resultados patrocinados
- Carregamento contínuo de recursos

Esses comportamentos podem afetar a execução sem representar necessariamente uma falha no código da automação.

## Boas práticas

- Manter seletores nas Pages.
- Manter lógica e interações nas Functions.
- Manter Step Definitions curtos.
- Separar Features por funcionalidade.
- Criar cenários independentes.
- Preferir seletores estáveis.
- Utilizar as tentativas automáticas do Cypress.
- Evitar esperas fixas desnecessárias.
- Utilizar tags para organizar execuções.
- Não versionar `node_modules`.
- Não versionar screenshots e vídeos.
- Não armazenar dados sensíveis.