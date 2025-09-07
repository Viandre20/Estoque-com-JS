function addProduct() {
    const nome = document.getElementById('name').value;
    const marca = document.getElementById('marca').value;
    const valor = parseFloat(document.getElementById('valor').value);
    const quantidade = parseInt(document.getElementById('quantidade').value);

    if (!nome || !marca || isNaN(valor) || isNaN(quantidade)) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    if (valor <= 0 || quantidade <= 0) {
        alert("O valor e a quantidade devem ser números maiores que 0.");
        return;
    }

    const tableBody = document.getElementById('lista');
    const rowId = 'produto_' + Date.now();
    const newRow = tableBody.insertRow();
    newRow.id = rowId;

    newRow.innerHTML = `
        <td>${nome}</td>
        <td>${marca}</td>
        <td>R$ ${valor.toFixed(2)}</td>
        <td>${quantidade}</td>
        <td>
            <button class="edit-btn" onclick="editProduct('${rowId}')">Editar</button>
            <button class="remove-btn" onclick="removeProduct('${rowId}')">Remover</button>
        </td>
    `;

    document.getElementById('name').value = '';
    document.getElementById('marca').value = '';
    document.getElementById('valor').value = '';
    document.getElementById('quantidade').value = '';
}

function editProduct(rowId) {
    const row = document.getElementById(rowId);
    const cells = row.getElementsByTagName('td');

    const nome = cells[0].innerText;
    const marca = cells[1].innerText;
    const valor = cells[2].innerText.replace('R$ ', '');
    const quantidade = cells[3].innerText;

    cells[0].innerHTML = `<input type="text" id="edit-name-${rowId}" value="${nome}">`;
    cells[1].innerHTML = `<input type="text" id="edit-marca-${rowId}" value="${marca}">`;
    cells[2].innerHTML = `<input type="number" id="edit-valor-${rowId}" value="${valor}" step="0.01">`;
    cells[3].innerHTML = `<input type="number" id="edit-quantidade-${rowId}" value="${quantidade}">`;

    cells[4].innerHTML = `
        <button class="save-btn" onclick="saveProduct('${rowId}')">Salvar</button>
        <button class="cancel-btn" onclick="cancelEdit('${rowId}', '${nome}', '${marca}', '${valor}', '${quantidade}')">Cancelar</button>
    `;
}

function saveProduct(rowId) {
    const nome = document.getElementById(`edit-name-${rowId}`).value;
    const marca = document.getElementById(`edit-marca-${rowId}`).value;
    const valor = parseFloat(document.getElementById(`edit-valor-${rowId}`).value);
    const quantidade = parseInt(document.getElementById(`edit-quantidade-${rowId}`).value);

    if (!nome || !marca || isNaN(valor) || isNaN(quantidade)) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }
    if (valor <= 0 || quantidade <= 0) {
        alert("O valor e a quantidade devem ser números maiores que 0.");
        return;
    }

    const row = document.getElementById(rowId);
    row.innerHTML = `
        <td>${nome}</td>
        <td>${marca}</td>
        <td>R$ ${valor.toFixed(2)}</td>
        <td>${quantidade}</td>
        <td>
            <button class="edit-btn" onclick="editProduct('${rowId}')">Editar</button>
            <button class="remove-btn" onclick="removeProduct('${rowId}')">Remover</button>
        </td>
    `;
}

function cancelEdit(rowId, nome, marca, valor, quantidade) {
    const row = document.getElementById(rowId);
    row.innerHTML = `
        <td>${nome}</td>
        <td>${marca}</td>
        <td>R$ ${parseFloat(valor).toFixed(2)}</td>
        <td>${quantidade}</td>
        <td>
            <button class="edit-btn" onclick="editProduct('${rowId}')">Editar</button>
            <button class="remove-btn" onclick="removeProduct('${rowId}')">Remover</button>
        </td>
    `;
}

function removeProduct(rowId) {
    const rowToRemove = document.getElementById(rowId);
    if (rowToRemove) {
        rowToRemove.remove();
    }
}