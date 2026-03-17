function abrirWhatsapp(servico){

const numero = "5547991343762"

const mensagem = `Olá! Vim pelo site da Yuri Soundcar e gostaria de um orçamento para ${servico}.`

const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`

window.open(url, "_blank")

}

function iniciarContador(){

const counters = document.querySelectorAll(".counter")

counters.forEach(counter => {

let count = 0
const target = +counter.getAttribute("data-target")

const update = () => {

const increment = target / 100

if(count < target){

count += increment
counter.innerText = Math.ceil(count)

requestAnimationFrame(update)

}else{

setTimeout(()=>{
count = 0
counter.innerText = 0
update()
},2000)

}

}

update()

})

}

iniciarContador()