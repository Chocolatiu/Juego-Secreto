    //Variables en este caso esta caja (variable) es más compleja es un objeto
    let numeroSecreto = 0;
    let intentos = 0;
    let listaNumerosSorteados = [];
    let cantidadMaximaNumerosElegibles = 10;


    function inyectarTextoElemento(elemento, texto){
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;
        return;  
    }

    
    function verificarIntento(){
        let numeroElegido =parseInt(document.getElementById("numeroIngresado").value);
        console.log(numeroSecreto);
        if (numeroElegido===numeroSecreto){
            inyectarTextoElemento("p", `Felicidades acertaste en ${intentos} ${(intentos===1) ? "vez" : "veces"}`);
            document.getElementById('reiniciar').removeAttribute('disabled');
        } else{
            //El usuario no acertó
            if(numeroElegido > numeroSecreto){
                inyectarTextoElemento("p", "Error, el número secreto es menor");
            } else {
                inyectarTextoElemento("p", "Error, el  secreto es mayor");
            }
            intentos++
            limpiarCampo();
        }
        return;
    }

//declaración de funciones
    function limpiarCampo(){
        document.querySelector('#numeroIngresado').value = '';
        return;
    }

        function generarNumeroSecreto(){
            let numeroGenerado = Math.floor(Math.random()*cantidadMaximaNumerosElegibles)+1;
            console.log(listaNumerosSorteados);
            console.log(numeroGenerado);
            //Ya sorteamos todos los números?
            if (listaNumerosSorteados.length == cantidadMaximaNumerosElegibles) {
            inyectarTextoElemento('p', 'Ya se sortearon todos los números posibles');
            }else{
            //si el numero generado está en la lista hago algo, si no, me comporto como lo venía haciendo, es decir estoy disponible para elsorteo
            if (listaNumerosSorteados.includes(numeroGenerado)) {
                return generarNumeroSecreto();
                }else{
                listaNumerosSorteados.push(numeroGenerado);
                return numeroGenerado;
                }
            }
        }

function condicionesIniciales(){
    inyectarTextoElemento("h1", "El juego del calamar");
    inyectarTextoElemento("p", `Dame un número del 1 al ${cantidadMaximaNumerosElegibles}`);
    numeroSecreto = generarNumeroSecreto();
    intentos=1;
    return;
}

function reiniciarJuego() {
        //limpiar caja
        limpiarCampo();
        //indicar mensaje de seleccionar número
        condicionesIniciales();
        //generar el número aleatorio
        
        //deshabilitar el botón de reiniciar 
        document.querySelector('#reiniciar').setAttribute('disabled', 'true');
        //reiniciar el contador de intentos 
        return;     
    }

//llamado de funciones
    condicionesIniciales();





// Selecciona el elemento H1 del DOM
    //let titulo = document.querySelector('h1');

// Modifica el contenido del elemento H1
   // titulo.innerHTML = 'Juego del número secreto';

// Selecciona el elemento P del DOM
//let parrafo = document.querySelector('p');

// Modifica el contenido del elemento P
    //parrafo.innerHTML = 'Indica un número del 1 al 10'; 
