# language: pt

@amazon @detalhes
Funcionalidade: Detalhes de produtos da Amazon

  Como usuário da Amazon
  Quero consultar os detalhes de um produto
  Para obter informações antes de uma possível compra

  @regressivo @positivo
  Cenário: Consultar os detalhes do primeiro produto
    Dado que pesquisei na Amazon pelo produto "whey"
    Quando consulto o primeiro produto encontrado
    Então devo validar os detalhes do produto