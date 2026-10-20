<!-- 2. NAVBAR PRINCIPAL OFICIAL UNAJMA (Logo Oficial + Jerarquía de Facultad + Menú) -->
<nav id="main-nav" class="sticky top-0 z-50 glass-nav border-b border-slate-200 transition-all duration-300 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
            <!-- Logotipo Oficial UNAJMA y Membrete Estatutario -->
            <div class="flex items-center gap-3 sm:gap-4">
                <a href="https://unajma.edu.pe/" class="shrink-0" title="Portal Institucional UNAJMA">
                    <img src="https://unajma.edu.pe/wp-content/uploads/2025/02/cropped-UNAJMA-HORIZONTAL.png"
                        alt="UNAJMA - Universidad Nacional José María Arguedas"
                        class="h-10 sm:h-12 w-auto object-contain hover:opacity-95 transition-opacity">
                </a>
                <!-- Jerarquía de Facultad y Escuela Profesional -->
                <div class="border-l-2 border-[#00459a]/30 pl-3 sm:pl-4">
                    <span class="block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#00459a]">
                        FACULTAD DE INGENIERÍA
                    </span>
                    <a href="#inicio" class="block font-heading font-black text-sm sm:text-base text-slate-900 hover:text-[#00459a] transition-colors leading-tight">
                        Ingeniería Ambiental <span class="text-[#f58634] font-extrabold">EPIAM</span>
                    </a>
                    <span class="hidden sm:inline-block text-[9px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-full border border-emerald-300">
                        Acreditada SINEACE
                    </span>
                </div>
            </div>

            <!-- Enlaces Desktop Estilo UNAJMA -->
            <div class="hidden xl:flex items-center space-x-1 font-semibold text-xs tracking-wide text-slate-700">
                <a href="#inicio" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Inicio
                </a>

                <!-- Dropdown La Universidad / Facultad -->
                <div class="relative nav-item-dropdown">
                    <button class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors inline-flex items-center gap-1 focus:outline-none">
                        <span>La Facultad</span> <i class="fa-solid fa-chevron-down text-[10px] text-slate-400"></i>
                    </button>
                    <div class="nav-dropdown-menu hidden absolute top-full left-0 w-60 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-fade-in">
                        <a href="#nosotros" class="block px-4 py-2 hover:bg-blue-50 text-slate-700 hover:text-[#00459a] text-xs">
                            <i class="fa-solid fa-bullseye text-[#f58634] mr-2"></i> Misión y Visión
                        </a>
                        <a href="#nosotros" class="block px-4 py-2 hover:bg-blue-50 text-slate-700 hover:text-[#00459a] text-xs">
                            <i class="fa-solid fa-user-graduate text-[#00459a] mr-2"></i> Perfil del Egresado
                        </a>
                        <a href="#normativa" class="block px-4 py-2 hover:bg-blue-50 text-slate-700 hover:text-[#00459a] text-xs">
                            <i class="fa-solid fa-landmark text-amber-600 mr-2"></i> Estatuto Universitario
                        </a>
                        <a href="#docentes" class="block px-4 py-2 hover:bg-blue-50 text-slate-700 hover:text-[#00459a] text-xs">
                            <i class="fa-solid fa-users text-[#00459a] mr-2"></i> Autoridades y Decanato
                        </a>
                    </div>
                </div>

                <!-- Malla Curricular -->
                <a href="#malla" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Plan de Estudios
                </a>

                <!-- Laboratorios -->
                <a href="#laboratorios" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Laboratorios
                </a>

                <!-- Investigación -->
                <a href="#investigacion" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Investigación
                </a>

                <!-- Docentes -->
                <a href="#docentes" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Docentes
                </a>

                <!-- Sección Estatuto y Normativa -->
                <a href="#normativa" class="px-2.5 py-2 rounded-lg text-[#00459a] bg-blue-50/80 font-bold hover:bg-blue-100 transition-colors border border-blue-200">
                    <i class="fa-solid fa-scale-balanced text-[#f58634] mr-1"></i> Estatuto & Normativa
                </a>

                <!-- Noticias -->
                <a href="#noticias" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Noticias
                </a>

                <!-- Contacto -->
                <a href="#contacto" class="px-2.5 py-2 rounded-lg hover:text-[#00459a] hover:bg-blue-50/60 transition-colors">
                    Contacto
                </a>

                <!-- Botón Oficial Admisión UNAJMA (Naranja Oficial) -->
                <div class="pl-2">
                    <a href="https://admision.unajma.edu.pe/" target="_blank" rel="noopener"
                        class="inline-flex items-center gap-1.5 bg-[#f58634] hover:bg-[#ef7d00] text-white px-4 py-2.5 rounded-full font-bold text-xs shadow-md transition-all transform hover:-translate-y-0.5">
                        <i class="fa-solid fa-paper-plane text-xs"></i> Admisión
                    </a>
                </div>
            </div>

            <!-- Botón Menú Mobile -->
            <button id="mobile-menu-btn" aria-label="Abrir menú de navegación"
                class="xl:hidden p-2 rounded-xl text-slate-700 hover:text-[#00459a] hover:bg-slate-100 transition-colors focus:outline-none">
                <i class="fa-solid fa-bars text-xl" id="menu-icon"></i>
            </button>
        </div>
    </div>

    <!-- Menú Móvil Desplegable -->
    <div id="mobile-menu"
        class="hidden xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fade-in">
        <a href="#inicio"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Inicio</a>
        <a href="#nosotros"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Facultad y Misión</a>
        <a href="#normativa"
            class="mobile-link block px-3 py-2 rounded-lg font-bold text-[#00459a] bg-blue-50 border border-blue-200">
            <i class="fa-solid fa-scale-balanced mr-1 text-[#f58634]"></i> Estatuto y Normativa Oficial
        </a>
        <a href="#malla"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Plan de Estudios (10 Ciclos)</a>
        <a href="#laboratorios"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Laboratorios Campus Ayabacas</a>
        <a href="#investigacion"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Líneas de Investigación</a>
        <a href="#docentes"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Plana Docente</a>
        <a href="#noticias"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Noticias Arguedinas</a>
        <a href="#contacto"
            class="mobile-link block px-3 py-2 rounded-lg text-slate-700 font-medium hover:bg-blue-50 hover:text-[#00459a]">Contacto</a>
        <div class="pt-3">
            <a href="https://admision.unajma.edu.pe/" target="_blank" rel="noopener"
                class="block text-center bg-[#f58634] text-white py-3 rounded-xl font-bold shadow-md hover:bg-[#ef7d00] transition-colors">
                <i class="fa-solid fa-graduation-cap mr-2"></i> Proceso de Admisión UNAJMA
            </a>
        </div>
    </div>
</nav>
