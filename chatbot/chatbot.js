/**
 * MOTOR INTELIGENTE DEL ASISTENTE VIRTUAL - ARGUEDIN BOT
 * Escuela Profesional de Ingeniería Ambiental (EPIAM) • UNAJMA
 * Campus Santa Rosa • Talavera, Andahuaylas
 * Respuestas humanas, empáticas y con entrega directa de reglamentos en PDF.
 */

(function () {
    // Base de conocimiento por defecto en memoria (Garantiza funcionamiento offline y en file:///)
    const localKnowledgeBase = {
        "botName": "Arguedin",
        "institution": "Escuela Profesional de Ingeniería Ambiental - UNAJMA",
        "welcomeMessage": "¡Hola! Qué gusto saludarte 😊 Soy **Arguedin**, de la Escuela de Ingeniería Ambiental de la UNAJMA.\n\nEstoy aquí para darte una mano con lo que necesites: planes de estudio, cómo titularte, las prácticas, o si quieres te paso los reglamentos oficiales en PDF para que los descargues al instante. ¿Qué tienes en mente hoy?",
        "quickChips": [
            "Descargar Malla (PDF)",
            "Reglamento Grados y Títulos",
            "Reglamento de Pregrado",
            "Prácticas Preprofesionales",
            "Líneas de Investigación",
            "¿Cuántos alumnos hay?",
            "Admisión UNAJMA"
        ],
        "faq": [
            {
                "id": "descargar-malla",
                "keywords": ["malla", "plan de estudios", "descargar malla", "pdf malla", "cursos", "asignaturas", "ciclos", "creditos", "semestres", "que cursos llevo"],
                "question": "¿Dónde descargo la Malla Curricular y Plan de Estudios en PDF?",
                "answer": "¡Claro que sí! Nuestra carrera dura **10 semestres** (5 años) y contempla un total de **215 créditos** aprobados por Consejo Universitario (Res. N.° 015-2021-CU).\n\nAquí tienes el documento oficial en PDF con todos los cursos y ciclos para que lo guardes en tu celular o compu:",
                "action": { "text": "📄 Descargar Malla Curricular Oficial", "target": "assets/pdf/malla-curricular-epiam.pdf", "download": true }
            },
            {
                "id": "reglamento-grados-titulos",
                "keywords": ["grados y titulos", "reglamento de grados", "titulo", "bachiller", "titulacion", "tesis", "requisitos para titularme", "pdf grados", "descargar reglamento grados", "suficiencia profesional", "como me titulo", "como sacar bachiller"],
                "question": "¿Cómo es el trámite de Grados y Títulos y dónde descargo el reglamento?",
                "answer": "Para obtener tu **Grado de Bachiller** necesitas concluir los 215 créditos de la malla, acreditar un idioma (Inglés o Quechua) y aprobar un trabajo de investigación.\n\nPara tu **Título Profesional de Ingeniero(a) Ambiental**, puedes optar por sustentar una **Tesis** o presentar un **Trabajo de Suficiencia Profesional** según el reglamento actualizado (Res. N.° 168-2026-UNAJMA-CU).\n\nTe dejo aquí el reglamento completo en PDF:",
                "action": { "text": "📄 Descargar Reglamento de Grados y Títulos", "target": "assets/pdf/reglamento-grados-titulos-unajma.pdf", "download": true }
            },
            {
                "id": "reglamento-pregrado",
                "keywords": ["reglamento de pregrado", "reglamento academico", "normas pregrado", "matricula", "evaluacion", "convalidacion", "asistencia", "pdf pregrado", "resolucion 081", "reglas", "normas"],
                "question": "¿Dónde descargo el Reglamento General de Pregrado?",
                "answer": "Por supuesto. El **Reglamento Académico de Pregrado** (aprobado con Res. N.° 081-2026-UNAJMA-CU) es la guía oficial que norma las matrículas, el sistema de calificaciones, convalidaciones y tus derechos y deberes como estudiante.\n\nPuedes descargarlo aquí mismo en PDF:",
                "action": { "text": "📄 Descargar Reglamento de Pregrado", "target": "assets/pdf/reglamento-pregrado-unajma.pdf", "download": true }
            },
            {
                "id": "reglamento-practicas",
                "keywords": ["practicas preprofesionales", "practicas", "reglamento de practicas", "horas de practica", "convenio practicas", "pdf practicas", "resolucion 103", "secigra", "donde hago practicas"],
                "question": "¿Cómo se hacen las prácticas preprofesionales y dónde descargo el reglamento?",
                "answer": "Las prácticas preprofesionales se realizan a partir del **VIII ciclo**. Puedes hacerlas en instituciones públicas como OEFA, MINAM, municipalidades, o en empresas mineras y consultoras ambientales acreditadas.\n\nTodo el procedimiento, requisitos y formatos están en el reglamento oficial de la escuela (Res. N.° 103-2022-CO-UNAJMA). Te dejo el documento aquí:",
                "action": { "text": "📄 Descargar Reglamento de Prácticas", "target": "assets/pdf/reglamento-practicas-preprofesionales-epiam.pdf", "download": true }
            },
            {
                "id": "lineas-investigacion",
                "keywords": ["lineas de investigacion", "investigacion", "tesis lineas", "campo", "ingenieria y tecnologia", "idi", "temas de tesis", "investigaciones", "en que investigar"],
                "question": "¿Cuáles son las líneas de investigación oficiales de la carrera?",
                "answer": "Nuestras líneas de investigación pertenecen oficialmente al campo de **Ingeniería y Tecnología**, y son 4 ejes clave:\n\n1. **Gestión integral de los recursos naturales** (cuencas andinas, agua y bofedales)\n2. **Biotecnologia ambiental Nanotecnologia** (biorremediación y tratamientos limpios)\n3. **Gestión de la calidad ambiental** (fiscalización, monitoreo de agua, aire y suelos con estándares ECA/LMP)\n4. **Gestión integral de residuos** (economía circular y valorización)\n\n¡En cualquiera de estas puedes desarrollar tu tesis!",
                "action": { "text": "Explorar Módulo de Investigación", "target": "investigacion.html" }
            },
            {
                "id": "estadisticas-alumnos",
                "keywords": ["alumnos", "cuantos alumnos", "egresados", "estadisticas", "matriculados", "poblacion estudiantil", "2026-ii", "cuantos egresados", "cuanta gente estudia"],
                "question": "¿Cuántos estudiantes y egresados tiene la EPIAM?",
                "answer": "¡Somos una comunidad que sigue creciendo con fuerza! 💪\n\n• **Estudiantes matriculados:** Actualmente somos **363 alumnos** activos en el semestre **2026-II**.\n• **Egresados:** Ya son **190 profesionales egresados** desde el semestre 2023-II hasta la fecha, listos para transformar el país.\n• Además, somos la **1.ª carrera acreditada por SINEACE** en todo Apurímac.",
                "action": { "text": "Ver Estadísticas en la Web", "target": "index.html#estadisticas" }
            },
            {
                "id": "campus-sede",
                "keywords": ["campus", "sede", "donde queda", "direccion", "ubicacion", "ayabaca", "santa rosa", "talavera", "local", "donde estudian"],
                "question": "¿Dónde queda la sede de la carrera?",
                "answer": "Nuestra sede oficial está ubicada en el **Campus Santa Rosa**, en el distrito de Talavera (Andahuaylas).\n\nAllí contamos con las aulas de clase y nuestro Centro de Cómputo equipado con software de ingeniería de **Autodesk**.",
                "action": { "text": "Ver Ubicación y Mapa", "target": "index.html#contacto" }
            },
            {
                "id": "centro-computo",
                "keywords": ["centro de computo", "laboratorio", "laboratorios", "autodesk", "autocad", "computadoras", "software", "programas", "civil 3d", "maquinas"],
                "question": "¿Con qué centro de cómputo y programas contamos?",
                "answer": "En el **Campus Santa Rosa** tenemos un **Centro de Cómputo** moderno, con estaciones de trabajo preparadas para correr software de ingeniería como la suite oficial de **Autodesk** (AutoCAD, Civil 3D), programas de modelamiento ambiental y SIG para que hagas tus prácticas y proyectos.",
                "action": { "text": "Ver Infraestructura", "target": "laboratorios.html" }
            },
            {
                "id": "descargar-atributos",
                "keywords": ["atributos", "atributo", "graduado", "perfil del graduado", "competencias graduado", "pdf atributos", "sineace", "abet", "perfil egresado"],
                "question": "¿Cuáles son los 11 atributos del graduado de la EPIAM?",
                "answer": "Nuestros **11 Atributos del Graduado** siguen los lineamientos de acreditación SINEACE y ABET. Te aseguran una formación sólida en diseño de ingeniería, investigación, trabajo en equipo, ética ambiental y liderazgo.\n\nPuedes descargarte el documento oficial aquí:",
                "action": { "text": "📄 Descargar Atributos del Graduado", "target": "assets/pdf/Atributos-del-graduado-1-1.pdf", "download": true }
            },
            {
                "id": "descargar-oe",
                "keywords": ["objetivos educacionales", "oe", "proposito del programa", "mision educacional", "pdf objetivos", "para que sirve"],
                "question": "¿Cuáles son los Objetivos Educacionales del Programa?",
                "answer": "Los **Objetivos Educacionales (OE)** definen las metas que nuestros graduados alcanzan unos años después de egresar: dominar tecnologías limpias, liderar la gestión del cambio climático, hacer investigación aplicada y actuar con estricta ética social.\n\nDescarga la ficha oficial en PDF:",
                "action": { "text": "📄 Descargar Objetivos Educacionales", "target": "assets/pdf/OBJETIVOS-EDUCACIONALES-DEL-PROGRAMA-INGENIERIA-AMBIENTAL.pdf", "download": true }
            },
            {
                "id": "carrera-general",
                "keywords": ["carrera", "epiam", "ingenieria ambiental", "que es", "duracion", "semestres", "anos", "anios", "acreditacion", "de que trata"],
                "question": "¿De qué trata y cuánto dura la carrera de Ingeniería Ambiental?",
                "answer": "La carrera dura **5 años (10 semestres académicos)** y comprende **215 créditos**. Formamos profesionales capaces de prevenir, mitigar y remediar la contaminación en agua, aire y suelos, gestionar recursos hídricos y liderar proyectos de sostenibilidad.\n\nNuestra sede es el **Campus Santa Rosa** en Talavera.",
                "action": { "text": "Explorar Malla Curricular", "target": "malla.html" }
            },
            {
                "id": "admision",
                "keywords": ["admision", "postular", "examen", "inscripcion", "vacantes", "cepre", "requisitos", "modalidades", "como postulo", "cuando es el examen"],
                "question": "¿Cómo puedo postular e ingresar a Ingeniería Ambiental?",
                "answer": "¡Te esperamos con los brazos abiertos! Tienes tres caminos principales para ingresar:\n\n1. **Examen Ordinario:** Para quienes culminaron la secundaria.\n2. **Examen Extraordinario:** Primeros puestos, deportistas calificados o personas con discapacidad.\n3. **CEPRE UNAJMA:** Ingreso directo por ciclo preuniversitario.\n\nPuedes revisar cronogramas e inscribirte directamente en la web de admisión:",
                "action": { "text": "Ir a Portal de Admisión UNAJMA", "target": "https://admision.unajma.edu.pe/" }
            },
            {
                "id": "brochure",
                "keywords": ["brochure", "descargar brochure", "pdf brochure", "folleto", "informacion carrera", "triptico"],
                "question": "¿Tienes un folleto o brochure informativo de la carrera?",
                "answer": "¡Por supuesto! Preparamos un **Brochure Oficial 2026** muy completo con todo lo que necesitas saber: perfil, campo laboral, docentes y plan de estudios.\n\nPuedes descargarlo aquí mismo en PDF:",
                "action": { "text": "📄 Descargar Brochure Oficial 2026", "target": "assets/pdf/BROCHURE-EPIAM_2026.pdf", "download": true }
            },
            {
                "id": "siga-u",
                "keywords": ["siga", "siga u", "siga web", "matricula", "notas", "record", "academico", "portal", "ver mis notas"],
                "question": "¿Cómo ingreso al SIGA U y qué puedo hacer allí?",
                "answer": "Puedes ingresar al **SIGA U** en **siga.unajma.edu.pe**. Es la plataforma donde realizas tu matrícula cada semestre, consultas tus notas, tu récord de créditos y tramitas constancias de estudio.",
                "action": { "text": "Abrir SIGA U", "target": "https://siga.unajma.edu.pe/" }
            },
            {
                "id": "contacto-sedes",
                "keywords": ["contacto", "direccion", "telefono", "ubicacion", "correo", "sede", "santa rosa", "talavera", "donde queda", "a quien escribo"],
                "question": "¿Dónde los encuentro o cómo me comunico con la escuela?",
                "answer": "Nos encuentras en:\n• **Sede Académica:** Campus Santa Rosa, Distrito de Talavera, Andahuaylas.\n• **Sede Central:** Jr. Juan Francisco Ramos N° 380, Andahuaylas.\n• **Correo electrónico:** epiam@unajma.edu.pe\n• **Redes sociales:** En Facebook como @epiamunajma e Instagram como @epiamunajma",
                "action": { "text": "Ver Mapa y Contacto", "target": "index.html#contacto" }
            }
        ],
        "fallbackMessage": "Mmm, no estoy completamente seguro de ese detalle específico 🤔 Pero te puedo ayudar con la malla curricular, cómo titularte, las prácticas preprofesionales, las líneas de investigación o pasarte cualquier reglamento oficial en PDF. ¿De cuál de estos temas te gustaría saber más?"
    };

    let kb = localKnowledgeBase;

    // Cargar knowledge-base.json si está en un servidor web
    if (window.location.protocol.startsWith('http')) {
        fetch('chatbot/knowledge-base.json')
            .then(res => res.json())
            .then(data => { kb = data; })
            .catch(() => { /* Continúa con la base local */ });
    }

    // Inicializar el Chatbot en el DOM
    function initChatbot() {
        if (document.getElementById('unajma-chatbot-container')) return;

        const container = document.createElement('div');
        container.id = 'unajma-chatbot-container';
        container.innerHTML = `
            <!-- Ventana Flotante del Chat -->
            <div id="chatbot-window" class="chatbot-hidden" role="dialog" aria-label="Asistente Virtual Arguedin">
                <!-- Cabecera estilo Messenger / WhatsApp institucional -->
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            <i class="fa-solid fa-leaf"></i>
                        </div>
                        <div>
                            <div class="chatbot-title">Arguedin • EPIAM</div>
                            <div class="chatbot-subtitle">
                                <span class="status-dot"></span> En línea ahora
                            </div>
                        </div>
                    </div>
                    <button class="chatbot-close-btn" id="chatbot-close-trigger" aria-label="Cerrar chat" title="Cerrar ventana">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <!-- Cuerpo de Mensajes -->
                <div class="chatbot-messages-body" id="chatbot-messages">
                    <!-- Mensajes dinámicos -->
                </div>

                <!-- Chips de Preguntas Frecuentes -->
                <div class="chatbot-chips-wrap" id="chatbot-chips">
                    <!-- Dinámico -->
                </div>

                <!-- Input Footer -->
                <form class="chatbot-input-bar" id="chatbot-form">
                    <input type="text" id="chatbot-input" placeholder="Escribe un mensaje aquí..." autocomplete="off" aria-label="Escribe tu mensaje">
                    <button type="submit" id="chatbot-send-btn" aria-label="Enviar mensaje" title="Enviar">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>
                </form>
            </div>

            <!-- Botón Disparador Flotante (Launcher) -->
            <button id="chatbot-launcher" aria-label="Abrir asistente virtual" title="¿Tienes dudas? Conversa con Arguedin">
                <i class="fa-solid fa-comments"></i>
                <span class="chatbot-badge">1</span>
            </button>
        `;

        document.body.appendChild(container);

        setupEventListeners();
        renderQuickChips();

        // Mensaje inicial de bienvenida
        addMessage(kb.welcomeMessage, 'bot');
    }

    // Eventos de la Interfaz
    function setupEventListeners() {
        const launcher = document.getElementById('chatbot-launcher');
        const windowEl = document.getElementById('chatbot-window');
        const closeBtn = document.getElementById('chatbot-close-trigger');
        const form = document.getElementById('chatbot-form');
        const input = document.getElementById('chatbot-input');

        launcher.addEventListener('click', () => {
            const isHidden = windowEl.classList.contains('chatbot-hidden');
            if (isHidden) {
                windowEl.classList.remove('chatbot-hidden');
                const badge = launcher.querySelector('.chatbot-badge');
                if (badge) badge.style.display = 'none';
                setTimeout(() => input.focus(), 250);
            } else {
                windowEl.classList.add('chatbot-hidden');
            }
        });

        closeBtn.addEventListener('click', () => {
            windowEl.classList.add('chatbot-hidden');
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;

            addMessage(text, 'user');
            input.value = '';
            processUserQuery(text);
        });
    }

    // Renderizado de Chips de Preguntas Rápidas
    function renderQuickChips() {
        const chipsContainer = document.getElementById('chatbot-chips');
        if (!chipsContainer || !kb.quickChips) return;

        chipsContainer.innerHTML = '';
        kb.quickChips.forEach(chipText => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'chatbot-chip';
            btn.innerText = chipText;
            btn.addEventListener('click', () => {
                addMessage(chipText, 'user');
                processUserQuery(chipText);
            });
            chipsContainer.appendChild(btn);
        });
    }

    // Agregar Mensaje al Historial
    function addMessage(text, sender, action = null) {
        const container = document.getElementById('chatbot-messages');
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg chat-msg-${sender}`;

        // Procesar markdown básico
        let formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        let actionHtml = '';
        if (action && action.target) {
            const isExternal = action.target.startsWith('http');
            const isPdf = action.target.endsWith('.pdf') || action.download;
            const targetAttr = (isExternal || isPdf) ? 'target="_blank" rel="noopener"' : '';
            const downloadAttr = action.download ? `download="${action.target.split('/').pop()}"` : '';
            actionHtml = `<br><a href="${action.target}" ${targetAttr} ${downloadAttr} class="chat-action-btn"><i class="fa-solid fa-file-arrow-down"></i> ${action.text}</a>`;
        }

        msgDiv.innerHTML = `
            <div class="chat-bubble">
                ${formattedText}
                ${actionHtml}
            </div>
        `;

        container.appendChild(msgDiv);
        container.scrollTop = container.scrollHeight;
    }

    // Indicador de Escritura
    function showTypingIndicator() {
        const container = document.getElementById('chatbot-messages');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'chatbot-typing';
        typingDiv.className = 'chat-msg chat-msg-bot';
        typingDiv.innerHTML = `
            <div class="chat-bubble typing-dots">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        container.appendChild(typingDiv);
        container.scrollTop = container.scrollHeight;
    }

    function removeTypingIndicator() {
        const typing = document.getElementById('chatbot-typing');
        if (typing) typing.remove();
    }

    // Algoritmo de Búsqueda y Diálogo Empático
    function processUserQuery(query) {
        showTypingIndicator();

        // Normalizar texto
        const cleanQuery = query
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

        // Tiempo de respuesta humano y natural
        setTimeout(() => {
            removeTypingIndicator();

            // 1. Saludos amables y humanos
            const greetings = ["hola", "buenas", "buen dia", "buenos dias", "buenas tardes", "buenas noches", "hey", "hi", "hello", "que tal", "como estas", "saludos", "ola"];
            if (greetings.some(g => cleanQuery === g || cleanQuery.startsWith(g + ' ') || cleanQuery.includes(' ' + g))) {
                const saludos = [
                    "¡Hola! Qué gusto saludarte 😊 ¿En qué te puedo apoyar hoy con la carrera o tus trámites?",
                    "¡Hola! Todo bien por aquí en el Campus Santa Rosa 🌿 Cuéntame, ¿qué necesitas consultar?",
                    "¡Buenas! Bienvenido a la EPIAM - UNAJMA. Dime en qué te puedo dar una mano hoy."
                ];
                addMessage(saludos[Math.floor(Math.random() * saludos.length)], 'bot');
                return;
            }

            // 2. Agradecimientos
            const thanks = ["gracias", "muchas gracias", "te agradezco", "thank", "genial", "perfecto", "excelente", "ok gracias", "chevere", "bacán", "buenazo"];
            if (thanks.some(t => cleanQuery.includes(t))) {
                const agradecimientos = [
                    "¡De nada! Es un placer ayudarte 😊 Si te surge cualquier otra duda, aquí estaré.",
                    "¡Para eso estamos! Mucho éxito en tu camino académico 🌿",
                    "¡Con todo gusto! Cualquier otra consulta sobre la carrera o reglamentos me avisas."
                ];
                addMessage(agradecimientos[Math.floor(Math.random() * agradecimientos.length)], 'bot');
                return;
            }

            // 3. Despedidas
            const farewells = ["adios", "chao", "hasta luego", "bye", "hasta pronto", "nos vemos", "ciao", "cuidate"];
            if (farewells.some(f => cleanQuery.includes(f))) {
                addMessage("¡Hasta luego! Que tengas un excelente día. Vuelve cuando gustes 😊🌿", 'bot');
                return;
            }

            // 4. Búsqueda inteligente por relevancia
            let bestMatch = null;
            let highestScore = 0;

            kb.faq.forEach(item => {
                let score = 0;
                item.keywords.forEach(kw => {
                    const cleanKw = kw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
                    if (cleanQuery.includes(cleanKw)) {
                        score += (cleanKw.length > 5 ? 4 : 2);
                    } else {
                        // Coincidencia por palabras individuales
                        cleanKw.split(' ').forEach(word => {
                            if (word.length >= 4 && cleanQuery.includes(word)) {
                                score += 1;
                            }
                        });
                    }
                });

                if (score > highestScore) {
                    highestScore = score;
                    bestMatch = item;
                }
            });

            if (bestMatch && highestScore > 0) {
                addMessage(bestMatch.answer, 'bot', bestMatch.action);
            } else {
                addMessage(kb.fallbackMessage, 'bot');
            }
        }, 500);
    }

    // Auto-arranque
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
})();
