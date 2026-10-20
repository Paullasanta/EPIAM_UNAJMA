/**
 * MOTOR INTELIGENTE DEL CHATBOT INSTITUCIONAL - ARGUEDIN BOT
 * Escuela Profesional de Ingeniería Ambiental (EPIAM) • UNAJMA
 * Escalable: Funciona con base local y preparado para conectarse a OpenAI / Gemini API
 */

(function () {
    // Base de conocimiento por defecto (Garantiza funcionamiento inmediato incluso en file:///)
    const localKnowledgeBase = {
        "botName": "Arguedin-Bot",
        "welcomeMessage": "¡Hola! Soy **Arguedin** 🌿, tu asistente virtual de **EPIAM - UNAJMA**.\n\n¿Qué necesitas saber? Puedo ayudarte con la malla curricular, admisión, laboratorios, grados y títulos... ¡o darte el Brochure oficial 2026!",
        "quickChips": [
            "Plan de Estudios (Malla)",
            "Estatuto Universitario",
            "Grados y Títulos",
            "Prácticas Preprofesionales",
            "Laboratorios",
            "Admisión UNAJMA",
            "Descargar Brochure"
        ],
        "faq": [
            {
                "id": "carrera-general",
                "keywords": ["carrera", "epiam", "ingenieria ambiental", "duracion", "semestres", "anos", "anios", "acreditacion"],
                "answer": "La carrera de **Ingeniería Ambiental (EPIAM)** en la UNAJMA dura **10 semestres (5 años)** con **215 créditos**. Es la **1.ª carrera acreditada por SINEACE en Apurímac** y su sede de laboratorios está en el **Campus Ayabacas**, Andahuaylas.",
                "action": { "text": "Ver Malla Curricular", "target": "#malla" }
            },
            {
                "id": "malla-curricular",
                "keywords": ["malla", "plan de estudios", "cursos", "asignaturas", "ciclos", "creditos", "materia"],
                "answer": "El Plan Curricular Oficial (Res. N.° 015-2021-CU) comprende 10 ciclos por competencias: **Estudios Generales, Ciencias Básicas, Ingeniería y Especialidad (Recursos Hídricos, EIA, Biorremediación, SSOMA y Tesis)**.",
                "action": { "text": "Explorar los 10 Ciclos", "target": "#malla" }
            },
            {
                "id": "estatuto",
                "keywords": ["estatuto", "ley", "30220", "normativa", "facultad de ingenieria", "reglamento"],
                "answer": "Por mandato de la **Ley Universitaria N.° 30220** y el **Estatuto Universitario UNAJMA**, la carrera pertenece a la **Facultad de Ingeniería**. El Estatuto norma el régimen académico, los órganos de gobierno, derechos y deberes universitarios.",
                "action": { "text": "Ver Sección Estatuto", "target": "#normativa" }
            },
            {
                "id": "grados-titulos",
                "keywords": ["titulo", "bachiller", "titulacion", "grados", "cip", "colegiatura", "tesis"],
                "answer": "Para graduarte según el Estatuto y Reglamento de la Facultad de Ingeniería:\n• **Bachiller:** Aprobar los 215 créditos de la malla, acreditar idioma (Inglés o Quechua) y aprobar trabajo de investigación.\n• **Título Profesional:** Ser Bachiller y sustentar con éxito una **Tesis** o **Trabajo de Suficiencia Profesional**.",
                "action": { "text": "Descargar Reglamento", "target": "#normativa" }
            },
            {
                "id": "practicas",
                "keywords": ["practica", "practicas", "preprofesionales", "horas", "convenio", "secigra"],
                "answer": "Las Prácticas Preprofesionales son obligatorias a partir del **VIII ciclo** con un mínimo de **480 horas acumuladas** en empresas mineras, plantas de tratamiento, consultoras ambientales, OEFA, MINAM o municipalidades.",
                "action": { "text": "Directiva de Prácticas", "target": "#normativa" }
            },
            {
                "id": "laboratorios",
                "keywords": ["laboratorio", "laboratorios", "equipos", "campus ayabacas", "aguas", "suelos", "aire", "drones", "sig"],
                "answer": "En **Campus Ayabacas**, contamos con 6 laboratorios especializados:\n1. Calidad de Aguas y PTAR\n2. Edafología y Biorremediación\n3. Monitoreo Atmosférico (Hi-Vol, estación meteorológica)\n4. SIG y Teledetección (Drones RTK, ArcGIS Pro)\n5. Biotecnología Ambiental\n6. Centro Experimental de Vermicompostaje.",
                "action": { "text": "Ver Laboratorios", "target": "#laboratorios" }
            },
            {
                "id": "admision",
                "keywords": ["admision", "postular", "examen", "inscripcion", "vacante", "vacantes", "cepre"],
                "answer": "Puedes ingresar a Ingeniería Ambiental mediante:\n• **Examen Ordinario** (para egresados de secundaria).\n• **Examen Extraordinario** (primeros puestos, graduados, deportistas).\n• **CEPRE UNAJMA** (ingreso directo por ciclo preuniversitario).\nInscripciones en: **admision.unajma.edu.pe**.",
                "action": { "text": "Ir a Portal Admisión", "target": "https://admision.unajma.edu.pe/" }
            },
            {
                "id": "contacto-sedes",
                "keywords": ["contacto", "direccion", "telefono", "ubicacion", "donde queda", "correo", "sede", "ayabacas"],
                "answer": "• **Sede Central:** Jr. Juan Francisco Ramos N° 380, Andahuaylas.\n• **Campus Ayabacas:** San Jerónimo, Andahuaylas.\n• **Correo:** epiam@unajma.edu.pe\n• **Teléfonos:** (083) 421992 - 422176.",
                "action": { "text": "Ver Mapa y Contacto", "target": "#contacto" }
            },
            {
                "id": "docentes-investigacion",
                "keywords": ["docente", "docentes", "profesor", "profesores", "renacyt", "investigador", "concytec"],
                "answer": "Nuestros docentes cuentan con maestrías y doctorados, y están calificados en **Renacyt-CONCYTEC** en áreas de biorremediación, modelamiento hidrológico en cuencas andinas y economía circular.",
                "action": { "text": "Directorio Docente", "target": "#docentes" }
            },
            {
                "id": "brochure",
                "keywords": ["brochure", "descargar", "pdf", "informacion", "folleto"],
                "answer": "Puedes descargar nuestro brochure oficial **EPIAM 2026** en formato PDF. Contiene todo el detalle sobre laboratorios, plan de estudios y los beneficios de estudiar con nosotros.",
                "action": { "text": "⬇️ Descargar Brochure PDF Oficial", "target": "assets/pdf/BROCHURE-EPIAM_2026.pdf", "download": true }
            }
        ],
        "fallbackMessage": "Disculpa, no encontré una respuesta exacta para esa consulta. Puedes seleccionar uno de los temas sugeridos arriba o escribir al correo oficial **epiam@unajma.edu.pe**."
    };

    let kb = localKnowledgeBase;

    // Intentar cargar knowledge-base.json externo si el entorno lo permite (servidor web o WordPress)
    if (window.location.protocol.startsWith('http')) {
        fetch('chatbot/knowledge-base.json')
            .then(res => res.json())
            .then(data => { kb = data; })
            .catch(() => { /* Usa base local de respaldo sin problemas */ });
    }

    // Inicializar el Chatbot en el DOM
    function initChatbot() {
        if (document.getElementById('unajma-chatbot-container')) return;

        const container = document.createElement('div');
        container.id = 'unajma-chatbot-container';
        container.innerHTML = `
            <!-- Ventana Flotante del Chat -->
            <div id="chatbot-window" class="chatbot-hidden" role="dialog" aria-label="Asistente Virtual Arguedin">
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            <i class="fa-solid fa-robot"></i>
                        </div>
                        <div>
                            <div class="chatbot-title">Arguedin • EPIAM</div>
                            <div class="chatbot-subtitle">
                                <span class="status-dot"></span> Asistente Virtual UNAJMA
                            </div>
                        </div>
                    </div>
                    <button class="chatbot-close-btn" id="chatbot-close-trigger" aria-label="Cerrar chat">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <!-- Cuerpo de Mensajes -->
                <div class="chatbot-messages-body" id="chatbot-messages">
                    <!-- Mensajes dinámicos -->
                </div>

                <!-- Chips de Preguntas Frecuentes -->
                <div class="chatbot-chips-wrap" id="chatbot-chips">
                    <!-- Chips dinámicos -->
                </div>

                <!-- Formulario de Entrada -->
                <form class="chatbot-input-area" id="chatbot-form">
                    <input type="text" id="chatbot-user-input" class="chatbot-input" placeholder="Pregunta sobre la carrera, estatuto, cursos..." autocomplete="off">
                    <button type="submit" class="chatbot-send-btn" aria-label="Enviar pregunta">
                        <i class="fa-solid fa-paper-plane text-xs"></i>
                    </button>
                </form>
            </div>

            <!-- Botón Disparador Flotante -->
            <button id="chatbot-toggle-btn" aria-label="Abrir asistente virtual de EPIAM" title="¿Tienes dudas? Consulta a Arguedin">
                <i class="fa-solid fa-comments text-2xl" id="chatbot-btn-icon"></i>
                <span class="badge-ping"></span>
            </button>
        `;

        document.body.appendChild(container);

        // Eventos del Botón y Ventana
        const toggleBtn = document.getElementById('chatbot-toggle-btn');
        const closeBtn = document.getElementById('chatbot-close-trigger');
        const chatWindow = document.getElementById('chatbot-window');
        const chatForm = document.getElementById('chatbot-form');
        const userInput = document.getElementById('chatbot-user-input');

        let isOpen = false;

        function toggleChat() {
            isOpen = !isOpen;
            if (isOpen) {
                chatWindow.classList.remove('chatbot-hidden');
                userInput.focus();
                // Si está vacío, cargar bienvenida
                if (document.getElementById('chatbot-messages').children.length === 0) {
                    renderWelcome();
                }
            } else {
                chatWindow.classList.add('chatbot-hidden');
            }
        }

        toggleBtn.addEventListener('click', toggleChat);
        closeBtn.addEventListener('click', toggleChat);

        // Envío de mensaje
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = userInput.value.trim();
            if (!text) return;

            addMessage(text, 'user');
            userInput.value = '';

            processUserQuery(text);
        });

        renderChips();
    }

    // Renderizar Bienvenida
    function renderWelcome() {
        addMessage(kb.welcomeMessage, 'bot');
    }

    // Renderizar Chips Rápidos
    function renderChips() {
        const chipsContainer = document.getElementById('chatbot-chips');
        if (!chipsContainer) return;

        chipsContainer.innerHTML = '';
        kb.quickChips.forEach(chipText => {
            const btn = document.createElement('button');
            btn.className = 'chip-btn';
            btn.type = 'button';
            btn.innerText = chipText;
            btn.onclick = () => {
                addMessage(chipText, 'user');
                processUserQuery(chipText);
            };
            chipsContainer.appendChild(btn);
        });
    }

    // Agregar Mensaje a la Pantalla
    function addMessage(text, sender, action = null) {
        const container = document.getElementById('chatbot-messages');
        if (!container) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg chat-msg-${sender}`;

        let formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        let actionHtml = '';
        if (action && action.target && action.text) {
            const isExternal = action.target.startsWith('http');
            const isPdf = action.target.endsWith('.pdf') || action.download;
            const targetAttr = (isExternal || isPdf) ? 'target="_blank" rel="noopener"' : '';
            const downloadAttr = action.download ? `download="${action.target.split('/').pop()}"` : '';
            actionHtml = `<br><a href="${action.target}" ${targetAttr} ${downloadAttr} class="chat-action-btn"><i class="fa-solid fa-arrow-down"></i> ${action.text}</a>`;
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

    // Algoritmo de Búsqueda y Coincidencia Inteligente
    function processUserQuery(query) {
        showTypingIndicator();

        // Normalizar texto (sin tildes, minúsculas)
        const cleanQuery = query
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        setTimeout(() => {
            removeTypingIndicator();

            // --- Detección de Saludos ---
            const greetings = ["hola", "buenas", "buen dia", "buenos dias", "buenas tardes", "buenas noches", "hey", "hi", "hello", "que tal", "como estas", "saludos", "ola"];
            if (greetings.some(g => cleanQuery === g || cleanQuery.startsWith(g + ' ') || cleanQuery.includes(' ' + g))) {
                addMessage("Hola! Bienvenido a **EPIAM - UNAJMA**. Soy **Arguedin**, tu asistente virtual.\n\nPuedo ayudarte con:\n• **Plan de estudios** y malla curricular\n• **Admision** y postulacion\n• **Laboratorios** del Campus Ayabacas\n• **Grados y titulos**\n• **Descargar el Brochure** oficial 2026\n\nEscribe tu consulta o usa los botones de abajo.", 'bot');
                return;
            }

            // --- Detección de Agradecimiento ---
            const thanks = ["gracias", "muchas gracias", "thank", "genial", "perfecto", "excelente", "ok gracias", "esta bien"];
            if (thanks.some(t => cleanQuery.includes(t))) {
                addMessage("De nada! Si tienes mas dudas sobre la carrera de Ingenieria Ambiental, aqui estare. Mucho exito!", 'bot');
                return;
            }

            // --- Detección de Despedida ---
            const farewells = ["adios", "chao", "hasta luego", "bye", "hasta pronto", "nos vemos", "ciao"];
            if (farewells.some(f => cleanQuery.includes(f))) {
                addMessage("Hasta luego! Fue un gusto ayudarte. Visita nuestra pagina cuando quieras mas informacion sobre **EPIAM - UNAJMA**.", 'bot');
                return;
            }

            // --- Búsqueda en FAQ por palabras clave ---
            let bestMatch = null;
            let highestScore = 0;

            kb.faq.forEach(item => {
                let score = 0;
                item.keywords.forEach(kw => {
                    const cleanKw = kw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                    if (cleanQuery.includes(cleanKw)) {
                        score += 3;
                    } else {
                        // Coincidencia parcial por palabras individuales
                        cleanKw.split(' ').forEach(word => {
                            if (word.length > 3 && cleanQuery.includes(word)) score += 1;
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
                addMessage("No encontre una respuesta exacta para esa consulta.\n\nPuedes preguntarme sobre:\n• **Malla curricular** y plan de estudios\n• **Admision** y postulacion\n• **Laboratorios** del campus\n• **Grados y titulos**\n• **Descargar el Brochure** EPIAM 2026\n\nO escribenos a **laboratorioepiam@unajma.edu.pe**", 'bot');
            }
        }, 550);
    }

    // Auto-arranque
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
})();
