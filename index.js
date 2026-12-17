(function () {
  "use strict";

  var STORAGE_PREFIX = "cuestionario-sii:";
  var TOTAL_PREGUNTAS = 30;
  var LETRAS_VALIDAS = ["A", "B", "C", "D"];

  function storageKey(id) {
    return STORAGE_PREFIX + id + ":v1";
  }

  function leerProgreso(id) {
    try {
      var texto = window.localStorage.getItem(storageKey(id));
      if (!texto) return null;
      var datos = JSON.parse(texto);
      if (!datos || typeof datos !== "object" || !datos.respuestas) return null;
      return datos;
    } catch (error) {
      return null;
    }
  }

  function contarRespuestas(progreso) {
    if (!progreso || !progreso.respuestas) return 0;
    return Object.keys(progreso.respuestas).filter(function (indice) {
      return LETRAS_VALIDAS.indexOf(progreso.respuestas[indice]) !== -1;
    }).length;
  }

  function actualizarTarjeta(tarjeta) {
    var id = tarjeta.getAttribute("data-quiz-id");
    var progreso = leerProgreso(id);
    var respondidas = contarRespuestas(progreso);
    var aciertos = progreso && Number.isInteger(progreso.aciertos) ? progreso.aciertos : null;
    var barra = tarjeta.querySelector("[data-progress-bar]");
    var estado = tarjeta.querySelector("[data-progress-status]");
    var enlace = tarjeta.querySelector("[data-start-link]");
    var porcentaje = Math.round((respondidas / TOTAL_PREGUNTAS) * 100);

    if (barra) barra.style.width = porcentaje + "%";

    if (respondidas === 0) {
      estado.textContent = "Sin empezar · 0/" + TOTAL_PREGUNTAS + " respondidas";
      enlace.textContent = "Empezar";
    } else if (respondidas < TOTAL_PREGUNTAS) {
      estado.textContent = respondidas + "/" + TOTAL_PREGUNTAS + " respondidas" +
        (aciertos !== null ? " · " + aciertos + " aciertos" : "") + " · En curso";
      enlace.textContent = "Continuar";
    } else {
      estado.textContent = "Completado · " + TOTAL_PREGUNTAS + "/" + TOTAL_PREGUNTAS +
        (aciertos !== null ? " respondidas · " + aciertos + " aciertos" : " respondidas");
      enlace.textContent = "Repasar";
    }
  }

  function refrescarTodas() {
    document.querySelectorAll("[data-quiz-id]").forEach(actualizarTarjeta);
  }

  document.querySelectorAll("[data-restart]").forEach(function (boton) {
    boton.addEventListener("click", function () {
      var id = boton.getAttribute("data-restart");
      var tarjeta = document.querySelector('[data-quiz-id="' + id + '"]');
      var titulo = tarjeta ? tarjeta.querySelector("h3").textContent : id;
      var aceptado = window.confirm("¿Reiniciar únicamente «" + titulo + "»?\n\nSe borrarán las respuestas y la posición guardadas de este cuestionario. Los demás cuestionarios no se modificarán.");

      if (!aceptado) return;

      try {
        window.localStorage.removeItem(storageKey(id));
      } catch (error) {
        window.alert("No se pudo borrar el progreso porque el navegador bloqueó el almacenamiento local.");
        return;
      }

      actualizarTarjeta(tarjeta);
      boton.blur();
    });
  });

  refrescarTodas();
  window.addEventListener("storage", function (evento) {
    if (!evento.key || evento.key.indexOf(STORAGE_PREFIX) === 0) refrescarTodas();
  });
})();
