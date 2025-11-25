document.addEventListener("DOMContentLoaded", () => {
 
  const botones = document.querySelectorAll(".boton-carrito");
  if (botones.length > 0) {
    botones.forEach(boton => {
      boton.addEventListener("click", () => {
        const tarjeta = boton.closest("div");
        const nombre = tarjeta.querySelector("h2").textContent.trim();

        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        
        if (!carrito.includes(nombre)) {
          carrito.push(nombre);
          localStorage.setItem("carrito", JSON.stringify(carrito));
          alert(nombre + " agregado al carrito ");
        } 
      });
    });
  }

 
  const lista = document.getElementById("lista-carrito");
  const btnVaciar = document.getElementById("vaciar-carrito");

  if (lista) {
    function mostrarCarrito() {
      lista.innerHTML = "";
      let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

      carrito.forEach((nombre, index) => {
        let li = document.createElement("li");
        li.textContent = nombre + " ";

        let btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.addEventListener("click", () => {
          carrito.splice(index, 1);
          localStorage.setItem("carrito", JSON.stringify(carrito));
          mostrarCarrito();
        });

        li.appendChild(btnEliminar);
        lista.appendChild(li);
      });
    }

    if (btnVaciar) {
      btnVaciar.addEventListener("click", () => {
        localStorage.removeItem("carrito");
        mostrarCarrito();
      });
    }

    mostrarCarrito();
  }
});



