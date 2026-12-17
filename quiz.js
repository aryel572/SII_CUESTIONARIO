(function () {
  "use strict";

  var datos = window.QUIZ_DATA;
  if (!datos || !Array.isArray(datos.preguntas) || datos.preguntas.length === 0) return;

  var LETRAS = ["A", "B", "C", "D"];
  var storageKey = "cuestionario-sii:" + datos.id + ":v1";
  var total = datos.preguntas.length;
  var almacenamientoDisponible = true;

  var elementos = {
    fuente: document.getElementById("quizSource"),
    titulo: document.getElementById("quizTitle"),
    progresoTexto: document.getElementById("progressText"),
    respondidasTexto: document.getElementById("answeredText"),
    aciertosTexto: document.getElementById("scoreText"),
    barra: document.getElementById("progressBar"),
    numero: document.getElementById("questionNumber"),
    pregunta: document.getElementById("questionText"),
    opciones: document.getElementById("options"),
    feedback: document.getElementById("feedback"),
    feedbackTitulo: document.getElementById("feedbackTitle"),
    feedbackTexto: document.getElementById("feedbackText"),
    anterior: document.getElementById("prevBtn"),
    siguiente: document.getElementById("nextBtn"),
    reiniciar: document.getElementById("restartBtn"),
    navegador: document.getElementById("navigator"),
    aviso: document.getElementById("storageNotice"),
    finalizacion: document.getElementById("completionPanel"),
    finalizacionTexto: document.getElementById("completionText")
  };

  function esIndiceValido(indice) {
    return Number.isInteger(indice) && indice >= 0 && indice < total;
  }

  function estadoInicial() {
    return { indice: 0, respuestas: {} };
  }

  function cargarEstado() {
    try {
      var texto = window.localStorage.getItem(storageKey);
      if (!texto) return estadoInicial();
      var guardado = JSON.parse(texto);
      if (!guardado || typeof guardado !== "object") return estadoInicial();

      var estado = estadoInicial();
      if (esIndiceValido(guardado.indice)) estado.indice = guardado.indice;

      if (guardado.respuestas && typeof guardado.respuestas === "object") {
        Object.keys(guardado.respuestas).forEach(function (clave) {
          var indice = Number(clave);
          var letra = guardado.respuestas[clave];
          if (esIndiceValido(indice) && LETRAS.indexOf(letra) !== -1) {
            estado.respuestas[indice] = letra;
          }
        });
      }

      return estado;
    } catch (error) {
      almacenamientoDisponible = false;
      return estadoInicial();
    }
  }

  var estado = cargarEstado();

  function opcionSeleccionada(indice) {
    var letra = estado.respuestas[indice];
    return LETRAS.indexOf(letra) !== -1 ? letra : null;
  }

  function opcionCorrecta(indice) {
    var pregunta = datos.preguntas[indice];
    for (var i = 0; i < pregunta.opciones.length; i++) {
      if (pregunta.opciones[i].correcta) return LETRAS[i];
    }
    return null;
  }

  function contarRespondidas() {
    var cantidad = 0;
    for (var i = 0; i < total; i++) {
      if (opcionSeleccionada(i)) cantidad++;
    }
    return cantidad;
  }

  function contarAciertos() {
    var cantidad = 0;
    for (var i = 0; i < total; i++) {
      if (opcionSeleccionada(i) && opcionSeleccionada(i) === opcionCorrecta(i)) cantidad++;
    }
    return cantidad;
  }

  function guardarEstado() {
    var resumen = {
      indice: estado.indice,
      respuestas: estado.respuestas,
      respondidas: contarRespondidas(),
      aciertos: contarAciertos(),
      actualizadoEn: new Date().toISOString()
    };

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(resumen));
      almacenamientoDisponible = true;
    } catch (error) {
      almacenamientoDisponible = false;
    }

    elementos.aviso.hidden = almacenamientoDisponible;
  }

  function crearElemento(nombre, clase, texto) {
    var elemento = document.createElement(nombre);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function renderizarOpciones(pregunta, letraCorrecta, letraElegida) {
    elementos.opciones.textContent = "";

    pregunta.opciones.forEach(function (opcion, indice) {
      var letra = LETRAS[indice];
      var boton = crearElemento("button", "option-button");
      boton.type = "button";
      boton.dataset.letter = letra;
      boton.setAttribute("aria-pressed", letraElegida === letra ? "true" : "false");
      boton.setAttribute("aria-label", "Alternativa " + letra + ": " + opcion.texto);

      var esCorrecta = letra === letraCorrecta;
      var esElegida = letra === letraElegida;
      if (letraElegida && esCorrecta) boton.classList.add("is-correct");
      if (esElegida && !esCorrecta) boton.classList.add("is-wrong");
      if (esElegida) boton.classList.add("is-selected");

      boton.appendChild(crearElemento("span", "option-letter", letra));
      boton.appendChild(crearElemento("span", "option-text", opcion.texto));

      var etiquetaEstado = "";
      if (esElegida && esCorrecta) etiquetaEstado = "Tu respuesta";
      else if (esElegida) etiquetaEstado = "Elegiste esta";
      else if (esCorrecta && letraElegida) etiquetaEstado = "Correcta";
      boton.appendChild(crearElemento("span", "option-state", etiquetaEstado));

      boton.addEventListener("click", function () {
        estado.respuestas[estado.indice] = letra;
        guardarEstado();
        renderizar();
        var nuevoBoton = elementos.opciones.querySelector('[data-letter="' + letra + '"]');
        if (nuevoBoton) nuevoBoton.focus();
      });

      elementos.opciones.appendChild(boton);
    });
  }

  function renderizarFeedback(pregunta, letraCorrecta, letraElegida) {
    if (!letraElegida) {
      elementos.feedback.hidden = true;
      elementos.feedback.classList.remove("is-correct", "is-incorrect");
      elementos.feedbackTexto.textContent = "";
      return;
    }

    var indiceElegido = LETRAS.indexOf(letraElegida);
    var opcionElegida = pregunta.opciones[indiceElegido];
    var acerto = letraElegida === letraCorrecta;

    elementos.feedback.hidden = false;
    elementos.feedback.classList.toggle("is-correct", acerto);
    elementos.feedback.classList.toggle("is-incorrect", !acerto);
    elementos.feedbackTitulo.textContent = acerto
      ? "¡Correcta! Retroalimentación:"
      : "Incorrecta. La respuesta correcta es " + letraCorrecta + ". Retroalimentación de tu elección:";
    elementos.feedbackTexto.textContent = opcionElegida.feedback;
  }

  function renderizarNavegador(letraCorrectaActual) {
    elementos.navegador.textContent = "";

    datos.preguntas.forEach(function (pregunta, indice) {
      var boton = crearElemento("button", "navigator-button", String(indice + 1));
      var elegida = opcionSeleccionada(indice);
      var correcta = indice === estado.indice ? letraCorrectaActual : opcionCorrecta(indice);
      var acerto = elegida && elegida === correcta;

      boton.type = "button";
      boton.setAttribute("aria-label", "Ir a la pregunta " + (indice + 1));
      boton.setAttribute("aria-current", indice === estado.indice ? "true" : "false");
      if (indice === estado.indice) boton.classList.add("is-current");
      if (acerto) boton.classList.add("is-correct");
      else if (elegida) boton.classList.add("is-incorrect");

      boton.addEventListener("click", function () {
        estado.indice = indice;
        guardarEstado();
        renderizar(true);
      });

      elementos.navegador.appendChild(boton);
    });
  }

  function renderizarFinalizacion(respondidas, aciertos) {
    var completo = respondidas === total;
    elementos.finalizacion.hidden = !completo;
    if (!completo) return;

    var porcentaje = Math.round((aciertos / total) * 100);
    elementos.finalizacionTexto.textContent =
      "Respondiste las " + total + " preguntas y obtuviste " + aciertos + " aciertos (" + porcentaje + "%). " +
      "Puedes volver a cualquier pregunta, cambiar tus respuestas o reiniciar solo este cuestionario.";
  }

  function renderizar(enfocarPregunta) {
    var pregunta = datos.preguntas[estado.indice];
    var letraCorrecta = opcionCorrecta(estado.indice);
    var letraElegida = opcionSeleccionada(estado.indice);
    var respondidas = contarRespondidas();
    var aciertos = contarAciertos();

    document.title = datos.titulo + " · Pregunta " + (estado.indice + 1) + " de " + total;
    elementos.fuente.textContent = datos.fuente || "Cuestionario SII";
    elementos.titulo.textContent = datos.titulo;
    elementos.progresoTexto.textContent = "Pregunta " + (estado.indice + 1) + " de " + total;
    elementos.respondidasTexto.textContent = respondidas + "/" + total + " respondidas";
    elementos.aciertosTexto.textContent = aciertos + " aciertos";
    elementos.barra.style.width = Math.round((respondidas / total) * 100) + "%";

    elementos.numero.textContent = "Pregunta " + (estado.indice + 1) + " de " + total;
    elementos.pregunta.textContent = pregunta.pregunta;

    renderizarOpciones(pregunta, letraCorrecta, letraElegida);
    renderizarFeedback(pregunta, letraCorrecta, letraElegida);
    renderizarNavegador(letraCorrecta);
    renderizarFinalizacion(respondidas, aciertos);

    elementos.anterior.disabled = estado.indice === 0;
    elementos.siguiente.disabled = estado.indice === total - 1;
    elementos.siguiente.textContent = estado.indice === total - 1 ? "Última pregunta" : "Siguiente →";
    elementos.aviso.hidden = almacenamientoDisponible;

    if (enfocarPregunta) elementos.pregunta.focus({ preventScroll: true });
  }

  elementos.anterior.addEventListener("click", function () {
    if (estado.indice <= 0) return;
    estado.indice--;
    guardarEstado();
    renderizar(true);
  });

  elementos.siguiente.addEventListener("click", function () {
    if (estado.indice >= total - 1) return;
    estado.indice++;
    guardarEstado();
    renderizar(true);
  });

  elementos.reiniciar.addEventListener("click", function () {
    var aceptado = window.confirm(
      "¿Reiniciar este cuestionario?\n\n" +
      "Se borrarán tus respuestas, aciertos y posición guardados en «" + datos.titulo + "». " +
      "El progreso de los demás cuestionarios no se modificará."
    );
    if (!aceptado) return;

    estado = estadoInicial();
    try {
      window.localStorage.removeItem(storageKey);
      almacenamientoDisponible = true;
    } catch (error) {
      almacenamientoDisponible = false;
    }
    guardarEstado();
    renderizar(true);
  });

  window.addEventListener("storage", function (evento) {
    if (evento.key !== storageKey) return;
    estado = cargarEstado();
    renderizar(false);
  });

  guardarEstado();
  renderizar(false);
})();
