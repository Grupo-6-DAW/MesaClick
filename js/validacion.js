document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formulario-pedido');
  const btnPedido = document.querySelector('.boton-principal');

  function mostrarError(input, mensaje) {
    limpiarError(input);
    const spanError = document.createElement('span');
    spanError.className = 'mensaje-error';
    spanError.textContent = mensaje;
    input.classList.add('input-error');
    input.closest('.grupo-campo').appendChild(spanError);
  }

  function limpiarError(input) {
    input.classList.remove('input-error');
    const errorPrevio = input.closest('.grupo-campo').querySelector('.mensaje-error');
    if (errorPrevio) {
      errorPrevio.remove();
    }
  }

  btnPedido.addEventListener('click', () => {
    const mesaInput = document.getElementById('mesa');
    const platoSelect = document.getElementById('plato');
    const cantidadInput = document.getElementById('cantidad');
    const observacionesInput = document.getElementById('observaciones');

    
    [mesaInput, platoSelect, cantidadInput].forEach(limpiarError);

    let esValido = true;

    const mesaValor = Number(mesaInput.value);
    if (!mesaInput.value.trim() || !Number.isInteger(mesaValor) || mesaValor < 1) {
      mostrarError(mesaInput, 'Ingrese un número de mesa válido.');
      esValido = false;
    }

    if (platoSelect.value === '') {
      mostrarError(platoSelect, 'Por favor, selecciona un plato.');
      esValido = false;
    }

    const cantidadValor = Number(cantidadInput.value);
    if (!cantidadInput.value.trim() || !Number.isInteger(cantidadValor) || cantidadValor < 1) {
      mostrarError(cantidadInput, 'La cantidad mínima debe ser 1.');
      esValido = false;
    } else if (cantidadValor > 20) {
      mostrarError(cantidadInput, 'Para pedidos mayores a 20 unidades, consulta al personal.');
      esValido = false;
    }

    if (esValido) {
      const nombrePlato = platoSelect.options[platoSelect.selectedIndex].text;
      const observaciones = observacionesInput.value.trim() || 'Ninguna';

      alert(
        `Pedido registrado en MesaClick!\n\n` +
        `Mesa: #${mesaValor}\n` +
        `Plato: ${nombrePlato}\n` +
        `Cantidad: ${cantidadValor}\n` +
        `Observaciones: ${observaciones}`
      );

      formulario.reset();
    }
  });

  ['mesa', 'plato', 'cantidad'].forEach(id => {
    const elemento = document.getElementById(id);
    elemento.addEventListener('input', () => limpiarError(elemento));
  });
});
