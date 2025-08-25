const iptName = document.getElementById('nome')
const iptEmail = document.getElementById('email')
const iptConfEmail = document.getElementById('confemail')
const iptSenha = document.getElementById('senha')
const btnCadastro = document.getElementById('btcadastrar')
const msgEmail = document.getElementById('msgemail')

 


iptConfEmail.addEventListener('change', () => {
    msgEmail.innerText = ""
    if (iptEmail.value != iptConfEmail.value){
        msgEmail.innerText = 'Os emails não são iguais'
        statusEmail = false
    } else {
        msgEmail.innerText = ""
        statusEmail = true
    }
})

btnCadastro.addEventListener('click', (e) => {
    e.preventDefault()
    if (statusEmail != true){
        return alert('Emails não coincidem!')
    } else {
        cadastrar_usuario()
    }
})

function cadastrar_usuario() {
    let novo_usuario = {
        nome: iptName.value,
        email: iptEmail.value,
        senha: iptSenha.value
    }

    const objeto_convertido = JSON.stringify(novo_usuario)
    localStorage.setItem('cadastro_usuarios', objeto_convertido)

    iptName.value = ''
    iptEmail.value = ''
    iptConfEmail.value = ''
    iptSenha.value = ''

    window.location.href = 'login.html'
}

