window.QUIZ_DATA = {
  "id": "s09",
  "titulo": "Sesión 09 · Gestión de datos en sistemas integrados",
  "fuente": "S09_SII.pdf · 64 páginas de origen",
  "preguntas": [
    {
      "pregunta": "Una universidad prevé unir dos bancos de datos personales. ¿Qué evidencia corresponde a la fase preventiva descrita en el curso?",
      "opciones": [
        {
          "texto": "Una evaluación previa del impacto",
          "correcta": true,
          "feedback": "Documenta los riesgos que crea el cruce antes de ejecutar la integración."
        },
        {
          "texto": "Un acta de cierre del despliegue",
          "correcta": false,
          "feedback": "Acredita un hito posterior a la construcción; llega tarde para la evaluación preventiva."
        },
        {
          "texto": "Un informe del primer incidente",
          "correcta": false,
          "feedback": "Reconstruye algo que ya ocurrió; no evalúa la integración por adelantado."
        },
        {
          "texto": "Un reporte mensual de consultas",
          "correcta": false,
          "feedback": "Describe el uso del sistema en marcha, no el riesgo del proyecto antes de construirlo."
        }
      ]
    },
    {
      "pregunta": "Una persona detecta un número de identificación equivocado y pide que se sustituya por el verdadero. ¿Qué derecho ARCO ejerce?",
      "opciones": [
        {
          "texto": "Oposición al tratamiento",
          "correcta": false,
          "feedback": "La oposición cuestiona un tratamiento, no indica por sí sola cuál es el valor correcto."
        },
        {
          "texto": "Rectificación del dato",
          "correcta": true,
          "feedback": "Lo que pide es corregir un valor inexacto, no suprimir el registro."
        },
        {
          "texto": "Acceso a sus registros",
          "correcta": false,
          "feedback": "El acceso permite conocer la información; la persona ya la conoce y pide modificarla."
        },
        {
          "texto": "Cancelación del dato",
          "correcta": false,
          "feedback": "La cancelación persigue la supresión cuando procede; aquí se quiere conservar el dato correcto."
        }
      ]
    },
    {
      "pregunta": "¿Qué referencia escogerías para evaluar la calidad del dato mismo, en lugar de la gestión de riesgos o del SGSI?",
      "opciones": [
        {
          "texto": "ISO/IEC 27005",
          "correcta": false,
          "feedback": "Sus directrices son para gestionar riesgos de seguridad, no para modelar la calidad del dato."
        },
        {
          "texto": "ISO/IEC 27001",
          "correcta": false,
          "feedback": "Se refiere a requisitos del sistema de gestión de seguridad de la información."
        },
        {
          "texto": "Norma ISO 31000",
          "correcta": false,
          "feedback": "Orienta la gestión de riesgos en general; su objeto no es un modelo de calidad de datos."
        },
        {
          "texto": "ISO/IEC 25012",
          "correcta": true,
          "feedback": "La sesión la identifica como modelo de calidad de datos."
        }
      ]
    },
    {
      "pregunta": "Un conjunto reemplaza nombres por códigos y guarda aparte la tabla que permite identificarlos. ¿Qué se ha aplicado?",
      "opciones": [
        {
          "texto": "Autorización por funciones",
          "correcta": false,
          "feedback": "Asignar permisos a un rol no explica por qué se sustituyeron los nombres por códigos."
        },
        {
          "texto": "Anonimización irreversible",
          "correcta": false,
          "feedback": "La existencia de la tabla de correspondencias impide sostener que la desvinculación sea irreversible."
        },
        {
          "texto": "Seudonimización reversible",
          "correcta": true,
          "feedback": "La tabla separada permite volver a vincular el código con una identidad."
        },
        {
          "texto": "Autenticación multifactor",
          "correcta": false,
          "feedback": "Verificar la identidad con varios factores no transforma los valores guardados en el conjunto."
        }
      ]
    },
    {
      "pregunta": "Un cliente exige evidencia de que los controles funcionaron durante el semestre. ¿Qué entregable responde directamente a esa exigencia?",
      "opciones": [
        {
          "texto": "Un diagrama de procesos",
          "correcta": false,
          "feedback": "Representa cómo debería fluir el trabajo, no cómo funcionaron los controles durante el semestre."
        },
        {
          "texto": "Un catálogo de controles",
          "correcta": false,
          "feedback": "Enumera medidas de referencia, pero no aporta evidencia de que este proveedor las ejecutó."
        },
        {
          "texto": "Un informe SOC 2 tipo 1",
          "correcta": false,
          "feedback": "Evalúa el diseño en una fecha, sin acreditar seis meses de funcionamiento."
        },
        {
          "texto": "Un informe SOC 2 tipo 2",
          "correcta": true,
          "feedback": "Además del diseño, evalúa la operación de los controles durante el período acordado."
        }
      ]
    },
    {
      "pregunta": "El alcance de un encargo es el gobierno de TI, no el control interno empresarial en general. ¿Qué referencia del temario encaja mejor?",
      "opciones": [
        {
          "texto": "El marco COBIT",
          "correcta": true,
          "feedback": "Su foco es el gobierno y la gestión de la información y la tecnología."
        },
        {
          "texto": "El modelo COSO",
          "correcta": false,
          "feedback": "Es pertinente para el control interno y los riesgos de la entidad en un alcance más amplio."
        },
        {
          "texto": "La norma ISO 9001",
          "correcta": false,
          "feedback": "Su objeto es la gestión de la calidad en la organización, no específicamente el gobierno de TI."
        },
        {
          "texto": "El informe SOC 2",
          "correcta": false,
          "feedback": "Es un informe sobre controles de servicios, no un marco general para dirigir TI."
        }
      ]
    },
    {
      "pregunta": "Una aplicación pide el salario para enviar una constancia que solo requiere el correo. ¿Qué decisión aplica minimización?",
      "opciones": [
        {
          "texto": "Dejar de pedir el salario",
          "correcta": true,
          "feedback": "El campo se elimina porque no sirve al fin declarado."
        },
        {
          "texto": "Ocultar el salario al jefe",
          "correcta": false,
          "feedback": "Restringir al lector no elimina el dato superfluo de la recogida."
        },
        {
          "texto": "Cifrar el campo de salario",
          "correcta": false,
          "feedback": "El cifrado protege el contenido, pero conserva una recogida innecesaria."
        },
        {
          "texto": "Pedir el salario al final",
          "correcta": false,
          "feedback": "Cambiar el momento de la pregunta no justifica recopilar el dato."
        }
      ]
    },
    {
      "pregunta": "Al unir dos fuentes aparecen fechas incompatibles para el mismo hecho. ¿Qué medida de la matriz ataca directamente esa inexactitud?",
      "opciones": [
        {
          "texto": "Separar segmentos de red",
          "correcta": false,
          "feedback": "La segregación reduce exposición entre redes, pero no determina qué fecha es válida."
        },
        {
          "texto": "Cifrar las bases de datos",
          "correcta": false,
          "feedback": "Dos fechas contradictorias pueden seguir siéndolo después de cifrarlas."
        },
        {
          "texto": "Validar y depurar registros",
          "correcta": true,
          "feedback": "Contrastar reglas y limpiar inconsistencias actúa sobre la calidad del cruce."
        },
        {
          "texto": "Exigir otro factor de acceso",
          "correcta": false,
          "feedback": "Un segundo factor comprueba mejor la identidad de acceso, no la exactitud del contenido."
        }
      ]
    },
    {
      "pregunta": "El equipo quiere revisar su propio código sin ejecutar la aplicación. ¿Qué control corresponde?",
      "opciones": [
        {
          "texto": "Análisis de las dependencias",
          "correcta": false,
          "feedback": "SCA se centra en los componentes incorporados, no en la lógica propia indicada."
        },
        {
          "texto": "Análisis estático del código",
          "correcta": true,
          "feedback": "SAST examina el código sin necesitar la aplicación funcionando."
        },
        {
          "texto": "Análisis de eventos del SIEM",
          "correcta": false,
          "feedback": "Los eventos son evidencia operativa, no un examen estático del código fuente."
        },
        {
          "texto": "Análisis dinámico del sitio",
          "correcta": false,
          "feedback": "DAST observa el comportamiento de una aplicación en ejecución."
        }
      ]
    },
    {
      "pregunta": "Se necesita probar una integración sin copiar expedientes identificables. ¿Qué conjunto resolvería el caso tal como está planteado?",
      "opciones": [
        {
          "texto": "Datos reales comprimidos",
          "correcta": false,
          "feedback": "Comprimir cambia la representación del archivo, no elimina la información personal."
        },
        {
          "texto": "Datos sintéticos de prueba",
          "correcta": true,
          "feedback": "Pueden representar formatos y relaciones necesarios sin reproducir los expedientes de personas reales."
        },
        {
          "texto": "Datos reales sin ordenar",
          "correcta": false,
          "feedback": "La posición de las filas no impide reconocer a las personas."
        },
        {
          "texto": "Datos reales en otra tabla",
          "correcta": false,
          "feedback": "Cambiar de tabla conserva los valores identificables y el problema de privacidad."
        }
      ]
    },
    {
      "pregunta": "¿Qué control ayuda a detectar que una biblioteca de terceros incluida en una entrega tiene un fallo ya conocido?",
      "opciones": [
        {
          "texto": "Documentar procesos mediante BPM",
          "correcta": false,
          "feedback": "Representar un proceso no identifica las versiones de componentes que incorpora el software."
        },
        {
          "texto": "Inventariar componentes con SCA",
          "correcta": true,
          "feedback": "SCA identifica las dependencias y permite contrastarlas con avisos de vulnerabilidades conocidas."
        },
        {
          "texto": "Clasificar accesos mediante RBAC",
          "correcta": false,
          "feedback": "El control por roles define permisos de usuarios, no el estado de seguridad de una biblioteca."
        },
        {
          "texto": "Centralizar eventos con un SIEM",
          "correcta": false,
          "feedback": "El SIEM sirve para observar eventos de operación; no sustituye el inventario de la entrega."
        }
      ]
    },
    {
      "pregunta": "Una persona ya ha iniciado sesión por SSO. ¿Qué decisión expresa confianza cero para el siguiente recurso?",
      "opciones": [
        {
          "texto": "Aceptar el dispositivo por sede",
          "correcta": false,
          "feedback": "La pertenencia a una sede no acredita las condiciones del dispositivo ni los permisos del usuario."
        },
        {
          "texto": "Confiar en cualquier red local",
          "correcta": false,
          "feedback": "La ubicación interna no constituye por sí sola una base de confianza."
        },
        {
          "texto": "Autorizar por usar el mismo SSO",
          "correcta": false,
          "feedback": "SSO reduce autenticaciones repetidas, pero no concede todos los permisos."
        },
        {
          "texto": "Verificar el acceso al recurso",
          "correcta": true,
          "feedback": "Una identidad autenticada no hereda permiso universal: se evalúa la solicitud al recurso."
        }
      ]
    },
    {
      "pregunta": "Para investigar una descarga atípica hay que relacionar eventos de varias aplicaciones. ¿Qué mecanismo es el más directo?",
      "opciones": [
        {
          "texto": "Planificación de los parches",
          "correcta": false,
          "feedback": "El calendario reduce exposición futura, pero no correlaciona los eventos pasados."
        },
        {
          "texto": "Asignación de roles de acceso",
          "correcta": false,
          "feedback": "Los permisos indican qué podía hacer una cuenta, no qué eventos sucedieron en las aplicaciones."
        },
        {
          "texto": "Correlación de eventos en SIEM",
          "correcta": true,
          "feedback": "Reúne registros de varios sistemas para reconstruir el episodio; la anomalía aún debe investigarse."
        },
        {
          "texto": "Rotación de claves de cifrado",
          "correcta": false,
          "feedback": "Renovar claves no reconstruye qué aplicaciones registraron la descarga."
        }
      ]
    },
    {
      "pregunta": "Un domicilio ya rectificado sigue apareciendo mal en otro sistema conectado. ¿Qué parte del proceso faltó?",
      "opciones": [
        {
          "texto": "Propagar la corrección aceptada",
          "correcta": true,
          "feedback": "La rectificación debe reflejarse en las copias vinculadas que correspondan al tratamiento."
        },
        {
          "texto": "Duplicar el registro del titular",
          "correcta": false,
          "feedback": "Crear otra fila puede aumentar las incoherencias sin corregir la copia anterior."
        },
        {
          "texto": "Renovar la clave de la cuenta",
          "correcta": false,
          "feedback": "La contraseña sirve para autenticarse; no cambia los datos de contacto replicados."
        },
        {
          "texto": "Ocultar el domicilio en pantalla",
          "correcta": false,
          "feedback": "Enmascarar la vista deja intacto el valor incorrecto en la fuente conectada."
        }
      ]
    },
    {
      "pregunta": "Los archivos llegan sin cambios al destino y allí se normalizan después. ¿Cuál es el orden observado?",
      "opciones": [
        {
          "texto": "Transformar, extraer y cargar",
          "correcta": false,
          "feedback": "La fuente ya se ha leído antes de que sea posible normalizar sus datos en destino."
        },
        {
          "texto": "Extraer, cargar y transformar",
          "correcta": true,
          "feedback": "Cargar el original antes de transformarlo caracteriza el patrón ELT."
        },
        {
          "texto": "Cargar, transformar y extraer",
          "correcta": false,
          "feedback": "Coloca la extracción al final, aunque los archivos tuvieron que salir primero de la fuente."
        },
        {
          "texto": "Extraer, transformar y cargar",
          "correcta": false,
          "feedback": "En ETL la transformación precede a la carga en el destino descrito."
        }
      ]
    },
    {
      "pregunta": "El sistema exige fecha e importe con formatos definidos antes de aceptar una venta en la tabla. ¿Dónde se aplica el esquema?",
      "opciones": [
        {
          "texto": "Al escribir en el almacén",
          "correcta": true,
          "feedback": "El dato debe conformarse al esquema antes de quedar en la tabla preparada."
        },
        {
          "texto": "Al exportar el informe",
          "correcta": false,
          "feedback": "Exportar es una operación posterior y no explica la validación en el ingreso."
        },
        {
          "texto": "Al consultar el original",
          "correcta": false,
          "feedback": "Aplicarlo al consultar el original sería esquema en lectura, no la validación descrita."
        },
        {
          "texto": "Al mostrar cada gráfico",
          "correcta": false,
          "feedback": "La visualización ocurre después de que la tabla ya aceptó o rechazó la fila."
        }
      ]
    },
    {
      "pregunta": "Marketing recibe un subconjunto analítico diseñado solo para las campañas del departamento. ¿Qué describe mejor su alcance?",
      "opciones": [
        {
          "texto": "Un lago bruto corporativo",
          "correcta": false,
          "feedback": "Un lago bruto conserva originales variados; no designa la vista preparada para marketing."
        },
        {
          "texto": "Un data mart departamental",
          "correcta": true,
          "feedback": "El rasgo decisivo es el alcance temático o departamental de los datos preparados."
        },
        {
          "texto": "Un registro transaccional",
          "correcta": false,
          "feedback": "El registro captura operaciones individuales, no define un subconjunto analítico departamental."
        },
        {
          "texto": "Un catálogo de metadatos",
          "correcta": false,
          "feedback": "Un catálogo describe los conjuntos disponibles; no es el conjunto analítico de campañas."
        }
      ]
    },
    {
      "pregunta": "En las tres capas del almacén, ¿a cuál corresponde el motor OLAP que ejecuta las consultas?",
      "opciones": [
        {
          "texto": "A la capa inferior de ingreso",
          "correcta": false,
          "feedback": "La inferior recibe y almacena datos; su papel no es la ejecución analítica descrita."
        },
        {
          "texto": "A la capa de captura en origen",
          "correcta": false,
          "feedback": "La captura en el sistema fuente precede al almacén y no es su motor OLAP."
        },
        {
          "texto": "A la capa de informes finales",
          "correcta": false,
          "feedback": "La capa superior muestra resultados al usuario; no es el motor que los calcula."
        },
        {
          "texto": "A la capa analítica intermedia",
          "correcta": true,
          "feedback": "La capa intermedia procesa consultas entre la persistencia y la presentación."
        }
      ]
    },
    {
      "pregunta": "Se quieren conservar audios, imágenes y reseñas sin conocer aún todas las preguntas de investigación. ¿Qué priorizar?",
      "opciones": [
        {
          "texto": "Un tablero de metas anuales",
          "correcta": false,
          "feedback": "Un tablero presenta indicadores, no conserva los audios y textos originales."
        },
        {
          "texto": "Un informe contable cerrado",
          "correcta": false,
          "feedback": "Fija una interpretación y una fecha de corte en vez de preservar material para explorar."
        },
        {
          "texto": "Un mart de totales mensuales",
          "correcta": false,
          "feedback": "La agregación elimina el detalle necesario para preguntas futuras sobre objetos individuales."
        },
        {
          "texto": "Un lago en formatos nativos",
          "correcta": true,
          "feedback": "Preserva detalle y variedad para decidir después cómo interpretar cada fuente."
        }
      ]
    },
    {
      "pregunta": "Los archivos históricos se triplican, pero el volumen de consultas permanece igual. ¿Qué propiedad evita ampliar cómputo por obligación?",
      "opciones": [
        {
          "texto": "Vincular el disco a cada motor",
          "correcta": false,
          "feedback": "El acoplamiento obliga a crecer por unidades conjuntas y produce el problema descrito."
        },
        {
          "texto": "Duplicar los nodos de consultas",
          "correcta": false,
          "feedback": "Duplica justo el recurso cuya demanda no ha crecido; no separa las dos capacidades."
        },
        {
          "texto": "Separar cómputo y almacenamiento",
          "correcta": true,
          "feedback": "Permite aumentar capacidad para objetos sin incrementar en la misma proporción los motores de proceso."
        },
        {
          "texto": "Convertir cada archivo en índice",
          "correcta": false,
          "feedback": "La indexación cambia la forma de buscar, no la dependencia entre capacidades."
        }
      ]
    },
    {
      "pregunta": "El lago contiene miles de objetos que nadie sabe identificar ni interpretar. ¿Cuál sería el primer cambio más útil?",
      "opciones": [
        {
          "texto": "Repartir objetos en más carpetas",
          "correcta": false,
          "feedback": "Una jerarquía física sin definiciones ni procedencia no resuelve la interpretación."
        },
        {
          "texto": "Reducir el tiempo de las copias",
          "correcta": false,
          "feedback": "Acelerar copias mejora una operación, pero no hace comprensibles los objetos."
        },
        {
          "texto": "Comprar discos de más capacidad",
          "correcta": false,
          "feedback": "Resuelve falta de espacio, no falta de contexto sobre lo que ya se conserva."
        },
        {
          "texto": "Catalogar origen y significado",
          "correcta": true,
          "feedback": "Los metadatos permiten descubrir qué representa cada objeto y si resulta adecuado."
        }
      ]
    },
    {
      "pregunta": "La empresa quiere conservar clics crudos y ejecutar BI gobernado en la misma plataforma. ¿Qué diseño reúne ambas características?",
      "opciones": [
        {
          "texto": "Un lakehouse con catálogo",
          "correcta": true,
          "feedback": "El híbrido conserva la flexibilidad del lago y añade controles y capacidades analíticas."
        },
        {
          "texto": "Un mart de ventas por mes",
          "correcta": false,
          "feedback": "Un mart preparado sirve al análisis departamental, pero no conserva por sí mismo todo el flujo crudo."
        },
        {
          "texto": "Un lago sin capa analítica",
          "correcta": false,
          "feedback": "Preserva los clics, pero falta la parte de consulta gobernada e integrada que pide el caso."
        },
        {
          "texto": "Un panel de clics por día",
          "correcta": false,
          "feedback": "El panel es un consumidor de resultados, no una arquitectura de retención y análisis."
        }
      ]
    },
    {
      "pregunta": "En el lakehouse, ¿qué capa mantiene el catálogo y ayuda a aplicar índices, esquemas y reglas de calidad?",
      "opciones": [
        {
          "texto": "La capa de metadatos",
          "correcta": true,
          "feedback": "Describe los objetos y sustenta controles que un mero contenedor de archivos no ofrece."
        },
        {
          "texto": "La capa de ingestión",
          "correcta": false,
          "feedback": "Su papel es recibir fuentes por lotes o en flujo, no describir cada objeto ya almacenado."
        },
        {
          "texto": "La capa de objetos",
          "correcta": false,
          "feedback": "Guarda contenido; disponer de bytes no basta para imponer semántica y reglas de calidad."
        },
        {
          "texto": "La capa de consumo",
          "correcta": false,
          "feedback": "Aloja clientes y herramientas que usan datos; no mantiene por esa función el catálogo."
        }
      ]
    },
    {
      "pregunta": "Una actualización de dos tablas debe confirmarse entera o no confirmarse. ¿Qué propiedad ACID exige la regla?",
      "opciones": [
        {
          "texto": "La durabilidad",
          "correcta": false,
          "feedback": "Preserva cambios ya confirmados; no decide si se confirma una fracción de la operación."
        },
        {
          "texto": "El aislamiento",
          "correcta": false,
          "feedback": "Regula la interacción entre transacciones concurrentes, no el carácter de todo o nada."
        },
        {
          "texto": "La atomicidad",
          "correcta": true,
          "feedback": "Trata la operación como una unidad: no queda confirmada solo una parte."
        },
        {
          "texto": "La consistencia",
          "correcta": false,
          "feedback": "Exige preservar restricciones del estado válido; la frase «entera o no» señala atomicidad."
        }
      ]
    },
    {
      "pregunta": "Para publicar el mismo KPI validado cada lunes, ¿qué característica prima sobre la libertad de explorar formatos desconocidos?",
      "opciones": [
        {
          "texto": "Captura continua de todo audio",
          "correcta": false,
          "feedback": "La amplitud de captura no asegura una definición estable ni una consulta equivalente cada lunes."
        },
        {
          "texto": "Consultas repetibles y estables",
          "correcta": true,
          "feedback": "El indicador debe conservar significado y responder con regularidad en cada corte."
        },
        {
          "texto": "Retención íntegra de imágenes",
          "correcta": false,
          "feedback": "Conservar imágenes puede servir a investigación, pero no hace repetible el cálculo semanal."
        },
        {
          "texto": "Lectura libre de textos crudos",
          "correcta": false,
          "feedback": "La lectura exploratoria no fija reglas compartidas para calcular siempre el mismo KPI."
        }
      ]
    },
    {
      "pregunta": "Un proveedor compara soluciones únicamente por el precio por gigabyte. ¿Qué partida falta para estimar el coste real de un lago?",
      "opciones": [
        {
          "texto": "Catálogo, gobierno y cómputo",
          "correcta": true,
          "feedback": "Los originales solo resultan utilizables si se pueden localizar, controlar y procesar."
        },
        {
          "texto": "Precio por gigabyte guardado",
          "correcta": false,
          "feedback": "Es precisamente la partida que el proveedor ya incluyó en la comparación."
        },
        {
          "texto": "Tarifa del espacio contratado",
          "correcta": false,
          "feedback": "Reformula el coste de capacidad, sin añadir los costes de hacer utilizables los datos."
        },
        {
          "texto": "Importe del disco reservado",
          "correcta": false,
          "feedback": "Sigue valorando soporte físico y omite metadatos, controles y herramientas de proceso."
        }
      ]
    },
    {
      "pregunta": "Nadie acuerda quién puede cambiar la definición corporativa de «cliente». ¿Qué decisión es de gobierno de datos?",
      "opciones": [
        {
          "texto": "Comprimir los archivos viejos",
          "correcta": false,
          "feedback": "La compresión libera espacio sin resolver la autoridad sobre el significado del dato."
        },
        {
          "texto": "Renovar el panel de consultas",
          "correcta": false,
          "feedback": "Cambiar una interfaz no determina quién aprueba las reglas que usa el panel."
        },
        {
          "texto": "Aumentar la memoria del motor",
          "correcta": false,
          "feedback": "La memoria cambia capacidad de ejecución, no quién decide la definición."
        },
        {
          "texto": "Asignar responsables y reglas",
          "correcta": true,
          "feedback": "Establece autoridad y criterios comunes para un concepto transversal."
        }
      ]
    },
    {
      "pregunta": "Una auditora pregunta de qué fuente salió una cifra y qué transformaciones recibió. ¿Qué debe reconstruirse?",
      "opciones": [
        {
          "texto": "El horario de soporte",
          "correcta": false,
          "feedback": "La disponibilidad del equipo no documenta el recorrido del dato."
        },
        {
          "texto": "La cuota de los discos",
          "correcta": false,
          "feedback": "La ocupación de espacio no informa qué operaciones originaron el valor."
        },
        {
          "texto": "La latencia de la red",
          "correcta": false,
          "feedback": "El tiempo de tránsito no identifica la fuente ni las transformaciones."
        },
        {
          "texto": "El linaje de los datos",
          "correcta": true,
          "feedback": "Relaciona fuente, pasos de transformación y resultado para explicar la cifra."
        }
      ]
    },
    {
      "pregunta": "Tras una fusión, dos áreas asignan códigos distintos al mismo cliente. ¿Qué iniciativa aborda esa identidad común?",
      "opciones": [
        {
          "texto": "Expansión del disco local",
          "correcta": false,
          "feedback": "Más espacio permite guardar ambos duplicados, no reconocer al mismo cliente."
        },
        {
          "texto": "Rediseño del tablero anual",
          "correcta": false,
          "feedback": "Una vista distinta puede ocultar la duplicidad sin corregir el dato maestro."
        },
        {
          "texto": "Gestión de datos maestros",
          "correcta": true,
          "feedback": "MDM coordina las entidades clave compartidas, como clientes o productos, entre sistemas."
        },
        {
          "texto": "Rotación de claves locales",
          "correcta": false,
          "feedback": "Cambiar claves criptográficas no reconcilia los identificadores de negocio."
        }
      ]
    },
    {
      "pregunta": "Dos áreas publican «ventas netas» con resultados distintos porque solo una descuenta devoluciones. ¿Qué resuelve el origen de la discrepancia?",
      "opciones": [
        {
          "texto": "Reducir los decimales visibles",
          "correcta": false,
          "feedback": "Redondear solo oculta parte de la diferencia y no armoniza el tratamiento de devoluciones."
        },
        {
          "texto": "Unificar el color del gráfico",
          "correcta": false,
          "feedback": "La apariencia será consistente, pero un cálculo seguirá incluyendo lo que otro descuenta."
        },
        {
          "texto": "Acordar una definición común",
          "correcta": true,
          "feedback": "Un criterio transversal determina qué entra en la métrica y permite comparar ambos cálculos."
        },
        {
          "texto": "Publicar ambas cifras a la vez",
          "correcta": false,
          "feedback": "La simultaneidad elimina diferencias de horario, no diferencias de definición."
        }
      ]
    }
  ]
};
