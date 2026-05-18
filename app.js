'use strict'

import { getContatos, getContato, postContato, putContato, deleteContato } from "./contatos.js"


async function handleClick() {

    const contato = {
        "nome": document.getElementById('nome').value.trim(),
        "celular": document.getElementById('celular').value.trim(),
        'foto': document.getElementById('foto').value.trim(),
        'email': document.getElementById('email').value.trim(),
        'endereco': document.getElementById('endereco').value.trim(),
        "cidade": document.getElementById('cidade').value.trim()
    }
    if (contato.nome == "" || contato.celular == "" || contato.foto == "", contato.email == "" || contato.endereco == "" || contato.cidade == "") {
        alert("Preencha os Campos!")
        return
    }
    await postContato(contato)
    carregarContatos()
}

async function carregarContatos() {
    const contatos = await getContatos()

    tbody.replaceChildren()

    contatos.forEach(criarLinha)
    function criarLinha(contato) {

        const tr = document.createElement('tr')

        const tdId = document.createElement('td')
        tdId.textContent = contato.id

        const tdNome = document.createElement('td')
        tdNome.textContent = contato.nome

        const tdCelular = document.createElement('td')
        tdCelular.textContent = contato.celular

        const tdFoto = document.createElement('td')

        const img = document.createElement('img')
        img.src = contato.foto
        img.width = 50

        tdFoto.appendChild(img)

        const tdEmail = document.createElement('td')
        tdEmail.textContent = contato.email

        const tdEndereco = document.createElement('td')
        tdEndereco.textContent = contato.endereco

        const tdCidade = document.createElement('td')
        tdCidade.textContent = contato.cidade

        tr.appendChild(tdId)
        tr.appendChild(tdNome)
        tr.appendChild(tdCelular)
        tr.appendChild(tdFoto)
        tr.appendChild(tdEmail)
        tr.appendChild(tdEndereco)
        tr.appendChild(tdCidade)

        const tdAcoes = document.createElement('td')

        const btnUpdate = document.createElement('button')
        btnUpdate.textContent = 'Editar'

        btnUpdate.addEventListener('click', () => {

            document.getElementById('nome').value = contato.nome
            document.getElementById('celular').value = contato.celular
            document.getElementById('foto').value = contato.foto
            document.getElementById('email').value = contato.email
            document.getElementById('endereco').value = contato.endereco
            document.getElementById('cidade').value = contato.cidade
        })

        const btnDelete = document.createElement('button')
        btnDelete.textContent = 'Excluir'

        btnDelete.addEventListener('click', async () => {

            await deleteContato(contato.id)

            carregarContatos()
        })

        tdAcoes.appendChild(btnUpdate)
        tdAcoes.appendChild(btnDelete)

        tr.appendChild(tdAcoes)


        tbody.appendChild(tr)
    }
}


carregarContatos()


btn.addEventListener('click', handleClick)

// console.table( await getContatos())
// console.table( await getContato(2))
// console.table( await postContato(novoContato))
// console.table(await putContato(33, novoContato))
// console.table(await deleteContato())

