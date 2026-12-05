
/* DESBLOQUEAR O SITE */

function entrar() {

    let senha = document.getElementById("senha").value;

    let mensagem = document.getElementById("mensagem");

    if (senha === "05062026") {

        document.getElementById("telaEntrada").style.display = "none";

        document.getElementById("telaHistoria").style.display = "flex";

        window.scrollTo(0, 0);

    } else {

        mensagem.textContent =
            "Palavra-passe incorreta. Tenta novamente ❤️";

    }

}


/* ENTRAR PRESSIONANDO ENTER */

document.getElementById("senha").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        entrar();
    }

});


/* ABRIR A GALERIA */

function mostrarGaleria() {

    document.getElementById("telaHistoria").style.display = "none";

    document.getElementById("telaGaleria").style.display = "flex";

    window.scrollTo(0, 0);

}


/* ABRIR A CARTA */


/* ABRIR A TELA DA CARTA */

function mostrarCarta() {

    document.getElementById("telaGaleria").style.display = "none";

    document.getElementById("telaCarta").style.display = "flex";

    window.scrollTo(0, 0);

}


/* REVELAR A CARTA */

function abrirCarta() {

    document.getElementById("envelope").style.display = "none";

    document.getElementById("botaoAbrir").style.display = "none";

    document.getElementById("cartaTexto").style.display = "block";

    window.scrollTo(0, 0);

}

