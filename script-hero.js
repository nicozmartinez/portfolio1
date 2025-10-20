const textoCompleto = document.getElementById('texto');  // elemento donde se escribiraa el texto

const textoIncorrecto = "Joaquin Centeno Martinez";  // texto incorrecto
const textoCorrecto = "Joaquín Zenteno Martínez";  // texto correcto
let indice = 0;  

 
function escribirIncorrecto() {
  if (indice < textoIncorrecto.length) {
    textoCompleto.textContent += textoIncorrecto[indice];
    indice++;
    setTimeout(escribirIncorrecto, 100);   
  } else {
    textoCompleto.classList.add('error');  // cambia el color a rojo cuando termina de escribir el texto incorrecto
    setTimeout(borrarError, 1000);  // después de 1 segundo, comenzamos a ejecutar el metodo borrarError()
  }
}




//  borra   el texto incorrecto
function borrarError() {
  let texto = textoCompleto.textContent;  // obtener el texto actual
  let intervalo = setInterval(() => {
    texto = texto.slice(0, -1);  // nborra  la letra C
    textoCompleto.textContent = texto;
    if (texto.endsWith("Joaquin ")) {  // se llegam al "Joaquin "
      clearInterval(intervalo);  //  
      setTimeout(escribirCorrecto, 600);  // despuss de 600 ms, comenzamos a escribir el texto correcto
    }
  }, 50);  // inntervalo de 50 ms para borrar un carácter
}




function escribirCorrecto() {
  textoCompleto.classList.remove('error');  // eliminamos la clase de error para luego
  const añadirRestante = textoCorrecto.slice(textoCompleto.textContent.length);  // calcula la  parte q falta por escribir
  let j = 0;

  function agregarLetras() {
  if (j < añadirRestante.length) {
    textoCompleto.textContent += añadirRestante[j];
    j++;
    setTimeout(agregarLetras, 100); // sigue escribiendo
  } else {
    // cuando termina de escribir todo el texto correcto
    textoCompleto.classList.add('success');
  }
}


  agregarLetras();  // llamamos a la función que agrega las letras del texto correcto
}

escribirIncorrecto();  // comenzamos escribiendo el texto incorrecto
