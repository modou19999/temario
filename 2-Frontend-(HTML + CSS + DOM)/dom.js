// DOM: Document Object Model
// Métodos de llamar a los elementos
{
  // clase
  document.querySelector(".title");

  // # id
  document.querySelector("#title");

  // por que querySelectorAll? porque puede haber más de un elemento con la misma clase, entonces devuelve una lista de elementos
  document.querySelectorAll(".title");

  // id
  // por que getElementById? porque el id es único, entonces devuelve un solo elemento
  document.getElementById("title");

  // cambiar texto

  // titulo
  const titulo = document.getElementById("title");
  titulo.textContent = "Practicando el Dom";

  // cambiar Html
  title.innerHTML = "<span>Practicando el Dom1</span>";

  // cambiar estilos
  title.style.color = "red";
  title.style.fontSize = "30px";

  // CLICKs
  //   const boton = document.getElementById("btn");
  const botón = document.querySelector("#button");

  botón.addEventListener("click", () => {
    console.log("Click!");
  });

  // input
  const input = document.querySelector("#nombre");

  input.addEventListener("input", (e) => {
    // e = el evento,
    // target = el input donde ocurre el evento,
    // value = lo que el usuario ha escrito
    console.log(e.target.value);
  });
}

// Mini práctica
{
  // Cambia el texto de una caja
  // Cambia su color a orange
  const cajas = document.querySelector(".cajas");
  cajas.textContent = "yo soy la primera caja";

  cajas.style.color = "orange";
  cajas.style.fontSize = "20px";

  
}
