# language: pt

@amazon @busca
Funcionalidade: Pesquisa de produtos na Amazon

  Como usuário da Amazon
  Quero pesquisar diferentes produtos
  Para visualizar as opções disponíveis para compra

  @regressivo @positivo
  Esquema do Cenário: Pesquisar produtos com sucesso
    Dado que acesso a página inicial da Amazon
    Quando pesquiso pelo produto "<produto>"
    Então devo visualizar resultados para o produto "<produto>"

    Exemplos:
      | produto   |
      | whey      |
      | creatina  |
      | vitamina c|