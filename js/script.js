let faturamentoTotal = 0;
let totalVendas = 0;
let numeroPedido = 3; 

function registrarVenda() {
    
    let inputNome = document.getElementById("nome_produto");
    let inputValor = document.getElementById("valor_venda");
    
    let nomeDoProduto = inputNome.value.trim();
    let valorDaVenda = parseFloat(inputValor.value);

    if (nomeDoProduto === "") {
        alert("Por favor, insira o nome do produto.");
        return;
    }

    if (isNaN(valorDaVenda) || valorDaVenda <= 0) {
        alert("Por favor, insira um valor de venda válido.");
        return; 
    }

    faturamentoTotal += valorDaVenda; 
    totalVendas += 1; 

    document.getElementById("faturamento").innerText = faturamentoTotal.toFixed(2);
    document.getElementById("qtd_vendas").innerText = totalVendas;

    adicionarLinhaNaTabela(valorDaVenda, nomeDoProduto);

    inputNome.value = "";
    inputValor.value = "";
}


function adicionarLinhaNaTabela(valor, nomeProduto) {
    let tabela = document.querySelector(".historico tbody");
    let novaLinha = document.createElement("tr");
    let idFormatado = "#" + String(numeroPedido).padStart(3, '0');

    
    novaLinha.innerHTML = `
        <td>${idFormatado}</td>
        <td>${nomeProduto}</td>
        <td>R$ ${valor.toFixed(2)}</td>
        <td><span class="status-ok">Concluído</span></td>
    `;

    tabela.appendChild(novaLinha);
    numeroPedido++;
}