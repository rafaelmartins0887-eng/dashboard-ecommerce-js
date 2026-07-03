# Dashboard de E-commerce (Front-end)

## Sobre o Projeto
Este projeto é um painel de controle (dashboard) web desenvolvido para o monitoramento de métricas de vendas de um e-commerce. A aplicação simula um ambiente corporativo, permitindo a visualização do faturamento, contagem de produtos vendidos e o registro de novas transações na interface do usuário. 

O código foi construído como um projeto prático para a consolidação de fundamentos web, aplicando os conceitos estruturais do primeiro semestre do curso de Análise e Desenvolvimento de Sistemas da FIAP. O objetivo principal é demonstrar a capacidade de estruturação semântica, organização de layouts flexíveis e a manipulação dinâmica de elementos na tela.

## Funcionalidades
* **Painel de Métricas:** Exibição em tempo real do faturamento total e da quantidade de itens vendidos.
* **Registro Dinâmico:** Formulário de interação para inserção de novas vendas, validando os dados de entrada (nome do produto e valor numérico).
* **Histórico de Transações:** Tabela atualizada automaticamente via script com as últimas vendas registradas, inserindo o status da compra e gerando IDs sequenciais (ex: #003, #004).
* **Layout Corporativo:** Interface limpa e responsiva estruturada com CSS Flexbox, separando a navegação lateral do conteúdo principal de métricas.

## Tecnologias Utilizadas
* **HTML5:** Tags semânticas (`<main>`, `<aside>`, `<section>`) para organização lógica do documento.
* **CSS3:** Estilização baseada em variáveis (`:root`), Flexbox para alinhamento de componentes, sombreamentos e transições de estado (`:hover`).
* **JavaScript:** Lógica de negócios, escuta de eventos e manipulação dinâmica do DOM (Document Object Model).

## Como Executar o Projeto
Por ser uma aplicação puramente Front-end (Client-side), não é necessária a instalação de dependências ou servidores locais.
1. Faça o clone deste repositório na sua máquina.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` em qualquer navegador web moderno.
