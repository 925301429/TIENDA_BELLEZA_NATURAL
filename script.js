let cantidadCarrito = 0;

function agregarAlCarrito(producto) {
  cantidadCarrito++;
  document.getElementById('contador-carrito').textContent = cantidadCarrito;

  // Mostrar mensaje dinámico
  const mensaje = document.createElement('div');
  mensaje.className = 'mensaje';
  mensaje.textContent = `"${producto}" agregado al carrito.`;
  document.body.appendChild(mensaje);

  setTimeout(() => {
    mensaje.remove();
  }, 2000);
}
