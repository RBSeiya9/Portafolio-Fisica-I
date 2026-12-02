(function () {
  const publishedDb = {
  "version": 3,
  "profile": {
    "name": "Rubén Darío Rodríguez",
    "career": "Ingeniería en Sistemas",
    "university": "Universidad Tecnológica de Panamá",
    "professor": "Mabony Sanchez",
    "term": "2026-II Semestre",
    "bio": "Soy estudiante de Ingeniería en Sistemas y Computación, comprometido con mi formación académica y mi crecimiento personal. Me caracterizo por mi interés en aprender, desarrollar nuevas habilidades y superar los desafíos que se presentan durante mi preparación profesional. Este portafolio refleja mi esfuerzo, organización y progreso en la asignatura de Física I, así como mi compromiso con el aprendizaje continuo.",
    "goals": "El objetivo de este portafolio digital es recopilar, organizar y presentar de manera interactiva los conocimientos adquiridos durante el curso de Física I. A través de definiciones, fórmulas, evidencias, actividades evaluativas y reflexiones personales, se busca documentar el proceso de aprendizaje, fortalecer la comprensión de los conceptos físicos y facilitar la consulta de los contenidos estudiados. Asimismo, permite identificar los avances, reconocer las dificultades y reflexionar sobre las estrategias utilizadas para mejorar el rendimiento académico.",
    "semester": "2026-II Semestre",
    "objectives": "Consolidar los fundamentos conceptuales de la mecánica clásica newtoniana, desarrollar destrezas analíticas en resolución de problemas, verificar hipótesis experimentales en laboratorio y aplicar la metacognición para corregir errores sistemáticos en evaluaciones.",
    "studentName": "Rubén Darío Rodríguez",
    "presentation": "Este portafolio digital organiza de forma continua y verificable todas las evidencias de aprendizaje, deducciones analíticas, prácticas de laboratorio, resolución de talleres y reflexiones críticas sobre dificultades del curso de Física I."
  },
  "topics": [
    {
      "id": "tema-vectores",
      "files": [],
      "order": 1,
      "title": "Vectores y Álgebra Vectorial",
      "status": "Completado",
      "mapFile": {
        "data": "assets/imagenes/mapa_vectores.svg",
        "name": "mapa_conceptual_vectores_2d.svg",
        "type": "image/svg+xml"
      },
      "formulas": [
        {
          "id": "form-v1",
          "text": "|\\vec{A}|: módulo del vector [m, N, m/s], \\theta: ángulo medido respecto al semieje positivo X.\nÁngulo medido en sentido antihorario respecto al eje horizontal.\nPara F = 50 N a 36.87°: Fx = 50 cos(36.87°) = 40 N; Fy = 50 sin(36.87°) = 30 N.",
          "latex": "A_x = |\\vec{A}| \\cos(\\theta), \\quad A_y = |\\vec{A}| \\sin(\\theta)",
          "title": "Componentes Rectangulares en 2D",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "form-v2",
          "text": "R_x, R_y, R_z: componentes cartesianas del vector suma.\nPara el ángulo polar, se debe sumar 180° si Rx < 0 (cuadrantes II y III).\nSi Rx = -4 m y Ry = 3 m, |R| = √(16+9) = 5 m; θ = arctan(3/-4) + 180° = 143.13°.",
          "latex": "|\\vec{R}| = \\sqrt{R_x^2 + R_y^2 + R_z^2}, \\quad \\theta = \\arctan\\left(\\frac{R_y}{R_x}\\right)",
          "title": "Módulo y Dirección del Vector Resultante",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "form-v3",
          "text": "\\phi: ángulo menor comprendido entre los vectores (0° ≤ \\phi ≤ 180°).\nSi dos vectores no nulos tienen producto escalar igual a cero, son ortogonales (perpendiculares).\nA = (2î + 3ĵ) N, B = (4î - 1ĵ) m ⇒ W = 2(4) + 3(-1) = 5 J de trabajo.",
          "latex": "\\vec{A} \\cdot \\vec{B} = |\\vec{A}||\\vec{B}| \\cos(\\phi) = A_x B_x + A_y B_y + A_z B_z",
          "title": "Producto Escalar (Producto Punto)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "form-v4",
          "text": "Resultado: vector perpendicular al plano AB con sentido dado por la regla de la mano derecha.\nOperación anticonmutativa: A × B = -(B × A). Si A y B son paralelos, su producto cruz es nulo.\nTorque: τ = r × F. Para r = (0.5î) m y F = (20ĵ) N ⇒ τ = 10 k̂ N·m.",
          "latex": "\\vec{A} \\times \\vec{B} = \\left(A_y B_z - A_z B_y\\right)\\hat{i} + \\left(A_z B_x - A_x B_z\\right)\\hat{j} + \\left(A_x B_y - A_y B_x\\right)\\hat{k}",
          "title": "Producto Vectorial (Producto Cruz)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        }
      ],
      "evidencias": [],
      "definitions": [
        {
          "id": "def-v1",
          "text": "Aquella que queda completamente definida por un valor numérico y una unidad de medida (ej. masa, tiempo, temperatura, energía).",
          "title": "Magnitud Escalar",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-v2",
          "text": "Requiere módulo (magnitud), dirección espacial y sentido para su especificación completa (ej. desplazamiento, velocidad, aceleración, fuerza).",
          "title": "Magnitud Vectorial",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-v3",
          "text": "Vector adimensional de magnitud exactamente igual a 1 (î, ĵ, k̂) empleado para especificar una dirección en el espacio cartesiano.",
          "title": "Vector Unitario",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-v4",
          "text": "Operación algebraica entre dos vectores que produce un escalar: A · B = |A||B| cos(θ). Mide la proyección paralela de un vector sobre otro y define el trabajo mecánico.",
          "title": "Producto Escalar (Punto)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-v5",
          "text": "Operación entre vectores cuyo resultado es un tercer vector ortogonal al plano definido por los dos primeros: A × B = |A||B| sin(θ) n̂. Define magnitudes como torque y momento angular.",
          "title": "Producto Vectorial (Cruz)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        }
      ],
      "description": "Representación geométrica y analítica, componentes rectangulares, vectores unitarios, producto punto y producto cruz en dos y tres dimensiones.",
      "metacognition": [
        {
          "id": "card_meta_1791818056793_h4hkap",
          "text": "Dificultad: Presentaba confusión sistemática al determinar el ángulo polar del vector resultante cuando la componente X era negativa (cuadrantes II y III), confiando a ciegas en la calculadora.\n\nEstrategia: Adopté la regla sistemática de representar gráficamente el vector en el plano cartesiano antes de cualquier cálculo y aplicar: si Rx < 0, sumar 180° al ángulo polar.\n\nQué aprendí: Aprendí que las matemáticas deben interpretarse físicamente. El signo de cada componente cartesiana determina de forma unívoca la orientación espacial del vector.",
          "title": "Determinación del Cuadrante Polar Real en Vectores",
          "imageData": null
        }
      ],
      "estimatedHours": "18 horas",
      "conceptualScheme": "El álgebra vectorial constituye la base matemática indispensable de toda la mecánica clásica. Las leyes de Newton, la cinemática en dos dimensiones y el trabajo mecánico son conceptos intrínsecamente vectoriales."
    },
    {
      "id": "tema-cinematica",
      "files": [],
      "order": 2,
      "title": "Cinemática en Una y Dos Dimensiones",
      "status": "Completado",
      "mapFile": null,
      "formulas": [
        {
          "id": "card_1791959119858_akvkad",
          "text": "",
          "latex": "",
          "title": "",
          "imageName": "MMMM.jpg",
          "imageType": "image/webp",
          "imageAsset": "assets/archivos/file_1791959128592_i6dj5r_MMMM.webp"
        }
      ],
      "evidencias": [],
      "definitions": [
        {
          "id": "card_1791941524128_czsclz",
          "text": "",
          "latex": "",
          "title": "",
          "imageName": "MMM1.jpg",
          "imageType": "image/jpeg",
          "imageAsset": "assets/archivos/img_1791941532166_2lfbb5_MMM1.jpg"
        }
      ],
      "description": "Estudio de las leyes geométricas del movimiento sin considerar las causas: MRU, MRUV, caída libre vertical y movimiento de proyectiles (tiro parabólico).",
      "metacognition": [
        {
          "id": "card_meta_1791818056793_zm54h8",
          "text": "Dificultad: Me resultaba difícil elegir los signos correctos en las ecuaciones horarias cuando un proyectil subía y luego descendía.\n\nEstrategia: Fijar explícitamente desde el primer renglón del problema: 'Eje vertical positivo hacia arriba, por lo tanto a_y = -g = -9.8 m/s² constante durante todo el vuelo'.\n\nQué aprendí: Comprendí que la aceleración no se vuelve cero en el punto más alto; sólo la componente vertical de la velocidad se anula instantáneamente, mientras que 'g' permanece constante.",
          "title": "Convención de Signos en Caída Libre y Tiro Parabólico",
          "imageData": null
        }
      ],
      "estimatedHours": "24 horas",
      "conceptualScheme": "La cinemática describe la posición, velocidad y aceleración de partículas respecto a sistemas de referencia inerciales, sirviendo de puente con la dinámica newtoniana."
    },
    {
      "id": "tema-newton",
      "files": [],
      "order": 3,
      "title": "Leyes de Newton y Dinámica Clásica",
      "status": "Completado",
      "mapFile": null,
      "formulas": [
        {
          "id": "form-n1",
          "text": "m: masa inercial [kg], \\vec{a}: aceleración [m/s²], \\sum\\vec{F}: fuerza neta [N].\nMarco de referencia inercial; masa constante.\nFuerza neta de 30 N sobre masa de 6 kg ⇒ a = 30 / 6 = 5 m/s².",
          "latex": "\\sum \\vec{F} = m \\vec{a} \\iff \\sum F_x = m a_x, \\quad \\sum F_y = m a_y",
          "title": "Segunda Ley de Newton",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "form-n2",
          "text": "\\mu_s: coeficiente estático, \\mu_k: coeficiente cinético, N: fuerza normal.\n\\mu_s > \\mu_k; independiente del área de contacto aparente.\nMasa de 10 kg con μk = 0.2 en plano horizontal ⇒ N = 98 N ⇒ fk = 19.6 N.",
          "latex": "f_{s,\\max} = \\mu_s N, \\quad f_k = \\mu_k N",
          "title": "Leyes de Fricción",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "form-n3",
          "text": "\\theta: ángulo del plano con la horizontal, g: 9.8 m/s².\nEje coordenado paralelo al plano.\nPlano a 30° sin fricción: a = g sin(30°) = 4.9 m/s² independientemente de la masa.",
          "latex": "N = m g \\cos\\theta, \\quad \\sum F_{\\parallel} = m g \\sin\\theta - f_k = m a",
          "title": "Plano Inclinado con Ángulo θ",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        }
      ],
      "evidencias": [],
      "definitions": [
        {
          "id": "def-n1",
          "text": "Todo cuerpo continúa en reposo o movimiento rectilíneo uniforme a menos que una fuerza neta no nula actúe sobre él.",
          "title": "Primera Ley (Inercia)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-n2",
          "text": "La aceleración de un cuerpo es directamente proporcional a la fuerza neta aplicada e inversamente proporcional a su masa: ΣF = m a.",
          "title": "Segunda Ley (Dinámica)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-n3",
          "text": "Las fuerzas siempre aparecen en pares opuestos de igual magnitud que actúan sobre cuerpos distintos: F_AB = -F_BA.",
          "title": "Tercera Ley (Acción y Reacción)",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        },
        {
          "id": "def-n4",
          "text": "Fuerza de contacto perpendicular a la superficie de apoyo generada por la repulsión electromagnética microscópica.",
          "title": "Fuerza Normal",
          "imageData": null,
          "imageName": null,
          "imageFileId": null
        }
      ],
      "description": "Causas del movimiento: Primera, Segunda y Tercera Ley de Newton, diagramas de cuerpo libre (DCL), fuerzas de fricción estática y cinética, y aplicaciones a sistemas acoplados.",
      "metacognition": [
        {
          "id": "card_meta_1791818056795_5lf792",
          "text": "Dificultad: Dificultad recurrente en la formulación del DCL, omitiendo la fuerza normal en planos inclinados o dibujando fuerzas ficticias que no existían físicamente.\n\nEstrategia: Elaborar una lista de chequeo física para cada cuerpo: 1. Gravedad (peso hacia abajo); 2. Contactos físicos reales (normales perpendiculares, tensiones por cuerdas, fricciones tangenciales). Si no hay contacto, no hay fuerza.\n\nQué aprendí: Que una fuerza sólo existe si hay un agente físico identificable que la ejerza. El DCL es el puente indispensable entre el enunciado verbal y la matemática.",
          "title": "Construcción Rigurosa del Diagrama de Cuerpo Libre (DCL)",
          "imageData": null
        }
      ],
      "estimatedHours": "26 horas",
      "conceptualScheme": "Las leyes de Newton son el núcleo de la física clásica. Permiten predecir la aceleración cinemática de cualquier cuerpo conociendo las fuerzas de interacción que experimenta."
    },
    {
      "id": "tema_1796130175804_1yj15a",
      "order": 4,
      "title": "Impulso, colisiones y equilibrio rotacional",
      "description": "Este tema combina el estudio del movimiento y las interacciones de los cuerpos. En la primera parte se analizan el impulso y la conservación de la cantidad de movimiento en colisiones elásticas e inelásticas en dos dimensiones, para determinar velocidades finales, componentes y ángulos. En la segunda parte se aborda el equilibrio rotacional mediante la torca (momento de fuerza), calculada con τ = rF sen φ y con el producto cruz τ = r × F, para determinar el efecto de giro que producen varias fuerzas sobre un cuerpo. Juntos permiten analizar cómo las fuerzas modifican tanto el movimiento lineal como el movimiento de rotación.",
      "status": "Completado",
      "estimatedHours": "20 horas",
      "definitions": [
        {
          "id": "card_1796130637350_zozbu8",
          "title": "",
          "text": "",
          "latex": "",
          "imageAsset": "assets/archivos/file_1796130643569_dqogy1_mapa_conceptual_impulso_colisiones_equilibrio_rota.webp",
          "imageName": "mapa_conceptual_impulso_colisiones_equilibrio_rotacional.png",
          "imageType": "image/webp"
        }
      ],
      "formulas": [
        {
          "id": "card_1796130872276_58v0c8",
          "title": "",
          "text": "",
          "latex": "",
          "imageAsset": "assets/archivos/file_1796130886780_hok1al_Captura_de_pantalla_2026-12-01_081425.png",
          "imageName": "Captura de pantalla 2026-12-01 081425.png",
          "imageType": "image/png"
        }
      ],
      "metacognition": [
        {
          "id": "card_1796131026972_fy8763",
          "title": "Impulso, colisiones y equilibrio rotacional: mi reflexión",
          "text": "¿Qué aprendí?\nComprendí que en una colisión el momento lineal total se conserva (p = mv) mientras no actúen fuerzas externas. En las colisiones elásticas también se conserva la energía cinética, y en las perfectamente inelásticas los cuerpos quedan pegados. En 2D debo trabajar por separado las componentes x e y. En rotación, la torca (τ = rF sen φ) mide el efecto de giro de una fuerza, y el producto cruz (τ = r × F) me da la torca como vector. Hay equilibrio rotacional cuando la torca neta es cero.\n\n¿Qué se me hizo fácil?\nPlantear la conservación del momento en x e y, despejar velocidades y hallar el ángulo con la tangente inversa. Los problemas de colisiones me salieron bien.\n\n¿En qué me equivoqué y por qué?\n\nEn el problema de la rueda, calculé torca para la fuerza de 11.9 N, que es radial y por eso no produce giro (τ = 0). Actué de forma automática, sin preguntarme qué ángulo formaba cada fuerza con el radio. También descompuse la fuerza de 14.6 N en x e y cuando bastaba usar τ = rF sen 40°.\nEn el producto cruz, el valor numérico estaba bien (−1.05), pero olvidé la dirección y las unidades. La respuesta correcta era −1.05 k̂ N·m. Me apresuré al final y no revisé.\nRedondeé demasiado pronto (3.3 en lugar de 3.33), lo que cambió ligeramente el ángulo y la rapidez finales.\n\n¿Qué estrategia voy a usar?\n\n1. Antes de calcular una torca, preguntarme: ¿qué ángulo forma la fuerza con el radio? Si es 0° o 180°, τ = 0; si es 90°, τ = rF.\n2. Definir desde el inicio el signo del giro (antihorario +, horario −) y mantenerlo en todo el problema.\n3. Conservar al menos tres cifras significativas hasta el resultado final.\n4. Cerrar cada problema con una respuesta en recuadro: número, unidad y dirección.\n5. Reservar los últimos minutos para revisar unidades y signos.\n\n¿Cómo sé que lo entendí?\nCuando pueda explicar, sin mirar los apuntes, por qué una fuerza radial no produce torca y por qué la torca es un vector con dirección perpendicular al plano del giro.",
          "latex": "",
          "imageAsset": null,
          "imageFileId": null,
          "imageName": null
        }
      ],
      "evidencias": []
    }
  ],
  "practiceFiles": [
    {
      "id": "practice_1796133214252_puer58",
      "name": "Tarea 10 Física.pdf",
      "type": "application/pdf",
      "size": 402969,
      "uploadDate": "2026-11-27",
      "assetPath": "assets/archivos/file_1796133214237_2ldbik_Tarea_10_Fisica.pdf"
    },
    {
      "id": "practice_1796133208877_9ve24h",
      "name": "Tarea 9 Física.pdf",
      "type": "application/pdf",
      "size": 1625633,
      "uploadDate": "2026-11-27",
      "assetPath": "assets/archivos/file_1796133208851_w56824_Tarea_9_Fisica.pdf"
    },
    {
      "id": "practice_1796133203498_fvs48z",
      "name": "Tarea 8 Física.pdf",
      "type": "application/pdf",
      "size": 505704,
      "uploadDate": "2026-11-27",
      "assetPath": "assets/archivos/file_1796133203489_fnc47w_Tarea_8_Fisica.pdf"
    },
    {
      "id": "practice_1796133196925_u5x6ow",
      "name": "Tarea 7 Física.pdf",
      "type": "application/pdf",
      "size": 1303905,
      "uploadDate": "2026-11-27",
      "assetPath": "assets/archivos/file_1796133196909_wwe5k8_Tarea_7_Fisica.pdf"
    },
    {
      "id": "practice_1796133189095_ixoliv",
      "name": "Tarea 6 Física.pdf",
      "type": "application/pdf",
      "size": 1181162,
      "uploadDate": "2026-11-27",
      "assetPath": "assets/archivos/file_1796133189080_z5ogr3_Tarea_6_Fisica.pdf"
    },
    {
      "id": "practice_1796129499094_b8gcjk",
      "name": "Tarea 5 Física.pdf",
      "type": "application/pdf",
      "size": 2474219,
      "uploadDate": "2026-11-01",
      "assetPath": "assets/archivos/file_1796129499077_rl0wek_Tarea_5_Fisica.pdf"
    },
    {
      "id": "practice_1796127126958_zjo43r",
      "name": "Tarea 4 Física.pdf",
      "type": "application/pdf",
      "size": 4156542,
      "uploadDate": "2026-11-01",
      "assetPath": "assets/archivos/file_1796127126948_3qfacr_Tarea_4_Fisica.pdf"
    },
    {
      "id": "practice_1796126778109_stlcqo",
      "name": "Tarea 3 Física.pdf",
      "type": "application/pdf",
      "size": 3678626,
      "uploadDate": "2026-11-01",
      "assetPath": "assets/archivos/file_1796126778096_lhoa2i_Tarea_3_Fisica.pdf"
    },
    {
      "id": "practice_1791958765272_yypdx6",
      "name": "Tarea 2 Física.pdf",
      "size": 2317779,
      "type": "application/pdf",
      "uploadDate": "2026-10-14",
      "assetPath": "assets/archivos/file_1791958765254_ghy27w_Tarea_2_Fisica.pdf"
    },
    {
      "id": "practice_1791958760155_mh41vr",
      "name": "Tarea 1 Física.pdf",
      "size": 3717607,
      "type": "application/pdf",
      "uploadDate": "2026-10-14",
      "assetPath": "assets/archivos/file_1791958760131_o5829n_Tarea_1_Fisica.pdf"
    }
  ],
  "workshops": [
    {
      "id": "tall_1791959516459_60w5mi",
      "date": "2026-09-10",
      "files": [
        {
          "id": "attachment_1791959556270_xgnga2",
          "name": "Taller N2 Física.pdf",
          "size": 1323548,
          "type": "application/pdf",
          "assetPath": "assets/archivos/file_1791959556257_0xs9s8_Taller_N2_Fisica.pdf"
        }
      ],
      "title": "Taller 2: Cinemática",
      "topicId": "tema-cinematica",
      "reflection": "Dinámica (Fuerzas): Antes de aplicar las leyes de Newton, el paso clave es definir tu sistema de interés y dibujar un diagrama de cuerpo libre que muestre todas las fuerzas externas."
    },
    {
      "id": "tall_1791959413362_ox3t49",
      "date": "2026-08-31",
      "files": [
        {
          "id": "attachment_1791959477355_9aboet",
          "name": "Análisis Gráfico del Movimiento tarea 1_RR.pdf",
          "size": 522267,
          "type": "application/pdf",
          "assetPath": "assets/archivos/file_1791959477347_3waggo_Analisis_Grafico_del_Movimiento_tarea_1_RR.pdf"
        }
      ],
      "title": "Taller 1: Análisis gráfico",
      "topicId": "tema-vectores",
      "reflection": "*Gráficas $x$ vs $t$: La pendiente indica la velocidad. El desplazamiento considera la dirección (puede ser cero), mientras que la distancia suma el valor absoluto de todo el trayecto.  \n*Gráficas $v$ vs $t$: El área bajo la curva equivale al desplazamiento y su pendiente representa la aceleración."
    }
  ],
  "exams": [
    {
      "id": "parc_1796130403909_l0un4s",
      "topicId": "tema_1796130175804_1yj15a",
      "title": "Parcial N°3",
      "date": "2026-11-26",
      "evaluatedContents": "Conservación del momento lineal en colisión elástica 2D (masas iguales). Colisión perfectamente inelástica 2D (componentes y ángulo de la velocidad final). Torca neta de varias fuerzas sobre una rueda (τ = rF sen φ, signos). Torca vectorial con producto cruz (τ = r × F).",
      "preventionReflection": "identificar datos → fórmula → sustituir con unidades → respuesta final con unidad y dirección. Eso habría evitado casi todo lo perdido.",
      "files": [
        {
          "id": "attachment_1796130443020_o4logf",
          "name": "Parcial 3 Física.pdf",
          "type": "application/pdf",
          "size": 1312311,
          "assetPath": "assets/archivos/file_1796130443012_n53v4a_Parcial_3_Fisica.pdf"
        }
      ]
    },
    {
      "id": "parc_1796128050524_kkw4cb",
      "topicId": "tema-newton",
      "title": "Parcial N°2",
      "date": "2026-10-29",
      "evaluatedContents": "Equilibrio estático,Dinámica y Leyes de Newton, Teorema trabajo-energía, Energía potencial elástica y trabajo",
      "preventionReflection": "Mantener frescos los conceptos de energía potencial y trabajo con fricción será fundamental para el examen final y para cursos posteriores que requieran modelado físico.",
      "files": [
        {
          "id": "attachment_1796128456195_xkko3s",
          "name": "Parcial 2 Física.pdf",
          "type": "application/pdf",
          "size": 3054464,
          "assetPath": "assets/archivos/file_1796128456186_gk48pg_Parcial_2_Fisica.pdf"
        }
      ]
    },
    {
      "id": "parc_1791962223530_rhtcge",
      "date": "2026-09-24",
      "files": [
        {
          "id": "attachment_1791962314671_7fkun6",
          "name": "Parcial 1 Física.pdf",
          "size": 1184742,
          "type": "application/pdf",
          "assetPath": "assets/archivos/file_1791962314661_xb57go_Parcial_1_Fisica.pdf"
        }
      ],
      "title": "Parcial N° 1",
      "topicId": "tema-cinematica",
      "evaluatedContents": "Encuentros, persecuciones, caída libre simultánea, movimiento por múltiples tramos y tiro parabólico.",
      "preventionReflection": "*Errores a Evitar\n->Planteamiento\n->Tramos múltiples\n->Organización\n\n*Temas a Reforzar\n->Resolución de ecuaciones cuadráticas para hallar tiempos de colisión.\n->Cálculo de la rapidez media total (distancia total / tiempo total).\n->Teoría del tiro parabólico: En la altura máxima, la velocidad vertical es cero y la velocidad equivale únicamente a su componente horizontal"
    }
  ],
  "learnings": [
    {
      "id": "learn-v1",
      "files": [],
      "title": "Determinación del Cuadrante Polar Real en Vectores",
      "topicId": "tema-vectores",
      "difficulty": "Presentaba confusión sistemática al determinar el ángulo polar del vector resultante cuando la componente X era negativa (cuadrantes II y III), confiando a ciegas en la calculadora.",
      "howIVerified": "Resolví una prueba diagnóstica de 8 vectores con componentes en los cuatro cuadrantes, obteniendo el 100% de aciertos tanto en módulo como en dirección polar.",
      "strategyUsed": "Adopté la regla sistemática de representar gráficamente el vector en el plano cartesiano antes de cualquier cálculo y aplicar: si Rx < 0, sumar 180° al ángulo polar.",
      "whatILearned": "Aprendí que las matemáticas deben interpretarse físicamente. El signo de cada componente cartesiana determina de forma unívoca la orientación espacial del vector.",
      "helpfulResources": "El simulador de vectores PhET de la Universidad de Colorado, videos de descomposición geométrica y tutorías con el profesor.",
      "personalReflection": "Superar esta dificultad fortaleció mi confianza para abordar cinemática y dinámica sin arrastrar fallos trigonométricos.",
      "uncomprehendedConcept": "No comprendía que la función arco tangente de la calculadora tiene un rango principal restringido a (-90°, +90°), por lo que no distingue por sí sola entre el segundo y el cuarto cuadrante."
    },
    {
      "id": "learn-c1",
      "files": [],
      "title": "Convención de Signos en Caída Libre y Tiro Parabólico",
      "topicId": "tema-cinematica",
      "difficulty": "Me resultaba difícil elegir los signos correctos en las ecuaciones horarias cuando un proyectil subía y luego descendía.",
      "howIVerified": "Resolví correctamente 5 problemas de proyectiles con distintas alturas de inicio y fin en el taller de repaso previo al examen.",
      "strategyUsed": "Fijar explícitamente desde el primer renglón del problema: 'Eje vertical positivo hacia arriba, por lo tanto a_y = -g = -9.8 m/s² constante durante todo el vuelo'.",
      "whatILearned": "Comprendí que la aceleración no se vuelve cero en el punto más alto; sólo la componente vertical de la velocidad se anula instantáneamente, mientras que 'g' permanece constante.",
      "helpfulResources": "Diagramas vectoriales paso a paso del profesor y la animación interactiva con vectores velocidad y aceleración visibles.",
      "personalReflection": "La claridad en el sistema de coordenadas eliminó por completo los errores de signos algebraicos.",
      "uncomprehendedConcept": "Confundía el signo del vector velocidad (que cambia de positivo a negativo) con el signo del vector aceleración de la gravedad (que siempre apunta hacia abajo hacia el centro de la Tierra)."
    },
    {
      "id": "learn-n1",
      "files": [],
      "title": "Construcción Rigurosa del Diagrama de Cuerpo Libre (DCL)",
      "topicId": "tema-newton",
      "difficulty": "Dificultad recurrente en la formulación del DCL, omitiendo la fuerza normal en planos inclinados o dibujando fuerzas ficticias que no existían físicamente.",
      "howIVerified": "Resolví correctamente los 6 ejercicios de sistemas acoplados del examen parcial sin omitir ni duplicar ninguna fuerza en los diagramas.",
      "strategyUsed": "Elaborar una lista de chequeo física para cada cuerpo: 1. Gravedad (peso hacia abajo); 2. Contactos físicos reales (normales perpendiculares, tensiones por cuerdas, fricciones tangenciales). Si no hay contacto, no hay fuerza.",
      "whatILearned": "Que una fuerza sólo existe si hay un agente físico identificable que la ejerza. El DCL es el puente indispensable entre el enunciado verbal y la matemática.",
      "helpfulResources": "Capítulo 5 del libro Sears-Zemansky y la técnica de dibujar cada cuerpo en una página separada con código de colores.",
      "personalReflection": "Aprender a elaborar un DCL riguroso transformó mi manera de abordar la física: pasé de memorizar fórmulas a razonar interacciones físicas reales.",
      "uncomprehendedConcept": "Pensaba que 'la fuerza centrípeta' o 'la inercia' eran fuerzas reales aplicadas, en vez de entender que son el efecto resultante de interacciones físicas reales (tensión, fricción, gravedad)."
    }
  ]
};

  window.PORTAFOLIO_SEED = publishedDb;
  window.PORTAFOLIO_EMPTY_DB = function () {
    return JSON.parse(JSON.stringify(publishedDb));
  };
})();
