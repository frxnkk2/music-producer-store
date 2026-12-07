const buscador = document.getElementById("buscador");

buscador.addEventListener("keyup", function () {

    let texto = buscador.value.toLowerCase();

    console.log("Buscar: " + texto);

});