<!-- 12. NOTICIAS, EVENTOS Y COMUNICADOS ACADÉMICOS -->
<section id="noticias" class="py-20 bg-[#F0F5FA] border-t border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
                <span class="text-[#00459a] font-bold uppercase tracking-wider text-xs bg-blue-100/80 px-3 py-1 rounded-full border border-blue-200">
                    Vida Universitaria
                </span>
                <h2 class="font-heading text-3xl sm:text-4xl font-extrabold text-[#00459a] mt-3">
                    <mark style="background-color:transparent;color:#f58634">NOTI</mark>CIAS Y COMUNICADOS
                </h2>
            </div>
            <!-- Filtros de Categorías -->
            <div class="flex flex-wrap gap-2 text-xs font-bold">
                <button onclick="filterNews('todos')" id="filter-todos" class="news-filter px-4 py-2 rounded-xl bg-white text-slate-900 shadow-sm border border-slate-200">Todos</button>
                <button onclick="filterNews('academico')" id="filter-academico" class="news-filter px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900">Académico</button>
                <button onclick="filterNews('investigacion')" id="filter-investigacion" class="news-filter px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900">Investigación</button>
                <button onclick="filterNews('eventos')" id="filter-eventos" class="news-filter px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900">Eventos</button>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Noticia 1 -->
            <div class="news-card bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-premium flex flex-col justify-between" data-category="investigacion">
                <div>
                    <div class="h-48 overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80"
                            alt="Investigación en bofedales" class="w-full h-full object-cover">
                        <span class="absolute top-3 left-3 bg-[#00459a] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                            Investigación
                        </span>
                    </div>
                    <div class="p-6">
                        <div class="text-[11px] text-slate-400 mb-2 flex items-center gap-1.5">
                            <i class="fa-regular fa-calendar text-[#f58634]"></i> 24 de Septiembre, 2024
                        </div>
                        <h3 class="font-heading font-bold text-lg text-slate-900 mb-2">
                            Docentes y estudiantes de EPIAM publican investigación sobre bofedales en revista internacional
                        </h3>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            El estudio analiza la capacidad de retención hídrica y fijación de carbono orgánico en humedales altoandinos de la microcuenca Chumbao.
                        </p>
                    </div>
                </div>
                <div class="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span class="text-emerald-700 font-bold"><i class="fa-solid fa-check"></i> Scopus Q2</span>
                    <a href="#" class="text-[#00459a] font-bold hover:underline">Leer más &rarr;</a>
                </div>
            </div>

            <!-- Noticia 2 -->
            <div class="news-card bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-premium flex flex-col justify-between" data-category="academico">
                <div>
                    <div class="h-48 overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                            alt="Sustentación de tesis" class="w-full h-full object-cover">
                        <span class="absolute top-3 left-3 bg-[#f58634] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                            Académico
                        </span>
                    </div>
                    <div class="p-6">
                        <div class="text-[11px] text-slate-400 mb-2 flex items-center gap-1.5">
                            <i class="fa-regular fa-calendar text-[#f58634]"></i> 18 de Septiembre, 2024
                        </div>
                        <h3 class="font-heading font-bold text-lg text-slate-900 mb-2">
                            Convocatoria para Prácticas Preprofesionales y Modalidad de Grados 2024-II
                        </h3>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            La Dirección de Escuela comunica el cronograma oficial de presentación de planes de prácticas preprofesionales e inscripción a talleres de titulación.
                        </p>
                    </div>
                </div>
                <div class="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span class="text-slate-500 font-medium"><i class="fa-solid fa-file-lines text-amber-500"></i> Comunicado Oficial</span>
                    <a href="#normativa" class="text-[#00459a] font-bold hover:underline">Ver requisitos &rarr;</a>
                </div>
            </div>

            <!-- Noticia 3 -->
            <div class="news-card bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm card-premium flex flex-col justify-between" data-category="eventos">
                <div>
                    <div class="h-48 overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80"
                            alt="Seminario ambiental" class="w-full h-full object-cover">
                        <span class="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                            Eventos
                        </span>
                    </div>
                    <div class="p-6">
                        <div class="text-[11px] text-slate-400 mb-2 flex items-center gap-1.5">
                            <i class="fa-regular fa-calendar text-[#f58634]"></i> 10 de Octubre, 2024
                        </div>
                        <h3 class="font-heading font-bold text-lg text-slate-900 mb-2">
                            VI Congreso Internacional de Ingeniería Ambiental y Desarrollo Sostenible
                        </h3>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            Ponentes de Perú, Chile, Colombia y España debatirán sobre transición energética, pasivos mineros y tecnologías limpias en el Auditorio de Campus Ayabacas.
                        </p>
                    </div>
                </div>
                <div class="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span class="text-[#00459a] font-bold"><i class="fa-solid fa-location-dot"></i> Auditorio Ayabacas</span>
                    <a href="#" class="text-[#00459a] font-bold hover:underline">Inscribirse &rarr;</a>
                </div>
            </div>
        </div>
    </div>
</section>
