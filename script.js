function entrarPagina(){
    let pagina = document.getElementById("resultado").value;
    let nota1 = document.getElementById("resultado").value;
    let nota2 = document.getElementById("resultado").value;

    if(nota1 + nota2 <= 7){
        document.getElementById("resultado").innerHTML = "Você está reprovado!"
    }else{
        document.getElementById("resultado").innerHTML = "Você está aprovado!"
    }
}