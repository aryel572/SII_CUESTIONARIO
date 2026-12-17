window.QUIZ_DATA = {
  "id": "s11-si2",
  "titulo": "Sesión 12 · Integración de procesos de negocio, sincronización y KPIs",
  "fuente": "S11_SI2.pdf · 52 páginas de origen",
  "preguntas": [
    {
      "pregunta": "¿Qué convierte aplicaciones aisladas en procesos de negocio integrados?",
      "opciones": [
        {
          "texto": "Un tablero de informes mensual",
          "correcta": false,
          "feedback": "Mostrar informes periódicos no coordina las acciones mientras ocurre el proceso."
        },
        {
          "texto": "Un flujo común y sincronizado",
          "correcta": true,
          "feedback": "La coordinación conecta aplicaciones, datos y participantes para compartir el mismo estado de trabajo."
        },
        {
          "texto": "Demostrar que hay stock útil",
          "correcta": false,
          "feedback": "Comprobar existencias ayuda en ventas, pero no integra por sí solo todo el flujo empresarial."
        },
        {
          "texto": "Una copia manual de cada área",
          "correcta": false,
          "feedback": "Copiar información a mano reproduce silos y demoras en lugar de sincronizar el flujo."
        }
      ]
    },
    {
      "pregunta": "Un símbolo decide si el pedido continúa o vuelve a revisión. ¿Qué elemento BPMN representa esa bifurcación?",
      "opciones": [
        {
          "texto": "Una puerta de enlace",
          "correcta": true,
          "feedback": "La compuerta evalúa una condición, permite continuar por una rama o regresar según el resultado."
        },
        {
          "texto": "Un evento intermedio",
          "correcta": false,
          "feedback": "Un evento intermedio señala que algo ocurre, no decide entre alternativas de flujo."
        },
        {
          "texto": "Un artefacto de datos",
          "correcta": false,
          "feedback": "El artefacto aporta información auxiliar y no controla la decisión del flujo."
        },
        {
          "texto": "Un carril de roles",
          "correcta": false,
          "feedback": "El carril asigna responsabilidad a un participante, sin bifurcar el camino del proceso."
        }
      ]
    },
    {
      "pregunta": "¿Qué modela BPMN con mayor amplitud que un flujo lineal simple?",
      "opciones": [
        {
          "texto": "Solo el horario de oficina",
          "correcta": false,
          "feedback": "Registrar horarios no describe decisiones, paralelismo, excepciones ni colaboración."
        },
        {
          "texto": "Solo las ventas de un mes",
          "correcta": false,
          "feedback": "Limitar el modelo a un período comercial no aprovecha su capacidad de representar el proceso completo."
        },
        {
          "texto": "Solo el precio de un producto",
          "correcta": false,
          "feedback": "El precio es un dato del trabajo, no la estructura ni las alternativas del flujo."
        },
        {
          "texto": "Excepciones y caminos paralelos",
          "correcta": true,
          "feedback": "Integra ramas paralelas, esperas y tratamientos excepcionales en una misma representación."
        }
      ]
    },
    {
      "pregunta": "¿Cuál es un inconveniente importante de emplear BPMN en un equipo sin preparación?",
      "opciones": [
        {
          "texto": "Sirve mejor sin entrenamiento",
          "correcta": false,
          "feedback": "La falta de entrenamiento aumenta el riesgo de usar símbolos con significados distintos."
        },
        {
          "texto": "Exige aprender símbolos complejos",
          "correcta": true,
          "feedback": "La riqueza de la notación requiere formación para evitar lecturas equivocadas del modelo."
        },
        {
          "texto": "No requiere herramientas modernas",
          "correcta": false,
          "feedback": "La ejecución e intercambio dependen de que las herramientas soporten la notación definida."
        },
        {
          "texto": "Elimina toda ambigüedad siempre",
          "correcta": false,
          "feedback": "La lámina advierte que pueden aparecer complejidad y ambigüedad si se modela sin criterio."
        }
      ]
    },
    {
      "pregunta": "Un paso parece largo en el diagrama, pero nadie conoce su demora real. ¿Qué lo confirma como cuello?",
      "opciones": [
        {
          "texto": "Dibujar más símbolos bonitos",
          "correcta": false,
          "feedback": "Una representación más elaborada no aporta la duración real del paso sospechoso."
        },
        {
          "texto": "Medir tiempos por actividad",
          "correcta": true,
          "feedback": "Los tiempos observados permiten ubicar la espera y compararla con las demás actividades."
        },
        {
          "texto": "Archivar el flujo dibujado",
          "correcta": false,
          "feedback": "Guardar el modelo conserva la hipótesis, sin comprobar empíricamente el cuello de botella."
        },
        {
          "texto": "Cambiar colores del diagrama",
          "correcta": false,
          "feedback": "El aspecto visual facilita lectura, pero no mide cuánto tarda cada actividad."
        }
      ]
    },
    {
      "pregunta": "¿Cómo se clasifica una API dentro de la lección de integración de procesos?",
      "opciones": [
        {
          "texto": "Como objetivo empresarial",
          "correcta": false,
          "feedback": "La meta es coordinar el proceso; una API es un instrumento para conseguirla."
        },
        {
          "texto": "Como silo departamental",
          "correcta": false,
          "feedback": "Un silo separa información, justo el problema que la API busca superar."
        },
        {
          "texto": "Como medio de integración",
          "correcta": true,
          "feedback": "Es uno de los mecanismos disponibles para conectar sistemas y ejecutar acciones."
        },
        {
          "texto": "Como fin del proceso total",
          "correcta": false,
          "feedback": "Presentar el medio como finalidad confunde la herramienta con el resultado de negocio."
        }
      ]
    },
    {
      "pregunta": "Un flujo digital permite firmar un PDF en la aprobación. ¿Qué conserva pese a automatizar el envío?",
      "opciones": [
        {
          "texto": "La autorización y la evidencia",
          "correcta": true,
          "feedback": "Automatizar el traslado no elimina la aprobación válida ni el registro que la respalda."
        },
        {
          "texto": "La espera del mensajero local",
          "correcta": false,
          "feedback": "Precisamente se busca evitar el traslado físico y la demora asociada a esa espera."
        },
        {
          "texto": "La copia impresa en archivo",
          "correcta": false,
          "feedback": "Imprimir para archivar regresa al soporte que el flujo digital pretendía evitar."
        },
        {
          "texto": "La revisión por correo externo",
          "correcta": false,
          "feedback": "La firma se incorpora al flujo automatizado, sin depender de un correo fuera del proceso."
        }
      ]
    },
    {
      "pregunta": "Se unen dos catálogos para compartir productos, sin cambiar las aprobaciones. ¿Qué ocurrió principalmente?",
      "opciones": [
        {
          "texto": "Reingeniería completa de proceso",
          "correcta": false,
          "feedback": "Rediseñar la forma de trabajar implicaría alterar tareas y responsabilidades, no solo unir datos."
        },
        {
          "texto": "Automatización robótica total",
          "correcta": false,
          "feedback": "No se describe un robot ejecutando clics ni automatización integral mediante interfaz."
        },
        {
          "texto": "Integración de datos solamente",
          "correcta": true,
          "feedback": "Se compartió información entre sistemas, pero el diseño de actividades permaneció intacto."
        },
        {
          "texto": "Externalización de la tarea clave",
          "correcta": false,
          "feedback": "Externalizar significa encargar el trabajo a un tercero, no conectar dos fuentes internas."
        }
      ]
    },
    {
      "pregunta": "La tienda solicita al inventario reservar unidades y luego pide cobrar. ¿Qué patrón se destaca?",
      "opciones": [
        {
          "texto": "Integración por eventos puros",
          "correcta": false,
          "feedback": "El evento anuncia un hecho ya ocurrido; aquí la tienda solicita acciones concretas."
        },
        {
          "texto": "Automatización por interfaz RPA",
          "correcta": false,
          "feedback": "RPA imita acciones en pantallas, mientras el caso describe solicitudes directas entre sistemas."
        },
        {
          "texto": "Intercambio B2B con socios",
          "correcta": false,
          "feedback": "La reserva y el cobro internos no se presentan como intercambio entre empresas asociadas."
        },
        {
          "texto": "Integración basada en APIs",
          "correcta": true,
          "feedback": "Cada sistema expone operaciones mediante un contrato para que la tienda solicite el resultado."
        }
      ]
    },
    {
      "pregunta": "Al confirmarse una compra se disparan factura y envío. ¿Qué patrón explica la reacción?",
      "opciones": [
        {
          "texto": "Integración por archivos diarios",
          "correcta": false,
          "feedback": "Un archivo periódico no explica la reacción inmediata ante la compra confirmada."
        },
        {
          "texto": "Integración B2B entre socios",
          "correcta": false,
          "feedback": "La factura y el envío forman parte del flujo interno, sin que se mencione un socio externo."
        },
        {
          "texto": "Integración por firma electrónica",
          "correcta": false,
          "feedback": "Firmar documentos pertenece a otra etapa y no dispara automáticamente factura y despacho."
        },
        {
          "texto": "Integración basada en eventos",
          "correcta": true,
          "feedback": "La confirmación actúa como hecho desencadenante de actividades posteriores coordinadas."
        }
      ]
    },
    {
      "pregunta": "Un fabricante envía automáticamente una orden de compra a su proveedor. ¿Qué tipo de integración ocurre?",
      "opciones": [
        {
          "texto": "Integración solo en un tablero",
          "correcta": false,
          "feedback": "Un tablero muestra información, pero no transmite la orden de compra entre organizaciones."
        },
        {
          "texto": "Integración interna por roles",
          "correcta": false,
          "feedback": "solo asignar roles dentro de una empresa no explica el intercambio con el proveedor externo."
        },
        {
          "texto": "Integración por copia manual",
          "correcta": false,
          "feedback": "La transcripción manual contradice el envío automático descrito en el caso fabricante–proveedor."
        },
        {
          "texto": "Integración empresa a empresa",
          "correcta": true,
          "feedback": "Dos organizaciones intercambian una orden mediante protocolos acordados entre ellas."
        }
      ]
    },
    {
      "pregunta": "Seis sistemas quedan conectados unos con otros sin un centro común. ¿Cuántos enlaces directos resultan, sin duplicar pares?",
      "opciones": [
        {
          "texto": "Ocho enlaces directos posibles",
          "correcta": false,
          "feedback": "Ocho no surge de contar todos los pares únicos entre seis sistemas."
        },
        {
          "texto": "Seis enlaces directos posibles",
          "correcta": false,
          "feedback": "Seis contaría un enlace por sistema, pero cada sistema debe enlazarse con otros cinco."
        },
        {
          "texto": "Quince enlaces directos posibles",
          "correcta": true,
          "feedback": "Cada par puede conectarse una vez: 6 × 5 / 2 = 15 enlaces directos posibles."
        },
        {
          "texto": "Doce enlaces directos posibles",
          "correcta": false,
          "feedback": "Doce repite una parte de la multiplicación sin dividir los pares repetidos por dos."
        }
      ]
    },
    {
      "pregunta": "Una aplicación antigua no expone interfaz; un robot registra facturas copiando campos. ¿Qué tecnología actúa?",
      "opciones": [
        {
          "texto": "Informe contable consolidado",
          "correcta": false,
          "feedback": "Un informe resume resultados y no registra facturas operando la aplicación heredada."
        },
        {
          "texto": "Evento publicado en la nube",
          "correcta": false,
          "feedback": "Publicar un evento requiere integración programática, no la imitación de tareas en pantalla."
        },
        {
          "texto": "RPA con software robotizado",
          "correcta": true,
          "feedback": "El robot ejecuta acciones repetitivas en aplicaciones cuando no existe una conexión directa adecuada."
        },
        {
          "texto": "API nativa del proveedor",
          "correcta": false,
          "feedback": "La API formal exigiría una interfaz expuesta, justamente ausente en la aplicación antigua."
        }
      ]
    },
    {
      "pregunta": "Veinte sistemas se conectan mediante adaptadores a un centro común, en vez de enlaces entre pares. ¿Qué enfoque se usa?",
      "opciones": [
        {
          "texto": "Reporte anual independiente",
          "correcta": false,
          "feedback": "Un reporte aislado no conecta operativamente a los veinte sistemas en tiempo de trabajo."
        },
        {
          "texto": "Cadena punto a punto total",
          "correcta": false,
          "feedback": "La cadena directa entre pares es el patrón que la plataforma central busca reducir."
        },
        {
          "texto": "Copia manual por correo",
          "correcta": false,
          "feedback": "Enviar copias por correo no equivale a una plataforma que integra servicios continuamente."
        },
        {
          "texto": "Plataforma central iPaaS",
          "correcta": true,
          "feedback": "El middleware concentra conexiones, transformaciones y servicios compartidos para las aplicaciones."
        }
      ]
    },
    {
      "pregunta": "La disciplina define y mejora el proceso; el software lo ejecuta y vigila. ¿Qué par ordena ambos?",
      "opciones": [
        {
          "texto": "ML y KPI, respectivamente",
          "correcta": false,
          "feedback": "Aprender de datos y medir resultados son funciones distintas de gestionar el proceso."
        },
        {
          "texto": "ERP y CRM, respectivamente",
          "correcta": false,
          "feedback": "Ambos sistemas gestionan dominios empresariales, pero ninguno define aquí el par disciplina–software."
        },
        {
          "texto": "BPMS y BPM, respectivamente",
          "correcta": false,
          "feedback": "Invierte el orden: primero la disciplina de gestión y después su herramienta de soporte."
        },
        {
          "texto": "BPM y BPMS, respectivamente",
          "correcta": true,
          "feedback": "BPM nombra la gestión del proceso y BPMS el sistema que la apoya informáticamente."
        }
      ]
    },
    {
      "pregunta": "Atención, contabilidad y marketing comparten el estado del cliente en un recorrido transversal. ¿Qué enfoque describe la lámina?",
      "opciones": [
        {
          "texto": "Integración vertical acotada",
          "correcta": false,
          "feedback": "La lámina reserva esa etiqueta para conexiones entre unidades administrativas concretas."
        },
        {
          "texto": "Externalización de personal",
          "correcta": false,
          "feedback": "Encargar trabajo fuera no describe el recorrido transversal compartido por las áreas."
        },
        {
          "texto": "Integración horizontal amplia",
          "correcta": true,
          "feedback": "El ejemplo abarca varias áreas dentro del flujo completo de la organización."
        },
        {
          "texto": "Reingeniería radical total",
          "correcta": false,
          "feedback": "Rediseñar radicalmente excede la coordinación transversal descrita en el ejemplo."
        }
      ]
    },
    {
      "pregunta": "Ventas envía por API a Marketing el resultado de una campaña. ¿Qué ejemplo corresponde a la clasificación de la página?",
      "opciones": [
        {
          "texto": "Integración vertical entre áreas",
          "correcta": true,
          "feedback": "La sesión ejemplifica así la conexión directa entre ventas y marketing entre unidades."
        },
        {
          "texto": "Automatización sin conexión",
          "correcta": false,
          "feedback": "Automatizar un envío aislado no sincroniza ventas con marketing mediante la API indicada."
        },
        {
          "texto": "Externalización del proveedor",
          "correcta": false,
          "feedback": "No interviene un proveedor externo; ambas unidades pertenecen a la misma organización."
        },
        {
          "texto": "Integración horizontal completa",
          "correcta": false,
          "feedback": "El caso se limita al enlace entre dos áreas, sin abarcar el recorrido organizacional completo."
        }
      ]
    },
    {
      "pregunta": "Se elimina una aprobación que ya no aporta control y el trámite baja de cinco pasos a cuatro. ¿Qué mejora domina?",
      "opciones": [
        {
          "texto": "Optimización del proceso",
          "correcta": true,
          "feedback": "Se redujo el número de pasos necesarios, no solo se ejecutó más rápido una rutina existente."
        },
        {
          "texto": "Externalización del trabajo",
          "correcta": false,
          "feedback": "El cambio no traslada la tarea a un tercero; suprime una actividad del propio trámite."
        },
        {
          "texto": "Integración de interfaces",
          "correcta": false,
          "feedback": "Conectar sistemas por sí solo no demuestra que el proceso tenga menos pasos necesarios."
        },
        {
          "texto": "Automatización del envío",
          "correcta": false,
          "feedback": "Enviar automáticamente conservaría la aprobación innecesaria en lugar de eliminarla."
        }
      ]
    },
    {
      "pregunta": "Contabilidad, recursos humanos y suministro consultan una misma base empresarial. ¿Qué sistema central los une?",
      "opciones": [
        {
          "texto": "Un ERP empresarial común",
          "correcta": true,
          "feedback": "El ERP integra funciones de la empresa y ofrece información compartida a las áreas."
        },
        {
          "texto": "Un CRM comercial aislado",
          "correcta": false,
          "feedback": "El CRM se centra en clientes y no unifica contabilidad, personal y suministro."
        },
        {
          "texto": "Un BPMS sin datos conectados",
          "correcta": false,
          "feedback": "El sistema de procesos coordinaría flujos, pero el caso pide una base empresarial unificada."
        },
        {
          "texto": "Un proveedor externo temporal",
          "correcta": false,
          "feedback": "Contratar fuera no crea por sí mismo una fuente común de información empresarial."
        }
      ]
    },
    {
      "pregunta": "Un código QR abre el detalle del pedido en el móvil. ¿Qué no demuestra por sí solo?",
      "opciones": [
        {
          "texto": "La venta ya registrada previa",
          "correcta": false,
          "feedback": "El código enlaza con una venta existente; registrarla no equivale a sincronizar todos los canales."
        },
        {
          "texto": "El acceso rápido al detalle",
          "correcta": false,
          "feedback": "El QR sí facilita abrir la información del producto o pedido sin escribir referencias largas."
        },
        {
          "texto": "La sincronización entre canales",
          "correcta": true,
          "feedback": "Mostrar un detalle no prueba que web, móvil, tienda e inventario compartan el mismo estado."
        },
        {
          "texto": "El estado visible del pedido",
          "correcta": false,
          "feedback": "La pantalla puede mostrar el estado registrado, aunque eso no garantice sincronización total."
        }
      ]
    },
    {
      "pregunta": "Se relacionan llamadas, compras y reclamaciones para adaptar una campaña. ¿Qué sistema aporta esa visión?",
      "opciones": [
        {
          "texto": "La firma electrónica simple",
          "correcta": false,
          "feedback": "Firmar un documento no integra llamadas, compras y reclamaciones para segmentar campañas."
        },
        {
          "texto": "La gestión de relaciones CRM",
          "correcta": true,
          "feedback": "El CRM reúne interacciones y datos del cliente para gestionar campañas y relaciones."
        },
        {
          "texto": "El inventario físico diario",
          "correcta": false,
          "feedback": "Contar existencias sirve a logística y no describe preferencias ni contactos del cliente."
        },
        {
          "texto": "La cadena de suministro SCM",
          "correcta": false,
          "feedback": "SCM coordina proveedores y mercancías, no el historial comercial completo del cliente."
        }
      ]
    },
    {
      "pregunta": "¿Qué trío asigna correctamente cómo, referencia común y flujo de bienes?",
      "opciones": [
        {
          "texto": "BPMN, ERP y SCM, en ese orden",
          "correcta": true,
          "feedback": "BPMN documenta el cómo, ERP centraliza la información y SCM coordina el suministro."
        },
        {
          "texto": "SCM, ERP y BPMN, en ese orden",
          "correcta": false,
          "feedback": "Coloca la cadena de suministro antes del modelo y la información central que la alimentan."
        },
        {
          "texto": "CRM, ERP y BPMN, en ese orden",
          "correcta": false,
          "feedback": "Sustituye SCM por CRM y no cubre el flujo de bienes hasta el cliente final."
        },
        {
          "texto": "ERP, BPMN y SCM, en ese orden",
          "correcta": false,
          "feedback": "Intercambia el modelo del proceso con la referencia central de datos empresariales."
        }
      ]
    },
    {
      "pregunta": "Finanzas necesita saber si producción ya actualizó existencias en el sistema central. ¿Qué aporta el ERP?",
      "opciones": [
        {
          "texto": "Un enlace solo con proveedores",
          "correcta": false,
          "feedback": "La consulta se refiere a producción y finanzas internas, no únicamente a socios externos."
        },
        {
          "texto": "Un informe impreso una vez al año",
          "correcta": false,
          "feedback": "Un documento anual no refleja la actualización inmediata de existencias buscada por finanzas."
        },
        {
          "texto": "Un diagrama sin datos vivos",
          "correcta": false,
          "feedback": "El modelo BPMN describe el flujo, pero la existencia actual proviene del sistema de datos."
        },
        {
          "texto": "Una referencia común actualizada",
          "correcta": true,
          "feedback": "Las áreas consultan la misma información empresarial sin mantener copias divergentes."
        }
      ]
    },
    {
      "pregunta": "El ERP usa la demanda de pedidos para ajustar producción y logística con distribuidores. ¿Qué coordina SCM?",
      "opciones": [
        {
          "texto": "El diseño de cada formulario",
          "correcta": false,
          "feedback": "La interfaz recoge datos, pero no sincroniza abastecimiento, producción y entrega."
        },
        {
          "texto": "El flujo de bienes y servicios",
          "correcta": true,
          "feedback": "SCM vincula proveedores, producción, distribución y cliente a partir de señales de demanda."
        },
        {
          "texto": "El color de cada tablero anual",
          "correcta": false,
          "feedback": "La presentación visual no ajusta producción ni logística frente a la demanda real."
        },
        {
          "texto": "El dibujo aislado del proceso",
          "correcta": false,
          "feedback": "Representar el flujo es función de BPMN y no coordina por sí solo mercancías ni socios."
        }
      ]
    },
    {
      "pregunta": "Ventas confirma sin consultar disponibilidad y luego cancela por falta de stock. ¿Qué integración faltó?",
      "opciones": [
        {
          "texto": "Ventas con registro anual",
          "correcta": false,
          "feedback": "Un registro histórico no refleja el stock disponible en el momento de cerrar la venta."
        },
        {
          "texto": "Ventas con inventario en línea",
          "correcta": true,
          "feedback": "La confirmación necesita conocer existencias antes de prometer unidades inexistentes al cliente."
        },
        {
          "texto": "Ventas con correo impreso",
          "correcta": false,
          "feedback": "Imprimir comunicaciones no da acceso oportuno a la disponibilidad para confirmar el pedido."
        },
        {
          "texto": "Ventas con máquina nueva",
          "correcta": false,
          "feedback": "Cambiar hardware no asegura que la decisión de venta consulte la información de inventario."
        }
      ]
    },
    {
      "pregunta": "¿Qué etiqueta hace comparable una tasa de errores entre dos períodos?",
      "opciones": [
        {
          "texto": "Errores contados al final de año",
          "correcta": false,
          "feedback": "El recuento anual puede ocultar cambios de volumen y de definición entre períodos."
        },
        {
          "texto": "Errores sobre operaciones totales",
          "correcta": true,
          "feedback": "Fijar denominador y alcance permite comparar proporciones entre períodos distintos."
        },
        {
          "texto": "Errores visibles en el informe",
          "correcta": false,
          "feedback": "Mostrar solo errores visibles depende del criterio de selección de cada presentación."
        },
        {
          "texto": "Errores atribuidos a una persona",
          "correcta": false,
          "feedback": "Asignar culpas no establece una medida comparable de calidad del proceso completo."
        }
      ]
    },
    {
      "pregunta": "La facturación pasa de 8 % de errores a 1 %. ¿Cómo se expresa correctamente la caída?",
      "opciones": [
        {
          "texto": "Ocho puntos porcentuales",
          "correcta": false,
          "feedback": "Ocho sería el valor inicial, no la diferencia entre el valor inicial y el final."
        },
        {
          "texto": "Siete puntos porcentuales",
          "correcta": true,
          "feedback": "La resta de porcentajes es 8 − 1 = 7 puntos; la caída relativa sería 87,5 %."
        },
        {
          "texto": "Uno por ciento de caída",
          "correcta": false,
          "feedback": "Uno es el porcentaje final observado, no la magnitud de la reducción conseguida."
        },
        {
          "texto": "Siete por ciento de caída",
          "correcta": false,
          "feedback": "Decir «7 %» sugeriría una reducción relativa pequeña, no siete unidades porcentuales."
        }
      ]
    },
    {
      "pregunta": "El costo por pedido baja de S/ 15 a S/ 5. ¿Cuál es la reducción relativa?",
      "opciones": [
        {
          "texto": "Aproximadamente dos tercios",
          "correcta": true,
          "feedback": "La baja es S/ 10 sobre S/ 15, equivalente a 66,7 % del costo por pedido inicial."
        },
        {
          "texto": "Exactamente diez por ciento",
          "correcta": false,
          "feedback": "Diez son los soles ahorrados por pedido, no el porcentaje relativo de reducción."
        },
        {
          "texto": "Exactamente la mitad pedida",
          "correcta": false,
          "feedback": "La mitad de S/ 15 sería S/ 7,50; el costo final de S/ 5 implica una reducción mayor."
        },
        {
          "texto": "Aproximadamente un tercio",
          "correcta": false,
          "feedback": "Un tercio de S/ 15 es S/ 5 de baja, pero el costo disminuyó en S/ 10 completos."
        }
      ]
    },
    {
      "pregunta": "Tras medir los KPI se decide mantener el cambio y documentarlo como rutina. ¿Qué fase PDCA actúa?",
      "opciones": [
        {
          "texto": "Hacer el cambio propuesto",
          "correcta": false,
          "feedback": "Hacer ejecuta la intervención, pero la decisión de rutina se toma tras verificar resultados."
        },
        {
          "texto": "Planificar la oportunidad",
          "correcta": false,
          "feedback": "Planificar identifica problema, meta, recursos y controles antes de implantar el cambio."
        },
        {
          "texto": "Actuar y estandarizar",
          "correcta": true,
          "feedback": "La fase final institucionaliza lo que funcionó o define el ajuste para el siguiente ciclo."
        },
        {
          "texto": "Verificar con indicadores",
          "correcta": false,
          "feedback": "Verificar compara mediciones; luego la organización decide si estandariza lo obtenido."
        }
      ]
    },
    {
      "pregunta": "Hay mil aplicaciones, pero cobro y facturación no conversan. ¿Por dónde empezar según el curso?",
      "opciones": [
        {
          "texto": "Por dibujar cada tarea menor",
          "correcta": false,
          "feedback": "Detallar tareas secundarias antes que el flujo crítico retrasa la decisión de priorización."
        },
        {
          "texto": "Por comprar la suite más grande",
          "correcta": false,
          "feedback": "Adquirir una suite extensa no ordena qué proceso crítico debe integrarse primero."
        },
        {
          "texto": "Por conectar todo el portafolio",
          "correcta": false,
          "feedback": "Integrar todas las aplicaciones a la vez ignora la secuenciación recomendada por prioridades."
        },
        {
          "texto": "Por el proceso crítico urgente",
          "correcta": true,
          "feedback": "La prioridad debe asignarse al resultado empresarial crítico y al riesgo inmediato, no a todo junto."
        }
      ]
    }
  ]
};
