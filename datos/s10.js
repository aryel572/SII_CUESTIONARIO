window.QUIZ_DATA = {
  "id": "s10",
  "titulo": "Sesión 10 · Arquitectura de nube, flujos inteligentes y minería de datos",
  "fuente": "S10_SII.pdf · 68 páginas de origen",
  "preguntas": [
    {
      "pregunta": "Una propuesta enumera servidores y discos, pero no explica cómo se comunican ni qué carga atiende cada uno. ¿Qué falta principalmente?",
      "opciones": [
        {
          "texto": "El precio de cada servidor",
          "correcta": false,
          "feedback": "El coste importa para elegir, pero por sí solo no describe el diseño solicitado."
        },
        {
          "texto": "El inventario de los equipos",
          "correcta": false,
          "feedback": "Ya se dispone de una lista de recursos; otra lista no define la organización del sistema."
        },
        {
          "texto": "El diseño de la arquitectura",
          "correcta": true,
          "feedback": "Falta el plano que relaciona componentes con cargas, comunicación y objetivos."
        },
        {
          "texto": "El número de discos físicos",
          "correcta": false,
          "feedback": "Precisar cantidades puede afinar el inventario, no explicar las relaciones."
        }
      ]
    },
    {
      "pregunta": "En una app de reparto, ¿qué elemento corresponde al front-end que utiliza el cliente?",
      "opciones": [
        {
          "texto": "La base que guarda el pedido",
          "correcta": false,
          "feedback": "La persistencia del pedido es una función de back-end."
        },
        {
          "texto": "La cola que asigna repartos",
          "correcta": false,
          "feedback": "La cola coordina trabajo interno y no es la interfaz con el cliente."
        },
        {
          "texto": "El motor que calcula el pago",
          "correcta": false,
          "feedback": "El cálculo de negocio pertenece al servicio que atiende la petición."
        },
        {
          "texto": "El panel para elegir el menú",
          "correcta": true,
          "feedback": "Es la interfaz mediante la que la persona formula su petición."
        }
      ]
    },
    {
      "pregunta": "Las respuestas son pequeñas, pero un viaje de ida y vuelta a una región lejana retrasa cada clic. ¿Qué magnitud explica mejor el síntoma?",
      "opciones": [
        {
          "texto": "El ancho del canal USB",
          "correcta": false,
          "feedback": "La conexión local USB no describe el trayecto de red entre cliente y región."
        },
        {
          "texto": "La capacidad del disco",
          "correcta": false,
          "feedback": "El caso identifica demora de viaje, no falta de espacio de persistencia."
        },
        {
          "texto": "La latencia del enlace",
          "correcta": true,
          "feedback": "Es el tiempo que tarda la comunicación; resulta decisivo aunque se transmitan pocos bytes."
        },
        {
          "texto": "El tamaño de la imagen",
          "correcta": false,
          "feedback": "No hay carga gráfica pesada: el retraso se repite con respuestas pequeñas."
        }
      ]
    },
    {
      "pregunta": "Un equipo necesita elegir y administrar el sistema operativo de sus máquinas virtuales. ¿Qué modelo básico debe contratar?",
      "opciones": [
        {
          "texto": "Proceso de tipo BPaaS",
          "correcta": false,
          "feedback": "Se externaliza una función empresarial, no se elige el sistema operativo de cada máquina."
        },
        {
          "texto": "Infraestructura IaaS",
          "correcta": true,
          "feedback": "Entrega recursos de cómputo sobre los que el cliente puede administrar su sistema."
        },
        {
          "texto": "Plataforma tipo PaaS",
          "correcta": false,
          "feedback": "El entorno gestionado prioriza ejecutar la aplicación sin controlar del mismo modo el sistema base."
        },
        {
          "texto": "Aplicación tipo SaaS",
          "correcta": false,
          "feedback": "Se consume una aplicación terminada; no se administra su máquina virtual."
        }
      ]
    },
    {
      "pregunta": "El equipo conserva su código web, pero quiere un entorno administrado para desplegarlo sin gestionar el sistema base. ¿Qué encaja?",
      "opciones": [
        {
          "texto": "Servidor sin administrar",
          "correcta": false,
          "feedback": "Este devuelve al equipo la tarea de administrar el sistema base que quiere delegar."
        },
        {
          "texto": "Programa como servicio",
          "correcta": false,
          "feedback": "SaaS ofrece el programa terminado; no es la plataforma para el código propio descrito."
        },
        {
          "texto": "Proceso como servicio",
          "correcta": false,
          "feedback": "BPaaS entrega un proceso de negocio, no un entorno general para desplegar ese sitio."
        },
        {
          "texto": "Plataforma como servicio",
          "correcta": true,
          "feedback": "PaaS entrega el entorno de ejecución y deja la aplicación en manos del equipo."
        }
      ]
    },
    {
      "pregunta": "Una solicitud debe activar una función propia que genere una miniatura. No se quiere reservar un servidor propio en espera. ¿Qué se busca?",
      "opciones": [
        {
          "texto": "Una máquina permanente",
          "correcta": false,
          "feedback": "Mantendrá capacidad aprovisionada aun cuando no se reciba ninguna solicitud."
        },
        {
          "texto": "Una red de uso privado",
          "correcta": false,
          "feedback": "El aislamiento de la red no determina cuándo ni cómo se ejecuta el código."
        },
        {
          "texto": "Una función por evento",
          "correcta": true,
          "feedback": "FaaS ejecuta el código de la función al recibirse el evento que inicia el trabajo."
        },
        {
          "texto": "Una aplicación de correo",
          "correcta": false,
          "feedback": "Es una aplicación lista para usar, no el mecanismo que ejecuta esa función propia."
        }
      ]
    },
    {
      "pregunta": "¿Qué acción es virtualización y no simplemente automatización de una tarea?",
      "opciones": [
        {
          "texto": "Programar una copia diaria",
          "correcta": false,
          "feedback": "Automatiza un horario y puede hacerse con o sin máquinas virtuales."
        },
        {
          "texto": "Repetir un despliegue fijo",
          "correcta": false,
          "feedback": "La repetibilidad pertenece a la automatización, no demuestra división lógica de hardware."
        },
        {
          "texto": "Lanzar pruebas al guardar",
          "correcta": false,
          "feedback": "Dispara una tarea de forma automática sin crear un entorno virtual por definición."
        },
        {
          "texto": "Dividir un servidor en VM",
          "correcta": true,
          "feedback": "Abstrae recursos físicos para crear varias máquinas lógicas sobre un servidor."
        }
      ]
    },
    {
      "pregunta": "Una organización conecta su nube privada con servicios públicos de un solo proveedor. ¿Qué característica queda demostrada?",
      "opciones": [
        {
          "texto": "Un despliegue solo local",
          "correcta": false,
          "feedback": "El uso de servicios públicos contradice que todo se ejecute solo en instalaciones locales."
        },
        {
          "texto": "Un despliegue híbrido",
          "correcta": true,
          "feedback": "Integra los dos tipos de entorno; no necesita un segundo proveedor público."
        },
        {
          "texto": "Un despliegue solo público",
          "correcta": false,
          "feedback": "Existe un entorno privado conectado; no toda la infraestructura es pública."
        },
        {
          "texto": "Un despliegue multinube",
          "correcta": false,
          "feedback": "La coexistencia de entornos no acredita que haya más de un proveedor de nube."
        }
      ]
    },
    {
      "pregunta": "Una empresa usa dos nubes públicas de proveedores distintos y no integra ningún entorno privado. ¿Qué etiqueta sí está justificada?",
      "opciones": [
        {
          "texto": "Estrategia multinube",
          "correcta": true,
          "feedback": "El criterio decisivo es el número de proveedores, independientemente de que ambos sean públicos."
        },
        {
          "texto": "Estrategia solo privada",
          "correcta": false,
          "feedback": "El caso menciona expresamente dos entornos públicos."
        },
        {
          "texto": "Estrategia híbrida local",
          "correcta": false,
          "feedback": "No hay entorno privado o local integrado que sustente esa clasificación."
        },
        {
          "texto": "Estrategia monoproveedor",
          "correcta": false,
          "feedback": "Dos proveedores distintos contradicen directamente esa descripción."
        }
      ]
    },
    {
      "pregunta": "Se analizan petabytes para producir un informe de pocos kilobytes. ¿Qué decisión respeta la gravedad de los datos?",
      "opciones": [
        {
          "texto": "Mover el archivo al cliente",
          "correcta": false,
          "feedback": "Obliga a desplazar precisamente el volumen que resulta más caro trasladar."
        },
        {
          "texto": "Acercar el cálculo al dato",
          "correcta": true,
          "feedback": "Mover el cómputo y devolver el resultado pequeño evita transferir todo el conjunto."
        },
        {
          "texto": "Exportar a cada analista",
          "correcta": false,
          "feedback": "Distribuir originales a cada destino multiplica transferencias innecesarias."
        },
        {
          "texto": "Replicar todo por consulta",
          "correcta": false,
          "feedback": "Repetir copias completas agrava el coste de movimiento en vez de evitarlo."
        }
      ]
    },
    {
      "pregunta": "Cada viernes se forma una cola a las 18:00. ¿Qué acción es predictiva y no meramente reactiva?",
      "opciones": [
        {
          "texto": "Ampliar cuando la cola desborde",
          "correcta": false,
          "feedback": "Es una reacción a un umbral ya superado, no una previsión."
        },
        {
          "texto": "Ampliar antes del pico previsto",
          "correcta": true,
          "feedback": "Usa el historial para preparar capacidad antes de que crezca la cola."
        },
        {
          "texto": "Ampliar tras recibir una queja",
          "correcta": false,
          "feedback": "La degradación ya fue percibida por un usuario."
        },
        {
          "texto": "Ampliar después de ver fallos",
          "correcta": false,
          "feedback": "El aumento se desencadena por un fallo observado en vez de por demanda pronosticada."
        }
      ]
    },
    {
      "pregunta": "Hay capacidad suficiente en dos regiones. El sistema decide dónde ejecutar una petición por latencia, coste y disponibilidad. ¿Qué está haciendo?",
      "opciones": [
        {
          "texto": "Predicción de inventario",
          "correcta": false,
          "feedback": "Estima unidades futuras y no resuelve el destino de ejecución."
        },
        {
          "texto": "Validación de etiquetas",
          "correcta": false,
          "feedback": "Revisar etiquetas de datos no distribuye una carga entre regiones."
        },
        {
          "texto": "Enrutamiento inteligente",
          "correcta": true,
          "feedback": "Escoge una ubicación para el trabajo considerando las condiciones relevantes."
        },
        {
          "texto": "Limpieza de duplicados",
          "correcta": false,
          "feedback": "Eliminar repeticiones modifica datos, no selecciona la región que procesará la petición."
        }
      ]
    },
    {
      "pregunta": "Un modelo señala tráfico inusual en una nube híbrida. ¿Qué conclusión se justifica solo con esa señal?",
      "opciones": [
        {
          "texto": "Hay una anomalía que investigar",
          "correcta": true,
          "feedback": "Un desvío del patrón normal permite priorizar revisión; no identifica por sí solo la causa."
        },
        {
          "texto": "Hay una identidad confirmada",
          "correcta": false,
          "feedback": "Un patrón de volumen no identifica de manera concluyente a una persona."
        },
        {
          "texto": "Hay una pérdida demostrada",
          "correcta": false,
          "feedback": "La anomalía no prueba que haya salido información ni que se haya perdido."
        },
        {
          "texto": "Hay una intrusión ya probada",
          "correcta": false,
          "feedback": "Una operación legítima excepcional también puede producir tráfico inusual."
        }
      ]
    },
    {
      "pregunta": "Tras rediseñar la plataforma de riesgo, ¿qué prueba comprueba mejor la condición de refactorización del caso?",
      "opciones": [
        {
          "texto": "Medir el tamaño del paquete",
          "correcta": false,
          "feedback": "Un binario más pequeño puede producir un resultado financiero distinto."
        },
        {
          "texto": "Revisar los nuevos nombres",
          "correcta": false,
          "feedback": "La legibilidad de nombres no demuestra que el cálculo haga lo mismo."
        },
        {
          "texto": "Comparar salidas equivalentes",
          "correcta": true,
          "feedback": "Con entradas equivalentes, contrastar resultados permite detectar cambios en el comportamiento externo."
        },
        {
          "texto": "Contar las clases eliminadas",
          "correcta": false,
          "feedback": "El número de clases mide estructura, no la conservación de decisiones de riesgo."
        }
      ]
    },
    {
      "pregunta": "¿Qué práctica combina confidencialidad y revisión humana en el ejemplo de Granite?",
      "opciones": [
        {
          "texto": "Publicación total del código",
          "correcta": false,
          "feedback": "Que el modelo sea abierto no exige publicar el código sensible de la empresa."
        },
        {
          "texto": "Envío íntegro a terceros",
          "correcta": false,
          "feedback": "Transferir íntegramente el código contradice el motivo para ejecutarlo localmente."
        },
        {
          "texto": "Aceptación sin inspección",
          "correcta": false,
          "feedback": "El ejemplo mantiene revisión humana; aceptar todo elimina ese control."
        },
        {
          "texto": "Inferencia local y revisión",
          "correcta": true,
          "feedback": "Evita enviar necesariamente el código fuera y conserva la decisión del equipo sobre los cambios."
        }
      ]
    },
    {
      "pregunta": "Las tareas X e Y necesitan la salida de Z, pero no dependen entre sí. ¿Qué planificación conserva la dependencia y aprovecha el paralelismo?",
      "opciones": [
        {
          "texto": "Primero Z; después X e Y juntas",
          "correcta": true,
          "feedback": "Ambas reciben la salida requerida y pueden ejecutarse en paralelo una vez terminada Z."
        },
        {
          "texto": "Primero X e Y; finalmente va Z",
          "correcta": false,
          "feedback": "Invierte la relación entre el productor del dato y las dos tareas que lo consumen."
        },
        {
          "texto": "Primero X; después Z e Y juntas",
          "correcta": false,
          "feedback": "X se ejecutaría antes de que exista su entrada obligatoria."
        },
        {
          "texto": "Primero Y; después X y Z juntas",
          "correcta": false,
          "feedback": "Y empezaría sin la salida de Z; X tampoco debe empezar al mismo tiempo que Z."
        }
      ]
    },
    {
      "pregunta": "Según los ejemplos del PDF, ¿qué par asocia transformación de datos con almacén analítico, en ese orden?",
      "opciones": [
        {
          "texto": "AWS Glue y Amazon Redshift",
          "correcta": true,
          "feedback": "La sesión asigna ETL a Glue y almacenamiento analítico a Redshift."
        },
        {
          "texto": "Apache Spark y Apache Dask",
          "correcta": false,
          "feedback": "Ambos son ejemplos de procesamiento distribuido; Dask no es el almacén del ejemplo."
        },
        {
          "texto": "Amazon Redshift y AWS Glue",
          "correcta": false,
          "feedback": "Contiene los dos nombres, pero invierte sus funciones."
        },
        {
          "texto": "Apache Airflow y AWS Glue",
          "correcta": false,
          "feedback": "Airflow orquesta tareas y Glue transforma; falta el almacén analítico en segundo lugar."
        }
      ]
    },
    {
      "pregunta": "¿Qué pregunta de negocio requiere predicción en lugar de limitarse a describir lo observado?",
      "opciones": [
        {
          "texto": "¿Qué clientes se fueron ayer?",
          "correcta": false,
          "feedback": "Es un recuento retrospectivo de un hecho ya observado."
        },
        {
          "texto": "¿Qué clientes entraron ayer?",
          "correcta": false,
          "feedback": "Describe una actividad pasada, aunque su medición requiera analizar datos."
        },
        {
          "texto": "¿Qué clientes llamaron ayer?",
          "correcta": false,
          "feedback": "Identificar llamadas ya registradas no exige pronosticar una llamada futura."
        },
        {
          "texto": "¿Qué clientes se irán mañana?",
          "correcta": true,
          "feedback": "Solicita estimar un resultado todavía desconocido a partir de los datos disponibles."
        }
      ]
    },
    {
      "pregunta": "Dos series crecen juntas, pero no hay mecanismo que conecte sus fenómenos. ¿Qué lectura es defendible?",
      "opciones": [
        {
          "texto": "Coincidencia sin causa probada",
          "correcta": true,
          "feedback": "La correlación puede ser real como medida y aun así no sustentar una explicación causal."
        },
        {
          "texto": "Causalidad inversa demostrada",
          "correcta": false,
          "feedback": "Invertir la dirección de la hipótesis no aporta evidencia del mecanismo."
        },
        {
          "texto": "Causalidad directa demostrada",
          "correcta": false,
          "feedback": "La evolución conjunta no demuestra que una variable produzca la otra."
        },
        {
          "texto": "Predicción futura garantizada",
          "correcta": false,
          "feedback": "Una relación histórica espuria puede desaparecer y no garantiza capacidad predictiva."
        }
      ]
    },
    {
      "pregunta": "Se quiere reconstruir la ruta real de cada pedido y medir dónde esperó, usando marcas de tiempo del ERP. ¿Qué enfoque encaja?",
      "opciones": [
        {
          "texto": "Minería de opiniones",
          "correcta": false,
          "feedback": "Analiza expresiones de clientes, no el recorrido registrado de cada pedido."
        },
        {
          "texto": "Análisis de canastas",
          "correcta": false,
          "feedback": "Busca coexistencia de productos en compras, no el orden temporal del proceso."
        },
        {
          "texto": "Regresión de precios",
          "correcta": false,
          "feedback": "Predice una cantidad de precio; no reconstruye la secuencia de actividades."
        },
        {
          "texto": "Minería de procesos",
          "correcta": true,
          "feedback": "Relaciona eventos de cada caso para reconstruir trayectorias y medir esperas."
        }
      ]
    },
    {
      "pregunta": "¿Qué tarea convierte reseñas abiertas en información comparable mediante minería de texto?",
      "opciones": [
        {
          "texto": "Ordenar pedidos por su importe",
          "correcta": false,
          "feedback": "El importe ya es estructurado; ordenarlo no analiza el contenido de una reseña."
        },
        {
          "texto": "Extraer temas de los comentarios",
          "correcta": true,
          "feedback": "Transforma lenguaje libre en atributos o grupos interpretables."
        },
        {
          "texto": "Sumar los importes por tienda",
          "correcta": false,
          "feedback": "Agrega una variable numérica, no transforma texto no estructurado."
        },
        {
          "texto": "Medir las horas entre entregas",
          "correcta": false,
          "feedback": "Calcula un intervalo de eventos; no interpreta lo que escribió el cliente."
        }
      ]
    },
    {
      "pregunta": "Antes de adquirir datos para un proyecto de abandono de clientes, ¿qué acuerdo debe alcanzarse primero?",
      "opciones": [
        {
          "texto": "Precisar la decisión de negocio",
          "correcta": true,
          "feedback": "El objetivo define qué significa abandono, para qué horizonte y qué datos son pertinentes."
        },
        {
          "texto": "Elegir el color del informe",
          "correcta": false,
          "feedback": "El formato de presentación viene después de saber qué decisión se va a apoyar."
        },
        {
          "texto": "Escoger la red con más capas",
          "correcta": false,
          "feedback": "Fijar un modelo antes del objetivo invierte el orden del proceso."
        },
        {
          "texto": "Comprar la fuente más extensa",
          "correcta": false,
          "feedback": "El volumen no acredita pertinencia y puede crear gasto sin utilidad."
        }
      ]
    },
    {
      "pregunta": "Durante la preparación aparece un pago extremadamente alto en un estudio de fraude. ¿Qué hacer antes de eliminarlo?",
      "opciones": [
        {
          "texto": "Igualarlo al pago promedio",
          "correcta": false,
          "feedback": "La sustitución oculta la desviación sin aclarar si era válida."
        },
        {
          "texto": "Declararlo fraude probado",
          "correcta": false,
          "feedback": "Un importe alto es una señal, no prueba suficiente de fraude."
        },
        {
          "texto": "Borrarlo por ser extremo",
          "correcta": false,
          "feedback": "Eliminar automáticamente extremos puede borrar los casos de interés."
        },
        {
          "texto": "Investigar su procedencia",
          "correcta": true,
          "feedback": "Podría ser un error o la señal que el estudio necesita detectar; la fuente ayuda a distinguirlos."
        }
      ]
    },
    {
      "pregunta": "Sin etiquetas previas de clientes, se quieren descubrir perfiles según hábitos similares. ¿Qué técnica corresponde?",
      "opciones": [
        {
          "texto": "Clasificación supervisada",
          "correcta": false,
          "feedback": "Necesitaría categorías objetivo conocidas para aprender a asignarlas."
        },
        {
          "texto": "Agrupamiento sin etiquetas",
          "correcta": true,
          "feedback": "El clustering descubre grupos a partir de la similitud entre observaciones."
        },
        {
          "texto": "Regresión de un importe",
          "correcta": false,
          "feedback": "Estimaría una variable numérica en lugar de descubrir perfiles."
        },
        {
          "texto": "Reglas de cesta de compra",
          "correcta": false,
          "feedback": "Revelan coocurrencias de artículos; no definen el agrupamiento de clientes descrito."
        }
      ]
    },
    {
      "pregunta": "De 200 cestas, 50 contienen A y 20 contienen tanto A como B. Para A → B, ¿cuáles son el soporte y la confianza?",
      "opciones": [
        {
          "texto": "10 % y 25 %",
          "correcta": false,
          "feedback": "El soporte es correcto, pero 50/200 mide la prevalencia de A, no la confianza."
        },
        {
          "texto": "25 % y 40 %",
          "correcta": false,
          "feedback": "50/200 es la frecuencia de A solo como condición; el soporte de la regla exige A y B."
        },
        {
          "texto": "10 % y 40 %",
          "correcta": true,
          "feedback": "El soporte es 20/200; la confianza es 20/50 entre las cestas que contienen A."
        },
        {
          "texto": "40 % y 10 %",
          "correcta": false,
          "feedback": "Estos porcentajes usan los denominadores apropiados, pero en el orden contrario."
        }
      ]
    },
    {
      "pregunta": "Una empresa quiere estimar cuántas botellas necesitará en verano, no si la demanda será «alta» o «baja». ¿Cuál es la tarea?",
      "opciones": [
        {
          "texto": "Regresión de una cantidad",
          "correcta": true,
          "feedback": "El objetivo es numérico: el número necesario de botellas."
        },
        {
          "texto": "Clasificación de niveles",
          "correcta": false,
          "feedback": "Respondería con una clase como «alta», que el caso distingue del número de unidades."
        },
        {
          "texto": "Detección de anomalías",
          "correcta": false,
          "feedback": "Identificaría situaciones atípicas, no la demanda esperada en unidades."
        },
        {
          "texto": "Agrupación de productos",
          "correcta": false,
          "feedback": "Hallaría productos parecidos, sin estimar directamente el volumen necesario."
        }
      ]
    },
    {
      "pregunta": "Para asignar una clase se vota entre los cinco ejemplos etiquetados más próximos al nuevo caso. ¿Qué método se usa?",
      "opciones": [
        {
          "texto": "Árbol de decisión simple",
          "correcta": false,
          "feedback": "Un árbol sigue reglas en ramas, en lugar de votar por cercanía entre ejemplos."
        },
        {
          "texto": "Red neuronal por capas",
          "correcta": false,
          "feedback": "La red combina pesos y activaciones aprendidos, no una votación explícita de vecinos."
        },
        {
          "texto": "K vecinos más cercanos",
          "correcta": true,
          "feedback": "KNN basa la decisión en la proximidad y en las clases de los vecinos seleccionados."
        },
        {
          "texto": "Regresión lineal simple",
          "correcta": false,
          "feedback": "Su forma básica estima una cantidad mediante una relación lineal, no por voto local."
        }
      ]
    },
    {
      "pregunta": "Una explicación muestra una secuencia de condiciones que se bifurcan hasta una hoja con el resultado. ¿Qué representa?",
      "opciones": [
        {
          "texto": "Una regla de canasta",
          "correcta": false,
          "feedback": "Expresaría una asociación entre artículos y no necesariamente una secuencia de ramas."
        },
        {
          "texto": "Un registro de eventos",
          "correcta": false,
          "feedback": "Un registro conserva hechos observados, no la estructura del modelo que decide."
        },
        {
          "texto": "Un árbol de decisión",
          "correcta": true,
          "feedback": "Los nodos evalúan condiciones y las ramas conducen a hojas con predicciones."
        },
        {
          "texto": "Un grupo por similitud",
          "correcta": false,
          "feedback": "Un grupo reúne ejemplos próximos; no describe el recorrido por condiciones hasta una hoja."
        }
      ]
    },
    {
      "pregunta": "La pérdida del modelo es casi cero en los datos usados para entrenar. ¿Qué falta antes de confiar en predicciones nuevas?",
      "opciones": [
        {
          "texto": "Duplicar filas de origen",
          "correcta": false,
          "feedback": "Repetir los mismos casos no genera una prueba independiente."
        },
        {
          "texto": "Evaluar con datos no vistos",
          "correcta": true,
          "feedback": "Contrastar con ejemplos independientes comprueba si el aprendizaje generaliza."
        },
        {
          "texto": "Releer la pérdida inicial",
          "correcta": false,
          "feedback": "El valor inicial da contexto al ajuste, pero no prueba rendimiento fuera del entrenamiento."
        },
        {
          "texto": "Cambiar el color de curvas",
          "correcta": false,
          "feedback": "La apariencia del gráfico no aporta evidencia de validez predictiva."
        }
      ]
    },
    {
      "pregunta": "Un patrón escolar se repetía en la muestra y ya fue validado. ¿Qué falta para convertirlo en conocimiento aplicable por la dirección?",
      "opciones": [
        {
          "texto": "Interpretar su utilidad práctica",
          "correcta": true,
          "feedback": "La decisión exige un resultado comprensible, pertinente y útil, no solo un patrón válido."
        },
        {
          "texto": "Aumentar el número de colores",
          "correcta": false,
          "feedback": "Añadir colores puede alterar la presentación sin aclarar qué decisión respalda."
        },
        {
          "texto": "Ocultar los límites del estudio",
          "correcta": false,
          "feedback": "Esconder limitaciones impide valorar dónde y para quién se aplica el resultado."
        },
        {
          "texto": "Declararlo causa del rendimiento",
          "correcta": false,
          "feedback": "La validación de una asociación no autoriza una inferencia causal sobre resultados escolares."
        }
      ]
    }
  ]
};
