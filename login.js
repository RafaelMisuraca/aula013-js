const iptEmail = document.getElementById('email')
const iptSenha = document.getElementById('senha')
const btnlogar = document.getElementById('btnlogar')

const usuario = localStorage.getItem(iptEmail)

btnlogar.addEventListener('click', (e) =>{
    e.preventDefault()
    logar()
})


function logar() {
    const dados_usuario = localStorage.getItem('cadastro_usuarios')
    const objeto_usuario = JSON.parse(dados_usuario)
    if(iptEmail.value == objeto_usuario.email && iptSenha.value == objeto_usuario.senha){
        alert("Acesso Autorizado!")
        window.location.href = 'index.html'
    } else {
        alert('Email ou senha incorretos')
    }
}