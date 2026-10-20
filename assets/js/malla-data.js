/**
 * BASE DE DATOS DE LA MALLA CURRICULAR (EPIAM - UNAJMA)
 * Escuela Profesional de Ingeniería Ambiental • Facultad de Ingeniería
 * Aprobado mediante Res. N.° 015-2021-CU-UNAJMA (10 Semestres / 215 Créditos)
 */

const curriculumData = {
    1: {
        cycleName: "Ciclo I (Primer Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-101", name: "Matemática Básica", type: "Estudios Generales", hours: "4 T / 2 P" },
            { code: "IA-102", name: "Química General e Inorgánica", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-103", name: "Biología General", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-104", name: "Introducción a la Ingeniería Ambiental", type: "Especialidad", hours: "2 T / 2 P" },
            { code: "IA-105", name: "Técnicas de Aprendizaje Universitario", type: "Estudios Generales", hours: "2 T / 0 P" },
            { code: "IA-106", name: "Comunicación y Lenguaje", type: "Estudios Generales", hours: "2 T / 2 P" }
        ]
    },
    2: {
        cycleName: "Ciclo II (Segundo Semestre)",
        credits: "21 Créditos",
        courses: [
            { code: "IA-201", name: "Química Orgánica", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-202", name: "Cálculo Diferencial e Integral I", type: "Ciencias Básicas", hours: "4 T / 2 P" },
            { code: "IA-203", name: "Geología y Geomorfología", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-204", name: "Dibujo de Ingeniería y CAD", type: "Ingeniería Básica", hours: "2 T / 2 P" },
            { code: "IA-205", name: "Realidad Nacional e Interculturalidad", type: "Estudios Generales", hours: "2 T / 0 P" },
            { code: "IA-206", name: "Ecología General", type: "Especialidad", hours: "3 T / 2 P" }
        ]
    },
    3: {
        cycleName: "Ciclo III (Tercer Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-301", name: "Bioquímica Ambiental", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-302", name: "Física I (Mecánica y Ondas)", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-303", name: "Cálculo II", type: "Ciencias Básicas", hours: "4 T / 2 P" },
            { code: "IA-304", name: "Estadística y Probabilidades", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-305", name: "Edafología y Conservación de Suelos", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-306", name: "Balance de Materia y Energía", type: "Ingeniería Básica", hours: "3 T / 2 P" }
        ]
    },
    4: {
        cycleName: "Ciclo IV (Cuarto Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-401", name: "Físico-Química Ambiental", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-402", name: "Física II (Electromagnetismo y Termodinámica)", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-403", name: "Cálculo III (Multivariable)", type: "Ciencias Básicas", hours: "4 T / 2 P" },
            { code: "IA-404", name: "Microbiología Ambiental", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-405", name: "Meteorología y Climatología", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-406", name: "Estadística Inferencial Aplicada", type: "Ingeniería", hours: "2 T / 2 P" }
        ]
    },
    5: {
        cycleName: "Ciclo V (Quinto Semestre)",
        credits: "21 Créditos",
        courses: [
            { code: "IA-501", name: "Química Ambiental y Toxicología", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-502", name: "Mecánica de Fluidos e Hidráulica", type: "Ingeniería Básica", hours: "3 T / 2 P" },
            { code: "IA-503", name: "Legislación y Derecho Ambiental", type: "Gestión", hours: "3 T / 0 P" },
            { code: "IA-504", name: "Análisis Químico e Instrumental", type: "Ciencias Básicas", hours: "3 T / 2 P" },
            { code: "IA-505", name: "Métodos Numéricos para Ingeniería", type: "Ingeniería Básica", hours: "2 T / 2 P" },
            { code: "IA-506", name: "Sociología y Conflictos Socioambientales", type: "Estudios Generales", hours: "2 T / 0 P" }
        ]
    },
    6: {
        cycleName: "Ciclo VI (Sexto Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-601", name: "Hidrología y Gestión Integral de Cuencas", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-602", name: "Sistemas de Información Geográfica (SIG)", type: "Especialidad", hours: "2 T / 4 P" },
            { code: "IA-603", name: "Contaminación y Remediación de Suelos", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-604", name: "Planificación y Ordenamiento Ambiental", type: "Gestión", hours: "3 T / 0 P" },
            { code: "IA-605", name: "Topografía y Geodesia Satelital", type: "Ingeniería Básica", hours: "2 T / 4 P" }
        ]
    },
    7: {
        cycleName: "Ciclo VII (Séptimo Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-701", name: "Operaciones y Procesos Unitarios", type: "Ingeniería", hours: "3 T / 2 P" },
            { code: "IA-702", name: "Monitoreo y Control de la Calidad del Aire", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-703", name: "Gestión Integral de Residuos Sólidos", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-704", name: "Contaminación y Tratamiento de Aguas", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-705", name: "Sistemas de Gestión Ambiental (ISO 14001)", type: "Gestión", hours: "3 T / 0 P" }
        ]
    },
    8: {
        cycleName: "Ciclo VIII (Octavo Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-801", name: "Evaluación de Impacto Ambiental (EIA)", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-802", name: "Ingeniería de Aguas Residuales (PTAR)", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-803", name: "Biotecnología y Biorremediación Ambiental", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-804", name: "Saneamiento Ambiental Urbano y Rural", type: "Ingeniería", hours: "3 T / 2 P" },
            { code: "IA-805", name: "Ética Profesional y Deontología", type: "Estudios Generales", hours: "2 T / 0 P" }
        ]
    },
    9: {
        cycleName: "Ciclo IX (Noveno Semestre)",
        credits: "21 Créditos",
        courses: [
            { code: "IA-901", name: "Valoración Económica Ambiental", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-902", name: "Seguridad, Salud Ocupacional y Ambiente (SSOMA)", type: "Gestión", hours: "3 T / 0 P" },
            { code: "IA-903", name: "Simulación y Modelamiento Ambiental", type: "Especialidad", hours: "2 T / 4 P" },
            { code: "IA-904", name: "Tesis I (Metodología de Investigación)", type: "Investigación", hours: "2 T / 4 P" },
            { code: "IA-905", name: "Gestión del Riesgo de Desastres y Cambio Climático", type: "Especialidad", hours: "3 T / 0 P" }
        ]
    },
    10: {
        cycleName: "Ciclo X (Décimo Semestre)",
        credits: "22 Créditos",
        courses: [
            { code: "IA-1001", name: "Minería, Energía y Medio Ambiente", type: "Especialidad", hours: "3 T / 2 P" },
            { code: "IA-1002", name: "Sistemas Integrados de Gestión (HSEQ)", type: "Gestión", hours: "3 T / 0 P" },
            { code: "IA-1003", name: "Auditoría, Peritaje y Fiscalización Ambiental", type: "Gestión", hours: "3 T / 2 P" },
            { code: "IA-1004", name: "Formulación y Evaluación de Proyectos Ambientales", type: "Ingeniería", hours: "3 T / 2 P" },
            { code: "IA-1005", name: "Tesis II (Ejecución y Sustentación)", type: "Investigación", hours: "2 T / 4 P" }
        ]
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = curriculumData;
}
