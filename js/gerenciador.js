window.onload = () => {
    listarItens();

    const params = new URLSearchParams(window.location.search);
    const index = params.get("editIndex");

    if (index !== null) {
        editarItem(Number(index));
    }
};
let editIndex = null; 

function salvarItem() {
    const codigo = document.getElementById("codigo").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (!codigo || !nome) {
        alert("Preencha código e nome!");
        return;
    }

    let itens = JSON.parse(localStorage.getItem("itens")) || [];

    if (editIndex === null) {
        const data = new Date().toISOString();
        const item = { codigo, nome, descricao, data };
        itens.push(item);
    } else {
        itens[editIndex].codigo = codigo;
        itens[editIndex].nome = nome;
        itens[editIndex].descricao = descricao;
        editIndex = null;
        document.getElementById("btnSalvar").textContent = "Salvar";
    }

    localStorage.setItem("itens", JSON.stringify(itens));

    limparFormulario();
    listarItens();
}

function limparFormulario() {
    document.getElementById("codigo").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("descricao").value = "";
    editIndex = null;
    document.getElementById("btnSalvar").textContent = "Salvar";
}

function listarItens() {
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    const tbody = document.getElementById("tabelaItensBody");
    tbody.innerHTML = "";

    itens.forEach((item, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.codigo}</td>
            <td>${item.nome}</td>
            <td>${item.descricao}</td>
            <td>${new Date(item.data).toLocaleDateString()}</td>
            <td class="space-x-2">
                <button 
                    class="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                    onclick="editarItem(${index})"
                    aria-label="Editar item ${item.nome}"
                >
                    Editar
                </button>
                <button 
                    class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
                    onclick="removerItem(${index})"
                    aria-label="Remover item ${item.nome}"
                >
                    Remover
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function editarItem(index) {
    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    const item = itens[index];

    document.getElementById("codigo").value = item.codigo;
    document.getElementById("nome").value = item.nome;
    document.getElementById("descricao").value = item.descricao;

    editIndex = index;

    document.getElementById("btnSalvar").textContent = "Atualizar";

    document.getElementById("nome").focus();
}

function removerItem(index) {
    if (!confirm("Tem certeza que deseja remover este item?")) return;

    let itens = JSON.parse(localStorage.getItem("itens")) || [];
    let removidos = JSON.parse(localStorage.getItem("removidos")) || [];

    const [itemRemovido] = itens.splice(index, 1);
    itemRemovido.dataSaida = new Date().toISOString();

    removidos.push(itemRemovido);

    localStorage.setItem("itens", JSON.stringify(itens));
    localStorage.setItem("removidos", JSON.stringify(removidos));

    listarItens();

    if (editIndex === index) {
        limparFormulario();
    }
}

window.onload = listarItens;