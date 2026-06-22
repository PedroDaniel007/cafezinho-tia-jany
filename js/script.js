const botao = document.getElementById("mostrarPromo");
const promocao = document.getElementById("textoPromo");

botao.addEventListener("click", () => {

    if(promocao.hidden){

        promocao.hidden = false;
        botao.textContent = "Ocultar Promoção";

    }else{

        promocao.hidden = true;
        botao.textContent = "Ver Promoção";

    }

});