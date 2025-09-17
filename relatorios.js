function atualizarRelatorioMes() {
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    const tbody = document.querySelector("#tabelaRelatorioMes tbody");
    tbody.innerHTML = "";

    const mesAtual = new Date().getMonth();
    const anoAtual = new Date().getFullYear();

    itens
        .filter(item => {
            // Aqui transformamos a data salva em Date para comparar mês e ano
            const dataItem = new Date(item.data);
            return dataItem.getMonth() === mesAtual && dataItem.getFullYear() === anoAtual;
        })
        .forEach((item, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td class="py-2 px-4 border-b">${item.codigo}</td>
                <td class="py-2 px-4 border-b">${item.nome}</td>
                <td class="py-2 px-4 border-b">${item.descricao}</td>
                <td class="py-2 px-4 border-b">${new Date(item.data).toLocaleDateString()}</td>
                <td class="py-2 px-4 border-b">
                    <button 
                        class="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                        onclick="editarItemRelatorio(${index})"
                        aria-label="Editar item ${item.nome}"
                    >
                        Editar
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
}

function atualizarRelatorioSaida() {
    let removidos = JSON.parse(localStorage.getItem("removidos")) || [];
    const tbody = document.querySelector("#tabelaRelatorioSaida tbody");
    tbody.innerHTML = "";

    removidos.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td class="py-2 px-4 border-b">${item.codigo}</td>
            <td class="py-2 px-4 border-b">${item.nome}</td>
            <td class="py-2 px-4 border-b">${item.descricao}</td>
            <td class="py-2 px-4 border-b">${new Date(item.dataSaida).toLocaleDateString()}</td>
            <td class="py-2 px-4 border-b">
                <button 
                    class="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
                    onclick="editarItemSaida('${item.codigo}')">
                    Editar
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// (opcional) Funções vazias só para não dar erro quando clicar em Editar
function editarItemRelatorio(index) {
    alert("Editar item do relatório de entrada (índice " + index + ")");
}

function editarItemSaida(codigo) {
    alert("Editar item de saída com código " + codigo);
}