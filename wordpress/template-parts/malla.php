<!-- 8. MALLA CURRICULAR INTERACTIVA (10 SEMESTRES REALES) -->
<section id="malla" class="py-20 bg-[#F0F5FA] border-y border-slate-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-12">
            <span class="text-[#00459a] font-bold uppercase tracking-wider text-xs bg-blue-100/80 px-3 py-1 rounded-full border border-blue-200">
                Formación Profesional
            </span>
            <h2 class="font-heading text-3xl sm:text-4xl font-extrabold text-[#00459a] mt-4 mb-3">
                <mark style="background-color:transparent;color:#f58634">PLAN DE</mark> ESTUDIOS (10 CICLOS)
            </h2>
            <div class="w-16 h-1 bg-[#f58634] mx-auto rounded-full mb-4"></div>
            <p class="text-slate-600 text-base">
                Aprobado mediante resolución de Consejo Universitario de la UNAJMA y alineado a los estándares de licenciamiento SUNEDU y acreditación internacional. Selecciona cada ciclo para ver sus asignaturas:
            </p>
        </div>

        <!-- Selector Interactivo de Ciclos -->
        <div class="flex flex-wrap items-center justify-center gap-2 mb-10 pb-2 overflow-x-auto">
            <button onclick="changeCycle(1)" id="tab-cycle-1"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-[#00459a] text-white shadow-md">Ciclo I</button>
            <button onclick="changeCycle(2)" id="tab-cycle-2"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo II</button>
            <button onclick="changeCycle(3)" id="tab-cycle-3"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo III</button>
            <button onclick="changeCycle(4)" id="tab-cycle-4"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo IV</button>
            <button onclick="changeCycle(5)" id="tab-cycle-5"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo V</button>
            <button onclick="changeCycle(6)" id="tab-cycle-6"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo VI</button>
            <button onclick="changeCycle(7)" id="tab-cycle-7"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo VII</button>
            <button onclick="changeCycle(8)" id="tab-cycle-8"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo VIII</button>
            <button onclick="changeCycle(9)" id="tab-cycle-9"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo IX</button>
            <button onclick="changeCycle(10)" id="tab-cycle-10"
                class="cycle-tab px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all bg-white text-slate-700 hover:bg-blue-50 border border-slate-200">Ciclo X</button>
        </div>

        <!-- Contenedor dinámico de asignaturas -->
        <div id="cycle-content" class="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm min-h-[420px]">
            <!-- Se llena mediante JavaScript / malla-data.js -->
        </div>
    </div>
</section>
