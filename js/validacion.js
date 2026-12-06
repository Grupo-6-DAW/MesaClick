document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formulario-pedido');
  const estado = document.getElementById('estado-pedido');

  function mostrarError(input, mensaje) {
    limpiarError(input);
    const spanError = document.createElement('span');
    spanError.id = input.id + '-error';
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', spanError.id);
    spanError.className = 'mensaje-error';
    spanError.textContent = mensaje;
    input.classList.add('input-error');
    input.closest('.grupo-campo').appendChild(spanError);
  }

  function limpiarError(input) {
    input.classList.remove('input-error');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    const errorPrevio = input.closest('.grupo-campo').querySelector('.mensaje-error');
    if (errorPrevio) {
      errorPrevio.remove();
    }
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    estado.textContent = '';
    const mesaInput = document.getElementById('mesa');
    const platoSelect = document.getElementById('plato');
    const cantidadInput = document.getElementById('cantidad');
    const correoInput = document.getElementById('correo');

    [mesaInput, platoSelect, cantidadInput, correoInput].forEach(limpiarError);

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

    const correo = correoInput.value.trim();
    if (!correo) {
      mostrarError(correoInput, 'Ingresa tu correo electrónico.');
      esValido = false;
    } else if (correoInput.validity.typeMismatch || !/@[^@\s]+\.[^@\s]+$/.test(correo)) {
      mostrarError(correoInput, 'Ingresa un correo válido, por ejemplo, usuario@ejemplo.com.');
      esValido = false;
    }

    if (!esValido) {
      formulario.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    const nombrePlato = platoSelect.options[platoSelect.selectedIndex].text;
    estado.textContent = `Pedido de prueba confirmado. Mesa ${mesaValor}, ${nombrePlato}, cantidad ${cantidadValor}.`;
    formulario.reset();
  });

  ['mesa', 'plato', 'cantidad', 'correo'].forEach(id => {
    const elemento = document.getElementById(id);
    elemento.addEventListener('input', () => {
      limpiarError(elemento);
      estado.textContent = '';
    });
  });
});
