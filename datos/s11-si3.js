window.QUIZ_DATA = {
  "id": "s11-si3",
  "titulo": "Sesión 13 · Minería de procesos, IA aplicada a sistemas integrados e IA empresarial",
  "fuente": "S11_SI3.pdf · 59 páginas de origen",
  "preguntas": [
    {
      "pregunta": "¿Con qué evidencia construye la minería de descubrimiento el modelo real?",
      "opciones": [
        {
          "texto": "Eventos registrados de ERP y CRM",
          "correcta": true,
          "feedback": "Reconstruye secuencias y variantes desde la pista de auditoría de los sistemas."
        },
        {
          "texto": "Mapas dibujados antes del análisis",
          "correcta": false,
          "feedback": "Un mapa previo influiría en el descubrimiento puro y podría ocultar variantes reales."
        },
        {
          "texto": "Opiniones sin registro de actividad",
          "correcta": false,
          "feedback": "Una opinión puede orientar la investigación, pero no sustituye los eventos del caso."
        },
        {
          "texto": "Entrevistas sobre el trabajo ideal",
          "correcta": false,
          "feedback": "Describen el proceso declarado, no las ejecuciones efectivamente registradas."
        }
      ]
    },
    {
      "pregunta": "Se quiere saber si la espera está dentro de la validación o entre validar y enviar. ¿Qué perspectiva aísla ese intervalo?",
      "opciones": [
        {
          "texto": "La perspectiva organizacional pura",
          "correcta": false,
          "feedback": "Identifica recursos y áreas, pero no calcula por sí sola el intervalo entre actividades."
        },
        {
          "texto": "La perspectiva del flujo secuencial",
          "correcta": false,
          "feedback": "Muestra el orden de actividades sin revelar cuánto se espera entre dos eventos."
        },
        {
          "texto": "La perspectiva exclusiva del caso",
          "correcta": false,
          "feedback": "Vincula eventos de una misma unidad, pero la demora la aportan sus marcas temporales."
        },
        {
          "texto": "La perspectiva de marcas de tiempo",
          "correcta": true,
          "feedback": "Compara instantes de eventos contiguos y separa trabajo, espera y ciclo total."
        }
      ]
    },
    {
      "pregunta": "No existe un modelo previo y se desea aprender el flujo desde cero. ¿Qué minería corresponde?",
      "opciones": [
        {
          "texto": "Medir costes sobre modelo existente",
          "correcta": false,
          "feedback": "Enriquecer un modelo con desempeño corresponde a la mejora posterior."
        },
        {
          "texto": "Entrevistar a todos los responsables",
          "correcta": false,
          "feedback": "Las entrevistas aportan conocimiento declarado, no el modelo descubierto desde eventos."
        },
        {
          "texto": "Construir el modelo desde eventos",
          "correcta": true,
          "feedback": "El descubrimiento infiere actividades y variantes únicamente a partir del registro observado."
        },
        {
          "texto": "Comparar contra el modelo previsto",
          "correcta": false,
          "feedback": "Esa comparación pertenece a la conformidad porque exige una referencia anterior."
        }
      ]
    },
    {
      "pregunta": "El modelo aprobado dice A → B → C, pero algunos casos saltan directamente a C. ¿Qué minería detecta la desviación?",
      "opciones": [
        {
          "texto": "Crear modelos sin mirar registros",
          "correcta": false,
          "feedback": "Descubrir sin registro carece de evidencia de ejecuciones para construir el flujo real."
        },
        {
          "texto": "Ignorar el modelo previsto inicial",
          "correcta": false,
          "feedback": "Si se ignora la referencia no puede establecerse si una ejecución se desvió de ella."
        },
        {
          "texto": "Cambiar reglas sin registrar nada",
          "correcta": false,
          "feedback": "Modificar reglas sin eventos no permite demostrar qué rutas ocurrieron realmente."
        },
        {
          "texto": "Contrastar ejecuciones con el modelo",
          "correcta": true,
          "feedback": "La conformidad compara lo ejecutado con lo previsto y señala pasos omitidos o alterados."
        }
      ]
    },
    {
      "pregunta": "Tras detectar un cuello en la conformidad se agregan tiempos, recursos y costes para diagnosticar. ¿Qué tipo actúa?",
      "opciones": [
        {
          "texto": "Borrar todo el registro de eventos",
          "correcta": false,
          "feedback": "Eliminar la evidencia impediría diagnosticar dónde y por qué se produce la espera."
        },
        {
          "texto": "Añadir tiempos y costes al modelo",
          "correcta": true,
          "feedback": "La mejora extiende el modelo con información de desempeño para optimizar el proceso."
        },
        {
          "texto": "Dibujar un proceso completamente nuevo",
          "correcta": false,
          "feedback": "Redibujar sin datos no extiende el modelo actual ni explica el cuello detectado."
        },
        {
          "texto": "Sustituir personas por sistemas siempre",
          "correcta": false,
          "feedback": "Automatizar todo no es la extensión analítica descrita ni resuelve primero el diagnóstico."
        }
      ]
    },
    {
      "pregunta": "Se desea anticipar abandono de clientes y detectar fraudes en fuentes diversas. ¿Qué alcance se requiere?",
      "opciones": [
        {
          "texto": "Secuencia registrada de un pedido",
          "correcta": false,
          "feedback": "Ese caso pertenece a la minería de procesos, centrada en actividades y variantes de un flujo."
        },
        {
          "texto": "Mapa cualitativo de un taller",
          "correcta": false,
          "feedback": "Una descripción cualitativa no entrena modelos predictivos sobre múltiples conjuntos."
        },
        {
          "texto": "Modelo previo de BPM aprobado",
          "correcta": false,
          "feedback": "El mapa aprobado puede servir de referencia, pero no es por sí mismo la minería predictiva."
        },
        {
          "texto": "Minería amplia de datos diversos",
          "correcta": true,
          "feedback": "La predicción de conductas y fraude excede la secuencia de un único registro de eventos."
        }
      ]
    },
    {
      "pregunta": "Un taller describe el camino ideal, pero el registro muestra desvíos frecuentes. ¿Qué aporta la minería al BPM?",
      "opciones": [
        {
          "texto": "Solo opiniones de los participantes",
          "correcta": false,
          "feedback": "Las opiniones ya existen en el taller y no contrastan por sí solas la ejecución."
        },
        {
          "texto": "Evidencia cuantitativa de eventos",
          "correcta": true,
          "feedback": "Cuantifica rutas, variantes y tiempos reales observados en los sistemas."
        },
        {
          "texto": "Reglas nuevas sin ningún registro",
          "correcta": false,
          "feedback": "Cambiar reglas sin eventos no demuestra que el proceso real haya cambiado."
        },
        {
          "texto": "Un dibujo sin casos observados",
          "correcta": false,
          "feedback": "Añadir otro dibujo no aporta la evidencia de casos que distingue a la minería."
        }
      ]
    },
    {
      "pregunta": "Durante el análisis, el área incorpora un paso nuevo y el modelo anterior deja de describir el presente. ¿Qué ocurre?",
      "opciones": [
        {
          "texto": "El archivo diario pierde registros",
          "correcta": false,
          "feedback": "Perder eventos es un problema de calidad o cobertura, no un cambio del proceso estudiado."
        },
        {
          "texto": "La oficina cambia de horario hoy",
          "correcta": false,
          "feedback": "Un cambio de horario podría afectar tiempos, pero no define por sí mismo la deriva conceptual."
        },
        {
          "texto": "La pantalla cambia de colores hoy",
          "correcta": false,
          "feedback": "La presentación visual no altera la secuencia ni la vigencia del proceso modelado."
        },
        {
          "texto": "El proceso varía mientras se estudia",
          "correcta": true,
          "feedback": "La deriva del concepto invalida gradualmente un modelo construido con ejecuciones anteriores."
        }
      ]
    },
    {
      "pregunta": "Unos sistemas dicen «aprobar» y otros «aprobación» para la misma actividad. ¿Qué problema afecta al modelo?",
      "opciones": [
        {
          "texto": "Falta de colores en diagramas",
          "correcta": false,
          "feedback": "La paleta puede dificultar lectura, pero no crea actividades duplicadas por distinto rótulo."
        },
        {
          "texto": "Etiquetas con distinta granularidad",
          "correcta": true,
          "feedback": "Nombres y niveles diferentes impiden reconocer que varios eventos describen el mismo paso."
        },
        {
          "texto": "Exceso de reportes visuales útiles",
          "correcta": false,
          "feedback": "Tener muchos reportes no explica que dos etiquetas equivalentes generen pasos separados."
        },
        {
          "texto": "Ausencia total de fechas exactas",
          "correcta": false,
          "feedback": "El caso centra el problema en la denominación, aunque se conserven marcas temporales."
        }
      ]
    },
    {
      "pregunta": "Un paso manual se coordina por teléfono y no aparece en ningún log. ¿Cómo se aborda esa ceguera?",
      "opciones": [
        {
          "texto": "Declarar completo el registro actual",
          "correcta": false,
          "feedback": "Suponer completitud oculta precisamente el trabajo manual no registrado que preocupa."
        },
        {
          "texto": "Integrar minería de tareas observada",
          "correcta": true,
          "feedback": "Complementa el registro con observación del trabajo que ocurre fuera de los sistemas."
        },
        {
          "texto": "Borrar todos los eventos restantes",
          "correcta": false,
          "feedback": "Eliminar evidencia agrava la pérdida de visibilidad en vez de capturar la tarea ausente."
        },
        {
          "texto": "Medir solo el tiempo final total",
          "correcta": false,
          "feedback": "El total puede mostrar demora, pero no revela qué actividad telefónica la produjo."
        }
      ]
    },
    {
      "pregunta": "Una organización enorme tiene pedidos, facturas y envíos que se cruzan. ¿Qué enfoque evita forzar una sola cadena?",
      "opciones": [
        {
          "texto": "Borrar casos de pedidos menores",
          "correcta": false,
          "feedback": "Descartar casos menores reduce evidencia y no resuelve la complejidad estructural."
        },
        {
          "texto": "Dibujar un solo paso genérico",
          "correcta": false,
          "feedback": "Un paso agregado oculta decisiones y dependencias necesarias para analizar el proceso."
        },
        {
          "texto": "Ver procesos por objetos y niveles",
          "correcta": true,
          "feedback": "El enfoque por objetos y multinivel representa relaciones complejas sin una única secuencia forzada."
        },
        {
          "texto": "Forzar todo a una sola cadena",
          "correcta": false,
          "feedback": "Imponer un orden único simplifica falsamente interacciones entre casos relacionados."
        }
      ]
    },
    {
      "pregunta": "Los estudiantes permanecen más minutos frente a un material. ¿Qué no puede inferirse solo por ello?",
      "opciones": [
        {
          "texto": "Que hubo mayor uso de plataforma",
          "correcta": false,
          "feedback": "El acceso prolongado evidencia uso de la plataforma durante ese intervalo."
        },
        {
          "texto": "Que permanecieron más en sesión",
          "correcta": false,
          "feedback": "La sesión registrada muestra permanencia, aunque no mida el resultado de aprendizaje."
        },
        {
          "texto": "Que aprendieron más ese contenido",
          "correcta": true,
          "feedback": "La permanencia visible no demuestra por sí misma aprendizaje ni comprensión del material."
        },
        {
          "texto": "Que dedicaron más tiempo visible",
          "correcta": false,
          "feedback": "La duración registrada sí permite afirmar mayor permanencia frente al material."
        }
      ]
    },
    {
      "pregunta": "Se conocen tiempos de producción y se asignan máquinas, espacio o personas según atributos del producto. ¿Qué se apoya?",
      "opciones": [
        {
          "texto": "Promocionar productos sin stock real",
          "correcta": false,
          "feedback": "La publicidad sin existencias no es el objetivo de analizar tiempos y recursos productivos."
        },
        {
          "texto": "Cambiar colores de empaques anuales",
          "correcta": false,
          "feedback": "La apariencia del empaque no utiliza los tiempos ni la asignación de recursos descritos."
        },
        {
          "texto": "Asignar recursos según cada producto",
          "correcta": true,
          "feedback": "La información permite ajustar capacidad y recursos a las características de fabricación."
        },
        {
          "texto": "Medir solo ventas de fin de mes",
          "correcta": false,
          "feedback": "Las ventas mensuales no sustituyen el análisis operativo de producción y capacidad."
        }
      ]
    },
    {
      "pregunta": "Se analizan incidentes de TI para acortar respuestas y mejorar el soporte. ¿Qué persigue ese estudio?",
      "opciones": [
        {
          "texto": "Reducir esperas en incidentes de TI",
          "correcta": true,
          "feedback": "El recorrido de tickets permite localizar demoras y mejorar tiempos de atención."
        },
        {
          "texto": "Aumentar esperas en incidentes de TI",
          "correcta": false,
          "feedback": "Incrementar demoras contradice el objetivo de respuesta y satisfacción buscado."
        },
        {
          "texto": "Cambiar nombres de equipos de soporte",
          "correcta": false,
          "feedback": "Renombrar equipos no modifica por sí solo el flujo ni los tiempos de respuesta."
        },
        {
          "texto": "Borrar registros de solicitudes viejas",
          "correcta": false,
          "feedback": "Eliminar historial impide aprender de patrones anteriores en la gestión de incidentes."
        }
      ]
    },
    {
      "pregunta": "Una empresa quiere probar una nueva oferta con datos integrados antes de generalizarla. ¿Qué práctica describe control?",
      "opciones": [
        {
          "texto": "Ignorar criterios de éxito previos",
          "correcta": false,
          "feedback": "Sin criterios definidos no puede saberse si el experimento alcanzó su objetivo."
        },
        {
          "texto": "Copiar diseños de otra industria",
          "correcta": false,
          "feedback": "Imitar otro sector no valida la hipótesis en el contexto y clientes propios."
        },
        {
          "texto": "Lanzar todo sin comparar resultados",
          "correcta": false,
          "feedback": "Lanzar sin medición elimina el control que permitiría aprender antes de escalar."
        },
        {
          "texto": "Validar hipótesis con datos reales",
          "correcta": true,
          "feedback": "Contrastar la propuesta con evidencia comparable reduce el riesgo de escalar una idea errónea."
        }
      ]
    },
    {
      "pregunta": "Un chatbot resuelve una consulta simple; después surge una reclamación compleja. ¿Qué corresponde hacer?",
      "opciones": [
        {
          "texto": "Derivar el caso a una persona",
          "correcta": true,
          "feedback": "El chatbot conserva las consultas sencillas y transfiere las complejas al equipo humano."
        },
        {
          "texto": "Ocultar la reclamación recibida",
          "correcta": false,
          "feedback": "Ocultar el caso impide atenderlo y deteriora la confianza del cliente afectado."
        },
        {
          "texto": "Repetir la misma respuesta siempre",
          "correcta": false,
          "feedback": "Repetir una respuesta inadecuada no resuelve la complejidad de la reclamación planteada."
        },
        {
          "texto": "Cerrar la conversación sin ayuda",
          "correcta": false,
          "feedback": "Cerrar sin salida abandona al cliente y desperdicia la ventaja de derivación disponible."
        }
      ]
    },
    {
      "pregunta": "CRM, inventario y un motor de IA proponen una promoción. ¿Qué condición evita recomendar solo por stock e historial?",
      "opciones": [
        {
          "texto": "Fecha, hora y sala del lanzamiento",
          "correcta": false,
          "feedback": "Programar el anuncio no garantiza que el cliente sea elegible ni que la oferta sea viable."
        },
        {
          "texto": "Color, tamaño y diseño del aviso",
          "correcta": false,
          "feedback": "La presentación influye en recepción, pero no decide si la oferta puede hacerse."
        },
        {
          "texto": "Orden, archivo y papel del informe",
          "correcta": false,
          "feedback": "La documentación registra la acción, pero no sustituye rentabilidad ni permisos de comunicación."
        },
        {
          "texto": "Margen, elegibilidad y consentimiento",
          "correcta": true,
          "feedback": "La promoción también debe ser rentable, permitida para ese cliente y comunicada con base legítima."
        }
      ]
    },
    {
      "pregunta": "Un modelo prioriza urgencias mirando únicamente camas libres. ¿Qué validación falta antes de usarlo?",
      "opciones": [
        {
          "texto": "Número de sillas de la sala común",
          "correcta": false,
          "feedback": "Contar sillas describe espera física y no aporta el criterio clínico de priorización."
        },
        {
          "texto": "Protocolo clínico y revisión humana",
          "correcta": true,
          "feedback": "La gravedad exige criterios médicos y responsabilidad profesional, no solo ocupación disponible."
        },
        {
          "texto": "Nombre del hospital en el informe",
          "correcta": false,
          "feedback": "Identificar la institución no valida la seguridad ni la corrección de la priorización."
        },
        {
          "texto": "Color del tablero de ocupación diaria",
          "correcta": false,
          "feedback": "El tablero facilita ver camas, pero no determina qué paciente debe atenderse primero."
        }
      ]
    },
    {
      "pregunta": "La web muestra stock, la tienda cobra otro y logística no ve el pedido. ¿Qué falta para una experiencia omnicanal?",
      "opciones": [
        {
          "texto": "Precios impresos en cada tienda",
          "correcta": false,
          "feedback": "Imprimir precios no hace que el pedido avance entre venta, pago y logística."
        },
        {
          "texto": "Horarios distintos por cada canal",
          "correcta": false,
          "feedback": "Horarios desiguales no integran el estado ni evitan contradicciones entre canales."
        },
        {
          "texto": "Estado compartido entre canales",
          "correcta": true,
          "feedback": "Todos los canales deben consultar el mismo pedido, inventario y estado de entrega."
        },
        {
          "texto": "Más logos iguales en cada canal",
          "correcta": false,
          "feedback": "Repetir la marca mejora reconocimiento, pero no sincroniza información operativa alguna."
        }
      ]
    },
    {
      "pregunta": "Un scoring dinámico rechaza más a un grupo con expedientes equivalentes. ¿Qué revisar primero?",
      "opciones": [
        {
          "texto": "Sesgo y variables del modelo actual",
          "correcta": true,
          "feedback": "Comparar resultados y variables permite detectar discriminación o señales espurias."
        },
        {
          "texto": "Tamaño del archivo de solicitudes",
          "correcta": false,
          "feedback": "El volumen almacenado no revela si el criterio de puntuación trata desigualmente a los grupos."
        },
        {
          "texto": "Color del resultado crediticio final",
          "correcta": false,
          "feedback": "Cambiar la presentación no explica por qué grupos equivalentes reciben decisiones distintas."
        },
        {
          "texto": "Horario de impresión del contrato",
          "correcta": false,
          "feedback": "El momento de imprimir no altera la evaluación crediticia que originó el rechazo."
        }
      ]
    },
    {
      "pregunta": "Se necesita conectar sistemas antes de estrenar modelos y el sistema antiguo no coopera. ¿Qué prescribe la sesión?",
      "opciones": [
        {
          "texto": "Middleware o conector personalizado",
          "correcta": true,
          "feedback": "La plataforma intermedia o un conector específico supera la falta de interoperabilidad inicial."
        },
        {
          "texto": "Borrar sus datos históricos completos",
          "correcta": false,
          "feedback": "Eliminar el historial destruye evidencia y no establece la conexión requerida."
        },
        {
          "texto": "Publicar sus contraseñas operativas",
          "correcta": false,
          "feedback": "Exponer credenciales crea un riesgo de seguridad y no constituye una integración controlada."
        },
        {
          "texto": "Ignorar el sistema heredado siempre",
          "correcta": false,
          "feedback": "Descartar una fuente necesaria no integra los sistemas ni resuelve su comunicación."
        }
      ]
    },
    {
      "pregunta": "El pago confirmado debe disparar una acción sin consultas constantes del solicitante. ¿Qué mecanismo conviene?",
      "opciones": [
        {
          "texto": "Una consulta manual cada mañana",
          "correcta": false,
          "feedback": "La revisión periódica introduce demora y no aprovecha la notificación inmediata del pago."
        },
        {
          "texto": "Un webhook documentado y firmado",
          "correcta": true,
          "feedback": "El evento notifica el hecho en tiempo real y la firma permite verificar su origen."
        },
        {
          "texto": "Un correo sin identificar remitente",
          "correcta": false,
          "feedback": "Un correo anónimo no garantiza autenticidad ni integración fiable con el sistema destino."
        },
        {
          "texto": "Una copia impresa del comprobante",
          "correcta": false,
          "feedback": "El papel archiva el resultado, pero no desencadena automáticamente la acción posterior."
        }
      ]
    },
    {
      "pregunta": "Los datos llegan duplicados y desactualizados, y el modelo falla. ¿Qué paso precede a culpar al algoritmo?",
      "opciones": [
        {
          "texto": "Aumentar capas del modelo actual",
          "correcta": false,
          "feedback": "Más complejidad sobre datos sucios puede amplificar errores en vez de corregir su entrada."
        },
        {
          "texto": "Cambiar el color del gráfico final",
          "correcta": false,
          "feedback": "La apariencia del resultado no modifica la calidad de los datos que alimentan al modelo."
        },
        {
          "texto": "Limpiar y gobernar la información",
          "correcta": true,
          "feedback": "Depurar duplicados y aplicar gobierno evita que el modelo aprenda de datos defectuosos."
        },
        {
          "texto": "Publicar resultados sin revisar datos",
          "correcta": false,
          "feedback": "Publicar sin revisión traslada el defecto al negocio y oculta su causa principal."
        }
      ]
    },
    {
      "pregunta": "El 83 % de primeros adoptantes encuestados reportó beneficios cognitivos. ¿Qué conclusión es prudente?",
      "opciones": [
        {
          "texto": "Toda empresa obtendrá igual resultado",
          "correcta": false,
          "feedback": "Generalizar desde primeros adoptantes ignora contexto, madurez y diferencias entre organizaciones."
        },
        {
          "texto": "La IA causó todo ese beneficio medido",
          "correcta": false,
          "feedback": "La percepción reportada no aísla por sí sola el efecto causal de la tecnología."
        },
        {
          "texto": "El ahorro quedó probado en todas",
          "correcta": false,
          "feedback": "La encuesta citada no demuestra ahorro equivalente ni aplicable a cualquier empresa."
        },
        {
          "texto": "Hubo percepción favorable en ese grupo",
          "correcta": true,
          "feedback": "El dato describe respuestas de adoptantes tempranos, no un efecto universal ni necesariamente causal."
        }
      ]
    },
    {
      "pregunta": "Una red neuronal profunda se emplea dentro de un proyecto de machine learning empresarial. ¿Qué relación es correcta?",
      "opciones": [
        {
          "texto": "DL dentro de ML y ML dentro de IA",
          "correcta": true,
          "feedback": "El aprendizaje profundo es una vía del ML, y el ML forma parte del campo amplio de la IA."
        },
        {
          "texto": "ML dentro de DL y DL dentro de IA",
          "correcta": false,
          "feedback": "El ML es más amplio que el DL; esta opción invierte la contención entre ambos."
        },
        {
          "texto": "DL dentro de IA y IA dentro de PLN",
          "correcta": false,
          "feedback": "El DL pertenece a la IA, pero el PLN es una rama, no el contenedor general de toda la IA."
        },
        {
          "texto": "IA dentro de DL y ML dentro de IA",
          "correcta": false,
          "feedback": "Coloca el campo completo dentro de su técnica más específica, invirtiendo la jerarquía."
        }
      ]
    },
    {
      "pregunta": "Una tarea estable tiene pocas excepciones y faltan datos etiquetados suficientes. ¿Qué enfoque puede bastar?",
      "opciones": [
        {
          "texto": "Motor de reglas bien mantenido",
          "correcta": true,
          "feedback": "Las reglas explícitas deciden de forma trazable sin requerir grandes volúmenes de entrenamiento."
        },
        {
          "texto": "Modelo enorme sin entrenamiento",
          "correcta": false,
          "feedback": "La arquitectura por sí sola no aprende el criterio si nunca se ajusta con datos o reglas."
        },
        {
          "texto": "Tablero sin reglas ni datos útiles",
          "correcta": false,
          "feedback": "Visualizar sin conocimiento operativo ni datos no produce por sí mismo la decisión requerida."
        },
        {
          "texto": "Red profunda sin ningún ejemplo",
          "correcta": false,
          "feedback": "Una red profunda necesita datos y ajuste; retirar los ejemplos deja sin fundamento su aprendizaje."
        }
      ]
    },
    {
      "pregunta": "El conector trae el campo «cliente», pero cada área lo interpreta de manera distinta. ¿Qué sigue sin resolverse?",
      "opciones": [
        {
          "texto": "El nombre del archivo exportado ayer",
          "correcta": false,
          "feedback": "El rótulo del archivo no unifica el criterio semántico de las áreas que lo consumen."
        },
        {
          "texto": "El color del conector configurado hoy",
          "correcta": false,
          "feedback": "La apariencia de configuración no armoniza definiciones entre áreas ni sistemas."
        },
        {
          "texto": "El significado común del campo cliente",
          "correcta": true,
          "feedback": "La conexión transporta valores, pero falta acordar identidad, atributos y responsabilidad del dato."
        },
        {
          "texto": "El tamaño del cable de cada servidor",
          "correcta": false,
          "feedback": "La capacidad física puede importar, pero no decide qué significa «cliente» en cada origen."
        }
      ]
    },
    {
      "pregunta": "Un importe es numérico y existe, pero pertenece a otra venta. ¿Qué validación faltó?",
      "opciones": [
        {
          "texto": "Orden físico de la fila importada",
          "correcta": false,
          "feedback": "La posición en la fila no sustituye la verificación de correspondencia con la venta."
        },
        {
          "texto": "Consistencia semántica con la venta",
          "correcta": true,
          "feedback": "La comprobación debe relacionar el valor con la venta correcta, no solo verificar su formato."
        },
        {
          "texto": "Presencia simple del número entero",
          "correcta": false,
          "feedback": "Que haya un número no prueba que corresponda al caso ni que su significado sea válido."
        },
        {
          "texto": "Extensión larga del nombre del campo",
          "correcta": false,
          "feedback": "Un nombre extenso no garantiza que el valor importado represente a la venta esperada."
        }
      ]
    },
    {
      "pregunta": "¿Qué par asigna correctamente voz a PLN e imágenes de defectos a la visión artificial?",
      "opciones": [
        {
          "texto": "Visión para voz; PLN para imágenes",
          "correcta": false,
          "feedback": "Intercambia las modalidades: la visión no procesa voz y el PLN no inspecciona píxeles."
        },
        {
          "texto": "PLN para imágenes; visión para voz",
          "correcta": false,
          "feedback": "Asigna cada tecnología a la entrada contraria a su función descrita en la sesión."
        },
        {
          "texto": "Visión para textos; PLN para videos",
          "correcta": false,
          "feedback": "Los textos corresponden al lenguaje y los videos a entradas visuales, justo al revés."
        },
        {
          "texto": "PLN para voz; visión para imágenes",
          "correcta": true,
          "feedback": "El PLN procesa lenguaje y voz, mientras la visión extrae información de imágenes y video."
        }
      ]
    },
    {
      "pregunta": "Un equipo necesita que sistemas dispares se comuniquen de forma segura y escalable. ¿Qué categoría cubre esa función?",
      "opciones": [
        {
          "texto": "Middleware de integración central",
          "correcta": true,
          "feedback": "La plataforma intermedia conecta sistemas y servicios con mecanismos compartidos de comunicación."
        },
        {
          "texto": "Red neuronal para generar rostros",
          "correcta": false,
          "feedback": "Generar imágenes sintéticas no establece canales seguros entre aplicaciones operativas."
        },
        {
          "texto": "Tablero final sin fuentes conectadas",
          "correcta": false,
          "feedback": "Un tablero sin fuentes muestra resultados ausentes y no comunica los sistemas requeridos."
        },
        {
          "texto": "Modelo profundo para reconocer rostros",
          "correcta": false,
          "feedback": "Reconocer rostros es una aplicación de visión; no integra por sí solo sistemas empresariales."
        }
      ]
    }
  ]
};
