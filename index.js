
let produtos = [

    { nome: "Headset HyperX", categoria: "headset", preco: 260, img: "https://m.media-amazon.com/images/I/71M1oC6V7yL.jpg" },
    { nome: "Headset Redragon", categoria: "headset", preco: 199, img: "https://m.media-amazon.com/images/I/61u48FEsJCL.jpg" },
    { nome: "Teclado Mecânico RGB", categoria: "teclado", preco: 350, img: "https://m.media-amazon.com/images/I/61CGHv6kmWL.jpg" },
    { nome: "Teclado Kumara", categoria: "teclado", preco: 280, img: "https://m.media-amazon.com/images/I/71k0C7LkZpL.jpg" },
    { nome: "Mouse Logitech", categoria: "hardware", preco: 120, img: "https://m.media-amazon.com/images/I/61LtuGzXeaL.jpg" },
    { nome: "Memória RAM 16GB", categoria: "hardware", preco: 420, img: "https://m.media-amazon.com/images/I/61+Gm3b6SSL.jpg" },
    { nome: "SSD 1TB Kingston", categoria: "hardware", preco: 499, img: "https://m.media-amazon.com/images/I/71UypkUjStL.jpg" }

]

let carrinho = []

function carregarHome() {

    let area = document.getElementById("homeProdutos")
    area.innerHTML = ""

    produtos.forEach((p, i) => {

        area.innerHTML += `

<div class="card">
<img src="${p.img}">
<h3>${p.nome}</h3>
<p class="preco">R$ ${p.preco}</p>
<button onclick="addCarrinho(${i})">Comprar</button>
</div>

`

    })

}

carregarHome()

function mostrarCategoria(categoria) {

    let area = document.getElementById("listaProdutos")
    area.innerHTML = ""

    produtos.filter(p => p.categoria === categoria).forEach((p, i) => {

        area.innerHTML += `

<div class="card">
<img src="${p.img}">
<h3>${p.nome}</h3>
<p class="preco">R$ ${p.preco}</p>
<button onclick="addCarrinho(${i})">Comprar</button>
</div>

`

    })

}

function addCarrinho(i) {

    carrinho.push(produtos[i])
    document.getElementById("cartCount").innerText = carrinho.length
    atualizarCarrinho()

}

function atualizarCarrinho() {

    let area = document.getElementById("itensCarrinho")
    area.innerHTML = ""
    let total = 0

    carrinho.forEach((item, i) => {

        area.innerHTML += `
<div class="itemCarrinho">
${item.nome} - R$ ${item.preco}
<button onclick="remover(${i})">X</button>
</div>
`

        total += item.preco

    })

    document.getElementById("total").innerText = "Total: R$ " + total

}

function remover(i) {

    carrinho.splice(i, 1)
    document.getElementById("cartCount").innerText = carrinho.length
    atualizarCarrinho()

}

function abrirCheckout() {

    if (carrinho.length == 0) {
        alert("Carrinho vazio")
        return
    }

    document.getElementById("checkout").style.display = "flex"

}

function finalizarCompra() {

    let nome = document.getElementById("nomeCliente").value
    let endereco = document.getElementById("enderecoCliente").value
    let pagamento = document.getElementById("pagamento").value

    if (nome == "" || endereco == "") {
        alert("Preencha todos os campos")
        return
    }

    let total = 0
    carrinho.forEach(p => total += p.preco)

    alert("Pedido realizado!\nCliente: " + nome + "\nPagamento: " + pagamento + "\nTotal: R$ " + total)

    let historico = JSON.parse(localStorage.getItem("historico")) || []

    historico.push({
        cliente: nome,
        total: total,
        data: new Date().toLocaleDateString(),
        itens: carrinho
    })

    localStorage.setItem("historico", JSON.stringify(historico))

    carrinho = []
    document.getElementById("cartCount").innerText = 0
    document.getElementById("itensCarrinho").innerHTML = ""
    document.getElementById("total").innerText = ""
    document.getElementById("checkout").style.display = "none"

    carregarHistorico()

}

function carregarHistorico() {

    let historico = JSON.parse(localStorage.getItem("historico")) || []
    let area = document.getElementById("listaHistorico")

    area.innerHTML = ""

    historico.forEach(h => {

        let itens = ""

        h.itens.forEach(i => {
            itens += i.nome + "<br>"
        })

        area.innerHTML += `

<div style="background:white;padding:15px;margin:10px 0">
<b>Data:</b> ${h.data}<br>
<b>Cliente:</b> ${h.cliente}<br>
<b>Total:</b> R$ ${h.total}<br>
<b>Itens:</b><br>${itens}
</div>

`

    })

}

function cadastrar() {

    let nome = document.getElementById("cadNome").value
    let email = document.getElementById("cadEmail").value
    let senha = document.getElementById("cadSenha").value

    if (nome == "" || email == "" || senha == "") {
        alert("Preencha todos os campos")
        return
    }

    document.getElementById("cadastroTela").style.display = "none"

}

window.onload = function () {

    document.getElementById("cadastroTela").style.display = "flex"
    carregarHistorico()

}

function abrirMenu() {
    document.getElementById("menu").classList.add("ativo")
}

function fecharMenu() {
    document.getElementById("menu").classList.remove("ativo")
}

function abrirCarrinho() {
    document.getElementById("carrinho").classList.add("ativo")
}

function fecharCarrinho() {
    document.getElementById("carrinho").classList.remove("ativo")
}

function abrirPagina(id) {

    document.querySelectorAll(".pagina").forEach(p => p.classList.remove("ativa"))
    document.getElementById(id).classList.add("ativa")

}

function buscar() {

    let texto = document.getElementById("pesquisa").value.toLowerCase()
    let area = document.getElementById("listaProdutos")
    area.innerHTML = ""

    produtos.filter(p => p.nome.toLowerCase().includes(texto)).forEach((p, i) => {

        area.innerHTML += `

<div class="card">
<img src="${p.img}">
<h3>${p.nome}</h3>
<p class="preco">R$ ${p.preco}</p>
<button onclick="addCarrinho(${i})">Comprar</button>
</div>

`

    })

    abrirPagina("produtos")

}

let slide = 0

function mudarSlide(n) {

    let totalSlides = document.querySelectorAll(".slide").length

    slide += n

    if (slide >= totalSlides) slide = 0
    if (slide < 0) slide = totalSlides - 1

    document.getElementById("slides").style.transform = "translateX(-" + slide * 100 + "%)"

}

setInterval(() => mudarSlide(1), 4000)