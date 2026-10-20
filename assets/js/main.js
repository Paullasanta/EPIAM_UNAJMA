/**
 * LÓGICA PRINCIPAL DEL PORTAL EPIAM - UNAJMA
 * Universidad Nacional José María Arguedas • Facultad de Ingeniería
 */

// 1. Selector y Renderizado del Plan de Estudios
function changeCycle(cycleNum) {
    document.querySelectorAll('.cycle-tab').forEach((tab, index) => {
        if ((index + 1) === cycleNum) {
            tab.classList.remove('bg-white', 'text-slate-700', 'hover:bg-blue-50', 'border');
            tab.classList.add('bg-[#00459a]', 'text-white', 'shadow-md');
        } else {
            tab.classList.remove('bg-[#00459a]', 'text-white', 'shadow-md');
            tab.classList.add('bg-white', 'text-slate-700', 'hover:bg-blue-50', 'border');
        }
    });

    if (typeof curriculumData === 'undefined') return;

    const data = curriculumData[cycleNum];
    const container = document.getElementById('cycle-content');
    if (!container || !data) return;

    let coursesHtml = '';
    data.courses.forEach(c => {
        let badgeColor = "bg-blue-50 text-[#00459a] border-blue-200";
        if (c.type.includes("Ciencias")) badgeColor = "bg-sky-50 text-sky-800 border-sky-200";
        if (c.type.includes("Gestión")) badgeColor = "bg-amber-50 text-amber-800 border-amber-200";
        if (c.type.includes("Investigación")) badgeColor = "bg-purple-50 text-purple-800 border-purple-200";

        coursesHtml += `
            <div class="p-4 rounded-xl bg-[#F0F5FA] border border-slate-200/90 shadow-sm hover:border-[#00459a] transition-all flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="text-xs font-mono font-bold text-slate-500">${c.code}</span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}">${c.type}</span>
                    </div>
                    <h4 class="font-heading font-bold text-slate-900 text-sm leading-snug">${c.name}</h4>
                </div>
                <div class="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span><i class="fa-regular fa-clock mr-1 text-slate-400"></i> ${c.hours}</span>
                    <span class="text-[#00459a] font-semibold text-[11px]"><i class="fa-solid fa-check-circle text-emerald-600"></i> SUNEDU</span>
                </div>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="animate-fade-in">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
                <div>
                    <h3 class="font-heading font-bold text-xl sm:text-2xl text-slate-900">${data.cycleName}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">Asignaturas de formación profesional y prácticas de laboratorio</p>
                </div>
                <div class="flex items-center gap-2">
                    <span class="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
                        <i class="fa-solid fa-graduation-cap mr-1"></i> ${data.credits}
                    </span>
                    <span class="bg-blue-100 text-[#00459a] text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
                        <i class="fa-solid fa-calendar-check mr-1"></i> Semestre Regular
                    </span>
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${coursesHtml}
            </div>
        </div>
    `;
}

// 2. Filtro de Noticias y Comunicados
function filterNews(category) {
    const buttons = document.querySelectorAll('.news-filter');
    buttons.forEach(btn => {
        btn.classList.remove('bg-white', 'text-slate-900', 'shadow-sm', 'border');
        btn.classList.add('text-slate-600');
    });
    const activeBtn = document.getElementById(`filter-${category}`);
    if (activeBtn) {
        activeBtn.classList.remove('text-slate-600');
        activeBtn.classList.add('bg-white', 'text-slate-900', 'shadow-sm', 'border');
    }

    const cards = document.querySelectorAll('.news-card');
    cards.forEach(card => {
        if (category === 'todos' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// 3. Modal de Equipamiento de Laboratorio
function openLabModal(title, description, location) {
    const modalTitle = document.getElementById('modal-lab-title');
    const modalDesc = document.getElementById('modal-lab-description');
    const modalLoc = document.getElementById('modal-lab-location');
    const modal = document.getElementById('lab-modal');

    if (modalTitle) modalTitle.innerText = title;
    if (modalDesc) modalDesc.innerText = description;
    if (modalLoc) modalLoc.innerText = location;
    if (modal) modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeLabModalDirect() {
    const modal = document.getElementById('lab-modal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function closeLabModal(e) {
    if (e.target && e.target.id === 'lab-modal') {
        closeLabModalDirect();
    }
}

// 4. Envío de Formulario de Contacto
function handleContactSubmit(e) {
    e.preventDefault();
    const submitBtn = document.getElementById('submit-btn');
    const alertBox = document.getElementById('form-success-alert');

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Enviando...`;
    }

    setTimeout(() => {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane text-xs"></i> Enviar Mensaje a EPIAM`;
        }
        if (alertBox) alertBox.classList.remove('hidden');
        const form = document.getElementById('contact-form');
        if (form) form.reset();

        setTimeout(() => {
            if (alertBox) alertBox.classList.add('hidden');
        }, 8000);
    }, 1000);
}

// 5. Inicialización de Eventos y Menú Móvil
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    if (menuBtn && mobileMenu && menuIcon) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            } else {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-xmark');
            }
        });

        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('fa-xmark');
                menuIcon.classList.add('fa-bars');
            });
        });
    }

    // Inicializar el Ciclo I
    changeCycle(1);
});
